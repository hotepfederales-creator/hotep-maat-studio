import {
  FOCUS_PILLARS,
  MINI_CHRONICLES,
  SALUTATIONS,
  buildUtmLinks,
  clampChronicleStat,
  parseDateToUtcDayOfYear,
  resolveDailyWisdom,
  scoreChronicleOutcome,
} from '/shared/kemeticCalendar.mjs';

const elements = {
  dateInput: document.getElementById('date-input'),
  salutationSelect: document.getElementById('salutation-select'),
  pillarChips: document.getElementById('pillar-chips'),
  intentionInput: document.getElementById('intention-input'),
  form: document.getElementById('blueprint-form'),
  generateBtn: document.getElementById('generate-btn'),
  artRefreshBtn: document.getElementById('art-refresh-btn'),
  statusNote: document.getElementById('status-note'),
  seasonBadge: document.getElementById('season-badge'),
  calTitle: document.getElementById('cal-title'),
  calSub: document.getElementById('cal-sub'),
  modelPill: document.getElementById('reading-model-pill'),
  sourceEl: document.getElementById('reading-source'),
  headlineEl: document.getElementById('reading-headline'),
  summaryEl: document.getElementById('reading-summary'),
  affirmationEl: document.getElementById('reading-affirmation'),
  morningEl: document.getElementById('step-morning'),
  middayEl: document.getElementById('step-midday'),
  eveningEl: document.getElementById('step-evening'),
  protocolLink: document.getElementById('protocol-link'),
  ctaIos: document.getElementById('cta-ios'),
  ctaAndroid: document.getElementById('cta-android'),
  ctaChat: document.getElementById('cta-chat'),
  ctaDaily: document.getElementById('cta-daily'),
  ctaPricing: document.getElementById('cta-pricing'),
  topIosLink: document.getElementById('top-ios-link'),
  topAndroidLink: document.getElementById('top-android-link'),
  ratio9x16: document.getElementById('ratio-9x16'),
  ratio1x1: document.getElementById('ratio-1x1'),
  canvasWrap: document.getElementById('canvas-wrap'),
  canvas: document.getElementById('share-canvas'),
  downloadBtn: document.getElementById('download-btn'),
  nativeShareBtn: document.getElementById('native-share-btn'),
  copyBtn: document.getElementById('copy-btn'),
  ttsPlayBtn: document.getElementById('tts-play-btn'),
  ttsStatus: document.getElementById('tts-status'),
  ttsAudio: document.getElementById('tts-audio'),
  chroniclePicker: document.getElementById('chronicle-picker'),
  chronicleSummary: document.getElementById('chronicle-summary'),
  chronicleTurnBadge: document.getElementById('chronicle-turn-badge'),
  chronicleEraSource: document.getElementById('chronicle-era-source'),
  chronicleTurnTitle: document.getElementById('chronicle-turn-title'),
  chronicleTurnPrompt: document.getElementById('chronicle-turn-prompt'),
  chronicleChoices: document.getElementById('chronicle-choices'),
  chronicleLog: document.getElementById('chronicle-log'),
  chronicleComplete: document.getElementById('chronicle-complete'),
  chronicleRankBadge: document.getElementById('chronicle-rank-badge'),
  chronicleRankTitle: document.getElementById('chronicle-rank-title'),
  chronicleRankSummary: document.getElementById('chronicle-rank-summary'),
  chronicleTtsBtn: document.getElementById('chronicle-tts-btn'),
  chronicleResetBtn: document.getElementById('chronicle-reset-btn'),
  chronicleReplayBtn: document.getElementById('chronicle-replay-btn'),
  chronicleCtaIos: document.getElementById('chronicle-cta-ios'),
  chronicleCtaAndroid: document.getElementById('chronicle-cta-android'),
  meterSustenanceVal: document.getElementById('meter-sustenance-val'),
  meterSustenanceBar: document.getElementById('meter-sustenance-bar'),
  meterCraftVal: document.getElementById('meter-craft-val'),
  meterCraftBar: document.getElementById('meter-craft-bar'),
  meterMaatVal: document.getElementById('meter-maat-val'),
  meterMaatBar: document.getElementById('meter-maat-bar'),
};

