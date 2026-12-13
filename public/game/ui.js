// Shared pieces from the design canvas: game button, keypad, icons, bridge badges.
import { Character } from './art.js';
import { CAST } from './store.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const act = (a, arg) => a ? ` data-act="${esc(a)}"${arg !== undefined ? ` data-arg="${esc(arg)}"` : ''}` : '';

const TONES = {
  green: { top: '#B6FF7E', mid: '#52D52E', bot: '#2DA516', base: '#1C7410', ink: '#16620C', text: '#FFFFFF', sw: 6 },
  blue: { top: '#8FDBFF', mid: '#2E9BFF', bot: '#1663D6', base: '#0E409A', ink: '#0C3B86', text: '#FFFFFF', sw: 6 },
  gold: { top: '#FFF39A', mid: '#FFC81E', bot: '#F29A00', base: '#A05400', ink: '#7E3F00', text: '#FFFFFF', sw: 6 },
  red: { top: '#FFAE8E', mid: '#FF5A36', bot: '#DD3216', base: '#952010', ink: '#7C1A0A', text: '#FFFFFF', sw: 6 },
  white: { top: '#FFFFFF', mid: '#F2F7FD', bot: '#DCE7F3', base: '#92A8C4', ink: '#102A5C', text: '#102A5C', sw: 0 },
};
export function GameButton({ label = 'PLAY', tone = 'green', size = 'lg', icon = 'none', a, arg, aria, id, disabled }) {
  const t = TONES[tone] || TONES.green;
  const [h, fs, iconS] = { lg: [84, 34, 30], md: [64, 26, 24], sm: [52, 20, 20] }[size] || [84, 34, 30];
  const r = Math.round(h / 2);
  const ic = icon === 'play'
    ? `<svg aria-hidden="true" width="${iconS}" height="${iconS}" viewBox="0 0 24 24" style="position: relative"><path d="M7 4 L20 12 L7 20 Z" fill="#FFFFFF" stroke="${t.ink}" stroke-width="2.6" stroke-linejoin="round"></path></svg>`
    : icon === 'star' ? `<svg aria-hidden="true" width="${iconS}" height="${iconS}" viewBox="0 0 24 24" style="position: relative"><path d="${STAR}" fill="#FFE36B" stroke="${t.ink}" stroke-width="2" stroke-linejoin="round"></path></svg>` : '';
  return `<button type="button" class="gb"${id ? ` id="${id}"` : ''}${act(a, arg)} aria-label="${esc(aria || label)}"${disabled ? ' disabled' : ''} style="position: relative; display: block; height: ${h}px">
    <span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 7px; bottom: -1px; border-radius: ${r}px; background: ${t.base}; box-shadow: 0 8px 14px rgba(6,24,70,.28)"></span>
    <span class="gb-body" style="position: absolute; left: 0; right: 0; top: 0; height: ${h - 7}px; border-radius: ${r}px; background: linear-gradient(180deg, ${t.top} 0%, ${t.mid} 52%, ${t.bot} 100%); box-shadow: inset 0 0 0 2.5px rgba(255,255,255,.35), inset 0 -5px 0 rgba(0,0,0,.12); display: flex; align-items: center; justify-content: center; gap: 10px; overflow: hidden">
      <span aria-hidden="true" style="position: absolute; left: 8%; right: 8%; top: 4px; height: 42%; border-radius: ${r}px; background: linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,.08))"></span>
      ${ic}<span style="position: relative; font-family: 'Lilita One', sans-serif; font-size: ${fs}px; line-height: 1; padding-top: 3px; letter-spacing: .5px; color: ${t.text}; -webkit-text-stroke: ${t.sw}px ${t.ink}; paint-order: stroke fill">${esc(label)}</span>
    </span>
  </button>`;
}

