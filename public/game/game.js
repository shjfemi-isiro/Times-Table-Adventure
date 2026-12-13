// Bridge Crossing: the children's game. Screens follow the "Bridge Crossing game redesign" canvas.
import { Character, Car, Scene } from './art.js';
import * as E from './engine.js';
import * as S from './store.js';
import { chime, horn, speak, hush } from './audio.js';
import { GameButton, Keypad, esc, starIcon, speaker, lock, backArrow, pauseIcon, hand, face, castOrDefault, bridgeBadge, STAR, ringFor } from './ui.js';

const stage = document.getElementById('stage');
const frame = document.getElementById('frame');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit() {
  const k = Math.min(innerWidth / 390, innerHeight / 844);
  stage.style.transform = `translate(-50%, -50%) scale(${k})`;
}
addEventListener('resize', fit); fit();

let actions = {}, onKey = null, timers = [], me = S.current();
const P = () => S.player(me);
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const $ = sel => stage.querySelector(sel);
function show(html, bg, acts = {}, keys = null) {
  timers.forEach(clearTimeout); timers = [];
  stage.innerHTML = `<div class="screen${reduced ? '' : ' screen-in'}" style="background: ${bg}">${html}</div>`;
  frame.style.background = bg;
  actions = acts; onKey = keys;
  const h = stage.querySelector('h1,h2,[data-autofocus]');
  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
}
stage.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled || !stage.contains(el)) return;
  const f = actions[el.dataset.act];
  if (f) { e.preventDefault(); f(el.dataset.arg, el); }
});
document.addEventListener('keydown', e => { if (onKey) onKey(e); });
function toast(text) {
  stage.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text;
  stage.firstElementChild.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}
// Redraw the bridge scene but let the car glide from where it was.
function putScene(host, html) {
  const prev = host.querySelector('.sc-car')?.style.left;
  host.innerHTML = html;
  const car = host.querySelector('.sc-car');
  if (car && prev && prev !== car.style.left && !reduced) {
    const to = car.style.left; car.style.left = prev; car.getBoundingClientRect(); car.style.left = to;
  }
}
const jumps = n => `${n} jump${n === 1 ? '' : 's'}`;
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const glass = 'background: rgba(255,255,255,.72); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); box-shadow: inset 0 0 0 2px rgba(255,255,255,.8), 0 4px 10px rgba(6,24,70,.25)';
const titleStyle = size => `margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: ${size}px; line-height: 1; letter-spacing: .5px; color: #FFFFFF; -webkit-text-stroke: 8px #0A2A78; paint-order: stroke fill; text-shadow: 0 5px 0 #0A2A78`;
const BG = {
  sky: 'radial-gradient(120% 70% at 50% 0%, #7FD0FF 0%, #3A9BF2 40%, #1A5FCC 100%)',
  round: 'linear-gradient(180deg, #1A56C8 0%, #0E3A8C 55%, #0A2A6E 100%)',
  map: 'linear-gradient(180deg, #59B4FF 0%, #2E95EE 22%, #1F7FDB 60%, #155FB8 100%)',
  purple: 'radial-gradient(110% 70% at 50% 22%, #6B55F0 0%, #3B2A9C 45%, #1E1466 100%)',
  garage: 'radial-gradient(120% 60% at 50% 30%, #3E5BD9 0%, #23338F 50%, #141C55 100%)',
  book: 'radial-gradient(120% 70% at 50% 0%, #6B55F0 0%, #3B2A9C 50%, #1E1466 100%)',
  gate: '#F3F7FD',
  splash: 'radial-gradient(130% 70% at 50% 34%, #6CC8FF 0%, #2B86F0 32%, #1450C8 62%, #0A2A78 100%)',
};
const driverOf = p => castOrDefault(p.avatar, 'none');

/* ---------------- Splash ---------------- */
function splash() {
  show(`<div data-act="go" style="position: absolute; inset: 0; color: #FFFFFF">
  <div aria-hidden="true" style="position: absolute; left: -255px; top: -170px; width: 900px; height: 900px; -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 62%); mask-image: radial-gradient(circle, #000 0%, transparent 62%)">
    <div class="sp-rays" style="width: 900px; height: 900px; background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,255,255,.16) 0deg 9deg, rgba(255,255,255,0) 9deg 22deg)"></div>
  </div>
  <div aria-hidden="true" style="position: absolute; left: 45px; top: 150px; width: 300px; height: 300px; border-radius: 150px; background: radial-gradient(circle, rgba(255,246,200,.75) 0%, rgba(255,226,140,.25) 40%, rgba(255,226,140,0) 70%)"></div>
  <svg aria-hidden="true" width="390" height="844" viewBox="0 0 390 844" style="position: absolute; left: 0; top: 0"><g fill="#FFFFFF">
    <path class="sp-tw" style="animation-delay:.2s" d="M52 120 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z"></path><path class="sp-tw" style="animation-delay:1s" d="M330 96 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5 z"></path>
    <path class="sp-tw" style="animation-delay:.6s" d="M300 380 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z"></path><path class="sp-tw" style="animation-delay:1.4s" d="M70 400 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 z"></path></g></svg>
  <h1 class="sr">Bridge Crossing, Times Table Adventure</h1>
  <svg class="sp-logo" aria-hidden="true" width="390" height="250" viewBox="0 0 390 250" style="position: absolute; left: 0; top: 112px">
    <defs><linearGradient id="spGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8C2"></stop><stop offset=".42" stop-color="#FFD83A"></stop><stop offset="1" stop-color="#FF9500"></stop></linearGradient>
    <linearGradient id="spRib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A59"></stop><stop offset="1" stop-color="#E0341A"></stop></linearGradient></defs>
    <g font-family="Lilita One, Nunito, sans-serif" text-anchor="middle" stroke-linejoin="round" paint-order="stroke fill">
      <text x="195" y="98" font-size="84" fill="#0A2A78" stroke="#0A2A78" stroke-width="14" transform="translate(0,7)">BRIDGE</text><text x="195" y="98" font-size="84" fill="url(#spGold)" stroke="#0A2A78" stroke-width="12">BRIDGE</text>
      <text x="195" y="174" font-size="66" fill="#0A2A78" stroke="#0A2A78" stroke-width="14" transform="translate(0,7)">CROSSING</text><text x="195" y="174" font-size="66" fill="url(#spGold)" stroke="#0A2A78" stroke-width="12">CROSSING</text>
    </g>
    <path d="M38 34 Q120 18 160 30" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".55"></path>
    <path d="M26 200 L52 196 L52 236 L26 232 L36 216 Z" fill="#A8240F"></path><path d="M364 200 L338 196 L338 236 L364 232 L354 216 Z" fill="#A8240F"></path>
    <path d="M46 192 Q195 176 344 192 L344 230 Q195 214 46 230 Z" fill="url(#spRib)" stroke="#7A1A0A" stroke-width="3"></path>
    <path d="M58 197 Q195 183 332 197" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity=".45"></path>
    <text x="195" y="217" text-anchor="middle" font-family="Lilita One, Nunito, sans-serif" font-size="19" letter-spacing="1.5" fill="#FFFFFF" stroke="#7A1A0A" stroke-width="5" stroke-linejoin="round" paint-order="stroke fill">TIMES TABLE ADVENTURE</text>
  </svg>
  <svg aria-hidden="true" width="390" height="330" viewBox="0 0 390 330" style="position: absolute; left: 0; top: 404px">
    <defs><linearGradient id="spWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FA8FF"></stop><stop offset="1" stop-color="#0A3A8C"></stop></linearGradient>
      <linearGradient id="spArch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE873"></stop><stop offset="1" stop-color="#F59A00"></stop></linearGradient>
      <linearGradient id="spDeckTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A8"></stop><stop offset="1" stop-color="#FFC21A"></stop></linearGradient>
      <radialGradient id="spGlow"><stop offset="0" stop-color="#FFF4B0" stop-opacity=".95"></stop><stop offset=".45" stop-color="#FFC93C" stop-opacity=".45"></stop><stop offset="1" stop-color="#FFC93C" stop-opacity="0"></stop></radialGradient>
      <radialGradient id="spOrbG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF9CF"></stop><stop offset=".5" stop-color="#FFC21A"></stop><stop offset="1" stop-color="#E07B00"></stop></radialGradient></defs>
    <rect x="0" y="196" width="390" height="134" fill="url(#spWater)"></rect>
    <path d="M178 206 h34 M170 222 h50 M184 240 h22 M60 230 h40 M290 252 h46" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".5"></path>
    <path d="M14 198 Q195 26 376 198" fill="none" stroke="#B35F00" stroke-width="20" stroke-linecap="round"></path><path d="M14 194 Q195 22 376 194" fill="none" stroke="url(#spArch)" stroke-width="16" stroke-linecap="round"></path>
    <path d="M40 166 Q120 74 180 64" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".6"></path>
    <path d="M92 190 V126 M150 190 V96 M240 190 V96 M298 190 V126" stroke="#F59A00" stroke-width="4"></path>
    <rect x="0" y="182" width="390" height="14" rx="3" fill="url(#spDeckTop)"></rect><rect x="0" y="196" width="390" height="14" fill="#C96A00"></rect><rect x="0" y="196" width="390" height="3" fill="#8A4500" opacity=".5"></rect>
    <g><circle cx="96" cy="140" r="34" fill="url(#spGlow)" class="sp-o sp-o1"></circle><circle cx="164" cy="140" r="34" fill="url(#spGlow)" class="sp-o sp-o2"></circle><circle cx="232" cy="140" r="34" fill="url(#spGlow)" class="sp-o sp-o3"></circle><circle cx="300" cy="140" r="34" fill="url(#spGlow)" class="sp-o sp-o4"></circle></g>
    <path d="M96 182 V156 M164 182 V156 M232 182 V156 M300 182 V156" stroke="#0A2A78" stroke-width="4" stroke-linecap="round"></path>
    <g font-family="Lilita One, Nunito, sans-serif" font-size="20" text-anchor="middle" stroke="#7A3A00" stroke-width="4" stroke-linejoin="round" paint-order="stroke fill" fill="#FFFFFF">
      ${[[96, 3, 1], [164, 6, 2], [232, 9, 3], [300, 12, 4]].map(([x, n, k]) => `<g class="sp-o sp-o${k}"><circle cx="${x}" cy="140" r="19" fill="url(#spOrbG)" stroke="#9A4A00" stroke-width="2.5"></circle><ellipse cx="${x - 6}" cy="132" rx="7" ry="4" fill="#FFFFFF" stroke="none" opacity=".75"></ellipse><text x="${x}" y="148">${n}</text></g>`).join('')}
    </g>
  </svg>
  <div class="sp-car" style="position: absolute; left: 0px; top: 540px; width: 84px; height: 56px">${Car({ color: '#FF4D2E', size: 84, driver: 'ada' })}</div>
  <div style="position: absolute; left: 65px; right: 65px; bottom: 64px; display: flex; flex-direction: column; align-items: center; gap: 10px">
    <div aria-hidden="true" style="width: 260px; height: 24px; border-radius: 12px; padding: 3px; background: rgba(4,18,60,.55); box-shadow: inset 0 2px 4px rgba(0,0,0,.4), 0 0 0 2px rgba(255,255,255,.35)">
      <div class="sp-load" style="height: 18px; border-radius: 9px; background: linear-gradient(180deg, #B8FF7A 0%, #5BD82E 55%, #2E9F17 100%); box-shadow: inset 0 -2px 0 rgba(0,0,0,.18); position: relative; overflow: hidden"><div style="position: absolute; left: 6px; right: 6px; top: 2px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.6)"></div></div>
    </div>
    <div role="status" style="font-weight: 800; font-size: 15px; text-shadow: 0 2px 0 rgba(4,18,60,.5)">Building bridges...</div>
  </div></div>`, BG.splash, { go: () => who() });
  later(who, reduced ? 900 : 3300);
}

