/* اختبر معلوماتك 3 — محرك المؤثرات الصوتية التفاعلية (Web Audio API — يعمل 100% بدون إنترنت) */
(() => {
'use strict';

let ctx = null;
let muted = false;
try { muted = localStorage.getItem('tyk3-muted') === '1'; } catch {}

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch { return null; }
  }
  if (ctx.state === 'suspended') {
    try { ctx.resume(); } catch {}
  }
  return ctx;
}

function tone(freq, dur, type = 'sine', vol = 0.14, delay = 0, slideTo = null) {
  const c = ensure();
  if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.015, dur * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

window.__Q3Audio = {
  get muted() { return muted; },
  toggle() {
    muted = !muted;
    try { localStorage.setItem('tyk3-muted', muted ? '1' : '0'); } catch {}
    if (!muted) this.tap();
    return muted;
  },
  tap() {
    tone(520, 0.06, 'triangle', 0.12, 0, 680);
  },
  hop() {
    tone(260, 0.16, 'sine', 0.13, 0, 580);
  },
  land() {
    tone(170, 0.07, 'triangle', 0.11, 0, 110);
  },
  coin() {
    tone(988, 0.08, 'sine', 0.11, 0);
    tone(1319, 0.16, 'sine', 0.12, 0.065);
  },
  tick() {
    tone(880, 0.04, 'triangle', 0.07, 0, 720);
  },
  correct(streak = 1) {
    const boost = Math.min(streak - 1, 5) * 35;
    tone(523 + boost, 0.11, 'triangle', 0.14, 0);
    tone(659 + boost, 0.11, 'triangle', 0.14, 0.08);
    tone(784 + boost, 0.22, 'sine', 0.15, 0.16);
  },
  wrong() {
    tone(240, 0.14, 'sawtooth', 0.08, 0, 185);
    tone(180, 0.22, 'triangle', 0.11, 0.11, 145);
  },
  keyFly() {
    [587, 740, 880, 1175].forEach((f, i) => tone(f, 0.14, 'sine', 0.1, i * 0.055));
  },
  unlock() {
    tone(320, 0.07, 'square', 0.07, 0, 480);
    tone(523, 0.14, 'triangle', 0.13, 0.08);
    tone(659, 0.14, 'triangle', 0.13, 0.16);
    tone(1046, 0.34, 'sine', 0.15, 0.24);
  },
  chest() {
    [523, 659, 784, 1046, 1319].forEach((f, i) => tone(f, 0.18, 'triangle', 0.12, i * 0.065));
  },
  win() {
    const notes = [[523,0],[659,0.1],[784,0.2],[1046,0.32],[784,0.48],[1046,0.58]];
    notes.forEach(([f, d]) => tone(f, 0.26, 'triangle', 0.14, d));
  },
  lifeline() {
    tone(660, 0.1, 'sine', 0.11, 0, 990);
    tone(990, 0.14, 'sine', 0.1, 0.08, 1200);
  }
};
})();