export function Keypad() {
  const order = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'go'];
  return `<div style="width: 358px; height: 300px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 66px; gap: 11px 10px">${order.map(v => {
    const back = v === 'back', go = v === 'go';
    const face = go ? 'linear-gradient(180deg, #B6FF7E 0%, #52D52E 55%, #2DA516 100%)' : back ? 'linear-gradient(180deg, #CFEFFF 0%, #8CCBF5 100%)' : 'linear-gradient(180deg, #FFFFFF 0%, #F1F6FC 55%, #DCE7F3 100%)';
    const base = go ? '#1C7410' : back ? '#3F7FC0' : '#8FA6C4';
    const inner = back
      ? '<svg aria-hidden="true" width="34" height="26" viewBox="0 0 30 24" fill="#FFFFFF" stroke="#0C3B86" stroke-width="2.4" stroke-linejoin="round" style="position: relative"><path d="M9 3 H26 a2 2 0 0 1 2 2 V19 a2 2 0 0 1 -2 2 H9 L2 12 Z"></path><path d="M14 8 L21 16 M21 8 L14 16" stroke-linecap="round"></path></svg>'
      : `<span style="position: relative; font-family: 'Lilita One', sans-serif; font-size: ${go ? 32 : 36}px; line-height: 1; padding-top: 3px; color: ${go ? '#FFFFFF' : '#102A5C'}; -webkit-text-stroke: ${go ? 6 : 0}px ${go ? '#16620C' : 'transparent'}; paint-order: stroke fill">${go ? 'GO' : v}</span>`;
    return `<button class="kp" type="button" data-act="key" data-arg="${v}" data-key="${v}" aria-label="${back ? 'Delete last digit' : go ? 'Go, check my answer' : v}">
      <span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 6px; bottom: 0; border-radius: 20px; background: ${base}"></span>
      <span class="kp-face" style="position: absolute; left: 0; right: 0; top: 0; height: 60px; border-radius: 20px; background: ${face}; box-shadow: inset 0 0 0 2px rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center; overflow: hidden">
        <span aria-hidden="true" style="position: absolute; left: 10%; right: 10%; top: 3px; height: 40%; border-radius: 16px; background: linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,0))"></span>${inner}
      </span></button>`;
  }).join('')}</div>`;
}

export const STAR = 'M12 2 L15 9 L22 9.5 L16.5 14 L18.5 21 L12 17 L5.5 21 L7.5 14 L2 9.5 L9 9 Z';
export const starIcon = (s = 24, extra = '') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"${extra}><path d="${STAR}" fill="#FFD43B" stroke="#9A4A00" stroke-width="1.6" stroke-linejoin="round"></path></svg>`;
export const speaker = (s = 26, c = '#102A5C') => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9 H8 L13 5 V19 L8 15 H4 Z" fill="${c}"></path><path d="M16.5 8.5 Q19 12 16.5 15.5"></path><path d="M19 6 Q23 12 19 18"></path></svg>`;
export const lock = (w = 20, h = 22, c = '#0E3A8C') => `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 24 26"><rect x="4" y="11" width="16" height="13" rx="3" fill="${c}"></rect><path d="M7.5 11 V8 a4.5 4.5 0 0 1 9 0 V11" fill="none" stroke="${c}" stroke-width="2.8"></path></svg>`;
export const backArrow = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#102A5C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 L8 12 L15 19"></path></svg>';
export const pauseIcon = '<svg aria-hidden="true" width="20" height="22" viewBox="0 0 20 22"><rect x="3" y="2" width="5" height="18" rx="2.5" fill="#102A5C"></rect><rect x="12" y="2" width="5" height="18" rx="2.5" fill="#102A5C"></rect></svg>';
export const hand = (w = 48, h = 54) => `<svg width="${w}" height="${h}" viewBox="0 0 44 48"><path d="M14 46 L10 30 Q8 24 13 23 L16 24 L16 8 Q16 4 20 4 Q24 4 24 8 L24 20 L34 22 Q40 23 39 30 L36 46 Z" fill="#FFFFFF" stroke="#102A5C" stroke-width="2.6" stroke-linejoin="round"></path></svg>`;

