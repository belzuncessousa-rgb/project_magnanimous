import type { Route } from './harness';

export function faithCases(base: Route) {
  const retain = [/keep the current distribution/i, /take up local powers/i, /let states administer/i];
  const draft = (choice?: RegExp) => [...retain, ...(choice ? [/take up religion/i, choice] : []), /file this draft/i];
  const parish = [/give you my answers/i, /guest of the republic/i, /send the parishes/i];
  const pastoral = [/give you my answers/i, /welcome as a pastor/i, /leave the request/i];
  const centre = [/legislative proposal/i, /any eligible provider can use/i, /finish the meeting/i];
  const hour = [/the tour, and the family hour/i];
  const keep = [/promise stands|stays as agreed/i];
  const shared: Route['picks'] = {
    'party-communion-therecio': pastoral, 'party-fff-centre': centre,
    'party-fff-donations': [/registers, yes/i], 'party-fff-baal': [/door stays open/i],
    'party-faith-count': [/one hall, with both/i], 'term-pec-draft': draft(),
    'term-pec-vote': [/call the vote/i], 'term-crisis-vigil': [/bring pastor muul/i],
    'term-midterm-allocation': [/keep the balance/i], 'term-final-allocation': [/keep the balance/i],
    'term-nomination': [/seek the popular movement/i, /file the popular movement/i],
    'term-campaign': [/continue with the public appearances/i],
    'party-fff-endorsement': [/continue without their endorsement/i],
  };
  const old: Route['picks'] = {
    'party-communion-therecio': parish, 'party-fff-centre': [/consider the communion/i, /approve the eligible/i, /finish the meeting/i],
    'party-fff-baal': [/schools and the calendar/i], 'party-faith-count': [/parishes keep their place/i],
  };
  const pulpit: Route['picks'] = {
    'party-fff-donations': [/withdraw it/i], 'party-fff-baal': hour, 'party-faith-count': [/sign beside you/i],
    'term-mandate-education-late': keep, 'term-late-services': keep, 'party-fff-endorsement': [/accept the endorsement/i, /issue the statement/i],
    'term-crisis-vigil': [/let it run/i],
  };
  const civil: Route['picks'] = {
    'party-fff-baal': [/schools and the calendar/i], 'party-faith-count': [/rule is the same/i], 'party-fff-donations': [/government backs/i],
  };
  const meals: Route['picks'] = {
    'party-fff-centre': [/grant application/i, /costed programme open/i, /finish the meeting/i],
    'party-faith-count': [/pay participating kitchens/i], 'party-meal-receipts': [/carrying the meal/i],
    'party-fff-endorsement': [/invite the cooks/i],
  };
  const play = (picks: Route['picks'], extra: Route = {}): Route => ({
    ...base, ...extra, picks: { ...base.picks, ...shared, ...picks },
  });
  const communion = draft(/name the communion/i);
  const tabernacle = draft(/name the tabernacle/i);
  const secular = draft(/guarantee a secular/i);
  const cases: Record<string, Route> = {
    oneHall: play({}), parish: play(old), tour: play(pulpit), civic: play(civil), depot: play(meals),
    secondSitting: play({ ...meals, 'party-faith-count': [/open a second sitting/i], 'party-meal-receipts': [/come back with the next plate/i] }),
    voluntary: play({ ...pulpit, 'term-mandate-education-late': [/voluntary hour/i], 'term-late-services': [/voluntary hour/i] }),
    reverse: play({ ...pulpit, 'term-mandate-education-late': [/withdraw it/i], 'term-late-services': [/withdraw it/i] }),
    holiday: play({ ...pulpit, 'party-fff-baal': [/day of prayer instead/i] }),
    narrowLoss: play({ ...old, 'term-pec-draft': communion }),
    tabernacle: play({ ...pulpit, 'term-pec-draft': tabernacle }),
    secular: play({ ...civil, 'term-pec-draft': secular }),
    crossover: play({ ...pulpit, 'term-pec-draft': communion }),
    schoolroom: play({ ...pulpit, 'term-pec-draft': secular, 'party-fff-baal': [/rooms after class/i] }),
    noSchool: play(civil, { budget: { ...base.budget, first: { ...base.budget?.first, education:'low' } } }),
    noDeals: play({ ...old, 'term-pec-draft': communion }, { deals:{...base.deals,term_pec:{}} }),
    unsigned: play({ ...old, 'term-pec-draft': communion, 'term-pec-vote': [/hold the package/i] },
      { skip:[...(base.skip ?? []),'term-lessa-return'] }),
    retention: play({ ...old, 'term-pec-draft': [...retain, /take up state finance/i, /retain more/i, /take up religion/i, /name the communion/i, /file this draft/i] }),
    noVisit: play({ ...civil, 'party-communion-therecio': [/give you my answers/i, /not during this term/i, /feeding people/i] }),
    late: play({ ...pulpit, 'term-pec-draft': secular, 'term-pec-vote': [/hold the package/i],
      'term-lessa-return': [/open the government/i, /call the vote on this text/i] }, {waitUntil:{'term-lessa-return':21}}),
    sunday: play({ ...civil, 'term-pec-draft': secular, 'p2-celia': [/will visit his church/i],
      'party-tabernacle-visit': [/stay for the service/i, /stay for tea/i] }),
    bend: play({ ...old, 'region-mognagna-land-register': [/estate stays off/i],
      'party-faith-count': [/parishes keep their place/i, /pay a local driver/i] }),
    estate: play({ ...old, 'region-mognagna-land-register': [/estate stays off/i],
      'party-faith-count': [/parishes keep their place/i, /take the offer/i] }),
    takeTheMic: play({ ...civil, 'term-pec-draft': secular, 'p2-celia': [/will visit his church/i],
      'party-tabernacle-visit': [/stay for the service/i, /words from the front/i] }),
    pendingReceipts: play({ ...meals, 'party-meal-receipts': [/leave the form/i] }),
    witness: play({ 'party-fff-centre': [/finish the meeting/i], 'party-faith-count': [/as a witness/i] },
      {skip:[...(base.skip ?? []),'party-fff-donations','party-fff-baal']}),
  };
  return cases;
}
