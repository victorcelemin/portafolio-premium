# SkillSwap / Portfolio — Guía de Ejecución

Este archivo contiene las instrucciones necesarias para ejecutar, mantener y desarrollar este proyecto.

## Requisitos Previos
- Servidor local (ej. Live Server de VS Code, Python `http.server`, o Node.js `serve`).
- Conexión a internet para recursos externos (Fuentes de Google, Tailwind CSS).

## Ejecución Local
Para visualizar el portafolio en un entorno local:
1. Navega a la raíz del proyecto.
2. Ejecuta un servidor estático:
   ```bash
   # Usando Python
   python -m http.server 8000
   # Usando Node.js
   npx serve .
   ```
3. Abre `http://localhost:8000` en tu navegador.

## Estructura del Proyecto
- `index.html`: Punto de entrada principal y estructura del portafolio.
- `styles.css`: Estilos personalizados y configuraciones de diseño.
- `script.js`: Lógica interactiva y manejo de datos.
- `dataset.js`: Repositorio de datos para proyectos y skills.

## Flujo de Trabajo
1. **Investigación:** Analizar `ARQUITECTURA_SKILLSWAP.md` para entender el trasfondo técnico.
2. **Desarrollo:** Realizar cambios quirúrgicos en los archivos correspondientes siguiendo la estética minimalista.
3. **Validación:** Verificar que el diseño sea responsivo y que los enlaces (GitHub, LinkedIn, Deployments) funcionen correctamente.

## Notas de Despliegue
- El dominio principal es `jswitchcraft.xyz`.
- Despliegue actual identificado en Netlify: `https://verdant-kataifi-d1035a.netlify.app`.
- Backend alojado en Railway.
