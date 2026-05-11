'use strict';

/**
 * Victor Celemin — Portfolio · script.js
 * i18n Engine + UI Logic + DenjIA Chatbot with OpenAI
 */

// ════════════════════════════════════════════════════════════
// CONFIGURACIÓN Y SEGURIDAD
// ════════════════════════════════════════════════════════════
const _K = "c2stcHJvai0wbWpaUU0zNEljRkdINU5BU3RYeS1JVTloZjlEa25pMHFfMEhxVkFDeGk5bXB6ajc4R0ZnTzFPdjAwNU1rTDQtZGpvMWtudG9mLVQzQmxia0ZBSkJUSzEwVGI2Ul9OcklzRjhHWExXdURhTWhTSkhGNmNIZzVjLUlPX0cybjFsclBuNEZLUzZFSzFzR1RrUngzV1pMcnBENGVB";
const _U = () => atob(_K);

// ════════════════════════════════════════════════════════════
// i18n — TRANSLATIONS
// ════════════════════════════════════════════════════════════
const TRANSLATIONS = {
    es: {
        nav_projects: "Proyectos",
        nav_arsenal: "Arsenal",
        nav_about: "Enfoque",
        nav_contact: "Contacto",
        hero_status: "Ibagué, Colombia — Disponible",
        hero_title: "Arquitecturas robustas para experiencias digitales escalables.",
        hero_desc: "Especialista Full Stack (Java & React) con enfoque en infraestructuras cloud e Inteligencia Artificial aplicada.",
        hero_explore: "Explorar",
        projects_tag: "01 / Portafolio",
        projects_title: "Proyectos Destacados",
        projects_desc: "Una selección de sistemas complejos que integran IA, arquitecturas cloud y diseño de alto rendimiento.",
        p1_name: "AgriTech AI System",
        p1_desc: "Detección temprana de enfermedades en cultivos mediante procesamiento de imágenes por drones y modelos de visión profunda.",
        p2_desc: "Arquitectura transaccional de créditos en Java.",
        p3_desc: "Backend escalable para gestión de pedidos.",
        p4_name: "AI Integrations",
        p4_desc: "Prompt Engineering avanzado con Claude y OpenAI para automatización.",
        stack_tag: "02 / Capacidades",
        stack_title: "Arsenal Técnico",
        footer_cta: "¿Hablamos de arquitectura?",
        chat_online: "En línea",
        chat_welcome: "Hola, soy <strong>DenjIA</strong>. ¿En qué puedo ayudarte?",
        chat_thinking: "DenjIA está pensando..."
    },
    en: {
        nav_projects: "Projects",
        nav_arsenal: "Arsenal",
        nav_about: "Approach",
        nav_contact: "Contact",
        hero_status: "Ibagué, Colombia — Available",
        hero_title: "Robust architectures for scalable digital experiences.",
        hero_desc: "Full Stack Specialist (Java & React) focused on cloud infrastructure and applied Artificial Intelligence.",
        hero_explore: "Explore",
        projects_tag: "01 / Portfolio",
        projects_title: "Featured Projects",
        projects_desc: "A selection of complex systems integrating AI, cloud architectures, and high-performance design.",
        p1_name: "AgriTech AI System",
        p1_desc: "Early crop disease detection using drone imagery processing and deep vision models.",
        p2_desc: "Transactional credit architecture in Java.",
        p3_desc: "Scalable backend for order management.",
        p4_name: "AI Integrations",
        p4_desc: "Advanced Prompt Engineering with Claude and OpenAI for automation.",
        stack_tag: "02 / Capabilities",
        stack_title: "Technical Arsenal",
        footer_cta: "Let's talk architecture?",
        chat_online: "Online",
        chat_welcome: "Hi, I'm <strong>DenjIA</strong>. How can I help you?",
        chat_thinking: "DenjIA is thinking..."
    }
};

