// engine.js — Visual Novel Engine for "Student in Psychosis"

// ─── State ─────────────────────────────────────────────────────────────────

const state = {
  currentScene: null,
  stats: { stress: 50, academic: 50, relationships: 50, selfEsteem: 50 },
  history: [],
  seenScenes: new Set(),
  autoMode: false,
  skipMode: false,
  textSpeed: 30,   // ms per character
  typing: false,
  waitingForAdvance: false,
  autoTimer: null,
};

let typeTimer = null;
let fullText = '';
let typeCallback = null;

// ─── DOM References ────────────────────────────────────────────────────────

const bgEl        = document.getElementById('background');
const spritesEl   = document.getElementById('sprites');
const speakerEl   = document.getElementById('speaker-name');
const textEl      = document.getElementById('dialog-text');
const choiceEl    = document.getElementById('choice-container');
const notifEl     = document.getElementById('notif');
const titleScreen = document.getElementById('title-screen');

const slots = {
  left:   { slot: document.getElementById('sprite-left'),   char: document.getElementById('char-left'),   label: document.getElementById('label-left') },
  center: { slot: document.getElementById('sprite-center'), char: document.getElementById('char-center'), label: document.getElementById('label-center') },
  right:  { slot: document.getElementById('sprite-right'),  char: document.getElementById('char-right'),  label: document.getElementById('label-right') },
};

// ─── Scene Loading ─────────────────────────────────────────────────────────

function loadScene(id) {
  const scene = STORY[id];
  if (!scene) { console.error('Scene not found:', id); return; }

  state.currentScene = id;
  state.seenScenes.add(id);

  // Apply stat deltas
  if (scene.stats) {
    for (const [k, v] of Object.entries(scene.stats)) {
      state.stats[k] = clamp(state.stats[k] + v, 0, 100);
    }
  }

  // Update background
  if (scene.background) {
    bgEl.className = scene.background;
  }

  // Update character sprites
  updateSprites(scene.characters || []);

  // Hide choices
  clearChoices();

  // Special: ending scene
  if (scene.special === 'ending') {
    renderEnding();
    return;
  }

  // Speaker name
  if (scene.speaker) {
    speakerEl.textContent = scene.speaker;
    speakerEl.classList.remove('hidden');
    setActiveSpeaker(scene.speaker, scene.characters || []);
  } else {
    speakerEl.classList.add('hidden');
    setActiveSpeaker(null, scene.characters || []);
  }

  // Record in history
  if (scene.text) {
    state.history.push({
      speaker: scene.speaker || 'Narrator',
      text: scene.text
    });
  }

  // Display text
  const fastForward = state.skipMode;
  if (fastForward) {
    textEl.textContent = scene.text || '';
    state.typing = false;
    state.waitingForAdvance = false;
    if (scene.choices) {
      showChoices(scene.choices);
    } else {
      scheduleAdvance(scene, 80);
    }
  } else {
    typeText(scene.text || '', () => {
      state.typing = false;
      if (scene.choices) {
        // Show choices immediately once text is done — no extra click needed
        showChoices(scene.choices);
      } else {
        state.waitingForAdvance = true;
        if (state.autoMode) {
          state.autoTimer = setTimeout(() => advanceScene(scene), 2200);
        }
      }
    });
  }
}

// ─── Typewriter ────────────────────────────────────────────────────────────

function typeText(text, callback) {
  stopTyping();
  textEl.textContent = '';
  state.typing = true;
  state.waitingForAdvance = false;
  fullText = text;
  typeCallback = callback;
  let i = 0;
  typeTimer = setInterval(() => {
    textEl.textContent += text[i];
    i++;
    if (i >= text.length) {
      stopTyping();
      callback();
    }
  }, state.textSpeed);
}

function stopTyping() {
  if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
  state.typing = false;
}

function completeTyping() {
  if (!state.typing) return;
  stopTyping();
  textEl.textContent = fullText;
  if (typeCallback) typeCallback();
}

// ─── Advance / Choices ─────────────────────────────────────────────────────

