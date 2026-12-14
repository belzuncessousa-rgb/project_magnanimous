// The cabinet for the run (author, 2 December 2026): the parties' asks collide, and each chair is given once.
//
// A party asks for a ministry when Lara secures its support for the run. The scene that secures it writes
// `ask.<party> = <ministry>` (its first choice) and `ask.<party>.fallback = <ministry>`. The pairs come from the
// design documents (docs/gdd: "Coveted ministries" on each party page, "Coveted by" on each ministry page), restricted
// to the six ministries the game has; COVETED below is the table the scenes were written from. The Vanguard on its own
// ticket follows the author's rule instead: the chairs of `cv_terms` / `cv_security` (term-nomination).
//
// The list at 8.1 (`term-nomination`, beats `list-<ministry>`) writes `cabinet.<ministry>` = sitting / independent /
// a party id. When the list closes, every chair Lara did not settle is given "as promised": each party, in the order
// its support was secured, takes its first choice if the chair is free, otherwise its fallback, otherwise nothing.
// That default is deliberately not optimal: later claimants fall back or lose. The party of her own ticket comes last
// (kept at the revision of December 2026, after trying it first): it cannot leave the ticket, so it is the one that
// can wait. Served first, a list closed without a word would break an ally's promise outright (the OPP's list, the
// Front's pact) where today it costs her own party one point.
//
// The outcome per party is `cabinet_deal.<party>` = first / second / none. A fallback costs one point of the party's
// opinion. Nothing at all withdraws its support through flags the election already reads (no election term is added):
// its opinion (the coalition entries `<party>_opinion`), `coalition_offer.<party>`, and for the National Front its
// pact (`nf_pact`), for Faith and Family its pulpits (`fff_endorses = solano`), for the OPP its list (`bench_debts`).
import { hold, holdOpinion } from './standing';
import { applyEffect } from '../core/effects';
import { domesticRegions } from '../core/query';
import type { GameState } from '../core/types';

export const MINISTRIES = ['defense', 'justice', 'intelligence', 'planning', 'health', 'education'] as const;
export type CabinetChair = (typeof MINISTRIES)[number];

/** First choice and fallback per party. Treasury, Exterior and the Chief of Staff's office are not in the game's six. */
export const COVETED: Record<string, { first: CabinetChair; fallback: CabinetChair }> = {
  opp: { first: 'justice', fallback: 'intelligence' },
  nf: { first: 'education', fallback: 'defense' },
  cv: { first: 'justice', fallback: 'defense' },
  fff: { first: 'education', fallback: 'justice' },
  ca: { first: 'education', fallback: 'justice' },
  cp: { first: 'planning', fallback: 'justice' },
  pm: { first: 'health', fallback: 'planning' },
};

/** The order in which support is secured in the term: the OPP's list (6.2), Daur's page (6.3), the calls of 7.1 in the
 *  order the hub lists them, then the party whose ticket she files on (8.1). */
export const CLAIM_ORDER = ['opp', 'nf', 'cv', 'fff', 'ca', 'pm', 'cp'];

const OPINION = { second: -1, none: -3, betrayed: -4 };

interface Claim { party: string; wants: CabinetChair[]; all: boolean }

const isChair = (v: unknown): v is CabinetChair => typeof v === 'string' && (MINISTRIES as readonly string[]).includes(v);

/** The chairs the Vanguard was given on its own ticket (the author's rule; term-nomination, `vanguard` and `security`). */
function vanguardPage(state: GameState): CabinetChair[] {
  const f = state.flags;
  if (f.cv_terms === 'all') return ['justice', 'defense', 'intelligence'];
  if (f.cv_terms === 'ministries' && isChair(f.cv_security)) return ['justice', f.cv_security];
  return ['justice'];
}

/** Every party whose support she has and what it asked for, in the order it was secured. */
export function cabinetClaims(state: GameState): Claim[] {
  const f = state.flags;
  const ticket = f.candidate === 'cv' && f.cv_terms ? 'cv' : undefined;
  const claims: Claim[] = [];
  for (const party of CLAIM_ORDER) {
    if (party === ticket) continue;
    const first = f['ask.' + party], fallback = f['ask.' + party + '.fallback'];
    if (isChair(first)) claims.push({ party, wants: isChair(fallback) ? [first, fallback] : [first], all: false });
  }
  if (ticket) claims.push({ party: 'cv', wants: vanguardPage(state), all: true });
  return claims;
}