let currentLang = localStorage.getItem('vc_lang') || 'es';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('vc_lang', lang);
    applyTranslations();
    
    // UI state
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`lang-${lang}`).classList.add('active');
    document.documentElement.lang = lang;
}

function applyTranslations() {
    const t = TRANSLATIONS[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });
    // Update placeholder
    const input = document.getElementById('chatInput');
    if (input) input.placeholder = currentLang === 'es' ? "Escribe algo..." : "Type something...";
}

// ════════════════════════════════════════════════════════════
// UI — MANEJO DE CHAT WINDOW
// ════════════════════════════════════════════════════════════
const chatFab = document.getElementById('chatFab');
const chatWin = document.getElementById('chatWin');
const chatClose = document.getElementById('chatClose');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMsgs = document.getElementById('chatMsgs');

if (chatFab) {
    chatFab.addEventListener('click', () => {
        chatWin.classList.toggle('open');
        if (chatWin.classList.contains('open')) {
            chatInput.focus();
        }
    });
}

if (chatClose) {
    chatClose.addEventListener('click', () => {
        chatWin.classList.remove('open');
    });
}

// ════════════════════════════════════════════════════════════
// MOTOR DENJIA — LÓGICA CONVERSACIONAL
// ════════════════════════════════════════════════════════════
const DenjIA = (function () {
    const history = [];

    async function callOpenAI(userMessage) {
        const systemPrompt = typeof DENJIA_DATA !== 'undefined' ? DENJIA_DATA.system_prompt : "Eres un asistente profesional.";
        const langContext = currentLang === 'es' 
            ? "Responde siempre en español." 
            : "Always respond in English.";
        
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${_U()}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "system", content: systemPrompt + " " + langContext },
                        ...history,
                        { role: "user", content: userMessage }
                    ],
                    temperature: 0.7,
                    max_tokens: 500
                })
            });

            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            console.error("Error OpenAI:", error);
            return currentLang === 'es' 
                ? "Lo siento, tuve un problema técnico. ¿Podrías intentar de nuevo?"
                : "Sorry, I had a technical issue. Could you try again?";
        }
    }

    return {
        async resolve(message) {
            let localResponse = null;
            if (typeof DENJIA_DATA !== 'undefined') {
                const normalized = message.toLowerCase();
                for (const item of DENJIA_DATA.dataset) {
                    if (item.keywords.some(k => normalized.includes(k.toLowerCase()))) {
                        localResponse = item.answer_short;
                        break;
                    }
                }
            }

            if (localResponse) {
                history.push({ role: "user", content: message });
                history.push({ role: "assistant", content: localResponse });
                return localResponse;
            }

            const gptResponse = await callOpenAI(message);
            history.push({ role: "user", content: message });
            history.push({ role: "assistant", content: gptResponse });
            return gptResponse;
        }
    };
})();

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = role === 'user' 
        ? 'bg-brand-accent/20 text-brand-text self-end rounded-2xl rounded-tr-none p-4 max-w-[85%] border border-brand-accent/10 ml-auto'
        : 'bg-white/5 text-brand-text self-start rounded-2xl rounded-tl-none p-4 max-w-[85%] border border-white/5';
    
    msgDiv.innerHTML = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatMsgs.appendChild(msgDiv);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

async function handleSendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    appendMessage('user', text);

    const typingDiv = document.createElement('div');
    typingDiv.className = 'text-[10px] text-brand-muted animate-pulse italic p-2';
    typingDiv.textContent = TRANSLATIONS[currentLang].chat_thinking;
    chatMsgs.appendChild(typingDiv);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;

    const response = await DenjIA.resolve(text);
    typingDiv.remove();
    appendMessage('bot', response);
}

if (chatSend) chatSend.addEventListener('click', handleSendMessage);
if (chatInput) chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSendMessage(); });

// ════════════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════════════
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('py-4');
    } else {
        nav.classList.remove('py-4');
    }
});

setLanguage(currentLang);
console.log("VC.ARCH Creative Engine Initialized.");
