import { describe, expect, it, vi } from 'vitest';
import { loadContent } from '../src/content/loader';
import { validateContent } from '../src/content/validate';
import { Game } from '../src/game/game';
import { evaluateCrises } from '../src/core/crisis';
import { applyDebtPolicy, debtPreview } from '../src/game/debt';
import { projectVote, resolveVote } from '../src/game/politics';
import { activateMandates, advanceTermRecords, budgetSettlement, commitMinistryTotals, countElection, inheritedBudget, resolveElection, resolveRunoff } from '../src/game/term';
import { recordStoryCrises } from '../src/game/term-story';
import { debtService, formulaFC, refreshResources } from '../src/core/turn';

const content = loadContent();

function scene(game: Game, id: string, prefer: RegExp | ((label: string) => boolean), deals: Record<string, string> = {}) {
  const runner = game.startScene(id);
  for (let step = 0; step < 5_000; step++) {
    const item = runner.next();
    if (item.type === 'end') {
      expect(runner.warnings, id).toEqual([]);
      game.completeScene(id, item.nextScene);
      return;
    }
    if (item.type === 'choices') {
      const choices = item.options.filter(option => option.affordable && !option.locked);
      const chosen = choices.find(option => typeof prefer === 'function' ? prefer(option.choice.label) : prefer.test(option.choice.label))
        ?? choices.find(option => /finish|enough|leave|return|continue|keep|ready|file this/i.test(option.choice.label))
        ?? choices[0];
      expect(chosen, id + ':' + runner.currentBeat).toBeDefined();
      runner.choose(chosen!.index);
    }
    if (item.type === 'ui') {
      if (item.action === 'vote') {
        const bill = content.bills.find(candidate => candidate.id === item.arg);
        expect(bill).toBeDefined();
        resolveVote(game.state, bill!, deals);
      } else if (item.arg === 'debt') {
        applyDebtPolicy(game.state, 3, 0);
      } else if (item.arg === 'budget-sign' || item.arg === 'budget-final') {
        const choices = inheritedBudget(content);
        // a reduced ceiling takes 3.0 to 8.0 a turn: Planning and Defense cut meet every case
        if (item.arg === 'budget-sign' && game.state.flags.budget_outcome === 'reduced') { choices.planning = { tier: 'cut' }; choices.defense = { tier: 'cut' }; }
        expect(commitMinistryTotals(game.state, content, choices, item.arg === 'budget-final')).toBe(true);
      } else if (item.arg === 'election-count') {
        // the commission counts while the scene is open, as the game does (src/ui/app.ts openScreen)
        countElection(game.state);
      } else {
        expect(['budget-draft', 'election-result']).toContain(item.arg);
      }
    }
  }
  throw new Error(`Scene ${id} did not finish (at ${runner.currentBeat})`);
}

describe('Tekoku status', () => {
  function statusConference(choice: RegExp, approval = 10, stability = 60, relation = -2) {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 6;
    state.turn = 1;
    state.flags.crisis_impasse = true;
    state.regions.tekoku!.approval = approval;
    state.regions.tekoku!.stability = stability;
    state.countries.mondrath!.relation = relation;
    state.flags['growth.paused'] = true; // compares fiscal formulas across turns
    game.startTurn();
    expect(game.availableScenes().some(item => item.id === 'region-tekoku-status')).toBe(true);
    scene(game, 'region-tekoku-status', choice);
    state.chapter = 7;
    state.turnIndex++;
    game.startTurn();
    expect(game.availableScenes().some(item => item.id === 'region-tekoku-office-notice')).toBe(true);
    return game;
  }

  it.each([
    ['independent', -2, /submit the independence agreement/i],
    ['union', -7, /submit the union agreement/i],
  ])('changes electoral and fiscal jurisdiction only after the signed %s transfer begins', (form, relation, submit) => {
    const game = statusConference(/negotiated separation/i, 10, 60, relation);
    const { state } = game;
    expect(state.flags.tekoku_assembly_return).toBe(form);
    const income = formulaFC(state);
    const { population, output } = state.regions.tekoku!;
    scene(game, 'region-tekoku-office-notice', label => submit.test(label) || /sign and issue/i.test(label), { pm: 'appeal', cp: 'appeal', fff: 'appeal' });
    expect(state.flags['vote.tekoku_separation']).toBe('passed');
    expect(state.flags.tekoku_external_jurisdiction).toBeUndefined();
    expect(formulaFC(state)).toBe(income);
    expect(state.flags.term_ending).toBeUndefined();

    state.turn++;
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.tekoku_external_jurisdiction).toBe(form);
    // fixed costs are indexed to the remaining states' output (costIndex), so allow a fraction of a billion
    expect(formulaFC(state)).toBeCloseTo(income - output * state.taxes.domestic + population * state.nation.costPerCapita, 0);
    expect(game.availableScenes().some(item => item.id === 'region-tekoku-transition')).toBe(true);
    scene(game, 'region-tekoku-transition', /send the confirmed instructions/i);
    expect(state.flags.tekoku_transition_circulated).toBe(true);

    state.chapter = 8;
    state.turn = 2;
    state.flags.campaign_active = true;
    expect(game.availableScenes().some(item => item.id === 'term-campaign-tekoku')).toBe(false);
    state.flags.pec_electoral_effective = true;
    resolveElection(state);
    const counted = Number(state.flags['election.total.lucas']) + Number(state.flags['election.total.solano']);
    expect(counted).toBe(Object.keys(state.regions).length - 1);
  });

  it('leaves Tekoku in the federation if the Senate withholds assent', () => {
    const game = statusConference(/negotiated separation/i);
    scene(game, 'region-tekoku-office-notice', /submit the independence agreement|send the vote/i);
    expect(game.state.flags['vote.tekoku_separation']).toBe('failed');
    expect(game.state.flags.tekoku_status_notice).toBe('refused');
    expect(game.state.flags.tekoku_agreement_due).toBeUndefined();
    expect(game.state.flags.tekoku_external_jurisdiction).toBeUndefined();
  });

  it.each([
    ['set a date', /give the assembly a date/i, false],
    ['deferred', /without setting a date/i, true],
  ])('uses the earlier petition response when stability is still high (%s)', (_label, choice, suspended) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 5;
    state.flags.crisis_impasse = true;
    state.regions.tekoku!.approval = 10;
    state.regions.tekoku!.stability = 95;
    game.startTurn();
    expect(game.availableScenes().some(item => item.id === 'region-tekoku-representation-petition')).toBe(true);
    scene(game, 'region-tekoku-representation-petition', choice);
    state.chapter++;
    state.turnIndex++;
    game.startTurn();
    expect(Boolean(state.flags.tekoku_joint_board_suspended)).toBe(suspended);
    scene(game, 'region-tekoku-status', /negotiated separation/i);
    expect(state.flags.tekoku_status_talks === 'separation').toBe(suspended);
  });

  it('registers the federal settlement without removing Tekoku from Kunasai', () => {
    const game = statusConference(/negotiate powers and funding/i, 15, 95);
    const { state } = game;
    scene(game, 'region-tekoku-office-notice', /submit the settlement|register the federal settlement/i);
    expect(state.flags['vote.tekoku_federal_settlement']).toBe('passed');
    expect(state.flags.tekoku_federal_settlement_effective).toBeUndefined();
    state.turn++;
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.tekoku_federal_settlement_effective).toBe(true);
    expect(state.flags.tekoku_external_jurisdiction).toBeUndefined();
  });

  it('records competing desks without recognizing a transfer', () => {
    const game = statusConference(/reject the demand/i);
    scene(game, 'region-tekoku-office-notice', /keep contesting/i);
    expect(game.state.flags.tekoku_assembly_return).toBe('contested');
    expect(game.state.flags.tekoku_status_notice).toBe('contested');
    expect(game.state.flags.tekoku_agreement_due).toBeUndefined();
    expect(game.state.flags.term_ending).toBeUndefined();
  });
});