/** What a party got: every chair it wanted on its own page or its first choice / its fallback or part of the page / nothing. */
function outcome(state: GameState, claim: Claim): 'first' | 'second' | 'none' {
  const got = claim.wants.filter(chair => state.flags['cabinet.' + chair] === claim.party);
  if (claim.all) return got.length === claim.wants.length ? 'first' : got.length ? 'second' : 'none';
  return got.includes(claim.wants[0]!) ? 'first' : got.length ? 'second' : 'none';
}

function opinion(state: GameState, party: string, delta: number): void {
  applyEffect(state, { type: 'actor', actor: party, stat: 'loyalty', delta });
}

/** A party's support for the run is withdrawn, through what the election and the later scenes already read. */
function withdraw(state: GameState, party: string): void {
  const f = state.flags;
  if (f['coalition_offer.' + party] === 'accepted') f['coalition_offer.' + party] = 'declined';
  if (party === 'nf' && f.nf_pact) { f.nf_pact_withdrawn = f.nf_pact; f.nf_pact = false; }
  if (party === 'fff') f.fff_endorses = 'solano';
  if (party === 'opp' && f.bench_debts === 'honoured') f.bench_debts = 'broken';
  f['cabinet_broken.' + party] = true;
}


// These are requests for a second ministry on top of the original endorsement.
// A friendly bench can settle for less. Keln's own ticket has its negotiated page.
const DISTRICTS: Record<string, string> = { pm: 'ibicui', opp: 'mognagna', cp: 'tapira', nf: 'tekoku' };

export function wantsPair(state: GameState, party: string): boolean {
  const actor = state.actors[party];
  const seats = actor?.seats ?? 0;
  return !!actor && !!DISTRICTS[party] && seats >= 12 && seats - 2 * actor.loyalty >= 11;
}

// Both the rehearsal and the signed version use this allocation. No campaign
// effects, appointment costs or broken promises until Lara signs.
function allocate(state: GameState, claims: Claim[]) {
  const f = { ...state.flags };
  const free = (chair: CabinetChair) => f['cabinet.' + chair] === undefined;
  for (const claim of claims) {
    if (claim.all) { for (const chair of claim.wants) if (free(chair)) f['cabinet.' + chair] = claim.party; continue; }
    if (claim.wants.some(chair => f['cabinet.' + chair] === claim.party)) continue;
    const chair = claim.wants.find(free);
    if (chair) f['cabinet.' + chair] = claim.party;
  }
  return f;
}

function review(state: GameState) {
  const f = state.flags;
  const claims = cabinetClaims(state);
  const plan = allocate(state, claims);
  for (const chair of MINISTRIES) {
    const holder = plan['cabinet.' + chair];
    f['draft.' + chair] = holder === 'independent' ? plan['cabinet.' + chair + '.name'] ?? holder : holder ?? 'sitting';
  }
  for (const claim of claims) {
    const deal = outcome({ ...state, flags: plan }, claim);
    f['draft.deal.' + claim.party] = deal;
    f['draft.pair.' + claim.party] = !!f['second_bid.' + claim.party] &&
      claim.wants.every(chair => plan['cabinet.' + chair] === claim.party);
  }
  delete f.review_list;
}

// A campaign is short. The public announcement moves approval now and
// the organisers keep it there until the candidate or the party walks out.
function tour(state: GameState, key: string, region: string, level: number) {
  const applied = Number(state.flags['standing.' + key + '.approval.' + region] ?? 0);
  if (applied === level) return;
  applyEffect(state, { type: 'region', regions: [region], index: 'approval', delta: level - applied });
  hold(state, key, region, 'approval', level);
}

function pairCampaign(state: GameState, party: string, on: boolean) {
  const region = DISTRICTS[party];
  if (!region) return;
  state.flags['joint_campaign.' + party] = on;
  tour(state, 'jointCampaign' + party, region, on ? 3 : 0);
  holdOpinion(state, 'jointCampaign', party, on ? 1 : 0);
}

