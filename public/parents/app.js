// Grown-ups' area, laid out as in the "Bridge Crossing redesign" canvas: four tabs
// (Progress, Players, Settings, Privacy). Only what the platform really does is shown.
const $ = (sel, el = document) => el.querySelector(sel);
const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
};
const NS = 'http://www.w3.org/2000/svg';
function icon(d, { size = 24, stroke = 'currentColor', width = 2.2 } = {}) {
  const s = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) s.setAttribute(k, v);
  for (const part of [].concat(d)) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', part); s.append(p); }
  return s;
}
const ICONS = {
  progress: 'M5 20 V12 M12 20 V5 M19 20 V9',
  players: ['M9 12.5 a3.5 3.5 0 1 0 0 -7 a3.5 3.5 0 0 0 0 7', 'M3 20 Q9 13 15 20', 'M17 10.5 a2.5 2.5 0 1 0 0 -5', 'M15 13 Q19 12 21 17'],
  settings: ['M4 7 H20 M4 17 H20', 'M9 9.5 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5', 'M15 19.5 a2.5 2.5 0 1 0 0 -5 a2.5 2.5 0 0 0 0 5'],
  privacy: 'M12 3 L19 6 V12 Q19 18 12 21 Q5 18 5 12 V6 Z',
  chevron: 'M9 6 L15 12 L9 18',
  close: 'M6 6 L18 18 M18 6 L6 18',
  download: 'M12 4 V15 M7 10 L12 15 L17 10 M5 20 H19',
  phone: ['M8 3 H16 a1.5 1.5 0 0 1 1.5 1.5 V19.5 A1.5 1.5 0 0 1 16 21 H8 a1.5 1.5 0 0 1 -1.5 -1.5 V4.5 A1.5 1.5 0 0 1 8 3 Z', 'M11 18 H13'],
  cloud: 'M7 18 a4 4 0 0 1 -0.5 -8 A6 6 0 0 1 18 9 a4.5 4.5 0 0 1 -0.5 9 Z',
  dice: ['M5 3 H19 a2 2 0 0 1 2 2 V19 a2 2 0 0 1 -2 2 H5 a2 2 0 0 1 -2 -2 V5 a2 2 0 0 1 2 -2 Z', 'M8 8 h.01 M16 8 h.01 M12 12 h.01 M8 16 h.01 M16 16 h.01'],
  trash: 'M4 7 H20 M9 7 V4 H15 V7 M6 7 L7 20 H17 L18 7 M10 11 V16 M14 11 V16',
};

const BANDS = { little: ['3 to 5', 'Counting, more and less, groups'], builders: ['6 to 7', 'Equal groups, then the 2, 5 and 10 tables'], masters: ['8 to 10', 'Every table up to 12 × 12'] };
const BRIDGES = { tower: 'Tower Bridge', 'golden-gate': 'Golden Gate', london: 'London Bridge', 'third-mainland': 'Third Mainland Bridge', '6th-october': '6th October Bridge' };
const COUNTRIES = [
  ['GB', 'United Kingdom', "UK GDPR and the Children's Code"],
  ['NG', 'Nigeria', 'Nigeria Data Protection Act 2023'],
  ['EG', 'Egypt', 'Personal Data Protection Law'],
  ['US', 'United States', 'COPPA'],
  ['IE', 'Ireland', 'GDPR'], ['FR', 'France', 'GDPR'], ['DE', 'Germany', 'GDPR'],
];
const RULES = { uk: "UK GDPR and the Children's Code", ng: 'Nigeria Data Protection Act 2023', eg: 'Personal Data Protection Law', us: 'COPPA', eu: 'GDPR', other: 'Our strictest settings' };
const SHOWS = [['avatar', 'Avatar only'], ['game_name', 'Game name'], ['first_name', 'First name']];
const FACE_BG = ['#FFE58A', '#BFF0D6', '#FFD0D2', '#CDE9FF', '#E3D6FF', '#C8F3EE', '#FFE0C2', '#D9F2B4'];
const PURPOSES = {
  cloud_sync: {
    title: 'Backup', name: 'backup',
    on: "We store each player's game name, avatar, age band and rounds (every answer and how long it took), plus the email you sign in with. Saved in London; rounds wait in Frankfurt until saved; processed by Netlify in the US. Round details are deleted after 12 months. You can download or delete everything at any time.",
    off: "New rounds won't be backed up, and rounds still waiting to be saved are dropped. Progress already saved stays until you delete it.",
  },
  family_board: {
    title: 'Family board', name: 'the family board',
    on: "Your players see each other's weekly learning points on a board only your family can see. It can show first names. Never public.",
    off: 'The family board stops showing.',
  },
  public_leagues: {
    title: 'Weekly leagues', name: 'weekly leagues',
    on: 'Players aged 6 and up join a weekly league of about 20 children, plus country and world top-50 boards. Others only ever see the game name and avatar. Points come from facts learned, not speed. League tables are kept for 12 weeks. You will be asked to sign in again to confirm.',
    off: 'Your players leave the leagues and are taken off published tables.',
  },
  product_emails: {
    title: 'News emails', name: 'news emails',
    on: 'A few emails a year about new bridges and features, sent to the email you sign in with. Never sent to children.',
    off: "We won't send you news emails.",
  },
};

