// audio.js — tiny WebAudio synth: chimes for finds, a soft thud for misses,
// a tick under time pressure and a little fanfare. No audio files.
let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFind(combo) {
  const base = 523.25 * Math.pow(2, Math.min(combo, 8) / 12);
  tone(base, 0, 0.32, "sine", 0.18);
  tone(base * 1.5, 0.07, 0.36, "sine", 0.15);
  tone(base * 2, 0.14, 0.42, "triangle", 0.1);
}

export function playMiss() {
  tone(160, 0, 0.22, "triangle", 0.14);
  tone(118, 0.05, 0.26, "triangle", 0.12);
}

export function playHint() {
  tone(880, 0, 0.2, "sine", 0.1);
  tone(1174.66, 0.1, 0.28, "sine", 0.1);
}

export function playTick() {
  tone(1046.5, 0, 0.07, "square", 0.045);
}

export function playWin() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) =>
    tone(f, i * 0.13, 0.5, "triangle", 0.16));
}

export function playLose() {
  [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.18, 0.42, "triangle", 0.13));
}
