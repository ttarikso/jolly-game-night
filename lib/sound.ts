"use client";
let ctx: AudioContext | null = null;
let muted = false;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let musicStep = 0;

export function setMuted(m: boolean) {
  muted = m;
  if (m) stopMusic();
}

function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = "sine", vol = 0.15, delay = 0) {
  const c = ac();
  if (!c || muted || freq <= 0) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t = c.currentTime + delay;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

// Cozy music-box holiday loop (public-domain Jingle Bells + We Wish You a Merry Christmas, 0 KB)
const HOLIDAY_NOTES: [number, number][] = [
  // Jingle Bells chorus (E5=659, G5=784, C5=523, D5=587, F5=698)
  [659, 0.35], [659, 0.35], [659, 0.7], [0, 0.1],
  [659, 0.35], [659, 0.35], [659, 0.7], [0, 0.1],
  [659, 0.35], [784, 0.35], [523, 0.5], [587, 0.25], [659, 0.9], [0, 0.2],
  [698, 0.35], [698, 0.35], [698, 0.5], [698, 0.25],
  [698, 0.35], [659, 0.35], [659, 0.45], [659, 0.25],
  [659, 0.35], [587, 0.35], [587, 0.35], [659, 0.35], [587, 0.65], [784, 0.7], [0, 0.3],
  // We Wish You a Merry Christmas (D5=587, G5=784, A5=880, F#5=740, E5=659)
  [587, 0.35], [784, 0.35], [784, 0.25], [880, 0.25], [784, 0.25], [740, 0.25],
  [659, 0.45], [659, 0.45], [659, 0.45],
  [880, 0.35], [880, 0.25], [988, 0.25], [880, 0.25], [784, 0.25],
  [740, 0.45], [587, 0.45], [0, 0.35],
];

export function startMusic() {
  if (musicTimer || muted) return;
  const c = ac();
  if (!c) return;
  const playStep = () => {
    if (muted) {
      stopMusic();
      return;
    }
    const [freq, dur] = HOLIDAY_NOTES[musicStep % HOLIDAY_NOTES.length];
    musicStep++;
    if (freq > 0) {
      tone(freq, dur * 1.15, "sine", 0.042, 0);
      tone(freq * 2, dur * 0.6, "triangle", 0.012, 0.01); // subtle glockenspiel shimmer
    }
  };
  playStep();
  musicTimer = setInterval(playStep, 430);
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function isMusicPlaying() {
  return Boolean(musicTimer);
}

export const sfx = {
  buzz: () => { tone(220, 0.35, "square", 0.12); tone(330, 0.3, "square", 0.08, 0.02); },
  correct: () => { [659, 784, 1047].forEach((f, i) => tone(f, 0.25, "triangle", 0.15, i * 0.09)); },
  wrong: () => { tone(160, 0.5, "sawtooth", 0.12); tone(120, 0.5, "sawtooth", 0.1, 0.05); },
  reveal: () => { tone(880, 0.18, "triangle", 0.12); tone(1320, 0.25, "triangle", 0.1, 0.08); },
  tick: () => tone(1200, 0.05, "square", 0.04),
  join: () => { tone(1047, 0.12, "sine", 0.1); tone(1568, 0.18, "sine", 0.08, 0.07); },
  fanfare: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.3, "triangle", 0.14, i * 0.13)); },
  unlock: () => { ac(); },
};
