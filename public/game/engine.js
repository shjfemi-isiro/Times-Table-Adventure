// Learning engine for Bridge Crossing. Pure functions, no screen code, so it can be tested.
// One bridge, three ladders: every fact keeps its own memory and each round adapts to the child.

export const BANDS = {
  // Ages 3 to 5: counting cars, picture tiles, Bolu speaks every prompt.
  little: {
    label: '3 to 5', round: 5, choices: 3, newPerRound: 1, maxNew: 3,
    intervals: [1, 2, 4, 7], goodDaysToMaster: 3, fastMs: null,
    ladder: [[1, 2, 3], [4, 5], [6]],
  },
  // Ages 6 to 7: number tiles, posts numbered at first, then blank, then none.
  builders: {
    label: '6 to 7', round: 8, choices: 4, newPerRound: 2, maxNew: 4,
    intervals: [1, 3, 6, 12], goodDaysToMaster: 3, fastMs: 6000,
    tables: [2, 10, 5, 3, 4], maxN: 10,
  },
  // Ages 8 to 10: keypad, first post only, then none.
  masters: {
    label: '8 to 10', round: 10, newPerRound: 3, maxNew: 5,
    intervals: [1, 3, 7, 14, 30], goodDaysToMaster: 4, fastMs: 3000,
    tables: [2, 5, 10, 3, 4, 8, 11, 6, 9, 7, 12], maxN: 12,
  },
};

// Easy anchors first within a table: x1, x2, x10, x5, then the rest in order.
const N_ORDER = [1, 2, 10, 5, 3, 4, 6, 7, 8, 9, 11, 12];

export const key = (a, b) => `${a}x${b}`;
export const today = (now = Date.now()) => Math.floor((now - new Date(now).getTimezoneOffset() * 60000) / 86400000);

export function band(id) { return BANDS[id] || BANDS.masters; }

// Every fact a child in this band will meet, in teaching order. Little ones "count" n: stored as 1 x n.
export function curriculum(bandId) {
  const b = band(bandId);
  if (b.ladder) return b.ladder.flat().map(n => ({ a: 1, b: n, stage: b.ladder.findIndex(s => s.includes(n)) }));
  const out = [];
  b.tables.forEach((t, stage) => N_ORDER.filter(n => n <= b.maxN).forEach(n => out.push({ a: t, b: n, stage })));
  return out;
}

export function blankFact() { return { seen: 0, box: 0, due: 0, goodDays: 0, lastGoodDay: -1, firstTryRight: 0, bestMs: 0, sticker: false, mastered: false }; }

export function isKnown(f) { return !!f && f.box >= 2; }

// The stage a child is working on: the first one where most facts are not yet known.
export function activeStage(bandId, facts) {
  const list = curriculum(bandId);
  const stages = [...new Set(list.map(x => x.stage))];
  for (const s of stages) {
    const inStage = list.filter(x => x.stage === s);
    const known = inStage.filter(x => isKnown(facts[key(x.a, x.b)])).length;
    if (known / inStage.length < 0.75) return s;
  }
  return stages[stages.length - 1];
}

