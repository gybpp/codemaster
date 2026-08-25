import { loadSave, addXp, recordGameResult, updateSettings, getSave, isElectron } from './save.js';
import { getLevelInfo, computeXpGain, isCategoryUnlocked } from './progression.js';
import { MODES, MODE_ORDER } from './modes.js';
import { CATEGORIES_META, MIXTE_KEY } from './data/categoriesMeta.js';
import { getQuestionsForCategory } from './data/questions.js';
import { getSVG } from './svg.js';
import { GameSession } from './game.js';
import * as audio from './audio.js';
import { MultiplayerGame } from './mp/multiplayer.js';
import { MultiplayerScene } from './mp/scene3d.js';

const MIXTE_META = { icon: '🎲', label: 'Mixte (toutes catégories)', unlockLevel: 0 };

let save = null;
let selectedMode = 'classique';
let selectedCategory = MIXTE_KEY;
let session = null;
let timerInterval = null;
let answered = false;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function getPlayerLevel() {
  return getLevelInfo(save.xp).level;
}

function categoryMeta(key) {
  return key === MIXTE_KEY ? MIXTE_META : CATEGORIES_META[key];
}

/* ===================== NAVIGATION ===================== */
function navigateTo(screenId) {
  $$('.screen').forEach((s) => s.classList.remove('active'));
  const target = document.getElementById(`screen-${screenId}`);
  if (target) target.classList.add('active');
  if (screenId === 'menu') renderMenu();
  if (screenId === 'mode-select') renderModeSelect();
  if (screenId === 'learn') renderLearn();
  if (screenId === 'leaderboard') renderLeaderboard();
  if (screenId === 'stats') renderStats();
  if (screenId === 'settings') renderSettings();
  if (screenId === 'multiplayer-lobby') renderMultiplayerLobby();
}

function wireNav() {
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (!btn) return;
    audio.sfxClick();
    navigateTo(btn.dataset.nav);
  });
}

/* ===================== TOASTS ===================== */
function toast(text) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  $('#toast-container').appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ===================== MENU ===================== */
function renderMenu() {
  const info = getLevelInfo(save.xp);
  $('#player-level-icon').textContent = info.level;
  $('#player-title').textContent = info.title;
  $('#xp-bar-fill').style.width = `${Math.round(info.progress * 100)}%`;
  $('#player-xp-text').textContent = info.isMax
    ? `${info.xp} XP (niveau maximum)`
    : `${info.xpIntoLevel} / ${info.xpForNext} XP`;
}

