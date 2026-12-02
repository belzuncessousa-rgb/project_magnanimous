import { describe, expect, it } from 'vitest';
import { formatTrace, runRoute, type Route } from './harness';

const watch = [/celia|late_family|epilogue_personal|sister_|term_ending|election_winner|candidate$|mother_|stayed_/];
const relevant = (scene: string) => /celia|family|tamarin|specialist|year-end|epilogue|nomination|election|last-afternoon/.test(scene);

function trace(name: string, route: Route) {
  const result = runRoute({ watch, ...route });
  if (process.env.TRACE) {
    console.log(`\n### ${name}\n\n${formatTrace(result, step => relevant(step.scene))}\n`);
    console.log(`missed: ${result.missed.filter(relevant).join(', ') || '—'}; warnings: ${result.warnings.join(' | ') || '—'}`);
  }
  return result;
}

const visit = [/make time for me to go/i, /how are you feeling/i, /ask her what she would prefer/i];
const run = { 'term-nomination': [/popular movement/i] };
const retire = { 'term-nomination': [/finish the term without standing/i] };

describe('Celia: from the admission to the private epilogue', () => {
  it.each([
    [/my own account/i, 'booked', 4],
    [/my sister can cover/i, 'family', 6],
  ] as const)('keeps the optional rides on the family account (%s)', (choice, arrangement, balance) => {
    const { game, steps } = trace('Celia chooses transport', {
      skip: ['personal-declaration'],
      hear: /dates we booked|took me on her days off/i,
      picks: { ...retire, 'p3-celia-ill': [...visit, /offer to pay/i], 'personal-celia-rides': [choice] },
    });
    expect(game.state.flags.celia_ride_arrangement).toBe(arrangement);
    expect(game.state.flags.personal_balance).toBe(balance);
    expect(steps.find(step => step.scene === 'personal-celia-rides')?.changes.some(change => change.startsWith('FC:'))).toBe(false);
    expect(steps.find(step => step.scene === 'term-late-family')?.heard.join()).toMatch(
      arrangement === 'booked' ? /dates we booked/i : /took me on her days off/i,
    );
  });

  it('confirms the delivery Celia asked Marco to make', () => {
    const { game, steps } = trace('Friday bread', {
      hear: /Ivone/,
      picks: { ...retire, 'p3-celia-ill': [...visit, /ask marco to bring/i] },
    });
    expect(game.state.flags.celia_neighbours).toBe(true);
    expect(steps.find(step => step.scene === 'personal-marco-kitchen')?.heard.join()).toMatch(/left friday's bread/i);
    expect(steps.find(step => step.scene === 'term-late-family')?.heard.join()).toMatch(/ivone had the loaf/i);
  });

  it('ordinary specialist request, clinic promise at lunch, candidate route', () => {
    const { game } = trace('F1 usual process → promise at lunch → candidate', {
      picks: {
        ...run,
        'p3-celia-ill': [...visit, /ask dara/i, /usual clinical process/i],
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/signed papers/i, /keep the morning free/i, /outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
    expect(game.state.flags.celia_clinic_commitment).toBe('kept');
  });

  it('clinic promise at lunch, then Lara retires', () => {
    const { game } = trace('F2 promise at lunch → handover', {
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /ask dara/i, /usual clinical process/i],
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
    expect(game.state.flags.term_ending).toBe('handover');
    expect(game.state.flags.celia_clinic_commitment).toBe('kept');
  });

  it('clinic promise at lunch, handover, but Lara leaves the folder with the clerk', () => {
    const { game } = trace('F3 promise at lunch → handover → clerk', {
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /ask dara/i, /usual clinical process/i],
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /leave the folder/i],
      },
    });
    expect(game.state.flags.celia_clinic_commitment).toBe('missed');
  });

  it('Lara declines the appointment at lunch, then retires and goes home', () => {
    const { game } = trace('F4 declined at lunch → handover → family lunch', {
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /leave the arrangements with you/i],
        'term-late-family': [/how has everyone been/i, /ask someone who can keep the morning free/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
    expect(game.state.flags.celia_clinic_commitment).toBe('declined');
  });

  it('preference request, specialist reply keeps the earlier date', () => {
    trace('F5 preference request → keep earlier date', {
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /ask dara/i, /seen sooner/i],
        'personal-specialist-appointment': [/keep celia's earlier date/i, /keep the date the clinic offered/i],
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
  });

  it('specialist request made but the reply never opened', () => {
    trace('F6 preference request → reply skipped', {
      skip: ['personal-specialist-appointment'],
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /ask dara/i, /seen sooner/i],
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i],
      },
    });
  });

  it('residence offer at the ward, dates confirmed at lunch', () => {
    trace('F7 residence offer → booked at lunch', {
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /temporary stay at the residence/i],
        'term-late-family': [/how has everyone been/i, /check the dates/i, /book the room/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
  });

  it.each([
    ['F9 call promised at the quiet evening → call made', [] as string[], 2],
    ['F10 call promised at the quiet evening → call scene skipped', ['personal-celia-call'], 3],
  ])('%s', (name, skip, status) => {
    const { game } = trace(name, {
      skip,
      picks: {
        ...retire,
        'p3-celia-ill': [...visit, /leave the arrangements with you/i],
        'p3-year-end': [/i'll call when the offices reopen/i],
        'personal-celia-call': [/hear your voice/i],
        'term-late-family': [/how has everyone been/i, /tell me what you wanted to say/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i, /i'll be there/i],
      },
    });
    expect(game.state.flags.celia_call_status).toBe(status);
  });

  it('reelection with a clinic promise (fixture from the epilogue)', () => {
    const { game } = trace('F11 reelected with a clinic promise', {
      setup: g => {
        g.state.chapter = 8;
        g.state.turn = 3;
        Object.assign(g.state.flags, { term_ending: 'reelected', election_winner: 'lara', late_family_visit: true, celia_clinic_commitment: 'promised' });
      },
      picks: { 'term-epilogue': [/signed papers/i, /keep the morning free/i] },
    });
    expect(game.state.flags.celia_clinic_commitment).toBe('kept');
  });

  it('the hospital admission is never opened', () => {
    trace('F8 admission skipped', {
      skip: ['p3-celia-ill'],
      picks: {
        ...retire,
        'term-late-family': [/how has everyone been/i, /send me the date/i],
        'term-epilogue': [/outstanding requests/i, /go home for lunch/i],
      },
    });
  });
});
