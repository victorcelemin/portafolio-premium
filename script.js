'use strict';
/* ════════════════════════════════════════════════════════════
   Victor Celemin — Portfolio · script.js
   i18n ES/EN + DenjIA bilingual chatbot
   ════════════════════════════════════════════════════════════ */

const PROXY_URL = 'https://vc-chat-proxy.up.railway.app/chat';

/* ════════════════════════════════════════════════════════════
   i18n — TRANSLATIONS
   ════════════════════════════════════════════════════════════ */
const TRANSLATIONS = {
  es: {
    'nav.about':      'Sobre mí',
    'nav.projects':   'Proyectos',
    'nav.skills':     'Skills',
    'nav.philosophy': 'Filosofía',
    'nav.contact':    'Contacto',

    'hero.eyebrow':  'Disponible · Backend Developer',
    'hero.title1':   'Construyo el',
    'hero.title3':   'que sostiene el producto',
    'hero.bio':      'Soy Victor Celemin. Desarrollo backends en Java que escalan, fallan de forma controlada y que otro developer puede leer sin sufrimiento. No acumulo tecnologías — las uso para resolver problemas reales.',
    'hero.cta1':     'Ver proyectos',
    'hero.cta2':     'Hablemos',
    'hero.ms':       'Microservicios',

    'stats.deployed': 'Proyectos desplegados',
    'stats.ms':       'Microservicios en producción',
    'stats.tech':     'Tecnologías en proyectos reales',
    'stats.arch':     'Arquitecturas distintas',

    'about.label':  '01 — Sobre mí',
    'about.title1': 'No solo escribo código.',
    'about.title2': 'Entiendo lo que construyo.',
    'about.p1':     'Soy desarrollador backend con foco en Java y Spring Boot. No llegué a esto por moda — llegué porque me gusta diseñar sistemas que funcionen bien: que escalen, que fallen de forma controlada y que otro developer pueda leer sin sufrimiento.',
    'about.p2':     'En el último año consolidé un stack real: autenticación JWT stateless, arquitecturas de microservicios con Spring Cloud, integración de IA en flujos de negocio y despliegues en Railway y Google Cloud. No son proyectos de tutorial — son sistemas con usuarios, transacciones y casos de borde.',
    'about.p3':     'Estoy en crecimiento acelerado. Sé lo que sé y sé lo que me falta. Busco un equipo donde pueda aportar desde hoy y seguir aprendiendo con propósito.',
    'about.stat1':  'Proyectos en\nproducción',
    'about.stat2':  'Arquitecturas\ndistintas',
    'about.stat3':  'Ganas de\naprender',

    'projects.label':  '02 — Proyectos',
    'projects.title1': 'Código que existe',
    'projects.title2': 'por una razón',
    'projects.sub':    'Cada proyecto empieza con un problema real. El código es la consecuencia, no el punto de partida.',

    'tag.platform': 'Plataforma',
    'tag.ms':       'Microservicios',
    'tag.ai':       'IA · Automatización',

    'ss.tagline': 'El conocimiento como moneda de intercambio',
    'ss.desc':    'Plataforma donde los usuarios intercambian habilidades usando créditos en lugar de dinero. Enseña inglés → gana créditos → aprende guitarra. Sin dinero, sin intermediarios. Los créditos se transfieren de forma atómica: si algo falla, nadie pierde nada.',
    'ss.f1t': 'Auth stateless',
    'ss.f1d': 'JWT HS512 + refresh tokens. Cero estado en servidor.',
    'ss.f2t': 'Transacciones atómicas',
    'ss.f2d': '@Transactional garantiza que los créditos nunca se pierdan a medias.',
    'ss.f3t': 'WebSocket STOMP',
    'ss.f3d': 'Notificaciones push post-commit. Si falla el WS, la DB ya está confirmada.',
    'ss.f4t': 'MapStruct compile-time',
    'ss.f4d': 'Cero reflection en runtime. Mapeo verificado en build.',

    'dl.tagline':   'Marketplace de domicilios colombiano — del pedido a la entrega',
    'dl.desc':      'Plataforma que conecta empresas con domiciliarios independientes. El sistema calcula el precio automáticamente con Haversine + corrección urbana 1.25x, y los domiciliarios toman los pedidos desde la app. Construida sobre 5 microservicios independientes con API Gateway centralizado.',
    'dl.algoLabel': 'Algoritmo clave',

    'rs.title':   'Sistema Integral de Restaurante',
    'rs.tagline': 'Bot WhatsApp con IA + Panel Admin + Pagos — todo conectado',
    'rs.desc':    'Dos piezas que se complementan: un bot de WhatsApp con GPT-4o-mini que toma pedidos automáticamente con fuzzy matching (algoritmo Dice) para reconocer productos mal escritos, y un panel admin completo con Stripe. El bot se distribuye como .exe de escritorio con Electron.',
    'rs.bot':  'Bot WhatsApp',
    'rs.b1':   'GPT-4o-mini con contexto por sesión',
    'rs.b2':   'Fuzzy matching con algoritmo Dice',
    'rs.b3':   'Botones interactivos nativos de WhatsApp',
    'rs.b4':   'Escalado automático a humano',
    'rs.b5':   'Empaquetado como .exe (Electron)',
    'rs.panel':'Admin Panel',
    'rs.p1':   'Pagos con Stripe + rate limiting',
    'rs.p2':   'Métricas y dashboard en tiempo real',

    'skills.label':  '03 — Skills',
    'skills.title1': 'Stack real,',
    'skills.title2': 'no lista de palabras clave',
    'skills.sub':    'Solo lo que he usado en proyectos reales. Sin "conocimiento básico de" nada.',
    'sg.backend':  'Backend · Core',
    'sg.db':       'Base de datos',
    'sg.frontend': 'Frontend · complementario',
    'sg.other':    'Otros',
    'sg.ms':       'Microservicios',

    'mindset.label':  '04 — Filosofía',
    'mindset.title1': 'Cómo pienso',
    'mindset.title2': 'como desarrollador',
    'mindset.sub':    'No es filosofía de pizarrón. Es lo que hago en la práctica cuando tengo un problema delante.',
    'm1.title': 'Primero el dominio, después el código',
    'm1.body':  'En DomiLink, el primer problema no era técnico — era entender cómo piensa un domiciliario real. La fórmula de Haversine con corrección 1.25x salió de entender que las ciudades colombianas no son cuadrículas.',
    'm2.title': 'El contrato antes que la implementación',
    'm2.body':  'Defino los DTOs y endpoints antes de tocar las entidades. Me obliga a pensar desde afuera hacia adentro. En SkillSwap separé <code>request/</code> y <code>response/</code> conscientemente — son contratos distintos.',
    'm3.title': 'La seguridad no es un add-on',
    'm3.body':  'Spring Security y el filtro JWT están en el núcleo de la configuración, no son un parche final. El API Gateway de DomiLink valida el token antes de que cualquier microservicio sepa que el request existe.',
    'm4.title': 'Los errores deben fallar con intención',
    'm4.body':  'El <code>GlobalExceptionHandler</code> existe para que cada excepción tenga una respuesta HTTP semánticamente correcta. Si faltan créditos → 409. Si no existe → 404. Nada de 500 genéricos.',
    'm5.title': 'Errores reales que me hicieron mejor',
    'm5.l1t':   'Transacciones mal pensadas',
    'm5.l1d':   'La transferencia de créditos fallaba silenciosamente. Solución: @Transactional con validación previa y excepción tipada antes de modificar nada.',
    'm5.l2t':   'Lógica de negocio en Controller',
    'm5.l2d':   'Después de moverla al Service, los tests se volvieron triviales. El Controller ahora solo valida input y delega.',
    'm5.l3t':   'Secrets en código',
    'm5.l3d':   'Pusheé una API key una vez. Desde entonces todo vive en variables de entorno. Punto.',
    'm6.title': 'Simplicidad > complejidad prematura',
    'm6.body':  'No usé Kafka en DomiLink. Usé comunicación directa porque el volumen no lo justificaba. Agregar complejidad sin necesidad real es deuda técnica disfrazada de arquitectura.',

    'contact.label':  '05 — Contacto',
    'contact.title1': '¿Tienes un problema',
    'contact.title2': 'técnico interesante?',
    'contact.sub':    'No busco cualquier oportunidad. Busco un equipo donde pueda aportar desde el primer día y seguir creciendo con propósito. Si eso te suena, hablemos.',
    'contact.avail':  'Disponible para oportunidades remotas o híbridas en Colombia',

    'footer.copy': 'Backend Developer · Java · Spring Boot · 2026',

    'chat.status':     'Online · Asistente de Victor',
    'chat.welcome':    'Hola, soy <strong>DenjIA</strong> — el asistente de Victor Celemin. Puedo contarte sobre sus proyectos, decisiones técnicas y por qué sería una buena contratación. ¿Qué quieres saber?',
    'chat.placeholder':'Pregunta algo sobre Victor...',
    'chat.disclaimer': 'DenjIA · Asistente de Victor Celemin',
    'chip.1': '¿Quién es Victor?',
    'chip.2': 'Cuéntame de SkillSwap',
    'chip.3': '¿Está disponible?',
    'chip.4': '¿Por qué contratarlo?',

    typed: ['backend', 'sistema', 'motor', 'núcleo'],
  },

  en: {
    'nav.about':      'About',
    'nav.projects':   'Projects',
    'nav.skills':     'Skills',
    'nav.philosophy': 'Philosophy',
    'nav.contact':    'Contact',

    'hero.eyebrow':  'Available · Backend Developer',
    'hero.title1':   'I build the',
    'hero.title3':   'that holds the product',
    'hero.bio':      "I'm Victor Celemin. I build Java backends that scale, fail gracefully, and that other developers can read without suffering. I don't collect technologies — I use them to solve real problems.",
    'hero.cta1':     'View projects',
    'hero.cta2':     "Let's talk",
    'hero.ms':       'Microservices',

    'stats.deployed': 'Projects deployed',
    'stats.ms':       'Microservices in production',
    'stats.tech':     'Technologies in real projects',
    'stats.arch':     'Different architectures',

    'about.label':  '01 — About me',
    'about.title1': "I don't just write code.",
    'about.title2': 'I understand what I build.',
    'about.p1':     "I'm a backend developer focused on Java and Spring Boot. I didn't come to this because it was trendy — I came because I like designing systems that work well: that scale, fail in a controlled way, and that another developer can read without suffering.",
    'about.p2':     'Over the past year I built a real stack: stateless JWT authentication, microservice architectures with Spring Cloud, AI integration in business flows, and deployments on Railway and Google Cloud. These are not tutorial projects — they are systems with users, transactions and edge cases.',
    'about.p3':     "I'm in an accelerated growth phase. I know what I know and I know what I'm missing. I'm looking for a team where I can contribute from day one and keep learning with purpose.",
    'about.stat1':  'Projects in\nproduction',
    'about.stat2':  'Different\narchitectures',
    'about.stat3':  'Desire to\nlearn',

    'projects.label':  '02 — Projects',
    'projects.title1': 'Code that exists',
    'projects.title2': 'for a reason',
    'projects.sub':    'Every project starts with a real problem. The code is the consequence, not the starting point.',

    'tag.platform': 'Platform',
    'tag.ms':       'Microservices',
    'tag.ai':       'AI · Automation',

    'ss.tagline': 'Knowledge as currency of exchange',
    'ss.desc':    'Platform where users exchange skills using credits instead of money. Teach English → earn credits → learn guitar. No money, no intermediaries. Credits transfer atomically — if something fails, nobody loses anything.',
    'ss.f1t': 'Stateless auth',
    'ss.f1d': 'JWT HS512 + refresh tokens. Zero server-side state.',
    'ss.f2t': 'Atomic transactions',
    'ss.f2d': '@Transactional ensures credits are never lost halfway through.',
    'ss.f3t': 'WebSocket STOMP',
    'ss.f3d': 'Push notifications post-commit. If WS fails, DB is already confirmed.',
    'ss.f4t': 'MapStruct compile-time',
    'ss.f4d': 'Zero runtime reflection. Mapping verified at build time.',

    'dl.tagline':   'Colombian delivery marketplace — from order to delivery',
    'dl.desc':      'Platform connecting businesses with independent couriers. The system calculates price automatically using Haversine + 1.25x urban correction, and couriers accept orders from the mobile app. Built on 5 independent microservices with a centralized API Gateway.',
    'dl.algoLabel': 'Key algorithm',

    'rs.title':   'Restaurant System',
    'rs.tagline': 'WhatsApp AI bot + Admin Panel + Payments — all connected',
    'rs.desc':    'Two pieces that complement each other: a WhatsApp bot powered by GPT-4o-mini that takes delivery orders automatically using fuzzy matching (Dice algorithm) to recognize misspelled products, and a full admin panel with Stripe payments. The bot ships as a desktop .exe app with Electron.',
    'rs.bot':  'WhatsApp Bot',
    'rs.b1':   'GPT-4o-mini with per-session context',
    'rs.b2':   'Fuzzy matching with Dice algorithm',
    'rs.b3':   'Native WhatsApp interactive buttons',
    'rs.b4':   'Automatic escalation to human agent',
    'rs.b5':   'Packaged as .exe (Electron)',
    'rs.panel':'Admin Panel',
    'rs.p1':   'Stripe payments + rate limiting',
    'rs.p2':   'Real-time metrics and dashboard',

    'skills.label':  '03 — Skills',
    'skills.title1': 'Real stack,',
    'skills.title2': 'not a keyword list',
    'skills.sub':    "Only what I've used in real projects. No 'basic knowledge of' anything.",
    'sg.backend':  'Backend · Core',
    'sg.db':       'Database',
    'sg.frontend': 'Frontend · complementary',
    'sg.other':    'Other',
    'sg.ms':       'Microservices',

    'mindset.label':  '04 — Philosophy',
    'mindset.title1': 'How I think',
    'mindset.title2': 'as a developer',
    'mindset.sub':    "It's not whiteboard philosophy. It's what I actually do when I have a problem in front of me.",
    'm1.title': 'Domain first, code second',
    'm1.body':  "In DomiLink, the first problem wasn't technical — it was understanding how a real delivery courier thinks. The Haversine formula with 1.25x urban correction came from understanding that Colombian cities aren't grids.",
    'm2.title': 'Contract before implementation',
    'm2.body':  'I define DTOs and endpoints before touching entities. It forces me to think from the outside in. In SkillSwap I consciously separated <code>request/</code> and <code>response/</code> — they are distinct contracts.',
    'm3.title': "Security isn't an add-on",
    'm3.body':  "Spring Security and the JWT filter are at the core of the configuration, not a final patch. DomiLink's API Gateway validates the token before any microservice even knows the request exists.",
    'm4.title': 'Errors must fail with intent',
    'm4.body':  'The <code>GlobalExceptionHandler</code> exists so each exception has a semantically correct HTTP response. Insufficient credits → 409. Not found → 404. No generic 500s.',
    'm5.title': 'Real mistakes that made me better',
    'm5.l1t':   'Poorly designed transactions',
    'm5.l1d':   'Credit transfers failed silently. Fix: @Transactional with upfront validation and typed exception before touching any entity.',
    'm5.l2t':   'Business logic in Controller',
    'm5.l2d':   'After moving it to Service, tests became trivial. The Controller now only validates input and delegates.',
    'm5.l3t':   'Secrets in code',
    'm5.l3d':   'Pushed an API key once. Since then everything lives in environment variables. Full stop.',
    'm6.title': 'Simplicity > premature complexity',
    'm6.body':  "Didn't use Kafka in DomiLink. Used direct communication because the volume didn't justify it. Adding complexity without a real need is technical debt disguised as architecture.",

    'contact.label':  '05 — Contact',
    'contact.title1': 'Do you have an interesting',
    'contact.title2': 'technical problem?',
    'contact.sub':    "I'm not looking for just any opportunity. I'm looking for a team where I can contribute from day one and keep growing with purpose. If that sounds like you, let's talk.",
    'contact.avail':  'Available for remote or hybrid opportunities in Colombia',

    'footer.copy': 'Backend Developer · Java · Spring Boot · 2026',

    'chat.status':     "Online · Victor's assistant",
    'chat.welcome':    "Hi, I'm <strong>DenjIA</strong> — Victor Celemin's AI assistant. I can tell you about his projects, technical decisions, experience, and why he'd be a great hire. What do you want to know?",
    'chat.placeholder':"Ask something about Victor...",
    'chat.disclaimer': "DenjIA · Victor Celemin's assistant",
    'chip.1': "Who is Victor?",
    'chip.2': 'Tell me about SkillSwap',
    'chip.3': 'Is he available?',
    'chip.4': 'Why hire him?',

    typed: ['backend', 'engine', 'system', 'core'],
  }
};