const state = {
  dateStr: new Date().toISOString().slice(0, 10),
  pillar: FOCUS_PILLARS[0].id,
  salutation: SALUTATIONS[0].id,
  aspectRatio: '9:16',
  currentPayload: null,
  artImage: null,
  chronicleId: MINI_CHRONICLES[0].id,
  chronicleTurnIdx: 0,
  chronicleStats: { ...MINI_CHRONICLES[0].startingStats },
  chronicleHistory: [],
};

function setStatus(text) {
  elements.statusNote.textContent = text || '';
}

function getSelectedPillar() {
  return FOCUS_PILLARS.find((p) => p.id === state.pillar) || FOCUS_PILLARS[0];
}

function buildLocalPreview() {
  const dayOfYear = parseDateToUtcDayOfYear(state.dateStr);
  const wisdom = resolveDailyWisdom(dayOfYear);
  const pillar = getSelectedPillar();
  const salutation = SALUTATIONS.find((s) => s.id === state.salutation) || SALUTATIONS[0];
  const links = buildUtmLinks(pillar.id, dayOfYear, wisdom.entry.proChatPrompt);
  return {
    dayOfYear,
    calendar: wisdom.calendar,
    entry: wisdom.entry,
    pillar,
    salutation,
    intention: (elements.intentionInput.value || '').trim(),
    blueprint: {
      headline: `${wisdom.calendar.seasonName} · Month ${wisdom.calendar.monthInSeason} · Decan ${wisdom.calendar.decanNumber}`,
      seasonalReading: `Day ${wisdom.calendar.dayOfYear} sits in ${wisdom.calendar.seasonName} (${wisdom.calendar.seasonMeaning}), under ${wisdom.calendar.decanWatchLabel}. ${wisdom.entry.historicalFact}`,
      affirmation: wisdom.entry.affirmation,
      threeStepPractice: {
        morning: `Pair ${wisdom.entry.pairedProtocol.name} with one focused ${pillar.label.toLowerCase()} goal.`,
        midday: 'Pause briefly at solar zenith and align words with fair Ma\'at measure.',
        evening: wisdom.entry.proThematicReflection,
      },
      medallionPrompt: pillar.visualMotif,
      modelUsed: 'instant-calendar-preview',
    },
    links,
  };
}

function applyLinks(links) {
  elements.ctaIos.href = links.iosUrl;
  elements.ctaAndroid.href = links.androidUrl;
  elements.ctaChat.href = links.chatUrl;
  elements.ctaDaily.href = links.dailyUrl;
  elements.ctaPricing.href = links.pricingUrl;
  elements.topIosLink.href = links.iosUrl;
  elements.topAndroidLink.href = links.androidUrl;
  if (elements.chronicleCtaIos) elements.chronicleCtaIos.href = links.iosUrl;
  if (elements.chronicleCtaAndroid) elements.chronicleCtaAndroid.href = links.androidUrl;
}

function speakBrowserFallback(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.94;
    utter.pitch = 0.88;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

async function playAlgenibNarration(text, triggerBtn) {
  const snippet = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 400);
  if (snippet.length < 8) return;
  if (triggerBtn) triggerBtn.disabled = true;
  elements.ttsStatus.textContent = 'Synthesizing Hotep Baritone (Algenib)...';

  try {
    const resp = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: snippet }),
    });
    const data = await resp.json();
    if (resp.ok && data?.audioDataUrl) {
      elements.ttsAudio.src = data.audioDataUrl;
      elements.ttsAudio.hidden = false;
      elements.ttsStatus.textContent = `Voice: ${data.voiceName || 'Algenib'} (${data.modelUsed}${data.cached ? ' · cached' : ''})`;
      try {
        await elements.ttsAudio.play();
      } catch {
        // User can tap play directly on the revealed audio controls
      }
      return;
    }
    const spoke = speakBrowserFallback(snippet);
    elements.ttsStatus.textContent = spoke
      ? 'Playing via device voice fallback (Algenib quota/cooldown active).'
      : 'Audio narration unavailable right now.';
  } catch {
    const spoke = speakBrowserFallback(snippet);
    elements.ttsStatus.textContent = spoke
      ? 'Playing via device voice fallback.'
      : 'Could not load voice narration.';
  } finally {
    if (triggerBtn) triggerBtn.disabled = false;
  }
}

