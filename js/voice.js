// =====================
// VOICE MODULE
// =====================
let recognition = null;
let isListening = false;

function initVoice() {
  if (!window.speechSynthesis) {
    console.error("Speech Synthesis not supported or blocked by browser.");
    // Show a one-time message to the user about why voice is missing
    setTimeout(() => {
      const chatMessages = document.getElementById('chatMessages');
      if (chatMessages) {
        const div = document.createElement('div');
        div.className = 'alert-item danger';
        div.style.margin = '10px';
        div.innerHTML = '<strong>Voice Blocked:</strong> Your browser has disabled the voice assistant. Please ensure you are using <b>http://localhost:3000</b> (not the network IP) to allow audio.';
        chatMessages.prepend(div);
      }
    }, 2000);
  }

  // Advanced Audio Unlock: Using a real sound to clear browser restrictions
  const unlockAudio = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      gainNode.gain.value = 0.0001; // nearly silent beep
      oscillator.start(0);
      oscillator.stop(0.1);
      
      // Also trigger speech unlock
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(' ');
        window.speechSynthesis.speak(utt);
      }
      console.log("AgriSense AI: Audio Engine Unlocked");
    } catch(e) { console.error("Audio unlock failed", e); }
    
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
  };
  document.addEventListener('click', unlockAudio);
  document.addEventListener('touchstart', unlockAudio);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    const btn = document.getElementById('voiceBtn');
    if (btn) { btn.title = 'Voice not supported in this browser'; btn.style.opacity = '0.4'; }
    return;
  }
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = getLangCode();

  recognition.onstart = () => {
    isListening = true;
    const btn = document.getElementById('voiceBtn');
    const status = document.getElementById('voiceStatus');
    if (btn) btn.classList.add('listening');
    if (status) status.classList.remove('hidden');
  };

  recognition.onresult = e => {
    const transcript = e.results[0][0].transcript;
    const input = document.getElementById('chatInput');
    if (input) input.value = transcript;
    stopListening();
    setTimeout(() => sendChatMessage(), 300);
  };

  recognition.onerror = () => stopListening();
  recognition.onend = () => stopListening();

  document.getElementById('voiceBtn')?.addEventListener('click', toggleVoice);
}

function getLangCode() {
  const map = { 
    en: 'en-IN', 
    hi: 'hi-IN', 
    te: 'te-IN',
    ta: 'ta-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    mr: 'mr-IN',
    pa: 'pa-IN'
  };
  return map[currentLang] || 'en-IN';
}

function toggleVoice() {
  if (!recognition) return;
  if (isListening) { stopListening(); return; }
  recognition.lang = getLangCode();
  recognition.start();
}

function stopListening() {
  isListening = false;
  const btn = document.getElementById('voiceBtn');
  const status = document.getElementById('voiceStatus');
  if (btn) btn.classList.remove('listening');
  if (status) status.classList.add('hidden');
  try { recognition?.stop(); } catch(e) {}
}

// Load voices globally (some browsers load them asynchronously)
let availableVoices = [];
if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    availableVoices = window.speechSynthesis.getVoices();
  };
  // Fallback if already loaded
  setTimeout(() => {
    if(availableVoices.length === 0) availableVoices = window.speechSynthesis.getVoices();
  }, 1000);
}

let currentUtterance = null;

function speakText(text) {
  if (!window.speechSynthesis || !text) return;
  
  // Stop any current speech
  window.speechSynthesis.cancel();
  
  // Clean text and handle newlines
  const clean = text.replace(/[📘👉🌱🦠⚠️💊🚿🌿🔬📊🌦️💧🌡️🐛\n•]/g, ' ').replace(/\s+/g, ' ').trim();
  currentUtterance = new SpeechSynthesisUtterance(clean);
  
  const langCode = getLangCode();
  currentUtterance.lang = langCode;
  
  // Fetch voices and find match
  const voices = window.speechSynthesis.getVoices();
  const normalizedLang = langCode.toLowerCase().replace('_', '-');
  const langBase = normalizedLang.split('-')[0];

  let selectedVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-') === normalizedLang && v.localService);
  if (!selectedVoice) selectedVoice = voices.find(v => v.lang.toLowerCase().replace('_', '-') === normalizedLang);
  if (!selectedVoice) selectedVoice = voices.find(v => v.lang.toLowerCase().startsWith(langBase));

  if (selectedVoice) {
    currentUtterance.voice = selectedVoice;
  }

  currentUtterance.rate = 1.0;
  currentUtterance.pitch = 1.0;
  currentUtterance.volume = 1.0;

  // Final fallback: if speaking fails, try resuming
  currentUtterance.onerror = (e) => {
    console.error("Speech Synthesis Error:", e);
    window.speechSynthesis.resume();
  };

  window.speechSynthesis.resume();
  window.speechSynthesis.speak(currentUtterance);
}