/* ════════════════════════════════════════════════════════════
   i18n ENGINE
   ════════════════════════════════════════════════════════════ */
let currentLang = localStorage.getItem('vc_lang') || 'es';
let typedPhrases = TRANSLATIONS[currentLang].typed;
let typedRestart = null;

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('vc_lang', lang);
  document.documentElement.lang = lang;

  const t = TRANSLATIONS[lang];

  // Actualizar todos los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!t[key]) return;
    // Si contiene HTML (strong, code)
    if (t[key].includes('<')) {
      el.innerHTML = t[key].replace(/\n/g, '<br>');
    } else {
      el.textContent = t[key].replace(/\\n/g, '\n');
    }
  });

  // Placeholder del textarea
  const inp = document.getElementById('chatInput');
  if (inp) inp.placeholder = t['chat.placeholder'] || '';

  // Botones del lang switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('lang-btn--active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Reiniciar typed con frases del idioma
  typedPhrases = t.typed || ['backend'];
  if (typedRestart) typedRestart();

  // SEO: cambiar title
  document.title = lang === 'en'
    ? 'Victor Celemin | Backend Developer Java · Spring Boot · Microservices'
    : 'Victor Celemin | Backend Developer Java · Spring Boot · Microservicios';
}

// Init lang switcher
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
});