/* ---------------- Who's playing ---------------- */
function who() {
  const list = S.players();
  const card = (inner, a, arg) => `<button type="button" class="wp-card btnreset" data-act="${a}"${arg ? ` data-arg="${esc(arg)}"` : ''} style="height: 196px; width: 100%">
      <span style="position: absolute; left: 0; right: 0; top: 8px; bottom: 0; border-radius: 30px; background: #0A2A78"></span>
      <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 188px; border-radius: 30px; background: linear-gradient(180deg, #FFFFFF, #E4EEFC); box-shadow: inset 0 0 0 3px #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px">${inner}</span></button>`;
  const kids = list.map(k => {
    const [bg, ring, ringD] = ringFor(k.name);
    return card(`<span style="width: 112px; height: 112px; border-radius: 56px; overflow: hidden; background: radial-gradient(circle at 40% 30%, #FFFFFF, ${bg}); box-shadow: 0 0 0 5px ${ring}, 0 5px 0 5px ${ringD}">${face(k.avatar, 112, k.name)}</span>
      <span style="font-family: 'Lilita One', sans-serif; font-size: 26px; line-height: 1; color: #102A5C; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${esc(k.name)}</span>${k.family ? '<span class="sr">, progress backed up</span>' : ''}`, 'pick', k.key);
  }).join('');
  const add = card(`<span style="width: 86px; height: 86px; border-radius: 43px; background: linear-gradient(180deg, #B6FF7E, #52D52E 55%, #2DA516); box-shadow: 0 6px 0 #1C7410, inset 0 0 0 2.5px rgba(255,255,255,.4); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24"><path d="M12 4 V20 M4 12 H20" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"></path></svg></span>
      <span style="font-family: 'Lilita One', sans-serif; font-size: 28px; line-height: 1; color: #102A5C">New player</span><span style="font-weight: 900; font-size: 15px; color: #3C4F6B">Ask a grown-up</span>`, 'add', null);
  show(`<svg aria-hidden="true" width="390" height="844" viewBox="0 0 390 844" style="position: absolute; left: 0; top: 0"><g fill="#FFFFFF" opacity=".55"><ellipse cx="70" cy="180" rx="50" ry="16"></ellipse><circle cx="56" cy="170" r="16"></circle><circle cx="82" cy="164" r="20"></circle></g><g fill="#FFFFFF" opacity=".4"><ellipse cx="320" cy="120" rx="44" ry="14"></ellipse><circle cx="330" cy="108" r="18"></circle></g><path d="M0 760 Q195 700 390 760 L390 844 L0 844 Z" fill="#0E3A8C" opacity=".55"></path></svg>
  <div style="position: absolute; left: 0; right: 0; top: 70px; display: flex; justify-content: center"><h1 style="${titleStyle(42)}">WHO'S PLAYING?</h1></div>
  <button type="button" data-act="say" aria-label="Read this out loud" style="position: absolute; right: 16px; top: 128px; width: 48px; height: 48px; border-radius: 24px; border: 0; background: rgba(255,255,255,.75); box-shadow: inset 0 0 0 2px #FFFFFF, 0 4px 0 rgba(10,42,120,.4); display: flex; align-items: center; justify-content: center; cursor: pointer">${speaker(24)}</button>
  <div class="scroll-y" style="position: absolute; left: 0; right: 0; top: 182px; bottom: 100px; padding: 8px 18px 20px">
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 16px">${kids}${add}</div>
  </div>
  <button type="button" data-act="grown" style="position: absolute; left: 50%; bottom: 34px; transform: translateX(-50%); height: 48px; padding: 0 20px; border: 0; border-radius: 24px; background: rgba(255,255,255,.85); color: #102A5C; display: flex; align-items: center; gap: 8px; font-weight: 900; font-size: 16px; box-shadow: 0 4px 0 rgba(10,42,120,.5); cursor: pointer">${lock(18, 20, '#102A5C')}Grown-ups</button>`,
  BG.sky, {
    pick: key => { me = key; S.setCurrent(key); chime('tap'); P().tutorialDone ? home() : firstCrossing(); },
    add: () => gate('add', who),
    grown: () => gate('parents', who),
    say: () => speak("Who's playing? Tap your picture." + (list.length ? '' : ' Ask a grown-up to add you.')),
  });
}

/* ---------------- Grown-up gate ---------------- */
function gate(next, back) {
  const code = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 9));
  let typed = '';
  const dots = () => [0, 1, 2, 3].map(i => `<span style="width: 22px; height: 22px; border-radius: 11px; background: ${i < typed.length ? '#1769C8' : '#FFFFFF'}; box-shadow: ${i < typed.length ? '0 2px 0 #0F4C96' : 'inset 0 0 0 2.5px #9DB0C8'}"></span>`).join('');
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
  show(`<div style="position: absolute; left: 16px; right: 16px; top: 52px; display: flex; justify-content: space-between; align-items: center; color: #102A5C">
    <button type="button" data-act="back" style="height: 44px; padding: 0 14px 0 8px; border: 0; border-radius: 22px; background: #FFFFFF; box-shadow: 0 1px 0 #DCE6F3; display: flex; align-items: center; gap: 4px; color: #102A5C; font-weight: 900; font-size: 15px; cursor: pointer"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#102A5C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 L8 12 L15 19"></path></svg>Back to game</button></div>
  <div style="margin-top: 112px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 0 28px; text-align: center; color: #102A5C">
    <span aria-hidden="true" style="width: 72px; height: 72px; border-radius: 24px; background: linear-gradient(180deg, #8FDBFF, #2E86F0); box-shadow: 0 5px 0 #0F4C96, inset 0 0 0 3px rgba(255,255,255,.35); display: flex; align-items: center; justify-content: center"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11 H18 V20 H6 Z M8.5 11 V8 a3.5 3.5 0 0 1 7 0 V11 M12 14.5 V16.5"></path></svg></span>
    <h1 style="margin: 4px 0 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 30px; line-height: 1.1">Grown-ups only</h1>
    <p style="margin: 0; font-size: 15px; line-height: 1.45; color: #4A5B78">To carry on, type these numbers:</p>
    <p id="gcode" style="margin: 0; font-weight: 900; font-size: 19px; color: #102A5C">${code.map(d => WORDS[d]).join(', ')}</p>
  </div>
  <div id="dots" role="img" aria-label="0 of 4 numbers entered" style="margin: 20px auto 0; display: flex; gap: 16px; justify-content: center">${dots()}</div>
  <p id="gmsg" role="status" style="margin: 8px 0 0; min-height: 20px; text-align: center; font-weight: 800; font-size: 14px; color: #B3261E"></p>
  <div style="margin: 8px 32px 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">${keys.map(k => k ? `<button class="gt-key" type="button" data-act="k" data-arg="${k}" aria-label="${k === 'del' ? 'Delete last number' : k}">${k === 'del' ? '⌫' : k}</button>` : '<span></span>').join('')}</div>
  <p style="position: absolute; left: 24px; right: 24px; bottom: 30px; margin: 0; text-align: center; font-weight: 800; font-size: 14px; line-height: 1.4; color: #4A5B78">This keeps grown-up settings and new players away from little fingers.</p>`,
  BG.gate, {
    back: () => back(),
    k: k => {
      if (k === 'del') typed = typed.slice(0, -1);
      else if (typed.length < 4) typed += k;
      const box = $('#dots'); box.innerHTML = dots(); box.setAttribute('aria-label', `${typed.length} of 4 numbers entered`);
      if (typed.length < 4) return;
      if (typed === code.join('')) { later(() => next === 'parents' ? location.assign('/parents/') : addPlayer(), 150); return; }
      $('#gmsg').textContent = 'Those numbers do not match. Try again.';
      box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
      typed = ''; later(() => { box.innerHTML = dots(); }, 450);
    },
  }, e => { if (/^[0-9]$/.test(e.key)) actions.k(e.key); else if (e.key === 'Backspace') actions.k('del'); });
}