function getActiveChronicle() {
  return MINI_CHRONICLES.find((c) => c.id === state.chronicleId) || MINI_CHRONICLES[0];
}

function resetChronicle(chronicleId = state.chronicleId) {
  const chosen = MINI_CHRONICLES.find((c) => c.id === chronicleId) || MINI_CHRONICLES[0];
  state.chronicleId = chosen.id;
  state.chronicleTurnIdx = 0;
  state.chronicleStats = { ...chosen.startingStats };
  state.chronicleHistory = [];
  renderChronicle();
}

function formatDeltaBadge(deltas) {
  const parts = [];
  if (deltas.sustenance) parts.push(`Sustenance ${deltas.sustenance > 0 ? '+' : ''}${deltas.sustenance}`);
  if (deltas.craft) parts.push(`Craft ${deltas.craft > 0 ? '+' : ''}${deltas.craft}`);
  if (deltas.maat) parts.push(`Ma'at ${deltas.maat > 0 ? '+' : ''}${deltas.maat}`);
  return parts.join(' · ');
}

function renderChronicle() {
  const chronicle = getActiveChronicle();
  for (const btn of elements.chroniclePicker.querySelectorAll('.chip-btn')) {
    btn.classList.toggle('active', btn.dataset.chronicle === chronicle.id);
  }

  elements.chronicleSummary.textContent = chronicle.summary;
  elements.chronicleEraSource.textContent = `${chronicle.region} · ${chronicle.era} · ${chronicle.sourceAttribution}`;

  const { sustenance, craft, maat } = state.chronicleStats;
  elements.meterSustenanceVal.textContent = String(sustenance);
  elements.meterSustenanceBar.style.width = `${sustenance}%`;
  elements.meterCraftVal.textContent = String(craft);
  elements.meterCraftBar.style.width = `${craft}%`;
  elements.meterMaatVal.textContent = String(maat);
  elements.meterMaatBar.style.width = `${maat}%`;

  const isDone = state.chronicleTurnIdx >= chronicle.turns.length;
  elements.chronicleChoices.textContent = '';
  elements.chronicleLog.textContent = '';

  for (const item of state.chronicleHistory) {
    const row = document.createElement('div');
    row.className = 'log-entry';
    const strong = document.createElement('strong');
    strong.textContent = `${item.turnTitle}: `;
    row.appendChild(strong);
    row.appendChild(document.createTextNode(`${item.consequence} (${item.deltaText})`));
    elements.chronicleLog.appendChild(row);
  }

  if (isDone) {
    const outcome = scoreChronicleOutcome(state.chronicleStats);
    elements.chronicleTurnBadge.textContent = 'Council Complete · 3 / 3 Turns';
    elements.chronicleTurnTitle.textContent = `${chronicle.title} — Final Balance`;
    elements.chronicleTurnPrompt.textContent =
      'Review your stewardship ledger below or launch another African Chronicle campaign.';
    elements.chronicleRankBadge.textContent = `Stewardship Average: ${outcome.average}/100`;
    elements.chronicleRankTitle.textContent = `Rank Earned: ${outcome.rank}`;
    elements.chronicleRankSummary.textContent = outcome.summary;
    elements.chronicleComplete.hidden = false;
    const links = buildUtmLinks(chronicle.pillarId, state.currentPayload?.dayOfYear || 1);
    elements.chronicleCtaIos.href = links.iosUrl;
    elements.chronicleCtaAndroid.href = links.androidUrl;
    return;
  }

  elements.chronicleComplete.hidden = true;
  const turn = chronicle.turns[state.chronicleTurnIdx];
  elements.chronicleTurnBadge.textContent = `Turn ${state.chronicleTurnIdx + 1} of ${chronicle.turns.length}`;
  elements.chronicleTurnTitle.textContent = turn.title;
  elements.chronicleTurnPrompt.textContent = turn.prompt;

  for (const choice of turn.choices) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-btn';
    btn.textContent = choice.label;
    btn.addEventListener('click', () => {
      state.chronicleStats = {
        sustenance: clampChronicleStat(state.chronicleStats.sustenance + (choice.deltas.sustenance || 0)),
        craft: clampChronicleStat(state.chronicleStats.craft + (choice.deltas.craft || 0)),
        maat: clampChronicleStat(state.chronicleStats.maat + (choice.deltas.maat || 0)),
      };
      state.chronicleHistory.push({
        turnTitle: turn.title,
        consequence: choice.consequence,
        deltaText: formatDeltaBadge(choice.deltas),
      });
      state.chronicleTurnIdx += 1;
      renderChronicle();
    });
    elements.chronicleChoices.appendChild(btn);
  }
}

