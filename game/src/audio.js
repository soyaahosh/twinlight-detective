// Tiny WebAudio synth: every sound is generated, no audio files.
// Browsers require a user gesture first, so the context resumes on input.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, duration, type = 'sine', volume = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + duration);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export const sfx = {
  unlock() { ensureContext(); },
  click() { tone(660, 0, 0.07, 'triangle', 0.08); },
  found(streak = 0) {
    const base = 659 * Math.pow(2, Math.min(streak, 6) / 12);
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.25, 0.07, 0.18, 'sine', 0.18);
    tone(base * 1.5, 0.14, 0.26, 'triangle', 0.16);
  },
  wrong() {
    tone(196, 0, 0.22, 'sawtooth', 0.07, 130);
    tone(147, 0.02, 0.24, 'square', 0.04, 98);
  },
  hint() {
    tone(1175, 0, 0.14, 'sine', 0.12);
    tone(1568, 0.09, 0.2, 'sine', 0.12);
    tone(2093, 0.18, 0.28, 'sine', 0.09);
  },
  tick() { tone(1047, 0, 0.06, 'square', 0.045); },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.16));
    tone(1319, 0.68, 0.55, 'sine', 0.16);
  },
  lose() {
    [392, 370, 349, 311].forEach((f, i) => tone(f, i * 0.17, 0.32, 'triangle', 0.14));
  },
  levelStart() {
    tone(523, 0, 0.12, 'triangle', 0.12);
    tone(784, 0.09, 0.18, 'triangle', 0.12);
  },
};
