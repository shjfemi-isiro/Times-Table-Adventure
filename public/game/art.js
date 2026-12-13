// Generated from the "Bridge Crossing game redesign" canvas components (Character, Car, Scene).
// The drawing logic is the design's own; only the template syntax was turned into plain JavaScript.
/* eslint-disable */
const esc = x => typeof x === 'string' ? x.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) : x;
class DCLogic { constructor(props) { this.props = props || {}; this.state = {}; } }

class CharacterLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.uid = 'ch' + Math.random().toString(36).slice(2, 8);
  }
  renderVals() {
    var P = this.props;
    function hx(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    function mix(h, t, a) { var c = hx(h), d = hx(t); return '#' + c.map(function (v, i) { var n = Math.round(v + (d[i] - v) * a); return ('0' + n.toString(16)).slice(-2); }).join(''); }
    var cast = {
      bolu:  { name: 'Bolu, bridge engineer', skin: '#6B3F26', skinL: '#94603F', skinD: '#4A2918', hair: '#1B120D', iris: '#3B2314', top: '#2D4FA8', bottom: '#2E3A55', shoe: '#7A4A22', style: 'short', beard: 1, hat: 1, vest: '#FF8A1F', sleeves: 'long', legs: 'long' },
      amira: { name: 'Amira, bridge engineer', skin: '#B98055', skinL: '#D9A274', skinD: '#8F5D3A', hair: '#2A1A12', iris: '#4A2E1B', top: '#7C5CD6', bottom: '#3B3F63', shoe: '#4B3A2F', style: 'hijab', hat: 1, vest: '#FFB020', sleeves: 'long', legs: 'long' },
      ada:   { name: 'Ada', skin: '#7A4A2E', skinL: '#A26A47', skinD: '#573220', hair: '#20140F', iris: '#3A2315', top: '#FFC531', bottom: '#3C6FD1', shoe: '#FF6FB5', style: 'puffs', tie: '#FF6FB5', sleeves: 'short', legs: 'shorts' },
      tobi:  { name: 'Tobi', skin: '#A06A46', skinL: '#C38C64', skinD: '#7C4E31', hair: '#24170F', iris: '#3F2716', top: '#2FAE76', bottom: '#5C6678', shoe: '#F4F7FB', style: 'curly', hood: 1, sleeves: 'long', legs: 'long' },
      mei:   { name: 'Mei', skin: '#F1C9A5', skinL: '#FBE3CC', skinD: '#D6A47E', hair: '#1B1A24', iris: '#3A2618', top: '#FF5A5F', bottom: '#2F5DA8', shoe: '#FFC531', style: 'bob', glasses: '#E0344B', dungs: 1, sleeves: 'short', legs: 'shorts' },
      leo:   { name: 'Leo', skin: '#F5D0B5', skinL: '#FEE6D6', skinD: '#DDAA8C', hair: '#C65A26', iris: '#3E8C7A', top: '#3FA9F5', bottom: '#C9A46A', shoe: '#E23E57', style: 'sweep', freckles: 1, stripes: 1, sleeves: 'short', legs: 'shorts' },
      priya: { name: 'Priya', skin: '#C48A5E', skinL: '#DEA97F', skinD: '#9D6741', hair: '#22150E', iris: '#3A2315', top: '#8E5BD9', bottom: '#FF8A3D', shoe: '#F4F7FB', style: 'braid', tie: '#FFC531', sleeves: 'long', legs: 'long' },
      sam:   { name: 'Sam, who uses a wheelchair', skin: '#E2B48F', skinL: '#F3CFB1', skinD: '#C08C66', hair: '#6B4A2E', iris: '#4B6B3A', top: '#13B5A8', bottom: '#3D5A8C', shoe: '#F4F7FB', style: 'wavy', chair: 1, sleeves: 'short', legs: 'long' }
    };
    var who = cast[P.who] ? P.who : 'bolu';
    var c = cast[who];
    var pose = P.pose || 'wave';
    var mood = P.mood || 'grin';
    var portrait = P.framing === 'portrait';
    var on = function (b) { return b ? 'inline' : 'none'; };
    var p = {
      skin: c.skin, skinL: c.skinL, skinD: c.skinD, iris: c.iris,
      hair: c.hair, hairL: mix(c.hair, '#FFFFFF', .22), brow: c.style === 'hijab' ? '#2A1A12' : c.hair,
      top: c.top, topL: mix(c.top, '#FFFFFF', .28), topD: mix(c.top, '#000000', .25),
      bottom: c.bottom, shoe: c.shoe, vest: c.vest || 'none', tie: c.tie || '#FFC531', glasses: c.glasses || '#000000'
    };
    p.armCol = c.sleeves === 'long' ? c.top : 'url(#' + this.uid + 'skin)';
    p.legCol = c.legs === 'shorts' ? 'url(#' + this.uid + 'skin)' : c.bottom;

    var R = Math.PI / 180;
    function step(x, y, ang, len, side) { return [x + side * Math.sin(ang * R) * len, y + Math.cos(ang * R) * len]; }
    var armPoses = { idle: [[10, 8], [10, 8]], wave: [[10, 8], [118, 52]], cheer: [[148, 18], [148, 18]], point: [[10, 8], [84, 4]], hips: [[38, -96], [38, -96]] };
    var ap = armPoses[pose] || armPoses.idle;
    function arm(sx, sy, a, side) {
      var e = step(sx, sy, a[0], 28, side), w = step(e[0], e[1], a[0] + a[1], 26, side);
      var mid = [sx + (e[0] - sx) * .55, sy + (e[1] - sy) * .55];
      return {
        path: 'M' + sx + ' ' + sy + ' L' + e[0].toFixed(1) + ' ' + e[1].toFixed(1) + ' L' + w[0].toFixed(1) + ' ' + w[1].toFixed(1),
        sleeve: 'M' + sx + ' ' + sy + ' L' + mid[0].toFixed(1) + ' ' + mid[1].toFixed(1),
        hand: { x: +w[0].toFixed(1), y: +w[1].toFixed(1), tx: +(w[0] - side * 5).toFixed(1), ty: +(w[1] - 3).toFixed(1) }
      };
    }
    var aL = arm(72, 124, ap[0], -1), aR = arm(128, 124, ap[1], 1);
    var hop = pose === 'cheer';
    var lp = hop ? [22, -44] : [5, -3];
    function leg(hxp, side) {
      var k = step(hxp, 184, lp[0], 31, side), a = step(k[0], k[1], lp[0] + lp[1], 31, side);
      var mid = [hxp + (k[0] - hxp) * .6, 184 + (k[1] - 184) * .6];
      return {
        path: 'M' + hxp + ' 184 L' + k[0].toFixed(1) + ' ' + k[1].toFixed(1) + ' L' + a[0].toFixed(1) + ' ' + a[1].toFixed(1),
        short: 'M' + hxp + ' 184 L' + mid[0].toFixed(1) + ' ' + mid[1].toFixed(1),
        shoe: { x: +(a[0] + side * 4).toFixed(1), y: +(a[1] + 5).toFixed(1), sx: +(a[0] + side * 4 - 12).toFixed(1), sy: +(a[1] + 8).toFixed(1) }
      };
    }
    var chair = !!c.chair;
    var lL = leg(88, -1), lR = leg(112, 1);
    var shoeL = chair ? { x: 86, y: 240, sx: 74, sy: 243 } : lL.shoe;
    var shoeR = chair ? { x: 114, y: 240, sx: 102, sy: 243 } : lR.shoe;

    var look = mood === 'think' ? [2.5, -2.5] : [0, .5];
    var eye = { lx: 84 + look[0], rx: 116 + look[0], y: 80 + look[1], lhx: 86.5 + look[0], rhx: 118.5 + look[0], hy: 77 + look[1] };
    var browL = mood === 'think' ? 'M75 63 Q84 60 93 64' : (mood === 'wow' ? 'M75 60 Q84 55 93 60' : 'M75 64 Q84 59 93 63');
    var browR = mood === 'think' ? 'M107 60 Q116 54 125 59' : (mood === 'wow' ? 'M107 60 Q116 55 125 60' : 'M107 63 Q116 59 125 64');

    var style = c.style;
    var w = P.size ?? 220;
    var vb = portrait ? '28 0 144 144' : '0 0 220 286';
    if (!portrait) vb = '-10 -6 220 286';
    var h = portrait ? w : Math.round(w * 286 / 220);
    return {
      u: this.uid, p: p, vb: vb, w: w, h: h,
      label: c.name + (pose === 'wave' ? ', waving' : pose === 'cheer' ? ', cheering' : pose === 'point' ? ', pointing' : ''),
      full: on(!portrait), shadowRx: chair ? 60 : 46,
      chair: on(chair && !portrait), standLegs: on(!chair && !portrait),
      legL: lL.path, legR: lR.path, shortL: lL.short, shortR: lR.short, shorts: on(c.legs === 'shorts'),
      shoeL: shoeL, shoeR: shoeR,
      armL: aL.path, armR: aR.path, sleeveL: aL.sleeve, sleeveR: aR.sleeve, handL: aL.hand, handR: aR.hand,
      shortSleeve: on(c.sleeves === 'short'),
      neck: on(style !== 'hijab'), collarSkin: on(style !== 'hijab' && !c.hood),
      stripes: on(!!c.stripes), dungs: on(!!c.dungs), vest: on(!!c.vest), pocket: on(!!c.hood), hood: on(!!c.hood),
      hijab: on(style === 'hijab'), bob: on(style === 'bob'), braidBack: on(style === 'braid'), braid: on(style === 'braid'),
      puffs: on(style === 'puffs'), curly: on(style === 'curly'), sweep: on(style === 'sweep'), wavy: on(style === 'wavy'),
      cap: on(style === 'short' || style === 'puffs' || style === 'curly' || style === 'sweep' || style === 'wavy'),
      ears: on(style !== 'hijab' && style !== 'bob'),
      faceRx: style === 'hijab' ? 38 : 44, faceRy: style === 'hijab' ? 42 : 42,
      beard: on(!!c.beard), hat: on(!!c.hat), glasses: on(!!c.glasses), freckles: on(!!c.freckles),
      eye: eye, browL: browL, browR: browR,
      mSmile: on(mood === 'happy'), mGrin: on(mood === 'grin'), mThink: on(mood === 'think'), mWow: on(mood === 'wow')
    };
  }
}
export function Character(props) {
  const v = new CharacterLogic(props).renderVals();
  return `<div style="width: ${esc(v.w)}px; height: ${esc(v.h)}px; font-family: 'Nunito', system-ui, sans-serif; color: #102A5C">
  <svg role="img" aria-label="${esc(v.label)}" width="${esc(v.w)}" height="${esc(v.h)}" viewBox="${esc(v.vb)}" style="display: block; overflow: visible">
    <defs>
      <radialGradient id="${esc(v.u)}skin" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="${esc(v.p.skinL)}"></stop><stop offset=".55" stop-color="${esc(v.p.skin)}"></stop><stop offset="1" stop-color="${esc(v.p.skinD)}"></stop></radialGradient>
      <linearGradient id="${esc(v.u)}top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.p.topL)}"></stop><stop offset=".5" stop-color="${esc(v.p.top)}"></stop><stop offset="1" stop-color="${esc(v.p.topD)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${esc(v.p.hairL)}"></stop><stop offset="1" stop-color="${esc(v.p.hair)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}hat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF08A"></stop><stop offset=".5" stop-color="#FFC81E"></stop><stop offset="1" stop-color="#E49A00"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}hij" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FD0C8"></stop><stop offset="1" stop-color="#0E8580"></stop></linearGradient>
      <clipPath id="${esc(v.u)}torso"><path d="M70 128 Q70 115 85 113 L115 113 Q130 115 130 128 L134 186 Q134 194 126 194 L74 194 Q66 194 66 186 Z"></path></clipPath>
    </defs>

    <ellipse cx="100" cy="255" rx="${esc(v.shadowRx)}" ry="6" fill="#0A1E4A" opacity=".18" display="${esc(v.full)}"></ellipse>

    <g display="${esc(v.chair)}">
      <rect x="66" y="116" width="68" height="78" rx="12" fill="#2457C5"></rect>
      <rect x="70" y="120" width="60" height="6" rx="3" fill="#5C8BEA"></rect>
    </g>
    <path d="M50 72 Q50 16 100 14 Q150 16 150 72 L152 116 Q152 152 128 152 L72 152 Q48 152 48 116 Z" fill="url(#${esc(v.u)}hij)" display="${esc(v.hijab)}"></path>
    <path d="M48 78 Q46 18 100 16 Q154 18 152 78 L152 108 Q152 116 144 116 L56 116 Q48 116 48 108 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.bob)}"></path>
    <path d="M54 80 Q50 20 100 18 Q150 20 146 80 L146 104 Q100 112 54 104 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.braidBack)}"></path>

    <g display="${esc(v.standLegs)}">
      <path d="${esc(v.legL)}" fill="none" stroke="${esc(v.p.legCol)}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"></path>
      <path d="${esc(v.legR)}" fill="none" stroke="${esc(v.p.legCol)}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"></path>
      <path d="${esc(v.shortL)}" fill="none" stroke="${esc(v.p.bottom)}" stroke-width="21" stroke-linecap="round" display="${esc(v.shorts)}"></path>
      <path d="${esc(v.shortR)}" fill="none" stroke="${esc(v.p.bottom)}" stroke-width="21" stroke-linecap="round" display="${esc(v.shorts)}"></path>
    </g>
    <g display="${esc(v.chair)}">
      <rect x="64" y="182" width="72" height="16" rx="8" fill="#1D3F8F"></rect>
      <path d="M88 190 V200 L90 234 M112 190 V200 L110 234" fill="none" stroke="${esc(v.p.bottom)}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"></path>
      <rect x="72" y="244" width="56" height="7" rx="3.5" fill="#2B3550"></rect>
    </g>
    <ellipse cx="${esc(v.shoeL.x)}" cy="${esc(v.shoeL.y)}" rx="13" ry="7.5" fill="${esc(v.p.shoe)}" stroke="#0A1E4A" stroke-opacity=".25" stroke-width="1.5" display="${esc(v.full)}"></ellipse>
    <ellipse cx="${esc(v.shoeR.x)}" cy="${esc(v.shoeR.y)}" rx="13" ry="7.5" fill="${esc(v.p.shoe)}" stroke="#0A1E4A" stroke-opacity=".25" stroke-width="1.5" display="${esc(v.full)}"></ellipse>
    <rect x="${esc(v.shoeL.sx)}" y="${esc(v.shoeL.sy)}" width="24" height="3" rx="1.5" fill="#FFFFFF" opacity=".8" display="${esc(v.full)}"></rect>
    <rect x="${esc(v.shoeR.sx)}" y="${esc(v.shoeR.sy)}" width="24" height="3" rx="1.5" fill="#FFFFFF" opacity=".8" display="${esc(v.full)}"></rect>

    <rect x="90" y="102" width="20" height="18" rx="6" fill="${esc(v.p.skinD)}" display="${esc(v.neck)}"></rect>
    <path d="M70 128 Q70 115 85 113 L115 113 Q130 115 130 128 L134 186 Q134 194 126 194 L74 194 Q66 194 66 186 Z" fill="url(#${esc(v.u)}top)"></path>
    <g clip-path="url(#${esc(v.u)}torso)">
      <rect x="60" y="134" width="80" height="7" fill="#FFFFFF" opacity=".9" display="${esc(v.stripes)}"></rect>
      <rect x="60" y="152" width="80" height="7" fill="#FFFFFF" opacity=".9" display="${esc(v.stripes)}"></rect>
      <rect x="60" y="170" width="80" height="7" fill="#FFFFFF" opacity=".9" display="${esc(v.stripes)}"></rect>
      <g display="${esc(v.dungs)}">
        <rect x="80" y="146" width="40" height="50" rx="6" fill="${esc(v.p.bottom)}"></rect>
        <path d="M82 148 L76 114 M118 148 L124 114" stroke="${esc(v.p.bottom)}" stroke-width="7" stroke-linecap="round"></path>
        <circle cx="86" cy="152" r="2.6" fill="#FFC531"></circle><circle cx="114" cy="152" r="2.6" fill="#FFC531"></circle>
        <rect x="90" y="162" width="20" height="12" rx="3" fill="#FFFFFF" opacity=".2"></rect>
      </g>
      <g display="${esc(v.vest)}">
        <path d="M60 110 L95 110 L95 200 L60 200 Z" fill="${esc(v.p.vest)}"></path>
        <path d="M105 110 L140 110 L140 200 L105 200 Z" fill="${esc(v.p.vest)}"></path>
        <rect x="60" y="156" width="35" height="7" fill="#EEF3FA"></rect><rect x="105" y="156" width="35" height="7" fill="#EEF3FA"></rect>
        <rect x="60" y="172" width="35" height="7" fill="#EEF3FA"></rect><rect x="105" y="172" width="35" height="7" fill="#EEF3FA"></rect>
        <rect x="60" y="157" width="35" height="2" fill="#FFFFFF"></rect><rect x="105" y="157" width="35" height="2" fill="#FFFFFF"></rect>
      </g>
      <rect x="84" y="168" width="32" height="18" rx="7" fill="#000000" opacity=".12" display="${esc(v.pocket)}"></rect>
      <rect x="60" y="186" width="80" height="10" fill="#000000" opacity=".14"></rect>
      <ellipse cx="86" cy="130" rx="12" ry="6" fill="#FFFFFF" opacity=".22"></ellipse>
    </g>
    <path d="M86 113 Q100 126 114 113" fill="${esc(v.p.skinD)}" display="${esc(v.collarSkin)}"></path>
    <path d="M74 116 Q100 138 126 116 Q120 106 100 106 Q80 106 74 116 Z" fill="${esc(v.p.topD)}" display="${esc(v.hood)}"></path>
    <path d="M94 124 V138 M106 124 V138" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" display="${esc(v.hood)}"></path>

    <path d="${esc(v.armL)}" fill="none" stroke="${esc(v.p.armCol)}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"></path>
    <path d="${esc(v.armR)}" fill="none" stroke="${esc(v.p.armCol)}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"></path>
    <path d="${esc(v.sleeveL)}" fill="none" stroke="url(#${esc(v.u)}top)" stroke-width="17" stroke-linecap="round" display="${esc(v.shortSleeve)}"></path>
    <path d="${esc(v.sleeveR)}" fill="none" stroke="url(#${esc(v.u)}top)" stroke-width="17" stroke-linecap="round" display="${esc(v.shortSleeve)}"></path>
    <path d="${esc(v.sleeveL)}" fill="none" stroke="${esc(v.p.vest)}" stroke-width="17" stroke-linecap="round" display="${esc(v.vest)}"></path>
    <path d="${esc(v.sleeveR)}" fill="none" stroke="${esc(v.p.vest)}" stroke-width="17" stroke-linecap="round" display="${esc(v.vest)}"></path>
    <circle cx="${esc(v.handL.x)}" cy="${esc(v.handL.y)}" r="7.5" fill="url(#${esc(v.u)}skin)"></circle>
    <circle cx="${esc(v.handL.tx)}" cy="${esc(v.handL.ty)}" r="3.4" fill="${esc(v.p.skin)}"></circle>
    <circle cx="${esc(v.handR.x)}" cy="${esc(v.handR.y)}" r="7.5" fill="url(#${esc(v.u)}skin)"></circle>
    <circle cx="${esc(v.handR.tx)}" cy="${esc(v.handR.ty)}" r="3.4" fill="${esc(v.p.skin)}"></circle>

    <g display="${esc(v.braid)}">
      <ellipse cx="133" cy="112" rx="7" ry="8.5" fill="url(#${esc(v.u)}hair)"></ellipse>
      <ellipse cx="136" cy="126" rx="7" ry="8.5" fill="url(#${esc(v.u)}hair)"></ellipse>
      <ellipse cx="138" cy="140" rx="6.5" ry="8" fill="url(#${esc(v.u)}hair)"></ellipse>
      <ellipse cx="139" cy="153" rx="6" ry="7.5" fill="url(#${esc(v.u)}hair)"></ellipse>
      <circle cx="139" cy="163" r="4" fill="${esc(v.p.tie)}"></circle>
      <path d="M135 166 Q139 178 143 166 Z" fill="url(#${esc(v.u)}hair)"></path>
    </g>

    <g display="${esc(v.puffs)}">
      <circle cx="58" cy="34" r="27" fill="url(#${esc(v.u)}hair)"></circle>
      <circle cx="142" cy="34" r="27" fill="url(#${esc(v.u)}hair)"></circle>
      <ellipse cx="50" cy="24" rx="9" ry="6" fill="#FFFFFF" opacity=".12"></ellipse>
      <ellipse cx="134" cy="24" rx="9" ry="6" fill="#FFFFFF" opacity=".12"></ellipse>
      <rect x="70" y="44" width="12" height="7" rx="3.5" fill="${esc(v.p.tie)}" transform="rotate(-35 76 47)"></rect>
      <rect x="118" y="44" width="12" height="7" rx="3.5" fill="${esc(v.p.tie)}" transform="rotate(35 124 47)"></rect>
    </g>

    <g display="${esc(v.ears)}">
      <circle cx="57" cy="80" r="9" fill="${esc(v.p.skin)}"></circle><circle cx="57.5" cy="80" r="4.5" fill="${esc(v.p.skinD)}"></circle>
      <circle cx="143" cy="80" r="9" fill="${esc(v.p.skin)}"></circle><circle cx="142.5" cy="80" r="4.5" fill="${esc(v.p.skinD)}"></circle>
    </g>
    <ellipse cx="100" cy="72" rx="${esc(v.faceRx)}" ry="${esc(v.faceRy)}" fill="url(#${esc(v.u)}skin)"></ellipse>
    <ellipse cx="100" cy="72" rx="40" ry="44" fill="none" stroke="#0B746F" stroke-width="4" display="${esc(v.hijab)}"></ellipse>
    <ellipse cx="84" cy="44" rx="15" ry="8" fill="#FFFFFF" opacity=".2"></ellipse>

    <path d="M62 84 Q64 120 100 124 Q136 120 138 84 Q134 104 118 108 Q100 115 82 108 Q66 104 62 84 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.beard)}"></path>

    <path d="M56 70 Q54 22 100 20 Q146 22 144 70 Q140 52 124 46 Q100 56 76 46 Q60 52 56 70 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.cap)}"></path>
    <g display="${esc(v.curly)}">
      <circle cx="62" cy="54" r="13" fill="url(#${esc(v.u)}hair)"></circle><circle cx="74" cy="36" r="14" fill="url(#${esc(v.u)}hair)"></circle>
      <circle cx="92" cy="27" r="14" fill="url(#${esc(v.u)}hair)"></circle><circle cx="110" cy="26" r="14" fill="url(#${esc(v.u)}hair)"></circle>
      <circle cx="127" cy="34" r="14" fill="url(#${esc(v.u)}hair)"></circle><circle cx="139" cy="52" r="13" fill="url(#${esc(v.u)}hair)"></circle>
      <circle cx="84" cy="42" r="10" fill="url(#${esc(v.u)}hair)"></circle><circle cx="116" cy="40" r="10" fill="url(#${esc(v.u)}hair)"></circle>
    </g>
    <path d="M58 62 Q60 22 100 22 Q140 22 142 62 L142 64 Q100 54 58 64 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.bob)}"></path>
    <path d="M58 64 Q66 40 104 38 Q126 40 118 52 Q96 46 80 60 Q70 64 58 64 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.sweep)}"></path>
    <path d="M66 50 Q80 36 96 40 Q88 46 84 56 Z M104 40 Q122 34 134 50 Q120 46 110 52 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.wavy)}"></path>
    <path d="M58 66 Q60 24 100 22 L100 48 Q80 46 58 66 Z M142 66 Q140 24 100 22 L100 48 Q120 46 142 66 Z" fill="url(#${esc(v.u)}hair)" display="${esc(v.braid)}"></path>

    <path d="${esc(v.browL)}" fill="none" stroke="${esc(v.p.brow)}" stroke-width="3.6" stroke-linecap="round"></path>
    <path d="${esc(v.browR)}" fill="none" stroke="${esc(v.p.brow)}" stroke-width="3.6" stroke-linecap="round"></path>
    <ellipse cx="84" cy="80" rx="9" ry="10.5" fill="#FFFFFF"></ellipse>
    <ellipse cx="116" cy="80" rx="9" ry="10.5" fill="#FFFFFF"></ellipse>
    <circle cx="${esc(v.eye.lx)}" cy="${esc(v.eye.y)}" r="6.3" fill="${esc(v.p.iris)}"></circle>
    <circle cx="${esc(v.eye.rx)}" cy="${esc(v.eye.y)}" r="6.3" fill="${esc(v.p.iris)}"></circle>
    <circle cx="${esc(v.eye.lx)}" cy="${esc(v.eye.y)}" r="3.3" fill="#0E0B0A"></circle>
    <circle cx="${esc(v.eye.rx)}" cy="${esc(v.eye.y)}" r="3.3" fill="#0E0B0A"></circle>
    <circle cx="${esc(v.eye.lhx)}" cy="${esc(v.eye.hy)}" r="2.2" fill="#FFFFFF"></circle>
    <circle cx="${esc(v.eye.rhx)}" cy="${esc(v.eye.hy)}" r="2.2" fill="#FFFFFF"></circle>
    <g display="${esc(v.glasses)}" fill="#FFFFFF" fill-opacity=".12" stroke="${esc(v.p.glasses)}" stroke-width="3">
      <circle cx="84" cy="80" r="13"></circle><circle cx="116" cy="80" r="13"></circle><path d="M97 79 Q100 76 103 79" fill="none"></path>
    </g>
    <path d="M97 90 Q100 94 103 90" fill="none" stroke="${esc(v.p.skinD)}" stroke-width="3" stroke-linecap="round"></path>
    <circle cx="70" cy="96" r="7" fill="#FF7A8A" opacity=".32"></circle>
    <circle cx="130" cy="96" r="7" fill="#FF7A8A" opacity=".32"></circle>
    <g display="${esc(v.freckles)}" fill="#C9845F"><circle cx="70" cy="92" r="1.5"></circle><circle cx="75" cy="96" r="1.5"></circle><circle cx="68" cy="98" r="1.3"></circle><circle cx="130" cy="92" r="1.5"></circle><circle cx="125" cy="96" r="1.5"></circle><circle cx="132" cy="98" r="1.3"></circle></g>

    <path d="M88 101 Q100 111 112 101" fill="none" stroke="#5A2218" stroke-width="3.4" stroke-linecap="round" display="${esc(v.mSmile)}"></path>
    <g display="${esc(v.mGrin)}">
      <path d="M85 99 Q100 120 115 99 Z" fill="#5A1A16"></path>
      <path d="M87 100 L113 100 L111 104 L89 104 Z" fill="#FFFFFF"></path>
      <path d="M92 112 Q100 107 108 112 Q100 117 92 112 Z" fill="#FF7E86"></path>
    </g>
    <ellipse cx="102" cy="104" rx="4.5" ry="5" fill="#5A1A16" display="${esc(v.mThink)}"></ellipse>
    <ellipse cx="100" cy="105" rx="7" ry="8.5" fill="#5A1A16" display="${esc(v.mWow)}"></ellipse>

    <g display="${esc(v.hat)}">
      <path d="M52 56 Q54 10 100 8 Q146 10 148 56 Z" fill="url(#${esc(v.u)}hat)"></path>
      <path d="M92 10 Q100 8 108 10 L108 54 L92 54 Z" fill="#FFE36B" opacity=".9"></path>
      <rect x="42" y="50" width="116" height="13" rx="6.5" fill="#E8A400"></rect>
      <rect x="46" y="51" width="108" height="4" rx="2" fill="#FFF3A6" opacity=".8"></rect>
      <ellipse cx="74" cy="26" rx="11" ry="6" fill="#FFFFFF" opacity=".45"></ellipse>
    </g>

    <g display="${esc(v.chair)}">
      <ellipse cx="50" cy="206" rx="14" ry="46" fill="none" stroke="#24304D" stroke-width="7"></ellipse>
      <ellipse cx="50" cy="206" rx="9" ry="39" fill="none" stroke="#C9D3E0" stroke-width="2.5"></ellipse>
      <ellipse cx="150" cy="206" rx="14" ry="46" fill="none" stroke="#24304D" stroke-width="7"></ellipse>
      <ellipse cx="150" cy="206" rx="9" ry="39" fill="none" stroke="#C9D3E0" stroke-width="2.5"></ellipse>
      <circle cx="50" cy="206" r="5" fill="#5C8BEA"></circle><circle cx="150" cy="206" r="5" fill="#5C8BEA"></circle>
      <circle cx="74" cy="254" r="5" fill="#24304D"></circle><circle cx="126" cy="254" r="5" fill="#24304D"></circle>
    </g>
  </svg>
</div>`;
}