/* ===================== SELECTION MODE / CATEGORIE ===================== */
function renderModeSelect() {
  const level = getPlayerLevel();
  const modeGrid = $('#mode-grid');
  modeGrid.innerHTML = '';
  MODE_ORDER.forEach((key) => {
    const mode = MODES[key];
    const unlocked = isCategoryUnlocked(mode.unlockLevel, level);
    const card = document.createElement('button');
    card.className = `mode-card${key === selectedMode ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
    card.innerHTML = `
      <div class="mode-icon">${mode.icon}</div>
      <div class="mode-name">${mode.label}${unlocked ? '' : ' 🔒'}</div>
      <div class="mode-desc">${unlocked ? mode.desc : `Débloqué au niveau ${mode.unlockLevel + 1}`}</div>
    `;
    if (unlocked) {
      card.addEventListener('click', () => { selectedMode = key; renderModeSelect(); });
    }
    modeGrid.appendChild(card);
  });

  const catGrid = $('#category-grid');
  catGrid.innerHTML = '';
  const keys = [MIXTE_KEY, ...Object.keys(CATEGORIES_META)];
  keys.forEach((key) => {
    const meta = categoryMeta(key);
    const unlocked = isCategoryUnlocked(meta.unlockLevel, level);
    const card = document.createElement('button');
    card.className = `cat-card${key === selectedCategory ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
    card.innerHTML = `
      <span class="cat-icon">${meta.icon}</span>
      <span class="cat-name">${meta.label}</span>
      ${unlocked ? '' : '<span class="cat-lock">🔒</span>'}
    `;
    if (unlocked) {
      card.addEventListener('click', () => { selectedCategory = key; renderModeSelect(); });
    }
    catGrid.appendChild(card);
  });
}

$('#btn-start-game').addEventListener('click', () => {
  const pool = getQuestionsForCategory(selectedCategory);
  if (pool.length === 0) {
    toast("Aucune question disponible pour cette catégorie.");
    return;
  }
  audio.sfxClick();
  startGame(selectedMode, selectedCategory);
});

/* ===================== APPRENDRE ===================== */
let learnActiveCategory = Object.keys(CATEGORIES_META)[0];

function renderLearn() {
  const catList = $('#learn-categories');
  catList.innerHTML = '';
  Object.keys(CATEGORIES_META).forEach((key) => {
    const meta = CATEGORIES_META[key];
    const btn = document.createElement('button');
    btn.className = `learn-cat-btn${key === learnActiveCategory ? ' active' : ''}`;
    btn.innerHTML = `<span>${meta.icon}</span><span>${meta.label}</span>`;
    btn.addEventListener('click', () => { learnActiveCategory = key; renderLearn(); });
    catList.appendChild(btn);
  });

  const content = $('#learn-content');
  const questions = getQuestionsForCategory(learnActiveCategory);
  content.innerHTML = questions.map((q) => `
    <div class="learn-card">
      <span class="lc-diff">${q.difficulty}</span>
      <div class="lc-q">${q.question}</div>
      <div class="lc-a">✔ ${q.answers[q.correct]}</div>
      <div class="lc-exp">${q.explanation}</div>
    </div>
  `).join('');
}

/* ===================== CLASSEMENT ===================== */
function renderLeaderboard() {
  const wrap = $('#leaderboard-wrap');
  const modesWithScores = MODE_ORDER.filter((m) => save.bestScores[m] && Object.keys(save.bestScores[m]).length > 0);

  if (modesWithScores.length === 0) {
    wrap.innerHTML = '<div class="lb-empty">Aucune partie enregistrée pour le moment. Jouez pour apparaître ici !</div>';
    return;
  }

  wrap.innerHTML = modesWithScores.map((modeKey) => {
    const entries = Object.entries(save.bestScores[modeKey]).sort((a, b) => b[1] - a[1]);
    const rows = entries.map(([catKey, score], i) => {
      const meta = categoryMeta(catKey) || { icon: '❔', label: catKey };
      return `<div class="lb-row"><span class="lb-rank">#${i + 1}</span><span class="lb-cat">${meta.icon} ${meta.label}</span><span class="lb-score">${score} pts</span></div>`;
    }).join('');
    return `<div class="lb-mode-block"><div class="lb-mode-title">${MODES[modeKey].icon} ${MODES[modeKey].label}</div>${rows}</div>`;
  }).join('');
}

/* ===================== STATISTIQUES ===================== */
function renderStats() {
  const s = save.stats;
  const accuracy = s.questionsAnswered === 0 ? 0 : Math.round((s.questionsCorrect / s.questionsAnswered) * 100);
  const avgResponse = s.responsesTimed === 0 ? 0 : Math.round(s.totalResponseTimeMs / s.responsesTimed / 100) / 10;

  let bestGlobalScore = 0;
  Object.values(save.bestScores).forEach((byCat) => {
    Object.values(byCat).forEach((v) => { bestGlobalScore = Math.max(bestGlobalScore, v); });
  });

  const catEntries = Object.entries(s.perCategory).filter(([, v]) => v.total >= 3);
  let best = null, worst = null;
  catEntries.forEach(([key, v]) => {
    const ratio = v.correct / v.total;
    if (!best || ratio > best.ratio) best = { key, ratio };
    if (!worst || ratio < worst.ratio) worst = { key, ratio };
  });

  const cards = [
    { label: 'Taux de réussite', value: `${accuracy}%` },
    { label: 'Questions répondues', value: s.questionsAnswered },
    { label: 'Meilleure série (combo)', value: s.bestStreak },
    { label: 'Meilleur score', value: bestGlobalScore },
    { label: 'Catégorie la plus maîtrisée', value: best ? `${categoryMeta(best.key).icon} ${categoryMeta(best.key).label}` : '—' },
    { label: 'Catégorie la moins maîtrisée', value: worst ? `${categoryMeta(worst.key).icon} ${categoryMeta(worst.key).label}` : '—' },
    { label: 'Parties jouées', value: s.gamesPlayed },
    { label: 'Temps moyen de réponse', value: `${avgResponse}s` }
  ];

  $('#stats-wrap').innerHTML = `<div class="stats-grid">${cards.map((c) => `
    <div class="stat-card"><div class="stat-value">${c.value}</div><div class="stat-label">${c.label}</div></div>
  `).join('')}</div>`;
}

/* ===================== PARAMETRES ===================== */
function renderSettings() {
  const st = save.settings;
  const wrap = $('#settings-wrap');
  wrap.innerHTML = `
    <div class="settings-group">
      <h3>Audio</h3>
      <div class="settings-row">
        <label>Volume musique</label>
        <input type="range" id="set-music-vol" min="0" max="1" step="0.05" value="${st.musicVolume}">
      </div>
      <div class="settings-row">
        <label>Volume effets sonores</label>
        <input type="range" id="set-sfx-vol" min="0" max="1" step="0.05" value="${st.sfxVolume}">
      </div>
      <div class="settings-row">
        <label>Couper la musique</label>
        <button class="toggle ${st.musicMuted ? 'on' : ''}" id="set-music-mute"></button>
      </div>
      <div class="settings-row">
        <label>Couper les effets sonores</label>
        <button class="toggle ${st.sfxMuted ? 'on' : ''}" id="set-sfx-mute"></button>
      </div>
    </div>
    <div class="settings-group">
      <h3>Affichage</h3>
      <div class="settings-row">
        <label>Plein écran</label>
        <button class="toggle ${st.fullscreen ? 'on' : ''}" id="set-fullscreen"></button>
      </div>
      ${isElectron ? `
      <div class="settings-row">
        <label>Résolution de fenêtre</label>
        <select id="set-resolution">
          <option value="1280x800">1280 x 800</option>
          <option value="1440x900">1440 x 900</option>
          <option value="1600x1000">1600 x 1000</option>
          <option value="1920x1080">1920 x 1080</option>
        </select>
      </div>` : ''}
      <div class="settings-row">
        <label>Qualité graphique</label>
        <select id="set-quality">
          <option value="high">Élevée</option>
          <option value="medium">Moyenne</option>
          <option value="low">Basse (performances)</option>
        </select>
      </div>
    </div>
  `;

  $('#set-quality').value = st.graphicsQuality;
  document.documentElement.dataset.quality = st.graphicsQuality;

  $('#set-music-vol').addEventListener('input', (e) => {
    const v = parseFloat(e.target.value);
    updateSettings({ musicVolume: v });
    audio.setMusicVolume(v);
  });
  $('#set-sfx-vol').addEventListener('input', (e) => {
    const v = parseFloat(e.target.value);
    updateSettings({ sfxVolume: v });
    audio.setSfxVolume(v);
  });
  $('#set-music-mute').addEventListener('click', (e) => {
    const on = !save.settings.musicMuted;
    updateSettings({ musicMuted: on });
    audio.setMusicMuted(on);
    e.target.classList.toggle('on', on);
  });
  $('#set-sfx-mute').addEventListener('click', (e) => {
    const on = !save.settings.sfxMuted;
    updateSettings({ sfxMuted: on });
    audio.setSfxMuted(on);
    e.target.classList.toggle('on', on);
  });
  $('#set-fullscreen').addEventListener('click', async (e) => {
    let isFull;
    if (isElectron) {
      isFull = await window.codemaster.toggleFullscreen();
    } else {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen().catch(() => {});
        isFull = !!document.fullscreenElement;
      } else {
        await document.exitFullscreen().catch(() => {});
        isFull = false;
      }
    }
    updateSettings({ fullscreen: isFull });
    e.target.classList.toggle('on', isFull);
  });
  const resolutionSelect = $('#set-resolution');
  if (resolutionSelect) {
    resolutionSelect.addEventListener('change', (e) => {
      const [w, h] = e.target.value.split('x').map(Number);
      window.codemaster.setResolution(w, h);
    });
  }
  $('#set-quality').addEventListener('change', (e) => {
    updateSettings({ graphicsQuality: e.target.value });
    document.documentElement.dataset.quality = e.target.value;
  });
}

