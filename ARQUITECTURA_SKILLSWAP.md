# SkillSwap — Decisiones técnicas y arquitectura backend

> Documento de referencia para entrevistas técnicas. Explica el **por qué** detrás de las decisiones.

---

## Stack elegido

| Capa | Tecnología | Razón |
|---|---|---|
| Lenguaje | Java 21 | LTS, virtual threads disponibles, patrón maduro |
| Framework | Spring Boot 3.2.3 | Ecosistema completo, convención sobre configuración |
| ORM | Hibernate + Spring Data JPA | Query derivada, reduce boilerplate, JPQL cuando necesito |
| Mapper | MapStruct | Compile-time, cero reflection → mejor performance |
| Seguridad | Spring Security + JWT HS512 | Stateless, escala horizontal sin sesiones compartidas |
| Tiempo real | WebSocket STOMP | Notificaciones push post-transacción |
| DB | PostgreSQL 16 | ACID, buen soporte JPA, familiar para el equipo |
| Docs | SpringDoc OpenAPI 2.3 | Swagger UI autogenerado desde anotaciones |
| Deploy | Docker + Railway/Render | Containerizado, fácil de replicar en cualquier cloud |

---

## Estructura de paquetes — decisiones

```
com.skillswap/
├── config/         # Configuración centralizada, no esparcida
├── controller/     # Solo validación de entrada + delegación al servicio
├── service/        # Lógica de negocio, reglas, validaciones
├── repository/     # Spring Data interfaces, queries derivadas
├── entity/         # Modelos JPA, sin lógica de negocio
├── dto/
│   ├── request/    # Lo que entra — contrato del cliente
│   └── response/   # Lo que sale — contrato de la API
├── mapper/         # MapStruct — entity ↔ DTO
├── security/       # JwtService + JwtAuthenticationFilter
├── exception/      # GlobalExceptionHandler, excepciones tipadas
└── websocket/      # STOMP controller + NotificationService
```

**Por qué separar request/ y response/ en DTOs:**
- Son contratos distintos con ciclos de vida distintos
- `CreateOfferRequest` tiene campos opcionales que `OfferResponse` no
- Agrega un campo de respuesta sin romper el contrato de entrada
- Evita exponer campos internos accidentalmente

---

## Seguridad — flujo JWT

```
1. POST /api/auth/register
   → UserService.register() → bcrypt password → save User → generar JWT

2. POST /api/auth/login
   → UserDetailsService.loadByEmail() → verificar password → JWT (24h) + refreshToken (7d)

3. Request protegido:
   Header: Authorization: Bearer <token>
   → JwtAuthenticationFilter intercepta
   → JwtService.validateToken()
   → Si válido: setAuthentication() en SecurityContext
   → Controller recibe request autenticado

4. Token inválido/expirado:
   → 401 Unauthorized con mensaje descriptivo
```

**Por qué HS512 en lugar de RS256:**
- Proyecto single-server — no necesito verificación distribuida
- Más simple de configurar, suficiente para el caso de uso
- Si migra a microservicios → cambiar a RS256 con JWK endpoint

---

## Transacciones — el caso crítico

```java
// SessionService.java — transferencia de créditos
@Transactional
public SessionResponse completeSession(Long sessionId, Long userId) {
    Session session = sessionRepository.findById(sessionId)
        .orElseThrow(() -> new ResourceNotFoundException("Session", sessionId));

    // Validaciones de negocio ANTES de tocar dinero
    validateSessionOwner(session, userId);
    validateSessionStatus(session, SessionStatus.CONFIRMED);

    User student = session.getStudent();
    User teacher = session.getTeacher();
    int cost = session.getOffer().getCreditCost();

    // Si esto falla, TODO el método hace rollback
    if (student.getCredits() < cost) {
        throw new InsufficientCreditsException(student.getCredits(), cost);
    }

    student.setCredits(student.getCredits() - cost);
    teacher.setCredits(teacher.getCredits() + cost);
    session.setStatus(SessionStatus.COMPLETED);

    // Guardar todo atomicamente
    userRepository.save(student);
    userRepository.save(teacher);
    Session saved = sessionRepository.save(session);

    // Notificación DESPUÉS de que la transacción sea exitosa
    // (usando @TransactionalEventListener para garantizar post-commit)
    eventPublisher.publishEvent(new SessionCompletedEvent(saved));

    return sessionMapper.toResponse(saved);
}
```

**Decisión clave:** La notificación WebSocket se dispara con `@TransactionalEventListener(phase = AFTER_COMMIT)`, no dentro de la transacción. Esto garantiza que si el WebSocket falla, los créditos ya están transferidos correctamente.

---

## Manejo de errores — respuestas semánticas

```java
// GlobalExceptionHandler.java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(404).body(new ErrorResponse("NOT_FOUND", ex.getMessage()));
    }

    @ExceptionHandler(InsufficientCreditsException.class)
    public ResponseEntity<ErrorResponse> handleCredits(InsufficientCreditsException ex) {
        // 409 Conflict — el estado actual del recurso impide la operación
        return ResponseEntity.status(409).body(new ErrorResponse("INSUFFICIENT_CREDITS", ex.getMessage()));
    }

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleBusiness(BusinessException ex) {
        return ResponseEntity.status(ex.getStatus()).body(new ErrorResponse(ex.getCode(), ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        // 400 con lista de campos inválidos
        List<FieldError> errors = ex.getBindingResult().getFieldErrors()
            .stream()
            .map(fe -> new FieldError(fe.getField(), fe.getDefaultMessage()))
            .toList();
        return ResponseEntity.badRequest().body(new ValidationErrorResponse(errors));
    }
}
```

---

## WebSocket STOMP — notificaciones

```
Conexión:
  ws://api/ws → handshake HTTP → upgrade WebSocket
  CONNECT frame → autenticación JWT en header

Subscripciones:
  /user/queue/notifications → notificaciones personales
  /topic/offers/{skillId}   → nueva oferta de una habilidad (broadcast)

Envío post-transacción:
  SessionCompletedEvent → @TransactionalEventListener(AFTER_COMMIT)
  → NotificationService.sendToUser(teacherId, "Sesión completada, recibiste X créditos")
  → SimpMessagingTemplate.convertAndSendToUser(...)
```

---

## Mejoras priorizadas para próxima versión

1. **Redis para JWT blacklisting** — actualmente los tokens no se invalidan en logout
2. **Caché con @Cacheable** — el catálogo de habilidades (37 items, rara vez cambia)
3. **Rate limiting** — proteger endpoints de auth contra fuerza bruta
4. **Tests de integración** — `@SpringBootTest` con Testcontainers para PostgreSQL real
5. **Índices en base de datos** — `offers.status + skill_id` para búsquedas frecuentes

---

## Lecciones aprendidas en este proyecto

| Error | Solución implementada |
|---|---|
| Secrets en código | Variables de entorno, `@Value`, Railway Secrets |
| Lógica de negocio en Controller | Mover todo a Service, Controller solo valida input |
| Transacción incompleta sin rollback | `@Transactional` explícito con validación previa |
| N+1 en queries JPA | `@EntityGraph` en offers con fetch de skills |
| WebSocket antes de DB commit | `@TransactionalEventListener(AFTER_COMMIT)` |