function advanceScene(scene) {
  clearAutoTimer();
  if (scene.choices) {
    showChoices(scene.choices);
  } else if (scene.next) {
    loadScene(scene.next);
  }
}

function handleDialogClick() {
  // If modals are open, do nothing
  if (!document.getElementById('history-modal').classList.contains('hidden')) return;
  if (!document.getElementById('settings-modal').classList.contains('hidden')) return;

  if (state.typing) {
    completeTyping();
    return;
  }

  if (state.waitingForAdvance) {
    state.waitingForAdvance = false;
    const scene = STORY[state.currentScene];
    if (scene && !scene.choices && scene.special !== 'ending') {
      clearAutoTimer();
      advanceScene(scene);
    }
  }
}

function showChoices(choices) {
  choiceEl.innerHTML = '';
  choiceEl.classList.remove('hidden');
  choices.forEach(c => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = c.label;
    btn.onclick = (e) => { e.stopPropagation(); makeChoice(c); };
    choiceEl.appendChild(btn);
  });
}

function makeChoice(choice) {
  // Apply choice-specific stat deltas
  if (choice.stats) {
    for (const [k, v] of Object.entries(choice.stats)) {
      state.stats[k] = clamp(state.stats[k] + v, 0, 100);
    }
  }
  clearChoices();
  loadScene(choice.next);
}

function clearChoices() {
  choiceEl.innerHTML = '';
  choiceEl.classList.add('hidden');
}

// ─── Sprites ───────────────────────────────────────────────────────────────

function updateSprites(characters) {
  const posMap = { left: null, center: null, right: null };
  characters.forEach(c => { posMap[c.pos] = c; });

  for (const pos of ['left', 'center', 'right']) {
    const { slot, char, label } = slots[pos];
    const c = posMap[pos];
    if (c) {
      char.className = `sprite ${c.sprite}`;
      label.textContent = c.label || '';
      slot.classList.remove('invisible');
    } else {
      char.className = 'sprite';
      label.textContent = '';
      slot.classList.add('invisible');
    }
  }
}

function setActiveSpeaker(speaker, characters) {
  for (const pos of ['left', 'center', 'right']) {
    const { char } = slots[pos];
    if (!char.className.includes('char-')) continue; // empty slot
    const c = characters.find(c => c.pos === pos);
    if (!c) continue;
    if (speaker && c.label === speaker) {
      char.classList.remove('inactive');
      char.classList.add('active');
    } else if (speaker) {
      char.classList.remove('active');
      char.classList.add('inactive');
    } else {
      char.classList.remove('active', 'inactive');
    }
  }
}

// ─── Ending ────────────────────────────────────────────────────────────────

function resolveEnding() {
  const { stress, academic, relationships, selfEsteem } = state.stats;
  if (stress >= 70 || academic <= 30 || selfEsteem <= 30) {
    return 'burnout';
  }
  if (stress <= 45 && academic >= 60 && selfEsteem >= 60 && relationships >= 55) {
    return 'thriving';
  }
  return 'recovered';
}