function renderReading(payload) {
  state.currentPayload = payload;
  const { calendar, entry, blueprint, links } = payload;

  elements.seasonBadge.textContent = calendar.badgeText;
  elements.calTitle.textContent = `Day ${calendar.dayOfYear} of 365 · Month ${calendar.monthInSeason}, Day ${calendar.dayInMonth}`;
  elements.calSub.textContent = `${calendar.seasonMeaning} · ${calendar.decanWatchLabel}`;
  elements.modelPill.textContent =
    blueprint.modelUsed === 'instant-calendar-preview'
      ? 'Instant Kemetic Calendar Preview'
      : `Generated via ${blueprint.modelUsed}`;
  elements.sourceEl.textContent = entry.sourceAttribution;
  elements.headlineEl.textContent = blueprint.headline;
  elements.summaryEl.textContent = blueprint.seasonalReading;
  elements.affirmationEl.textContent = `“${blueprint.affirmation}”`;
  elements.morningEl.textContent = blueprint.threeStepPractice.morning;
  elements.middayEl.textContent = blueprint.threeStepPractice.midday;
  elements.eveningEl.textContent = blueprint.threeStepPractice.evening;
  elements.protocolLink.textContent = `${entry.pairedProtocol.name} ↗`;
  elements.protocolLink.href = entry.pairedProtocol.url;

  applyLinks(links);
  renderShareCanvas();
}

function wrapLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawProceduralMedallion(ctx, cx, cy, radius) {
  ctx.save();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(240, 215, 123, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.78, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 36; i += 1) {
    const angle = (i / 36) * Math.PI * 2;
    const r1 = radius * 0.84;
    const r2 = i % 3 === 0 ? radius * 0.96 : radius * 0.9;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
    ctx.strokeStyle = i % 3 === 0 ? '#F0D77B' : 'rgba(212, 175, 55, 0.55)';
    ctx.lineWidth = i % 3 === 0 ? 3 : 1.5;
    ctx.stroke();
  }

  // Stylized Ankh inside medallion
  ctx.strokeStyle = '#F0D77B';
  ctx.lineWidth = Math.max(4, radius * 0.055);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.ellipse(cx, cy - radius * 0.22, radius * 0.17, radius * 0.22, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - radius * 0.28, cy + radius * 0.03);
  ctx.lineTo(cx + radius * 0.28, cy + radius * 0.03);
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + radius * 0.48);
  ctx.stroke();
  ctx.restore();
}

