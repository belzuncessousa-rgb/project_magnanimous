import { integrityStep } from '../../src/game/integrity';
import { describe, expect, it } from 'vitest';
import { content, runRoute } from './harness';
import { Game } from '../../src/game/game';
import {
  ELECTION_TUNING as T, decideElection, electionBreakdown, electionRead, regionScores, stateReason,
} from '../../src/game/election';
import { countElection, resolveElection, resolveRunoff } from '../../src/game/term';
import { electionStateRows } from '../../src/ui/screens';
import type { GameState } from '../../src/core/types';

// The read before the vote and the reasons after it (election dossier 7.2; _MERGED-PROPOSAL.md sections C, D2, D3).
const REGIONS = ['tekoku', 'ibicui', 'mognagna', 'tapira', 'ibira'];

function at(chapter: number, turn: number, flags: Record<string, unknown> = {}): Game {
  const game = Game.newGame(content);
  game.state.chapter = chapter; game.state.turn = turn;
  Object.assign(game.state.flags, flags);
  return game;
}
/** Lara's score in a state moved by `points` through its living conditions baseline (0.8 a point, capped at 6). */
function lift(state: GameState, region: string, points: number): void {
  state.flags['baseline.col.' + region] = state.regions[region]!.col - points / T.col;
}
/** Makes a state Lara's (her compass, better living conditions) or a rival's (his party's compass). */
function give(state: GameState, region: string, to: 'lara' | 'lucas' | 'solano'): void {
  const r = state.regions[region]!;
  r.compass = { ...(to === 'lara' ? state.compass : state.actors[to === 'lucas' ? 'cp' : 'nf']!.compass!) };
  if (to === 'lara') lift(state, region, 6);
}
/** Plays one scene taking the listed picks in order; returns every line shown and the labels offered at each choice. */
function play(game: Game, id: string, picks: RegExp[] = []): { heard: string[]; offered: string[][] } {
  const runner = game.startScene(id);
  const heard: string[] = [], offered: string[][] = [];
  const queue = [...picks];
  for (let step = 0; step < 500; step++) {
    const item = runner.next();
    if (item.type === 'prose') heard.push(`${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`);
    if (item.type === 'ui' && item.arg === 'election-count') countElection(game.state);
    if (item.type === 'end') { expect(runner.warnings, id).toEqual([]); game.completeScene(id, item.nextScene); break; }
    if (item.type === 'choices') {
      const options = item.options.filter(option => option.affordable && !option.locked);
      offered.push(options.map(option => option.choice.label));
      const index = queue.findIndex(pick => options.some(option => pick.test(option.choice.label)));
      const chosen = index >= 0 ? options.find(option => queue[index]!.test(option.choice.label))! : options[0]!;
      if (index >= 0) queue.splice(index, 1);
      runner.choose(chosen.index);
    }
  }
  return { heard, offered };
}
const said = (heard: string[], pattern: RegExp) => heard.filter(line => pattern.test(line));

