import { describe, expect, it } from 'vitest';
import { Game } from '../../src/game/game';
import { projectVote } from '../../src/game/politics';
import { exposureSources } from '../../src/game/integrity';
import { caseSource } from '../../src/game/record';
import { recordTermDecision } from '../../src/game/term';
import { content, runRoute } from './harness';
import { fixture, play } from './play';

// Replay a later decision at the named sitting with the earlier decisions intact.
// End-to-end routes below also exercise the intervening turns and their costs.
function sitting(previous: Game, chapter: number, turn: number) {
  const game = new Game(content, structuredClone(previous.state));
  const earlier = content.chapters.filter(c => c.id < chapter);
  Object.assign(game.state, { chapter, turn, turnIndex: earlier.reduce((n, c) => n + c.turns.length, turn) });
  game.startTurn();
  return game;
}
const directors = {
  independent: { picks: [/independent shortlist/i], line: 'from the shortlist' },
  neri: { picks: [/qualified OPP nominee/i], line: 'Álvaro Neri signed' },
  second: { picks: [/who is odel/i, /second name/i], line: 'second candidate' },
  acting: { picks: [/acting director/i], line: 'acting director' },
  skipped: { picks: [], line: 'harbourmaster sent' },
};
const districts = { public: /publish every allocation/i, private: /with the benches/i, national: /national programme/i };
const terms = { rota: /keep the current rota/i, open: /open the night work/i, preference: /give east quay first call/i };
const answers = { paid: /pay both crews/i, joint: /both orders on the public docket|give the board a sitting/i,
  selective: /leave our supplier/i, bargain: /let odel settle/i, skipped: undefined };
const bill = content.bills.find(b => b.id === 'term_budget')!;
const accounts = 'institution-port-accounts';