class CarLogic extends DCLogic {
  constructor(props) { super(props); this.uid = 'car' + Math.random().toString(36).slice(2, 8); }
  renderVals() {
    var P = this.props;
    function hx(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    function mix(h, t, a) { var c = hx(h), d = hx(t); return '#' + c.map(function (v, i) { var n = Math.round(v + (d[i] - v) * a); return ('0' + n.toString(16)).slice(-2); }).join(''); }
    var color = P.color || '#FF4D2E';
    var w = P.size ?? 240, h = Math.round(w * 80 / 120), k = w / 120;
    var driver = P.driver || 'ada';
    return {
      u: this.uid, w: w, h: h, color: color, light: mix(color, '#FFFFFF', .45), dark: mix(color, '#000000', .35),
      hasDriver: driver !== 'none', driver: driver,
      ds: Math.round(40 * k), dl: Math.round(43 * k), dt: Math.round(4 * k),
      label: driver !== 'none' ? 'Toy car driven by ' + driver.charAt(0).toUpperCase() + driver.slice(1) : 'Toy car'
    };
  }
}
export function Car(props) {
  const v = new CarLogic(props).renderVals();
  return `<div style="width: ${esc(v.w)}px; height: ${esc(v.h)}px; position: relative; font-family: 'Nunito', system-ui, sans-serif; color: #102A5C">
  <svg aria-hidden="true" width="${esc(v.w)}" height="${esc(v.h)}" viewBox="0 0 120 80" style="position: absolute; left: 0; top: 0; overflow: visible">
    <defs>
      <radialGradient id="${esc(v.u)}sh"><stop offset="0" stop-color="#061846" stop-opacity=".45"></stop><stop offset="1" stop-color="#061846" stop-opacity="0"></stop></radialGradient>
      <radialGradient id="${esc(v.u)}lamp"><stop offset="0" stop-color="#FFF8C8" stop-opacity=".95"></stop><stop offset="1" stop-color="#FFE36B" stop-opacity="0"></stop></radialGradient>
    </defs>
    <ellipse cx="60" cy="74" rx="56" ry="7" fill="url(#${esc(v.u)}sh)"></ellipse>
    <ellipse cx="118" cy="47" rx="16" ry="11" fill="url(#${esc(v.u)}lamp)"></ellipse>
    <path d="M46 40 Q64 30 84 38 L84 50 L46 50 Z" fill="#1D2A48"></path>
  </svg>

  ${(v.hasDriver) ? `
    <div style="position: absolute; left: ${esc(v.dl)}px; top: ${esc(v.dt)}px; width: ${esc(v.ds)}px; height: ${esc(v.ds)}px">
      ${Character({ who: v.driver, pose: "idle", mood: "grin", framing: "portrait", size: v.ds })}
    </div>
  ` : ''}

  <svg role="img" aria-label="${esc(v.label)}" width="${esc(v.w)}" height="${esc(v.h)}" viewBox="0 0 120 80" style="position: absolute; left: 0; top: 0; overflow: visible">
    <defs>
      <linearGradient id="${esc(v.u)}body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.light)}"></stop><stop offset=".45" stop-color="${esc(v.color)}"></stop><stop offset="1" stop-color="${esc(v.dark)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9FAFF" stop-opacity=".95"></stop><stop offset="1" stop-color="#7FCBF2" stop-opacity=".75"></stop></linearGradient>
      <radialGradient id="${esc(v.u)}rim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset=".6" stop-color="#C9D3E0"></stop><stop offset="1" stop-color="#7D8AA0"></stop></radialGradient>
    </defs>
    <path d="M86 40 L94 16 Q95 14 97 14 L99 14 L92 40 Z" fill="url(#${esc(v.u)}glass)" stroke="#1D2A48" stroke-width="1.6" stroke-linejoin="round"></path>
    <path d="M95 18 L90 34" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".9"></path>
    <path d="M6 52 Q5 36 20 35 L42 35 Q46 35 48 40 L84 40 Q88 35 96 35 L104 37 Q116 39 116 52 L116 59 Q116 65 109 65 L14 65 Q6 65 6 59 Z" fill="url(#${esc(v.u)}body)" stroke="${esc(v.dark)}" stroke-width="1.4" stroke-linejoin="round"></path>
    <path d="M12 41 Q16 38 38 38" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".7"></path>
    <path d="M90 39 Q104 38 110 43" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".6"></path>
    <path d="M10 58 L112 58" stroke="${esc(v.dark)}" stroke-width="5" opacity=".45" stroke-linecap="round"></path>
    <path d="M52 44 Q52 56 60 58 M64 44 L64 56" fill="none" stroke="${esc(v.dark)}" stroke-width="1.4" opacity=".6"></path>
    <rect x="66" y="47" width="8" height="2.6" rx="1.3" fill="#FFFFFF" opacity=".75"></rect>
    <ellipse cx="111" cy="47" rx="4.5" ry="5" fill="#FFF6C2" stroke="#C99A00" stroke-width="1"></ellipse>
    <ellipse cx="110" cy="45.5" rx="1.6" ry="1.8" fill="#FFFFFF"></ellipse>
    <rect x="5.5" y="43" width="4.5" height="8" rx="2" fill="#FF3B3B"></rect>
    <g>
      <circle cx="30" cy="62" r="13" fill="#1B2033"></circle>
      <circle cx="30" cy="62" r="7.6" fill="url(#${esc(v.u)}rim)"></circle>
      <circle cx="30" cy="62" r="2.8" fill="${esc(v.color)}"></circle>
      <path d="M21 55 A12 12 0 0 1 36 51" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".35" stroke-linecap="round"></path>
      <circle cx="92" cy="62" r="13" fill="#1B2033"></circle>
      <circle cx="92" cy="62" r="7.6" fill="url(#${esc(v.u)}rim)"></circle>
      <circle cx="92" cy="62" r="2.8" fill="${esc(v.color)}"></circle>
      <path d="M83 55 A12 12 0 0 1 98 51" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".35" stroke-linecap="round"></path>
    </g>
  </svg>
</div>`;
}

class SceneLogic extends DCLogic {
  constructor(props) { super(props); this.uid = 'sc' + Math.random().toString(36).slice(2, 8); }
  renderVals() {
    var P = this.props;
    function hx(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    function mix(h, t, a) { var c = hx(h), d = hx(t); return '#' + c.map(function (v, i) { var n = Math.round(v + (d[i] - v) * a); return ('0' + n.toString(16)).slice(-2); }).join(''); }
    var pal = {
      tower:    { sky0: '#3E98FF', sky1: '#9FD6FF', sky2: '#FFF0CF', far: '#A9C7E8', shore: '#7FB08A', water0: '#3C9BE0', water1: '#154C9A', deck: '#46557A', tower: '#CFC6B2' },
      golden:   { sky0: '#2F86FF', sky1: '#9ED8FF', sky2: '#FFE2B0', far: '#B8C6A0', shore: '#6FAE6A', water0: '#2F9CF0', water1: '#0D4A9A', deck: '#7A3A22', tower: '#F2542D' },
      london:   { sky0: '#4C97F0', sky1: '#B3D8F7', sky2: '#F6EBD8', far: '#9DB4CF', shore: '#8DB394', water0: '#4A90C8', water1: '#1B5288', deck: '#59627A', tower: '#D8D0C0' },
      mainland: { sky0: '#FF7F57', sky1: '#FFBE76', sky2: '#FFE6BC', far: '#E3A27A', shore: '#6FA86A', water0: '#26B0AA', water1: '#0C5F72', deck: '#4A5268', tower: '#9AA3AE' },
      october:  { sky0: '#F5A64C', sky1: '#FFD58E', sky2: '#FFF1D3', far: '#E2BC86', shore: '#9CB37A', water0: '#36A8CC', water1: '#125886', deck: '#5D5146', tower: '#D29A55' }
    };
    var bridge = pal[P.bridge] ? P.bridge : 'golden';
    var c = Object.assign({}, pal[bridge]);
    c.deckL = mix(c.deck, '#FFFFFF', .35); c.deckD = mix(c.deck, '#000000', .4);
    c.towerL = mix(c.tower, '#FFFFFF', .35); c.towerD = mix(c.tower, '#000000', .3);
    var show = {}; ['tower', 'golden', 'london', 'mainland', 'october'].forEach(function (k) { show[k] = k === bridge ? 'inline' : 'none'; });
    var t = P.table ?? 3, n = Math.max(1, Math.min(12, P.posts ?? 7));
    var lit = Math.max(0, Math.min(n, P.lit ?? 0)), carAt = Math.max(0, Math.min(n, P.carAt ?? 0));
    var ask = P.ask ?? true, showNums = !!P.showNums;
    var xs = 36, xe = 352, sp = (xe - xs) / n;
    var orbS = Math.max(26, Math.min(40, Math.floor(sp) + (n > 7 ? 6 : -2)));
    var posts = [];
    for (var i = 1; i <= n; i++) {
      var x = xs + i * sp, isLit = i <= lit, isAns = ask && i === n && !isLit;
      var raise = n > 7 && i % 2 === 0 ? 30 : 0;
      var orbT = 168 - raise, poleT = orbT + orbS - 4;
      var label = isLit || showNums ? String(t * i) : (isAns ? '?' : '');
      var fs = orbS < 32 ? (String(t * i).length > 2 ? 12 : 15) : 19;
      posts.push({
        poleL: Math.round(x - 2.5), poleT: poleT, poleH: 264 - poleT,
        orbL: Math.round(x - orbS / 2), orbT: orbT, orbS: orbS,
        orbBg: isLit ? 'radial-gradient(circle at 35% 30%, #FFF9CF 0%, #FFC21A 50%, #E07B00 100%)' : (isAns ? 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #DDF1FF 60%, #9FCBF0 100%)' : 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #E6EEF8 60%, #B4C3D6 100%)'),
        orbBd: isLit ? '#9A4A00' : (isAns ? '#1E7BE0' : '#7D8EA8'),
        orbSh: isLit ? '#7A3A00' : '#4A5A78',
        ink: isLit ? '#FFFFFF' : (isAns ? '#1E5FC4' : '#3C4F6B'),
        stroke: isLit ? '#7A3A00' : 'transparent', strokeW: isLit ? 4 : 0,
        label: label, fs: fs,
        glossL: Math.round(x - orbS / 4), glossT: orbT + 4, glossW: Math.round(orbS / 3),
        haloL: Math.round(x - 32), haloT: orbT + orbS / 2 - 32, haloO: isLit ? 1 : 0,
        ringCls: isAns ? 'sc-ring' : '', ringL: Math.round(x - orbS / 2 - 6), ringT: orbT - 6, ringS: orbS + 12, ringO: isAns ? 1 : 0
      });
    }
    return {
      u: this.uid, c: c, show: show, posts: posts,
      carL: Math.round(xs + carAt * sp - 52),
      carColor: P.carColor || '#FF4D2E', driver: P.driver || 'ada',
      zip: P.zip ?? true
    };
  }
}
export function Scene(props) {
  const v = new SceneLogic(props).renderVals();
  return `<div style="width: 390px; height: 360px; position: relative; overflow: hidden; font-family: 'Nunito', system-ui, sans-serif; color: #102A5C">
  <svg aria-hidden="true" width="390" height="360" viewBox="0 0 390 360" style="position: absolute; left: 0; top: 0">
    <defs>
      <linearGradient id="${esc(v.u)}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.c.sky0)}"></stop><stop offset=".55" stop-color="${esc(v.c.sky1)}"></stop><stop offset="1" stop-color="${esc(v.c.sky2)}"></stop></linearGradient>
      <radialGradient id="${esc(v.u)}sun"><stop offset="0" stop-color="#FFFBE0"></stop><stop offset=".25" stop-color="#FFF0A8" stop-opacity=".9"></stop><stop offset="1" stop-color="#FFE38A" stop-opacity="0"></stop></radialGradient>
      <linearGradient id="${esc(v.u)}cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="1" stop-color="#D9E8FA"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.c.water0)}"></stop><stop offset="1" stop-color="${esc(v.c.water1)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.c.deckL)}"></stop><stop offset="1" stop-color="${esc(v.c.deck)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}deckF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(v.c.deck)}"></stop><stop offset="1" stop-color="${esc(v.c.deckD)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}tw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${esc(v.c.towerL)}"></stop><stop offset=".5" stop-color="${esc(v.c.tower)}"></stop><stop offset="1" stop-color="${esc(v.c.towerD)}"></stop></linearGradient>
      <linearGradient id="${esc(v.u)}pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E7C98"></stop><stop offset=".45" stop-color="#C9D3E3"></stop><stop offset="1" stop-color="#3A4560"></stop></linearGradient>
      <radialGradient id="${esc(v.u)}halo"><stop offset="0" stop-color="#FFF4B0" stop-opacity=".95"></stop><stop offset=".4" stop-color="#FFC93C" stop-opacity=".5"></stop><stop offset="1" stop-color="#FFC93C" stop-opacity="0"></stop></radialGradient>
    </defs>

    <rect width="390" height="360" fill="url(#${esc(v.u)}sky)"></rect>
    <circle cx="300" cy="120" r="120" fill="url(#${esc(v.u)}sun)"></circle>
    <circle cx="300" cy="120" r="26" fill="#FFF9D8" opacity=".9"></circle>

    <g opacity=".95">
      <g transform="translate(24,46)"><ellipse cx="40" cy="26" rx="40" ry="16" fill="url(#${esc(v.u)}cloud)"></ellipse><circle cx="26" cy="18" r="16" fill="url(#${esc(v.u)}cloud)"></circle><circle cx="48" cy="12" r="20" fill="url(#${esc(v.u)}cloud)"></circle><ellipse cx="40" cy="36" rx="34" ry="5" fill="#B9CFEA" opacity=".5"></ellipse></g>
      <g transform="translate(200,86) scale(.7)"><ellipse cx="40" cy="26" rx="40" ry="16" fill="url(#${esc(v.u)}cloud)"></ellipse><circle cx="26" cy="18" r="16" fill="url(#${esc(v.u)}cloud)"></circle><circle cx="48" cy="12" r="20" fill="url(#${esc(v.u)}cloud)"></circle></g>
      <g transform="translate(150,30) scale(.5)" opacity=".8"><ellipse cx="40" cy="26" rx="40" ry="16" fill="url(#${esc(v.u)}cloud)"></ellipse><circle cx="48" cy="12" r="20" fill="url(#${esc(v.u)}cloud)"></circle></g>
    </g>

    <g fill="${esc(v.c.far)}">
      <g display="${esc(v.show.tower)}"><rect x="14" y="196" width="22" height="44"></rect><path d="M44 240 L44 206 Q52 188 60 206 L60 240 Z"></path><rect x="300" y="190" width="16" height="50"></rect><rect x="320" y="206" width="56" height="34"></rect><path d="M336 206 L342 172 L348 206 Z"></path></g>
      <g display="${esc(v.show.golden)}"><path d="M0 240 Q50 176 120 214 Q190 170 260 206 Q330 178 390 212 L390 240 Z"></path></g>
      <g display="${esc(v.show.london)}"><rect x="18" y="200" width="20" height="40"></rect><rect x="44" y="214" width="30" height="26"></rect><path d="M300 240 L322 120 L344 240 Z"></path><rect x="350" y="206" width="26" height="34"></rect></g>
      <g display="${esc(v.show.mainland)}"><rect x="12" y="214" width="38" height="26"></rect><rect x="56" y="176" width="16" height="64"></rect><rect x="78" y="200" width="28" height="40"></rect><rect x="290" y="212" width="80" height="28"></rect><rect x="320" y="188" width="14" height="24"></rect></g>
      <g display="${esc(v.show.october)}"><path d="M22 240 L22 220 A16 16 0 0 1 54 220 L54 240 Z"></path><rect x="62" y="194" width="6" height="46"></rect><rect x="316" y="132" width="9" height="108"></rect><path d="M309 138 L332 138 L327 122 L314 122 Z"></path><rect x="338" y="212" width="40" height="28"></rect></g>
    </g>
    <rect y="236" width="390" height="8" fill="${esc(v.c.shore)}"></rect>

    <rect y="244" width="390" height="116" fill="url(#${esc(v.u)}water)"></rect>
    <path d="M286 256 h30 M280 272 h44 M292 290 h22 M296 308 h12" stroke="#FFF6C8" stroke-width="4" stroke-linecap="round" opacity=".75"></path>
    <path d="M40 300 h60 M150 324 h40 M210 340 h70" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".3"></path>

    <g display="${esc(v.show.golden)}">
      <path d="M0 156 Q34 96 66 40 M66 40 Q195 268 324 40 M324 40 Q356 96 390 156" fill="none" stroke="${esc(v.c.towerD)}" stroke-width="6"></path>
      <path d="M0 154 Q34 94 66 38 M66 38 Q195 266 324 38 M324 38 Q356 94 390 154" fill="none" stroke="${esc(v.c.tower)}" stroke-width="3.5"></path>
      <path d="M96 82 V262 M126 118 V262 M156 140 V262 M186 150 V262 M216 147 V262 M246 132 V262 M276 104 V262 M300 74 V262" stroke="${esc(v.c.tower)}" stroke-width="1.6" opacity=".9"></path>
      <rect x="54" y="32" width="24" height="248" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="312" y="32" width="24" height="248" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="50" y="84" width="32" height="8" rx="3" fill="${esc(v.c.towerD)}"></rect><rect x="50" y="150" width="32" height="8" rx="3" fill="${esc(v.c.towerD)}"></rect>
      <rect x="308" y="84" width="32" height="8" rx="3" fill="${esc(v.c.towerD)}"></rect><rect x="308" y="150" width="32" height="8" rx="3" fill="${esc(v.c.towerD)}"></rect>
      <rect x="58" y="36" width="4" height="240" fill="#FFFFFF" opacity=".35"></rect><rect x="316" y="36" width="4" height="240" fill="#FFFFFF" opacity=".35"></rect>
    </g>
    <g display="${esc(v.show.tower)}">
      <path d="M0 190 Q44 136 86 112" fill="none" stroke="#1F5FC4" stroke-width="7"></path>
      <path d="M304 112 Q348 136 390 190" fill="none" stroke="#1F5FC4" stroke-width="7"></path>
      <rect x="134" y="96" width="122" height="14" rx="3" fill="#2E7BE6"></rect><rect x="134" y="96" width="122" height="4" fill="#8FC2FF"></rect>
      <rect x="134" y="116" width="122" height="6" fill="#1F5FC4"></rect>
      <rect x="86" y="84" width="48" height="196" rx="4" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="256" y="84" width="48" height="196" rx="4" fill="url(#${esc(v.u)}tw)"></rect>
      <path d="M84 86 L110 46 L136 86 Z" fill="#2A5BB5"></path><path d="M254 86 L280 46 L306 86 Z" fill="#2A5BB5"></path>
      <path d="M96 86 L110 64 L110 86 Z M266 86 L280 64 L280 86 Z" fill="#6FA4F5"></path>
      <circle cx="110" cy="44" r="4" fill="#FFC81E"></circle><circle cx="280" cy="44" r="4" fill="#FFC81E"></circle>
      <path d="M102 140 V122 Q110 112 118 122 V140 Z M272 140 V122 Q280 112 288 122 V140 Z" fill="#FFD66B"></path>
      <path d="M102 196 V178 Q110 168 118 178 V196 Z M272 196 V178 Q280 168 288 178 V196 Z" fill="#FFD66B"></path>
    </g>
    <g display="${esc(v.show.london)}">
      <rect x="100" y="276" width="40" height="56" rx="6" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="250" y="276" width="40" height="56" rx="6" fill="url(#${esc(v.u)}tw)"></rect>
    </g>
    <g display="${esc(v.show.mainland)}">
      <rect x="16" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect><rect x="66" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="116" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect><rect x="166" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="216" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect><rect x="266" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="316" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect><rect x="366" y="276" width="10" height="48" rx="3" fill="url(#${esc(v.u)}tw)"></rect>
    </g>
    <g display="${esc(v.show.october)}">
      <rect x="0" y="282" width="390" height="12" fill="${esc(v.c.towerD)}"></rect>
      <rect x="70" y="290" width="24" height="70" rx="6" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="183" y="290" width="24" height="70" rx="6" fill="url(#${esc(v.u)}tw)"></rect>
      <rect x="296" y="290" width="24" height="70" rx="6" fill="url(#${esc(v.u)}tw)"></rect>
    </g>

    <rect y="288" width="390" height="16" fill="#061846" opacity=".18"></rect>
    <rect y="262" width="390" height="10" fill="url(#${esc(v.u)}deck)"></rect>
    <rect y="272" width="390" height="16" fill="url(#${esc(v.u)}deckF)"></rect>
    <rect y="262" width="390" height="2" fill="#FFFFFF" opacity=".55"></rect>
    <path d="M0 278 H390" stroke="#FFFFFF" stroke-width="1.5" opacity=".25"></path>
    <path d="M10 266 h18 M50 266 h18 M90 266 h18 M130 266 h18 M170 266 h18 M210 266 h18 M250 266 h18 M290 266 h18 M330 266 h18 M370 266 h18" stroke="#FFFFFF" stroke-width="2" opacity=".55"></path>
  </svg>

  ${(v.posts).map(p => `
    <div aria-hidden="true" style="position: absolute; left: ${esc(p.poleL)}px; top: ${esc(p.poleT)}px; width: 5px; height: ${esc(p.poleH)}px; border-radius: 3px; background: linear-gradient(90deg, #6E7C98, #D5DEEC, #3A4560)"></div>
    <div aria-hidden="true" style="position: absolute; left: ${esc(p.haloL)}px; top: ${esc(p.haloT)}px; width: 64px; height: 64px; border-radius: 32px; background: radial-gradient(circle, rgba(255,244,176,.95) 0%, rgba(255,201,60,.45) 40%, rgba(255,201,60,0) 70%); opacity: ${esc(p.haloO)}"></div>
    <div class="${esc(p.ringCls)}" aria-hidden="true" style="position: absolute; left: ${esc(p.ringL)}px; top: ${esc(p.ringT)}px; width: ${esc(p.ringS)}px; height: ${esc(p.ringS)}px; border-radius: 50%; box-sizing: border-box; border: 3px solid #4FC3FF; opacity: ${esc(p.ringO)}"></div>
    <div style="position: absolute; left: ${esc(p.orbL)}px; top: ${esc(p.orbT)}px; width: ${esc(p.orbS)}px; height: ${esc(p.orbS)}px; border-radius: 50%; box-sizing: border-box; background: ${esc(p.orbBg)}; border: 2.5px solid ${esc(p.orbBd)}; box-shadow: 0 3px 0 ${esc(p.orbSh)}, inset 0 -4px 6px rgba(0,0,0,.12); display: flex; align-items: center; justify-content: center; font-family: 'Lilita One', sans-serif; font-size: ${esc(p.fs)}px; line-height: 1; color: #FFFFFF; -webkit-text-stroke: ${esc(p.strokeW)}px ${esc(p.stroke)}; paint-order: stroke fill; text-shadow: 0 1px 0 rgba(0,0,0,.15)">
      <span style="color: ${esc(p.ink)}; padding-top: 2px">${esc(p.label)}</span>
    </div>
    <div aria-hidden="true" style="position: absolute; left: ${esc(p.glossL)}px; top: ${esc(p.glossT)}px; width: ${esc(p.glossW)}px; height: 6px; border-radius: 4px; background: rgba(255,255,255,.75)"></div>
  `).join('')}

  <div class="sc-car" style="position: absolute; left: ${esc(v.carL)}px; top: 210px">
    ${Car({ color: v.carColor, driver: v.driver, size: 90 })}
  </div>

  ${(v.zip) ? `
    <div class="sc-zip" style="position: absolute; left: 288px; top: 28px; width: 78px; height: 60px">
      <svg role="img" aria-label="Zip the delivery drone" width="78" height="60" viewBox="0 0 78 60">
        <defs>
          <linearGradient id="${esc(v.u)}zip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FF0E6"></stop><stop offset=".5" stop-color="#1FC2B4"></stop><stop offset="1" stop-color="#0B8A80"></stop></linearGradient>
        </defs>
        <ellipse class="sc-rot" cx="18" cy="9" rx="16" ry="3.5" fill="#C9F7F2"></ellipse>
        <ellipse class="sc-rot" cx="60" cy="9" rx="16" ry="3.5" fill="#C9F7F2"></ellipse>
        <rect x="16" y="9" width="4" height="12" rx="2" fill="#102A5C"></rect><rect x="58" y="9" width="4" height="12" rx="2" fill="#102A5C"></rect>
        <rect x="8" y="18" width="62" height="34" rx="17" fill="url(#${esc(v.u)}zip)" stroke="#0A6B63" stroke-width="2"></rect>
        <rect x="18" y="22" width="30" height="6" rx="3" fill="#FFFFFF" opacity=".55"></rect>
        <ellipse cx="29" cy="36" rx="8" ry="9" fill="#FFFFFF"></ellipse><ellipse cx="49" cy="36" rx="8" ry="9" fill="#FFFFFF"></ellipse>
        <circle cx="31" cy="37" r="4.5" fill="#102A5C"></circle><circle cx="51" cy="37" r="4.5" fill="#102A5C"></circle>
        <circle cx="32.5" cy="35" r="1.6" fill="#FFFFFF"></circle><circle cx="52.5" cy="35" r="1.6" fill="#FFFFFF"></circle>
        <path d="M34 46 Q39 49 44 46" fill="none" stroke="#102A5C" stroke-width="2.4" stroke-linecap="round"></path>
      </svg>
    </div>
  ` : ''}
</div>`;
}