function renderShareCanvas() {
  const payload = state.currentPayload;
  if (!payload) return;
  const canvas = elements.canvas;
  const isStory = state.aspectRatio === '9:16';
  const width = 1080;
  const height = isStory ? 1920 : 1080;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(width / 2, height * 0.28, 60, width / 2, height / 2, height * 0.8);
  grad.addColorStop(0, '#1f143d');
  grad.addColorStop(0.55, '#0c0818');
  grad.addColorStop(1, '#06040c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Double Sovereign Gold frame
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.72)';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F0D77B';
  ctx.font = '700 24px "DM Sans", sans-serif';
  ctx.fillText('ASK HOTEP · KEMETIC CIVIL CALENDAR', width / 2, isStory ? 115 : 96);

  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 44px "Cinzel", Georgia, serif';
  ctx.fillText(payload.calendar.badgeText.toUpperCase(), width / 2, isStory ? 178 : 150);

  // Sacred Medallion Artwork
  const medRadius = isStory ? 195 : 122;
  const medCy = isStory ? 445 : 318;
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, medCy, medRadius, 0, Math.PI * 2);
  ctx.clip();
  if (state.artImage) {
    ctx.drawImage(state.artImage, width / 2 - medRadius, medCy - medRadius, medRadius * 2, medRadius * 2);
  } else {
    ctx.fillStyle = '#090612';
    ctx.fillRect(width / 2 - medRadius, medCy - medRadius, medRadius * 2, medRadius * 2);
    drawProceduralMedallion(ctx, width / 2, medCy, medRadius * 0.88);
  }
  ctx.restore();

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(width / 2, medCy, medRadius + 6, 0, Math.PI * 2);
  ctx.stroke();

  // Pillar Label
  let cursorY = isStory ? 720 : 495;
  ctx.fillStyle = '#BFB7CD';
  ctx.font = '700 23px "DM Sans", sans-serif';
  ctx.fillText(`PILLAR: ${payload.pillar.label.toUpperCase()}`, width / 2, cursorY);

  // Affirmation
  cursorY += isStory ? 64 : 48;
  ctx.fillStyle = '#F8F5EC';
  ctx.font = isStory ? '600 40px "Cinzel", Georgia, serif' : '600 30px "Cinzel", Georgia, serif';
  const affLines = wrapLines(ctx, `“${payload.blueprint.affirmation}”`, width - 160, 4);
  for (const line of affLines) {
    ctx.fillText(line, width / 2, cursorY);
    cursorY += isStory ? 54 : 40;
  }

  // Seasonal Insight (Story gets full 3 steps; Square stays balanced)
  if (isStory) {
    cursorY += 32;
    ctx.fillStyle = '#E4DEF0';
    ctx.font = '400 28px "DM Sans", sans-serif';
    const readingLines = wrapLines(ctx, payload.blueprint.seasonalReading, width - 170, 5);
    for (const line of readingLines) {
      ctx.fillText(line, width / 2, cursorY);
      cursorY += 40;
    }

    cursorY += 42;
    const steps = [
      ['MORNING', payload.blueprint.threeStepPractice.morning],
      ['MIDDAY', payload.blueprint.threeStepPractice.midday],
      ['EVENING', payload.blueprint.threeStepPractice.evening],
    ];
    for (const [label, stepText] of steps) {
      ctx.fillStyle = '#F0D77B';
      ctx.font = '700 21px "DM Sans", sans-serif';
      ctx.fillText(label, width / 2, cursorY);
      cursorY += 34;
      ctx.fillStyle = '#D7CFE4';
      ctx.font = '400 24px "DM Sans", sans-serif';
      const sLines = wrapLines(ctx, stepText, width - 190, 2);
      for (const sLine of sLines) {
        ctx.fillText(sLine, width / 2, cursorY);
        cursorY += 32;
      }
      cursorY += 20;
    }
  } else {
    cursorY += 24;
    ctx.fillStyle = '#D7CFE4';
    ctx.font = '400 24px "DM Sans", sans-serif';
    const readingLines = wrapLines(ctx, payload.blueprint.seasonalReading, width - 180, 3);
    for (const line of readingLines) {
      ctx.fillText(line, width / 2, cursorY);
      cursorY += 34;
    }
  }

  // Primary-Source Attribution + Founding Beta CTA Banner
  ctx.fillStyle = '#9F96B2';
  ctx.font = '500 20px "DM Sans", sans-serif';
  ctx.fillText(payload.entry.sourceAttribution.slice(0, 74), width / 2, height - 165);

  ctx.fillStyle = 'rgba(212, 175, 55, 0.16)';
  ctx.fillRect(88, height - 134, width - 176, 62);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, height - 134, width - 176, 62);

  ctx.fillStyle = '#F0D77B';
  ctx.font = '700 22px "DM Sans", sans-serif';
  ctx.fillText('ASKHOTEP.AI · 1 FULL YEAR OF HOTEP PRO FREE (iOS & ANDROID)', width / 2, height - 96);
}