// A seeded random so rounds can be repeated in tests.
export function rng(seed = Date.now()) {
  let s = (seed >>> 0) || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
const shuffle = (arr, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Build one round: due reviews first, a few new facts (each asked twice, spaced apart),
// then known facts to fill. New facts grow when the child is cruising (90%+ last time).
export function buildRound({ bandId, facts = {}, day = today(), lastFirstTry = null, random = rng() }) {
  const b = band(bandId);
  const list = curriculum(bandId);
  const stage = activeStage(bandId, facts);
  const introduced = list.filter(x => facts[key(x.a, x.b)]?.seen);
  const due = introduced.filter(x => { const f = facts[key(x.a, x.b)]; return f.due <= day && !f.mastered; })
    .sort((x, y) => facts[key(x.a, x.b)].box - facts[key(y.a, y.b)].box);
  let nNew = b.newPerRound;
  if (lastFirstTry !== null && lastFirstTry >= 0.9) nNew = Math.min(b.maxNew, nNew + 1);
  if (lastFirstTry !== null && lastFirstTry < 0.6) nNew = Math.max(0, nNew - 1);
  if (due.length >= b.round) nNew = Math.min(nNew, 1);
  const fresh = list.filter(x => !facts[key(x.a, x.b)]?.seen && x.stage <= stage).slice(0, nNew);
  // A very first round meets the first few facts of the ladder (1 to 3 at a glance for little ones).
  if (!introduced.length) fresh.splice(0, fresh.length, ...list.filter(x => x.stage === 0).slice(0, 3));

  const room = Math.max(0, b.round - fresh.length * 2);
  const base = due.slice(0, room);
  const fillers = shuffle(introduced.filter(x => !base.some(i => i.a === x.a && i.b === x.b)), random);
  while (base.length < room && fillers.length) base.push(fillers.pop());
  let order = shuffle(base, random).map(x => ({ ...x, isNew: false }));
  // Each new fact comes early, then once more in the second half of the round.
  fresh.forEach((x, k) => order.splice(Math.min(order.length, k * 2), 0, { ...x, isNew: true }));
  fresh.forEach((x, k) => {
    const at = Math.min(order.length, Math.max(Math.ceil(b.round / 2) + k, order.findIndex(o => o.a === x.a && o.b === x.b) + 2));
    order.splice(at, 0, { ...x, isNew: false });
  });
  // Still short (very early on): repeat what we have.
  const pool = order.slice();
  while (order.length < b.round && pool.length) order.push({ ...pool[order.length % pool.length], isNew: false });
  order = order.slice(0, b.round);
  for (let i = 1; i < order.length; i++) {
    if (order[i].a === order[i - 1].a && order[i].b === order[i - 1].b) {
      const same = (p, q) => p && q && p.a === q.a && p.b === q.b;
      const j = order.findIndex((o, k) => k !== i && !same(o, order[i]) && !same(order[i], order[k - 1]) && !same(order[i], order[k + 1])
        && !same(o, order[i - 1]) && !same(o, order[i + 1]));
      if (j >= 0) [order[i], order[j]] = [order[j], order[i]];
    }
  }
  const met = new Set();
  return order.map(x => {
    const k = key(x.a, x.b), isNew = fresh.some(f => f.a === x.a && f.b === x.b) && !met.has(k);
    met.add(k);
    return { a: x.a, b: x.b, isNew };
  });
}

// How much help to show for a fact, faded as the child gets it.
// builders: 2 numbered posts, 1 blank posts, 0 none. masters: 1 first post only, 0 none.
export function helpLevel(bandId, f) {
  const box = f ? f.box : 0;
  if (bandId === 'little') return 2;
  if (bandId === 'builders') return box === 0 ? 2 : box === 1 ? 1 : 0;
  return box === 0 ? 1 : 0;
}

// Answer choices for tile rounds: the answer plus near misses, all different and positive.
export function choices(bandId, a, b, random = rng()) {
  const n = band(bandId).choices || 4;
  const answer = a * b;
  const near = bandId === 'little'
    ? [answer - 1, answer + 1, answer + 2, answer - 2]
    : [a * (b + 1), a * (b - 1), answer + 1, answer - 1, answer + 2, a + b, ...(bandId === 'masters' ? [answer + 10] : [])];
  const pick = [...new Set(shuffle(near, random).filter(v => v > 0 && v !== answer))].slice(0, n - 1);
  while (pick.length < n - 1) { const v = answer + pick.length + 3; if (!pick.includes(v)) pick.push(v); }
  return shuffle([answer, ...pick], random);
}

// Update one fact after an answer. Returns { fact, events } where events lists what to celebrate.
export function recordAnswer({ bandId, fact, firstTry, ok, ms, help = 0, day = today() }) {
  const b = band(bandId);
  ms = Math.max(0, Math.round(ms));
  const f = { ...blankFact(), ...fact };
  const events = [];
  const wasBest = f.bestMs;
  f.seen++;
  // Right first time moves the fact on, even with numbered posts showing (that is how help fades).
  // Counting towards mastery needs no help at all.
  if (firstTry && ok) {
    f.firstTryRight++;
    if (wasBest && ms < wasBest * 0.85) events.push('faster');
    f.bestMs = wasBest ? Math.min(wasBest, ms) : ms;
    f.box = Math.min(b.intervals.length, f.box + 1);
    f.due = day + b.intervals[f.box - 1];
    const fastEnough = b.fastMs === null || ms <= b.fastMs;
    if (fastEnough && help === 0 && f.lastGoodDay !== day) { f.goodDays++; f.lastGoodDay = day; }
    if (!f.sticker && f.firstTryRight >= 2) { f.sticker = true; events.push('sticker'); }
    if (!f.mastered && f.goodDays >= b.goodDaysToMaster) { f.mastered = true; events.push('mastered'); }
  } else {
    f.box = 0;
    f.due = day; // comes back soon, in this round's review or the next one
    events.push('practise');
  }
  return { fact: f, events };
}

export function stars(results) {
  if (!results.length) return 0;
  const r = results.filter(x => x.firstTry && x.ok).length / results.length;
  return r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1;
}

// Finish on a win: after a rough patch (3+ misses), end the round on the next right answer
// once at least half of it is done, so a child never leaves on a miss.
export function stopOnCheer(results, roundLength) {
  const misses = results.filter(x => !x.firstTry || !x.ok).length;
  const last = results[results.length - 1];
  return misses >= 3 && !!last && last.firstTry && last.ok && results.length >= Math.ceil(roundLength / 2) && results.length < roundLength;
}

// After two misses in a row, slip in an easy known fact next as a confidence booster.
export function easyFact(bandId, facts, avoid) {
  const known = curriculum(bandId).filter(x => isKnown(facts[key(x.a, x.b)]) && !(avoid && x.a === avoid.a && x.b === avoid.b));
  if (known.length) return known.sort((x, y) => facts[key(y.a, y.b)].box - facts[key(x.a, x.b)].box)[0];
  return bandId === 'little' ? { a: 1, b: 1 } : { a: 2, b: 1 };
}