/* ---------------- Add a player (on this device) ---------------- */
function addPlayer() {
  const f = { name: '', band: 'masters', avatar: 'ada', carColor: '#FF4D2E' };
  const bands = [['little', '3 to 5', 'Counting cars'], ['builders', '6 to 7', 'Number tiles'], ['masters', '8 to 10', 'Keypad']];
  const colours = S.PAINTS.filter(p => !p.cost);
  show(`<button type="button" data-act="back" aria-label="Back" style="position: absolute; left: 14px; top: 52px; width: 50px; height: 50px; border: 0; border-radius: 25px; background: rgba(255,255,255,.8); box-shadow: inset 0 0 0 2px #FFFFFF, 0 4px 0 rgba(10,42,120,.4); display: flex; align-items: center; justify-content: center; cursor: pointer">${backArrow}</button>
  <div style="position: absolute; left: 0; right: 0; top: 60px; display: flex; justify-content: center"><h1 style="${titleStyle(36)}">NEW PLAYER</h1></div>
  <form id="addf" class="scroll-y" novalidate style="position: absolute; left: 0; right: 0; top: 124px; bottom: 118px; padding: 6px 20px 20px">
    <label class="field"><span>Name</span><input class="name-input" id="nm" name="nm" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="First name or nickname"></label>
    <p id="nmsg" role="status" style="margin: -6px 0 10px; min-height: 18px; font-weight: 900; font-size: 14px; color: #FFE36B"></p>
    <div class="field" role="group" aria-labelledby="agel"><span id="agel">How old?</span>
      <div class="chips" style="grid-template-columns: repeat(3, minmax(0, 1fr))">${bands.map(([id, l, s]) => `<button type="button" class="chip" data-act="band" data-arg="${id}" aria-pressed="${id === f.band}">${l}<small>${s}</small></button>`).join('')}</div></div>
    <div class="field" role="group" aria-labelledby="drl"><span id="drl">Pick your driver</span>
      <div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px 14px; padding: 4px">${S.CAST.map(c => `<button type="button" class="face-btn" data-act="av" data-arg="${c}" aria-label="${c[0].toUpperCase() + c.slice(1)}" aria-pressed="${c === f.avatar}">${Character({ who: c, pose: 'idle', mood: 'grin', framing: 'portrait', size: 78 })}</button>`).join('')}</div></div>
    <div class="field" role="group" aria-labelledby="ccl"><span id="ccl">Car colour</span>
      <div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; padding: 4px">${colours.map(p => `<button type="button" class="swatch" data-act="col" data-arg="${p.hex}" aria-label="${p.name}" aria-pressed="${p.hex === f.carColor}" style="background: radial-gradient(circle at 35% 30%, ${p.l}, ${p.hex} 55%, ${p.d})"></button>`).join('')}</div></div>
    <p style="margin: 4px 0 0; font-weight: 800; font-size: 14px; line-height: 1.45; color: #E4EEFF">Players added here stay on this device. To keep a backup a grown-up can see, add players in Grown-ups instead.</p>
  </form>
  <div style="position: absolute; left: 16px; right: 16px; bottom: 30px">${GameButton({ label: "LET'S GO", tone: 'green', size: 'lg', icon: 'play', a: 'go' })}</div>`,
  BG.sky, {
    back: () => who(),
    band: (v, el) => { f.band = v; press(el); },
    av: (v, el) => { f.avatar = v; press(el); chime('tap'); },
    col: (v, el) => { f.carColor = v; press(el); },
    go: () => {
      const name = $('#nm').value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
      if (!name) { $('#nmsg').textContent = 'Type a name first.'; $('#nm').focus(); return; }
      me = S.addLocal({ ...f, name }); S.setCurrent(me);
      firstCrossing();
    },
  });
  $('#addf').addEventListener('submit', e => { e.preventDefault(); actions.go(); });
  function press(el) { el.parentElement.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', String(b === el))); }
}

/* ---------------- First crossing (a short how-to) ---------------- */
function firstCrossing() {
  const p = P(), t = p.band === 'masters' ? 3 : p.band === 'builders' ? 2 : 1, n = 4;
  let jumps = 0;
  const xs = 36, sp = (352 - xs) / n;
  const tip = t === 1 ? 'Count the posts with me. Tap JUMP!' : `Each jump adds ${t}. Tap JUMP!`;
  show(`<div id="scn" style="position: absolute; left: 0; top: 0"></div>
  <svg id="spot" aria-hidden="true" width="390" height="300" viewBox="0 0 390 300" style="position: absolute; left: 0; top: 0"></svg>
  <div style="position: absolute; left: 0; right: 0; top: 46px; display: flex; justify-content: center">
    <h1 style="margin: 0; padding: 8px 18px 6px; border-radius: 18px; background: linear-gradient(180deg, #FF7A59, #E0341A); box-shadow: 0 4px 0 #7A1A0A; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 20px; letter-spacing: .5px; color: #FFFFFF; -webkit-text-stroke: 4px #7A1A0A; paint-order: stroke fill">YOUR FIRST CROSSING</h1></div>
  <svg aria-hidden="true" width="390" height="24" viewBox="0 0 390 24" style="position: absolute; left: 0; top: 286px"><path d="M112 0 V20 M278 0 V20" stroke="#C9D3E3" stroke-width="4" stroke-dasharray="4 3" stroke-linecap="round"></path></svg>
  <div aria-live="polite" style="position: absolute; left: 22px; right: 22px; top: 302px; height: 124px; border-radius: 26px; background: linear-gradient(180deg, #FFFFFF 0%, #EEF4FC 100%); box-shadow: inset 0 0 0 4px #102A5C, 0 7px 0 #061846; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px">
    <div style="font-family: 'Lilita One', sans-serif; font-size: 26px; line-height: 1; color: #102A5C">${t === 1 ? 'Count the posts' : `Count in ${t}s`}</div>
    <div id="boxes" style="display: flex; gap: 10px"></div></div>
  <div style="position: absolute; left: 2px; top: 452px">${Character({ who: 'bolu', pose: 'point', mood: 'grin', framing: 'full', size: 124 })}</div>
  <div style="position: absolute; left: 130px; right: 14px; top: 466px; border-radius: 24px; background: linear-gradient(180deg, #FFFFFF, #EAF3FF); box-shadow: 0 5px 0 #061846, 0 10px 18px rgba(6,24,70,.35); padding: 14px 14px 14px 18px; display: flex; gap: 10px; align-items: center">
    <div id="tip" style="flex: 1; font-family: 'Lilita One', sans-serif; font-size: 22px; line-height: 1.15; color: #102A5C">${tip}</div>
    <button type="button" data-act="say" aria-label="Read this out loud" style="flex: none; width: 46px; height: 46px; border-radius: 23px; border: 0; background: linear-gradient(180deg, #8FDBFF, #2E9BFF); box-shadow: 0 3px 0 #0E409A; display: flex; align-items: center; justify-content: center; cursor: pointer">${speaker(22, '#FFFFFF')}</button></div>
  <svg aria-hidden="true" width="26" height="20" viewBox="0 0 26 20" style="position: absolute; left: 120px; top: 520px"><path d="M26 0 L0 10 L26 20 Z" fill="#F4F8FF"></path></svg>
  <div id="jbtn" style="position: absolute; left: 16px; right: 16px; top: 690px">${GameButton({ label: 'JUMP', tone: 'gold', size: 'lg', a: 'jump', aria: 'Jump to the next post' })}</div>
  <div id="hint"><div class="fc-ring" aria-hidden="true" style="position: absolute; left: 236px; top: 712px; width: 44px; height: 44px; border-radius: 22px; border: 4px solid #FFFFFF; pointer-events: none"></div>
  <div class="fc-hand" aria-hidden="true" style="position: absolute; left: 244px; top: 726px; width: 52px; height: 58px; pointer-events: none">${hand(52, 58)}</div></div>`,
  BG.round, {
    say: () => speak($('#tip').textContent),
    jump: () => {
      if (jumps >= n) { p.tutorialDone = true; S.save(); home(); return; }
      jumps++; chime('post'); speak(String(t * jumps));
      $('#hint')?.remove();
      draw();
      if (jumps === n) {
        $('#tip').textContent = 'You did it! Now cross a real bridge.';
        later(() => speak('You did it! Now cross a real bridge.', { queue: true }), 500);
        $('#jbtn').innerHTML = GameButton({ label: "LET'S CROSS", tone: 'green', size: 'lg', icon: 'play', a: 'jump' });
      }
    },
  }, e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); actions.jump(); } });
  function draw() {
    putScene($('#scn'), Scene({ bridge: 'tower', table: t, posts: n, lit: jumps, carAt: jumps, ask: false, showNums: false, driver: driverOf(p), carColor: p.carColor, zip: true }));
    const box = (bg, sh, inner, ink = '#FFFFFF', stroke = '-webkit-text-stroke: 5px #7E3F00; paint-order: stroke fill;') => `<div style="width: 60px; height: 54px; border-radius: 16px; background: ${bg}; box-shadow: ${sh}; display: flex; align-items: center; justify-content: center; font-family: 'Lilita One', sans-serif; font-size: 30px; padding-top: 4px; color: ${ink}; ${stroke}">${inner}</div>`;
    $('#boxes').innerHTML = Array.from({ length: n }, (_, i) => i < jumps ? box('linear-gradient(180deg, #FFF39A, #FFC81E 55%, #F29A00)', '0 4px 0 #A05400', t * (i + 1))
      : i === jumps ? box('#FFFFFF', 'inset 0 0 0 4px #2E9BFF, 0 0 0 5px rgba(46,155,255,.2)', '?', '#2E9BFF', '') : box('rgba(16,42,92,.08)', 'inset 0 0 0 3px rgba(16,42,92,.25)', '')).join('');
    const cx = xs + (jumps + 1) * sp;
    $('#spot').innerHTML = jumps < n ? `<defs><mask id="fcHole"><rect width="390" height="300" fill="#FFFFFF"></rect><circle cx="${cx}" cy="186" r="60" fill="#000000"></circle></mask></defs><rect width="390" height="300" fill="#061846" opacity=".5" mask="url(#fcHole)"></rect><circle cx="${cx}" cy="186" r="60" fill="none" stroke="#FFE36B" stroke-width="4" stroke-dasharray="10 8"></circle>` : '';
  }
  draw();
  later(() => speak(tip), 400);
}

/* ---------------- Home: the bridge map ---------------- */
const SPOTS = [
  { x: 100, y: 660 }, { x: 290, y: 580 }, { x: 150, y: 442 }, { x: 285, y: 286 }, { x: 112, y: 200 },
];
const PATHS = ['M120 636 Q210 640 268 586', 'M276 556 Q300 490 196 450', 'M110 380 Q70 320 250 290', 'M265 262 Q300 212 150 192'];
function crossed(p, i) { return (p.bridges[S.BRIDGES[i].id]?.stars || 0) > 0; }
function unlocked(p, i) { return i === 0 || crossed(p, i - 1); }
function nextBridge(p) {
  const pick = S.BRIDGES.findIndex(b => b.id === p.bridge);
  if (pick >= 0 && unlocked(p, pick)) return pick;
  const first = S.BRIDGES.findIndex((b, i) => !crossed(p, i));
  return first < 0 ? S.BRIDGES.length - 1 : first;
}
function home() {
  const p = P(); if (!p) return who();
  const sel = nextBridge(p);
  const islands = SPOTS.map((s, i) => {
    const big = i === sel, rx = big ? 114 : 82, ry = big ? 52 : 38;
    return `<ellipse cx="${s.x + 2}" cy="${s.y + 10}" rx="${rx + 4}" ry="${ry - 2}" fill="#0E4C99" opacity=".35"></ellipse><ellipse cx="${s.x}" cy="${s.y}" rx="${rx}" ry="${ry}" fill="url(#hmSand)"></ellipse><ellipse cx="${s.x}" cy="${s.y - 10}" rx="${rx - 14}" ry="${ry - 10}" fill="url(#hmGrass)"></ellipse>`;
  }).join('');
  const paths = PATHS.map((d, i) => crossed(p, i)
    ? `<path d="${d}" fill="none" stroke="#9A4A00" stroke-width="13" stroke-linecap="round" transform="translate(0,4)"></path><path d="${d}" fill="none" stroke="url(#hmGoldPath)" stroke-width="10" stroke-linecap="round"></path>`
    : `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 16" opacity="${unlocked(p, i + 1) || i === sel ? '.85' : '.55'}"></path>`).join('');
  const stops = S.BRIDGES.map((b, i) => {
    const s = SPOTS[i], st = p.bridges[b.id]?.stars || 0;
    if (i === sel) {
      const cy = s.y - 42;
      return `<div class="hm-glow" aria-hidden="true" style="position: absolute; left: ${s.x - 84}px; top: ${cy - 84}px; width: 168px; height: 168px; border-radius: 84px; background: radial-gradient(circle, rgba(255,240,150,.9) 0%, rgba(255,200,40,.45) 45%, rgba(255,200,40,0) 70%)"></div>
      <button type="button" data-act="play" aria-label="${b.name}, next to cross. Play" style="position: absolute; left: ${s.x - 62}px; top: ${cy - 62}px; width: 124px; height: 124px; border: 0; padding: 0; cursor: pointer; border-radius: 62px; background: radial-gradient(circle at 35% 30%, #FFFFFF, #CFE8FF 60%, #7FB7EE); box-shadow: inset 0 0 0 5px #FFC81E, inset 0 0 0 8px rgba(255,255,255,.8), 0 8px 0 #A05400, 0 14px 20px rgba(6,24,70,.35); display: flex; align-items: center; justify-content: center; overflow: hidden">${bridgeBadge(b.scene, 96, 66)}</button>
      <div aria-hidden="true" style="position: absolute; left: ${s.x - 74}px; top: ${cy + 78}px; width: 148px; padding: 5px 0 3px; border-radius: 14px; background: linear-gradient(180deg, #FF7A59, #E0341A); box-shadow: 0 4px 0 #7A1A0A; text-align: center; font-family: 'Lilita One', sans-serif; font-size: 16px; color: #FFFFFF; -webkit-text-stroke: 4px #7A1A0A; paint-order: stroke fill; white-space: nowrap">${b.name.replace(' Bridge', '')}</div>`;
    }
    const cy = s.y - 14;
    if (!unlocked(p, i)) return `<div role="img" aria-label="${b.name}, locked" style="position: absolute; left: ${s.x - 42}px; top: ${cy - 42}px; width: 84px; height: 84px; border-radius: 42px; background: radial-gradient(circle at 35% 30%, #F4F8FF, #B9C8DE 70%, #8FA2BF); box-shadow: inset 0 0 0 3px rgba(255,255,255,.7), 0 6px 0 #5E7396; display: flex; align-items: center; justify-content: center; opacity: .9">${lock(36, 40, '#5E7396')}</div>`;
    return `<button type="button" data-act="choose" data-arg="${i}" aria-label="${b.name}, ${st ? `crossed with ${st} star${st > 1 ? 's' : ''}` : 'open'}. Choose" style="position: absolute; left: ${s.x - 42}px; top: ${cy - 42}px; width: 84px; height: 84px; border: 0; padding: 0; cursor: pointer; border-radius: 42px; background: radial-gradient(circle at 35% 30%, #FFFFFF, #CFE8FF 60%, #7FB7EE); box-shadow: inset 0 0 0 4px #FFC81E, 0 6px 0 #A05400; display: flex; align-items: center; justify-content: center; overflow: hidden">${bridgeBadge(b.scene)}</button>
      ${st ? `<div aria-hidden="true" style="position: absolute; left: ${s.x - 38}px; top: ${cy + 50}px; width: 76px; display: flex; justify-content: center; gap: 1px">${[0, 1, 2].map(k => starIcon(24, ` style="${k === 1 ? 'margin-top: -6px;' : ''}${k < st ? '' : 'opacity: .35; filter: grayscale(1)'}"`)).join('')}</div>` : ''}`;
  }).join('');
  const s = SPOTS[sel], cy = s.y - 42;
  const carPos = sel === 4 ? { l: s.x + 74, t: cy - 26 } : { l: s.x, t: cy - 100 };
  const bolL = s.x - 144 >= 0 ? s.x - 144 : s.x + 66;
  const backed = p.childId && S.syncToken();
  show(`<svg aria-hidden="true" width="390" height="844" viewBox="0 0 390 844" style="position: absolute; left: 0; top: 0">
    <defs><radialGradient id="hmGrass" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#9BEA6A"></stop><stop offset="1" stop-color="#3FA83A"></stop></radialGradient>
      <linearGradient id="hmSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A8"></stop><stop offset="1" stop-color="#E2B866"></stop></linearGradient>
      <linearGradient id="hmGoldPath" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE873"></stop><stop offset="1" stop-color="#F59A00"></stop></linearGradient></defs>
    <path d="M30 130 q14 -8 28 0 M300 90 q12 -7 24 0 M40 500 q14 -8 28 0 M320 410 q14 -8 28 0 M200 760 q14 -8 28 0" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"></path>
    ${islands}${paths}</svg>
  ${stops}
  <div class="hm-bob" style="position: absolute; left: ${carPos.l}px; top: ${carPos.t}px">${Car({ color: p.carColor, driver: driverOf(p), size: 78 })}</div>
  <div style="position: absolute; left: ${bolL}px; top: ${cy - 12}px; pointer-events: none">${Character({ who: 'bolu', pose: 'point', mood: 'grin', framing: 'full', size: 86 })}</div>
  <h1 class="sr">Bridge map. ${esc(p.name)}, next is ${S.BRIDGES[sel].name}.</h1>
  <div style="position: absolute; left: 12px; right: 12px; top: 50px; display: flex; align-items: center; gap: 8px">
    <button type="button" data-act="who" aria-label="${esc(p.name)}. Change player" style="display: flex; align-items: center; border: 0; padding: 0; background: transparent; cursor: pointer; min-width: 0">
      <span style="width: 54px; height: 54px; flex: none; border-radius: 27px; overflow: hidden; background: radial-gradient(circle at 40% 30%, #FFFFFF, #FFE58A); box-shadow: 0 0 0 3px #FFC81E, 0 4px 0 3px #A05400; position: relative; z-index: 1">${face(p.avatar, 54, p.name)}</span>
      <span style="margin-left: -12px; height: 36px; padding: 0 14px 0 20px; border-radius: 0 18px 18px 0; background: linear-gradient(180deg, #FFFFFF, #DCE9FA); box-shadow: 0 3px 0 #0E3A8C; display: flex; align-items: center; font-family: 'Lilita One', sans-serif; font-size: 20px; color: #102A5C; max-width: 140px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis">${esc(p.name)}</span></button>
    ${backed ? `<div role="img" aria-label="Grown-ups can see your progress" style="width: 32px; height: 32px; flex: none; border-radius: 16px; background: rgba(255,255,255,.75); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0E3A8C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12 Q12 3 22 12 Q12 21 2 12 Z"></path><circle cx="12" cy="12" r="3"></circle></svg></div>` : ''}
    <div style="flex: 1"></div>
    <div role="img" aria-label="${p.stars} stars" style="height: 40px; flex: none; padding: 0 14px 0 6px; border-radius: 20px; background: rgba(6,24,70,.45); box-shadow: inset 0 0 0 2px rgba(255,255,255,.35); display: flex; align-items: center; gap: 6px; font-family: 'Lilita One', sans-serif; font-size: 22px; color: #FFFFFF; -webkit-text-stroke: 4px #0A2A78; paint-order: stroke fill">${starIcon(34)}${p.stars}</div>
    <button type="button" data-act="grown" aria-label="Grown-ups only" style="width: 44px; height: 44px; flex: none; border: 0; border-radius: 22px; background: rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center; cursor: pointer">${lock()}</button>
  </div>
  <div style="position: absolute; left: 14px; right: 14px; bottom: 34px; display: flex; align-items: flex-end; gap: 10px">
    <button type="button" class="hm-icon btnreset" data-act="garage" aria-label="Garage" style="width: 74px; height: 80px; flex: none">
      <span style="position: absolute; left: 0; right: 0; top: 6px; bottom: 0; border-radius: 26px; background: #0E409A"></span>
      <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 74px; border-radius: 26px; background: linear-gradient(180deg, #8FDBFF, #2E9BFF 55%, #1663D6); box-shadow: inset 0 0 0 2.5px rgba(255,255,255,.4); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="46" height="42" viewBox="0 0 46 42"><path d="M4 18 L23 4 L42 18 V38 H4 Z" fill="#FFFFFF" stroke="#0C3B86" stroke-width="3" stroke-linejoin="round"></path><rect x="11" y="22" width="24" height="16" rx="2" fill="#CFE8FF" stroke="#0C3B86" stroke-width="3"></rect><path d="M11 28 H35 M11 33 H35" stroke="#0C3B86" stroke-width="2"></path></svg></span></button>
    <div style="flex: 1">${GameButton({ label: 'PLAY', tone: 'green', size: 'lg', icon: 'play', a: 'play', aria: 'Play ' + S.BRIDGES[sel].name })}</div>
    <button type="button" class="hm-icon btnreset" data-act="book" aria-label="Sticker book" style="width: 74px; height: 80px; flex: none">
      <span style="position: absolute; left: 0; right: 0; top: 6px; bottom: 0; border-radius: 26px; background: #A05400"></span>
      <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 74px; border-radius: 26px; background: linear-gradient(180deg, #FFF39A, #FFC81E 55%, #F29A00); box-shadow: inset 0 0 0 2.5px rgba(255,255,255,.45); display: flex; align-items: center; justify-content: center"><svg aria-hidden="true" width="42" height="44" viewBox="0 0 42 44"><path d="M6 6 H32 a4 4 0 0 1 4 4 V38 H10 a4 4 0 0 1 -4 -4 Z" fill="#FFFFFF" stroke="#7E3F00" stroke-width="3" stroke-linejoin="round"></path><path d="M6 34 a4 4 0 0 1 4 -4 H36" fill="none" stroke="#7E3F00" stroke-width="3"></path><path d="M21 10 L23.4 15.2 L29 15.8 L24.8 19.5 L26 25 L21 22.2 L16 25 L17.2 19.5 L13 15.8 L18.6 15.2 Z" fill="#FF5A36" stroke="#7E3F00" stroke-width="1.8" stroke-linejoin="round"></path></svg></span></button>
  </div>`, BG.map, {
    play: () => round(sel),
    choose: i => { p.bridge = S.BRIDGES[+i].id; S.save(); chime('tap'); home(); },
    who: () => who(), grown: () => gate('parents', home), garage: () => garage(), book: () => stickers(),
  });
}

