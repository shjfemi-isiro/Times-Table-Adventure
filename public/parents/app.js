// Grown-ups' area: Clerk sign-in, family set-up, players, consent switches,
// device pairing, history, leaderboards, export, complaints and deletion.
const $ = (sel, el = document) => el.querySelector(sel);
const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
};

const BANDS = { little: 'Ages 3 to 5', builders: 'Ages 6 to 7', masters: 'Ages 8 to 10' };
const PURPOSES = [
  ['cloud_sync', 'Back up progress', 'Saves rounds so progress survives a lost device. Stored in London; held in Frankfurt until saved; processed by Netlify in the US.'],
  ['family_board', 'Family board', 'Shows your players to each other. Can use first names; never public.'],
  ['public_leagues', 'Weekly leagues', 'Ages 6+. Shows only the game name and avatar, ranked by facts learned. Needs backup on.'],
  ['product_emails', 'Product emails', 'Occasional news for grown-ups. Never sent to children.'],
];
const BRIDGES = { tower: 'Tower Bridge', 'golden-gate': 'Golden Gate', london: 'London Bridge', 'third-mainland': 'Third Mainland Bridge', '6th-october': '6th October Bridge' };
const COMPLAINT_TYPES = [['privacy', 'Privacy or my data'], ['child_safety', 'Child safety'], ['accessibility', 'Accessibility'], ['other', 'Something else']];
const COUNTRIES = [['GB', 'United Kingdom'], ['NG', 'Nigeria'], ['EG', 'Egypt'], ['US', 'United States'], ['IE', 'Ireland'], ['FR', 'France'], ['DE', 'Germany']];
const titleCase = s => String(s || '').replace(/(^|[-\s])(\p{L})/gu, (m, sep, c) => sep.replace('-', ' ') + c.toUpperCase());
const countryName = code => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code); } catch { return code; } };

// Runs a button's action and shows any error instead of failing silently.
const safely = fn => async ev => { try { await fn(ev); } catch (e) { flash(e.message, true); } };

