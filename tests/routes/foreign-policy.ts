import type { Route } from './harness';

// No starting flags or edits to the Senate. Seed 17 returns Arguedas early
// enough to exchange the charter before Vassel's accession sitting.
export function policyCases(base: Route, charter: Route) {
  const cases: Record<string, Route> = {};
  const proof: Record<string, string[]> = {};
  function check(name: string, expected: string[], picks: Route['picks'], seed = 1) {
    cases[name] = { ...base, first: charter.first, seed, picks: { ...base.picks,
      ...picks, 'term-final-allocation': [/keep the balance/i], 'term-midterm-allocation': [/keep the balance/i] } };
    proof[name] = expected;
  }

  const mine = {
    'p1-great-project': [/ready to select/i, /develop the rare earths/i],
    'p2-site-taua': [/decide how to proceed/i, /prioritize the existing/i],
    'term-award-1-1': [/full yard/i, /partnership with/i],
    'term-project-second': [/national railway/i, /keep it domestic/i],
  };
  const waiver = { ...mine, 'env-permit': [/sign the waiver/i] };
  check('openYard', ['trees'], waiver);
  check('returnLine', ['trees', 'recovered'], { ...waiver, 'env-inspection': [/tauá/i] });
  check('forestFares', ['scenic'], { ...mine,
    'p2-site-taua': [/decide how/i, /continue authorized/i],
    'term-award-1-1': [/cleared yard/i, /partnership/i],
    'env-permit': [/pumps/i, /bring in the engineers/i],
    'region-ibira-landing': [/revised concession/i, /fund the clinic/i, /afternoon boat/i],
    'env-frontier': [/give the councils/i] });
  check('tanks', ['drought'], {
    'p2-dry-season': [/here is what we/i, /send the crew/i, /emergency programme/i] });

  const talks = {
    'power-pryce-return': [/heard the list/i, /a trade/i],
    'power-sadrah-port': [/and the port/i, /one berth/i],
    'term-export-order': [/keep the yard/i, /sell at the market/i],
    'p2-fund-mission': [/give you our position/i, /need easier terms/i],
    'diplomacy-veldmoor-academy': [/we accept the academy/i],
  };
  const seat = { 'diplomacy-veldmoor-academy': [/doubt is fair/i, /we accept the academy/i],
    'term-files-reckoning': [/open the cleared/i, /give the department/i] };
  const refuseA = { 'p2-pryce': [/here is our position/i, /own terms/i],
    'power-pryce-return': [/the river/i, /polices its own/i, /heard the list/i, /trade policy/i] };
  const refuseZ = { 'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /finance this itself/i],
    'power-sadrah-port': [/river first/i, /speak to tarev/i, /and the port/i, /not for lease/i] };
  const greetA = { 'p2-pryce': [/here is our position/i, /important partner/i] };
  const acceptA = { ...greetA,
    'power-pryce-return': [/the river/i, /joint post/i, /heard the list/i, /tell your congress/i],
    'term-project-second': [/rare earths/i, /federation.s money/i] };
  const acceptZ = { 'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /prepare a memorandum/i],
    'power-sadrah-port': [/river first/i, /ask chairman/i, /and the port/i, /thirty years/i],
    'term-project-second': [/rare earths/i, /take zharan/i] };
  const tariff = { 'p3-strawberry': [/import tax/i],
    'p2-arguedas': [/give the evening/i, /here.s my answer/i, /why stop/i] };
  check('twoBanks', ['juggler'], { ...talks, 'p3-strawberry': [/market stays open/i],
    'term-project-second': [/rare earths/i, /both powers/i] });
  check('federation', ['money'], { ...talks, ...acceptA });
  check('zharan', ['eastern'], { ...talks, ...acceptZ });
  check('bothPatrons', ['twoMasters'], { ...talks, ...acceptA, ...acceptZ });
  check('rebuffPryce', ['preferences'], { ...talks, ...refuseA });
  check('rebuffSadrah', ['berth', 'academy'], { ...talks, ...refuseZ, ...tariff, ...greetA, ...seat });
  check('regionalTable', ['preferences', 'berth', 'alone', 'academy', 'bffs', 'house'],
    { ...charter.picks, ...talks, ...refuseA, ...refuseZ, ...tariff, ...greetA, ...seat }, 17);
  check('crossings', ['neighbours', 'house'], { ...charter.picks, 'term-dry-river': [/follow them across/i],
    'region-ibira-landing': [/follow them across/i], 'diplomacy-tarev-border': [/ask arenza/i] }, 17);
  check('stepBack', ['mediation'], { ...charter.picks, 'p2-mondrath': [/draft a reply/i, /formal protest/i],
    'diplomacy-mondrath-note': [/public rebuke/i, /leave it with the others/i],
    'term-strait-crisis': [/no kunasaian ship stops/i], 'term-strait-verification': [/ask the neighbours/i] });
  const regional = cases.regionalTable!;
  cases.simpleExchange = { ...regional, picks: { ...regional.picks,
    'diplomacy-veldmoor-academy': [/accept the academy/i] } };
  cases.failedSamples = { ...regional, picks: { ...regional.picks, 'env-frontier': [/take the advance/i] } };
  cases.unanswered = { ...regional, skip: ['power-pryce-return', 'power-sadrah-port'] };
  return { cases, proof };
}