/* ---------------- Rounds ---------------- */
const LAMP_ON = 'radial-gradient(circle at 35% 30%, #FFF9CF, #FFC21A 55%, #E07B00)';
const brilliant = (top = 104) => `<div class="rd-pop" role="status" style="position: absolute; left: 0; right: 0; top: ${top}px; display: flex; justify-content: center; pointer-events: none">
  <svg role="img" aria-label="Brilliant!" width="300" height="74" viewBox="0 0 300 74"><defs><linearGradient id="rdGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8C2"></stop><stop offset=".45" stop-color="#FFD83A"></stop><stop offset="1" stop-color="#FF9500"></stop></linearGradient></defs>
  <text x="150" y="58" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="52" fill="#0A2A78" stroke="#0A2A78" stroke-width="12" stroke-linejoin="round" transform="translate(0,5)">BRILLIANT!</text>
  <text x="150" y="58" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="52" fill="url(#rdGold)" stroke="#0A2A78" stroke-width="10" stroke-linejoin="round" paint-order="stroke fill">BRILLIANT!</text></svg></div>
  <svg class="rd-spark" aria-hidden="true" width="390" height="120" viewBox="0 0 390 120" style="position: absolute; left: 0; top: ${top - 24}px; pointer-events: none"><path d="M40 60 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4 z" fill="#FFE36B"></path><path d="M350 40 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z" fill="#FFFFFF"></path><path d="M330 96 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z" fill="#FFE36B"></path><path d="M60 14 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3 z" fill="#FFFFFF"></path></svg>`;
const bolBanner = text => `<div class="rd-in" role="status" style="position: absolute; left: 14px; right: 14px; top: 112px; min-height: 58px; padding: 8px 14px 8px 74px; border-radius: 20px; background: linear-gradient(180deg, #FFFFFF, #EAF3FF); box-shadow: 0 5px 0 #0E3A8C, 0 10px 18px rgba(6,24,70,.3); display: flex; align-items: center">
  <div style="position: absolute; left: -4px; top: -12px; width: 72px; height: 72px; border-radius: 36px; overflow: hidden; background: radial-gradient(circle at 40% 30%, #FFFFFF, #FFE58A); box-shadow: 0 0 0 4px #FFC81E, 0 4px 0 4px #A05400">${Character({ who: 'bolu', pose: 'idle', mood: 'happy', framing: 'portrait', size: 72 })}</div>
  <div style="color: #102A5C; font-weight: 900; font-size: 16px; line-height: 1.25">${text}</div></div>`;