// A child's face for buttons and cards. Cast members are drawn; other avatars get their initial.
const RINGS = [['#FFE58A', '#FFC81E', '#A05400'], ['#BFF0D6', '#52D52E', '#1C7410'], ['#C8F3EE', '#2E9BFF', '#0E409A'], ['#FFD6E9', '#FF6FB5', '#8A1F55'], ['#E3DCFF', '#8E6BFF', '#3B2A9C']];
export const ringFor = name => RINGS[[...String(name)].reduce((s, c) => s + c.charCodeAt(0), 0) % RINGS.length];
export function face(avatar, size, name = '') {
  if (CAST.includes(avatar)) return Character({ who: avatar, pose: 'idle', mood: 'grin', framing: 'portrait', size });
  const [bg, ring] = ringFor(name || avatar);
  return `<span aria-hidden="true" style="display: flex; width: ${size}px; height: ${size}px; align-items: center; justify-content: center; background: ${bg}; font-family: 'Lilita One', sans-serif; font-size: ${Math.round(size * 0.5)}px; color: #FFFFFF; -webkit-text-stroke: ${Math.max(3, Math.round(size / 14))}px ${ring}; paint-order: stroke fill">${esc((name || '?').trim().charAt(0).toUpperCase())}</span>`;
}
export const castOrDefault = (avatar, fallback = 'ada') => CAST.includes(avatar) ? avatar : fallback;

// Small bridge pictures for the map.
export function bridgeBadge(scene, w = 64, h = 44) {
  const s = {
    tower: '<rect width="64" height="30" fill="#9FD6FF"></rect><rect y="30" width="64" height="14" fill="#3C9BE0"></rect><rect x="20" y="10" width="24" height="4" fill="#2E7BE6"></rect><rect x="10" y="10" width="10" height="24" fill="#CFC6B2"></rect><rect x="44" y="10" width="10" height="24" fill="#CFC6B2"></rect><path d="M10 10 L15 3 L20 10 Z M44 10 L49 3 L54 10 Z" fill="#2A5BB5"></path><rect y="28" width="64" height="5" fill="#46557A"></rect>',
    golden: '<rect width="64" height="30" fill="#9ED8FF"></rect><rect y="30" width="64" height="14" fill="#2F9CF0"></rect><path d="M14 6 Q32 40 50 6" fill="none" stroke="#F2542D" stroke-width="2"></path><rect x="11" y="4" width="6" height="30" fill="#F2542D"></rect><rect x="47" y="4" width="6" height="30" fill="#F2542D"></rect><rect y="28" width="64" height="5" fill="#7A3A22"></rect>',
    london: '<rect width="64" height="27" fill="#B3D8F7"></rect><path d="M44 27 L49 5 L54 27 Z" fill="#9DB4CF"></path><rect y="27" width="64" height="17" fill="#3E7FBC"></rect><rect x="13" y="28" width="8" height="12" rx="2" fill="#E2DACB"></rect><rect x="41" y="28" width="8" height="12" rx="2" fill="#E2DACB"></rect><rect y="23" width="64" height="5" fill="#59627A"></rect>',
    mainland: '<rect width="64" height="30" fill="#FFBE76"></rect><circle cx="48" cy="12" r="6" fill="#FFE6BC"></circle><rect y="30" width="64" height="14" fill="#26B0AA"></rect><path d="M0 24 Q32 20 64 24" fill="none" stroke="#4A5268" stroke-width="5"></path><path d="M8 25 V36 M20 23 V36 M32 22 V36 M44 23 V36 M56 25 V36" stroke="#9AA3AE" stroke-width="3"></path>',
    october: '<rect width="64" height="30" fill="#FFD58E"></rect><path d="M6 18 h6 v12 h-6 Z M50 14 h8 v16 h-8 Z" fill="#E2BC86"></path><rect y="30" width="64" height="14" fill="#36A8CC"></rect><rect y="24" width="64" height="5" fill="#5D5146"></rect><path d="M14 29 V38 M32 29 V38 M50 29 V38" stroke="#D29A55" stroke-width="4"></path>',
  }[scene] || '';
  return `<svg aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 64 44">${s}</svg>`;
}
