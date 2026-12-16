// audio.js — tiny synthesized chimes; the game ships no sound files.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  const audio = ensureContext();
  if (!audio || muted) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.35, "sine", 0.18);
  tone(base * 1.5, 0.07, 0.4, "sine", 0.14);
  tone(base * 2, 0.14, 0.45, "triangle", 0.1);
}

export function playMiss() {
  tone(196, 0, 0.28, "triangle", 0.14);
  tone(147, 0.09, 0.34, "triangle", 0.12);
}

export function playHint() {
  tone(880, 0, 0.3, "sine", 0.1);
  tone(1174, 0.12, 0.36, "sine", 0.09);
}

export function playClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.55, "triangle", 0.16));
  tone(1318, 0.56, 0.8, "sine", 0.13);
}

export function playDusk() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.6, "sine", 0.13));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