/* ===================== JEU : PORTES ===================== */
function startGame(modeKey, categoryKey) {
  session = new GameSession(modeKey, categoryKey);
  answered = false;
  navigateTo('game');
  renderGameQuestion();
}

function heartsMarkup(mode, lives) {
  if (mode.lives === Infinity) return '<span style="font-size:1rem;color:var(--text-2);font-weight:700;">VIES ∞</span>';
  let html = '';
  for (let i = 0; i < mode.lives; i++) {
    html += `<span class="${i < lives ? '' : 'heart-lost'}">❤️</span>`;
  }
  return html;
}

function renderGameQuestion() {
  answered = false;
  const q = session.nextQuestion();
  if (!q) { endGame(); return; }

  const meta = categoryMeta(q.category) || { icon: '❔', label: q.category };
  $('#game-category-chip').textContent = `${meta.icon} ${meta.label}`;

  const totalLabel = session.mode.key === 'survie' ? '∞' : session.effectiveTotal;
  $('#hud-question-num').textContent = `Question ${session.currentIndex} / ${totalLabel}`;
  const pct = session.mode.key === 'survie' ? 0 : Math.round((session.currentIndex / session.effectiveTotal) * 100);
  $('#hud-progress-fill').style.width = `${pct}%`;

  $('#hud-lives').innerHTML = heartsMarkup(session.mode, session.lives);
  $('#hud-score-value').textContent = session.score;
  updateComboHud();

  const imgWrap = $('#question-image-wrap');
  if (q.image) {
    imgWrap.style.display = 'flex';
    $('#question-image').innerHTML = getSVG(q.image);
  } else {
    imgWrap.style.display = 'none';
    $('#question-image').innerHTML = '';
  }
  $('#question-text').textContent = q.question;

  const doorsRow = $('#doors-row');
  doorsRow.innerHTML = '';
  q.answers.forEach((ans, i) => {
    const door = document.createElement('div');
    door.className = 'door';
    door.dataset.index = i;
    door.innerHTML = `
      <div class="door-panel">
        <div class="door-glow"></div>
        <div class="door-number">${i + 1}</div>
        <div class="door-sub">Porte ${i + 1}</div>
        <div class="door-label">${ans}</div>
        <div class="door-handle"></div>
      </div>
    `;
    door.addEventListener('click', () => pickDoor(i));
    doorsRow.appendChild(door);
  });

  startTimerIfNeeded();
}