async function api(path, opts = {}) {
  const token = await window.Clerk?.session?.getToken();
  const res = await fetch(path, {
    ...opts,
    headers: { ...(opts.body ? { 'content-type': 'application/json' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 403 && data.clerk_error?.reason === 'reverification-error') {
    if (confirm('For safety, please sign in again to confirm this change.')) {
      await window.Clerk.signOut();
      location.reload();
    }
    throw new Error('Please confirm it is you.');
  }
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function flash(text, err = false) {
  const m = h('div', { class: `msg${err ? ' err' : ''}`, role: err ? 'alert' : 'status' }, text);
  $('#main').prepend(m);
  setTimeout(() => m.remove(), 6000);
}

async function render() {
  const main = $('#main');
  main.replaceChildren(h('p', {}, 'Loading...'));
  let me;
  try { me = await api('/api/me'); } catch (e) { main.replaceChildren(h('div', { class: 'msg err' }, e.message)); return; }
  if (!me.family) return renderSetup(me);
  syncThisDevice(me);
  main.replaceChildren(
    playersCard(me), consentCard(me), devicesCard(me), historyCard(me), boardsCard(me), rightsCard(me),
  );
}

// When this browser is paired, the game here needs the family's players so a child can
// pick themselves. If the pairing was removed, forget the token so the game stops trying.
function syncThisDevice(me) {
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
const pairedHere = me => { try { const id = localStorage.getItem('tta.deviceId'); return !!(id && localStorage.getItem('tta.deviceToken') && me.devices.some(d => d.id === id)); } catch { return false; } };

function renderSetup(me) {
  const suggested = /^[A-Z]{2}$/.test(me.suggestedCountry || '') ? me.suggestedCountry : 'GB';
  const list = COUNTRIES.some(([v]) => v === suggested) ? COUNTRIES : [[suggested, countryName(suggested)], ...COUNTRIES];
  const sel = h('select', { id: 'country', 'aria-label': 'Country' },
    ...[...list, ['OTHER', 'Somewhere else']].map(([v, t]) => h('option', { value: v, selected: v === suggested }, t)));
  $('#main').replaceChildren(h('section', { class: 'card' },
    h('h2', {}, 'Where do you live?'),
    h('p', {}, 'This decides which privacy rules apply to your family. You can change it later.'),
    h('div', { class: 'row' }, sel, h('button', { onclick: async () => {
      const v = sel.value === 'OTHER' ? 'ZZ' : sel.value;
      try { await api('/api/family', { method: 'POST', body: { country: v } }); render(); } catch (e) { flash(e.message, true); }
    } }, 'Continue'))));
}

function playersCard(me) {
  const list = h('div', { class: 'kids' }, ...me.children.map(k => h('div', { class: 'kid' },
    h('b', {}, k.familyLabel || k.gameName), h('div', {}, h('span', { class: 'pill' }, BANDS[k.ageBand])),
    h('div', {}, 'Game name: ', k.gameName), h('div', {}, 'Avatar: ', titleCase(k.avatarId)),
    h('button', { class: 'ghost', onclick: safely(async () => {
      if (!confirm(`Remove ${k.familyLabel || k.gameName} and all their progress?`)) return;
      await api(`/api/children/${k.id}`, { method: 'DELETE' }); render();
    }) }, 'Remove'))));
  return h('section', { class: 'card' }, h('h2', {}, 'Players'), list, addChildForm());
}

function addChildForm() {
  const box = h('div', { class: 'row', style: 'margin-top:12px' });
  let names = [], avatars = [];
  const nameSel = h('select', { 'aria-label': 'Game name' });
  const avatarSel = h('select', { 'aria-label': 'Avatar' });
  const bandSel = h('select', { 'aria-label': 'Age band' }, ...Object.entries(BANDS).map(([v, t]) => h('option', { value: v }, t)));
  const modeSel = h('select', { 'aria-label': 'Name shown to the family' },
    h('option', { value: 'avatar' }, 'Family sees: avatar only'), h('option', { value: 'game_name' }, 'Family sees: game name'), h('option', { value: 'first_name' }, 'Family sees: first name'));
  const first = h('input', { placeholder: 'First name (optional)', maxlength: 20, 'aria-label': 'First name' });
  const reroll = async () => {
    const r = await api('/api/game-names?n=4'); names = r.suggestions; avatars = r.avatars;
    nameSel.replaceChildren(...names.map(n => h('option', { value: n.code }, n.name)));
    if (!avatarSel.options.length) avatarSel.replaceChildren(...avatars.map(a => h('option', { value: a }, titleCase(a))));
  };
  reroll().catch(e => flash(e.message, true));
  box.append(avatarSel, nameSel, h('button', { class: 'ghost', onclick: safely(reroll) }, 'New names'), bandSel, modeSel, first,
    h('button', { onclick: async () => {
      try {
        await api('/api/children', { method: 'POST', body: { avatarId: avatarSel.value, gameNameCode: nameSel.value, ageBand: bandSel.value, displayMode: modeSel.value, ...(first.value.trim() ? { firstName: first.value.trim() } : {}) } });
        render();
      } catch (e) { flash(e.message, true); }
    } }, 'Add player'));
  return box;
}

function consentCard(me) {
  const fam = me.consents.family || {};
  return h('section', { class: 'card' }, h('h2', {}, 'Choices'),
    h('p', {}, 'Everything starts off. Turning something on records a dated receipt you can download.'),
    ...PURPOSES.map(([p, title, help]) => {
      const box = h('input', { type: 'checkbox', checked: !!fam[p], 'aria-label': title, onchange: async ev => {
        try { await api('/api/consents', { method: 'POST', body: { purpose: p, granted: ev.target.checked } }); flash(`${title} ${ev.target.checked ? 'on' : 'off'}.`); render(); }
        catch (e) { ev.target.checked = !ev.target.checked; flash(e.message, true); }
      } });
      return h('label', { class: 'switch' }, h('span', {}, title, h('small', {}, help)), box);
    }));
}

function devicesCard(me) {
  return h('section', { class: 'card' }, h('h2', {}, 'Play devices'),
    h('p', {}, 'Pair a family tablet so it can back up rounds without you staying signed in. Open this page on the tablet and tap Pair this device; the game on that tablet then lists your players.'),
    pairedHere(me) ? h('div', { class: 'msg' }, 'This device is paired. Go back to the game and pick a player under "Your family".') : '',
    h('table', {}, h('tbody', {}, ...me.devices.map(d => h('tr', {}, h('td', {}, d.label), h('td', {}, d.last_sync_at ? `Last backup ${new Date(d.last_sync_at).toLocaleString()}` : 'Not backed up yet'),
      h('td', {}, h('button', { class: 'ghost', onclick: safely(async () => { await api(`/api/devices/${d.id}`, { method: 'DELETE' }); flash(`${d.label} removed.`); render(); }) }, 'Remove')))))),
    h('button', { onclick: async () => {
      const label = prompt('Name this device', 'Family tablet'); if (!label) return;
      try {
        const r = await api('/api/devices', { method: 'POST', body: { label } });
        try { localStorage.setItem('tta.deviceToken', r.token); localStorage.setItem('tta.deviceId', r.device.id); } catch {}
        flash('This device is paired. Back up progress must be on for rounds to be saved.'); render();
      } catch (e) { flash(e.message, true); }
    } }, 'Pair this device'));
}

function historyCard(me) {
  const out = h('div');
  const sel = h('select', { 'aria-label': 'Player' }, ...me.children.map(k => h('option', { value: k.id }, k.familyLabel || k.gameName)));
  const load = async () => {
    if (!sel.value) return;
    const r = await api(`/api/history?child=${sel.value}&limit=20`);
    const mastered = (r.facts || []).filter(f => f.mastered_at).length;
    const practising = (r.facts || []).length - mastered;
    out.replaceChildren(
      h('p', {}, `${mastered} facts known, ${practising} being practised. ${r.pending.length ? r.pending.length + ' rounds still on their way.' : ''}`),
      h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'When'), h('th', {}, 'Bridge'), h('th', {}, 'Right first time'), h('th', {}, 'Learning points'))),
        h('tbody', {}, ...r.sessions.map(s => h('tr', {}, h('td', {}, new Date(s.started_at).toLocaleString()), h('td', {}, BRIDGES[s.bridge] || s.bridge), h('td', {}, `${s.first_try_correct} of ${s.answered}`), h('td', {}, s.flagged ? 'Not counted (answers too fast)' : String(s.learning_points)))))));
  };
  const show = () => load().catch(e => out.replaceChildren(h('div', { class: 'msg err' }, e.message)));
  sel.addEventListener('change', show); show();
  return h('section', { class: 'card' }, h('h2', {}, 'Game history'), sel, out);
}

function boardsCard(me) {
  const out = h('div');
  api('/api/leaderboards/family').then(r => out.replaceChildren(h('table', {}, h('tbody', {}, ...r.entries.map(e =>
    h('tr', {}, h('td', {}, `#${e.rank}`), h('td', {}, e.familyLabel || e.gameName), h('td', {}, `${e.points} points this week`))))))).catch(e => out.replaceChildren(h('div', { class: 'msg err' }, e.message)));
  return h('section', { class: 'card' }, h('h2', {}, 'Family board'), h('p', {}, 'Points come from facts getting faster or becoming known.'), out);
}

function rightsCard(me) {
  const msg = h('textarea', { rows: 3, style: 'width:100%', maxlength: 2000, 'aria-label': 'Complaint' });
  const kind = h('select', { 'aria-label': 'What is it about?' }, ...COMPLAINT_TYPES.map(([v, t]) => h('option', { value: v }, t)));
  const info = me.complaints || { ackDays: 30, regulator: 'the data protection regulator where you live' };
  return h('section', { class: 'card' }, h('h2', {}, 'Your data'),
    h('div', { class: 'row' },
      h('button', { class: 'ghost', onclick: safely(async () => {
        const data = await api('/api/export');
        const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })), download: 'times-table-adventure-data.json' });
        a.click();
      }) }, 'Download everything'),
      h('button', { class: 'danger', onclick: async () => {
        if (!confirm('Delete your family, every player and all progress? This cannot be undone.')) return;
        try { await api('/api/account', { method: 'DELETE' }); await window.Clerk.signOut(); location.href = '/'; } catch (e) { flash(e.message, true); }
      } }, 'Delete account')),
    h('h2', { style: 'margin-top:16px' }, 'Make a complaint'),
    h('p', {}, `We acknowledge within ${info.ackDays} days. You can also contact ${info.regulator}.`),
    kind, msg, h('button', { onclick: async () => {
      try { const r = await api('/api/complaints', { method: 'POST', body: { category: kind.value, message: msg.value } }); msg.value = ''; flash(`Received. We will reply by ${r.acknowledgeBy}.`); }
      catch (e) { flash(e.message, true); }
    } }, 'Send'));
}

async function start() {
  $('#env-tag').textContent = document.body.dataset.env === 'production' ? '' : `Environment: ${document.body.dataset.env}`;
  const wait = () => new Promise(r => { const t = setInterval(() => { if (window.Clerk) { clearInterval(t); r(); } }, 50); });
  await wait();
  await window.Clerk.load({
    ui: { ClerkUI: window.__internal_ClerkUICtor },
    telemetry: false, // no SDK usage data sent to Clerk
    appearance: {
      variables: { colorPrimary: '#1A5FCC', fontFamily: 'Nunito, system-ui, sans-serif', borderRadius: '12px' },
      // Clerk's card is 400px wide by default; let it shrink to fit a phone.
      elements: { rootBox: { width: '100%' }, cardBox: { width: '100%', maxWidth: '100%' }, card: { width: 'auto' } },
      // Staging runs on Clerk's development instance; its orange 'Development mode' badge
      // fails colour contrast. The page footer already says 'Environment: staging'.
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
  window.Clerk.mountUserButton($('#user'));
  render();
}
start().catch(e => flash(e.message, true));