/** The list closes: unsettled chairs are given as promised, and each party's outcome is written once. */
export function closeCabinetList(state: GameState): void {
  const f = state.flags;
  delete f.cabinet_closing;
  if (f.cabinet_closed || !f.candidate) return;
  f.cabinet_closed = true;
  const claims = cabinetClaims(state);
  const plan = allocate(state, claims);
  for (const chair of MINISTRIES) {
    const holder = plan['cabinet.' + chair];
    if (holder !== undefined) f['cabinet.' + chair] = holder;
    if (holder !== 'independent') delete f['cabinet.' + chair + '.name'];
  }
  for (const key of Object.keys(f)) if (key.startsWith('draft.')) delete f[key];
  if (f['cabinet.education.name'] === 'nara') {
    f.nara_recruited = true;
    // Recognition from the festival clip helps at home. A nomination alone changes no school outcomes.
    tour(state, 'naraTour', 'mognagna', f.nara_meeting === 'duet' ? 5 : 3);
    tour(state, 'naraTour', 'ibicui', 1);
  }
  if (f['cabinet.health.name'] === 'porper') {
    tour(state, 'governorTour', 'mognagna', f.mognagna_route === 'current' ? 4 : 2);
  }
  for (const claim of claims) {
    const deal = outcome(state, claim);
    f['cabinet_deal.' + claim.party] = deal;
    if (f['second_bid.' + claim.party] && claim.wants.every(c => f['cabinet.' + c] === claim.party)) {
      pairCampaign(state, claim.party, true);
    }
    if (deal === 'second') opinion(state, claim.party, OPINION.second);
    if (deal === 'none') { opinion(state, claim.party, OPINION.none); withdraw(state, claim.party); }
  }
}

/**
 * A chair changed after the list was public (`term-final-address`, the late faces): the scene writes
 * `cabinet_switch = <ministry>` and `cabinet_switch.name = <slot>`. Whichever party held that chair is betrayed in
 * public: a harder fall in its opinion and its support withdrawn at once. A chair no party held is free.
 */
export function lateCabinetSwitch(state: GameState): void {
  const f = state.flags;
  const chair = f.cabinet_switch, name = f['cabinet_switch.name'];
  delete f.cabinet_switch;
  delete f['cabinet_switch.name'];
  if (!isChair(chair)) return;
  closeCabinetList(state);
  const holder = f['cabinet.' + chair];
  const previous = f['cabinet.' + chair + '.name'];
  if (previous === name) return;
  if (name === 'late_face_1' || name === 'late_face_2') {
    const legal = name === 'late_face_1';
    const replacedLead = legal ? f.regional_hour === 'vilar' : f.regional_hour === 'rios';
    const backing = legal && f.service_public && !f.service_closed ? -1 : 3;
    applyEffect(state, { type: 'region', regions: [legal ? 'ibira' : 'tekoku'], index: 'approval', delta: backing - (replacedLead ? 4 : 0) });
    if (replacedLead) f.disowned_lead = legal ? 'vilar' : 'rios';
    if (f.amended_list && !f.double_revision) {
      f.double_revision = true;
      applyEffect(state, { type: 'region', regions: domesticRegions(state).map(region => region.id), index: 'approval', delta: -2 });
    }
    f.amended_list = true;
  }
  f['cabinet.' + chair] = 'independent';
  if (typeof name === 'string') f['cabinet.' + chair + '.name'] = name;
  f.cabinet_listed = true;
  const claim = cabinetClaims(state).find(c => c.party === holder);
  if (!claim) return;
  if (f['joint_campaign.' + claim.party]) pairCampaign(state, claim.party, false);
  opinion(state, claim.party, OPINION.betrayed);
  withdraw(state, claim.party);
  f['cabinet_betrayed.' + claim.party] = true;
  f['cabinet_betrayed.' + chair] = true;
  f['cabinet_deal.' + claim.party] = outcome(state, claim) === 'none' ? 'none' : 'second';
}

// Choices within the list remain drafts until the filing is signed. A departure
// ends the tour but does not erase a recruitment the player already earned.
export function cabinetAfterChoice(state: GameState): void {
  const f = state.flags;
  if (f.candidate && !f.cabinet_closed) {
    for (const party of Object.keys(DISTRICTS)) {
      if (isChair(f['ask.' + party]) && isChair(f['ask.' + party + '.fallback']) && wantsPair(state, party)) {
        f['second_bid.' + party] = true;
      } else delete f['second_bid.' + party];
    }
    if (f.review_list) review(state);
    if (f.cabinet_closing === true) closeCabinetList(state);
  }
  if (f.cabinet_switch !== undefined) lateCabinetSwitch(state);
  if (f.nara_exit && f['cabinet.education.name'] === 'nara') {
    tour(state, 'naraTour', 'mognagna', 0);
    tour(state, 'naraTour', 'ibicui', 0);
    delete f['cabinet.education.name'];
    f['cabinet.education'] = 'vacant';
  }
}