const titleCase = s => String(s || '').replace(/(^|[-\s])(\p{L})/gu, (m, sep, c) => sep.replace('-', ' ') + c.toUpperCase());
const countryName = code => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code); } catch { return code; } };
// Grown-ups see a first name when there is one; the game name otherwise.
const nameOf = k => k.firstName || k.familyLabel || k.gameName;
const faceBg = id => FACE_BG[[...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0) % FACE_BG.length];
const face = (avatarId, lg = false) => h('span', { class: `face${lg ? ' lg' : ''}`, style: `background:${faceBg(avatarId)}`, 'aria-hidden': 'true' }, titleCase(avatarId).charAt(0));

let me = null;
let currentChild = null;
const TABS = [['progress', 'Progress'], ['players', 'Players'], ['settings', 'Settings'], ['privacy', 'Privacy']];
const tabNow = () => { const t = location.hash.slice(1); return TABS.some(([k]) => k === t) ? t : 'progress'; };

// ---------------------------------------------------------------- talking to the API
class Reverify extends Error {}
async function api(path, opts = {}) {
  const token = await window.Clerk?.session?.getToken();
  const res = await fetch(path, {
    ...opts,
    credentials: 'omit',
    headers: { ...(opts.body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 403 && (data.clerk_error?.reason === 'reverification-error' || data.error === 'reverification_required')) throw new Reverify('Please sign in again to confirm this change.');
  if (!res.ok) throw new Error(data.message || 'Something went wrong. Please try again.');
  return data;
}

function flash(text, err = false) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const m = h('div', { class: `msg toast${err ? ' err' : ''}`, role: err ? 'alert' : 'status' }, text);
  document.body.append(m);
  setTimeout(() => m.remove(), 6000);
}
function failed(e) {
  if (e instanceof Reverify) return reverifySheet();
  flash(e.message, true);
}
const safely = fn => async ev => { try { await fn(ev); } catch (e) { failed(e); } };

// ---------------------------------------------------------------- sheets (native dialogs)
function sheet(title, body, actions, { alert = false } = {}) {
  const d = h('dialog', { class: 'dialog', 'aria-labelledby': 'sheet-title', role: alert ? 'alertdialog' : 'dialog' });
  const close = () => { d.close(); d.remove(); };
  d.append(h('div', { class: 'sheet' },
    h('div', { class: 'grab', 'aria-hidden': 'true' }),
    h('div', { class: 'sheet-head' }, h('h2', { id: 'sheet-title' }, title),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close', onclick: close }, icon(ICONS.close, { size: 18, width: 2.6 }))),
    ...[].concat(body),
    h('div', { class: 'sheet-actions' }, ...actions(close))));
  d.addEventListener('close', () => d.remove());
  document.body.append(d);
  d.showModal();
  return { dialog: d, close };
}
function reverifySheet() {
  sheet('Confirm it’s you', h('p', { class: 'help', style: 'font-size:16px' }, 'For safety, changes like this need a fresh sign-in. Sign in again, then make the change.'), close => [
    h('button', { class: 'btn block', type: 'button', onclick: async () => { await window.Clerk.signOut(); location.reload(); } }, 'Sign in again'),
    h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Not now'),
  ]);
}

// ---------------------------------------------------------------- shell
async function render() {
  const main = $('#main');
  main.replaceChildren(h('p', { class: 'help' }, 'Loading...'));
  try { me = await api('/api/me'); } catch (e) { main.replaceChildren(h('div', { class: 'msg err' }, e.message)); return; }
  if (!me.family) { $('#tabs').hidden = true; return renderSetup(); }
  syncThisDevice();
  if (!currentChild || !me.children.some(k => k.id === currentChild)) currentChild = me.children[0]?.id || null;
  renderTabs();
  showTab();
}

function renderTabs() {
  const nav = $('#tabs');
  const now = tabNow();
  nav.hidden = false;
  nav.replaceChildren(h('div', { class: 'inner' }, ...TABS.map(([key, label]) =>
    h('button', { type: 'button', class: 'tab', 'aria-current': key === now ? 'page' : false, onclick: () => { location.hash = key; } },
      icon(ICONS[key]), label))));
}

function showTab() {
  const tab = tabNow();
  $('#page-title').textContent = TABS.find(([k]) => k === tab)[1];
  const main = $('#main');
  main.replaceChildren();
  ({ progress: progressTab, players: playersTab, settings: settingsTab, privacy: privacyTab })[tab](main);
  main.append(h('p', { class: 'foot' }, h('a', { href: '/privacy/' }, 'Privacy notice'), ' ', envTag()));
  window.scrollTo(0, 0);
}
const envTag = () => document.body.dataset.env === 'production' ? '' : `· Environment: ${document.body.dataset.env}`;
window.addEventListener('hashchange', () => { if (me?.family) { renderTabs(); showTab(); } });

// When this browser is paired, the game here needs the family's players so a child can
// pick themselves. If the pairing was removed, forget the token so the game stops trying.
function syncThisDevice() {
  try {
    const id = localStorage.getItem('tta.deviceId');
    if (!localStorage.getItem('tta.deviceToken')) return;
    if (id && !me.devices.some(d => d.id === id)) {
      ['tta.deviceToken', 'tta.deviceId', 'tta.children'].forEach(k => localStorage.removeItem(k));
      return;
    }
    localStorage.setItem('tta.children', JSON.stringify(me.children.map(k => ({ id: k.id, label: k.familyLabel || k.gameName, ageBand: k.ageBand, avatarId: k.avatarId }))));
  } catch {}
}
const pairedHere = () => { try { const id = localStorage.getItem('tta.deviceId'); return !!(id && localStorage.getItem('tta.deviceToken') && me.devices.some(d => d.id === id)); } catch { return false; } };

// ---------------------------------------------------------------- first visit: country
function renderSetup() {
  $('#page-title').textContent = 'Where do you live?';
  const suggested = /^[A-Z]{2}$/.test(me.suggestedCountry || '') ? me.suggestedCountry : 'GB';
  const list = COUNTRIES.some(([v]) => v === suggested) ? COUNTRIES : [[suggested, countryName(suggested), 'Rules for your country'], ...COUNTRIES];
  const form = h('form', { class: 'choices', onsubmit: async ev => {
    ev.preventDefault();
    const v = new FormData(ev.target).get('country');
    try { await api('/api/family', { method: 'POST', body: { country: v === 'OTHER' ? 'ZZ' : v } }); location.hash = 'players'; render(); } catch (e) { failed(e); }
  } },
    h('fieldset', { class: 'choices' }, h('legend', { class: 'sr' }, 'Country'),
      ...[...list, ['OTHER', 'Somewhere else', 'We use our strictest settings']].map(([v, name, law]) =>
        h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'country', value: v, checked: v === suggested }), h('span', {}, h('b', {}, name), h('small', {}, law))))),
    h('button', { class: 'btn block', type: 'submit', style: 'margin-top:12px' }, 'Continue'));
  $('#main').replaceChildren(h('p', { class: 'lead' }, 'This decides which children’s privacy rules we follow for your family.'), form,
    h('p', { class: 'foot' }, h('a', { href: '/privacy/' }, 'Privacy notice'), ' ', envTag()));
}

