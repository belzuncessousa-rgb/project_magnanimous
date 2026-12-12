// The year's count at Sugar Bay (`party-faith-count`, 7.2): the old church and the Tabernacle in one room, an optional
// stop of its own at Sugar Bay in the week of the last service run (3 December: no longer hosted inside that meeting). One scene, four rooms by how the president approached religion, and one hidden door.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { content, runRoute } from './harness';
import { gameAt, play, type Played } from './round2-labour-projects.test';
import { faithAllied } from '../../src/game/record';

type Flags = Record<string, string | number | boolean>;
const ID = 'party-faith-count';
const said = (played: Played, pattern: RegExp) => played.lines.some(line => pattern.test(line));
const count = (flags: Flags, picks: RegExp[] = [], more?: (game: ReturnType<typeof gameAt>) => void) => {
  const game = gameAt(7, 2, { first_budget_signed: true, ...flags });
  game.state.completedScenes.push('term-late-services');
  more?.(game);
  return { game, played: play(game, ID, picks) };
};
const DOOR: Flags = { holy_visit: 'pastoral', church_donations_position: 'register', church_donations_scope: 'register', muul_bridge_possible: true };
const ONE_HALL = /one hall, with both your names/i;

describe('The year\'s count: one meeting for both churches', () => {
  it('is an optional stop of its own at Sugar Bay at 7.2, beside the last service run, which carries one line of invitation', () => {
    const game = gameAt(7, 2, { first_budget_signed: true });
    const scene = game.scene(ID)!;
    expect(game.hostsOf(scene)).toEqual([]);
    expect(scene.meta.location).toBe('sugar-bay');
    expect(game.isRequired(scene)).toBe(false);
    expect(game.availableScenes().map(s => s.id)).toEqual(expect.arrayContaining(['term-late-services', ID]));
    const services = play(game, 'term-late-services');
    expect(said(services, /Both churches are bringing their accounts to Sugar Bay.*dry season/i)).toBe(true);
    expect(game.followUp(['term-late-services'])).toBeUndefined();
    // only in that turn, and the invitation is not repeated once the count has been attended
    for (const [chapter, turn] of [[7, 1], [7, 3]]) expect(gameAt(chapter!, turn!, { first_budget_signed: true }).isAvailable(scene), `${chapter}.${turn}`).toBe(false);
    const after = gameAt(7, 2, { first_budget_signed: true });
    after.state.completedScenes.push(ID);
    expect(said(play(after, 'term-late-services'), /Both churches are bringing their accounts to Sugar Bay/i)).toBe(false);
  });

  it('when Owin Dara has left, the acting minister conducts and no line of narration names him', () => {
    for (const flags of [{}, { pulpit_tour: true }, { holy_visit: 'state' }, { holy_visit: 'declined' }] as Flags[]) {
      const { played } = count({ ...flags, dara_resigned: true });
      expect(played.speakers).toContain('Acting Health Minister');
      expect(played.speakers).not.toContain('Owin Dara');
      expect(played.lines.filter(line => /Dara/.test(line)), JSON.stringify(flags)).toEqual([]);
    }
    // and the invitation in the service run is his successor's too
    const game = gameAt(7, 2, { first_budget_signed: true, dara_resigned: true });
    expect(play(game, 'term-late-services').lines.filter(line => /Both churches are bringing their accounts to Sugar Bay/.test(line))[0]).toMatch(/^Acting Health Minister: /);
  });

  it('the quiet room does not pretend calm on the eve of the vigil: buses at the wall, and Muul says where the prayer is going', () => {
    const meter = (value: number, fired = false) => (game: ReturnType<typeof gameAt>) => { game.state.crisis.faith_unrest = { meter: value, fired, signalled: true }; if (fired) game.state.flags.crisis_faith_unrest = true; };
    const eve = count({}, [], meter(6.5)).played;
    expect(said(eve, /buses drawn up along the cathedral wall/i)).toBe(true);
    expect(said(eve, /to take it to the Federal Esplanade, under your windows/i)).toBe(true);
    // further from it, only that the prayer has moved outside the municipal offices; far from it, nothing
    const warned = count({}, [], meter(5)).played;
    expect(said(warned, /meets outside the municipal offices now/i)).toBe(true);
    expect(said(warned, /Federal Esplanade/i)).toBe(false);
    expect(said(count({}, [], meter(3)).played, /municipal offices|Esplanade/i)).toBe(false);
    // a vigil that already happened is told as it was answered, never as something still to come
    const ran = count({ vigil_response: 'run' }, [], meter(7.6, true)).played;
    expect(said(ran, /vigil is still on the Esplanade/i)).toBe(true);
    expect(said(ran, /hired those buses/i)).toBe(false);
    // a president who met Faith and Family, whatever she answered, is not in the meter's neglect: no buses
    const met = count({ fff_negotiating_relationship: true }, [], game => { meter(6.5)(game); game.state.completedScenes.push('party-fff-centre'); }).played;
    expect(said(met, /buses|Esplanade/i)).toBe(false);
  });

  it('nobody claims a vote the game never held, and "you told each of us no" is said only to a president who did', () => {
    const pulpit = count({ fff_deal: 'donations', church_donations_position: 'withdrawn' }).played;
    expect(said(pulpit, /voted as it promised/i)).toBe(false);
    expect(said(pulpit, /owes you its votes/i)).toBe(true);
    // received Muul alone on the night of the vigil: a bargain with Faith and Family's bench, not a refusal
    const vigil = count({ vigil_response: 'muul', muul_bridge: true, fff_baal_hostile: true }).played;
    expect(vigil.beats).toEqual(['law-decide']);
    expect(said(vigil, /told each of us no/i)).toBe(false);
    expect(said(vigil, /you received Pastor Muul and gave his bench your word/i)).toBe(true);
    // only a break with Baal at his studio: neither sentence
    const quarrel = count({ pulpit_tour: true, fff_baal_hostile: true }).played;
    expect(said(quarrel, /told each of us no|received Pastor Muul/i)).toBe(false);
    expect(said(quarrel, /You and I have quarrelled/i)).toBe(true);
    // exactly one ask is spoken in every case
    for (const p of [vigil, quarrel, count({ holy_visit: 'declined' }).played, count({ church_donations_position: 'register' }).played])
      expect(p.lines.filter(line => /we ask together|ask together\.|We ask one thing, together/i.test(line))).toHaveLength(1);
  });

  it.each([
    ['pulpit', { pulpit_tour: true, faith_concession: 'holiday' }, 'room-pulpit', 'pulpit-decide'],
    ['pulpit, and the Holy Father received as well', { pulpit_tour: true, holy_visit: 'state' }, 'room-pulpit', 'pulpit-decide'],
    ['the clause withdrawn for the Front\'s votes', { fff_deal: 'donations', church_donations_position: 'withdrawn' }, 'room-pulpit', 'pulpit-decide'],
    ['the old church', { holy_visit: 'state' }, 'room-parish', 'parish-decide'],
    ['the parish kitchens, and the gifts taxed', { communion_kitchens: 'offered', church_donations_position: 'backed', 'vote.church_donations': 'passed' }, 'room-parish', 'parish-decide'],
    ['secular: the register', { church_donations_position: 'register', holy_visit: 'pastoral' }, 'room-law', 'law-decide'],
    ['secular: each church told no', { holy_visit: 'declined', communion_kitchens: 'state' }, 'room-law', 'law-decide'],
    ['a tour, then a break with Baal', { pulpit_tour: true, fff_baal_hostile: true }, 'room-law', 'law-decide'],
    ['nothing answered', {}, 'room-quiet', 'quiet-decide'],
    ['correct with both', { holy_visit: 'pastoral', fff_negotiating_relationship: true }, 'room-quiet', 'quiet-decide'],
  ] as [string, Flags, string, string][])('%s: the room and its own options', (_name, flags, room, decide) => {
    const { played } = count(flags);
    expect([...new Set(played.beats)]).toEqual([decide]);
    const beat = content.scenes.find(s => s.id === ID)!.beats.find(b => b.id === room)!;
    expect(beat).toBeDefined();
    // each room has its own people at ease
    if (room === 'room-pulpit') expect(said(played, /told them you would come/i)).toBe(true);
    if (room === 'room-parish') { expect(said(played, /sends his regrets/i)).toBe(true); expect(played.speakers).not.toContain('Suren Baal'); }
    if (room === 'room-law') expect(said(played, /we agree about your Treasury/i)).toBe(true);
    if (room === 'room-quiet') expect(said(played, /forgive us for starting without you|we've already started/i)).toBe(true);
    expect(played.offered.some(label => ONE_HALL.test(label))).toBe(false);
  });

  it('the quiet room tells the president who answered nothing from the one who was correct with both', () => {
    const ignored = count({}).played;
    expect(said(ignored, /four years since the government sent anyone/i)).toBe(true);
    expect(said(ignored, /Solano's office/i)).toBe(true);
    const correct = count({ holy_visit: 'pastoral', fff_negotiating_relationship: true }).played;
    expect(said(correct, /quite fair to both of us/i)).toBe(true);
    expect(said(correct, /Solano's office/i)).toBe(false);
    expect(said(count({ vigil_response: 'run' }).played, /vigil is still on the Esplanade/i)).toBe(true);
  });

  it('the secular room asks for what the law left: an exemption under the register, payment without it', () => {
    const law = count({ church_donations_position: 'backed', 'vote.church_donations': 'watered' }, [/food and fuel/i]);
    expect(said(law.played, /sack of beans from a rancher/i)).toBe(true);
    expect(law.played.offered.some(l => /paid for each meal/i.test(l))).toBe(false);
    expect(law.game.state.flags.faith_table).toBe('exempt');
    const none = count({ holy_visit: 'declined' }, [/paid for each meal/i]);
    expect(said(none.played, /told each of us no/i)).toBe(true);
    expect(none.played.offered.some(l => /food and fuel/i.test(l))).toBe(false);
    expect(none.game.state.flags.faith_table).toBe('open');
    const relig = none.game.state.compass.RELIG;
    const stand = count({ holy_visit: 'declined' }, [/the rule is the same/i]);
    expect(stand.game.state.flags.faith_table).toBe('law');
    expect(stand.game.state.compass.RELIG).toBeLessThan(relig);
  });

  it('signing on Baal\'s camera costs the Communion; keeping the parishes\' place is the Communion\'s answer', () => {
    const { game } = count({ pulpit_tour: true }, [/sit beside the archbishop/i, /sign beside you/i]);
    expect(game.state.flags.faith_table).toBe('tabernacle');
    // the halls carry the meals: approval in Mognagna rests a point higher
    expect(game.state.regions.mognagna!.base.approval).toBeCloseTo(gameAt(7, 2).state.regions.mognagna!.base.approval + 1);
    expect(game.state.actors.communion!.loyalty).toBeLessThan(gameAt(7, 2).state.actors.communion!.loyalty);
    const parish = count({ holy_visit: 'state' }, [/keep their place this year/i]).game;
    expect(parish.state.flags.faith_table).toBe('parish');
    expect(parish.state.flags.communion_stood).toBe(true);
    const left = count({ pulpit_tour: true }, [/sign nothing today/i]).game;
    expect(left.state.flags.faith_table).toBeUndefined();
  });

  it('the hidden door opens only on the three middle answers together, and changes the rivalry', () => {
    // each two of the three: no door
    for (const missing of ['holy_visit', 'church_donations_position', 'muul_bridge_possible']) {
      const flags: Flags = { ...DOOR, fff_baal_hostile: true };
      delete flags[missing];
      if (missing === 'church_donations_position') delete flags.church_donations_scope;
      expect(count(flags).played.offered.some(l => ONE_HALL.test(l)), missing).toBe(false);
    }
    expect(count({ ...DOOR, holy_visit: 'state' }).played.offered.some(l => ONE_HALL.test(l))).toBe(false);
    // the secular road: Baal is in the room and walks out
    const law = count(DOOR, [ONE_HALL]);
    expect(law.played.beats).toEqual(['law-decide']);
    expect(said(law.played, /you do not sign for the Tabernacle/i)).toBe(true);
    expect(law.game.state.flags).toMatchObject({ faith_table: 'common', muul_bridge: true, fff_baal_hostile: true, communion_stood: true });
    expect(faithAllied(law.game.state)).toBe(true);
    // the Archbishop's road (the parish kitchens at the municipal offices), and Muul received on the night of the vigil
    const parish = count({ holy_visit: 'pastoral', church_donations_position: 'register', muul_bridge: true, vigil_response: 'muul', communion_kitchens: 'offered' }, [ONE_HALL]);
    expect(parish.played.beats).toEqual(['parish-decide']);
    expect(said(parish.played, /you do not sign for the Tabernacle/i)).toBe(false);
    expect(parish.game.state.flags.faith_table).toBe('common');
  });

  it('every outcome it writes is read: the endorsement, the Mognagna stop and the epilogue', () => {
    const text = (file: string) => readFileSync(`content/scenes/term/${file}.md`, 'utf8');
    const written = new Set([...text(ID).matchAll(/\[flag: faith_table = (\w+)\]/g)].map(m => m[1]!));
    expect([...written].sort()).toEqual(['common', 'direct', 'exempt', 'law', 'municipal', 'open', 'parish', 'tabernacle', 'trucks', 'witness']);
    const epilogue = text('term-epilogue');
    for (const value of written) expect(epilogue, value).toContain(`faith_table == '${value}'`);
    const campaign: Flags = { campaign_active: true, fff_negotiating_relationship: true };
    const hall = play(gameAt(8, 2, { ...campaign, muul_bridge: true, faith_table: 'common' }), 'party-fff-endorsement');
    expect(said(hall, /two names over its door/i)).toBe(true);
    expect(said(hall, /night of the vigil/i)).toBe(false);
    expect(said(play(gameAt(8, 2, { ...campaign, muul_bridge: true, vigil_response: 'muul' }), 'party-fff-endorsement'), /night of the vigil/i)).toBe(true);
    expect(said(play(gameAt(8, 2, { ...campaign, faith_table: 'tabernacle' }), 'party-fff-endorsement'), /first part of this agreement/i)).toBe(true);
    expect(said(play(gameAt(8, 2, { campaign_active: true, faith_table: 'common' }), 'term-campaign-mognagna'), /hall by the bus station/i)).toBe(true);
    expect(said(play(gameAt(8, 2, { campaign_active: true }), 'term-campaign-mognagna'), /hall by the bus station|stamped at the Tabernacle/i)).toBe(false);
  });
});

describe('The year\'s count: reached on whole terms', () => {
  it('a president who answered nothing sits in the quiet room, at a stop of its own in the turn of the last service run', () => {
    const { steps, warnings } = runRoute({ until: 7.2, skip: [/^party-(communion|fff|tabernacle)/, 'p2-celia'], hear: /forgive us for starting without you|we've already started|told them you would come/i });
    expect(warnings).toEqual([]);
    const step = steps.find(s => s.scene === ID)!;
    expect(step).toBeDefined();
    expect(step.at).toBe('7.2');
    expect(step.after).toBeUndefined();
    expect(step.heard.join()).toMatch(/forgive us for starting without you|we've already started/i);
  }, 120_000);

  it('the hidden door is reachable from the calendar: a pastor\'s visit, registers without a tax, a door kept open to Muul', () => {
    const { game, steps } = runRoute({
      until: 7.2,
      first: ['party-fff-baal'],
      picks: {
        'party-communion-therecio': [/give you my answers/i, /welcome as a pastor/i, /leave the request with caio/i],
        'party-fff-centre': [/discuss the fff's legislative proposal/i, /any eligible provider can use/i, /finish the meeting/i],
        'party-fff-donations': [/registers, yes\. no tax/i],
        'party-fff-baal': [/my door stays open to pastor muul/i],
        [ID]: [ONE_HALL],
      },
    });
    expect(game.state.flags).toMatchObject({ holy_visit: 'pastoral', church_donations_position: 'register', muul_bridge_possible: true });
    expect(steps.find(s => s.scene === ID)?.choices.some(c => ONE_HALL.test(c))).toBe(true);
    expect(game.state.flags.faith_table).toBe('common');
    expect(game.state.flags.muul_bridge).toBe(true);
  }, 120_000);
});

describe('Kitchen accounts independent of a party endorsement', () => {
  it.each([
    ['costed', /costed programme/i, 'direct', /pay participating kitchens/i, 'live-kitchens', 'runner', /carrying the meal/i],
    ['municipal', /municipality to decide/i, 'municipal', /open a second sitting/i, 'live-second-sitting', 'return', /come back with the next plate/i],
  ] as const)('carries the %s application through the count, a delivery and the campaign', (request, apply, policy, fund, story, receipt, sign) => {
    const game = gameAt(4, 2, { first_budget_signed: true });
    play(game, 'party-fff-centre', [/grant application/i, apply, /finish the meeting/i]);
    expect(game.state.flags.centre_grant_request).toBe(request);
    game.state.chapter = 7;
    game.state.turn = 2;
    expect(game.isAvailable(game.scene(ID)!)).toBe(true);
    play(game, ID, [fund]);
    expect(game.state.flags.faith_table).toBe(policy);
    expect(game.state.lastIssue?.ids).toContain(story);
    expect(game.state.flags.fff_endorsement_announced).toBeFalsy();
    game.endTurn();
    expect(game.isAvailable(game.scene('party-meal-receipts')!)).toBe(true);
    play(game, 'party-meal-receipts', [sign]);
    expect(game.state.flags.meal_receipt).toBe(receipt);
    game.state.chapter = 8;
    game.state.turn = 2;
    game.state.flags.campaign_active = true;
    expect(game.isAvailable(game.scene('party-fff-endorsement')!)).toBe(true);
    play(game, 'party-fff-endorsement', [/invite the cooks/i]);
    expect(game.state.flags.fff_meals_separate).toBe(true);
    expect(game.state.flags.fff_endorses).toBe('solano');
    expect(game.state.flags.faith_table).toBe(policy);
  });
});

it('brings the depot cook from the original application to an elected government’s handover', () => {
  const { game, steps, warnings } = runRoute({
    seed: 18,
    picks: {
      'party-fff-centre': [/grant application/i, /costed programme open/i, /finish the meeting/i],
      'party-faith-count': [/pay participating kitchens/i],
      'party-meal-receipts': [/carrying the meal/i],
      'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
      'term-campaign': [/continue with the public appearances/i],
      'party-fff-endorsement': [/invite the cooks/i],
    },
    hear: /the chapel cook and the woman from the bus depot|cooks’ accounts are available/i,
  });
  expect(warnings).toEqual([]);
  expect(steps.find(s => s.scene === 'term-epilogue')?.heard.join(' ')).toMatch(/chapel cook and the woman from the bus depot/i);
  expect(game.state.flags).toMatchObject({ faith_table: 'direct', meal_receipt: 'runner', fff_meals_separate: true });
}, 120_000);
