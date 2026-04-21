// =====================
// MAIN APP CONTROLLER
// =====================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupNavigation();
  setupLanguageSwitcher();
  setupParticles();
  initWeather();
  initDiagnosis();
  initVoice();
  initChat();
  renderDashDecisions();
  renderFullDecisions();
  renderAlerts();
  applyTranslations();
  initDashboardStats(); // dynamic counters — must run after renderAlerts
}

// ---- NAVIGATION ----
function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      switchTab(tab);
      // Close sidebar on mobile
      if (window.innerWidth < 900) {
        document.getElementById('sidebar')?.classList.remove('open');
      }
    });
  });

  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });

  // Quick diagnose from dashboard
  document.getElementById('quickUploadZone')?.addEventListener('click', () => switchTab('diagnose'));
}

function switchTab(tab) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const section = document.getElementById(`tab-${tab}`);
  const navBtn = document.getElementById(`nav-${tab}`);
  if (section) section.classList.add('active');
  if (navBtn) navBtn.classList.add('active');

  const titles = {
    dashboard: 'Dashboard',
    diagnose: 'Crop Diagnosis',
    advisory: 'Smart Advisory',
    chat: 'AI Assistant',
    decisions: 'Decision Support'
  };
  const topTitle = document.getElementById('topbarTitle');
  if (topTitle) topTitle.textContent = titles[tab] || tab;

  if (tab === 'advisory') renderAdvisory();
  if (tab === 'decisions') renderFullDecisions();
}

// ---- LANGUAGE SWITCHER ----
function setupLanguageSwitcher() {
  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    // Set initial value based on currentLang (which defaults to 'en')
    langSelect.value = currentLang;
    
    langSelect.addEventListener('change', (e) => {
      setLanguage(e.target.value);
      // Re-render dynamic content
      renderDashDecisions();
      renderAlerts();
    });
  }
}

// ---- CHAT ----
function initChat() {
  document.getElementById('sendBtn')?.addEventListener('click', sendChatMessage);
  document.getElementById('chatInput')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendChatMessage();
  });
  applyTranslations(); // loads quick questions
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if (!input || !messages) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  // User bubble
  appendMessage(text, 'user');

  // Typing indicator — shorter delay for better UX
  const typingId = showTyping();

  setTimeout(() => {
    removeTyping(typingId);
    // Pass currentLang so Telugu/Hindi responses are selected correctly
    const response = getChatResponse(text, currentLang);
    appendMessage(response, 'bot');
    speakText(response);
  }, 900 + Math.random() * 500);
}

function appendMessage(text, role) {
  const messages = document.getElementById('chatMessages');
  if (!messages) return;
  
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  const avatar = role === 'bot' ? '🌾' : '👨‍🌾';
  const formatted = text.replace(/\n/g, '<br>');
  
  div.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">
      ${formatted}
      ${role === 'bot' ? '<button class="msg-speak-btn">🔊</button>' : ''}
    </div>`;
    
  if (role === 'bot') {
    const btn = div.querySelector('.msg-speak-btn');
    if (btn) {
      btn.addEventListener('click', () => speakText(text));
    }
  }
  
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('chatMessages');
  if (!messages) return null;
  const id = 'typing_' + Date.now();
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = id;
  div.innerHTML = `
    <div class="msg-avatar">🌾</div>
    <div class="msg-bubble typing">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return id;
}

function removeTyping(id) {
  if (id) document.getElementById(id)?.remove();
}

// ---- PARTICLES ----
function setupParticles() {
  const container = document.getElementById('bgParticles');
  if (!container) return;
  const emojis = ['🌾', '🌱', '🍃', '🌿', '🌻', '🌽'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute;
      font-size:${Math.random()*16+10}px;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      opacity:${Math.random()*0.06+0.02};
      animation: floatP ${Math.random()*20+15}s ease-in-out infinite alternate;
      animation-delay: ${Math.random()*10}s;
      pointer-events:none;
    `;
    p.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    container.appendChild(p);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatP {
      from { transform: translate(0,0) rotate(0deg); }
      to { transform: translate(${Math.random()*40-20}px, ${Math.random()*40-20}px) rotate(15deg); }
    }
  `;
  document.head.appendChild(style);
}