// ---------------------------------------------------------------- Progress
function childPicker(onPick) {
  if (me.children.length < 2) return null;
  return h('fieldset', { class: 'seg' }, h('legend', { class: 'sr' }, 'Player'),
    ...me.children.map(k => h('label', {}, h('input', { type: 'radio', name: 'kid', value: k.id, checked: k.id === currentChild, onchange: () => { currentChild = k.id; onPick(); } }), nameOf(k))));
}

function progressTab(main) {
  if (!me.children.length) {
    main.append(h('div', { class: 'card' }, h('h2', {}, 'No players yet'), h('p', {}, 'Add a player to see their progress here.'),
      h('button', { class: 'btn', type: 'button', style: 'margin-top:12px', onclick: () => { location.hash = 'players'; } }, 'Add a player')));
    return;
  }
  const body = h('div', { style: 'display:flex;flex-direction:column;gap:14px' });
  const picker = childPicker(() => load());
  if (picker) main.append(picker);
  main.append(body, familyBoard());
  const load = () => {
    body.replaceChildren(h('p', { class: 'help' }, 'Loading...'));
    api(`/api/history?child=${currentChild}&limit=50`).then(r => body.replaceChildren(...progressCards(r))).catch(e => body.replaceChildren(h('div', { class: 'msg err' }, e.message)));
  };
  load();
}