describe('electionRead: one function, words only', () => {
  it('writes ahead / close / behind and the main rival for every state, and nothing numeric', () => {
    const { state } = at(8, 1);
    electionRead(state);
    for (const region of REGIONS) {
      expect(['ahead', 'close', 'behind']).toContain(state.flags['record.read.' + region]);
      expect(['lucas', 'solano']).toContain(state.flags['record.main_rival.' + region]);
      expect(['rose', 'flat', 'fell']).toContain(state.flags['record.col.' + region]);
    }
    expect(['lucas', 'solano']).toContain(state.flags['record.main_rival']);
    expect(['lara', 'lucas', 'solano', 'none']).toContain(state.flags['record.states_leader']);
    for (const [key, value] of Object.entries(state.flags)) if (key.startsWith('record.')) expect(typeof value, key).not.toBe('number');
    expect(REGIONS.filter(region => state.flags['record.closest.' + region])).toHaveLength(2);
  });

  it('the words follow her margin over her stronger rival in the state', () => {
    const { state } = at(8, 1);
    give(state, 'mognagna', 'lara');
    give(state, 'ibicui', 'lucas');
    electionRead(state);
    expect(state.flags['record.read.mognagna']).toBe('ahead');
    expect(state.flags['record.read.ibicui']).toBe('behind');
    expect(state.flags['record.main_rival.ibicui']).toBe('lucas');
    // a state inside the margin a campaign can move is close, and is one of the two named to the aide: with her
    // compass and nothing else, Tapira is within a point of both rivals
    state.regions.tapira!.compass = { ...state.compass };
    const scores = regionScores(state, state.regions.tapira!);
    expect(Math.abs(scores.lara - Math.max(scores.lucas, scores.solano))).toBeLessThan(T.readClose);
    electionRead(state);
    expect(state.flags['record.read.tapira']).toBe('close');
    expect(state.flags['record.closest.tapira']).toBe(true);
  });

  it('names the first-round danger when she is third, and only then', () => {
    const third = at(8, 1).state;
    electionRead(third);
    // on inauguration day's numbers she would not reach the second round
    expect(decideElection({ ...third, flags: { ...third.flags, candidate: 'pm' } }).first.order[2]).toBe('lara');
    expect(third.flags['record.first_round_risk']).toBe(true);
    const ahead = at(8, 1).state;
    for (const region of REGIONS) give(ahead, region, 'lara');
    electionRead(ahead);
    expect(ahead.flags['record.first_round_risk']).toBeUndefined();
    expect(ahead.flags['record.states_leader']).toBe('lara');
  });

  it('a state that left the country is not read', () => {
    const { state } = at(8, 1);
    electionRead(state);
    expect(state.flags['record.read.tekoku']).toBeDefined();
    state.flags.tekoku_external_jurisdiction = 'independent';
    electionRead(state);
    expect(state.flags['record.read.tekoku']).toBeUndefined();
    expect(state.flags['record.closest.tekoku']).toBeUndefined();
  });

  it('is computed from the second reading on, and again when a term ends early', () => {
    const early = runRoute({ until: 5.1 });
    expect(early.game.state.flags['record.read.ibicui']).toBeDefined(); // the state is at the start of 5.2
    const before = runRoute({ until: 4.3 });
    expect(before.game.state.flags['record.read.ibicui']).toBeUndefined();
    // an early ending at any point writes it, so its epilogue reads no empty value
    const game = at(3, 2);
    expect(game.state.flags['record.read.ibicui']).toBeUndefined();
    game.state.flags.term_ending = 'removed';
    game.completeScene('p2-celia');
    for (const region of REGIONS) expect(game.state.flags['record.read.' + region]).toBeDefined();
    const turn = at(3, 2, { term_ending: 'resigned' });
    turn.startTurn();
    expect(turn.state.flags['record.read.mognagna']).toBeDefined();
  });
});