function round(bridgeIdx) {
  const p = P(), bandId = p.band, B = E.band(bandId), bridge = S.BRIDGES[bridgeIdx];
  const R = {
    queue: E.buildRound({ bandId, facts: p.facts, lastFirstTry: p.lastFirstTry }),
    i: 0, results: [], startedAt: new Date().toISOString(), missRun: 0,
    stickers: [], faster: [], practise: [], paused: false, busy: false,
  };
  const day = E.today();
  const big = bandId === 'little';
  const lampSize = big ? 22 : bandId === 'builders' ? 17 : 15;

  function lamps(rightNow) {
    return R.queue.map((_, k) => {
      const done = k < R.i || (k === R.i && rightNow), cur = k === R.i && !rightNow;
      return `<div class="${cur ? 'rd-now' : ''}" style="width: ${lampSize}px; height: ${lampSize}px; border-radius: ${lampSize}px; background: ${done ? LAMP_ON : cur ? '#FFFFFF' : 'rgba(16,42,92,.18)'}; box-shadow: inset 0 -2px 0 rgba(0,0,0,.15), 0 0 0 ${big ? 3 : 1.5}px ${cur ? '#FFC81E' : 'transparent'}"></div>`;
    }).join('');
  }
  function setLamps(rightNow) { const l = $('#lamps'); if (l) { l.innerHTML = lamps(rightNow); l.setAttribute('aria-label', `Crossing ${Math.min(R.i + 1, R.queue.length)} of ${R.queue.length}`); } }
  const topBar = `<div style="position: absolute; left: 14px; right: 14px; top: 52px; display: flex; align-items: center; justify-content: space-between">
    <button type="button" data-act="pause" aria-label="Pause" style="width: ${big ? 54 : 50}px; height: ${big ? 54 : 50}px; border: 0; border-radius: 27px; ${glass}; display: flex; align-items: center; justify-content: center; cursor: pointer">${pauseIcon}</button>
    <div id="lamps" role="img" aria-label="Crossing 1 of ${R.queue.length}" style="height: ${big ? 44 : 40}px; padding: 0 12px; border-radius: 22px; ${glass}; display: flex; align-items: center; gap: ${big ? 9 : 6}px">${lamps(false)}</div>
    ${big ? '<div style="width: 54px"></div>' : `<button type="button" data-act="again" aria-label="Hear the question again" style="width: 50px; height: 50px; border: 0; border-radius: 25px; ${glass}; display: flex; align-items: center; justify-content: center; cursor: pointer">${speaker(26)}</button>`}</div>`;

  // Record one answer, keep the fact's memory, and collect what to celebrate at the end.
  function answer(q, { ok, firstTry, help, ms }) {
    R.results.push({ a: q.a, b: q.b, ok, firstTry, ms: Math.min(600000, Math.round(ms)), help });
    const k = E.key(q.a, q.b);
    const { fact, events } = E.recordAnswer({ bandId, fact: p.facts[k], firstTry, ok, ms, help, day });
    p.facts[k] = fact; S.save();
    if (events.includes('sticker')) R.stickers.push(q);
    if (events.includes('faster')) R.faster.push(q);
    if (!(ok && firstTry) && !R.practise.some(x => x.a === q.a && x.b === q.b)) R.practise.push(q);
    R.missRun = ok && firstTry ? 0 : R.missRun + 1;
  }
  function next() {
    if (R.paused) { R.resume = next; return; }
    R.i++;
    if (R.i >= R.queue.length || E.stopOnCheer(R.results, R.queue.length)) return finish();
    if (R.missRun >= 2) { const easy = E.easyFact(bandId, p.facts, R.queue[R.i - 1]); R.queue[R.i] = { a: easy.a, b: easy.b, isNew: false }; R.missRun = 0; }
    R.ask();
  }
  function finish() {
    const st = E.stars(R.results);
    const rate = R.results.filter(x => x.ok && x.firstTry).length / R.results.length;
    const was = p.bridges[bridge.id]?.stars || 0;
    const opened = !was && bridgeIdx + 1 < S.BRIDGES.length && !unlocked(p, bridgeIdx + 1) ? S.BRIDGES[bridgeIdx + 1] : null;
    p.bridges[bridge.id] = { stars: Math.max(was, st) };
    if (opened) p.bridge = opened.id;
    p.stars += st; p.starsEarned += st; p.rounds++; p.lastFirstTry = rate;
    S.save();
    const note = saveRound(st);
    arrival({ stars: st, sticker: R.stickers[0], faster: R.faster.slice(0, 2), practise: R.practise.slice(0, 2), opened, note, bandId });
  }
  function saveRound(st) {
    if (!p.childId || !R.results.length) return null;
    S.syncRecord({ id: S.newId(), childId: p.childId, startedAt: R.startedAt, endedAt: new Date().toISOString(), bridge: bridge.id, ageBand: bandId, stars: st, items: R.results.slice(0, 40) });
    return new Promise(res => S.syncFlush(state => res(state === 'sent' ? 'Saved for your grown-up to see.' : state === 'not_paired' ? 'Saved on this device.' : 'Saved on this device. It will back up next time you are online.')));
  }
  function pause() {
    if (R.paused) return;
    R.paused = true; hush();
    const el = document.createElement('div');
    el.id = 'pause';
    el.innerHTML = `<div class="veil" aria-hidden="true" style="position: absolute; inset: 0; background: rgba(6,24,70,.62)"></div>
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="ps-t" style="position: absolute; left: 0; right: 0; bottom: 0; height: 470px; border-radius: 36px 36px 0 0; background: linear-gradient(180deg, #FFFFFF 0%, #E6F0FF 100%); box-shadow: inset 0 3px 0 #FFFFFF, 0 -10px 30px rgba(6,24,70,.4); padding: 12px 18px 34px; display: flex; flex-direction: column; align-items: center; gap: 6px; color: #102A5C">
      <div aria-hidden="true" style="width: 48px; height: 6px; border-radius: 3px; background: #B9C8DE"></div>
      <div style="margin-top: 2px">${Character({ who: 'bolu', pose: 'wave', mood: 'grin', framing: 'full', size: 120 })}</div>
      <h2 id="ps-t" style="margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 34px; line-height: 1">Take a break?</h2>
      <div style="font-weight: 800; font-size: 17px; color: #3C4F6B">Your crossings are saved.</div>
      <div style="margin-top: auto; align-self: stretch; display: flex; flex-direction: column; gap: 14px">
        ${GameButton({ label: 'Leave the bridge', tone: 'white', size: 'sm', a: 'leave' })}
        ${GameButton({ label: 'KEEP DRIVING', tone: 'green', size: 'lg', icon: 'play', a: 'resume' })}</div></div>`;
    el.style.cssText = 'position: absolute; inset: 0; z-index: 30';
    stage.firstElementChild.appendChild(el);
    el.querySelector('[data-act="resume"]').focus();
  }
  const roundActs = {
    pause,
    resume: () => { $('#pause')?.remove(); R.paused = false; const r = R.resume; R.resume = null; if (r) r(); },
    leave: () => { if (R.results.length) saveRound(E.stars(R.results)); home(); },
  };
  const escKey = e => { if (e.key === 'Escape') { e.preventDefault(); R.paused ? roundActs.resume() : pause(); return true; } return R.paused; };
  // Drive the car post by post; each step lights a post (and can say its number).
  function drive(q, ms, opts, done) {
    for (let k = 1; k <= q.b; k++) later(() => { opts.step(k); }, k * ms);
    later(done, q.b * ms + 250);
  }

  /* ---- 8 to 10: keypad ---- */
  if (bandId === 'masters') {
    let q, input = '', phase = 'ask', tries = 0, t0 = 0, help = 0;
    show(`<div id="scn" style="position: absolute; left: 0; top: 0"></div>
    <div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 352px; height: 14px; background: linear-gradient(180deg, rgba(6,24,70,.5), rgba(6,24,70,0))"></div>
    ${topBar}<div id="ban"></div>
    <svg aria-hidden="true" width="390" height="24" viewBox="0 0 390 24" style="position: absolute; left: 0; top: 286px"><path d="M112 0 V20 M278 0 V20" stroke="#C9D3E3" stroke-width="4" stroke-dasharray="4 3" stroke-linecap="round"></path></svg>
    <div style="position: absolute; left: 22px; right: 22px; top: 302px; height: 118px; border-radius: 26px; background: linear-gradient(180deg, #FFFFFF 0%, #EEF4FC 100%); box-shadow: inset 0 0 0 4px #102A5C, 0 7px 0 #061846, 0 14px 22px rgba(6,24,70,.35); display: flex; align-items: center; justify-content: center; gap: 14px">
      <div aria-hidden="true" style="position: absolute; left: 22px; right: 22px; top: 8px; height: 22px; border-radius: 14px; background: linear-gradient(180deg, rgba(255,255,255,1), rgba(255,255,255,0))"></div>
      <h1 id="qtext" style="position: relative; margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 62px; line-height: 1; padding-top: 6px; color: #102A5C; letter-spacing: 1px"></h1>
      <div id="slot" aria-live="polite" style="position: relative; min-width: 104px; height: 82px; padding: 0 12px; border-radius: 20px; display: flex; align-items: center; justify-content: center"></div></div>
    <div style="position: absolute; left: 16px; top: 506px">${Keypad()}</div>`, BG.round, {
      ...roundActs,
      again: () => speak(`What is ${q.a} times ${q.b}?`),
      key: v => press(v),
    }, e => {
      if (escKey(e)) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); press('back'); }
      else if (e.key === 'Enter') { e.preventDefault(); press('go'); }
      else return;
      const b = stage.querySelector(`[data-key="${/^[0-9]$/.test(e.key) ? e.key : e.key === 'Enter' ? 'go' : 'back'}"]`);
      if (b) { b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 90); }
    });
    const scene = (lit, car, showNums, askFlag = true) => putScene($('#scn'), Scene({ bridge: bridge.scene, table: q.a, posts: q.b, lit, carAt: car, ask: askFlag, showNums, driver: driverOf(p), carColor: p.carColor, zip: true }));
    const slot = () => {
      const right = phase === 'right', reveal = phase === 'reveal', nearly = phase === 'counting' || phase === 'nearly';
      const val = reveal ? String(q.a * q.b) : input || (right ? String(q.a * q.b) : '');
      const el = $('#slot');
      el.style.background = right ? 'linear-gradient(180deg, #B6FF7E, #52D52E 55%, #2DA516)' : reveal ? 'linear-gradient(180deg, #FFF39A, #FFC81E)' : nearly ? '#FFF4D6' : '#FFFFFF';
      el.style.boxShadow = right ? 'inset 0 0 0 3px #1C7410, 0 4px 0 #1C7410' : reveal ? 'inset 0 0 0 3px #A05400, 0 4px 0 #A05400' : 'inset 0 4px 8px rgba(16,42,92,.18), inset 0 0 0 4px #2E9BFF, 0 0 0 5px rgba(46,155,255,.2)';
      el.innerHTML = `<span class="${val ? 'rd-digit' : ''}" style="font-family: 'Lilita One', sans-serif; font-size: 56px; line-height: 1; padding-top: 6px; color: ${right ? '#FFFFFF' : '#102A5C'}; -webkit-text-stroke: ${right ? 6 : 0}px ${right ? '#16620C' : 'transparent'}; paint-order: stroke fill">${val}</span>${!val && !right ? '<span class="rd-caret" aria-hidden="true" style="width: 5px; height: 48px; border-radius: 3px; background: #2E9BFF; margin-left: 4px"></span>' : ''}<span class="sr">${val ? 'Your answer ' + val : 'Type your answer'}</span>`;
    };
    function ask() {
      q = R.queue[R.i]; input = ''; phase = 'ask'; tries = 0; t0 = performance.now();
      help = E.helpLevel(bandId, p.facts[E.key(q.a, q.b)]);
      $('#qtext').textContent = `${q.a} × ${q.b} =`;
      $('#qtext').setAttribute('aria-label', `What is ${q.a} times ${q.b}?`);
      $('#ban').innerHTML = q.isNew ? bolBanner(`New one! ${jumps(q.b)} of ${q.a}.`) : '';
      setLamps(false); scene(help && q.b > 1 ? 1 : 0, 0, false); slot();
    }
    function press(v) {
      if (R.paused || !(phase === 'ask' || phase === 'nearly')) return;
      if (v === 'back') { input = input.slice(0, -1); slot(); return; }
      if (v === 'go') { if (input) check(); return; }
      if (input.length >= 3) return;
      input += v; chime('tap'); slot();
    }
    function check() {
      const ms = performance.now() - t0;
      if (Number(input) === q.a * q.b) {
        answer(q, { ok: true, firstTry: tries === 0, help: tries ? 1 : 0, ms });
        phase = 'right'; chime('right'); speak('Brilliant!');
        $('#ban').innerHTML = brilliant(); slot(); setLamps(true); scene(0, 0, false);
        drive(q, reduced ? 40 : 110, { step: k => scene(k, k, false) }, () => later(next, 800));
      } else if (tries === 0) {
        tries = 1; phase = 'counting'; input = ''; chime('nearly');
        $('#ban').innerHTML = bolBanner(`Nearly! Count ${jumps(q.b)} of ${q.a} with me.`);
        speak(`Nearly! Count ${jumps(q.b)} of ${q.a} with me.`);
        slot(); scene(0, 0, true);
        later(() => drive(q, reduced ? 300 : 650, { step: k => { scene(k, k, true); speak(String(q.a * k)); } }, () => later(() => {
          phase = 'nearly'; scene(0, 0, false); slot();
          $('#ban').innerHTML = bolBanner(`Your turn. What is ${q.a} × ${q.b}?`);
          speak(`Your turn. What is ${q.a} times ${q.b}?`);
        }, 500)), 1600);
      } else {
        answer(q, { ok: false, firstTry: false, help: 2, ms });
        phase = 'reveal'; chime('nearly'); slot(); scene(q.b, q.b, true, false);
        $('#ban').innerHTML = bolBanner(`${q.a} × ${q.b} = ${q.a * q.b}. We'll practise this one again soon.`);
        speak(`${q.a} times ${q.b} is ${q.a * q.b}. We'll practise this one again soon.`);
        later(next, 3400);
      }
    }
    R.ask = ask; ask();
    return;
  }

  /* ---- 6 to 7: number tiles ---- */
  if (bandId === 'builders') {
    let q, phase = 'ask', tries = 0, t0 = 0, help = 0, opts = [];
    const LOOKS = [['linear-gradient(180deg, #8FDBFF, #2E9BFF 55%, #1663D6)', '#0E409A', '#0C3B86'], ['linear-gradient(180deg, #FFF39A, #FFC81E 55%, #F29A00)', '#A05400', '#7E3F00'], ['linear-gradient(180deg, #FFC2E3, #FF6FB5 55%, #D13B85)', '#8A1F55', '#7A1A4A'], ['linear-gradient(180deg, #C9B8FF, #8E6BFF 55%, #5A3FD0)', '#3B2A9C', '#2A1A7A']];
    show(`<div id="scn" style="position: absolute; left: 0; top: 0"></div>${topBar}<div id="ban"></div><div id="hint"></div>
    <svg aria-hidden="true" width="390" height="24" viewBox="0 0 390 24" style="position: absolute; left: 0; top: 286px"><path d="M112 0 V20 M278 0 V20" stroke="#C9D3E3" stroke-width="4" stroke-dasharray="4 3" stroke-linecap="round"></path></svg>
    <div style="position: absolute; left: 22px; right: 22px; top: 302px; height: 124px; border-radius: 26px; background: linear-gradient(180deg, #FFFFFF 0%, #EEF4FC 100%); box-shadow: inset 0 0 0 4px #102A5C, 0 7px 0 #061846; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; color: #102A5C">
      <div id="qwords" style="font-family: 'Lilita One', sans-serif; font-size: 30px; line-height: 1"></div>
      <h1 id="qtext" style="margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 46px; line-height: 1; color: #1663D6"></h1></div>
    <div id="tiles" style="position: absolute; left: 16px; right: 16px; top: 470px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 14px"></div>`, BG.round, {
      ...roundActs,
      again: () => speak(`${jumps(q.b)} of ${q.a}. What is ${q.b} times ${q.a}?`),
      tile: (v, el) => pick(+v, el),
    }, e => { if (escKey(e)) return; });
    const scene = (lit, car, showNums, askFlag = true) => putScene($('#scn'), Scene({ bridge: bridge.scene, table: q.a, posts: q.b, lit, carAt: car, ask: askFlag, showNums, driver: driverOf(p), carColor: p.carColor, zip: false }));
    function ask() {
      q = R.queue[R.i]; phase = 'ask'; tries = 0; t0 = performance.now();
      help = E.helpLevel(bandId, p.facts[E.key(q.a, q.b)]);
      opts = E.choices(bandId, q.a, q.b);
      $('#qwords').textContent = `${jumps(q.b)} of ${q.a}`;
      $('#qtext').textContent = `${q.b} × ${q.a} = ?`;
      $('#ban').innerHTML = '';
      $('#hint').innerHTML = p.rounds === 0 && R.i === 0 ? `<div class="rb-hand" aria-hidden="true" style="position: absolute; left: 286px; top: 196px; width: 48px; height: 54px; pointer-events: none">${hand()}</div>` : '';
      $('#tiles').innerHTML = opts.map((v, k) => { const [fc, base, ink] = LOOKS[k]; return `<button class="rb-t" type="button" data-act="tile" data-arg="${v}" aria-label="${v}" style="height: 150px">
        <span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 8px; bottom: 0; border-radius: 30px; background: ${base}"></span>
        <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 142px; border-radius: 30px; background: ${fc}; box-shadow: inset 0 0 0 3px rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center; overflow: hidden">
          <span aria-hidden="true" style="position: absolute; left: 12%; right: 12%; top: 5px; height: 40%; border-radius: 24px; background: linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,0))"></span>
          <span style="position: relative; font-family: 'Lilita One', sans-serif; font-size: 66px; line-height: 1; padding-top: 6px; color: #FFFFFF; -webkit-text-stroke: 9px ${ink}; paint-order: stroke fill">${v}</span></span></button>`; }).join('');
      setLamps(false); scene(0, 0, help === 2);
      speak(`${jumps(q.b)} of ${q.a}. What is ${q.b} times ${q.a}?`);
    }
    function pick(v, el) {
      if (R.paused || phase !== 'ask') return;
      const ms = performance.now() - t0;
      $('#hint').innerHTML = '';
      if (v === q.a * q.b) {
        answer(q, { ok: true, firstTry: tries === 0, help: tries ? 1 : help === 2 ? 1 : 0, ms });
        phase = 'right'; chime('right'); speak('Brilliant!');
        el.querySelector('.f').style.boxShadow = 'inset 0 0 0 5px #FFFFFF, 0 0 0 6px #52D52E';
        stage.querySelectorAll('.rb-t').forEach(t => { if (t !== el) t.classList.add('tile-off'); });
        $('#ban').innerHTML = brilliant(); setLamps(true);
        drive(q, reduced ? 50 : 160, { step: k => scene(k, k, help === 2) }, () => later(next, 700));
      } else if (tries === 0) {
        tries = 1; phase = 'counting'; chime('nearly');
        el.classList.add('shake'); later(() => el.classList.add('tile-off'), 400);
        $('#ban').innerHTML = bolBanner(`Nearly! Count ${jumps(q.b)} of ${q.a} with me.`);
        speak(`Nearly! Count ${jumps(q.b)} of ${q.a} with me.`);
        later(() => drive(q, reduced ? 300 : 700, { step: k => { scene(k, k, true); speak(String(q.a * k)); } }, () => later(() => {
          phase = 'ask'; scene(0, 0, false);
          $('#ban').innerHTML = bolBanner(`Your turn. What is ${q.b} × ${q.a}?`);
          speak(`Your turn. What is ${q.b} times ${q.a}?`);
        }, 500)), 1600);
      } else {
        answer(q, { ok: false, firstTry: false, help: 2, ms });
        phase = 'reveal'; chime('nearly'); el.classList.add('shake');
        stage.querySelectorAll('.rb-t').forEach(t => { if (+t.dataset.arg === q.a * q.b) t.querySelector('.f').style.boxShadow = 'inset 0 0 0 5px #FFFFFF, 0 0 0 6px #52D52E'; else t.classList.add('tile-off'); });
        scene(q.b, q.b, true, false);
        $('#ban').innerHTML = bolBanner(`${q.b} × ${q.a} = ${q.a * q.b}. We'll practise this one again soon.`);
        speak(`${q.b} times ${q.a} is ${q.a * q.b}. We'll practise this one again soon.`);
        later(next, 3400);
      }
    }
    R.ask = ask; ask();
    return;
  }

  /* ---- 3 to 5: how many cars? ---- */
  let q, phase = 'ask', tries = 0, t0 = 0;
  const COLS = ['#FF4D2E', '#FFB800', '#2E9BFF', '#52D52E', '#FF6FB5', '#1FC2B4'];
  const DOTS = { 1: [[43, 43]], 2: [[27, 27], [59, 59]], 3: [[24, 24], [43, 43], [62, 62]], 4: [[27, 27], [59, 27], [27, 59], [59, 59]], 5: [[24, 24], [62, 24], [43, 43], [24, 62], [62, 62]], 6: [[27, 22], [59, 22], [27, 43], [59, 43], [27, 64], [59, 64]] };
  const DBG = ['#FFE58A', '#BFF0D6', '#CFE3FF'];
  show(`<div id="scn" style="position: absolute; left: 0; top: 0"></div><div id="cars"></div>${topBar}<div id="ban"></div>
  <div style="position: absolute; left: 0; top: 352px">${Character({ who: 'amira', pose: 'point', mood: 'grin', framing: 'full', size: 130 })}</div>
  <div style="position: absolute; left: 132px; right: 14px; top: 376px; border-radius: 26px; background: linear-gradient(180deg, #FFFFFF, #EAF3FF); box-shadow: 0 6px 0 #061846; padding: 16px 14px 16px 20px; display: flex; align-items: center; gap: 12px">
    <h1 id="qtext" style="flex: 1; margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 28px; line-height: 1.05; color: #102A5C">How many cars?</h1>
    <button class="rl-sp" type="button" data-act="again" aria-label="Hear Amira ask again" style="flex: none; width: 70px; height: 70px; border-radius: 35px; border: 0; background: linear-gradient(180deg, #8FDBFF, #2E9BFF 55%, #1663D6); display: flex; align-items: center; justify-content: center; cursor: pointer">${speaker(36, '#FFFFFF')}</button></div>
  <svg aria-hidden="true" width="24" height="22" viewBox="0 0 24 22" style="position: absolute; left: 112px; top: 418px"><path d="M24 0 L0 11 L24 22 Z" fill="#F6FAFF"></path></svg>
  <div id="tiles" style="position: absolute; left: 14px; right: 14px; top: 560px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px"></div>`, BG.round, {
    ...roundActs,
    again: () => speak($('#qtext').textContent),
    tile: (v, el) => pick(+v, el),
  }, e => { if (escKey(e)) return; });
  putScene($('#scn'), Scene({ bridge: bridge.scene, table: 1, posts: 3, lit: 0, carAt: 3, ask: false, showNums: false, driver: 'none', carColor: '#2E9BFF', zip: true }));
  $('#scn .sc-car')?.remove();
  function cars(n) {
    const size = n <= 3 ? 90 : 58, gap = n <= 3 ? 14 : 6, h = Math.round(size * 80 / 120);
    const x0 = Math.round((390 - (n * size + (n - 1) * gap)) / 2);
    $('#cars').innerHTML = Array.from({ length: n }, (_, k) => `<div class="lcar" data-n="${k + 1}" style="position: absolute; left: ${x0 + k * (size + gap)}px; top: ${272 - h}px; width: ${size}px; transition: transform .9s cubic-bezier(.5,0,.6,1) ${k * 0.06}s">${Car({ color: COLS[(R.i + k) % COLS.length], driver: k === 0 ? driverOf(p) : 'none', size })}</div>`).join('');
  }
  function ask() {
    q = R.queue[R.i]; phase = 'ask'; tries = 0; t0 = performance.now();
    const opts = E.choices(bandId, 1, q.b);
    $('#qtext').textContent = 'How many cars?'; $('#ban').innerHTML = '';
    cars(q.b);
    $('#tiles').innerHTML = opts.map((n, k) => `<button class="rl-t" type="button" data-act="tile" data-arg="${n}" aria-label="${n}" style="height: 230px">
      <span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 8px; bottom: 0; border-radius: 30px; background: #8FA6C4"></span>
      <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 222px; border-radius: 30px; background: linear-gradient(180deg, #FFFFFF 0%, #F1F6FC 55%, #DCE7F3 100%); box-shadow: inset 0 0 0 3px #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px">
        <span aria-hidden="true" style="position: relative; width: 86px; height: 86px; border-radius: 22px; background: ${DBG[k % 3]}; box-shadow: inset 0 -4px 0 rgba(16,42,92,.12)">${(DOTS[n] || []).map(([x, y]) => `<span style="position: absolute; left: ${x - 10}px; top: ${y - 10}px; width: 20px; height: 20px; border-radius: 10px; background: #FFFFFF; box-shadow: inset 0 0 0 3px #102A5C"></span>`).join('')}</span>
        <span style="font-family: 'Lilita One', sans-serif; font-size: 52px; line-height: 1; color: #102A5C">${n}</span></span></button>`).join('');
    setLamps(false);
    later(() => speak('How many cars?'), 300);
  }
  function pick(v, el) {
    if (R.paused || phase !== 'ask') return;
    const ms = performance.now() - t0;
    if (v === q.b) {
      answer(q, { ok: true, firstTry: tries === 0, help: tries ? 1 : 0, ms });
      phase = 'right'; chime('right'); speak(`${q.b}! Brilliant!`);
      el.querySelector('.f').style.boxShadow = 'inset 0 0 0 5px #52D52E';
      stage.querySelectorAll('.rl-t').forEach(t => { if (t !== el) t.classList.add('tile-off'); });
      $('#ban').innerHTML = brilliant(110); setLamps(true);
      later(() => stage.querySelectorAll('.lcar').forEach(c => { c.style.transform = 'translateX(460px)'; }), 500);
      later(next, 1900);
    } else if (tries === 0) {
      tries = 1; phase = 'counting'; chime('nearly');
      el.classList.add('shake'); later(() => el.classList.add('tile-off'), 400);
      $('#qtext').textContent = "Let's count together!"; speak("Let's count together!");
      const list = [...stage.querySelectorAll('.lcar')];
      list.forEach((c, k) => later(() => {
        c.classList.add('lit-car');
        c.insertAdjacentHTML('beforeend', `<span class="count-badge" aria-hidden="true" style="position: absolute; left: 50%; top: -40px; margin-left: -18px; width: 36px; height: 36px; border-radius: 18px; background: radial-gradient(circle at 35% 30%, #FFF9CF, #FFC21A 55%, #E07B00); box-shadow: 0 3px 0 #7A3A00; display: flex; align-items: center; justify-content: center; font-family: 'Lilita One', sans-serif; font-size: 22px; color: #FFFFFF; -webkit-text-stroke: 4px #7A3A00; paint-order: stroke fill">${k + 1}</span>`);
        speak(String(k + 1));
      }, 1500 + k * (reduced ? 500 : 900)));
      later(() => { phase = 'ask'; $('#qtext').textContent = 'Your turn! How many cars?'; speak('Your turn! How many cars?'); }, 1700 + list.length * (reduced ? 500 : 900));
    } else {
      answer(q, { ok: false, firstTry: false, help: 2, ms });
      phase = 'reveal'; chime('nearly'); el.classList.add('shake');
      stage.querySelectorAll('.rl-t').forEach(t => { if (+t.dataset.arg === q.b) t.querySelector('.f').style.boxShadow = 'inset 0 0 0 5px #52D52E'; else t.classList.add('tile-off'); });
      $('#qtext').textContent = `There are ${q.b} cars.`; speak(`There are ${q.b} cars. Let's try another one.`);
      later(next, 3000);
    }
  }
  R.ask = ask; ask();
}