function progressCards(r) {
  const kid = me.children.find(k => k.id === currentChild);
  const out = [];
  // This week
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const week = r.sessions.filter(s => new Date(s.started_at) >= monday);
  const days = new Set(week.map(s => (new Date(s.started_at).getDay() + 6) % 7));
  const minutes = Math.round(week.reduce((n, s) => n + Math.max(0, new Date(s.ended_at) - new Date(s.started_at)), 0) / 60000);
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  out.push(h('div', { class: 'card week' },
    h('div', { class: 'main' }, h('h2', { style: 'margin:0' }, 'This week'),
      h('p', {}, days.size ? `Played on ${days.size} ${days.size === 1 ? 'day' : 'days'}, ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}` : 'No rounds saved yet this week')),
    h('div', { class: 'days', role: 'img', 'aria-label': days.size ? `Played on ${[...days].sort().map(d => dayNames[d]).join(', ')}` : 'Not played yet this week' },
      ...'MTWTFSS'.split('').map((l, i) => h('div', { class: `day${days.has(i) ? ' on' : ''}` }, h('i'), l)))));

  // Fact map: each cell is one fact as the game asks it (row × column).
  const facts = new Map((r.facts || []).map(f => [`${f.a}x${f.b}`, f]));
  const levelOf = f => !f || !f.seen ? 0 : f.mastered_at ? 3 : f.box >= 2 ? 2 : 1;
  const counts = [0, 0, 0, 0];
  const cells = [h('div', { class: 'ax' }, '')];
  for (let c = 1; c <= 12; c++) cells.push(h('div', { class: 'ax' }, c));
  for (let a = 1; a <= 12; a++) {
    cells.push(h('div', { class: 'ax' }, a));
    for (let b = 1; b <= 12; b++) {
      const lv = levelOf(facts.get(`${a}x${b}`));
      counts[lv]++;
      cells.push(h('div', { class: `cell l${lv}`, title: `${a} × ${b}: ${['not yet', 'learning', 'getting faster', 'knows it'][lv]}` }, lv === 3 ? '✓' : lv === 2 ? '•' : ''));
    }
  }
  const summary = `${counts[3]} known, ${counts[2]} getting faster, ${counts[1]} learning, ${counts[0]} not yet`;
  out.push(h('div', { class: 'card' },
    h('div', { class: 'map-head' }, h('h2', { style: 'margin:0' }, 'Fact map'), h('span', {}, `${counts[3]} of 144 known`)),
    h('div', { class: 'factmap', role: 'img', 'aria-label': `Fact map, 12 by 12. ${summary}.` }, ...cells),
    h('div', { class: 'legend', 'aria-hidden': 'true' },
      h('span', {}, h('i', { class: 'cell l0' }), 'Not yet'),
      h('span', {}, h('i', { class: 'cell l1' }), 'Learning'),
      h('span', {}, h('i', { class: 'cell l2' }, '•'), 'Getting faster'),
      h('span', {}, h('i', { class: 'cell l3' }, '✓'), 'Knows it'))));

  // Try at home: the fact closest to being known.
  const easy = f => [1, 2, 10].includes(f.a) || [1, 2, 10].includes(f.b);
  const close = (r.facts || []).filter(f => !f.mastered_at && f.seen && f.box >= 1)
    .sort((x, y) => easy(x) - easy(y) || y.box - x.box || y.correct - x.correct)[0];
  if (close) out.push(h('div', { class: 'card tip' }, h('h2', { style: 'margin:0 0 2px' }, 'Try at home'),
    h('p', {}, `${nameOf(kid)} is close on ${close.a} × ${close.b}. Spot groups of ${close.b} around the house, like ${close.b} grapes in each bowl.`)));

  // Recent rounds
  const rounds = r.sessions.slice(0, 8);
  const when = d => new Date(d).toLocaleString([], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  out.push(h('div', { class: 'section-label' }, 'Recent rounds'));
  out.push(rounds.length
    ? h('div', { class: 'list rounds' }, ...rounds.map(s => h('div', { class: 'row' },
        h('div', { class: 'main' }, h('b', {}, when(s.started_at)), h('small', {}, `${BRIDGES[s.bridge] || s.bridge} · ${s.first_try_correct} of ${s.answered} right first time`)),
        h('span', { class: 'value' }, s.flagged ? 'Not counted' : `${s.learning_points} points`))))
    : h('div', { class: 'card' }, h('p', {}, 'No rounds saved yet. Rounds from a paired device with backup on appear here.')));
  if (r.sessions.some(s => s.flagged)) out.push(h('p', { class: 'help', style: 'margin:0 4px' }, 'Not counted: answers came faster than a person can type, so the round earned no points.'));
  if (r.pending.length) out.push(h('div', { class: 'msg' }, `${r.pending.length} ${r.pending.length === 1 ? 'round is' : 'rounds are'} on the way. Rounds are saved twice a day.`));
  return out;
}

function familyBoard() {
  const box = h('div', { style: 'display:flex;flex-direction:column;gap:14px' });
  if (!me.consents?.family?.family_board) return box;
  api('/api/leaderboards/family').then(r => box.replaceChildren(
    h('div', { class: 'section-label' }, 'Family board this week'),
    h('div', { class: 'list' }, ...r.entries.map(e => h('div', { class: 'row' },
      h('span', { class: 'value', style: 'min-width:28px' }, `#${e.rank}`), face(e.avatarId),
      h('div', { class: 'main' }, h('b', {}, e.familyLabel || e.gameName)),
      h('span', { class: 'value' }, `${e.points} points`)))),
    h('p', { class: 'help', style: 'margin:0 4px' }, 'Points come from facts getting faster or becoming known.'))).catch(e => box.replaceChildren(h('div', { class: 'msg err' }, e.message)));
  return box;
}

// ---------------------------------------------------------------- Players
function playersTab(main) {
  if (me.children.length) {
    main.append(h('div', { class: 'section-label' }, 'Your players'));
    main.append(h('div', { class: 'list' }, ...me.children.map(k => {
      const shows = h('select', { 'aria-label': `What the family board shows for ${nameOf(k)}`, onchange: safely(async ev => {
        await api(`/api/children/${k.id}`, { method: 'PATCH', body: { displayMode: ev.target.value } }); flash('Saved.'); render();
      }) }, ...SHOWS.map(([v, t]) => h('option', { value: v, selected: k.displayMode === v, disabled: v === 'first_name' && !k.firstName }, t)));
      return h('div', { class: 'row', style: 'flex-wrap:wrap' }, face(k.avatarId, true),
        h('div', { class: 'main' }, h('b', {}, nameOf(k)), h('small', {}, `Ages ${BANDS[k.ageBand][0]} · game name ${k.gameName}`)),
        h('button', { class: 'btn small outline', type: 'button', onclick: () => removePlayer(k) }, 'Remove'),
        h('div', { class: 'field', style: 'width:100%;flex-direction:row;align-items:center;gap:10px' },
          h('span', { class: 'help', style: 'white-space:nowrap' }, 'Family board shows'), shows));
    })));
  }
  if (me.children.length < (me.limits?.players || 6)) main.append(addPlayerCard());
  else main.append(h('p', { class: 'help' }, `A family can have up to ${me.limits?.players || 6} players.`));
}

function removePlayer(k) {
  sheet(`Remove ${nameOf(k)}?`, [
    h('div', { class: 'danger-icon', 'aria-hidden': 'true' }, icon(ICONS.trash, { size: 28, stroke: '#B42318' })),
    h('p', { style: 'margin:0;font-size:16px;color:#3C4F6B' }, h('b', { style: 'color:#16243D' }, 'This deletes '), `${nameOf(k)}'s game name, avatar, stars, fact map and every saved round, and takes them off any league tables. Other players are not affected. You can't undo this.`),
  ], close => [
    h('button', { class: 'btn block danger', type: 'button', onclick: safely(async () => { await api(`/api/children/${k.id}`, { method: 'DELETE' }); close(); flash(`${nameOf(k)} removed.`); render(); }) }, `Remove ${nameOf(k)}`),
    h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Keep'),
  ], { alert: true });
}

function addPlayerCard() {
  let code = null;
  const chip = h('div', { class: 'name-chip', 'aria-live': 'polite' }, '...');
  const avatars = h('div', { class: 'avatars', role: 'radiogroup', 'aria-label': 'Character' });
  const roll = async () => {
    const r = await api('/api/game-names?n=1');
    code = r.suggestions[0].code; chip.textContent = r.suggestions[0].name;
    if (!avatars.children.length) avatars.replaceChildren(...r.avatars.map((a, i) =>
      h('label', { class: 'avatar-opt' }, h('input', { type: 'radio', name: 'avatar', value: a, checked: i === 0 }), face(a), titleCase(a))));
  };
  roll().catch(failed);
  const first = h('input', { type: 'text', id: 'first', maxlength: 20, autocomplete: 'off' });
  const form = h('form', { class: 'card', style: 'display:flex;flex-direction:column;gap:16px;padding:16px', onsubmit: async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    const firstName = String(f.get('first') || '').trim();
    try {
      await api('/api/children', { method: 'POST', body: { avatarId: f.get('avatar'), gameNameCode: code, ageBand: f.get('band'), displayMode: f.get('shows'), ...(firstName ? { firstName } : {}) } });
      flash('Player added.'); render();
    } catch (e) { failed(e); }
  } },
    h('h2', { style: 'margin:0;font-family:"Baloo 2",Nunito,sans-serif;font-size:24px' }, 'Add a player'),
    h('div', { class: 'field' }, h('label', { for: 'first' }, 'First name ', h('span', { class: 'help' }, '(optional)')), first,
      h('div', { class: 'help' }, 'Only shown to your family. No surname or birthday needed.')),
    h('div', { class: 'field' }, h('div', { class: 'label' }, 'Pick a character'), avatars),
    h('div', { class: 'field' }, h('div', { class: 'label', id: 'gn' }, 'Game name'),
      h('div', { style: 'display:flex;gap:10px;align-items:center' }, chip,
        h('button', { class: 'icon-btn', type: 'button', style: 'background:#FFC81E', 'aria-label': 'Make a new game name', onclick: safely(roll) }, icon(ICONS.dice, { stroke: '#16243D' }))),
      h('div', { class: 'help' }, 'Made from friendly words and a number. Shown only if you turn on leagues.')),
    h('fieldset', { class: 'choices' }, h('legend', { class: 'label', style: 'margin-bottom:8px' }, 'Age'),
      ...Object.entries(BANDS).map(([v, [ages, what]]) => h('label', { class: 'choice' }, h('input', { type: 'radio', name: 'band', value: v, checked: v === 'masters' }), h('span', {}, h('b', {}, ages), h('small', {}, what))))),
    h('fieldset', { class: 'seg' }, h('legend', { class: 'label', style: 'margin-bottom:8px' }, 'Family board shows'),
      ...SHOWS.map(([v, t]) => h('label', {}, h('input', { type: 'radio', name: 'shows', value: v, checked: v === 'avatar' }), t))),
    h('button', { class: 'btn block', type: 'submit' }, 'Add player'));
  return form;
}