function renderEnding() {
  stopTyping();
  clearAutoTimer();
  updateSprites([]);

  const endingKey = resolveEnding();
  const ending    = ENDINGS[endingKey];
  const stats     = state.stats;

  state.history.push({ speaker: 'ENDING', text: ending.text });

  // Hide normal game UI, show ending screen
  document.getElementById('dialog-area').classList.add('hidden');
  clearChoices();
  speakerEl.classList.add('hidden');

  const screen = document.getElementById('ending-screen');
  screen.classList.remove('hidden');

  // ── Title & subtitle ─────────────────────────────────────────
  document.getElementById('ending-title-text').textContent   = ending.title;
  document.getElementById('ending-subtitle-text').textContent = typeof ending.subtitle === 'function' ? ending.subtitle(stats) : ending.subtitle;

  // ── Wellbeing score ──────────────────────────────────────────
  const score = Math.round(((100 - stats.stress) + stats.academic + stats.relationships + stats.selfEsteem) / 4);
  document.getElementById('ending-score-pct').textContent = score + '%';

  const scoreColors = {
    burnout:   'linear-gradient(90deg,#b91c1c,#ef4444)',
    recovered: 'linear-gradient(90deg,#b45309,#fbbf24)',
    thriving:  'linear-gradient(90deg,#15803d,#4ade80)',
  };
  const fill = document.getElementById('ending-score-fill');
  fill.style.background = scoreColors[endingKey];
  // Animate bar after a brief delay
  setTimeout(() => { fill.style.width = score + '%'; }, 120);

  // ── Stat cards ───────────────────────────────────────────────
  const statDefs = [
    {
      key: 'stress', title: 'Stress Load', concept: 'Cognitive Overload',
      value: stats.stress, invert: true,
      levels: [
        { max: 30,  label: 'Manageable', color: '#4ade80', border: '#16a34a', desc: 'You kept stress in check through mostly healthy coping.' },
        { max: 55,  label: 'Moderate',   color: '#fbbf24', border: '#d97706', desc: 'Pressure built up but never became fully unmanageable.' },
        { max: 75,  label: 'High',       color: '#fb923c', border: '#ea580c', desc: 'Stress accumulated significantly. The weight showed in your choices.' },
        { max: 100, label: 'Critical',   color: '#f87171', border: '#dc2626', desc: 'You hit your limit today. The load became overwhelming.' },
      ]
    },
    {
      key: 'academic', title: 'Academic Standing', concept: 'Self-Efficacy',
      value: stats.academic, invert: false,
      levels: [
        { max: 35,  label: 'At Risk',    color: '#f87171', border: '#dc2626', desc: 'Your academic path took serious hits that need addressing.' },
        { max: 55,  label: 'Struggling', color: '#fb923c', border: '#ea580c', desc: 'Academic performance is under pressure.' },
        { max: 75,  label: 'Holding',    color: '#fbbf24', border: '#d97706', desc: 'You maintained your footing despite the challenges.' },
        { max: 100, label: 'Strong',     color: '#4ade80', border: '#16a34a', desc: 'You invested in your education — and it shows.' },
      ]
    },
    {
      key: 'relationships', title: 'Relationships', concept: 'Social Support',
      value: stats.relationships, invert: false,
      levels: [
        { max: 35,  label: 'Damaged',  color: '#f87171', border: '#dc2626', desc: 'Trust was broken. Repair will take real effort.' },
        { max: 55,  label: 'Strained', color: '#fb923c', border: '#ea580c', desc: 'Some connections took damage along the way.' },
        { max: 75,  label: 'Intact',   color: '#fbbf24', border: '#d97706', desc: 'You held onto your bonds despite the pressure.' },
        { max: 100, label: 'Thriving', color: '#4ade80', border: '#16a34a', desc: 'You nurtured your connections even through a hard day.' },
      ]
    },
    {
      key: 'selfEsteem', title: 'Self-Esteem', concept: 'Self-Worth',
      value: stats.selfEsteem, invert: false,
      levels: [
        { max: 35,  label: 'Depleted',  color: '#f87171', border: '#dc2626', desc: 'A series of choices eroded your sense of self today.' },
        { max: 55,  label: 'Shaky',     color: '#fb923c', border: '#ea580c', desc: 'You\'re second-guessing yourself in ways that add up.' },
        { max: 75,  label: 'Stable',    color: '#fbbf24', border: '#d97706', desc: 'You maintained your self-worth through the challenges.' },
        { max: 100, label: 'Grounded',  color: '#4ade80', border: '#16a34a', desc: 'You acted in alignment with your values.' },
      ]
    },
  ];

  const grid = document.getElementById('ending-stats-grid');
  grid.innerHTML = '';

  statDefs.forEach((def, i) => {
    const level = def.levels.find(l => def.value <= l.max);
    // Bar fill percentage: for stress (inverted), a lower value = fuller bar
    const barPct = def.invert ? (100 - def.value) : def.value;

    const card = document.createElement('div');
    card.className = 'ending-stat-card';
    card.style.borderLeftColor = level.border;
    card.innerHTML = `
      <div class="ending-stat-top">
        <div class="ending-stat-titles">
          <div class="ending-stat-category">${def.title}</div>
          <div class="ending-stat-concept">${def.concept}</div>
        </div>
        <div class="ending-stat-value">${def.value}</div>
      </div>
      <div class="ending-stat-label" style="color:${level.color}">${level.label}</div>
      <div class="ending-stat-bar">
        <div class="ending-stat-bar-fill" style="background:${level.color}" data-pct="${barPct}"></div>
      </div>
      <div class="ending-stat-desc">${level.desc}</div>
    `;
    grid.appendChild(card);

    // Animate bar with staggered delay
    setTimeout(() => {
      card.querySelector('.ending-stat-bar-fill').style.width = barPct + '%';
    }, 200 + i * 120);
  });

  // ── Reflection text ──────────────────────────────────────────
  document.getElementById('ending-reflection-text').textContent = ending.reflection(stats);
}