/* ---------------- Bridge crossed ---------------- */
function arrival({ stars, sticker, faster, practise, opened, note, bandId }) {
  const p = P();
  const fmt = q => bandId === 'little' ? `${q.b} car${q.b === 1 ? '' : 's'}` : bandId === 'builders' ? `${q.b} × ${q.a}` : `${q.a} × ${q.b}`;
  const starSvg = (k, size, extra) => `<svg class="ar-s ar-s${k + 1}" role="img" aria-label="Star ${k + 1}${k < stars ? '' : ', not yet'}" width="${size}" height="${size}" viewBox="0 0 48 48" style="transform-origin: center; ${extra}${k < stars ? '' : ' opacity: .35; filter: grayscale(1);'}"><path d="M24 3 L30 17 L45 18.5 L33.5 28.5 L37 43 L24 35.5 L11 43 L14.5 28.5 L3 18.5 L18 17 Z" fill="url(#arG)" stroke="#8A4400" stroke-width="3" stroke-linejoin="round"></path><path d="M17 16 L21 10" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".85"></path></svg>`;
  const chipRow = (label, list, green) => list.length ? `<div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
      <span style="font-weight: 900; font-size: 14px; color: #3C4F6B; width: 92px">${label}</span>
      ${list.map(q => `<span style="height: 38px; padding: 0 12px; border-radius: 14px; background: ${green ? 'linear-gradient(180deg, #D9FFC4, #A8F07E); box-shadow: 0 3px 0 #4AAE2A; color: #16620C' : 'linear-gradient(180deg, #FFF6D6, #FFE08A); box-shadow: 0 3px 0 #D49A00; color: #6A3A00'}; display: flex; align-items: center; gap: 6px; font-family: 'Lilita One', sans-serif; font-size: 20px">${green ? '<svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16"><path d="M7 1 L13 8 H9 V15 H5 V8 H1 Z" fill="#16620C"></path></svg>' : ''}${fmt(q)}</span>`).join('')}</div>` : '';
  const top = sticker ? `<div style="display: flex; align-items: center; gap: 14px">
      <div role="img" aria-label="New sticker: ${fmt(sticker)}" style="width: 78px; height: 78px; flex: none; border-radius: 39px; background: radial-gradient(circle at 35% 30%, #FFF9CF, #FFC21A 55%, #E07B00); box-shadow: 0 0 0 5px #FFFFFF, 0 0 0 7px #E3D8FF, 0 6px 0 7px #6B55F0; display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(-6deg)">
        <span style="font-family: 'Lilita One', sans-serif; font-size: 32px; line-height: 1; color: #FFFFFF; -webkit-text-stroke: 5px #7A3A00; paint-order: stroke fill">${sticker.a * sticker.b}</span>
        <span style="font-weight: 900; font-size: 12px; color: #5A2A00">${fmt(sticker)}</span></div>
      <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: 'Lilita One', sans-serif; font-size: 24px; line-height: 1.1">New sticker!</span>
        <span style="font-weight: 800; font-size: 15px; color: #3C4F6B">${bandId === 'little' ? fmt(sticker) : `${fmt(sticker)} = ${sticker.a * sticker.b}`} goes in your book.</span></div></div>`
    : `<div style="display: flex; align-items: center; gap: 14px">${starIcon(56)}<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: 'Lilita One', sans-serif; font-size: 24px; line-height: 1.1">+${stars} star${stars === 1 ? '' : 's'}</span>
        <span style="font-weight: 800; font-size: 15px; color: #3C4F6B">Spend stars on paint in the garage.</span></div></div>`;
  show(`<div aria-hidden="true" style="position: absolute; left: -255px; top: -260px; width: 900px; height: 900px; -webkit-mask-image: radial-gradient(circle, #000 0%, transparent 58%); mask-image: radial-gradient(circle, #000 0%, transparent 58%)"><div class="ar-rays" style="width: 900px; height: 900px; background: repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,214,90,.32) 0deg 8deg, rgba(255,214,90,0) 8deg 20deg)"></div></div>
  <svg aria-hidden="true" width="390" height="844" viewBox="0 0 390 844" style="position: absolute; left: 0; top: 0"><rect x="40" y="70" width="10" height="16" rx="2" fill="#FF5A36" transform="rotate(25 45 78)"></rect><rect x="330" y="60" width="10" height="16" rx="2" fill="#52D52E" transform="rotate(-30 335 68)"></rect><rect x="24" y="250" width="9" height="14" rx="2" fill="#2E9BFF" transform="rotate(40 28 257)"></rect><rect x="356" y="240" width="9" height="14" rx="2" fill="#FFC81E" transform="rotate(-15 360 247)"></rect><circle cx="300" cy="190" r="5" fill="#FF7AB8"></circle><circle cx="80" cy="170" r="4" fill="#7FE3FF"></circle></svg>
  <svg aria-hidden="true" width="0" height="0" style="position: absolute"><defs><linearGradient id="arG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8C2"></stop><stop offset=".45" stop-color="#FFD43B"></stop><stop offset="1" stop-color="#FF9500"></stop></linearGradient></defs></svg>
  <div style="position: absolute; left: 0; right: 0; top: 62px; display: flex; justify-content: center; align-items: flex-end">${starSvg(0, 96, 'margin-right: -6px; margin-bottom: -6px;')}${starSvg(1, 132, '')}${starSvg(2, 96, 'margin-left: -6px; margin-bottom: -6px;')}</div>
  <h1 class="sr">Bridge crossed! ${stars} star${stars === 1 ? '' : 's'}.</h1>
  <svg aria-hidden="true" width="390" height="70" viewBox="0 0 390 70" style="position: absolute; left: 0; top: 196px"><defs><linearGradient id="arRib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A66"></stop><stop offset="1" stop-color="#E0341A"></stop></linearGradient></defs>
    <path d="M22 18 L56 14 L56 58 L22 54 L34 36 Z" fill="#A8240F"></path><path d="M368 18 L334 14 L334 58 L368 54 L356 36 Z" fill="#A8240F"></path><path d="M44 10 Q195 -6 346 10 L346 54 Q195 38 44 54 Z" fill="url(#arRib)" stroke="#7A1A0A" stroke-width="3"></path><path d="M58 16 Q195 2 332 16" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".45"></path>
    <text x="195" y="42" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="30" letter-spacing="1" fill="#FFFFFF" stroke="#7A1A0A" stroke-width="6" stroke-linejoin="round" paint-order="stroke fill">BRIDGE CROSSED!</text></svg>
  <div style="position: absolute; left: 30px; top: 270px">${Character({ who: castOrDefault(p.avatar, 'ada'), pose: 'cheer', mood: 'grin', framing: 'full', size: 136 })}</div>
  <div style="position: absolute; left: 222px; top: 270px">${Character({ who: 'bolu', pose: 'cheer', mood: 'grin', framing: 'full', size: 136 })}</div>
  <div class="ar-in" style="position: absolute; left: 16px; right: 16px; top: 456px; border-radius: 26px; background: linear-gradient(180deg, #FFFFFF, #EEF0FF); box-shadow: 0 6px 0 #140C4A, 0 14px 24px rgba(10,6,40,.4); color: #102A5C; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
    ${top}${chipRow('Got faster', faster, true)}${chipRow('Bolu helps next', practise, false)}
    ${opened ? `<div style="font-weight: 900; font-size: 15px; color: #1663D6">${opened.name} is open now!</div>` : ''}</div>
  <p id="snote" role="status" style="position: absolute; left: 16px; right: 16px; bottom: 128px; margin: 0; text-align: center; font-weight: 800; font-size: 14px; color: #E3DCFF"></p>
  <div style="position: absolute; left: 16px; right: 16px; bottom: 34px; display: flex; gap: 12px; align-items: flex-end">
    <div style="width: 132px; flex: none">${GameButton({ label: 'GARAGE', tone: 'blue', size: 'md', a: 'garage' })}</div>
    <div style="flex: 1">${GameButton({ label: 'NEXT', tone: 'green', size: 'lg', icon: 'play', a: 'next', aria: 'Next bridge' })}</div></div>`,
  BG.purple, { garage: () => garage(), next: () => home() });
  chime('win');
  later(() => speak(`Bridge crossed! You got ${stars} star${stars === 1 ? '' : 's'}.`), 500);
  if (note) note.then(t => { const n = $('#snote'); if (n) n.textContent = t; });
}