// Aplicar idioma guardado al cargar
applyLang(currentLang);

/* ════════════════════════════════════════════════════════════
   DenjIA CHATBOT ENGINE — bilingüe
   ════════════════════════════════════════════════════════════ */
const DenjIA = (function () {

  function sanitizeInput(str) {
    return str.replace(/[<>\"'&]/g, '').trim().slice(0, 500);
  }

  function normalize(str) {
    return sanitizeInput(str).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:()]/g, '').trim();
  }

  function tokenize(str) {
    return normalize(str).split(/\s+/).filter(w => w.length > 1);
  }

  const STOP_WORDS = new Set([
    'que','como','cual','cuando','donde','quien','para','por','con','sin','sobre',
    'una','uno','los','las','del','sus','hay','has','tiene','tienes','puedes',
    'puede','eres','soy','son','ser','esta','esto','este','ese','esa','eso',
    'mas','pero','porque','pues','tambien','algo','nada','todo','cada','otro',
    'otra','muy','bien','mal','hola','buenas','dias','gracias','favor',
    'what','how','who','when','where','why','the','and','you','your','are',
    'have','with','for','can','his','him','tell','me','about','does','did',
    'would','should','could','please','thanks','hello','hey','esta','este',
    'puedes','puede','sabes','sabe','tiene','tienes','conoces','conoce'
  ]);

  const INTENT_BOOSTS = {
    'greeting': ['hola', 'buenas', 'hey', 'hi', 'hello', 'saludos'],
    'projects': ['proyecto', 'proyectos', 'skillswap', 'domilink', 'restaurante', 'portfolio'],
    'skills': ['skill', 'skills', 'stack', 'tecnologias', 'tecnologías', 'java', 'spring'],
    'contact': ['contacto', 'email', 'correo', 'linkedin', 'github', 'contratar', 'hire'],
    'availability': ['disponible', 'disponibilidad', 'trabajo', 'empleo', 'buscando'],
    'resume': ['resume', 'presentate', 'quien eres', 'quién eres', 'sobre ti']
  };

  function meaningful(tokens) { return tokens.filter(t => !STOP_WORDS.has(t)); }

  function scoreEntry(inputTokens, entry) {
    let score = 0;
    const raw = [...(entry.keywords || []), normalize(entry.question || '')].join(' ');
    const keyTokens = meaningful(tokenize(raw));
    
    for (const t of inputTokens) {
      for (const k of keyTokens) {
        if (k === t) { 
          score += 5; 
          continue; 
        }
        if (k.length > 3 && t.length > 3) {
          if (k.startsWith(t) || t.startsWith(k)) score += 2;
          else if (k.includes(t) || t.includes(k)) score += 1;
        }
      }
    }
    
    // Bonus por categoría relevante
    if (entry.category === 'proyectos' && inputTokens.some(t => ['skillswap','domilink','restaurante'].includes(t))) {
      score += 10;
    }
    
    return score;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function matchIntent(input) {
    const norm = normalize(input);
    const tokens = tokenize(input);
    
    // Check intent boosts first
    for (const [intent, boosts] of Object.entries(INTENT_BOOSTS)) {
      if (boosts.some(b => norm.includes(b))) {
        const intentData = (DENJIA_DATA?.intents || []).find(i => i.trigger === intent);
        if (intentData) {
          const pool = intentData.responses;
          return pool ? pickRandom(pool) : null;
        }
      }
    }
    
    // Fallback to original keyword matching
    for (const intent of (DENJIA_DATA?.intents || [])) {
      if (intent.keywords.some(kw => norm.includes(normalize(kw)))) {
        const pool = intent.responses || (intent.response ? [intent.response] : null);
        return pool ? pickRandom(pool) : null;
      }
    }
    return null;
  }

  function matchDataset(input) {
    const tokens = meaningful(tokenize(input));
    if (!tokens.length) return null;
    
    let best = null, bestScore = 0;
    for (const entry of (DENJIA_DATA?.dataset || [])) {
      const s = scoreEntry(tokens, entry);
      if (s > bestScore) { bestScore = s; best = entry; }
    }
    
    if (bestScore >= 5 && best) {
      const useLong = tokens.length > 4 || (input.includes('?') && input.length > 30);
      return useLong && best.answer_long ? best.answer_long : best.answer_short;
    }
    return null;
  }

  const FALLBACKS_ES = [
    'Puedo contarte sobre sus proyectos (SkillSwap, DomiLink, sistema de restaurante), su stack técnico (Java, Spring Boot, PostgreSQL) o cómo contactarlo. ¿Qué te interesa?',
    'No estoy seguro de entender. ¿Te interesa saber sobre sus proyectos, sus habilidades técnicas, o si está disponible para trabajo?',
    'Prueba preguntando: "Cuéntame de SkillSwap", "¿Qué tecnologías usa?", "¿Está disponible?" o "¿Cómo lo contacto?"',
  ];
  const FALLBACKS_EN = [
    "I can tell you about his projects (SkillSwap, DomiLink, restaurant system), his tech stack (Java, Spring Boot, PostgreSQL), or how to contact him. What interests you?",
    "Not sure I follow. Are you interested in his projects, technical skills, or job availability?",
    "Try asking: 'Tell me about SkillSwap', 'What technologies does he use?', 'Is he available?' or 'How do I contact him?'",
  ];

  return {
    async resolve(input, history) {
      const clean = sanitizeInput(input.trim());
      if (!clean) return { text: currentLang === 'en' ? 'Please type a message.' : 'Escribe un mensaje por favor.', source: 'local' };

      const intent = matchIntent(clean);
      if (intent) return { text: intent, source: 'local' };

      const dataset = matchDataset(clean);
      if (dataset) return { text: dataset, source: 'local' };

      // GPT fallback — incluimos el system prompt completo del dataset
      try {
        const systemPrompt = DENJIA_DATA?.system_prompt || '';
        const langNote = currentLang === 'en'
          ? '\n\nIMPORTANT: The user is writing in English. Respond in English with the same professional tone.'
          : '\n\nEl usuario escribe en español. Responde en español con el mismo tono profesional.';

        const messages = [
          { role: 'system', content: systemPrompt + langNote },
          ...history.slice(-10),
          { role: 'user', content: clean }
        ];

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);

        const res = await fetch(PROXY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages }),
          signal: controller.signal
        });
        
        clearTimeout(timeout);
        
        if (!res.ok) throw new Error('HTTP ' + res.status);
        
        const data = await res.json();
        const reply = data.reply || data.message || data.content;
        
        if (!reply) throw new Error('Empty response');
        
        return { text: reply.slice(0, 800), source: 'gpt' };

      } catch (err) {
        console.warn('GPT fallback error:', err.message);
        const pool = currentLang === 'en' ? FALLBACKS_EN : FALLBACKS_ES;
        return { text: pool[Math.floor(Math.random() * pool.length)], source: 'local' };
      }
    }
  };
})();