// ─── Save / Load ───────────────────────────────────────────────────────────

function saveGame() {
  try {
    const saveData = {
      currentScene: state.currentScene,
      stats: { ...state.stats },
      history: [...state.history],
      seenScenes: [...state.seenScenes],
      textSpeed: state.textSpeed,
    };
    localStorage.setItem('vn-save', JSON.stringify(saveData));
    showNotif('Game saved.');
  } catch (e) {
    showNotif('Save failed.');
  }
}

function loadGame() {
  const raw = localStorage.getItem('vn-save');
  if (!raw) { showNotif('No save found.'); return; }
  try {
    const data = JSON.parse(raw);
    stopTyping();
    clearAutoTimer();
    state.currentScene  = data.currentScene;
    state.stats         = { ...data.stats };
    state.history       = [...data.history];
    state.seenScenes    = new Set(data.seenScenes || []);
    state.textSpeed     = data.textSpeed || 30;
    state.autoMode      = false;
    state.skipMode      = false;
    state.waitingForAdvance = false;
    hideTitleScreen();
    updateMenuButtons();
    showNotif('Game loaded.');
    loadScene(state.currentScene);
  } catch (e) {
    showNotif('Load failed — save may be corrupt.');
  }
}

// ─── Auto / Skip ───────────────────────────────────────────────────────────

function toggleAuto() {
  state.autoMode = !state.autoMode;
  updateMenuButtons();
  if (state.autoMode && state.waitingForAdvance) {
    const scene = STORY[state.currentScene];
    if (scene && !scene.choices) {
      state.autoTimer = setTimeout(() => advanceScene(scene), 2200);
    }
  }
  showNotif(state.autoMode ? 'Auto: ON' : 'Auto: OFF');
}

function toggleSkip() {
  state.skipMode = !state.skipMode;
  updateMenuButtons();
  showNotif(state.skipMode ? 'Skip: ON' : 'Skip: OFF');
  if (state.skipMode) {
    if (state.typing) completeTyping();
    else if (state.waitingForAdvance) {
      const scene = STORY[state.currentScene];
      if (scene && !scene.choices) scheduleAdvance(scene, 80);
    }
  }
}

function scheduleAdvance(scene, delay) {
  clearAutoTimer();
  state.autoTimer = setTimeout(() => advanceScene(scene), delay);
}

function clearAutoTimer() {
  if (state.autoTimer) { clearTimeout(state.autoTimer); state.autoTimer = null; }
}

function updateMenuButtons() {
  document.getElementById('btn-auto').classList.toggle('active', state.autoMode);
  document.getElementById('btn-skip').classList.toggle('active', state.skipMode);
}

// ─── History Modal ─────────────────────────────────────────────────────────