/* ---------------- Garage ---------------- */
function garage(tab = 'paint') {
  const p = P();
  const owned = hex => p.paints.includes(hex);
  const swatches = () => tab === 'paint' ? S.PAINTS.map(c => {
    const sel = p.carColor === c.hex, locked = !owned(c.hex);
    return `<button class="gg-sw" type="button" data-act="paint" data-arg="${c.hex}" aria-label="${c.name}${sel ? ', chosen' : ''}${locked ? `, costs ${c.cost} stars` : ''}" aria-pressed="${sel}" style="height: 72px">
      <span class="f" style="position: absolute; left: 6px; right: 6px; top: 0; height: 62px; border-radius: 31px; background: radial-gradient(circle at 35% 30%, ${c.l}, ${c.hex} 55%, ${c.d}); box-shadow: ${sel ? '0 0 0 4px #FFFFFF, 0 0 0 7px #FFC81E, 0 5px 0 7px #A05400' : locked ? '0 5px 0 rgba(6,12,50,.6), inset 0 0 0 40px rgba(20,28,85,.35)' : '0 5px 0 rgba(6,12,50,.6)'}; display: flex; align-items: center; justify-content: center"><span aria-hidden="true" style="position: absolute; left: 14px; top: 8px; width: 24px; height: 12px; border-radius: 8px; background: rgba(255,255,255,.65)"></span></span>
      ${locked ? `<span style="position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); height: 26px; padding: 0 8px 0 4px; border-radius: 13px; background: linear-gradient(180deg, #FFF39A, #FFC81E); box-shadow: 0 2px 0 #A05400; display: flex; align-items: center; gap: 2px; font-family: 'Lilita One', sans-serif; font-size: 15px; color: #6A3A00; white-space: nowrap"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="${STAR}" fill="#FFFFFF" stroke="#9A4A00" stroke-width="2"></path></svg>${c.cost}</span>` : ''}</button>`;
  }).join('') : S.HORNS.map(h => `<button class="gg-sw" type="button" data-act="horn" data-arg="${h.id}" aria-label="${h.name} horn${p.horn === h.id ? ', chosen' : ''}" aria-pressed="${p.horn === h.id}" style="height: 72px">
      <span class="f" style="position: absolute; left: 0; right: 0; top: 0; height: 62px; border-radius: 26px; background: ${p.horn === h.id ? 'linear-gradient(180deg, #FFF39A, #FFC81E 55%, #F29A00)' : 'linear-gradient(180deg, #FFFFFF, #DCE7F3)'}; box-shadow: 0 5px 0 rgba(6,12,50,.6); display: flex; align-items: center; justify-content: center; font-family: 'Lilita One', sans-serif; font-size: 20px; color: #102A5C">${h.name}</span></button>`).join('');
  show(`<div aria-hidden="true" style="position: absolute; left: 75px; top: 0; width: 240px; height: 420px; background: linear-gradient(180deg, rgba(255,250,210,.55), rgba(255,250,210,0)); clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%)"></div>
  <svg aria-hidden="true" width="390" height="844" viewBox="0 0 390 844" style="position: absolute; left: 0; top: 0"><defs><linearGradient id="ggTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4ECFF"></stop><stop offset="1" stop-color="#9FB2E8"></stop></linearGradient><linearGradient id="ggSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A6FC0"></stop><stop offset="1" stop-color="#2C3A80"></stop></linearGradient></defs>
    <path d="M0 470 L390 470 L390 844 L0 844 Z" fill="#1A2468" opacity=".6"></path><ellipse cx="195" cy="404" rx="150" ry="38" fill="url(#ggSide)"></ellipse><ellipse cx="195" cy="390" rx="150" ry="38" fill="url(#ggTop)"></ellipse><ellipse cx="195" cy="390" rx="132" ry="31" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".7"></ellipse>
    <circle cx="70" cy="398" r="4" fill="#FFE36B"></circle><circle cx="130" cy="420" r="4" fill="#FFE36B"></circle><circle cx="195" cy="428" r="4" fill="#FFE36B"></circle><circle cx="260" cy="420" r="4" fill="#FFE36B"></circle><circle cx="320" cy="398" r="4" fill="#FFE36B"></circle></svg>
  <div style="position: absolute; left: 14px; right: 14px; top: 52px; display: flex; align-items: center; justify-content: space-between; color: #FFFFFF">
    <button type="button" data-act="back" aria-label="Back to the map" style="width: 50px; height: 50px; border: 0; border-radius: 25px; background: rgba(255,255,255,.75); box-shadow: inset 0 0 0 2px #FFFFFF, 0 4px 0 rgba(6,12,50,.5); display: flex; align-items: center; justify-content: center; cursor: pointer">${backArrow}</button>
    <h1 style="margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 34px; -webkit-text-stroke: 7px #0A1446; paint-order: stroke fill; text-shadow: 0 4px 0 #0A1446">GARAGE</h1>
    <div role="img" aria-label="${p.stars} stars" style="height: 40px; padding: 0 12px 0 6px; border-radius: 20px; background: rgba(6,12,50,.55); box-shadow: inset 0 0 0 2px rgba(255,255,255,.35); display: flex; align-items: center; gap: 4px; font-family: 'Lilita One', sans-serif; font-size: 22px; -webkit-text-stroke: 4px #0A1446; paint-order: stroke fill">${starIcon(32)}${p.stars}</div></div>
  <div style="position: absolute; left: 75px; top: 236px">${Car({ color: p.carColor, driver: driverOf(p), size: 240 })}</div>
  <button type="button" data-act="beep" aria-label="Beep the horn" style="position: absolute; right: 16px; top: 172px; width: 70px; height: 76px; border: 0; padding: 0; background: transparent; cursor: pointer; color: #FFFFFF">
    <span style="position: absolute; left: 0; right: 0; top: 6px; bottom: 0; border-radius: 35px; background: #952010"></span>
    <span style="position: absolute; left: 0; right: 0; top: 0; height: 70px; border-radius: 35px; background: linear-gradient(180deg, #FFAE8E, #FF5A36 55%, #DD3216); box-shadow: inset 0 0 0 2.5px rgba(255,255,255,.45); display: flex; flex-direction: column; align-items: center; justify-content: center"><svg aria-hidden="true" width="34" height="30" viewBox="0 0 24 22"><path d="M2 9 V13 H5 L13 19 V3 L5 9 Z" fill="#FFFFFF" stroke="#7C1A0A" stroke-width="1.8" stroke-linejoin="round"></path><path d="M16 7 L21 4 M16 15 L21 18 M17 11 H23" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"></path></svg>
    <span style="font-family: 'Lilita One', sans-serif; font-size: 14px; -webkit-text-stroke: 3px #7C1A0A; paint-order: stroke fill">BEEP</span></span></button>
  <div style="position: absolute; left: 0; right: 0; top: 446px; bottom: 0; border-radius: 34px 34px 0 0; background: linear-gradient(180deg, #2B3BA8, #1A2470); box-shadow: inset 0 3px 0 rgba(255,255,255,.25); padding: 14px 16px 0; display: flex; flex-direction: column; gap: 12px">
    <div role="tablist" aria-label="Customise" style="padding: 4px; border-radius: 20px; background: rgba(6,12,50,.45); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px">
      ${[['paint', 'Paint'], ['horns', 'Horns']].map(([id, l]) => `<button class="gg-tab" type="button" role="tab" data-act="tab" data-arg="${id}" aria-selected="${tab === id}" style="height: 38px; border: 0; border-radius: 16px; background: transparent; font-family: 'Lilita One', sans-serif; font-size: 18px; color: #DCE4FF; cursor: pointer">${l}</button>`).join('')}</div>
    <div role="tabpanel" style="display: grid; grid-template-columns: repeat(${tab === 'paint' ? 4 : 3}, minmax(0, 1fr)); gap: 12px 10px">${swatches()}</div>
    <div style="font-weight: 800; font-size: 14px; color: #C7D2FF; text-align: center">Stars come from crossing bridges. No money here.</div>
    <div style="margin-top: auto; padding-bottom: 24px">${GameButton({ label: 'DRIVE!', tone: 'green', size: 'lg', icon: 'play', a: 'drive', aria: 'Drive to the next bridge' })}</div></div>`,
  BG.garage, {
    back: () => home(), drive: () => round(nextBridge(p)), beep: () => horn(p.horn),
    tab: t => garage(t),
    horn: id => { p.horn = id; S.save(); horn(id); garage('horns'); },
    paint: hex => {
      const c = S.PAINTS.find(x => x.hex === hex);
      if (!owned(hex)) {
        if (p.stars < c.cost) { const need = c.cost - p.stars; toast(`You need ${need} more star${need === 1 ? '' : 's'}. Cross bridges to earn them!`); speak(`You need ${need} more stars.`); return; }
        p.stars -= c.cost; p.paints.push(hex); chime('unlock');
        later(() => toast(`${c.name} paint unlocked!`), 50);
      } else chime('tap');
      p.carColor = hex; S.save(); garage('paint');
    },
  });
}

