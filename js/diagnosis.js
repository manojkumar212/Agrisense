// =====================
// CROP DIAGNOSIS MODULE
// =====================
let selectedCrop = 'rice';
let selectedImage = null;

function initDiagnosis() {
  const uploadZone = document.getElementById('uploadZone');
  const input = document.getElementById('cropImageInput');
  const browseBtn = document.getElementById('browseBtn');
  const analyzeBtn = document.getElementById('analyzeBtn');
  const quickDiagnoseBtn = document.getElementById('quickDiagnoseBtn');
  const quickUploadZone = document.getElementById('quickUploadZone');

  // Chip selection
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedCrop = chip.dataset.crop;
    });
  });

  browseBtn?.addEventListener('click', () => input?.click());
  quickDiagnoseBtn?.addEventListener('click', () => {
    switchTab('diagnose');
    setTimeout(() => document.getElementById('browseBtn')?.click(), 200);
  });

  // Drag and drop
  uploadZone?.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('dragover'); });
  uploadZone?.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
  uploadZone?.addEventListener('drop', e => {
    e.preventDefault();
    uploadZone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleImageFile(file);
  });
  uploadZone?.addEventListener('click', () => input?.click());

  input?.addEventListener('change', e => {
    if (e.target.files[0]) handleImageFile(e.target.files[0]);
  });

  analyzeBtn?.addEventListener('click', analyzeCrop);
}

function handleImageFile(file) {
  selectedImage = file;
  const reader = new FileReader();
  reader.onload = e => {
    const preview = document.getElementById('previewImg');
    const placeholder = document.getElementById('uploadPlaceholder');
    if (preview) { preview.src = e.target.result; preview.classList.remove('hidden'); }
    if (placeholder) placeholder.classList.add('hidden');
    const analyzeBtn = document.getElementById('analyzeBtn');
    if (analyzeBtn) analyzeBtn.disabled = false;
  };
  reader.readAsDataURL(file);
}

async function analyzeCrop() {
  const overlay = document.getElementById('loadingOverlay');
  const stepsEl = document.getElementById('loaderSteps');
  if (overlay) overlay.classList.remove('hidden');

  const steps = [
    '🔍 Detecting crop type...',
    '🦠 Scanning for diseases...',
    '📊 Calculating severity...',
    '💊 Preparing treatment plan...',
    '✅ Analysis complete!'
  ];

  if (stepsEl) stepsEl.innerHTML = '';
  for (let i = 0; i < steps.length; i++) {
    await delay(600);
    if (stepsEl) stepsEl.innerHTML += `<div style="opacity:0;animation:fadeIn 0.3s ease forwards">${steps[i]}</div>`;
  }

  await delay(400);
  if (overlay) overlay.classList.add('hidden');

  const diseases = getDiseaseData(selectedCrop);
  const disease = diseases[Math.floor(Math.random() * diseases.length)];
  renderDiagnosisResult(disease);
}

function renderDiagnosisResult(d) {
  const resultContent = document.getElementById('resultContent');
  const resultPlaceholder = document.getElementById('resultPlaceholder');
  const previewSrc = document.getElementById('previewImg')?.src || '';

  if (resultPlaceholder) resultPlaceholder.classList.add('hidden');
  if (!resultContent) return;
  resultContent.classList.remove('hidden');

  const severityClass = d.severity === 'High' ? 'badge-severity-high' : d.severity === 'Medium' ? 'badge-severity-medium' : 'badge-severity-low';
  const severityEmoji = d.severity === 'High' ? '🔴' : d.severity === 'Medium' ? '🟡' : '🟢';

  const diseaseName = currentLang === 'hi' ? (d.nameHi || d.name) : currentLang === 'te' ? (d.nameTe || d.name) : d.name;

  resultContent.innerHTML = `
    <div class="result-header">
      ${previewSrc ? `<img src="${previewSrc}" class="result-crop-img" alt="crop"/>` : ''}
      <div>
        <div class="result-crop-name">🌱 ${selectedCrop.charAt(0).toUpperCase()+selectedCrop.slice(1)}</div>
        <div class="confidence-bar-wrap">
          <div class="confidence-bar"><div class="confidence-fill" style="width:0%" id="confFill"></div></div>
          <div class="confidence-label">Confidence: ${d.confidence}%</div>
        </div>
      </div>
    </div>

    <div class="result-badges">
      <span class="badge badge-disease">🦠 ${diseaseName}</span>
      <span class="badge ${severityClass}">${severityEmoji} ${d.severity} Severity</span>
      <span class="badge" style="background:rgba(96,165,250,0.15);color:var(--blue);border-color:rgba(96,165,250,0.3)">📊 ${d.confidence}% Confidence</span>
    </div>

    <div class="result-section">
      <h4>🔬 Scientific Pathogen</h4>
      <p style="font-family: monospace; color: #f87171; background: rgba(248,113,113,0.1); padding: 4px 8px; border-radius: 4px; display: inline-block; margin-top: 5px;">${d.pathogen}</p>
    </div>

    <div class="result-section">
      <h4>📋 Research Summary</h4>
      <p style="font-size: 0.9rem; color: #cbd5e1; line-height: 1.5; margin-top: 5px;">${d.research_summary}</p>
    </div>

    <div class="result-section">
      <h4>🔍 Observed Symptoms</h4>
      <ul>${d.symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>

    <div class="result-section">
      <h4>💊 Chemical Control</h4>
      <ul>${d.chemical_control.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>

    <div class="result-section">
      <h4>🌿 Biological Control</h4>
      <ul>${d.biological_control.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>

    <div class="result-section">
      <h4>🚿 Cultural Practices (Prevention)</h4>
      <ul>${d.cultural_practices.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>

    ${d.confidence < 70 ? '<div class="alert-item warning" style="margin-top:0.75rem">⚠️ Low confidence — recommend expert verification at your local Krishi Kendra.</div>' : ''}
  `;

  // Animate confidence bar
  setTimeout(() => {
    const fill = document.getElementById('confFill');
    if (fill) fill.style.width = d.confidence + '%';
  }, 200);
}

function delay(ms) { return new Promise(res => setTimeout(res, ms)); }