async function fetchArtForPayload(payload) {
  try {
    const resp = await fetch('/api/share-art', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: state.dateStr,
        dayOfYear: payload.dayOfYear,
        pillar: state.pillar,
        medallionPrompt: payload.blueprint.medallionPrompt,
      }),
    });
    const data = await resp.json();
    if (resp.ok && data?.imageDataUrl) {
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          state.artImage = img;
          renderShareCanvas();
          resolve();
        };
        img.onerror = resolve;
        img.src = data.imageDataUrl;
      });
      setStatus(`Blueprint & artwork ready (${payload.blueprint.modelUsed} + ${data.modelUsed}).`);
      return;
    }
  } catch {
    // Keep procedural medallion cleanly
  }
  state.artImage = null;
  renderShareCanvas();
}

async function generateFullBlueprint(withArtwork = true) {
  elements.generateBtn.disabled = true;
  elements.artRefreshBtn.disabled = true;
  setStatus('Generating your Gemini Kemetic reading & Sovereign Gold medallion...');

  try {
    const resp = await fetch('/api/blueprint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: state.dateStr,
        pillar: state.pillar,
        salutation: state.salutation,
        intention: elements.intentionInput.value,
      }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      setStatus(data?.error || 'Could not generate reading.');
      return;
    }
    renderReading(data);
    setStatus(
      withArtwork
        ? `Reading ready via ${data.blueprint.modelUsed}; rendering Sovereign Gold artwork...`
        : `Reading ready via ${data.blueprint.modelUsed}.`,
    );
    if (withArtwork) {
      await fetchArtForPayload(data);
    }
  } catch {
    setStatus('Network error reaching AI backend; showing instant local calendar reading.');
  } finally {
    elements.generateBtn.disabled = false;
    elements.artRefreshBtn.disabled = false;
  }
}

