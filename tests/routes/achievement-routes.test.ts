import { writeFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { achievementNames, termAchievements } from '../../src/game/achievements';
import { termRecord } from '../../src/game/election';
import { nationalAvg } from '../../src/core/query';
import { office, indexed, fatalOrder } from './power-plan';
import { faithCases } from './faith-policy';
import { policyCases } from './foreign-policy';
import { sample } from './election-families';
import { governments } from './election-governments';
import { approach, programme } from './government-plans';
import { families, stressCases } from './bal01-routes';
import { runRoute, type Route } from './harness';

// Opt in to the built-in economic routes, fiscal stress cases and additional project orders.
const path = process.env.TERM_OUTCOMES;
const shapes = path ? (await import('./economy-shape.test')).routes : undefined;
it.runIf(path)('checks achievement routes against paid-for orders and the actual ending', () => {
  const rows = [];
  const cases: Record<string, Route> = {};
  for (const [name, build] of Object.entries(shapes!)) cases[name] = build();
  for (const [id, family] of Object.entries(families(shapes!))) {
    for (const [name, route] of Object.entries(family.levels)) cases[id + '/' + name] = route;
  }
  Object.assign(cases, stressCases(shapes!));
  for (const label of ['middle', 'state', 'market']) {
    for (const how of ['state company', 'partnership', 'private operator']) {
      const base = shapes![label]!();
      const form = new RegExp(how + ' runs it', 'i');
      cases[label + ' / four / ' + how] = { ...base, picks: { ...base.picks,
        'p3-project-incident': [/order the sanitation works as well/i, form],
        'term-project-works-second': [/order the technology hub as well/i, form] } };
    }
  }
  const mixed = shapes!.middle!();
  const two = shapes!['min-max: output and nothing else']!();
  const three = { ...mixed, control: { ...mixed.control, project1: 'private' as const } };
  const steady = { health:'regular', education:'regular', planning:'regular' } as const;
  const reserve = { ...three, budget: { ...three.budget, mid:steady, final:steady } };
  const restore = { ...three, budget: { ...three.budget, mid:steady, final:{...steady, health:'high' as const} } };
  for (const [name, route] of Object.entries({two, three, reserve, restore, loan:{
    ...mixed, debt:{policy:2 as const,amount:140}, first:['p2-fund-mission',...(mixed.first ?? [])] } })) {
    for (const type of ['state company', 'private operator']) {
      const form = new RegExp(type + ' runs it','i');
      cases[name+' / stretch / '+type]={ ...route, picks:{...route.picks,
        'p3-project-incident': [/order the sanitation works as well/i, form],
        'term-project-works-second': [/order the technology hub as well/i, form] } };
    }
  }
  for (const [name, route] of Object.entries({ mixed, state:shapes!.state!(), market:shapes!.market!() })) {
    for (const line of ['reform','prepared','coalition','private','exchange']) {
      const plan = approach(route, line);
      cases[name + ' / ' + line] = { ...plan, budget: { ...plan.budget, first: {
        ...plan.budget?.first, planning:'low' } } };
    }
  }
  const publicWorks = shapes!.state!();
  cases.headliner = { ...mixed, picks:{ ...mixed.picks, 'p2-festival':[/I'll go/i],
    'term-nomination':[/seek the popular movement/i,/file the popular movement/i,/^Education$/i, /get Nara Luzia/i, /you can get people to come/i, /Nara Luzia for Education/i] } };
  const underworld = { ...mixed.picks, 'p1-blue-room':[/reduce the pressure for now/i],
    'term-cartel-truce':[/let the piranhas/i] };
  cases.piranhas = { ...mixed, picks:underworld };
  cases.accommodation = { ...mixed, picks:{ ...underworld, 'region-mognagna-land-register':[/estate stays off/i],
    'term-case-lists':[/arrangement on the river holds/i] } };
  cases.hearings = { ...mixed, budget:{ ...mixed.budget, mid:steady, final:steady },
    picks:{ ...mixed.picks, 'region-mognagna-route':[/transfer the route to the public/i],
      'region-mognagna-land-register':[/independent hearings/i],
      'region-mognagna-title-report':[/offer to send their confirmation/i] } };
  cases.charter = { ...mixed, first:['p2-arguedas','diplomacy-strait-port','term-arenza',
    'diplomacy-arenza-delegation','diplomacy-arenza-charter','diplomacy-vassel-accession',...(mixed.first ?? [])],
    picks:{ ...mixed.picks, 'p2-arguedas':[/give the evening/i,/here.s my answer/i,/yes to the commission/i],
    'p2-mondrath':[/draft a reply/i,/propose talks on the strait/i],
    'diplomacy-arenza-delegation':[/widen the quota/i], 'diplomacy-mondrath-note':[/earlier date/i],
    'diplomacy-strait-port':[/verify alternative capacity|how many crossings/i], 'term-arenza':[/sign the shared/i],
    'diplomacy-arenza-charter':[/senate/i,/register our instrument/i],
    'diplomacy-vassel-accession':[/give kunasai/i] } };
  cases.river = { ...cases.accommodation, budget:{...mixed.budget,mid:steady,final:steady},
    picks:{...cases.accommodation.picks, 'term-cartel-truce':[/keep it quiet/i]} };
  cases.members = cases.charter;
  cases.depots = { ...publicWorks, picks:{ ...publicWorks.picks,
    'p2-dry-season':[/here is what we/i,/emergency programme/i],
    'term-project-second':[/water system/i,/keep it domestic/i], 'term-award-2-3':[/sign the work order/i] } };
  cases.growers = { ...mixed, budget:{...mixed.budget,mid:steady,final:steady}, picks:{ ...mixed.picks, 'term-tapira':[/support the costed/i],
    'gov-titles':[/transfer the recovered/i], 'gov-credit':[/guarantee the cooperative/i] } };
  const wheat = approach(mixed, 'prepared');
  for (const plan of ['estates', 'cooperative', 'public']) {
    cases['grain/' + plan] = { ...wheat, picks: { ...wheat.picks,
      'gov-titles': [plan === 'cooperative' ? /transfer the recovered/i : /renew the leases/i],
      'gov-credit': plan === 'estates' ? [/leave the terms/i, /let the estates/i] :
        plan === 'cooperative' ? [/guarantee the cooperative/i, /equip the cooperative/i] : [/seasonal rate/i, /buy the fleet/i],
      'gov-orders': [/let the members/i, /ship the first lot/i],
      'term-delivery-late': [/give the zharani mills/i],
    } };
  }
  cases.red = { ...cases.growers, picks:{ ...cases.growers.picks,
    'p1-blue-room':[/make it public that we are/i], 'p2-kesht':[/arrest all three/i],
    'term-cartel-truce':[/move now/i], 'term-cartel-war':[/send the army/i],
    'term-case-lists':[/back both investigations/i], 'region-mognagna-land-register':[/independent hearings/i] } };
  cases.workers = governments().find(g => g.name.startsWith('P1 CV run'))!.route;
  const defense = governments().find(g => g.name.startsWith('G8 '))!.route;
  cases.institute = { ...defense, picks: { ...defense.picks,
    'term-mandate-defense': [/institute/i, /border staff/i] } };
  cases.beaches = { deals: { term_budget: { opp: 'medium-ipi', cp: 'appeal', nf: 'appeal', ca: 'deal' } },
    picks: { 'p2-mondrath': [/draft a reply/i, /formal protest/i],
      'diplomacy-mondrath-note': [/public rebuke/i, /leave it with the others/i],
      'term-strait-crisis': [/no kunasaian ship stops/i], 'term-strait-verification': [/navy escorts/i] } };
  cases.strawberry = { ...mixed, picks: { ...mixed.picks,
    'p3-strawberry': [/research partnership/i, /protect/i], 'gov-components': [/trial batch/i] } };
  const market = shapes!.market!();
  cases.privatise = { ...market, debt: { policy: 2, amount: 20 }, picks: { ...market.picks,
    'power-pryce-return': [/heard the list/i, /tell your congress/i],
    'term-debt-second': [/roll the fund/i, /draw the new/i], 'term-final-allocation': [/keep the balance/i],
    'term-treasury-late': [/national power utility/i] } };
  cases.threeAxes = { ...publicWorks, picks: { ...publicWorks.picks,
    'p1-inauguration': [/still in this for them/i, /improve the lives/i, /make a public commitment/i,
      /substantial economic/i, /return to the address/i, /speak first of work/i, /turn that current/i,
      /not forget the people/i, /no child in this country/i, /how we stand/i, /caught defenseless/i],
    'p1-blue-room': [/make it public that we are/i], 'p2-kesht': [/arrest all three/i],
    'term-cartel-truce': [/move now/i], 'term-cartel-war': [/send the army/i],
    'term-case-lists': [/back both investigations/i], 'term-final-allocation': [/keep the balance/i] } };
  const reserveFunds = {
    'p3-year-end': [/tell him i accept/i], 'personal-amanda-crossroads': [/hand over everything/i],
    'gov-inquiry': [/publish/i], 'term-case': [/through counsel/i], 'term-hearing': [/answer the evidence/i],
    'personal-celia-farewell': [/let them in/i], 'term-late-services': [/two local applicants/i],
    'region-mognagna-land-register': [/estate stays off/i], 'term-record-review': [/answer with the record/i],
    'term-treasury-late': [/every district/i, /housing and clinics/i],
    'term-midterm-allocation': [/keep the balance/i], 'term-final-allocation': [/keep the balance/i],
  };
  cases.fontes = { ...publicWorks, picks: { ...publicWorks.picks, ...reserveFunds,
    'p3-tax-reform': [/here.s what we.ll propose/i, /lower and simpler/i],
    'gov-arrears': [/you make the calls/i] } };
  cases.senate = { ...mixed, picks: { ...mixed.picks,
    'p3-year-end': [/tell him i accept/i], 'personal-amanda-crossroads': [/hand over everything/i],
    'gov-inquiry': [/publish/i], 'term-case': [/through counsel/i],
    'term-midterm-allocation': [/keep the balance/i], 'term-final-allocation': [/keep the balance/i],
    'term-treasury-late': [/pay down what/i],
    'term-files-reckoning': [/open the cleared/i, /give the department/i],
    'p1-treasury-briefing': [/last government.s doing/i, /cost to finish/i, /prepare all three/i],
    'term-nomination': [/seek the popular movement/i, /file the popular movement/i] } };
  // Hold the cabinet constant for the district-visit comparison. In another
  // replay Nara crosses the popularity threshold without changing the Senate vote.
  cases.naraSenate = { ...cases.senate, picks: { ...cases.senate.picks,
    'term-nomination': [/seek the popular movement/i, /file the popular movement/i, /^Education$/i, /get Nara Luzia/i, /you can get people to come/i, /Nara Luzia for Education/i] } };
  cases.dura = { ...cases.senate, setup(game) {
    // Same policies. Spend one available PT on an actual district visit in each of the last seven turns.
    const close = game.endTurn.bind(game);
    game.endTurn = () => {
      if (game.state.turnIndex > 15) game.doFreeAction('regional_visit', 'ibicui');
      return close();
    };
  } };
  // File in February. Leave Lessa's sitting on the calendar until the desired
  // turn. Justice is paid for by lowering Education in this programme.
  const files = (base: Route, when = 17, clause = /protect the president/i, changes: Route['picks'] = {}): Route => {
    const plan = programme(base, 'priorities');
    return { ...plan, waitUntil: { 'term-lessa-return': when }, picks: { ...plan.picks,
      'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i,
        /take up immunity/i, clause, /file this draft/i],
      'term-pec-vote': [when === 10 ? /call the vote/i : /hold the package/i],
      'term-lessa-return': [/open the government/i, /call the vote on this text/i],
      'term-midterm-allocation': [/keep the balance/i], 'term-final-allocation': [/keep the balance/i],
      'p3-year-end': [/tell him i accept/i], 'gov-inquiry': [/publish/i], 'term-case': [/through counsel/i],
      ...changes } };
  };
  cases.files = files(mixed);
  cases.filesCare = files(mixed, 17, undefined, { 'p3-year-end': [/let it pay/i] });
  cases.filesBoth = files(mixed, 17, /protect both/i);
  cases.filesEarly = files(mixed, 10);
  cases.filesSenate = files(mixed, 17, /protect sitting/i);
  cases.filesLost = files(publicWorks);
  cases.filesClean = files(mixed, 17, /protect both/i, { 'p3-year-end': [/decline it/i] });
  cases.filesSuppressed = files(mixed, 17, undefined,
    { 'term-files-reckoning': [/open the cleared/i, /fold the department/i] });
  cases.filesPending = files(mixed, 17, undefined,
    { 'term-files-reckoning': [/open the cleared/i, /wait until after the election/i] });
  cases.filesPress = files(mixed, 21, undefined, { 'term-mandate-justice': [/keep the current/i] });
  const policy = policyCases(mixed, cases.charter);
  Object.assign(cases, policy.cases);
  for (const [name, route] of Object.entries(faithCases(mixed))) cases['faith/' + name] = route;
  // Repeat key decisions under weaker governments. Changing just the church
  // clause can cost a vote on the rest of the package, then the election.
  for (const [gov, paths] of Object.entries({ G10: ['tour', 'tabernacle'], G14: ['oneHall', 'civic'], G15: ['tour'] })) {
    const matrix = faithCases(governments().find(g => g.name.startsWith(gov + ' '))!.route);
    for (const key of paths) cases[gov + '/' + key] = matrix[key]!;
  }
  const crisisPlan = sample().find(x => x.family === 'good' && x.name === 'services, rail, tax lower')!.route;
  cases.fiveCrises = approach(crisisPlan, 'risk');
  cases.twoCrises = approach(crisisPlan, 'prepared');
  const base = (id: string) => governments().find(g => g.name.startsWith(id + ' '))!.route;
  cases.personalCertificate = office(base('G7'), false);
  cases.conferenceCertificate = office(base('G6'), true, indexed);
  cases.independentBench = office(base('G1'), false, fatalOrder);
  const proof: Record<string, string[]> = {
    personalCertificate: ['castle', 'certificate'], conferenceCertificate: ['castle', 'certificate'],
    independentBench: ['castle', 'die'],
    fiveCrises: ['swimming', 'fine'], twoCrises: ['survives'],
    ...policy.proof,
    'faith/oneHall': ['bread'], 'faith/parish': ['oldFaith'], 'faith/tour': ['eleven'],
    'faith/retention': ['disturbing'], 'faith/tabernacle': ['disturbing'],
    'faith/depot': ['grace'], 'faith/secondSitting': ['grace'],
    'faith/civic': ['caesar'], 'faith/secular': ['caesar'], 'faith/sunday': ['sunday', 'caesar'],
    files: ['files'], filesCare: ['files'], filesBoth: ['files'], filesPending: ['files'], filesPress: ['files'],
    workers: ['workers'], institute: ['stick'], beaches: ['beaches'], strawberry: ['domestic'], privatise: ['market'],
    threeAxes: ['dictum', 'principles', 'lastDay', 'veni'], fontes: ['order', 'spineless'],
    dura: ['wonderful', 'dura'],
  };
  for (const [name, route] of Object.entries(cases)) {
    const seed = name === 'members' ? 17 : policy.cases[name]?.seed ?? 1;
    const { game, warnings } = runRoute({ ...route, seed });
    const s = game.state, f = s.flags;
    if (name.startsWith('grain/')) {
      expect(warnings, name).toEqual([]);
      expect(f.grain_plan).toBe(name.slice(6));
      expect(f.grain_markets).toBe(2);
      expect(f['achievement.granary']).toBe(24);
      expect(f.grain_milestone).toBe(23);
    }
    if (name === 'fiveCrises' || name === 'twoCrises') {
      const five = name === 'fiveCrises';
      const fired = Object.keys(s.crisis).filter(id => s.crisis[id]!.fired).sort();
      const common = ['avros', 'civilian_authority'];
      expect(fired).toEqual(five ? [...common, 'debt_crisis', 'impasse', 'strikes'] : common);
      expect(f['achievement.fine']).toBe(five ? 19 : undefined);
      expect(f['achievement.flow']).toBe(five ? undefined : 24);
    }
    if (proof[name]) {
      expect(warnings, name).toEqual([]);
      for (const id of proof[name]!) expect(f['achievement.' + id], name + ' / ' + id).toBeTypeOf('number');
    }
    if (/^G(10|14|15)\//.test(name)) {
      expect(warnings, name).toEqual([]);
      expect(f.term_ending, name).toBe(['G10/tour', 'G14/oneHall'].includes(name) ? 'reelected' : 'defeated');
      if (name.startsWith('G10/')) {
        expect(f.fff_endorsement_announced).toBe(true);
        expect(f['vote.term_pec']).toBe(name === 'G10/tour' ? 'passed' : 'failed');
        expect(f['achievement.disturbing']).toBeUndefined();
      }
    }
    if (name.startsWith('faith/')) {
      expect(warnings, name).toEqual([]);
      const key = name.slice(6);
      const church = f['constitution.religion'];
      expect(f['achievement.disturbing'], name).toBe(['tabernacle', 'retention'].includes(key) ? 11 : undefined);
      if (key === 'tabernacle') expect(church).toBe('tabernacle');
      if (key === 'retention') expect(church).toBe('communion');
      if (['narrowLoss', 'unsigned', 'noDeals', 'crossover'].includes(key)) {
        expect(church).toBeUndefined();
        expect(f['achievement.oldFaith']).toBeUndefined();
        expect(f['achievement.eleven']).toBeUndefined();
      }
      if (key === 'narrowLoss') expect(f['vote.term_pec']).toBe('failed');
      if (key === 'takeTheMic') {
        expect(f.tabernacle_spoke).toBe(true);
        expect(f['achievement.sunday']).toBeUndefined();
      }
      if (key === 'pendingReceipts') expect(f['achievement.grace']).toBeUndefined();
      if (key === 'schoolroom' || key === 'late') {
        expect(church).toBe('secular');
        expect(f.faith_concession).toBe('after_school');
        expect(!!f.family_hour_moved).toBe(key === 'late');
        expect(!!f.kaval_resigned).toBe(key === 'late');
      }
      if (['tour', 'voluntary', 'reverse'].includes(key)) {
        expect(!!f.kaval_resigned, key).toBe(key === 'tour');
        expect(f.curriculum_answer).toBe(key === 'tour' ? 'kept' : key === 'reverse' ? 'withdrawn' : 'voluntary');
      }
      if (key === 'bend' || key === 'estate') expect(f.meal_route).toBe(key);
      if (key === 'noSchool') expect(f.vigil_response).toBe('muul');
      if (key === 'civic') expect(f.vigil_response).toBeUndefined();
    }
    if (name.startsWith('files')) {
      expect(warnings, name).toEqual([]);
      expect(f['vote.term_pec'], name).toBe(name === 'filesLost' ? 'failed' : 'passed');
      if (proof[name]) {
        const vote = name === 'filesPress' ? 21 : 17;
        expect(f.personal_inquiry_turn, name).toBe(name === 'filesPress' ? 21 : 16);
        expect(f.inquiry_at_immunity, name).toBe(name === 'filesPress' ? 'press' : 'department');
        expect(f['achievement.files'], name).toBe(vote);
        expect(f.pec_due, name).toBe(vote + 1);
        expect(f['constitution.immunity'], name).toBe(name === 'filesBoth' ? 'both' : 'president');
      } else {
        expect(f['achievement.files'], name).toBeUndefined();
      }
      if (name === 'filesEarly') {
        expect(f.own_file).toBeUndefined();
        expect(f.personal_inquiry_turn).toBeGreaterThan(Number(f.immunity_vote_turn));
      }
      if (name === 'filesSenate') expect(f['constitution.immunity']).toBe('senate');
      if (name === 'filesClean') expect(f.personal_inquiry_turn).toBeUndefined();
      if (name === 'filesSuppressed') expect(f.own_file).toBe('suppressed');
      if (name === 'filesPending') expect(f.own_file).toBe('pending');
      if (name === 'files') expect(f.term_ending).toBe('removed');
      if (name === 'filesCare') expect(f.term_ending).toBe('reelected');
    }
    if (name === 'simpleExchange' || name === 'failedSamples') {
      expect(warnings, name).toEqual([]);
      expect(f.veldmoor_terms).toBe('academy');
      expect(!!f.veldmoor_samples_pending).toBe(name === 'failedSamples');
      expect(f.veldmoor_member).toBeUndefined();
      expect(f['achievement.academy']).toBeUndefined();
    }
    if (name === 'unanswered') {
      expect(warnings).toEqual([]);
      expect(f.zharan_port_unanswered).toBe(true);
      expect(f.pryce_position).toBe('unanswered');
      for (const key of ['alone','preferences','berth']) expect(f['achievement.' + key]).toBeUndefined();
    }
    if (name === 'senate' || name === 'dura' || name === 'naraSenate') {
      if (name === 'naraSenate') expect(f['achievement.shot']).toBe(22);
      expect(warnings, name).toEqual([]);
      expect(f.term_ending, name).toBe('removed');
      expect(Number(f.approval_at_removal) > 60).toBe(name !== 'senate');
      expect(!!f['achievement.dura']).toBe(name !== 'senate');
      expect(f['achievement.lastDay']).toBeUndefined();
    }
    const unlocked = warnings.length ? [] : Object.keys(achievementNames).filter(id => f['achievement.' + id] !== undefined);
    rows.push({ name, seed, warnings, unlocked, peak: f['peak.approval'], atRemoval: f.approval_at_removal, ending: f.term_ending, ...termRecord(s), approval: nationalAvg(s,'approval'),
      faith: { law: f['constitution.religion'], draft: f.pec_religion, commenced: f.pec_due,
        proposal: f.church_donations_position, tax: f['vote.church_donations'], hall: f.faith_table, visit: f.holy_visit,
        tableHealth: f['standing.meal_service.health.mognagna'], delivery: f.meal_route, meals: f.meal_receipt,
        reach: f.tabernacle_reach, vigil: f.vigil_response, concession: f.faith_concession, kaval: f.kaval_resigned,
        curriculum: f.curriculum_answer, moved: f.family_hour_moved, endorsement: f.fff_endorses,
        announced: f.fff_endorsement_announced, broken: f['cabinet_betrayed.fff'], axis: s.compass.RELIG,
        col: s.regions.mognagna!.col, health: s.regions.mognagna!.health },
      immunity: { opened: f.personal_inquiry_turn, source: f.personal_inquiry_source, vote: f.immunity_vote_turn,
        atVote: f.inquiry_at_immunity, effective: f.pec_due, yes: Number(f['vote.term_pec.margin']) + 50,
        clause: f['constitution.immunity'], award: f['achievement.files'] },
      diplomacy: { stance: f['record.abroad'], rebuff: f['record.abroad.refused'], funding: f.project2_financing,
        federation: s.countries.federation?.relation, zharan: s.countries.zharan?.relation, academy: f.veldmoor_member,
        charter: f.arenza_charter_in_force, vassel: f.vassel_member, tarev: f.tarev_outcome, strait: f.strait_second },
      military: s.nation.militaryProwess, awards: warnings.length ? [] : termAchievements(s),
      completed: [1,2,3,4].map(i => f['project' + i + '_operating']),
      orders: [1,2,3,4].map(i => f['project' + i + '_awarded']),
      programmes:Object.keys(f).filter(k=>/^initiative\.[^.]+$/.test(k) && f[k]),
      checks:[f.cartel_line,f.cartel_backed,f.farm_result,f.mognagna_title_water,f.arenza_terms,f.arenza_scope,f.arenza_government,f.arenza_charter_decision,f.strait_port_terms,f.farm_registered,f.mognagna_title_resolution,f.coronel_pact,f.case_lists,f['record.cartels']],
      closingBalance:f.extra_balance, cash: s.resources.FC, debt: s.nation.debt });
  }
  writeFileSync(path!, JSON.stringify(rows));
  expect(rows.length).toBeGreaterThan(20);
  const granted = new Set(rows.flatMap(r => r.unlocked));
  for (const id of Object.keys(achievementNames)) expect(granted.has(id), id).toBe(true);
  const witnessed = new Set(rows.flatMap(r => r.awards));
  for (const key of ['veni','great','midas','shot','granary','flow','wood','tanker','drought','blue','bffs','red','secondShift']) expect(witnessed.has(key), key).toBe(true);
}, 600000);