let timeRemaining = 0;
let timeTotal = 0;
function startTimerIfNeeded() {
  clearInterval(timerInterval);
  const timerEl = $('#hud-timer');
  const seconds = session.mode.timerSeconds;
  if (!seconds) {
    timerEl.style.display = 'none';
    return;
  }
  timerEl.style.display = 'flex';
  timeTotal = seconds;
  timeRemaining = seconds;
  const CIRC = 119.38;
  $('#timer-fg').style.strokeDasharray = `${CIRC}`;
  $('#timer-fg').style.strokeDashoffset = '0';
  $('#timer-num').textContent = timeRemaining;

  timerInterval = setInterval(() => {
    timeRemaining -= 1;
    $('#timer-num').textContent = Math.max(0, timeRemaining);
    const offset = CIRC * (1 - timeRemaining / timeTotal);
    $('#timer-fg').style.strokeDashoffset = `${offset}`;
    $('#timer-fg').style.stroke = timeRemaining <= 3 ? 'var(--danger)' : 'var(--accent-2)';
    if (timeRemaining <= 3) audio.sfxTick();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      if (!answered) pickDoor(-1); // temps écoulé = mauvaise réponse
    }
  }, 1000);
}

function updateComboHud() {
  const multiplier = Math.min(session.combo, 5);
  const el = $('#hud-combo');
  el.textContent = `x${Math.max(1, multiplier)}`;
  el.classList.toggle('hot', session.combo >= 2);
}

