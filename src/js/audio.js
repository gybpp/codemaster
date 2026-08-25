// Moteur audio 100% synthétisé (Web Audio API) : aucun fichier son externe requis.

let ctx = null;
function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

const state = {
  sfxVolume: 0.7,
  musicVolume: 0.35,
  sfxMuted: false,
  musicMuted: false
};

export function setSfxVolume(v) { state.sfxVolume = v; }
export function setMusicVolume(v) { state.musicVolume = v; if (musicGain) musicGain.gain.value = state.musicMuted ? 0 : v; }
export function setSfxMuted(m) { state.sfxMuted = m; }
export function setMusicMuted(m) { state.musicMuted = m; if (musicGain) musicGain.gain.value = m ? 0 : state.musicVolume; }
export function getAudioState() { return { ...state }; }

function tone({ freq = 440, duration = 0.15, type = 'sine', volume = 1, delay = 0, glideTo = null, attack = 0.005 }) {
  if (state.sfxMuted) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime + delay);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, c.currentTime + delay + duration);
  gain.gain.setValueAtTime(0, c.currentTime + delay);
  gain.gain.linearRampToValueAtTime(volume * state.sfxVolume, c.currentTime + delay + attack);
  gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
  osc.connect(gain).connect(c.destination);
  osc.start(c.currentTime + delay);
  osc.stop(c.currentTime + delay + duration + 0.02);
}

export function sfxSelect() {
  tone({ freq: 520, duration: 0.08, type: 'triangle', volume: 0.5 });
}

export function sfxDoorOpen() {
  tone({ freq: 220, duration: 0.35, type: 'sawtooth', volume: 0.25, glideTo: 340 });
}

export function sfxCorrect() {
  tone({ freq: 523.25, duration: 0.14, type: 'sine', volume: 0.55 });
  tone({ freq: 659.25, duration: 0.14, type: 'sine', volume: 0.55, delay: 0.1 });
  tone({ freq: 783.99, duration: 0.22, type: 'sine', volume: 0.6, delay: 0.2 });
}

export function sfxWrong() {
  tone({ freq: 220, duration: 0.28, type: 'sawtooth', volume: 0.5, glideTo: 110 });
  tone({ freq: 160, duration: 0.3, type: 'square', volume: 0.3, delay: 0.05 });
}

export function sfxCombo(level) {
  const base = 440 + Math.min(level, 8) * 60;
  tone({ freq: base, duration: 0.12, type: 'triangle', volume: 0.5 });
  tone({ freq: base * 1.25, duration: 0.16, type: 'triangle', volume: 0.5, delay: 0.08 });
}

export function sfxLevelUp() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    tone({ freq: f, duration: 0.2, type: 'sine', volume: 0.5, delay: i * 0.11 });
  });
}

export function sfxGameOver() {
  [392, 349.23, 293.66, 261.63].forEach((f, i) => {
    tone({ freq: f, duration: 0.32, type: 'sine', volume: 0.45, delay: i * 0.18 });
  });
}

export function sfxTick() {
  tone({ freq: 900, duration: 0.05, type: 'square', volume: 0.15 });
}

export function sfxClick() {
  tone({ freq: 700, duration: 0.05, type: 'square', volume: 0.25 });
}

// --- Musique d'ambiance minimale : une nappe douce en boucle, générée elle aussi ---
let musicGain = null;
let musicNodes = [];
let musicPlaying = false;

export function startMusic() {
  if (musicPlaying) return;
  musicPlaying = true;
  const c = getCtx();
  musicGain = c.createGain();
  musicGain.gain.value = state.musicMuted ? 0 : state.musicVolume;
  musicGain.connect(c.destination);

  const notes = [130.81, 164.81, 196.0, 164.81];
  notes.forEach((f, i) => {
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f;
    const g = c.createGain();
    g.gain.value = 0.06;
    osc.connect(g).connect(musicGain);
    osc.start();
    musicNodes.push(osc);
  });
}

export function stopMusic() {
  musicNodes.forEach((n) => { try { n.stop(); } catch (e) {} });
  musicNodes = [];
  musicPlaying = false;
}