describe('Livia reads the states aloud', () => {
  const stateLine = /(Ibicuí|Mognagna|Tekoku|Tapira|Ibira) is (with you|close|Lucas's|Solano's)/;

  it('at 8.1, one line per state and no figures', () => {
    const game = at(8, 1, { candidate: 'pm' });
    give(game.state, 'mognagna', 'lara');
    // a president no other bench thinks well of: nothing comes to her from the coalition, and she is third
    for (const id of ['opp', 'cv']) game.state.actors[id]!.loyalty = 0;
    electionRead(game.state);
    const { heard } = play(game, 'term-public-record');
    const lines = said(heard, stateLine);
    expect(lines).toHaveLength(5);
    expect(lines.join(' ')).toMatch(/Mognagna is with you/);
    for (const line of lines) expect(line).not.toMatch(/\d/);
    expect(said(heard, /may not reach the second round/)).toHaveLength(1);
  });

  it('says nothing of the canvass when Lara is not standing', () => {
    const game = at(8, 1, { retired: true });
    electionRead(game.state);
    expect(said(play(game, 'term-public-record').heard, stateLine)).toHaveLength(0);
  });

  it('at the second reading the same read replaces the placeholder lines', () => {
    const { steps } = runRoute({
      until: 5.2, hear: /is with you|is close|is Lucas's|is Solano's|reads like|nobody has three|it would be you/i,
      skip: ['diplomacy-financing-request', 'p2-sadrah', 'p2-pryce'],
      deals: { term_pec: { pm: 'favours', ca: 'favours', cv: 'appeal', nf: 'appeal', fff: 'appeal', independents: 'swing' } },
      picks: {
        'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'party-ca-terms': [/selection rule goes in/i],
        'term-pec-vote': [/let the current rules stand/i], 'p3-crisis-impasse': [/hear the situation/i, /wait them out/i],
        'term-lessa-return': [/open the government's text/i, /consider one presidential vote/i, /include one presidential vote/i, /call the vote on this text/i],
      },
    });
    const heard = steps.find(step => step.scene === 'term-lessa-return')!.heard;
    expect(said(heard, stateLine)).toHaveLength(5);
    expect(said(heard, /reads like|nobody has three|it would be you/i)).toHaveLength(1);
  });

  it('the campaign office names the two close states and the first-round danger', () => {
    const game = at(8, 2, { candidate: 'pm' });
    electionRead(game.state);
    const { heard } = play(game, 'term-campaign', [/continue with the public appearances/i]);
    expect(said(heard, /is one of them/)).toHaveLength(2);
    expect(said(heard, /has you third/)).toHaveLength(1);
    const safe = at(8, 2, { candidate: 'pm' });
    for (const region of REGIONS) give(safe.state, region, 'lara');
    electionRead(safe.state);
    expect(said(play(safe, 'term-campaign', [/continue/i]).heard, /has you third/)).toHaveLength(0);
  });
});

describe('The forum: each rival puts the charge recorded for him', () => {
  const forum = (flags: Record<string, unknown>, picks: RegExp[] = [], setup?: (game: Game) => void) => {
    const game = at(8, 2, { candidate: 'pm', campaign_active: true, ...flags });
    setup?.(game);
    electionRead(game.state);
    return { game, ...play(game, 'term-forum', picks) };
  };

  it('a charge a scene wrote is the one he brings; without one the engine derives it from the record', () => {
    // the bench round at 4.1 wrote "taxes"
    const written = forum({ 'rival.lucas.charge': 'taxes' });
    expect(said(written.heard, /Treasury could not give up its receipts/)).toHaveLength(1);
    expect(written.game.state.flags['rival.lucas.charge']).toBe('taxes');
    // nothing written: arrears are Lucas's charge, submission is Solano's
    // (the charge of submission reads the relation: a Zharani partner in the mine is three points closer to Zharan)
    const derived = forum({ arrears: 30, zharan_in_ibira: true }, [], game => { game.state.countries.zharan!.relation += 3; });
    expect(derived.game.state.flags['rival.lucas.charge']).toBe('arrears');
    expect(derived.game.state.flags['rival.solano.charge']).toBe('sovereignty');
    expect(said(derived.heard, /owes its suppliers/)).toHaveLength(1);
    expect(said(derived.heard, /foreign banks and embassies/)).toHaveLength(1);
    // the charge is derived at 8.1, not before
    const early = at(6, 1, { arrears: 30 });
    electionRead(early.state);
    expect(early.state.flags['rival.lucas.charge']).toBeUndefined();
  });

  it('the bench round at 4.1 writes the charge the forum reads', () => {
    const { game } = runRoute({ until: 4.1, picks: { 'p2-reform-push': [/treasury cannot give up those receipts/i] } });
    expect(game.state.flags['rival.lucas.charge']).toBe('taxes');
  });

  it('"correct the factual error" is offered only when the record contradicts the charge', () => {
    // the forum opens in the green room (one choice); the answers are the second list offered
    // he charges her with holding the states' receipts; she enacted retention since
    const wrong = forum({ 'rival.lucas.charge': 'taxes', 'constitution.finance': 'retention' });
    expect(wrong.game.state.flags['record.charge_wrong.lucas']).toBe(true);
    expect(wrong.offered[1]!.some(label => /correct the error in lucas/i.test(label))).toBe(true);
    // the charge stands: no correction to offer
    const stands = forum({ 'rival.lucas.charge': 'taxes' });
    expect(stands.game.state.flags['record.charge_wrong.lucas']).toBeUndefined();
    expect(stands.offered[1]!.some(label => /correct the error in lucas/i.test(label))).toBe(false);
    // arrears that exist cannot be corrected; submission that never happened can
    const mixed = forum({ arrears: 30, 'rival.solano.charge': 'sovereignty', pryce_tone: 2 });
    expect(mixed.offered[1]!.some(label => /correct the error in lucas/i.test(label))).toBe(false);
    expect(mixed.offered[1]!.some(label => /correct the error in edvar solano/i.test(label))).toBe(true);
  });

  it('the answer counts in the closest state where that rival is the main rival', () => {
    const corrected = forum({ 'rival.solano.charge': 'sovereignty', pryce_tone: 2 }, [/correct the error in edvar solano/i]);
    const f = corrected.game.state.flags;
    const target = String(f.forum_state);
    expect(f['record.closest.' + target]).toBe(true);
    // the answer is approval in that state, for the day (TUNING.campaign.forum)
    const base = forum({}, []).game.state.regions;
    const moved = (run: { game: Game }) => { const id = String(run.game.state.flags.forum_state); return run.game.state.regions[id]!.approval - base[id]!.approval; };
    expect(moved(corrected)).toBeCloseTo(3);
    const programme = forum({}, [/enter the existing programme/i]);
    expect(moved(programme)).toBeCloseTo(1.5);
    const concede = forum({}, [/concede the point/i]);
    expect(moved(concede)).toBeCloseTo(-1.5);
    // the older answers are still there and count nothing
    const other = forum({}, [/explain which offices/i]);
    expect(other.game.state.flags.forum_state).toBeUndefined();
  });
});

describe('The reasons: why each state voted as it did', () => {
  it('the count writes a leader and a reason for every state in it', () => {
    const { state } = at(8, 3, { candidate: 'pm' });
    resolveElection(state);
    for (const region of REGIONS) {
      expect(['lara', 'lucas', 'solano']).toContain(state.flags['election.leader.' + region]);
      expect(typeof state.flags['election.reason.' + region]).toBe('string');
    }
    expect(REGIONS.filter(region => state.flags['election.closest.' + region])).toHaveLength(2);
    expect(REGIONS.filter(region => state.flags['election.decisive.' + region]).length).toBeLessThanOrEqual(3);
    // when Lara is not on the ballot there is a leader in each state and no reason of hers
    const handover = at(8, 3, { retired: true }).state;
    resolveElection(handover);
    expect(handover.flags['election.leader.ibicui']).toBeDefined();
    expect(handover.flags['election.reason.ibicui']).toBeUndefined();
  });

  it('the reason is the largest term in her margin: the largest gain where she leads, the largest loss where she trails', () => {
    const { state } = at(8, 3, { candidate: 'pm' });
    const region = state.regions.mognagna!;
    // she leads on a compass that fits the state
    region.compass = { ...state.compass };
    expect(stateReason(electionBreakdown(state, region), 'solano', true)).toBe('fit');
    // a state whose living conditions rose far more than anything else moved
    state.flags['baseline.approval.mognagna'] = 45; // no home base in this fixture
    region.compass = { ...state.actors.nf!.compass! };
    lift(state, 'mognagna', 6);
    const b = electionBreakdown(state, region);
    expect(stateReason({ ...b, lara: { ...b.lara, standing: { ...b.lara.standing, fit: b.solano.fit } } }, 'solano', true)).toBe('col');
    // a hearing that implicates her is the largest loss where she trails
    Object.assign(state.flags, { corruption: 3, crisis_avros: true, hearing_requested: true });
    integrityStep(state);
    const exposed = electionBreakdown(state, state.regions.tapira!);
    expect(exposed.lara.liability.scandal).toBeLessThan(-10);
    expect(stateReason({ ...exposed, lara: { ...exposed.lara, standing: { ...exposed.lara.standing, fit: exposed.lucas.fit } } }, 'lucas', false)).toBe('scandal');
    // where the cartels deliver the vote and nothing else moved, the reason is the local term
    const ruled = at(8, 3, { candidate: 'pm' }).state;
    ruled.actors.cartels!.loyalty = 3;
    const ibira = electionBreakdown(ruled, ruled.regions.ibira!);
    const only = { ...ibira, lara: { ...ibira.lara, standing: { base: 21, fit: ibira.solano.fit, ticket: 0, candidacy: 0, home: 0 }, local: { col: 0, approval: 0, local: ibira.lara.local.local }, national: { growth: 0, coalition: 0 }, liability: { scandal: 0 } } };
    expect(ibira.lara.local.local).toBeGreaterThan(0);
    expect(stateReason(only, 'solano', true)).toBe('local');
    // submission is Solano's gain and nobody else's
    const deferent = at(8, 3, { candidate: 'pm' }).state;
    deferent.countries.zharan!.relation += 5;
    const d = electionBreakdown(deferent, deferent.regions.tekoku!);
    const flat = { ...d, lara: { ...d.lara, standing: { ...d.lara.standing, fit: d.solano.fit, home: 0 }, local: { col: 0, approval: 0, local: 0 }, national: { growth: 0, coalition: 0 } } };
    expect(stateReason(flat, 'solano', false)).toBe('foreign');
    expect(stateReason(flat, 'lucas', false)).toBe('fit');
  });

  it('the count preserves the exact shares for the broadcast and a separate leader for each domestic state', () => {
    const { state } = at(8, 3, { candidate: 'pm' });
    resolveElection(state);
    const rows = electionStateRows(state);
    expect(rows.map(row => row.id).sort()).toEqual([...REGIONS].sort());
    for (const row of rows) {
      expect(['lara', 'lucas', 'solano']).toContain(row.leader);
      const ids = ['lara', 'lucas', 'solano'];
      const shares = ids.map(id => Number(state.flags[`election.share.${row.id}.${id}`]));
      expect(shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
      expect(shares[ids.indexOf(row.leader)]).toBe(Math.max(...shares));
    }
    state.flags.tekoku_external_jurisdiction = 'independent';
    delete state.flags.election_winner; delete state.flags.runoff;
    resolveElection(state);
    expect(electionStateRows(state)).toHaveLength(4);
  });
});

describe('Between the rounds and on the night', () => {
  /** A first round with no majority: three smaller states for Lara, Ibicuí for Lucas, Tekoku for Solano. */
  function split(): Game {
    const game = at(8, 3, { candidate: 'pm', campaign_active: true });
    give(game.state, 'mognagna', 'lara'); give(game.state, 'ibira', 'lara'); give(game.state, 'tapira', 'lara');
    give(game.state, 'ibicui', 'lucas'); give(game.state, 'tekoku', 'solano');
    return game;
  }

  it('the count happens inside the scene, and the runoff scene explains the first round state by state', () => {
    const game = split();
    const first = play(game, 'term-election');
    expect(game.state.flags.runoff).toBe(true);
    expect(game.state.flags.runoff_lara).toBe(true);
    expect(said(first.heard, /called a second round, and your name is in it/)).toHaveLength(1);
    expect(game.state.flags.election_winner).toBeUndefined();
    const second = play(game, 'term-runoff', [/stand on the programme/i, /wait for the second return/i]);
    // the first round is explained before the choice (five states); the second return is explained again on the night
    const all = said(second.heard, /(voted for what changed there|stayed with you|stayed with Lucas|went to Lucas|went to Solano)/);
    expect(all).toHaveLength(10);
    const lines = all.slice(0, 5);
    expect(lines.join(' ')).toMatch(/Ibicuí stayed with Lucas/);
    expect(lines.join(' ')).toMatch(/Tekoku went to Solano/);
    for (const line of lines) expect(line).not.toMatch(/\d/);
    expect(said(second.heard, /was close\. A statement on the programme/)).toHaveLength(2);
    expect(game.state.flags.election_winner).toBeDefined();
  });

  it('"stand on the programme" counts in the two closest states; no further appearances gives it up', () => {
    const stand = split();
    play(stand, 'term-election');
    const closest = REGIONS.filter(region => stand.state.flags['election.closest.' + region]);
    expect(closest).toHaveLength(2);
    const approval = (game: Game) => Object.fromEntries(REGIONS.map(region => [region, game.state.regions[region]!.approval]));
    const before = approval(stand);
    play(stand, 'term-runoff', [/stand on the programme/i, /wait for the second return/i]);
    // the statement is approval in the two closest states (TUNING.campaign.statement), and nowhere else
    for (const region of REGIONS) expect(stand.state.regions[region]!.approval).toBeCloseTo(before[region]! + (closest.includes(region) ? 1.5 : 0));
    const quiet = split();
    play(quiet, 'term-election');
    const quietBefore = approval(quiet);
    play(quiet, 'term-runoff', [/make no further appearances/i, /wait for the second return/i]);
    expect(approval(quiet)).toEqual(quietBefore);
    // counted once, however often the count is asked for
    resolveRunoff(stand.state);
    for (const region of closest) expect(stand.state.regions[region]!.approval).toBeCloseTo(before[region]! + 1.5);
  });

  it('the election-night call goes whichever way the result went, and is warmer when a bond exists', () => {
    // she wins in the first round: the runner-up calls her
    const won = at(8, 3, { candidate: 'pm' });
    for (const region of REGIONS) give(won.state, region, 'lara');
    const plain = play(won, 'term-election');
    expect(won.state.flags.election_winner).toBe('lara');
    const caller = won.state.flags['election.runner_up'] === 'lucas' ? 'Lucas Belzens' : 'Edvar Solano';
    expect(said(plain.heard, new RegExp(`^${caller}: Madam President\\. My party recognises the result`))).toHaveLength(1);
    expect(said(plain.heard, /You earned it/)).toHaveLength(0);
    const warm = at(8, 3, { candidate: 'pm', 'bond.lucas': 2, 'bond.solano': 2 });
    for (const region of REGIONS) give(warm.state, region, 'lara');
    expect(said(play(warm, 'term-election').heard, /You earned it/)).toHaveLength(1);
    // she loses: she calls the winner, on the night the count decides it (the first round or the second)
    const lost = at(8, 3, { candidate: 'pm', campaign_active: true });
    for (const region of ['mognagna', 'ibira', 'tapira', 'tekoku']) give(lost.state, region, 'solano');
    give(lost.state, 'ibicui', 'lara');
    const night = play(lost, 'term-election').heard;
    if (lost.state.flags.runoff) night.push(...play(lost, 'term-runoff', [/stand on the programme|ask the transition office/i, /wait for the second return/i]).heard);
    expect(lost.state.flags.election_winner).toBe('solano');
    expect(said(night, /You ask the switchboard for Edvar Solano/)).toHaveLength(1);
    expect(said(night, /My office will write to yours/)).toHaveLength(1);
    expect(said(night, /recognises the result/)).toHaveLength(0);
    // out in the first round: the second round is between the rivals, and she still calls whoever wins it
    const out = at(8, 3, { candidate: 'pm', campaign_active: true });
    give(out.state, 'ibicui', 'lucas'); give(out.state, 'mognagna', 'lara'); give(out.state, 'tekoku', 'solano');
    const first = play(out, 'term-election').heard;
    expect(out.state.flags.runoff).toBe(true);
    expect(out.state.flags.runoff_lara).toBe(false);
    expect(said(first, /Your name is not in it/)).toHaveLength(1);
    const second = play(out, 'term-runoff', [/ask the transition office/i, /wait for the second return/i]).heard;
    expect(out.state.flags.term_ending).toBe('defeated');
    expect(said(second, /You ask the switchboard for/)).toHaveLength(1);
  });

  it('the epilogue opens with the decisive states', () => {
    const game = split();
    play(game, 'term-election');
    play(game, 'term-runoff', [/stand on the programme/i, /wait for the second return/i]);
    expect(game.state.flags.term_ending).toMatch(/reelected|defeated/);
    const decisive = REGIONS.filter(region => game.state.flags['election.decisive.' + region]);
    expect(decisive.length).toBeGreaterThanOrEqual(2);
    expect(decisive.length).toBeLessThanOrEqual(3);
    const { heard } = play(game, 'term-epilogue');
    expect(said(heard, /(voted for what changed there in four years|stayed with you|stayed with Lucas Belzens|went to Edvar Solano)/)).toHaveLength(decisive.length);
  });
});

// Author's decision, 1 December 2026: on the Capital Party ticket Lucas Belzens is her running mate and the Popular
// Movement runs its own candidate (Pelan Avros, or the bench's new leader), who holds the third lectern.
describe('The Capital Party ticket: Lucas beside her, the Movement against her', () => {
  const file = [/accept the capital party invitation/i, /file the capital party/i];

  it('at the nomination Lucas takes the second line in person and the Movement sends its own name', () => {
    const game = at(8, 1, { cp_nomination_platform: true });
    const { heard } = play(game, 'term-nomination', file);
    const f = game.state.flags;
    expect(f).toMatchObject({ candidate: 'cp', running_mate: 'lucas', 'record.third_candidate': 'pm' });
    expect(said(heard, /Lucas checks the order of the names/)).toHaveLength(1);
    expect(said(heard, /^Lucas Belzens: Vento and Belzens/)).toHaveLength(1);
    expect(said(heard, /^Pelan Avros: Then the conference sends me/)).toHaveLength(1);
    expect(said(heard, /bench's leader/)).toHaveLength(0);
    for (const region of REGIONS) expect(['pm', 'solano']).toContain(f['record.main_rival.' + region]);
    // a bond colours his line; with Avros charged the bench's new leader is the name
    const warm = at(8, 1, { cp_nomination_platform: true, 'bond.lucas': 2, avros_charged: true, avros_outcome: 1, bench_leader: 'reformer' });
    const second = play(warm, 'term-nomination', file).heard;
    expect(said(second, /spent more time negotiating with you/)).toHaveLength(1);
    expect(said(second, /^Pelan Avros:/)).toHaveLength(0);
    expect(said(second, /^Bench clerk: The conference has voted to send its own name against you\. It is the bench's leader/)).toHaveLength(1);
    // on her own party's ticket the beat does not play
    const own = at(8, 1);
    const third = play(own, 'term-nomination', [/seek the popular movement/i, /file the popular movement/i]).heard;
    expect(own.state.flags.running_mate).toBeUndefined();
    expect(said(third, /second/i)).toHaveLength(0);
  });

  it('at the forum Lucas has no lectern and the Movement\'s candidate answers for what already happened', () => {
    const forum = (flags: Record<string, unknown>, picks: RegExp[] = []) => {
      const game = at(8, 2, { candidate: 'cp', running_mate: 'lucas', campaign_active: true, ...flags });
      electionRead(game.state);
      return { game, ...play(game, 'term-forum', picks) };
    };
    const avros = forum({ 'rival.lucas.charge': 'taxes', 'pm_market.tax': true, 'pm_market.veto': true, avros_outcome: 2, 'bench_debt.pm': true, bench_debts: 'broken' });
    expect(said(avros.heard, /^Lucas Belzens:/)).toHaveLength(1); // at the door, not at a lectern
    expect(said(avros.heard, /front row/)).toHaveLength(1);
    expect(said(avros.heard, /Treasury could not give up its receipts/)).toHaveLength(0);
    expect(said(avros.heard, /^Pelan Avros:/)).toHaveLength(5);
    expect(said(avros.heard, /What did the Movement get for them/)).toHaveLength(1);
    expect(said(avros.heard, /took no position/)).toHaveLength(1);
    expect(avros.offered[1]!.some(label => /lucas/i.test(label))).toBe(false);
    expect(avros.offered[1]!.some(label => /answer the movement/i.test(label))).toBe(true);
    // only what applies is said; with Avros gone the bench's leader stands there
    const plain = forum({});
    expect(said(plain.heard, /^Pelan Avros:/)).toHaveLength(1);
    const leader = forum({ avros_outcome: 3, bench_leader: 'statist', 'pm_market.tax': true });
    expect(said(leader.heard, /^Pelan Avros:/)).toHaveLength(0);
    expect(said(leader.heard, /^Movement bench leader:/)).toHaveLength(2);
    // the answer to the Movement counts as standing on the programme
    const answered = forum({}, [/answer the movement/i]);
    expect(answered.game.state.flags.forum_answer).toBe('programme');
    expect(answered.game.state.flags.forum_state).toBeDefined();
    // on her own ticket none of it plays
    const own = at(8, 2, { candidate: 'pm', campaign_active: true });
    electionRead(own.state);
    const heard = play(own, 'term-forum').heard;
    expect(said(heard, /Pelan Avros|Movement bench leader|front row/)).toHaveLength(0);
  });

  it('the count, the call and the handover name the Movement, never Lucas as a rival', () => {
    // the Movement's candidate wins: Mognagna, Ibira and Tapira stay with the Movement
    const lost = at(8, 3, { candidate: 'cp', running_mate: 'lucas', campaign_active: true });
    for (const id of ['mognagna', 'ibira', 'tapira']) lost.state.regions[id]!.compass = { ...lost.state.actors.pm!.compass! };
    give(lost.state, 'tekoku', 'solano');
    const night = play(lost, 'term-election').heard;
    if (lost.state.flags.runoff) night.push(...play(lost, 'term-runoff', [/stand on the programme|ask the transition office/i, /wait for the second return/i]).heard);
    expect(lost.state.flags.election_winner).toBe('pm');
    expect(said(night, /^Lucas Belzens:/)).toHaveLength(1); // beside her, waiting for the return
    expect(said(night, /(went to|stayed with) Lucas/)).toHaveLength(0);
    expect(said(night, /Mognagna (stayed with|went to) the Movement/).length).toBeGreaterThanOrEqual(1);
    expect(said(night, /You ask the switchboard for the Movement's candidate/)).toHaveLength(1);
    expect(said(night, /^Pelan Avros: Thank you, Madam President/)).toHaveLength(1);
    const names = electionStateRows(lost.state).map(row => row.leader);
    expect(names).toContain('pm');
    expect(names).not.toContain('lucas');
    const epilogue = play(lost, 'term-epilogue', [/put the outstanding requests/i]).heard;
    expect(said(epilogue, /The certified return names Pelan Avros/)).toHaveLength(1);
    expect(said(epilogue, /Pelan Avros comes up the stairs himself/)).toHaveLength(1);
    expect(said(epilogue, /Lucas Belzens stood second on your ticket/)).toHaveLength(1);
    expect(said(epilogue, /opposes you in public|speaks of you correctly/)).toHaveLength(0);
    // she wins: the Movement's candidate telephones, and Lucas takes the oath beside her
    const won = at(8, 3, { candidate: 'cp', running_mate: 'lucas', avros_charged: true, avros_outcome: 1 });
    for (const region of REGIONS) give(won.state, region, 'lara');
    const heard = play(won, 'term-election').heard;
    if (won.state.flags.runoff) heard.push(...play(won, 'term-runoff', [/stand on the programme/i, /wait for the second return/i]).heard);
    expect(won.state.flags.election_winner).toBe('lara');
    if (won.state.flags['election.runner_up'] === 'pm') expect(said(heard, /^Movement bench leader: Madam President\. The Movement recognises the result/)).toHaveLength(1);
    else expect(said(heard, /^Edvar Solano: Madam President\. My party recognises the result/)).toHaveLength(1);
    expect(said(play(won, 'term-epilogue').heard, /Lucas Belzens will take the oath as Vice President/)).toHaveLength(1);
  });

  it('Livia\'s canvass at 8.1 and the answer from the other lectern follow the new field', () => {
    const game = at(8, 1, { candidate: 'cp', running_mate: 'lucas' });
    for (const id of ['mognagna', 'ibira']) game.state.regions[id]!.compass = { ...game.state.actors.pm!.compass! };
    electionRead(game.state);
    const { heard } = play(game, 'term-public-record');
    expect(said(heard, /(Ibicuí|Mognagna|Tekoku|Tapira|Ibira) is (with you|close|the Movement's|Solano's)/)).toHaveLength(5);
    expect(said(heard, /is Lucas's|Lucas is the one to beat|If Lucas and Solano/)).toHaveLength(0);
    expect(said(heard, /Mognagna is (the Movement's|close\. The Movement is the one to beat there)/)).toHaveLength(1);
    expect(said(heard, /with Lucas's people counting for us/)).toHaveLength(1);
    const lectern = at(8, 2, { candidate: 'cp', campaign_active: true, 'record.main_rival': 'pm', 'address.economy': true });
    const answer = play(lectern, 'term-other-lectern', [/let it stand/i]);
    expect(said(answer.heard, /^Pelan Avros:/)).toHaveLength(1);
    expect(said(answer.heard, /^(Lucas Belzens|Edvar Solano):/)).toHaveLength(0);
    expect(answer.offered[0]!.some(label => /he has the fact wrong/i.test(label))).toBe(false);
  });
});