function floatCombo(comboValue) {
  const stage = $('.game-stage');
  const el = document.createElement('div');
  el.className = 'combo-float';
  el.textContent = `COMBO x${comboValue} !`;
  el.style.left = '50%';
  el.style.top = '20%';
  el.style.transform = 'translateX(-50%)';
  stage.appendChild(el);
  setTimeout(() => el.remove(), 900);
}

function pickDoor(index) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);
  audio.sfxSelect();

  const q = session.currentQuestion;
  const timeRatio = session.mode.timerSeconds ? Math.max(0, timeRemaining / timeTotal) : 1;
  const result = session.answer(index, timeRatio);

  const doors = $$('.door');
  doors.forEach((d) => d.classList.add('disabled'));

  const chosenDoor = index >= 0 ? doors[index] : null;
  const correctDoor = doors[q.correct];

  setTimeout(() => {
    if (chosenDoor) chosenDoor.classList.add('opening');
    audio.sfxDoorOpen();
  }, 50);

  setTimeout(() => {
    doors.forEach((d, i) => {
      if (i === q.correct) d.classList.add('correct');
      else if (i === index) d.classList.add('wrong');
      else d.classList.add('dim');
    });

    if (result.isCorrect) {
      audio.sfxCorrect();
      if (session.combo >= 2) {
        floatCombo(Math.min(session.combo, 5));
        audio.sfxCombo(session.combo);
      }
    } else {
      audio.sfxWrong();
      if (chosenDoor) chosenDoor.classList.add('shake');
    }

    $('#hud-score-value').textContent = session.score;
    $('#hud-lives').innerHTML = heartsMarkup(session.mode, session.lives);
    updateComboHud();

    showFeedback(result, q);
  }, 420);
}

function showFeedback(result, q) {
  const overlay = $('#feedback-overlay');
  const card = $('#feedback-card');
  card.classList.remove('correct', 'wrong');
  card.classList.add(result.isCorrect ? 'correct' : 'wrong');
  $('#feedback-icon').textContent = result.isCorrect ? '✔' : '✕';
  $('#feedback-title').textContent = result.isCorrect ? 'Bonne réponse !' : 'Mauvaise réponse';
  $('#feedback-points').textContent = result.isCorrect ? `+${result.pointsEarned} points` : `Bonne réponse : Porte ${q.correct + 1}`;
  $('#feedback-explanation').textContent = q.explanation;
  overlay.classList.add('show');
}

$('#btn-continue').addEventListener('click', () => {
  $('#feedback-overlay').classList.remove('show');
  audio.sfxClick();
  if (session.isGameOver() || (session.mode.key !== 'survie' && session.currentIndex >= session.effectiveTotal)) {
    endGame();
  } else {
    renderGameQuestion();
  }
});

$('#btn-quit-game').addEventListener('click', () => {
  clearInterval(timerInterval);
  navigateTo('menu');
});