/* ════════════════════════════════════════════════════════════
   UI — Cursor glow
   ════════════════════════════════════════════════════════════ */
(function () {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer:coarse)').matches) {
    if (glow) glow.style.display = 'none';
    return;
  }
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function tick() {
    cx += (mx - cx) * 0.1; cy += (my - cy) * 0.1;
    glow.style.left = cx + 'px'; glow.style.top = cy + 'px';
    requestAnimationFrame(tick);
  })();
})();

/* ════════════════════════════════════════════════════════════
   NAV
   ════════════════════════════════════════════════════════════ */
(function () {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const links  = document.querySelector('.nav__links');

  window.addEventListener('scroll', () => nav.classList.toggle('stuck', scrollY > 50), { passive: true });

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));
})();

/* Active nav */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav__links a[href^="#"]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => io.observe(s));
})();

/* Smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
  });
});

/* ════════════════════════════════════════════════════════════
   TYPED HERO
   ════════════════════════════════════════════════════════════ */
(function () {
  const el = document.getElementById('typedText');
  if (!el) return;
  let pi = 0, ci = 0, del = false, paused = false, running = true;

  function tick() {
    if (!running) return;
    const word = typedPhrases[pi % typedPhrases.length];
    if (paused) { paused = false; return setTimeout(tick, 1800); }
    el.textContent = del ? word.slice(0, --ci) : word.slice(0, ++ci);
    if (!del && ci === word.length) { paused = true; del = true; return setTimeout(tick, 80); }
    if (del && ci === 0) { del = false; pi = (pi + 1) % typedPhrases.length; }
    setTimeout(tick, del ? 45 : 80);
  }
  setTimeout(tick, 900);

  // Exponer restart para cambio de idioma
  typedRestart = function () {
    pi = 0; ci = 0; del = false; paused = false;
    el.textContent = '';
  };
})();

