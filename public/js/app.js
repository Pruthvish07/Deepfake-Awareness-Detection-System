/**
 * Executive SaaS Application Controller
 * Handles Theme Persistence, Multi-Stage Analysis Loading, Dual-Mode Forensics & UI State
 */

let heatmapVisible = true;
let isAnalyzing = false;
let currentMedia = null; // Stores { dataUrl, filename, width, height, imgElement }
let quizScore = 0;
const answeredQuestions = { 1: false, 2: false };

document.addEventListener('DOMContentLoaded', () => {
  syncThemeUI();
  setupDragAndDrop();
  applySampleData('fake');
});

/* ============================================================ */
/* THEME SWITCHER (Light Default + Slate Dark, localStorage)    */
/* ============================================================ */
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('df-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
  syncThemeUI();
}

function syncThemeUI() {
  const isDark = document.documentElement.classList.contains('dark');
  const sun = document.getElementById('iconSun');
  const moon = document.getElementById('iconMoon');
  const label = document.getElementById('themeLabel');

  if (sun && moon) {
    sun.classList.toggle('hidden', !isDark);
    moon.classList.toggle('hidden', isDark);
  }
  if (label) {
    label.innerText = isDark ? 'Light' : 'Dark';
  }
}

/* ============================================================ */
/* NAVIGATION & ACCORDION                                       */
/* ============================================================ */
function switchTab(tabId) {
  const tabs = ['scanner', 'awareness', 'evaluator'];
  tabs.forEach(t => {
    const el = document.getElementById('view' + capitalize(t));
    const btn = document.getElementById('tabBtn' + capitalize(t));
    if (el) el.classList.add('hidden');
    if (btn) btn.classList.remove('active');
  });

  const activeEl = document.getElementById('view' + capitalize(tabId));
  const activeBtn = document.getElementById('tabBtn' + capitalize(tabId));
  if (activeEl) activeEl.classList.remove('hidden');
  if (activeBtn) activeBtn.classList.add('active');
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function toggleTechnicalAccordion() {
  const btn = document.getElementById('techAccordionBtn');
  const panel = document.getElementById('techAccordionPanel');
  const chevron = document.getElementById('techAccordionChevron');
  if (!btn || !panel) return;

  const isExpanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!isExpanded));
  panel.classList.toggle('hidden', isExpanded);
  if (chevron) chevron.classList.toggle('open', !isExpanded);
}

/* ============================================================ */
/* HEATMAP VIEWPORT CONTROLS                                    */
/* ============================================================ */
function toggleHeatmap() {
  heatmapVisible = !heatmapVisible;
  const canvas = document.getElementById('customHeatmapCanvas');
  const svgLayer = document.getElementById('svgHeatmapLayer');
  const dot = document.getElementById('dotIndicator');
  const lbl = document.getElementById('lblHeatmap');

  if (canvas) canvas.style.display = heatmapVisible ? 'block' : 'none';
  if (svgLayer) svgLayer.style.display = heatmapVisible ? 'block' : 'none';
  if (dot) dot.style.backgroundColor = heatmapVisible ? 'var(--accent)' : 'var(--text-muted)';
  if (lbl) lbl.innerText = heatmapVisible ? 'Attention Heatmap: On' : 'Attention Heatmap: Off';
}

function changeOpacity(val) {
  const canvas = document.getElementById('customHeatmapCanvas');
  if (canvas) canvas.style.opacity = val / 100;
}

/* ============================================================ */
/* UPLOAD & DRAG-AND-DROP                                       */
/* ============================================================ */
function triggerFilePicker() {
  if (isAnalyzing) return;
  const input = document.getElementById('fileInput');
  if (input) {
    input.value = '';
    input.click();
  }
}