/* ===================== FIN DE PARTIE ===================== */
function endGame() {
  clearInterval(timerInterval);

  const avgMs = session.getAvgResponseMs();
  recordGameResult({
    mode: session.modeKey,
    categoryKey: session.categoryKey,
    score: session.score,
    correctCount: session.correctCount,
    wrongCount: session.wrongCount,
    bestCombo: session.bestCombo,
    perCategoryDelta: session.perCategoryDelta,
    avgResponseTimeMs: avgMs,
    responsesTimed: session.responseTimes.length
  });

  const beforeLevel = getPlayerLevel();
  const xpGain = computeXpGain({
    score: session.score,
    correctCount: session.correctCount,
    totalQuestions: session.correctCount + session.wrongCount,
    bestCombo: session.bestCombo
  });
  addXp(xpGain);
  const afterInfo = getLevelInfo(save.xp);

  audio.sfxGameOver();
  renderResults(xpGain, beforeLevel, afterInfo);
  navigateTo('results');

  if (afterInfo.level > beforeLevel) {
    setTimeout(() => {
      audio.sfxLevelUp();
      toast(`🎉 Niveau supérieur ! Vous êtes maintenant ${afterInfo.title}`);
    }, 500);
  }
}

function renderResults(xpGain, beforeLevel, afterInfo) {
  const isExam = session.mode.isExam;
  const total = session.correctCount + session.wrongCount;

  if (isExam) {
    const passed = session.correctCount >= session.mode.examPassThreshold;
    $('#results-title').textContent = `${session.correctCount} / ${total}`;
    $('#results-subtitle').textContent = passed
      ? '🎉 Félicitations, vous avez réussi !'
      : `Non validé — ${session.mode.examPassThreshold} bonnes réponses minimum requises`;
  } else {
    $('#results-title').textContent = 'PARTIE TERMINÉE';
    $('#results-subtitle').textContent = `Score final : ${session.score} points`;
  }

  const bestForThis = (save.bestScores[session.modeKey] && save.bestScores[session.modeKey][session.categoryKey]) || session.score;

  const cards = [
    { label: 'Score final', value: session.score },
    { label: 'Questions réussies', value: session.correctCount },
    { label: 'Questions ratées', value: session.wrongCount },
    { label: 'Meilleur score (cette config.)', value: bestForThis },
    { label: 'Pourcentage de réussite', value: `${session.getAccuracy()}%` },
    { label: 'Meilleur combo', value: `x${Math.min(session.bestCombo, 5)}` }
  ];
  $('#results-grid').innerHTML = cards.map((c) => `
    <div class="stat-card"><div class="stat-value">${c.value}</div><div class="stat-label">${c.label}</div></div>
  `).join('');

  $('#xp-gain-text').textContent = `+${xpGain} XP`;
  const beforeInfo = getLevelInfo(save.xp - xpGain);
  $('#results-xp-fill').style.width = `${Math.round(beforeInfo.progress * 100)}%`;
  requestAnimationFrame(() => {
    setTimeout(() => {
      $('#results-xp-fill').style.width = `${Math.round(afterInfo.progress * 100)}%`;
    }, 200);
  });
}

$('#btn-replay').addEventListener('click', () => {
  audio.sfxClick();
  startGame(selectedMode, selectedCategory);
});
$('#btn-results-menu').addEventListener('click', () => {
  audio.sfxClick();
  navigateTo('menu');
});

/* ===================== MULTIJOUEUR ===================== */
let mpGame = null;
let mpScene = null;
let mpGameStarted = false;
let mpLastIndex = -1;
let mpResolvedShown = false;