describe('first term', () => {
  it('loads every scheduled encounter across 24 turns', () => {
    expect(content.chapters).toHaveLength(8);
    expect(content.chapters.flatMap(ch => ch.turns)).toHaveLength(24);
    expect(content.warnings).toEqual([]);
    expect(validateContent(content, Game.newGame(content).state)).toEqual([]);
    const ids = new Set(content.scenes.map(scene => scene.id));
    for (const turn of content.chapters.flatMap(ch => ch.turns)) {
      for (const id of turn.scenes) expect(ids.has(id), id).toBe(true);
    }
  });

  it.each([
    ['retirement', /finish the term without standing|reserve the capital|leave the capital uncommitted/i],
    ['candidate', /seek the popular movement nomination|finish the housing|sign the work order/i],
  ])('plays from inauguration to the epilogue on the %s route', (route, prefer) => {
    const game = Game.newGame(content);
    for (let step = 0; step < 24 && !game.state.ended; step++) {
      for (let i = 0; i < 60 && !game.state.ended; i++) {
        const available = game.availableScenes().filter(scene => !game.isLocked(scene));
        const next = game.forcedScene() ?? available.find(scene => game.isRequired(scene))
          ?? available.find(scene => ['term-port', 'term-award-1-6', 'p2-site-tamarin', 'term-final-address'].includes(scene.id)
            || scene.id.startsWith('term-campaign-'));
        if (!next) break;
        scene(game, next.id, prefer);
      }
      if (game.state.ended) break;
      expect(game.pendingRequired().map(scene => scene.id)).toEqual([]);
      game.endTurn();
    }
    expect(game.state.completedScenes).toContain('term-epilogue');
    expect(game.state.ended).toBe(true);
    expect(game.state.flags.term_ending).toMatch(route === 'retirement' ? /^handover$/ : /^(reelected|defeated)$/);
    if (route === 'candidate') expect(game.state.flags.project1_operating).toBe(6);
  });

  it('distinguishes the four Senate budget outcomes', () => {
    expect([46, 47, 52, 53, 68, 69].map(budgetSettlement)).toEqual(['reduced', 'flat', 'flat', 'growth', 'growth', 'large']);
  });

  it('can publish the appointment assessment after the inaugural merit pledge', () => {
    const game = Game.newGame(content);
    scene(game, 'p1-inauguration', /public appointments will be made on merit/i);
    expect(game.state.flags.promised_integrity).toBe(true);
    scene(game, 'term-port', /use the independent shortlist|publish the board's reasons/i);
    expect(game.state.flags.port_assessment_public).toBe(true);
  });

  it.each([true, false])('remembers whether Lara kept her opening visit promise (%s)', kept => {
    const game = Game.newGame(content);
    scene(game, 'p1-first-night', /come and see you before the budget/i);
    expect(game.state.flags.mother_visit_next_month).toBe(true);
    if (kept) {
      scene(game, 'p1-tamarin', /i said i'd visit before the budget|make sure the street/i);
      expect(game.state.flags.mother_street_guaranteed).toBe(true);
    }
    game.state.chapter = 2;
    game.state.turn = 1;
    game.startTurn();
    expect(game.state.flags.mother_opening_visit).toBe(kept ? 'kept' : 'missed');
  });

  it.each([
    [1, /appoint the qualified opp nominee|confirm the department/i, 'opp', 'confirmed', 0.37],
    [2, /appoin[t] the qualified opp nominee|use the independent shortlist|confirm the department/i, 'merit', 'confirmed', 0.1],
    [1, /keep the acting director|hold the department appointments/i, 'acting', 'held', 0],
    [4, /keep the acting director/i, 'acting', undefined, 0],
  ])('uses confirmed appointments instead of nomination permission in the budget projection (%s, %s)', (promise, choice, director, staff, support) => {
    const game = Game.newGame(content);
    const bill = content.bills.find(item => item.id === 'term_budget')!;
    game.state.flags.opp_price_1 = promise;
    const oppPosition = () => projectVote(game.state, bill).parties.find(item => item.party === 'opp')!.position;
    const before = oppPosition();
    scene(game, 'term-port', choice);
    expect(game.state.flags.port_appointed).toBe(director);
    expect(game.state.flags.port_staff_decision).toBe(staff);
    expect(oppPosition() - before).toBeCloseTo(support);
  });

  it.each([
    [1, /existing yard/i, 'engineers'],
    [2, /published loading terms/i, 'tapira'],
    [3, /published loading terms/i, 'tapira'],
    [3, /keep the railway unsigned/i, undefined],
  ])('records the railway order separately from the earlier route instruction (%s)', (route, choice, alignment) => {
    const game = Game.newGame(content);
    game.state.flags.great_project = 4;
    game.state.flags.rail_route = route;
    game.state.resources.FC = 80;
    scene(game, 'term-award-1-4', choice);
    expect(game.state.flags.rail_award_alignment).toBe(alignment);
    expect(game.state.flags.project1_awarded).toBe(alignment ? 4 : undefined);
    expect(game.state.flags.project1_held).toBe(alignment ? undefined : true);
    expect(game.state.resources.FC).toBe(alignment ? 15 : 80);
  });

  it.each([
    [/smaller foreign quote/i, true],
    [/send the domestic estimate/i, false],
    [/close the financing request/i, true],
  ])('carries the unsigned financing decision to award eligibility (%s)', (choice, held) => {
    const game = Game.newGame(content);
    game.state.chapter = 3;
    game.state.turn = 3;
    game.state.flags.great_project = 4;
    game.state.flags.zharan_financing_project = 4;
    const { FC } = game.state.resources;
    const { debt } = game.state.nation;
    expect(game.availableScenes().map(item => item.id)).toContain('diplomacy-financing-return');
    scene(game, 'diplomacy-financing-return', choice);
    expect(game.availableScenes().some(item => item.id === 'term-award-1-4')).toBe(!held);
    expect(game.state.resources.FC).toBe(FC);
    expect(game.state.nation.debt).toBe(debt);
  });

  it('reopens an unawarded railway and records the direct supplier payment only at signature', () => {
    const game = Game.newGame(content);
    game.state.flags.great_project = 4;
    game.state.flags.zharan_financing_project = 4;
    game.state.resources.FC = 60;
    const debt = game.state.nation.debt ?? 0;

    scene(game, 'diplomacy-financing-return', /smaller foreign quote/i);
    scene(game, 'term-project-second', /national railway/i);
    expect(game.state.flags.great_project2).toBe(4);
    expect(game.state.flags.project2_awarded).toBeUndefined();
    expect(game.state.nation.debt ?? 0).toBe(debt);
    expect(game.state.resources.FC).toBe(60);

    scene(game, 'term-award-2-4', /equipment loan/i);
    expect(game.state.flags.project2_awarded).toBe(4);
    expect(game.state.flags.rail_equipment_loan_drawn).toBe(true);
    expect(game.state.resources.FC).toBe(13);
    expect(game.state.nation.debt).toBe(debt + 12);
    game.completeScene('term-award-2-4');
    expect(game.state.nation.debt).toBe(debt + 12);
  });

  it.each([
    [1, 1, /sign the full yard/i, { taua_forced: true }],
    [1, 1, /sign the survey road/i, { taua_consulted: true }],
    [2, 1, /sign the work order/i, {}],
    [1, 4, /equipment loan/i, { project_financing_followup: 'early_equipment' }],
    [2, 4, /equipment loan/i, { project_financing_followup: 'smaller_quote', zharan_financing_project: 4 }],
    [1, 6, /upper lane/i, { tamarin_first_phase_estimate: true }],
    [2, 6, /lower blocks/i, {}],
  ] as const)('reserving capital at the operator decision leaves round %i project %i unsigned (%s)', (slot, project, scope, flags) => {
    const game = Game.newGame(content);
    const { state } = game;
    Object.assign(state.flags, flags);
    const debt = state.nation.debt;
    const approval = state.regions.ibira!.approval;
    const capital = state.resources.FC;
    scene(game, `term-award-${slot}-${project}`, label => scope.test(label) || /not today/i.test(label));
    expect(state.flags[`project${slot}_held`]).toBe(true);
    expect(state.flags[`project${slot}_awarded`]).toBeUndefined();
    for (const key of ['taua_award_scope', 'ibira_consent_breach', 'sanitation_first_service',
      'rail_award_alignment', 'rail_equipment_loan_signed', 'rail_equipment_loan_drawn']) {
      expect(state.flags[key], key).toBeUndefined();
    }
    expect(state.nation.debt).toBe(debt);
    expect(state.regions.ibira!.approval).toBe(approval);
    expect(state.resources.FC).toBe(capital);
  });

  it.each([
    [1, /sign the survey road/i, { taua_consulted: true }, 'c3t3-voice-road'],
    [1, /cleared yard/i, {}, 'c3t3-voice-cleared-yard'],
    [4, /existing yard/i, {}, 'c3t3-dispatch-existing-yard'],
    [6, /lower blocks/i, {}, 'c3t3-voice-lower-blocks'],
    [1, /sign the full yard/i, { taua_forced: true }, 'c3t3-voice-yard'],
    [4, /tapira's alignment/i, { rail_route: 3 }, 'c3t3-dispatch-rail-order'],
    [6, /upper lane/i, { tamarin_first_phase_estimate: true }, 'c3t3-voice-first-service'],
  ] as const)('reports the selected site for project %i only after signature', (project, scope, flags, article) => {
    for (const sign of [false, true]) {
      const game = Game.newGame(content);
      game.state.chapter = 3;
      game.state.turn = 3;
      game.state.resources.FC = 100;
      Object.assign(game.state.flags, { great_project: project }, flags);
      const operator = sign ? /a state company runs it/i : /not today/i;
      scene(game, `term-award-1-${project}`, label => scope.test(label) || operator.test(label));
      const stories = game.collectEdition().papers.flatMap(paper => paper.items.map(item => item.id));
      expect(stories.includes(article)).toBe(sign);
    }
  });

  it.each([
    ['federation', /Arennian partner/i, 1],
    ['zharan', /partner from Zharan/i, -1],
    ['both', /Arennian partner/i, 1],
    ['both', /partner from Zharan/i, -1],
    ['domestic', /partner from Zharan/i, 0],
  ] as const)('uses the current project partner for a concession (%s, %s)', (financing, preferred, change) => {
    const game = Game.newGame(content);
    const { state } = game;
    Object.assign(state.flags, { great_project2: 3, project2_financing: financing, zharan_financing_project: 3 });
    state.resources.FC = 100;
    const before = state.countries.federation!.base.relation;
    scene(game, 'term-award-2-3', label => /sign the work order/i.test(label) || preferred.test(label));
    expect(state.flags.project2_awarded).toBe(3);
    expect(Boolean(state.flags['concession_foreign.project2'])).toBe(change !== 0);
    expect(state.countries.federation!.base.relation).toBe(before + change);
  });

  it.each([
    [false, /send a message/i, undefined, 0, false],
    [false, /i'll go|no money this year/i, undefined, 0, true],
    [false, /i'll go|smaller grant/i, 'event', 4, true],
    [true, /i'll go|smaller grant/i, 'event', 4, true],
    [true, /i'll go|stage and the school/i, 'school', 10, true],
  ] as const)('keeps festival attendance and grant size separate (%s, %s)', (fund, picks, grant, price, attended) => {
    const game = Game.newGame(content);
    game.state.chapter = 3;
    game.state.turn = 3;
    game.state.resources.FC = 10;
    game.state.flags.culture_fund = fund;
    scene(game, 'p2-festival', picks);
    expect(game.state.resources.FC).toBe(10 - price);
    expect(game.state.flags.mognagna_festival_grant).toBe(grant);
    const items = game.collectEdition().papers.flatMap(paper => paper.items);
    expect(items.some(item => item.id === 'c3t3-voice-encore')).toBe(attended);
  });

  it.each([
    ['state', true, 'n43-voice-state-visit'],
    ['pastoral', false, 'n43-voice-pastoral-visit'],
    ['declined', false, undefined],
    [undefined, false, undefined],
  ] as const)('reports the invitation and the later visit separately (%s)', (visit, invited, arrival) => {
    const game = Game.newGame(content);
    if (visit) game.state.flags.holy_visit = visit;
    const edition = (chapter: number, turn: number) => {
      Object.assign(game.state, { chapter, turn });
      return game.collectEdition().papers.flatMap(p => p.items.map(i => i.id));
    };
    expect(edition(3, 1).includes('c3t1-voice-holy-invitation')).toBe(invited);
    expect(edition(4, 3).filter(id => /^n43-voice-(state|pastoral)-visit$/.test(id))).toEqual(arrival ? [arrival] : []);
  });

  it.each([true, false])('distinguishes a public answer to the Clarion from a refusal in the room (%s)', publicReply => {
    const game = Game.newGame(content);
    Object.assign(game.state, { chapter: 3, turn: 3 });
    game.state.completedScenes.push('party-nf-solano');
    Object.assign(game.state.flags, { nf_channel: 'refused', nf_public_rebuttal: publicReply });
    const ids = game.collectEdition().papers.flatMap(p => p.items.map(i => i.id));
    expect(ids.filter(id => id.includes('clarion-solano'))).toEqual([publicReply ? 'n33-clarion-solano-rebuttal' : 'n33-clarion-solano-refused']);
  });

  it('keeps an awarded first railway out of the second selection', () => {
    const game = Game.newGame(content);
    game.state.flags.great_project = 4;
    game.state.flags.project1_awarded = 4;
    const runner = game.startScene('term-project-second');
    let item = runner.next();
    while (item.type !== 'choices' && item.type !== 'end') item = runner.next();
    expect(item.type).toBe('choices');
    if (item.type === 'choices') {
      expect(item.options.some(option => /national railway/i.test(option.choice.label))).toBe(false);
    }
  });

  it.each([
    [/use the cleared yard/i, true],
    [/keep the work order on hold/i, false],
  ])('limits the second Tauá award to the co-signed parcel (%s)', (choice, authorized) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 6;
    state.turn = 1;
    state.flags.project1_awarded = 6;
    state.flags.great_project2 = 1;
    state.resources.FC = 80;
    const canAward = () => game.availableScenes().some(item => item.id === 'term-award-2-1');
    expect(canAward()).toBe(false);

    scene(game, 'region-taua-second-scope', choice);
    expect(canAward()).toBe(authorized);
    if (authorized) scene(game, 'term-award-2-1', /sign the work order/i);
    expect(state.flags.project2_awarded).toBe(authorized ? 1 : undefined);
    expect(state.flags.taua_award_scope).toBe(authorized ? 'yard' : undefined);
    expect(state.resources.FC).toBe(authorized ? 15 : 80);
  });

  it('allows Lara to enter the Popular Movement selection after a Vanguard rejection', () => {
    const game = Game.newGame(content);
    game.state.actors.cv!.loyalty = 3;
    game.state.actors.pm!.loyalty = 0;
    game.state.flags.labor_compact = true;

    scene(game, 'term-nomination', /accept the communist vanguard invitation|ask the popular movement|file the popular movement papers/i);

    expect(game.state.flags['nomination_tried.cv']).toBe(true);
    expect(game.state.flags['nomination_tried.pm']).toBe(true);
    expect(game.state.flags.candidate).toBe('pm');
  });

  it.each([
    [/pay for the later departure/i, 'later_bus', 8],
    [/keep the current bus/i, 'current_bus', 10],
  ])('carries the kitchen enquiry to a priced bus decision (%s)', (choice, result, availableCash) => {
    const game = Game.newGame(content);
    game.state.chapter = 6;
    game.state.turn = 3;
    game.state.completedScenes.push('p3-marco');
    game.state.resources.FC = 10;
    const busAvailable = () => game.availableScenes().some(item => item.id === 'region-ibicui-marco-bus');
    scene(game, 'personal-marco-kitchen', /people asking for now|send me the route number/i);
    expect(busAvailable()).toBe(false);
    game.state.chapter = 7;
    game.state.turn = 1;
    expect(busAvailable()).toBe(true);
    scene(game, 'region-ibicui-marco-bus', choice);
    expect(game.state.flags.marco_route_result).toBe(result);
    expect(game.state.resources.FC).toBe(availableCash);
  });

  it('records a signed local rota after the workers accept the port offer', () => {
    const game = Game.newGame(content);
    game.state.flags.port_appointed = 'merit';
    scene(game, 'region-ibicui-port-gate', /offer a permanent settlement/i);
    expect(game.state.flags.ibicui_port_rota).toBe('pending');
    game.state.chapter = 5;
    game.state.turn = 1;
    game.startTurn();
    expect(game.state.flags.ibicui_port_rota).toBe('settled');
    expect(game.state.flags.ibicui_port_notice).toBeUndefined();
    scene(game, 'region-ibicui-port-rota', /same dates payroll is using/i);
    expect(game.state.flags.ibicui_port_notice).toBe('payroll');
    expect(game.state.flags.labor_compact).toBeUndefined();
  });

  it('remembers a missed private lunch when Amanda calls after the handover', () => {
    const game = Game.newGame(content);
    game.state.chapter = 7;
    game.state.turn = 2;
    game.state.flags.amanda_private_contact = true;
    scene(game, 'personal-amanda-office', /see you outside the palace|july works/i);
    expect(game.state.flags.amanda_lunch).toBe('agreed');
    game.state.chapter = 8;
    game.state.turn = 1;
    game.startTurn();
    expect(game.state.flags.amanda_lunch).toBe('missed');
    game.state.flags.term_ending = 'handover';
    scene(game, 'term-epilogue', /take amanda's call|yes. pick somewhere/i);
    expect(game.state.flags.amanda_epilogue_plan).toBe('thursday');
    expect(game.state.flags.amanda_lunch).toBe('missed');
  });

  it.each([
    [/ask for a public committee session/i, /send the ministries/i, 'public_register', true],
    [/bring the delegations and ministries/i, /put the named contacts/i, 'district_contacts', false],
  ])('carries the district petition into the public record only when published (%s)', (route, decision, result, publicAnswer) => {
    const game = Game.newGame(content);
    game.state.chapter = 4;
    game.state.turn = 3;
    const replyAvailable = () => game.availableScenes().some(item => item.id === 'institution-mertens-petition');
    scene(game, 'p3-year-end', new RegExp(`leave the list|${route.source}`, 'i'));
    expect(replyAvailable()).toBe(false);
    game.state.chapter = 5;
    game.state.turn = 1;
    expect(replyAvailable()).toBe(true);
    scene(game, 'institution-mertens-petition', decision);
    expect(game.state.flags.mertens_petition_result).toBe(result);
    scene(game, 'term-forum', /responsible offices from the senate register/i);
    expect(game.state.flags.forum_authority === 'register').toBe(publicAnswer);
  });

  it.each([
    [/check the dates with both|book the room/i, 3, 1],
    [/keep the offer open while/i, 2, 2],
    [/leave the accommodation as it is/i, 4, 2],
  ])('settles the hospital residence offer at Saturday Lunch (%s)', (choice, status, remainingTime) => {
    const game = Game.newGame(content);
    scene(game, 'p3-celia-ill', /make time for me to go|consider a temporary stay/i);
    expect(game.state.flags.celia_move_offer_status).toBe(2);
    game.state.resources.PT = 2;

    scene(game, 'term-late-family', choice);
    expect(game.state.flags.celia_move_offer_status).toBe(status);
    expect(game.state.resources.PT).toBe(remainingTime);
  });

  it.each([
    [/usual clinical process/i, 'expanded', /keep the date the clinic/i, 1, undefined],
    [/usual clinical process/i, 'held', /keep the date the clinic/i, 3, undefined],
    [/even if someone has to wait/i, 'cut', /keep the date the clinic/i, 3, undefined],
    [/even if someone has to wait/i, 'held', /keep celia's earlier date/i, 2, 1],
    [/even if someone has to wait/i, 'held', /back in the ordinary order/i, 2, 2],
    [/even if someone has to wait/i, 'held', /send the appointment record/i, 2, 3],
  ])('offers a specialist decision only after the hospital answers (%s, %s)', (request, health, choice, status, decision) => {
    const game = Game.newGame(content);
    game.state.chapter = 4;
    game.state.turn = 2;
    game.state.flags['budget.health'] = health;
    if (health === 'expanded') game.state.flags['initiative.public_health'] = true;
    const replyAvailable = () => game.availableScenes().some(item => item.id === 'personal-specialist-appointment');
    scene(game, 'p3-celia-ill', new RegExp(`make time for me to go|ask dara|${request.source}`, 'i'));
    expect(replyAvailable()).toBe(false);
    expect(game.state.flags.celia_specialist_priority_status).toBeUndefined();
    game.state.turn = 3;
    expect(replyAvailable()).toBe(true);

    scene(game, 'personal-specialist-appointment', choice);
    expect(game.state.flags.celia_specialist_priority_status).toBe(status);
    expect(game.state.flags.celia_priority_decision).toBe(decision);
  });

  it.each([
    ['term-hearing', /sign the notice of resignation/i, 'resigned'],
    ['term-hearing-finding', /./, 'removed'],
  ])('preserves private contact after a civilian Senate transfer (%s)', (encounter, choice, ending) => {
    const game = Game.newGame(content);
    game.state.flags.corruption = 5;
    game.state.actors.pm!.loyalty = -3;
    game.state.actors.opp!.loyalty = -1;
    game.state.flags.late_family_visit = true;
    game.state.flags.amanda_private_contact = true;
    game.state.flags.celia_clinic_commitment = 'promised';
    scene(game, encounter, choice);
    expect(game.state.flags.term_ending).toBe(ending);
    expect(game.state.flags.ending_free_to_travel).toBe(true);
    expect(game.state.flags.ending_private_contact_available).toBe(true);
    scene(game, 'term-epilogue', /go home for lunch|i'll be there/i);
    expect(game.state.flags.celia_clinic_commitment).toBe('kept');
  });

  it('separates ministry totals from the later instruction', () => {
    const game = Game.newGame(content);
    const choices = inheritedBudget(content);
    game.state.flags.budget_outcome = 'growth';
    // R1: the inherited Health total pays for no new programme; an increased total pays for one
    choices.health = { tier: 'regular' };
    expect(commitMinistryTotals(game.state, content, choices)).toBe(true);
    expect(game.state.flags['initiative.public_health']).toBeUndefined();
    game.state.flags['mandate.public_health'] = true;
    activateMandates(game.state, content);
    expect(game.state.flags['initiative.public_health']).toBe(true);
    choices.health = { tier: 'cut' };
    expect(commitMinistryTotals(game.state, content, choices, true)).toBe(false);
  });

  it.each([
    ['ca', 'passed'],
    ['opp', 'failed'],
  ])('votes on Lessa’s independent text without carrying over package clauses (%s)', (controllingParty, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.pec_ready = true;
    state.flags.lessa_met = true;
    state.flags.pec_finance = 'retention';
    state.flags.pec_electoral_proposed = true;
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === controllingParty ? 100 : 0;
    }

    scene(game, 'term-pec-vote', /hear lessa's motion|support the sponsors/i);
    expect(state.flags['vote.term_lessa']).toBe(result);
    expect(state.flags['vote.term_pec']).toBeUndefined();
    expect(state.flags.pec_withdrawn).toBe(true);
    expect(state.flags['constitution.representation']).toBeUndefined();
    state.turnIndex++;
    advanceTermRecords(state);
    // the motion is the schedule by GDP: commencement writes 'output'
    expect(state.flags['constitution.representation']).toBe(result === 'passed' ? 'output' : undefined);
    expect(state.flags['constitution.finance']).toBeUndefined();
    expect(state.flags.pec_electoral_effective).toBeUndefined();
  });

  it.each([
    [/keep the current distribution/i, 'equal'],
    [/weight the senate by population/i, 'population'],
  ])('does not offer the presidential count at the drafting table: it belongs to the second reading (%s)', (representation, result) => {
    // rule change: one vote per state is offered only at the second reading (term-lessa-return, 5.2) and only after
    // the impasse; tests/routes/pec-package.test.ts holds that side
    const game = Game.newGame(content);
    game.state.flags.reform_stance = 3;
    game.state.flags.crisis_impasse = true;
    scene(game, 'term-pec-draft', label => representation.test(label) || /include equal state votes|presidential vote|file this draft/i.test(label));
    expect(game.state.flags.pec_representation).toBe(result);
    expect(game.state.flags.pec_electoral_proposed).toBeUndefined();
  });

  it.each([
    [/call the vote/i, 'passed'],
    [/let the current rules stand/i, undefined],
  ])('ends the scene when Lara votes on the package or lets it lapse (%s)', (choice, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.lessa_met = true;
    state.flags.pec_ready = true;
    state.flags.pec_representation = 'population';
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === 'ca' ? 100 : 0;
    }
    scene(game, 'term-pec-vote', choice);
    expect(state.flags['vote.term_pec']).toBe(result);
    expect(state.flags['vote.term_lessa']).toBeUndefined();
  });

  it.each([
    [true, 'pm', /return the levy/i, 'levy_returned'],
    [true, 'pm', /send the approved text/i, 'approved'],
    [false, 'pm', /return the levy/i, undefined],
    [true, 'cp', /return the levy/i, undefined],
  ])('offers a tobacco line-item decision only under an enacted clause after passage (%s, %s)', (enacted, party, deskChoice, signature) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.pec_veto = 'line_item';
    if (enacted) state.flags['constitution.veto'] = 'line_item';
    state.flags.tobacco_draft_action = 'seek_support';
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === party ? 100 : 0;
    }
    scene(game, 'institution-tobacco-vote', new RegExp(`submit the text|${deskChoice.source}`, 'i'));
    expect(state.flags.tobacco_signature).toBe(signature);
    expect(state.flags.tobacco_commencement).toBe(party === 'pm' ? state.turnIndex + 1 : undefined);
    expect(state.flags.tobacco_rules_effective).toBeUndefined();
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.tobacco_rules_effective).toBe(party === 'pm' ? true : undefined);
    const notices = game.collectEdition().papers.flatMap(paper => paper.items.map(item => item.id))
      .filter(id => id.startsWith('tobacco-levy-'));
    const expected = signature === 'levy_returned' ? 'tobacco-levy-returned' : 'tobacco-levy-effective';
    expect(notices).toEqual(party === 'pm' ? [expected] : []);
  });

  it('gives shops a second notice period when Sollis brings the longer transition', () => {
    const game = Game.newGame(content);
    const { state } = game;
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === 'pm' ? 100 : 0;
    }
    scene(game, 'institution-tobacco-bill', /cost a longer transition/i);
    scene(game, 'institution-tobacco-vote', /submit the text/i);
    expect(state.flags['vote.tobacco_public_health']).toBe('passed');
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.tobacco_rules_effective).toBeUndefined();
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.tobacco_rules_effective).toBe(true);
  });

  it.each([
    [false, 'pm', /authorize the temporary delivery/i, 'funded', 10],
    [true, 'pm', /send the temporary delivery|fund the delivery order/i, 'funded', 10],
    [true, 'pm', /send the temporary delivery|keep the convoy on the list/i, 'held', 20],
    [true, 'cp', /send the temporary delivery|keep the current deliveries/i, 'review_failed', 20],
  ])('requires the effective Senate review and credits water delivery when it arrives (%s, %s, %s)', (review, party, choice, result, cash) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.resources.FC = 20;
    state.flags.pec_emergency = 'review';
    if (review) state.flags['constitution.emergency'] = 'review';
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === party ? 100 : 0;
    }
    const region = state.regions.mognagna!;
    const livingBefore = region.col;
    scene(game, 'term-regional-water', choice);
    expect(state.flags['vote.mognagna_water_order']).toBe(review ? (party === 'pm' ? 'passed' : 'failed') : undefined);
    expect(state.flags.regional_water).toBe(result);
    expect(state.resources.FC).toBe(cash);
    expect(region.col).toBe(livingBefore);

    state.turnIndex++;
    game.startTurn();
    expect(state.flags.regional_water).toBe(result === 'funded' ? 'delivered' : result);
    expect(region.col).toBe(livingBefore + (result === 'funded' ? 2 : 0));
    game.startTurn();
    expect(region.col).toBe(livingBefore + (result === 'funded' ? 2 : 0));
  });

  it.each([
    [false, 'ca', /ask the senate/i, undefined],
    [true, 'ca', /ask the senate|give the receiving office/i, 'authorized'],
    [true, 'pm', /ask the senate|file the ruling/i, 'refused'],
    [true, 'ca', /give the press the procedural status/i, 'stayed'],
  ])('applies Senate protection only to the compulsory records notice (%s, %s, %s)', (effective, party, choice, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.pec_immunity = 'senate';
    if (effective) state.flags['constitution.immunity'] = 'senate';
    state.flags.accountant_review = 'referral';
    state.flags.crisis_avros = true;
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === party ? 100 : 0;
    }
    scene(game, 'institution-registrar', new RegExp(`read counsel's ruling|${choice.source}`, 'i'));
    expect(state.flags.avros_notice_status).toBe(result);
    expect(state.flags.avros_notice_public).toBe(result === 'stayed' ? true : undefined);
    expect(state.flags.avros_charged).toBeUndefined();
    expect(state.flags.hearing_requested).toBeUndefined();
  });

  it.each([
    [false, 'current', 12],
    [true, 'state', 4],
  ])('opens the state water route only after the authority clause takes effect (%s)', (effective, route, cash) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.resources.FC = 12;
    state.flags.famine_relief = 3;
    state.flags.pec_authority = 'state';
    state.flags.pec_due = state.turnIndex + 1;
    if (effective) state.turnIndex++;
    advanceTermRecords(state);

    scene(game, 'region-mognagna-route', effective ? /put the regular route under the state/i : /leave the current arrangement/i);
    expect(state.flags.mognagna_route).toBe(route);
    expect(state.resources.FC).toBe(cash);
    scene(game, 'term-campaign-mognagna', effective ? /give them the state dispatch contact/i : /hear their questions/i);
    // a stop is a shock to approval in its state: 1.5 for each old campaign point
    expect(state.regions.mognagna!.approval).toBeCloseTo(Game.newGame(content).state.regions.mognagna!.approval + (effective ? 3 : 1.5));
  });

  it('applies retained state receipts to the federal forecast and to collection', () => {
    const baseline = Game.newGame(content).state;
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.pec_finance = 'retention';
    state.flags.pec_due = state.turnIndex + 1;
    state.flags['growth.paused'] = true; // compares fiscal formulas across turns
    expect(formulaFC(state)).toBe(formulaFC(baseline));
    const cash = state.resources.FC;
    state.turnIndex++;
    game.startTurn();
    game.startTurn();
    expect(state.resources.FC).toBe(cash);
    expect(formulaFC(state)).toBeCloseTo(formulaFC(baseline) - 2);

    refreshResources(state);
    refreshResources(baseline);
    expect(state.resources.FC).toBeCloseTo(baseline.resources.FC - 2);
  });

  it.each([true, false])('offers the protected state-payment schedule only under the enacted clause (%s)', effective => {
    const game = Game.newGame(content);
    game.state.flags.pec_finance = 'equalization';
    if (effective) game.state.flags['constitution.finance'] = 'equalization';
    scene(game, 'term-final-forecast', /send the protected payment schedule/i);
    expect(game.state.flags.equalization_schedule_shared).toBe(effective ? true : undefined);
  });

  it.each([
    [0.1, 'arguedas'],
    [0.9, 'leiva'],
  ])('keeps Arenza’s certified result separate from installation and the commission (%s)', (roll, winner) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.arenza_terms = 'signed';
    state.chapter = 7;
    state.turn = 1;
    state.flags['roll.arenza_election'] = roll; // kept from the seed; Math.random below must not matter
    const random = vi.spyOn(Math, 'random').mockReturnValue(1 - roll);
    try {
      game.startTurn();
      expect(state.flags.arenza_election_certified).toBe(winner);
      expect(state.flags.arenza_government).toBeUndefined();
      expect(game.availableScenes().some(item => item.id === 'diplomacy-arenza-delegation')).toBe(false);
      random.mockReturnValue(1 - roll);
      state.turn = 2;
      game.startTurn();
    } finally {
      random.mockRestore();
    }
    expect(state.flags.arenza_government).toBe(winner);
    expect(state.flags.arenza_terms).toBe('signed');
    expect(game.availableScenes().some(item => item.id === 'diplomacy-arenza-delegation')).toBe(true);
    scene(game, 'diplomacy-arenza-delegation', /send official greetings/i);
  });

  it.each([
    ['pm', /register our instrument/i, 'ratified', /give kunasai's consent/i, true],
    ['pm', /register our instrument/i, 'ratified', /ask for a separate service agreement/i, false],
    ['pm', /keep the instrument here/i, 'held', /./, false],
    ['nf', /send the senate's return/i, 'failed', /./, false],
  ])('requires the charter exchange and Vassel’s deposit before accession (%s, %s, %s, %s)', (party, instrument, decision, accession, member) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 7;
    state.turn = 2;
    state.flags.arenza_election_certified = 'arguedas';
    state.flags.arenza_terms = 'signed';
    state.flags.strait_port_terms = 'capacity_requested';
    for (const actor of Object.values(state.actors)) {
      if (actor.kind === 'party') actor.seats = actor.id === party ? 100 : 0;
    }
    game.startTurn();
    scene(game, 'diplomacy-arenza-delegation', /send official greetings/i);
    expect(game.availableScenes().some(item => item.id === 'diplomacy-arenza-charter')).toBe(true);
    scene(game, 'diplomacy-arenza-charter', new RegExp(`submit the charter|${instrument.source}`, 'i'));
    expect(state.flags.arenza_charter_decision).toBe(decision);
    expect(state.flags.arenza_charter_in_force).toBeUndefined();
    expect(state.flags.arenza_terms).toBe('signed');

    state.turn = 3;
    state.turnIndex++;
    game.startTurn();
    const eligible = game.availableScenes().some(item => item.id === 'diplomacy-vassel-accession');
    expect(eligible).toBe(decision === 'ratified');
    if (eligible) scene(game, 'diplomacy-vassel-accession', accession);
    expect(state.flags.vassel_member).toBeUndefined();

    state.chapter = 8;
    state.turn = 1;
    state.turnIndex++;
    game.startTurn();
    expect(state.flags.vassel_member).toBe(member ? true : undefined);
  });

  it.each([
    [4, /sign the one-instalment deferral/i, 'signed_deferral'],
    [4, /keep the current schedule/i, 'current'],
    [0, /sign the one-instalment deferral|keep the current schedule/i, 'current'],
  ])('puts the bank answer before allocation and defers principal only if the offer is signed (%s)', (instalment, decision, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 6;
    state.turn = 1;
    state.flags.debt_policy = 1;
    state.nation.debt = 5;
    state.nation.amortization = instalment;
    scene(game, 'fiscal-payment-date', /ask the fund which revised dates/i);
    expect(state.nation.debt).toBe(5);
    state.turn = 2;
    state.turnIndex++;
    game.startTurn();
    expect(game.forcedScene()?.id).toBe('fiscal-bank-reply');
    scene(game, 'fiscal-bank-reply', decision);
    expect(state.flags.fiscal_bank_instruction).toBe(result);
    // the coalition calendar sits between the bank's answer and the final case (merged plan, 6.2)
    expect(game.forcedScene()?.id).toBe('party-coalition-calendar');
    scene(game, 'party-coalition-calendar', /keep you until the election/i);
    expect(game.forcedScene()?.id).toBe('term-final-allocation');

    const signed = result === 'signed_deferral';
    expect(state.nation.debt).toBe(signed ? 6 : 5);
    expect(debtPreview(state, 1, instalment).nextPrincipal).toBe(signed ? 0 : instalment);
    const payment = debtService(state);
    expect(payment.interest).toBeGreaterThan(0);
    expect(payment.principal).toBe(signed ? 0 : instalment);
    if (signed) {
      state.turnIndex++;
      expect(debtService(state).principal).toBe(2);
      expect(state.nation.debt).toBe(4);
    }
  });

  it.each([
    [0.58, /support changing the name|you may circulate/i, 'passed'],
    [0.58, /support changing the name|keep this between us/i, 'held'],
    [0.2, undefined, 'failed'],
  ])('records Veldra’s council outcome independently of the palace scene (%s, %s)', (roll, choice, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 4;
    state.turn = 3;
    state.flags.civic_pilot_operating = true;
    game.startTurn();
    expect(state.flags.veldra_public_debate).toBe(true);
    expect(game.availableScenes().some(item => item.id === 'party-veldra-envelopes')).toBe(true);
    if (choice) {
      scene(game, 'party-veldra-envelopes', choice);
      expect(state.flags.veldra_name_position).toBe('support');
      expect(state.flags.veldra_statement_published).toBe(result === 'passed' ? true : undefined);
    }

    state.chapter = 5;
    state.turn = 1;
    state.turnIndex++;
    state.flags['roll.veldra_council'] = roll; // kept from the seed; Math.random below must not matter
    const random = vi.spyOn(Math, 'random').mockReturnValue(1 - roll);
    try {
      game.startTurn();
      expect(state.flags.veldra_council_result).toBe(result);
      expect(state.flags.veldra_name_effective).toBeUndefined();
      random.mockReturnValue(1 - roll);
      state.turn = 2;
      state.turnIndex++;
      game.startTurn();
    } finally {
      random.mockRestore();
    }
    expect(state.flags.veldra_council_result).toBe(result);
    expect(state.flags.veldra_name_effective).toBe(result === 'passed' ? true : undefined);
    expect(game.availableScenes().some(item => item.id === 'party-veldra-record')).toBe(true);
    scene(game, 'party-veldra-record', /valid address forms|standing address instructions/i);
    expect(state.flags.veldra_address_notice).toBe(true);
  });

  it.each([
    [false, 'abroad_rental', 1],
    [true, 'abroad_lease', 2],
  ])('funds the departure from Lara’s own cleared balance (%s)', (sells, housing, balance) => {
    const game = Game.newGame(content);
    const { state } = game;
    const treasury = state.resources.FC;
    state.chapter = 2;
    game.startTurn();
    if (sells) {
      scene(game, 'personal-declaration', /file the declaration|accept the sale/i);
      expect(state.flags.personal_balance).toBe(6);
      state.turnIndex++;
      game.startTurn();
      expect(state.flags.personal_sale_received).toBe(true);
      expect(state.flags.personal_balance).toBe(14);
    }

    state.flags.term_ending = 'handover';
    state.flags.amanda_private_contact = true;
    state.flags.amanda_lunch_again = true;
    const booking = sells ? /take the longer lease/i : /take the small rental/i;
    scene(game, 'term-epilogue', label =>
      /look over the arrangements|join me for the first week|confirm the first week/i.test(label) ||
      (state.flags.amanda_travel_answer === 'agreed' && booking.test(label)));
    expect(state.flags.amanda_travel_answer).toBe('agreed');
    expect(state.flags.epilogue_personal).toBe(housing);
    expect(state.flags.term_ending).toBe('handover');
    expect(state.flags.personal_balance).toBe(balance);
    expect(state.resources.FC).toBe(treasury);
  });

  it('keeps an overseas booking closed when travel has not been cleared', () => {
    const game = Game.newGame(content);
    game.state.flags.term_ending = 'removed';
    game.state.flags.personal_balance = 14;
    scene(game, 'term-epilogue', /look over the arrangements|leave the folder/i);
    expect(game.state.flags.epilogue_personal).toBeUndefined();
    expect(game.state.flags.personal_balance).toBe(14);
  });

  it('uses the enacted state-count rule and holds a runoff on a split return', () => {
    const game = Game.newGame(content);
    const { state } = game;
    state.flags.candidate = 'pm';
    state.flags.pec_due = state.turnIndex;
    state.flags.pec_electoral_proposed = true;
    advanceTermRecords(state);
    for (const region of Object.values(state.regions)) region.approval = 0;
    // Lara carries exactly two states. The campaign is clamped (it tips races, it does not make them), so the fixture
    // gives her those states through the record: a compass that fits and living conditions that rose.
    for (const id of ['ibira', 'mognagna']) {
      const region = state.regions[id]!;
      region.compass = { ...state.compass };
      state.flags['baseline.col.' + id] = region.col - 10;
      state.flags['baseline.approval.' + id] = 0;
      region.approval = 100;
    }
    resolveElection(state);
    expect(state.flags['election.total.lara']).toBe(2);
    expect(state.flags.runoff).toBe(true);
    expect(state.flags.term_ending).toBeUndefined();
    resolveRunoff(state);
    expect(state.flags.term_ending).toMatch(/^(reelected|defeated)$/);
  });

  it('keeps an optional family promise live until its agreed window closes', () => {
    const game = Game.newGame(content);
    game.state.chapter = 5;
    game.state.turn = 1;
    game.state.flags.celia_call_status = 1;
    const call = game.scene('personal-celia-call')!;
    expect(game.isAvailable(call)).toBe(true);
    scene(game, call.id, /call/i);
    expect(game.state.flags.celia_call_status).toBe(2);
    game.state.flags.celia_call_status = 1;
    game.state.turn = 2;
    game.startTurn();
    expect(game.state.flags.celia_call_status).toBe(3);
  });

  it('swaps the office speaker at the effective time of Livia’s departure', () => {
    const game = Game.newGame(content);
    game.state.flags.livia_departure_signed = true;
    game.completeScene('party-livia-conference');
    expect(game.state.flags.acting_chief_of_staff).toBeUndefined();
    game.state.turnIndex++;
    game.startTurn();
    const encounter = game.startScene('term-public-record');
    expect(encounter.next()).toMatchObject({ type: 'prose', prose: { speaker: 'Acting Chief of Staff' } });
    expect(encounter.scene.meta.portraits).not.toContain('livia');
  });

  it('keeps Lara’s choice of endorsement on the way to Livia’s conference result', () => {
    const game = Game.newGame(content);
    game.state.flags['roll.opp_leadership'] = 0.18;
    game.state.flags.civic_right_in_force = true;
    scene(game, 'party-livia-conference', /you have my public support/i);
    expect(game.state.flags.livia_opp_endorsement).toBe(true);
    expect(game.state.flags.livia_ballot_status).toBeUndefined();
    game.state.chapter = 8;
    game.startTurn();
    expect(game.state.flags.livia_ballot_status).toBe('deferred');
    expect(game.state.flags.livia_departure_signed).toBeUndefined();
  });

  it('certifies Livia’s win even if Lara skips the optional conference', () => {
    const game = Game.newGame(content);
    game.state.flags['roll.opp_leadership'] = 0.35;
    game.state.flags['initiative.coalition_office'] = true;
    game.state.chapter = 8;
    game.startTurn();
    expect(game.state.flags.livia_ballot_status).toBe('elected');
    expect(game.state.flags.opp_party_leader).toBe('livia');
    expect(game.state.flags.acting_chief_of_staff).toBe(true);
  });

  it.each([[0.1, 'civic_pilot_stalled'], [0.8, 'civic_pilot_operating']] as const)('resolves a municipal pilot request at the next window (%s)', (roll, result) => {
    const game = Game.newGame(content);
    game.state.chapter = 3;
    game.state.turn = 2;
    game.state.flags.civic_pilot_requested = true;
    game.state.flags['roll.municipal_transport_pilot'] = roll;
    game.startTurn();
    expect(game.state.flags[result]).toBe(true);
  });

  it('commences the right to file transport evidence after the funded Senate bill', () => {
    const game = Game.newGame(content);
    game.state.chapter = 3;
    game.state.turn = 2;
    game.state.flags.civic_bill_scope = 'transport';
    scene(game, 'party-civic-record', /compare the bill|file the transport version|fund commencement for the transport/i);
    expect(game.state.flags['vote.civic_submissions']).toBe('passed');
    expect(game.state.flags.civic_right_in_force).toBeUndefined();
    game.state.turnIndex++;
    game.startTurn();
    expect(game.state.flags.civic_right_in_force).toBe(true);
  });

  it.each([
    [undefined, false, 'independent'],
    ['government_position', true, 'fff'],
    ['full_bench', false, 'stayed'],
  ] as const)('records the Capital Party affiliation independently of the briefing (%s)', (response, offer, result) => {
    const game = Game.newGame(content);
    const { state } = game;
    state.chapter = 6;
    state.flags.cp_agriculture_dispute = true;
    if (response) state.flags.cp_agriculture_response = response;
    state.flags.fff_cp_offer = offer;
    state.flags['roll.capital_wing'] = offer ? 0.9 : 0.65;
    const original = state.actors.cp!.seats!;
    const destination = result === 'fff' ? state.actors.fff! : state.actors.independents!;
    const seats = destination.seats!;
    game.startTurn();
    expect(state.flags.cp_wing_record).toBe(result);
    const moved = result === 'stayed' ? 0 : 2;
    expect(state.actors.cp!.seats).toBe(original - moved);
    expect(destination.seats).toBe(seats + moved);
    game.startTurn();
    expect(state.actors.cp!.seats).toBe(original - moved);
    expect(destination.seats).toBe(seats + moved);
  });

  it.each([
    [/direct the registrar to open/i, /include the offices/i, 'traceable', true],
    [/direct the registrar to open/i, /leave the correspondence/i, 'private', true],
    [/leave the registers under/i, /include the offices/i, 'traceable', false],
    [/leave the registers under/i, /leave the correspondence/i, 'private', false],
  ] as const)('keeps family correspondence independent of register access (%s, %s)', (access, reply, mode, opens) => {
    const game = Game.newGame(content);
    Object.assign(game.state.flags, { files_study: true, archive_search_requested: true });
    let reviewed = false;
    scene(game, 'institution-archive-reply', label => {
      if (!reviewed && /read the legal study/i.test(label)) return true;
      if (access.test(label)) { reviewed = true; return true; }
      if (!reviewed) return false;
      return reply.test(label);
    });
    expect(game.state.flags.archive_search_reply).toBe(mode);
    expect(!!game.state.flags.archive_military_release_ordered).toBe(opens);
    expect(!!game.state.flags.archive_military_release_held).toBe(!opens);
  });

  it.each([
    [/direct the registrar to open/i, true],
    [/leave the registers under their current rules/i, false],
    [/leave the correspondence with the registry/i, false],
  ])('changes the Defense officeholder only when the cleared registers open (%s)', (choice, opens) => {
    const game = Game.newGame(content);
    game.state.flags.files_study = true;
    game.state.flags.archive_search_requested = true;
    scene(game, 'institution-archive-reply', label =>
      choice.test(label) || (!/correspondence/i.test(choice.source) && /read the legal study/i.test(label)));
    expect(game.state.flags.voss_resigned).toBeUndefined();
    game.state.turnIndex++;
    game.startTurn();
    expect(game.state.flags.archive_military_registers_open).toBe(opens ? true : undefined);
    expect(game.state.flags.voss_resigned).toBe(opens ? true : undefined);
    const mandate = game.startScene('term-mandate-defense-late');
    expect(mandate.next()).toMatchObject({ type: 'prose', prose: { speaker: opens ? 'Acting Defense Minister' : 'Aldric Voss' } });
  });

  it.each([
    [/release the signed replies once/i, /release the verified results/i, /follow the published reply dates/i, 'deputy', 'replies', 2],
    [/bring the release to me/i, /read the replies and approve/i, /follow the published reply dates/i, 'president', 'replies', 1],
    [/bring the release to me/i, /prepare the record for the next administration/i, /follow the published reply dates|save the question for the estimates/i, 'president', 'estimates', 2],
  ])('keeps palace release authority separate from the party agenda (%s)', (instructions, record, agenda, office, result, remainingTime) => {
    const game = Game.newGame(content);
    game.state.chapter = 8;
    game.state.turn = 1;
    game.state.resources.PT = 2;
    game.state.flags.livia_departure_signed = true;
    game.state.flags.opp_party_leader = 'livia';
    game.state.flags.acting_chief_of_staff = true;
    scene(game, 'party-livia-handoff', instructions);
    scene(game, 'term-public-record', record);
    expect(game.state.flags.livia_handoff_release).toBe(office);
    expect(game.state.resources.PT).toBe(remainingTime);

    game.state.turn = 2;
    expect(game.availableScenes().some(item => item.id === 'party-livia-first-agenda')).toBe(true);
    scene(game, 'party-livia-first-agenda', agenda);
    expect(game.state.flags.livia_opp_agenda).toBe(result);
  });

  it('uses the retained Guard only for the survival it changes', () => {
    const game = Game.newGame(content);
    game.state.flags.palace_attempts = 1;
    recordStoryCrises(game.state, ['palace_incident_return']);
    expect(game.state.flags.palace_incident_outcome).toBe('guard');
    const unprotected = Game.newGame(content);
    unprotected.state.flags.palace_attempts = 1;
    unprotected.state.flags.jaguars_defunded = true;
    recordStoryCrises(unprotected.state, ['palace_incident_return']);
    scene(unprotected, 'term-palace-return', /release/i);
    expect(unprotected.state.flags.term_ending).toBe('fatal');
    expect(unprotected.availableScenes().map(item => item.id)).toEqual(['term-memorial']);
    expect(unprotected.startScene('term-memorial').next()).toMatchObject({ type: 'prose', prose: { speaker: 'Spokesperson' } });
    scene(unprotected, 'term-memorial', /./);
    expect(unprotected.state.ended).toBe(true);
  });

  it('keeps the Strait announcement separate from the verified outbreak', () => {
    const game = Game.newGame(content);
    game.state.chapter = 5;
    // the chain (author D8): a standoff, then the escort, and only then, in chapter 8, the war
    scene(game, 'term-strait-crisis', /no kunasaian ship stops/i);
    expect(game.state.flags.term_ending).toBeUndefined();
    expect(game.state.flags.strait_verification_pending).toBe(true);
    scene(game, 'term-strait-verification', /navy escorts/i);
    expect(game.state.flags.term_ending).toBeUndefined();
    expect(game.state.flags.strait_second).toBe('held');
    game.state.chapter = 8;
    expect(evaluateCrises(game.state, content.crises)).toEqual(['strait_war']);
    expect(game.state.flags.term_ending).toBe('war');
    expect(game.availableScenes().map(item => item.id)).toEqual(['term-strait-bulletin']);
    scene(game, 'term-strait-bulletin', /./);
    expect(game.state.ended).toBe(true);
  });
});