function showHistory() {
  const list = document.getElementById('history-list');
  list.innerHTML = '';
  state.history.forEach(entry => {
    const wrapper = document.createElement('div');
    wrapper.className = 'history-entry';

    const nameEl = document.createElement('span');
    nameEl.className = 'history-speaker';
    nameEl.textContent = entry.speaker;

    const textNode = document.createElement('span');
    textNode.className = 'history-text';
    textNode.textContent = entry.text;

    wrapper.appendChild(nameEl);
    wrapper.appendChild(textNode);
    list.appendChild(wrapper);
  });
  // Scroll to bottom
  setTimeout(() => { list.scrollTop = list.scrollHeight; }, 10);
  document.getElementById('history-modal').classList.remove('hidden');
}

// ─── Settings Modal ────────────────────────────────────────────────────────

function showSettings() {
  const slider = document.getElementById('speed-slider');
  const label  = document.getElementById('speed-label');
  slider.value = state.textSpeed;
  label.textContent = speedLabel(state.textSpeed);
  slider.oninput = () => {
    state.textSpeed = parseInt(slider.value);
    label.textContent = speedLabel(state.textSpeed);
  };
  document.getElementById('settings-modal').classList.remove('hidden');
}

function speedLabel(v) {
  if (v <= 15) return 'Fast';
  if (v <= 40) return 'Normal';
  return 'Slow';
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// ─── Notification ──────────────────────────────────────────────────────────

let notifTimer = null;
function showNotif(msg) {
  notifEl.textContent = msg;
  notifEl.classList.remove('hidden');
  if (notifTimer) clearTimeout(notifTimer);
  notifTimer = setTimeout(() => notifEl.classList.add('hidden'), 2200);
}

// ─── Restart ───────────────────────────────────────────────────────────────

function restartGame() {
  stopTyping();
  clearAutoTimer();
  state.currentScene   = 's_wake_up';
  state.stats          = { stress: 50, academic: 50, relationships: 50, selfEsteem: 50 };
  state.history        = [];
  state.seenScenes     = new Set();
  state.autoMode       = false;
  state.skipMode       = false;
  state.typing         = false;
  state.waitingForAdvance = false;
  document.getElementById('ending-screen').classList.add('hidden');
  document.getElementById('dialog-area').classList.remove('hidden');
  updateMenuButtons();
  loadScene('s_wake_up');
}

// ─── Title Screen ──────────────────────────────────────────────────────────

function startGame() {
  hideTitleScreen();
  loadScene('s_wake_up');
}

function hideTitleScreen() {
  titleScreen.classList.add('fade-out');
  setTimeout(() => titleScreen.classList.add('hidden'), 500);
}

function goToMainMenu() {
  stopTyping();
  clearAutoTimer();
  state.autoMode  = false;
  state.skipMode  = false;
  state.typing    = false;
  state.waitingForAdvance = false;
  updateMenuButtons();
  clearChoices();
  updateSprites([]);
  document.getElementById('ending-screen').classList.add('hidden');
  document.getElementById('dialog-area').classList.remove('hidden');
  speakerEl.classList.add('hidden');
  textEl.textContent = '';
  document.getElementById('background').className = 'bg-title';
  titleScreen.classList.remove('hidden', 'fade-out');
}

// ─── Utilities ─────────────────────────────────────────────────────────────

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

// ─── Keyboard Shortcuts ────────────────────────────────────────────────────

document.addEventListener('keydown', e => {
  if (!document.getElementById('history-modal').classList.contains('hidden') ||
      !document.getElementById('settings-modal').classList.contains('hidden')) {
    if (e.key === 'Escape') {
      closeModal('history-modal');
      closeModal('settings-modal');
    }
    return;
  }
  switch (e.key) {
    case ' ':
    case 'Enter':
    case 'ArrowRight':
      e.preventDefault();
      handleDialogClick();
      break;
    case 'a':
    case 'A':
      toggleAuto();
      break;
    case 's':
    case 'S':
      toggleSkip();
      break;
    case 'h':
    case 'H':
      showHistory();
      break;
    case 'Escape':
      showSettings();
      break;
  }
});

// ─── Init ──────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  bgEl.className = 'bg-title';
  // Title screen is shown by default via HTML; wait for player to start
});