function renderMultiplayerLobby() {
  const sel = $('#mp-category-select');
  sel.innerHTML = '';
  const keys = [MIXTE_KEY, ...Object.keys(CATEGORIES_META)];
  keys.forEach((key) => {
    const meta = categoryMeta(key);
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${meta.icon} ${meta.label}`;
    sel.appendChild(opt);
  });
  setMpStatus('');
  $('#mp-btn-create').disabled = false;
  $('#mp-btn-join').disabled = false;
}

function setMpStatus(html, type) {
  const el = $('#mp-status');
  el.innerHTML = html;
  el.className = 'mp-status' + (type ? ' ' + type : '');
}

function ensureMpGame() {
  if (mpGame) mpGame.leave();
  mpGame = new MultiplayerGame();
  mpGameStarted = false;
  mpLastIndex = -1;
  mpResolvedShown = false;

  mpGame.onError = (err) => {
    setMpStatus('Erreur de connexion : ' + (err && err.message ? err.message : String(err)), 'error');
  };
  mpGame.onPeerLeft = () => {
    toast("Votre coéquipier a quitté la partie.");
    mpScene && mpScene.dispose();
    mpScene = null;
    navigateTo('menu');
  };
  mpGame.onStateChange = (state) => {
    if (!state) return;
    if (!mpGameStarted) {
      mpGameStarted = true;
      enterMultiplayerGameScreen();
    }
    renderMpGameState(state);
  };
  return mpGame;
}

$('#mp-btn-create').addEventListener('click', async () => {
  const name = $('#mp-name-input').value.trim() || 'Hôte';
  const category = $('#mp-category-select').value;
  $('#mp-btn-create').disabled = true;
  $('#mp-btn-join').disabled = true;
  setMpStatus('Création de la salle...');
  const game = ensureMpGame();
  try {
    const code = await game.createRoom(name);
    setMpStatus(`Salle créée ! Partagez ce code à votre coéquipier :<div class="mp-room-code">${code}</div>En attente d'un coéquipier...`, 'success');
    game.onPeerReady = () => game.startGame(category);
  } catch (err) {
    setMpStatus('Impossible de créer la salle : ' + err.message, 'error');
    $('#mp-btn-create').disabled = false;
    $('#mp-btn-join').disabled = false;
  }
});

$('#mp-btn-join').addEventListener('click', async () => {
  const name = $('#mp-name-input').value.trim() || 'Invité';
  const code = $('#mp-code-input').value.trim();
  if (!code) { setMpStatus('Merci de saisir un code de salle.', 'error'); return; }
  $('#mp-btn-create').disabled = true;
  $('#mp-btn-join').disabled = true;
  setMpStatus('Connexion en cours...');
  const game = ensureMpGame();
  try {
    await game.joinRoom(code, name);
    setMpStatus("Connecté ! En attente du démarrage par l'hôte...", 'success');
  } catch (err) {
    setMpStatus('Connexion impossible : ' + err.message, 'error');
    $('#mp-btn-create').disabled = false;
    $('#mp-btn-join').disabled = false;
  }
});

function enterMultiplayerGameScreen() {
  navigateTo('multiplayer-game');
  if (!mpScene) {
    mpScene = new MultiplayerScene($('#mp-canvas'));
  } else {
    mpScene.resize();
  }
  if (window.__CM_DEBUG__) window.__cmDebug = { mpGame, mpScene };

  mpScene.setLocalRole(mpGame.role === 'host' ? 'p1' : 'p2');

  let lastLocalVote = undefined;
  mpScene.onLocalVote((doorIndex) => {
    if (doorIndex !== lastLocalVote && doorIndex != null) audio.sfxSelect();
    lastLocalVote = doorIndex;
    if (!mpGame.state || mpGame.state.phase !== 'voting') return;
    mpGame.castVote(doorIndex);
  });
  mpScene.onLocalMove((x, z) => mpGame.sendMove(x, z));
  mpGame.onRemoteMove = (x, z) => mpScene.setRemotePosition(x, z);
}

function mpHeartsMarkup(lives) {
  let html = '';
  for (let i = 0; i < 3; i++) html += `<span class="${i < lives ? '' : 'heart-lost'}">❤️</span>`;
  return html;
}

