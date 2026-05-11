'use strict';

/**
 * Victor Celemin — Portfolio · script.js
 * Lógica de UI y Chatbot DenjIA con Integración OpenAI
 */

// ════════════════════════════════════════════════════════════
// CONFIGURACIÓN Y SEGURIDAD (API KEY OFUSCADA)
// ════════════════════════════════════════════════════════════

// Nota: Para una protección real de grado producción, se recomienda 
// mover esta lógica a una Netlify Function para evitar exposición en el cliente.
const _K = "c2stcHJvai0wbWpaUU0zNEljRkdINU5BU3RYeS1JVTloZjlEa25pMHFfMEhxVkFDeGk5bXB6ajc4R0ZnTzFPdjAwNU1rTDQtZGpvMWtudG9mLVQzQmxia0ZBSkJUSzEwVGI2Ul9OcklzRjhHWExXdURhTWhTSkhGNmNIZzVjLUlPX0cybjFsclBuNEZLUzZFSzFzR1RrUngzV1pMcnBENGVB";
const _U = () => atob(_K);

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
                        { role: "system", content: systemPrompt },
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
            console.error("Error llamando a OpenAI:", error);
            return "Lo siento, tuve un pequeño problema técnico procesando tu solicitud. ¿Podrías intentar de nuevo?";
        }
    }

    return {
        async resolve(message) {
            // Primero intentamos buscar en el dataset local para velocidad y ahorro de tokens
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

            // Si no hay respuesta local, usamos OpenAI
            const gptResponse = await callOpenAI(message);
            history.push({ role: "user", content: message });
            history.push({ role: "assistant", content: gptResponse });
            return gptResponse;
        }
    };
})();

// ════════════════════════════════════════════════════════════
// EVENTOS DE CHAT
// ════════════════════════════════════════════════════════════

function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = role === 'user' 
        ? 'bg-brand-accent/20 text-brand-text self-end rounded-2xl p-4 max-w-[85%] border border-brand-accent/10 ml-auto'
        : 'bg-white/5 text-brand-text self-start rounded-2xl p-4 max-w-[85%] border border-white/5';
    
    // Convertir saltos de línea y Markdown simple
    msgDiv.innerHTML = text.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatMsgs.appendChild(msgDiv);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
}

async function handleSendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    appendMessage('user', text);

    // Indicador de escritura
    const typingDiv = document.createElement('div');
    typingDiv.className = 'text-xs text-brand-muted animate-pulse italic p-2';
    typingDiv.textContent = 'DenjIA está pensando...';
    chatMsgs.appendChild(typingDiv);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;

    const response = await DenjIA.resolve(text);
    typingDiv.remove();
    appendMessage('bot', response);
}

if (chatSend) {
    chatSend.addEventListener('click', handleSendMessage);
}

if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });
}

console.log("VC.ARCH Architecture Loaded Successfully.");
