import { describe, it, expect } from 'vitest';
import { BANDS, curriculum, buildRound, recordAnswer, choices, stars, stopOnCheer, helpLevel, activeStage, easyFact, key, rng, blankFact } from '../public/game/engine.js';

const play = (bandId, days, rightRate, seed = 1) => {
  // Simulate a child: each day one round, answering right first time with the given chance.
  let facts = {}; const r = rng(seed); let last = null;
  for (let day = 100; day < 100 + days; day++) {
    const round = buildRound({ bandId, facts, day, lastFirstTry: last, random: r });
    let right = 0;
    for (const q of round) {
      const ok = r() < rightRate;
      const { fact } = recordAnswer({ bandId, fact: facts[key(q.a, q.b)], firstTry: true, ok, ms: 2000, day });
      facts = { ...facts, [key(q.a, q.b)]: fact };
      if (ok) right++;
    }
    last = right / round.length;
  }
  return facts;
};

describe('learning engine', () => {
  it('rounds have the length for each age band', () => {
    for (const id of Object.keys(BANDS)) expect(buildRound({ bandId: id, random: rng(3) })).toHaveLength(BANDS[id].round);
  });

  it('a first round starts on the easiest facts and never repeats one back to back', () => {
    const r = buildRound({ bandId: 'masters', random: rng(5) });
    expect(new Set(r.map(q => q.a))).toEqual(new Set([2]));
    const dups = r.filter((q, i) => i > 0 && key(q.a, q.b) === key(r[i - 1].a, r[i - 1].b)).length;
    expect(dups).toBe(0);
    expect(r.filter(q => q.isNew)).toHaveLength(BANDS.masters.newPerRound);
  });

  it('little ones count small numbers and builders start with the 2s', () => {
    expect(buildRound({ bandId: 'little', random: rng(2) }).every(q => q.a === 1 && q.b <= 3)).toBe(true);
    expect(curriculum('builders')[0]).toMatchObject({ a: 2, b: 1 });
    expect(curriculum('masters').every(x => x.a <= 12 && x.b <= 12)).toBe(true);
  });

  it('a wrong answer sends the fact back to the start and makes it due now', () => {
    const { fact, events } = recordAnswer({ bandId: 'masters', fact: { ...blankFact(), box: 3, due: 50, seen: 4 }, firstTry: false, ok: true, ms: 9000, day: 40 });
    expect(fact.box).toBe(0); expect(fact.due).toBe(40); expect(events).toContain('practise');
  });

  it('spacing follows the band intervals and mastery needs good answers on different days', () => {
    let f = blankFact();
    for (const day of [1, 1, 1]) f = recordAnswer({ bandId: 'masters', fact: f, firstTry: true, ok: true, ms: 1500, day }).fact;
    expect(f.goodDays).toBe(1); expect(f.mastered).toBe(false);
    let events = [];
    for (const day of [2, 3, 4]) ({ fact: f, events } = recordAnswer({ bandId: 'masters', fact: f, firstTry: true, ok: true, ms: 1500, day }));
    expect(f.mastered).toBe(true); expect(events).toContain('mastered');
    // Slow answers count as right but not as fluent for the 8 to 10 band.
    let g = blankFact();
    for (const day of [1, 2, 3, 4, 5]) g = recordAnswer({ bandId: 'masters', fact: g, firstTry: true, ok: true, ms: 5000, day }).fact;
    expect(g.mastered).toBe(false);
    const first = recordAnswer({ bandId: 'builders', fact: blankFact(), firstTry: true, ok: true, ms: 1000, day: 10 }).fact;
    expect(first.due).toBe(10 + BANDS.builders.intervals[0]);
  });

  it('a right answer with numbered posts still fades the help, but does not count towards mastery', () => {
    const { fact } = recordAnswer({ bandId: 'builders', fact: blankFact(), firstTry: true, ok: true, ms: 2000, help: 1, day: 5 });
    expect(fact.box).toBe(1); expect(fact.goodDays).toBe(0);
    expect(helpLevel('builders', fact)).toBe(1);
  });

  it('a sticker comes after two right-first-time answers, and getting faster is noticed', () => {
    let r = recordAnswer({ bandId: 'masters', fact: blankFact(), firstTry: true, ok: true, ms: 4000, day: 1 });
    expect(r.events).not.toContain('sticker');
    r = recordAnswer({ bandId: 'masters', fact: r.fact, firstTry: true, ok: true, ms: 2000, day: 1 });
    expect(r.events).toEqual(expect.arrayContaining(['sticker', 'faster']));
  });

  it('a steady child moves past the first table within a few weeks; due facts come back', () => {
    const facts = play('masters', 28, 0.85);
    expect(activeStage('masters', facts)).toBeGreaterThan(0);
    expect(Object.values(facts).some(f => f.mastered)).toBe(true);
  });

  it('answer tiles include the answer once, all different and positive', () => {
    for (let s = 1; s < 40; s++) {
      const c = choices('builders', 2, 1 + (s % 10), rng(s));
      expect(c).toHaveLength(4); expect(new Set(c).size).toBe(4); expect(c.filter(v => v === 2 * (1 + (s % 10)))).toHaveLength(1);
      expect(c.every(v => v > 0)).toBe(true);
      const l = choices('little', 1, 1 + (s % 6), rng(s));
      expect(l).toHaveLength(3); expect(l).toContain(1 + (s % 6));
    }
  });

  it('help fades as a fact is learned', () => {
    expect(helpLevel('builders', { box: 0 })).toBe(2);
    expect(helpLevel('builders', { box: 1 })).toBe(1);
    expect(helpLevel('builders', { box: 3 })).toBe(0);
    expect(helpLevel('masters', undefined)).toBe(1);
    expect(helpLevel('masters', { box: 2 })).toBe(0);
  });

  it('stars and finishing on a win', () => {
    const r = n => Array.from({ length: 10 }, (_, i) => ({ firstTry: true, ok: i < n }));
    expect(stars(r(10))).toBe(3); expect(stars(r(7))).toBe(2); expect(stars(r(2))).toBe(1); expect(stars([])).toBe(0);
    const rough = [{ ok: false, firstTry: false }, { ok: false, firstTry: false }, { ok: true, firstTry: false }, { ok: true, firstTry: true }, { ok: true, firstTry: true }];
    expect(stopOnCheer(rough, 10)).toBe(true);
    expect(stopOnCheer(rough.slice(0, 2), 10)).toBe(false);
  });

  it('picks a known fact as a booster, never the one just missed', () => {
    const facts = { [key(2, 1)]: { ...blankFact(), box: 3, seen: 3 }, [key(2, 2)]: { ...blankFact(), box: 2, seen: 2 } };
    expect(easyFact('masters', facts, { a: 2, b: 1 })).toMatchObject({ a: 2, b: 2 });
    expect(easyFact('little', {}, null)).toMatchObject({ a: 1, b: 1 });
  });
});
