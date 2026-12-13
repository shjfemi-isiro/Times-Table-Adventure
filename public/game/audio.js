// Bolu's voice (the device's own speech) and small sounds made on the fly, so nothing is downloaded.
let ctx = null;
function audio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
function tones(notes, { type = 'sine', gap = 0.11, len = 0.28, vol = 0.16 } = {}) {
  const c = audio(); if (!c) return;
  const now = c.currentTime;
  notes.forEach((f, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    const t0 = now + i * gap;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + len + 0.02);
  });
}
export function chime(kind) {
  if (kind === 'right') tones([523.25, 659.25, 783.99]);
  else if (kind === 'nearly') tones([392, 349.23], { type: 'triangle', vol: 0.12 });
  else if (kind === 'post') tones([880], { len: 0.12, vol: 0.08 });
  else if (kind === 'tap') tones([660], { len: 0.06, vol: 0.05 });
  else if (kind === 'win') tones([523.25, 659.25, 783.99, 1046.5], { gap: 0.13 });
  else if (kind === 'unlock') tones([659.25, 987.77], { gap: 0.09 });
}
export function horn(id) {
  if (id === 'toot') tones([587.33, 587.33], { type: 'square', gap: 0.18, len: 0.14, vol: 0.07 });
  else if (id === 'honk') tones([233, 277], { type: 'sawtooth', gap: 0, len: 0.45, vol: 0.06 });
  else tones([740, 740], { type: 'square', gap: 0.14, len: 0.1, vol: 0.06 });
}

let voice = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    voice = vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  } catch {}
}
if ('speechSynthesis' in window) { pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch {} }
export function speak(text, { queue = false } = {}) {
  try {
    if (!('speechSynthesis' in window) || !text) return;
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || 'en-GB'; u.rate = 0.95; u.pitch = 1.1; u.volume = 0.9;
    speechSynthesis.speak(u);
  } catch {}
}
export function hush() { try { speechSynthesis.cancel(); } catch {} }
// Mobile browsers only allow sound after a tap; the first tap anywhere unlocks it.
window.addEventListener('pointerdown', () => audio(), { once: true });