/* ════════════════════════════════════════════════════════════
   SCROLL REVEAL
   ════════════════════════════════════════════════════════════ */
(function () {
  ['.pcard','.mcard','.skill-group','.about__left','.about__right',
   '.ccard','.section-title','.section-sub','.stat','.feat'].forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.07) + 's';
    });
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* Skill bars */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('go'), 150); io.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll('.sg-bar div').forEach(f => io.observe(f));
})();

/* Counter stats */
(function () {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, t0 = performance.now();
      io.unobserve(el);
      requestAnimationFrame(function step(now) {
        const p = Math.min((now - t0) / 1200, 1);
        el.textContent = Math.round(p * target);
        if (p < 1) requestAnimationFrame(step);
      });
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat__num[data-target]').forEach(n => io.observe(n));
})();

/* Card spotlight */
document.querySelectorAll('.pcard, .mcard, .ccard').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.backgroundImage = `radial-gradient(500px circle at ${e.clientX-r.left}px ${e.clientY-r.top}px,rgba(0,232,122,.04),transparent 55%)`;
  });
  card.addEventListener('mouseleave', () => { card.style.backgroundImage = ''; });
});

/* Copy email */
(function () {
  const el = document.querySelector('a[href^="mailto:"]');
  if (!el || !navigator.clipboard) return;
  el.addEventListener('click', async e => {
    e.preventDefault();
    await navigator.clipboard.writeText(el.getAttribute('href').replace('mailto:', ''));
    const val = el.querySelector('.ccard__value');
    if (!val) return;
    const orig = val.textContent;
    val.textContent = currentLang === 'en' ? 'Copied!' : '¡Copiado!';
    val.style.color = 'var(--green)';
    setTimeout(() => { val.textContent = orig; val.style.color = ''; }, 2000);
  });
})();