/* ---------------- Sticker book ---------------- */
function stickers(sel) {
  const p = P(), bandId = p.band, B = E.band(bandId);
  const tables = B.ladder ? [1] : B.tables.slice().sort((x, y) => x - y);
  if (sel === undefined) {
    const list = E.curriculum(bandId), stage0 = E.activeStage(bandId, p.facts);
    sel = B.ladder ? 1 : list.find(x => x.stage === stage0)?.a ?? tables[0];
  }
  const maxN = B.ladder ? B.ladder.flat().length : B.maxN;
  const LOOKS = [['radial-gradient(circle at 35% 30%, #FFF9CF, #FFC21A 55%, #E07B00)', '#7A3A00'], ['radial-gradient(circle at 35% 30%, #D9FFC4, #52D52E 55%, #2DA516)', '#16620C'], ['radial-gradient(circle at 35% 30%, #CFEFFF, #2E9BFF 55%, #1663D6)', '#0C3B86'], ['radial-gradient(circle at 35% 30%, #FFD6E9, #FF6FB5 55%, #D13B85)', '#7A1A4A'], ['radial-gradient(circle at 35% 30%, #E3DCFF, #8E6BFF 55%, #5A3FD0)', '#2A1A7A']];
  const done = t => Array.from({ length: maxN }, (_, i) => p.facts[E.key(t, i + 1)]?.sticker).every(Boolean);
  const got = Array.from({ length: maxN }, (_, i) => !!p.facts[E.key(sel, i + 1)]?.sticker);
  const slots = got.map((g, i) => {
    const n = i + 1, lk = LOOKS[n % LOOKS.length], big = String(sel * n), small = B.ladder ? `${n} car${n > 1 ? 's' : ''}` : `${sel} × ${n}`;
    return `<div role="img" aria-label="${g ? `Sticker: ${B.ladder ? small : `${sel} times ${n} is ${sel * n}`}` : `Empty spot for ${B.ladder ? small : `${sel} times ${n}`}`}" style="height: ${maxN > 9 ? 104 : 112}px; position: relative">
      ${g ? `<div style="position: absolute; inset: 2px; border-radius: 30px; background: #FFFFFF; box-shadow: 0 5px 10px rgba(16,42,92,.25); transform: rotate(${((n % 3) - 1) * 4}deg); display: flex; align-items: center; justify-content: center">
        <div style="width: calc(100% - 12px); height: calc(100% - 12px); border-radius: 24px; background: ${lk[0]}; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px">
          <div aria-hidden="true" style="position: absolute; left: -20%; top: -30%; width: 70%; height: 80%; border-radius: 50%; background: rgba(255,255,255,.35); transform: rotate(-20deg)"></div>
          <div style="position: relative; font-family: 'Lilita One', sans-serif; font-size: 40px; line-height: 1; color: #FFFFFF; -webkit-text-stroke: 6px ${lk[1]}; paint-order: stroke fill">${big}</div>
          <div style="position: relative; font-weight: 900; font-size: 14px; color: ${lk[1]}">${small}</div></div></div>`
      : `<div style="position: absolute; inset: 4px; border-radius: 26px; background: #EFE3C8; box-shadow: inset 0 3px 6px rgba(120,90,40,.35), inset 0 -2px 0 rgba(255,255,255,.7); display: flex; align-items: center; justify-content: center"><span style="font-family: 'Lilita One', sans-serif; font-size: 22px; color: #6B5A3A">${small}</span></div>`}</div>`;
  }).join('');
  show(`<div style="position: absolute; left: 14px; right: 14px; top: 52px; display: flex; align-items: center; gap: 12px; color: #FFFFFF">
    <button type="button" data-act="back" aria-label="Back to the map" style="width: 50px; height: 50px; flex: none; border: 0; border-radius: 25px; background: rgba(255,255,255,.8); box-shadow: inset 0 0 0 2px #FFFFFF, 0 4px 0 rgba(10,6,40,.5); display: flex; align-items: center; justify-content: center; cursor: pointer">${backArrow}</button>
    <h1 style="flex: 1; margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 30px; -webkit-text-stroke: 7px #140C4A; paint-order: stroke fill; text-shadow: 0 4px 0 #140C4A">STICKER BOOK</h1></div>
  <div role="tablist" aria-label="Times tables" class="scroll-x" style="position: absolute; left: 0; right: 0; top: 118px; display: flex; gap: 8px; padding: 0 14px 6px">
    ${tables.map(t => { const s = t === sel, d = done(t); return `<button class="sb-tab" type="button" role="tab" data-act="tab" data-arg="${t}" aria-selected="${s}" style="height: 48px; min-width: 60px; padding: 0 14px; border-radius: 18px; background: ${s ? 'linear-gradient(180deg, #FFF39A, #FFC81E 55%, #F29A00)' : d ? 'linear-gradient(180deg, #FFFFFF, #E3DCFF)' : 'rgba(255,255,255,.16)'}; box-shadow: ${s ? '0 4px 0 #A05400' : d ? '0 4px 0 #3B2A9C' : 'inset 0 0 0 2px rgba(255,255,255,.3)'}; color: ${s ? '#6A3A00' : d ? '#2A1A7A' : '#FFFFFF'}; font-family: 'Lilita One', sans-serif; font-size: 20px">${B.ladder ? 'Counting' : t + 's'}</button>`; }).join('')}</div>
  <div role="tabpanel" style="position: absolute; left: 12px; right: 12px; top: 184px; bottom: 30px; border-radius: 28px; background: linear-gradient(180deg, #FFFBF0, #F6ECD6); box-shadow: 0 8px 0 #140C4A, 0 16px 28px rgba(10,6,40,.45); padding: 18px 18px 18px 34px; color: #102A5C">
    <div aria-hidden="true" style="position: absolute; left: 10px; top: 24px; bottom: 24px; width: 14px; display: flex; flex-direction: column; justify-content: space-between">${'<div style="width: 14px; height: 14px; border-radius: 7px; background: radial-gradient(circle at 35% 30%, #FFFFFF, #B9C3D6 60%, #6E7C98)"></div>'.repeat(12)}</div>
    <div style="display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 14px">
      <h2 style="margin: 0; font-family: 'Lilita One', sans-serif; font-weight: 400; font-size: 28px; line-height: 1">${B.ladder ? 'Counting page' : `The ${sel}s page`}</h2>
      <div style="height: 30px; padding: 0 12px; border-radius: 15px; background: linear-gradient(180deg, #FFF39A, #FFC81E); box-shadow: 0 3px 0 #A05400; display: flex; align-items: center; font-family: 'Lilita One', sans-serif; font-size: 17px; color: #6A3A00">${got.filter(Boolean).length} of ${maxN}</div></div>
    <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: ${maxN > 9 ? 10 : 14}px 12px">${slots}</div>
    ${got.some(Boolean) ? '' : `<p style="margin: 16px 0 0; font-weight: 800; font-size: 15px; color: #6B5A3A; text-align: center">Get a fact right first time twice to win its sticker.</p>`}</div>`,
  BG.book, { back: () => home(), tab: t => stickers(+t) });
  stage.querySelector('[aria-selected="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

// Start: the splash, then who's playing. Signed-out pages and the grown-ups' area are unchanged.
if (!S.storageWorks) {
  show(`<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 30px; text-align: center; color: #FFFFFF"><h1 style="${titleStyle(30)}">Turn on storage</h1><p style="font-weight: 800; font-size: 17px; line-height: 1.5">This browser is blocking storage, so the game can't remember players. Try another browser, or leave private browsing.</p></div>`, BG.sky);
} else splash();