function initUi() {
  const params = new URLSearchParams(window.location.search);
  const urlDate = params.get('date');
  if (urlDate && /^\d{4}-\d{2}-\d{2}$/.test(urlDate)) {
    state.dateStr = urlDate;
  }
  elements.dateInput.value = state.dateStr;

  for (const sal of SALUTATIONS) {
    const opt = document.createElement('option');
    opt.value = sal.id;
    opt.textContent = sal.label;
    elements.salutationSelect.appendChild(opt);
  }
  elements.salutationSelect.value = state.salutation;

  for (const p of FOCUS_PILLARS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-btn${p.id === state.pillar ? ' active' : ''}`;
    btn.textContent = p.label;
    btn.dataset.pillar = p.id;
    btn.addEventListener('click', () => {
      state.pillar = p.id;
      for (const sibling of elements.pillarChips.querySelectorAll('.chip-btn')) {
        sibling.classList.toggle('active', sibling.dataset.pillar === p.id);
      }
      renderReading(buildLocalPreview());
    });
    elements.pillarChips.appendChild(btn);
  }

  elements.dateInput.addEventListener('change', () => {
    if (elements.dateInput.value) {
      state.dateStr = elements.dateInput.value;
      renderReading(buildLocalPreview());
    }
  });

  elements.salutationSelect.addEventListener('change', () => {
    state.salutation = elements.salutationSelect.value;
    renderReading(buildLocalPreview());
  });

  elements.form.addEventListener('submit', (e) => {
    e.preventDefault();
    generateFullBlueprint(true);
  });

  elements.artRefreshBtn.addEventListener('click', async () => {
    if (!state.currentPayload) return;
    elements.artRefreshBtn.disabled = true;
    setStatus('Generating fresh Sovereign Gold medallion...');
    await fetchArtForPayload(state.currentPayload);
    elements.artRefreshBtn.disabled = false;
  });

  for (const btn of [elements.ratio9x16, elements.ratio1x1]) {
    btn.addEventListener('click', () => {
      state.aspectRatio = btn.dataset.ratio;
      elements.ratio9x16.classList.toggle('active', state.aspectRatio === '9:16');
      elements.ratio1x1.classList.toggle('active', state.aspectRatio === '1:1');
      elements.canvasWrap.dataset.ratio = state.aspectRatio;
      renderShareCanvas();
    });
  }

  elements.downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    const ratioSlug = state.aspectRatio === '9:16' ? 'story-9x16' : 'square-1x1';
    link.download = `askhotep-maat-day-${state.currentPayload?.dayOfYear || 1}-${ratioSlug}.png`;
    link.href = elements.canvas.toDataURL('image/png');
    link.click();
  });

  elements.nativeShareBtn.addEventListener('click', async () => {
    if (!state.currentPayload) return;
    const shareText = `${state.currentPayload.calendar.badgeText}: "${state.currentPayload.blueprint.affirmation}" — Get 1 Year Free Hotep Pro: ${state.currentPayload.links.iosUrl}`;
    if (navigator.share) {
      try {
        const blob = await new Promise((resolve) => elements.canvas.toBlob(resolve, 'image/png'));
        const file = blob ? new File([blob], 'askhotep-maat-card.png', { type: 'image/png' }) : null;
        if (file && navigator.canShare?.({ files: [file] })) {
          await navigator.share({
            title: state.currentPayload.blueprint.headline,
            text: shareText,
            files: [file],
          });
          return;
        }
        await navigator.share({
          title: state.currentPayload.blueprint.headline,
          text: shareText,
          url: state.currentPayload.links.iosUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setStatus('Copied share text & Founding Beta link to clipboard.');
    } catch {
      setStatus('Use Download PNG Card to save your Sovereign Gold image.');
    }
  });

  elements.copyBtn.addEventListener('click', async () => {
    if (!state.currentPayload) return;
    const p = state.currentPayload;
    const text = [
      `${p.calendar.badgeText} — ${p.blueprint.headline}`,
      `“${p.blueprint.affirmation}”`,
      p.blueprint.seasonalReading,
      `Source: ${p.entry.sourceAttribution}`,
      `Claim 1 Year Free Hotep Pro: ${p.links.iosUrl}`,
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied reading & UTM link to clipboard.');
    } catch {
      setStatus('Could not access clipboard.');
    }
  });

  elements.ttsPlayBtn.addEventListener('click', () => {
    if (!state.currentPayload) return;
    const p = state.currentPayload;
    const script = `${p.blueprint.affirmation} ${p.blueprint.seasonalReading}`;
    playAlgenibNarration(script, elements.ttsPlayBtn);
  });

  for (const ch of MINI_CHRONICLES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chip-btn${ch.id === state.chronicleId ? ' active' : ''}`;
    btn.textContent = ch.title;
    btn.dataset.chronicle = ch.id;
    btn.addEventListener('click', () => resetChronicle(ch.id));
    elements.chroniclePicker.appendChild(btn);
  }

  elements.chronicleTtsBtn.addEventListener('click', () => {
    const chronicle = getActiveChronicle();
    const turn = chronicle.turns[state.chronicleTurnIdx];
    const text = turn
      ? `${chronicle.title}. ${turn.title}. ${turn.prompt}`
      : `${chronicle.title}. ${elements.chronicleRankTitle.textContent}. ${elements.chronicleRankSummary.textContent}`;
    playAlgenibNarration(text, elements.chronicleTtsBtn);
  });

  elements.chronicleResetBtn.addEventListener('click', () => resetChronicle(state.chronicleId));
  elements.chronicleReplayBtn.addEventListener('click', () => resetChronicle(state.chronicleId));

  renderReading(buildLocalPreview());
  renderChronicle();
}

initUi();