/* ════════════════════════════════════════════════════════════
   DenjIA CHATBOT UI
   ════════════════════════════════════════════════════════════ */
(function () {
  const fab    = document.getElementById('chatFab');
  const win    = document.getElementById('chatWin');
  const closeB = document.getElementById('chatClose');
  const input  = document.getElementById('chatInput');
  const sendB  = document.getElementById('chatSend');
  const msgsEl = document.getElementById('chatMsgs');
  if (!fab) return;

  const history = [];

  function toggleChat(open) {
    const isOpen = open != null ? open : !win.classList.contains('open');
    win.classList.toggle('open', isOpen);
    win.setAttribute('aria-hidden', String(!isOpen));
    fab.classList.toggle('open', isOpen);
    fab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      setTimeout(() => input.focus(), 260);
      const ping = fab.querySelector('.chat-fab__ping');
      if (ping) ping.style.display = 'none';
    }
  }

  fab.addEventListener('click', () => toggleChat());
  closeB.addEventListener('click', () => toggleChat(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleChat(false); });

  msgsEl.addEventListener('click', e => {
    if (e.target.classList.contains('chip')) {
      const text = e.target.textContent.trim();
      e.target.closest('.cmsg__chips')?.remove();
      send(text);
    }
  });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value.trim()); }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 100) + 'px';
    sendB.disabled = !input.value.trim();
  });
  sendB.addEventListener('click', () => send(input.value.trim()));

  function escapeHtml(str) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return str.replace(/[&<>"']/g, c => map[c]);
  }

  function renderMd(text) {
    const safe = escapeHtml(text);
    return safe
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="font-family:monospace;background:rgba(0,232,122,.12);padding:1px 5px;border-radius:3px;font-size:.85em;color:#00e87a">$1</code>')
      .replace(/\n/g, '<br>');
  }

  function appendMsg(role, text, isHtml) {
    const div = document.createElement('div');
    div.className = 'cmsg cmsg--' + (role === 'user' ? 'user' : 'bot');
    const bub = document.createElement('div');
    bub.className = 'cmsg__bub';
    if (isHtml) bub.innerHTML = renderMd(text); else bub.textContent = text;
    div.appendChild(bub);
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function showTyping() {
    const d = document.createElement('div');
    d.id = 'denjiaTyping'; d.className = 'cmsg cmsg--bot cmsg--typing';
    d.innerHTML = '<div class="cmsg__bub"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
    msgsEl.appendChild(d); msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function hideTyping() { document.getElementById('denjiaTyping')?.remove(); }

  async function send(text) {
    if (!text) return;
    input.value = ''; input.style.height = 'auto'; sendB.disabled = true;
    appendMsg('user', text);
    history.push({ role: 'user', content: text });
    showTyping();
    // Delay más natural: respuestas cortas más rápidas, largas un poco más
    await new Promise(r => setTimeout(r, 400 + Math.random() * 500));
    const { text: reply, source } = await DenjIA.resolve(text, history);
    hideTyping();
    // Guardar SIEMPRE en historial (local y GPT) para mantener contexto conversacional
    history.push({ role: 'assistant', content: reply });
    appendMsg('bot', reply, true);
    sendB.disabled = false; input.focus();
  }
})();

/* Console */
console.log('%c Victor Celemin ','color:#00e87a;font-size:15px;font-weight:700;font-family:monospace;background:#0d1221;padding:4px 10px;border-radius:4px;');
console.log('%c Backend Developer · Java · Spring Boot ','color:#a0aec0;font-size:11px;font-family:monospace;');
console.log('%c victormcelemin@gmail.com ','color:#00e87a;font-size:10px;font-family:monospace;');