function setupDragAndDrop() {
  const dropArea = document.getElementById('dropArea');
  if (!dropArea) return;

  ['dragenter', 'dragover'].forEach(evt => {
    dropArea.addEventListener(evt, (e) => {
      e.preventDefault();
      if (!isAnalyzing) dropArea.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach(evt => {
    dropArea.addEventListener(evt, (e) => {
      e.preventDefault();
      dropArea.classList.remove('is-dragover');
    });
  });

  dropArea.addEventListener('drop', (e) => {
    if (isAnalyzing) return;
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUserUpload({ target: { files: e.dataTransfer.files } });
    }
  });
}

function setControlsLocked(locked) {
  isAnalyzing = locked;
  const dropArea = document.getElementById('dropArea');
  const analyzeBtn = document.getElementById('analyzeBtn');
  const btnFake = document.getElementById('btnSampleFake');
  const btnReal = document.getElementById('btnSampleReal');
  const fileInput = document.getElementById('fileInput');

  if (dropArea) dropArea.classList.toggle('is-disabled', locked);
  if (analyzeBtn) analyzeBtn.disabled = locked;
  if (btnFake) btnFake.disabled = locked;
  if (btnReal) btnReal.disabled = locked;
  if (fileInput) fileInput.disabled = locked;
}

/* ============================================================ */
/* MULTI-STAGE LOADING STEPPER                                  */
/* ============================================================ */
function setLoadingVisible(show) {
  const loadingCard = document.getElementById('analysisLoadingCard');
  const resultsContainer = document.getElementById('resultsContainer');
  if (loadingCard) loadingCard.classList.toggle('hidden', !show);
  if (resultsContainer) resultsContainer.classList.toggle('hidden', show);
}

function updateStageUI(activeStage) {
  for (let i = 1; i <= 3; i++) {
    const icon = document.getElementById('stageIcon' + i);
    const text = document.getElementById('stageText' + i);
    if (!icon || !text) continue;

    if (i < activeStage) {
      // Completed step
      icon.innerHTML = `<svg class="w-4 h-4" style="color: var(--status-safe);" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`;
      text.className = 'font-medium text-secondary';
    } else if (i === activeStage) {
      // Active step
      icon.innerHTML = `<span class="stage-spinner"></span>`;
      text.className = 'font-semibold text-primary';
    } else {
      // Pending step
      icon.innerHTML = `<span class="w-2 h-2 rounded-full" style="background-color: var(--border-strong);"></span>`;
      text.className = 'font-medium text-muted';
    }
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ============================================================ */
/* MEDIA ANALYSIS PIPELINE                                      */
/* ============================================================ */
async function handleUserUpload(event) {
  if (isAnalyzing) return;
  const file = event.target.files?.[0];
  if (!file) return;

  setControlsLocked(true);
  setLoadingVisible(true);
  updateStageUI(1);

  const badge = document.getElementById('scanStatusBadge');
  const caption = document.getElementById('viewportCaption');
  const fileBar = document.getElementById('selectedFileBar');
  const fileNameEl = document.getElementById('selectedFileName');
  const fileMetaEl = document.getElementById('selectedFileMeta');

  if (badge) badge.innerText = 'Analyzing...';
  if (fileBar) fileBar.classList.remove('hidden');
  if (fileNameEl) fileNameEl.innerText = file.name;
  if (fileMetaEl) fileMetaEl.innerText = `${(file.size / 1024).toFixed(0)} KB · ${file.type || 'Media'}`;

  try {
    let dataUrl;
    const isVideo = file.type.startsWith('video/') || /\.(mp4|webm)$/i.test(file.name);

    if (isVideo) {
      if (caption) caption.innerText = 'Sampled Video Frame';
      dataUrl = await ForensicAnalyzer.extractVideoFrame(file);
    } else {
      if (caption) caption.innerText = file.name;
      dataUrl = await readFileAsDataURL(file);
    }

    const loadedImg = await loadImageElement(dataUrl);
    currentMedia = { dataUrl, filename: file.name, imgElement: loadedImg };

    // Display uploaded media in viewport
    const imgEl = document.getElementById('customUploadedImg');
    const svgEl = document.getElementById('svgViewport');
    const canvas = document.getElementById('customHeatmapCanvas');
    if (imgEl) {
      imgEl.src = dataUrl;
      imgEl.classList.remove('hidden');
    }
    if (svgEl) svgEl.classList.add('hidden');
    if (canvas) canvas.classList.remove('hidden');

    await executeDualModePipeline(loadedImg, dataUrl, file.name);
  } catch (err) {
    renderErrorAssessment(err.message || 'Could not process this media file. Please try a JPG, PNG, WEBP, or MP4 file.');
  } finally {
    setLoadingVisible(false);
    setControlsLocked(false);
  }
}

async function reanalyzeCurrentMedia() {
  if (isAnalyzing || !currentMedia) return;
  setControlsLocked(true);
  setLoadingVisible(true);
  updateStageUI(1);

  try {
    await executeDualModePipeline(currentMedia.imgElement, currentMedia.dataUrl, currentMedia.filename);
  } finally {
    setLoadingVisible(false);
    setControlsLocked(false);
  }
}

async function executeDualModePipeline(imgElement, dataUrl, filename) {
  const canvas = document.getElementById('customHeatmapCanvas');
  const badge = document.getElementById('scanStatusBadge');

  // Step 1: Extract pixel & metadata signals
  updateStageUI(1);
  const offCanvas = document.createElement('canvas');
  offCanvas.width = imgElement.width;
  offCanvas.height = imgElement.height;
  const offCtx = offCanvas.getContext('2d');
  offCtx.drawImage(imgElement, 0, 0);
  const imgData = offCtx.getImageData(0, 0, imgElement.width, imgElement.height);
  const layer1 = ForensicAnalyzer.analyzeLayer1(imgData, filename);

  if (canvas) {
    canvas.width = imgElement.width;
    canvas.height = imgElement.height;
    ForensicAnalyzer.drawGradCAM(canvas, layer1.layer1_score);
  }
  await sleep(320);

  // Step 2: Run multimodal AI visual inspection (/api/analyze)
  updateStageUI(2);
  const layer2 = await ForensicAnalyzer.analyzeLayer2(dataUrl, filename);

  // Step 3: Fuse layers & generate explainable report
  updateStageUI(3);
  const composite = ForensicAnalyzer.fuseLayers(layer1, layer2);
  if (canvas) {
    ForensicAnalyzer.drawGradCAM(canvas, composite.risk_score);
  }
  await sleep(300);

  renderAssessment(composite);
  if (badge) badge.innerText = 'Complete';
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Unsupported image format.'));
    img.src = src;
  });
}

/* ============================================================ */
/* SAMPLE DEMOS                                                 */
/* ============================================================ */
async function runSampleWithLoading(type) {
  if (isAnalyzing) return;
  setControlsLocked(true);
  setLoadingVisible(true);

  const badge = document.getElementById('scanStatusBadge');
  if (badge) badge.innerText = 'Analyzing...';

  updateStageUI(1);
  await sleep(280);
  updateStageUI(2);
  await sleep(320);
  updateStageUI(3);
  await sleep(250);

  applySampleData(type);
  setLoadingVisible(false);
  setControlsLocked(false);
}

function applySampleData(type) {
  currentMedia = null;
  const imgEl = document.getElementById('customUploadedImg');
  const svgEl = document.getElementById('svgViewport');
  const canvas = document.getElementById('customHeatmapCanvas');
  const svgLayer = document.getElementById('svgHeatmapLayer');
  const badge = document.getElementById('scanStatusBadge');
  const caption = document.getElementById('viewportCaption');
  const fileBar = document.getElementById('selectedFileBar');

  if (imgEl) imgEl.classList.add('hidden');
  if (canvas) canvas.classList.add('hidden');
  if (svgEl) svgEl.classList.remove('hidden');
  if (fileBar) fileBar.classList.add('hidden');

  if (type === 'fake') {
    if (caption) caption.innerText = 'Demo: Face-Swap Sample';
    if (badge) badge.innerText = 'Demo Loaded';
    if (svgLayer) svgLayer.style.display = heatmapVisible ? 'block' : 'none';

    renderAssessment({
      verdict: 'Likely Manipulated / AI-Generated',
      confidence_percentage: 88,
      risk_score: 0.88,
      risk_percentage: 88,
      layer1_score: 0.84,
      layer2_score: 0.90,
      engine: 'Demo Sample (Dual-Mode Simulation)',
      reasoning: 'Strong indicators of face-swap editing were detected along the jawline edge, alongside mismatched lighting reflections.',
      plain_bullets: [
        'Subtle smoothing and blending artifacts appear along the jawline and hairline border.',
        'Light reflections in the left and right eyes do not match a single natural light source.',
        'Skin texture lacks fine natural camera grain, suggesting synthetic generation.'
      ],
      breakdown: { boundary_blending: 0.88, corneal_reflections: 0.84, lighting_consistency: 0.76, texture_artifacts: 0.92 },
      metrics: { laplacian_variance: 54.2, lighting_symmetry: 41, ela_variance: 18.4, gradient_magnitude: 86.4 },
      cues: [
        'Boundary blending anomaly detected along jawline_seam (0.88)',
        'Corneal catchlight illumination divergence across pupils (0.84)',
        'Low-pass Gaussian smoothing detected (Laplacian variance: 54.2)',
        'ELA 8x8 DCT block variance anomaly (18.4)'
      ]
    });
  } else {
    if (caption) caption.innerText = 'Demo: Authentic Sample';
    if (badge) badge.innerText = 'Demo Loaded';
    if (svgLayer) svgLayer.style.display = 'none';

    renderAssessment({
      verdict: 'Likely Authentic',
      confidence_percentage: 88,
      risk_score: 0.12,
      risk_percentage: 12,
      layer1_score: 0.14,
      layer2_score: 0.10,
      engine: 'Demo Sample (Dual-Mode Simulation)',
      reasoning: 'No signs of synthetic tampering were found. Natural skin texture, consistent shadows, and eye reflections align with genuine camera capture.',
      plain_bullets: [
        'Skin texture and fine details retain natural camera grain without artificial smoothing.',
        'Reflections in both eyes match the surrounding room lighting consistently.',
        'Facial edges blend naturally into the background with no spliced seams.'
      ],
      breakdown: { boundary_blending: 0.12, corneal_reflections: 0.15, lighting_consistency: 0.11, texture_artifacts: 0.10 },
      metrics: { laplacian_variance: 248.5, lighting_symmetry: 89, ela_variance: 42.1, gradient_magnitude: 18.2 },
      cues: [
        'Discrete Laplacian frequency within natural camera range (248.5)',
        'Bilateral photometric symmetry verified (89%)',
        'ELA 8x8 DCT compression profile uniform (42.1)'
      ]
    });
  }
}

/* ============================================================ */
/* RENDER OUTCOME SUMMARY & TECHNICAL ACCORDION                 */
/* ============================================================ */
function renderAssessment(data) {
  const pill = document.getElementById('verdictPill');
  const category = document.getElementById('verdictCategory');
  const title = document.getElementById('txtVerdictTitle');
  const desc = document.getElementById('txtVerdictDesc');
  const confPct = document.getElementById('txtConfidencePct');
  const riskSummary = document.getElementById('txtRiskSummary');
  const meterBar = document.getElementById('confidenceMeterBar');
  const engineBadge = document.getElementById('lblEngineBadge');

  if (title) title.innerText = data.verdict;
  if (desc) desc.innerText = data.reasoning || '';
  if (confPct) confPct.innerText = data.confidence_percentage + '%';
  if (riskSummary) riskSummary.innerText = `Manipulation signal: ${data.risk_percentage ?? Math.round(data.risk_score * 100)}%`;
  if (engineBadge && data.engine) engineBadge.innerText = data.engine;

  let statusClass = 'status-warn';
  let barColor = 'var(--status-warn)';
  let catLabel = 'Review Recommended';

  if (data.verdict === 'Likely Authentic') {
    statusClass = 'status-safe';
    barColor = 'var(--status-safe)';
    catLabel = 'Low Manipulation Signal';
  } else if (data.verdict.includes('Manipulated')) {
    statusClass = 'status-danger';
    barColor = 'var(--status-danger)';
    catLabel = 'High Manipulation Signal';
  }

  if (pill) {
    pill.className = `inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusClass}`;
  }
  if (category) category.innerText = catLabel;
  if (meterBar) {
    meterBar.style.width = data.confidence_percentage + '%';
    meterBar.style.backgroundColor = barColor;
  }

  // Plain-English Bullets (2-3 crisp items)
  const plainList = document.getElementById('plainFindingsList');
  if (plainList && Array.isArray(data.plain_bullets)) {
    plainList.innerHTML = '';
    data.plain_bullets.slice(0, 3).forEach(text => {
      const li = document.createElement('li');
      li.className = 'flex items-start gap-2.5 text-sm text-secondary leading-relaxed';
      li.innerHTML = `
        <span class="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style="background-color: ${barColor};"></span>
        <span>${escapeHTML(text)}</span>
      `;
      plainList.appendChild(li);
    });
  }

  // Technical Forensics Accordion Metrics
  const vEdge = document.getElementById('valEdge');
  const vTex = document.getElementById('valTexture');
  const vLight = document.getElementById('valLighting');
  const vEla = document.getElementById('valEla');

  if (vEdge) vEdge.innerText = Math.round((data.breakdown?.boundary_blending ?? data.risk_score) * 100) + '%';
  if (vTex) vTex.innerText = data.metrics?.laplacian_variance ?? '--';
  if (vLight) vLight.innerText = Math.round(data.metrics?.lighting_symmetry ?? 0) + '%';
  if (vEla) vEla.innerText = data.metrics?.ela_variance ?? '--';

  const l1Val = document.getElementById('valLayer1');
  const l1Bar = document.getElementById('barLayer1');
  const l2Val = document.getElementById('valLayer2');
  const l2Bar = document.getElementById('barLayer2');

  const l1Score = Math.round((data.layer1_score ?? data.risk_score) * 100);
  const l2Score = Math.round((data.layer2_score ?? data.risk_score) * 100);

  if (l1Val) l1Val.innerText = l1Score + '%';
  if (l1Bar) l1Bar.style.width = l1Score + '%';
  if (l2Val) l2Val.innerText = l2Score + '%';
  if (l2Bar) l2Bar.style.width = l2Score + '%';

  const cuesBox = document.getElementById('cuesList');
  if (cuesBox && Array.isArray(data.cues)) {
    cuesBox.innerHTML = '';
    data.cues.forEach(cue => {
      const p = document.createElement('p');
      p.textContent = '• ' + cue;
      cuesBox.appendChild(p);
    });
  }
}

function renderErrorAssessment(message) {
  const badge = document.getElementById('scanStatusBadge');
  if (badge) badge.innerText = 'Error';
  renderAssessment({
    verdict: 'Suspicious / Inconclusive',
    confidence_percentage: 50,
    risk_score: 0.5,
    risk_percentage: 50,
    layer1_score: 0.5,
    layer2_score: 0.5,
    engine: 'Input Validation',
    reasoning: message,
    plain_bullets: [
      'Please verify the file is a valid JPG, PNG, WEBP image or MP4/WEBM video.',
      'Ensure the file is not corrupted or password-protected.'
    ],
    metrics: { laplacian_variance: '--', lighting_symmetry: 0, ela_variance: '--' },
    cues: [message]
  });
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================================ */
/* AWARENESS QUIZ                                               */
/* ============================================================ */
function answerQuiz(qNum, isCorrect) {
  if (answeredQuestions[qNum]) return;
  answeredQuestions[qNum] = true;

  const fb = document.getElementById('q' + qNum + 'Feedback');
  if (!fb) return;
  fb.classList.remove('hidden');

  if (isCorrect) {
    quizScore++;
    fb.className = 'text-xs p-2.5 rounded-lg border status-safe font-medium';
    fb.innerHTML = 'Correct — natural human voices retain breathing pauses and full high-frequency harmonics (or cryptographic provenance proves origin).';
  } else {
    fb.className = 'text-xs p-2.5 rounded-lg border status-danger font-medium';
    fb.innerHTML = 'Not quite — review the 5-Point Visual Verification Guide on the left for key forensic cues.';
  }

  const scoreBadge = document.getElementById('quizScoreBadge');
  if (scoreBadge) scoreBadge.innerText = `Score: ${quizScore} / 2`;
}