function renderMpGameState(state) {
  if (state.phase === 'gameover') {
    showMultiplayerResults(state);
    return;
  }

  $('#mp-hud-question-num').textContent = `Question ${state.index + 1} / ${state.total}`;
  $('#mp-hud-progress-fill').style.width = `${Math.round(((state.index + 1) / state.total) * 100)}%`;
  $('#mp-hud-lives').innerHTML = mpHeartsMarkup(state.lives);
  $('#mp-hud-score-value').textContent = state.score;
  const mult = Math.min(state.combo, 5);
  $('#mp-hud-combo').textContent = `x${Math.max(1, mult)}`;
  $('#mp-hud-combo').classList.toggle('hot', state.combo >= 2);

  if (state.index !== mpLastIndex) {
    mpLastIndex = state.index;
    mpScene.setQuestion(state.question);
  }

  const myKey = mpGame.role === 'host' ? 'p1' : 'p2';
  const peerKey = mpGame.role === 'host' ? 'p2' : 'p1';
  const myVote = state.votes[myKey];
  const peerVote = state.votes[peerKey];
  $('#mp-vote-status').innerHTML = `
    <div class="mp-vote-chip ${myVote != null ? 'voted' : 'waiting'}">Vous : ${myVote != null ? 'Porte ' + (myVote + 1) : 'en attente...'}</div>
    <div class="mp-vote-chip ${peerVote != null ? 'voted' : 'waiting'}">${mpGame.peerName || 'Coéquipier'} : ${peerVote != null ? 'Porte ' + (peerVote + 1) : 'en attente...'}</div>
  `;

  if (state.phase === 'resolved' && !mpResolvedShown) {
    mpResolvedShown = true;
    mpScene.resolve(state.lastResult.correctIndex, state.lastResult.isCorrect);
    setTimeout(() => {
      audio[state.lastResult.isCorrect ? 'sfxCorrect' : 'sfxWrong']();
      showMpFeedback(state.lastResult);
    }, 450);
  }
  if (state.phase === 'voting') {
    mpResolvedShown = false;
    $('#mp-feedback-overlay').classList.remove('show');
    mpScene.resetDoors();
  }
}

function showMpFeedback(result) {
  const overlay = $('#mp-feedback-overlay');
  const card = $('#mp-feedback-card');
  card.classList.remove('correct', 'wrong');
  card.classList.add(result.isCorrect ? 'correct' : 'wrong');
  $('#mp-feedback-icon').textContent = result.isCorrect ? '✔' : '✕';
  $('#mp-feedback-title').textContent = result.isCorrect ? 'Bonne réponse !' : 'Mauvaise réponse';
  $('#mp-feedback-points').textContent = result.isCorrect ? `+${result.pointsEarned} points` : `Bonne réponse : Porte ${result.correctIndex + 1}`;
  $('#mp-feedback-explanation').textContent = result.explanation;
  overlay.classList.add('show');
}

$('#mp-btn-continue').addEventListener('click', () => {
  $('#mp-feedback-overlay').classList.remove('show');
  audio.sfxClick();
  mpGame.requestContinue();
});

$('#btn-quit-mp-game').addEventListener('click', () => {
  mpGame && mpGame.leave();
  mpScene && mpScene.dispose();
  mpScene = null;
  navigateTo('menu');
});

function showMultiplayerResults(state) {
  navigateTo('multiplayer-results');
  $('#mp-results-subtitle').textContent = `Score final de l'équipe : ${state.score} points`;
  const cards = [
    { label: 'Score final', value: state.score },
    { label: 'Questions réussies', value: state.correctCount },
    { label: 'Questions ratées', value: state.wrongCount },
    { label: 'Meilleur combo', value: `x${Math.min(state.bestCombo, 5)}` }
  ];
  $('#mp-results-grid').innerHTML = cards.map((c) => `
    <div class="stat-card"><div class="stat-value">${c.value}</div><div class="stat-label">${c.label}</div></div>
  `).join('');
}

$('#mp-btn-results-menu').addEventListener('click', () => {
  mpGame && mpGame.leave();
  mpScene && mpScene.dispose();
  mpScene = null;
  navigateTo('menu');
});

/* ===================== DEMARRAGE ===================== */
async function boot() {
  wireNav();
  save = await loadSave();

  audio.setMusicVolume(save.settings.musicVolume);
  audio.setSfxVolume(save.settings.sfxVolume);
  audio.setMusicMuted(save.settings.musicMuted);
  audio.setSfxMuted(save.settings.sfxMuted);
  document.documentElement.dataset.quality = save.settings.graphicsQuality;

  document.addEventListener('click', () => audio.startMusic(), { once: true });

  setTimeout(() => navigateTo('menu'), 1150);
}

boot();