describe('Katanaí night cover', () => {
  for (const [director, d] of Object.entries(directors)) {
    it(director + ' through every district, procurement and accounts decision', () => {
      const port = fixture(2, 1, { opp_price_1: 1 });
      if (d.picks.length) play(port, 'term-port', d.picks);
      for (const [district, request] of Object.entries(districts)) {
        const positions: number[] = [];
        const votes: number[] = [];
        for (const [term, instruction] of Object.entries(terms)) {
          const budget = sitting(port, 2, 2);
          budget.state.resources.IPI = 2;
          play(budget, 'term-budget-bargain', [request, instruction]);
          expect(budget.state.flags.term_districts).toBe(district);
          expect(budget.state.flags.port_service_terms).toBe(term);
          expect(budget.state.resources.IPI).toBe(term === 'open' ? 1 : 2);
          const projection = projectVote(budget.state, bill);
          positions.push(projection.parties.find(p => p.party === 'opp')!.position);
          votes.push(projection.yes);
          for (const [answer, pick] of Object.entries(answers)) {
            const later = sitting(budget, 4, 1);
            expect(later.isAvailable(later.scene(accounts)!)).toBe(true);
            later.state.resources.PT = 2;
            const cash = later.state.resources.FC;
            if (pick) {
              const scene = play(later, accounts, [pick]);
              expect(scene.heard).toContain(d.line);
              expect(scene.heard.includes('Álvaro Neri')).toBe(director === 'neri');
            }
            expect(later.state.flags.port_accounts).toBe(pick ? answer : undefined);
            expect(later.state.resources.PT).toBe(answer === 'joint' && term !== 'open' ? 1 : 2);
            expect(later.state.resources.FC).toBe(cash);
            expect(later.state.printedNews.includes('live-port-watch')).toBe(answer === 'joint');
            expect(Number(later.state.flags.corruption || 0)).toBe(Number(term === 'preference') + Number(answer === 'selective' || answer === 'bargain'));
            expect(later.state.flags.lara_benefit || 0).toBe(0);
            expect(exposureSources(later.state).port_return).toBe(answer === 'selective' ? 0.25 : 0);
            expect(caseSource(later.state)).toBe(answer === 'selective' ? 'port' : undefined);
            const publicText = play(sitting(later, 8, 1), 'term-public-record').heard;
            const record = answer === 'joint' ? 'one night tug' : answer === 'selective' ? 'matching page' :
              answer === 'bargain' ? 'contact for changes' : 'same six dates';
            expect(publicText).toContain(record);
          }
        }
        expect(positions[1]!).toBeGreaterThan(positions[0]!);
        expect(positions[2]!).toBeGreaterThan(positions[1]!);
        expect(votes[1]!).toBeGreaterThanOrEqual(votes[0]!);
        expect(votes[2]!).toBeGreaterThanOrEqual(votes[1]!);
      }
    }, 60000);
  }

  it('offers each appointment, staffing decision and publication only under its original mandate', () => {
    for (const mandate of [0, 1, 2, 3, 4]) for (const integrity of [false, true]) {
      for (const [id, d] of Object.entries(directors)) {
        if (id === 'skipped' || ((id === 'neri' || id === 'second') && mandate !== 1)) continue;
        const hasStaff = mandate === 1 || mandate === 2;
        for (const staff of hasStaff ? ['confirmed', 'held'] : ['none']) {
          const canPublish = integrity && (id !== 'acting' || staff === 'confirmed');
          for (const publish of canPublish ? [false, true] : [false]) {
            const game = fixture(2, 1, { ...(mandate ? { opp_price_1: mandate } : {}), promised_integrity: integrity });
            const result = play(game, 'term-port', [...d.picks, staff === 'confirmed' ? /confirm the department/i : /hold the department/i,
              publish ? /publish the board/i : /keep the board/i]);
            expect(result.offered.includes('Appoint the qualified')).toBe(mandate === 1);
            expect(result.offered.includes('Confirm the department')).toBe(hasStaff);
            expect(result.offered.includes("Publish the board")).toBe(canPublish);
            expect(game.state.flags.port_staff_decision).toBe(hasStaff ? staff : undefined);
            expect(!!game.state.flags.port_assessment_public).toBe(publish);
            expect(game.state.flags.port_appointed).toBe(id === 'independent' ? 'merit' : id === 'acting' ? 'acting' : 'opp');
            expect(game.state.flags.corruption || 0).toBe(0);
          }
        }
      }
    }
  });

  it('buys different numbers of real votes and different spending ceilings on the same campaign', () => {
    const ceilings: number[] = [], votes: number[] = [];
    for (const choice of Object.values(terms)) {
      const { game, warnings } = runRoute({ seed: 435, until: 2.3, picks: {
        'term-port': [/independent shortlist/i],
        'term-budget-bargain': [districts.public, choice],
        'term-budget-vote': [/call the senate vote/i],
      } });
      expect(warnings).toEqual([]);
      votes.push(50 + Number(game.state.flags['vote.term_budget.margin']));
      ceilings.push(Number(game.state.flags.budget_ceiling));
    }
    for (const values of [votes, ceilings]) {
      expect(values[1]!).toBeGreaterThan(values[0]!);
      expect(values[2]!).toBeGreaterThan(values[1]!);
    }
  });

  it('keeps the contracts, the deputy and the displaced director straight in either meeting order', () => {
    for (const id of ['neri', 'second'] as const) for (const move of [false, true]) {
      for (const auditFirst of [false, true]) for (const answer of ['joint', 'selective'] as const) {
        const port = fixture(2, 1, { opp_price_1: 1 });
        play(port, 'term-port', directors[id].picks);
        const game = sitting(port, 4, 1);
        Object.assign(game.state.flags, { port_service_terms: 'open', informants: 1 });
        game.state.completedScenes.push('p2-kesht');
        const audit = () => play(game, accounts, [answers[answer]]);
        const review = () => play(game, 'institution-kesht-referral', [move ? /move him/i : /director stays/i]);
        if (auditFirst) {
          audit();
          expect(review().heard).toContain(answer === 'joint' ? 'two tug orders' : 'already before a committee');
        } else {
          review();
          const lines = audit().heard;
          expect(lines).toContain(move ? 'director you moved' : directors[id].line);
          expect(lines.includes('Neri signed')).toBe(id === 'neri' && !move);
        }
        const gate = play(sitting(game, 4, 2), 'region-ibicui-port-gate');
        expect(gate.heard.includes("Sunday's relief tug")).toBe(answer === 'joint');
        expect(gate.offered.includes('Offer a permanent settlement')).toBe(!move);
      }
    }
  });

  it('keeps the committee open even when Lara has no personal gain and founded no department', () => {
    const accountsGame = fixture(4, 1, { port_service_terms: 'rota' });
    play(accountsGame, accounts, [answers.selective]);
    for (const response of ['records', 'counsel', 'skip']) {
      const committee = sitting(accountsGame, 7, 3);
      expect(committee.state.flags.case_source).toBe('port');
      if (response !== 'skip') {
        const scene = play(committee, 'term-case', [response === 'counsel' ? /counsel/i : /submit the authorized/i]);
        expect(scene.heard).toContain('second bill');
      }
      const hearing = sitting(committee, 8, 1);
      expect(hearing.state.flags.hearing_requested).toBe(true);
      expect(hearing.state.flags.hearing_records === 'withheld').toBe(response === 'skip');
      expect(play(hearing, 'term-hearing').heard).toContain('Two skippers');
    }
  });

  it('keeps a free exit, honours a prepared inspection at zero time, and leaves older saves alone', () => {
    const old = fixture(4, 1);
    expect(old.isAvailable(old.scene(accounts)!)).toBe(false);
    for (const term of Object.keys(terms)) {
      const game = fixture(4, 1, { port_service_terms: term });
      game.state.resources.PT = 0;
      const scene = play(game, accounts, [/both orders on the public docket|give the board a sitting/i, /pay both crews/i]);
      expect(game.state.flags.port_accounts).toBe(term === 'open' ? 'joint' : 'paid');
      expect(scene.offered).toContain('Pay both crews');
    }
    const empty = fixture(2, 2);
    empty.state.resources.IPI = 0;
    const budget = play(empty, 'term-budget-bargain', [terms.open, terms.rota]);
    expect(budget.offered).not.toContain('Open the night work');
    expect(empty.state.flags.port_service_terms).toBe('rota');
  });

  it('turns each documented presidential intervention into testimony if Justice has its own department', () => {
    for (const term of Object.keys(terms)) for (const answer of Object.keys(answers)) {
      const f = { port_service_terms: term, ...(answer === 'skipped' ? {} : { port_accounts: answer }) };
      const game = fixture(6, 1, { ...f, anticorruption_formed: true });
      const scene = play(game, 'term-files-reckoning', [/give the department what/i]);
      const exposed = term === 'preference' || answer === 'bargain' || answer === 'selective';
      expect(game.state.flags.own_file).toBe(exposed ? 'cooperate' : undefined);
      if (exposed) expect(scene.heard).toContain(answer === 'bargain' ? 'rota came from' :
        answer === 'selective' ? 'second one' : 'letter you signed');
    }
  });

  it.each([
    ['clean', terms.open, answers.joint, false],
    ['capture', terms.preference, answers.bargain, false],
    ['selective', terms.rota, answers.selective, true],
    ['absent', terms.rota, undefined, true],
  ] as const)('plays %s through the calendar to an ending', (_name, term, answer, skipPort) => {
    const route = runRoute({ seed: 435, first: [accounts], skip: [...(skipPort ? ['term-port'] : []), ...(answer ? [] : [accounts])],
      picks: { 'term-budget-bargain': [term], ...(answer ? { [accounts]: [answer] } : {}) } });
    expect(route.warnings).toEqual([]);
    expect(route.game.state.ended).toBe(true);
    expect(route.game.state.flags.port_service_terms).toBe(Object.keys(terms).find(k => terms[k as keyof typeof terms] === term));
    expect(route.game.state.flags.port_accounts).toBe(Object.keys(answers).find(k => answer && answers[k as keyof typeof answers] === answer));
    if (skipPort) expect(route.played).not.toContain('term-port');
  });
});