// ---------------------------------------------------------------- Settings
function settingsTab(main) {
  const here = pairedHere();
  main.append(h('div', { class: 'section-label' }, 'Play devices'));
  main.append(h('div', { class: 'list' },
    ...me.devices.map(d => h('div', { class: 'row' },
      h('div', { class: 'main' }, h('b', {}, d.label), h('small', {}, d.last_sync_at ? `Last backup ${new Date(d.last_sync_at).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : 'Not backed up yet')),
      h('button', { class: 'btn small outline', type: 'button', onclick: safely(async () => { await api(`/api/devices/${d.id}`, { method: 'DELETE' }); flash(`${d.label} removed. It can no longer send rounds.`); render(); }) }, 'Remove'))),
    me.devices.length < (me.limits?.devices || 5) && !here
      ? h('button', { class: 'row', type: 'button', onclick: pairSheet }, h('div', { class: 'main' }, h('b', { style: 'color:#2457C5' }, 'Pair this device'), h('small', {}, 'So the game here can back up rounds')), icon(ICONS.chevron, { size: 20, stroke: '#5B6B84' }))
      : null));
  main.append(h('p', { class: 'help', style: 'margin:0 4px' }, here
    ? 'This device is paired. In the game, pick a player under "Your family". Backup must be on for rounds to be saved.'
    : 'Open this page on the tablet or phone your child plays on, then pair it. The game there will list your players.'));

  main.append(h('div', { class: 'section-label' }, 'Your family'));
  main.append(h('div', { class: 'list' },
    h('div', { class: 'row' }, h('div', { class: 'main' }, h('b', {}, 'Country'), h('small', {}, RULES[me.family.rules] || '')), h('span', { class: 'value' }, me.family.country === 'ZZ' ? 'Somewhere else' : countryName(me.family.country))),
    h('div', { class: 'row' }, h('div', { class: 'main' }, h('b', {}, 'Signed in as'), h('small', {}, window.Clerk?.user?.primaryEmailAddress?.emailAddress || '')),
      h('button', { class: 'btn small outline', type: 'button', onclick: safely(async () => { await window.Clerk.signOut(); location.href = '/parents/'; }) }, 'Sign out'))));
}

function pairSheet() {
  const input = h('input', { type: 'text', id: 'device-name', value: 'Family tablet', maxlength: 40, autocomplete: 'off' });
  sheet('Pair this device', [
    h('p', { style: 'margin:0;color:#3C4F6B' }, 'The game on this device can then back up rounds without you staying signed in. You can remove it any time.'),
    h('div', { class: 'field' }, h('label', { for: 'device-name' }, 'Name this device'), input),
  ], close => [
    h('button', { class: 'btn block', type: 'button', onclick: safely(async () => {
      const label = input.value.trim(); if (!label) return input.focus();
      const r = await api('/api/devices', { method: 'POST', body: { label } });
      try { localStorage.setItem('tta.deviceToken', r.token); localStorage.setItem('tta.deviceId', r.device.id); } catch {}
      close(); flash(me.consents?.family?.cloud_sync ? 'Paired. Rounds played here will be backed up.' : 'Paired. Turn on Backup in Privacy so rounds are saved.'); render();
    }) }, 'Pair'),
    h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Not now'),
  ]);
}

// ---------------------------------------------------------------- Privacy
function privacyTab(main) {
  const fam = me.consents?.family || {};
  main.append(h('div', { class: 'section-label' }, 'Where your data is'));
  main.append(h('div', { class: 'list' },
    h('div', { class: 'row' }, h('span', { class: 'icon-tile' }, icon(ICONS.phone, { stroke: '#2457C5' })),
      h('div', { class: 'main' }, h('b', {}, 'On the child’s device'), h('small', {}, 'Names typed in the game, stars and every answer'))),
    h('div', { class: 'row' }, h('span', { class: 'icon-tile' }, icon(ICONS.cloud, { stroke: '#2457C5' })),
      h('div', { class: 'main' }, h('b', {}, 'On our servers'), h('small', {}, fam.cloud_sync
        ? 'Your players and their rounds. Saved in London, held in Frankfurt until saved, processed by Netlify in the US.'
        : 'Your players’ game names, avatars and ages. Backup is off, so no rounds.')))));

  main.append(h('div', { class: 'section-label' }, 'What you’ve agreed to'));
  main.append(h('div', { class: 'list' },
    ...Object.entries(PURPOSES).map(([p, info]) => h('button', { class: 'row', type: 'button', onclick: () => consentSheet(p) },
      h('div', { class: 'main' }, h('b', {}, info.title)),
      h('span', { class: `value${fam[p] ? ' on' : ''}` }, fam[p] ? 'On' : 'Off'), icon(ICONS.chevron, { size: 20, stroke: '#5B6B84' }))),
    h('button', { class: 'row', type: 'button', onclick: historySheet }, h('div', { class: 'main' }, h('b', { style: 'color:#2457C5' }, 'See the full history')))));
  main.append(h('p', { class: 'help', style: 'margin:0 4px' }, 'Everything starts off. Each change saves a dated receipt.'));

  main.append(h('div', { class: 'section-label' }, 'Your rights'));
  main.append(h('div', { class: 'list' },
    h('button', { class: 'row', type: 'button', onclick: safely(async () => {
      const data = await api('/api/export');
      const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), download: 'times-table-adventure-data.json' });
      document.body.append(a); a.click(); a.remove(); flash('Your data is downloading.');
    }) }, h('div', { class: 'main' }, h('b', {}, 'Download everything'), h('small', {}, 'Every player, round, choice and receipt')), icon(ICONS.download, { size: 20, stroke: '#2457C5' })),
    h('button', { class: 'row danger', type: 'button', onclick: deleteSheet }, h('div', { class: 'main' }, h('b', {}, 'Delete everything'), h('small', {}, 'Your account, every player and all progress')))));
}

function consentSheet(purpose) {
  const info = PURPOSES[purpose];
  const fam = me.consents?.family || {};
  const on = !!fam[purpose];
  const send = granted => safely(async () => {
    await api('/api/consents', { method: 'POST', body: { purpose, granted } });
    flash(`${info.title} ${granted ? 'on' : 'off'}. Receipt saved.`); render();
  });
  if (on) {
    return sheet(`Turn off ${info.name}?`, h('p', { style: 'margin:0;font-size:16px;color:#3C4F6B' }, info.off), close => [
      h('button', { class: 'btn block', type: 'button', onclick: async ev => { close(); await send(false)(ev); } }, 'Turn off'),
      h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Keep it on'),
    ]);
  }
  if (purpose === 'public_leagues' && !fam.cloud_sync) {
    return sheet('Turn on backup first', h('p', { style: 'margin:0;font-size:16px;color:#3C4F6B' }, 'Leagues use backed-up rounds, so backup needs to be on first. Leagues are only for players aged 6 and up.'), close => [
      h('button', { class: 'btn block', type: 'button', onclick: () => { close(); consentSheet('cloud_sync'); } }, 'Set up backup'),
      h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Not now'),
    ]);
  }
  const agreeBtn = h('button', { class: 'btn block', type: 'button', disabled: true }, `Turn on ${info.name}`);
  const tick = h('input', { type: 'checkbox', onchange: ev => { agreeBtn.disabled = !ev.target.checked; } });
  return sheet(`Turn on ${info.name}`, [
    h('div', { class: 'agree' }, h('b', {}, 'What you’re agreeing to'), h('div', {}, info.on), h('div', { class: 'help' }, `Privacy notice version ${me.policyVersion}`)),
    h('label', { class: 'check' }, tick, h('span', {}, 'I’m the parent or legal guardian of the players in this family, and I agree.')),
  ], close => {
    agreeBtn.addEventListener('click', async ev => { close(); await send(true)(ev); });
    return [agreeBtn, h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Not now')];
  });
}

async function historySheet() {
  const list = h('div', { class: 'list', style: 'max-height:50vh;overflow:auto;background:#F6F8FB' }, h('p', { class: 'help', style: 'padding:12px' }, 'Loading...'));
  sheet('Your choices, newest first', list, close => [h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Close')]);
  try {
    const r = await api('/api/consents');
    const titles = { core: 'Core play', ...Object.fromEntries(Object.entries(PURPOSES).map(([k, v]) => [k, v.title])) };
    list.replaceChildren(...(r.receipts.length ? r.receipts.map(c => h('div', { class: 'row' },
      h('div', { class: 'main' }, h('b', {}, `${titles[c.purpose] || c.purpose} ${c.granted ? 'turned on' : 'turned off'}`),
        h('small', {}, `${new Date(c.created_at).toLocaleString([], { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} · receipt ${c.id}${c.method === 'reverified_session' ? ' · confirmed by signing in again' : ''}`)))) : [h('p', { class: 'help', style: 'padding:12px' }, 'No choices yet.')]));
  } catch (e) { list.replaceChildren(h('div', { class: 'msg err' }, e.message)); }
}

function deleteSheet() {
  sheet('Delete everything?', [
    h('div', { class: 'danger-icon', 'aria-hidden': 'true' }, icon(ICONS.trash, { size: 28, stroke: '#B42318' })),
    h('div', { style: 'display:flex;flex-direction:column;gap:10px;font-size:16px;color:#3C4F6B' },
      h('div', {}, h('b', { style: 'color:#16243D' }, 'This deletes '), 'your grown-up account, every player, all saved rounds and choices, and takes your players off league tables straight away.'),
      h('div', {}, 'Progress kept only on a child’s device stays there until the game is removed.'),
      h('div', {}, 'You can’t undo this. You may be asked to sign in again to confirm.')),
  ], close => [
    h('button', { class: 'btn block danger', type: 'button', onclick: safely(async () => { await api('/api/account', { method: 'DELETE' }); close(); await window.Clerk.signOut(); location.href = '/'; }) }, 'Delete everything'),
    h('button', { class: 'btn block quiet', type: 'button', onclick: close }, 'Keep it'),
  ], { alert: true });
}

// ---------------------------------------------------------------- start
async function start() {
  $('#env-tag').textContent = envTag();
  const wait = () => new Promise(r => { const t = setInterval(() => { if (window.Clerk) { clearInterval(t); r(); } }, 50); });
  await wait();
  await window.Clerk.load({
    ui: { ClerkUI: window.__internal_ClerkUICtor },
    telemetry: false, // no SDK usage data sent to Clerk
    appearance: {
      variables: { colorPrimary: '#2457C5', colorText: '#16243D', colorTextSecondary: '#3C4F6B', fontFamily: 'Nunito, system-ui, sans-serif', borderRadius: '14px', fontSize: '16px' },
      // Clerk's card is 400px wide by default; let it fit the column on a phone.
      elements: { rootBox: { width: '100%' }, cardBox: { width: '100%', maxWidth: '100%', boxShadow: 'none' }, card: { width: 'auto', boxShadow: 'none' } },
      // Staging runs on Clerk's development instance; its orange 'Development mode' badge
      // fails colour contrast. The page footer already says which environment this is.
      layout: { unsafe_disableDevelopmentModeWarnings: true },
    },
  });
  if (!window.Clerk.user) {
    // Sign-up is open or waitlist-only depending on the Clerk instance's setting.
    const signUp = new URLSearchParams(location.search).has('signup');
    if (location.hash.startsWith('#waitlist')) window.Clerk.mountWaitlist($('#signin'), { afterJoinWaitlistUrl: '/parents/' });
    else if (signUp) window.Clerk.mountSignUp($('#signin'), { routing: 'hash', signInUrl: '/parents/', forceRedirectUrl: '/parents/', signInForceRedirectUrl: '/parents/' });
    else window.Clerk.mountSignIn($('#signin'), { routing: 'hash', signUpUrl: '/parents/?signup=1', forceRedirectUrl: '/parents/', signUpForceRedirectUrl: '/parents/', waitlistUrl: '/parents/#waitlist' });
    return;
  }
  // Clerk's sign-in steps use the address bar's #; clear them so the tabs start clean.
  if (location.hash.startsWith('#/')) history.replaceState(null, '', location.pathname + location.search);
  window.Clerk.mountUserButton($('#user'));
  render();
}
start().catch(failed);
