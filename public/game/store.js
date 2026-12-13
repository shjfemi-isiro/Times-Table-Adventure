// Players and progress live on this device. Rounds are sent to the grown-ups' area only when a
// grown-up has paired this device from the Grown-ups page (the same queue and token as before).
import { BANDS } from './engine.js';

export const CAST = ['bolu', 'amira', 'ada', 'tobi', 'mei', 'leo', 'priya', 'sam'];
export const BRIDGES = [
  { id: 'tower', scene: 'tower', name: 'Tower Bridge' },
  { id: 'golden-gate', scene: 'golden', name: 'Golden Gate Bridge' },
  { id: 'london', scene: 'london', name: 'London Bridge' },
  { id: 'third-mainland', scene: 'mainland', name: 'Third Mainland Bridge' },
  { id: '6th-october', scene: 'october', name: '6th October Bridge' },
];
export const PAINTS = [
  { name: 'Marigold', hex: '#FFB800', l: '#FFE36B', d: '#C77F00', cost: 0 },
  { name: 'Fire red', hex: '#FF4D2E', l: '#FF9A7A', d: '#B8260F', cost: 0 },
  { name: 'Sky blue', hex: '#2E9BFF', l: '#8FDBFF', d: '#1663D6', cost: 0 },
  { name: 'Leaf green', hex: '#52D52E', l: '#B6FF7E', d: '#2DA516', cost: 0 },
  { name: 'Bubblegum', hex: '#FF6FB5', l: '#FFC2E3', d: '#D13B85', cost: 0 },
  { name: 'Teal', hex: '#1FC2B4', l: '#9AF5EC', d: '#0B8A80', cost: 0 },
  { name: 'Galaxy', hex: '#6B55F0', l: '#B9A6FF', d: '#3B2A9C', cost: 12 },
  { name: 'Chrome', hex: '#AEB9CC', l: '#F2F6FC', d: '#6E7C98', cost: 25 },
];
export const HORNS = [{ id: 'beep', name: 'Beep' }, { id: 'toot', name: 'Toot' }, { id: 'honk', name: 'Honk' }];

const STORE = 'tta.game.v2', OLD_STORE = 'ttbg_v1_profiles';
const SYNC_QUEUE = 'tta.queue.v1', SYNC_TOKEN = 'tta.deviceToken', SYNC_CHILDREN = 'tta.children';

let ok = true;
try { localStorage.setItem('__tta__', '1'); localStorage.removeItem('__tta__'); } catch { ok = false; }
export const storageWorks = ok;
const read = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export function blankPlayer(fields) {
  return {
    name: 'Player', avatar: 'ada', carColor: '#FF4D2E', band: 'masters', childId: null,
    stars: 0, starsEarned: 0, bridges: {}, facts: {}, paints: PAINTS.filter(p => !p.cost).map(p => p.hex),
    horn: 'beep', lastFirstTry: null, rounds: 0, tutorialDone: false, bridge: null, created: Date.now(),
    ...fields,
  };
}

let data = read(STORE, null);
if (!data) {
  data = { players: {}, current: null };
  // Names typed into the earlier version of the game come across as players aged 8 to 10.
  const old = read(OLD_STORE, {});
  Object.keys(old).filter(k => !k.startsWith('family:')).slice(0, 12).forEach(k => {
    const name = String(old[k]?.name || k).slice(0, 20);
    data.players['local:' + name.toLowerCase()] = blankPlayer({ name, tutorialDone: true });
  });
  write(STORE, data);
}
export function save() { write(STORE, data); }

export function syncToken() { try { return localStorage.getItem(SYNC_TOKEN); } catch { return null; } }
// Family players come from a paired device. They are kept apart from names typed on this
// device, so a typed name can never send rounds to a family's account.
export function familyPlayers() { return syncToken() ? read(SYNC_CHILDREN, []) : []; }

export function players() {
  const fam = familyPlayers().filter(k => k && k.id && BANDS[k.ageBand]);
  const list = fam.map(k => {
    const key = 'family:' + k.id;
    const p = data.players[key] || (data.players[key] = blankPlayer({ tutorialDone: false }));
    Object.assign(p, { name: String(k.label || 'Player').slice(0, 24), childId: k.id, band: k.ageBand, avatar: k.avatarId || p.avatar, family: true });
    return { key, ...p };
  });
  // A family player removed from the account is no longer offered.
  Object.keys(data.players).filter(k => k.startsWith('family:') && !fam.some(f => 'family:' + f.id === k)).forEach(k => delete data.players[k]);
  Object.keys(data.players).filter(k => k.startsWith('local:')).forEach(k => list.push({ key: k, ...data.players[k] }));
  return list;
}
export function player(key) { return data.players[key] || null; }
export function current() { return data.current && data.players[data.current] ? data.current : null; }
export function setCurrent(key) { data.current = key; save(); }
export function addLocal(fields) {
  let key = 'local:' + fields.name.toLowerCase(), i = 2;
  while (data.players[key]) key = 'local:' + fields.name.toLowerCase() + '-' + i++;
  data.players[key] = blankPlayer(fields);
  save();
  return key;
}

export function newId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16));
}
export function syncRecord(round) {
  const q = read(SYNC_QUEUE, []);
  q.push(round);
  write(SYNC_QUEUE, q.slice(-200));
}
let busy = false;
export function syncFlush(done) {
  const token = syncToken();
  const q = read(SYNC_QUEUE, []);
  if (!token || !q.length || busy || !window.fetch) { if (done) done(token ? (q.length ? 'waiting' : 'sent') : 'not_paired'); return; }
  busy = true;
  const batch = q.slice(0, 20);
  fetch('/api/sync', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Device ' + token }, body: JSON.stringify({ sessions: batch }) })
    .then(res => {
      busy = false;
      if (res.status === 401) { try { localStorage.removeItem(SYNC_TOKEN); } catch {} if (done) done('not_paired'); return; }
      if (!res.ok && res.status !== 422) { if (done) done('waiting'); return; }
      // 202 accepted; 422 means a round can never be accepted, so it is dropped rather than block the rest.
      const sent = new Set(batch.map(r => r.id));
      const left = read(SYNC_QUEUE, []).filter(r => !sent.has(r.id));
      write(SYNC_QUEUE, left);
      if (left.length) syncFlush(done); else if (done) done('sent');
    })
    .catch(() => { busy = false; if (done) done('waiting'); });
}
window.addEventListener('online', () => syncFlush());
setTimeout(() => syncFlush(), 1500);