describe('Corvel trench schedule', () => {
  for (const binder of ['corvel_costed', 'corvel_held', 'corvel_to_salgado', 'unopened']) {
    it(binder + ' across the three builders, divided and undivided tender, and a held order', () => {
      for (const [choice, builder, split, turns] of [
        [/renegotiate/i, 2, false, 3], [/pay their prices/i, 1, false, 2],
        [/cancel the contract/i, 3, false, 4], [/cancel the contract/i, 3, true, 3],
      ] as const) {
        const g = fixture(3, 1, { great_project: 6, ...(binder === 'unopened' ? {} : { [binder]: true }) });
        g.state.resources.PT = 2;
        play(g, 'p2-contractor', [choice, split ? /trenches separately/i : /single tender/i]);
        expect(g.state.flags.contractor).toBe(builder);
        expect(!!g.state.flags.corvel_separate_lot).toBe(split);
        expect(g.state.resources.PT).toBe(split && binder !== 'corvel_costed' ? 1 : 2);
        for (const hold of [false, true]) {
          const award = sitting(g, 3, 3);
          play(award, 'term-award-1-6', hold ? [/reserve the capital/i] : [/lower blocks/i, /concession to a private operator/i]);
          expect(award.state.flags.project1_due).toBe(hold ? undefined : award.state.turnIndex + turns);
          if (split && !hold) {
            award.state.flags.project2_awarded = 6;
            recordTermDecision(award.state, 'term-award-2-6');
            expect(award.state.flags.project2_due).toBe(award.state.turnIndex + 2);
          }
        }
      }
    });
  }
});
