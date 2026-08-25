import { CATEGORIES_META } from './data/categoriesMeta.js';

const SAVE_VERSION = 1;

function defaultSave() {
  const perCategory = {};
  Object.keys(CATEGORIES_META).forEach((k) => { perCategory[k] = { correct: 0, total: 0 }; });
  return {
    version: SAVE_VERSION,
    xp: 0,
    settings: {
      musicVolume: 0.35,
      sfxVolume: 0.7,
      musicMuted: false,
      sfxMuted: false,
      fullscreen: false,
      graphicsQuality: 'high'
    },
    stats: {
      gamesPlayed: 0,
      questionsAnswered: 0,
      questionsCorrect: 0,
      bestStreak: 0,
      totalResponseTimeMs: 0,
      responsesTimed: 0,
      perCategory
    },
    bestScores: {}
  };
}

// Sur le bureau (Electron), la sauvegarde passe par le processus principal (fichier userData).
// Dans un navigateur (page web publiée), on retombe sur localStorage : même forme de données.
export const isElectron = typeof window !== 'undefined' && !!window.codemaster;
const LOCAL_STORAGE_KEY = 'codemaster-save';

let cache = null;

export async function loadSave() {
  if (cache) return cache;
  let loaded = null;
  try {
    if (isElectron) {
      loaded = await window.codemaster.loadSave();
    } else {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      loaded = raw ? JSON.parse(raw) : null;
    }
  } catch (e) {
    console.error('Impossible de charger la sauvegarde', e);
  }
  const base = defaultSave();
  cache = loaded ? deepMerge(base, loaded) : base;
  return cache;
}

function deepMerge(base, override) {
  const out = { ...base };
  for (const key of Object.keys(override || {})) {
    if (override[key] && typeof override[key] === 'object' && !Array.isArray(override[key]) && base[key]) {
      out[key] = deepMerge(base[key], override[key]);
    } else {
      out[key] = override[key];
    }
  }
  return out;
}

let writeTimer = null;
export function persistSave() {
  if (!cache) return;
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    if (isElectron) {
      window.codemaster.writeSave(cache).catch((e) => console.error('Erreur de sauvegarde', e));
    } else {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cache));
      } catch (e) {
        console.error('Erreur de sauvegarde locale', e);
      }
    }
  }, 250);
}

export function getSave() {
  return cache;
}

export function addXp(amount) {
  cache.xp += amount;
  persistSave();
}

export function recordGameResult({ mode, categoryKey, score, correctCount, wrongCount, bestCombo, perCategoryDelta, avgResponseTimeMs, responsesTimed }) {
  const s = cache.stats;
  s.gamesPlayed += 1;
  s.questionsAnswered += correctCount + wrongCount;
  s.questionsCorrect += correctCount;
  s.bestStreak = Math.max(s.bestStreak, bestCombo);
  if (responsesTimed) {
    s.totalResponseTimeMs += avgResponseTimeMs * responsesTimed;
    s.responsesTimed += responsesTimed;
  }
  Object.entries(perCategoryDelta || {}).forEach(([cat, delta]) => {
    if (!s.perCategory[cat]) s.perCategory[cat] = { correct: 0, total: 0 };
    s.perCategory[cat].correct += delta.correct;
    s.perCategory[cat].total += delta.total;
  });

  if (!cache.bestScores[mode]) cache.bestScores[mode] = {};
  const prevBest = cache.bestScores[mode][categoryKey] || 0;
  if (score > prevBest) cache.bestScores[mode][categoryKey] = score;

  persistSave();
}

export function updateSettings(patch) {
  cache.settings = { ...cache.settings, ...patch };
  persistSave();
}
