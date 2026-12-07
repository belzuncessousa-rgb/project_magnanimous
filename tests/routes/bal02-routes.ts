// BAL-02 (docs/collab/BAL-02.md): matched investigations across government. Builders only; the gated runner is
// tests/routes/bal02.test.ts. Every arm is a playable route through the real calendar (no forced states): an arm the
// game refuses is reported with the refusal, not replaced. The base lines come from tests/routes/economy-shape.test.ts
// (the middle line: partnerships, the loopholes reform, services with a charge) and the 25 governments.
import type { BudgetPlan, Route } from './harness';
import type { GameState } from '../../src/core/types';
import { governments } from './election-governments';
import { submissionParts } from '../../src/game/election';
import { graft, scandal } from '../../src/game/integrity';
import { projectForm } from '../../src/core/control';
import { families, stressCases, type ShapeRoutes } from './bal01-routes';

const gov = (name: string) => governments().find(g => g.name.startsWith(name + ' '))!.route;
/** the listed scenes take these preferences instead of the base's; budgets and deals merge one level down */
export function vary(route: Route, picks: Record<string, RegExp[]>, more: Partial<Route> = {}): Route {
  return {
    ...route, ...more,
    picks: { ...route.picks, ...picks },
    budget: more.budget ? { first: merge(route.budget?.first, more.budget.first), mid: merge(route.budget?.mid, more.budget.mid), final: merge(route.budget?.final, more.budget.final) } : route.budget,
    deals: more.deals ? { ...route.deals, ...more.deals } : route.deals,
    first: [...new Set([...(route.first ?? []), ...(more.first ?? [])])],
  };
}

/** a window's plan with more tiers set: an explicit list of preferences replaces the base; tiers are added to each of
 *  the base's preferences */
function merge(base: BudgetPlan | undefined, more: BudgetPlan | undefined): BudgetPlan | undefined {
  if (!more) return base;
  if (Array.isArray(more)) return more;
  if (Array.isArray(base)) return base.map(p => ({ ...p, ...more }));
  return { ...base, ...more };
}

/** The middle line with the preferences a player falls back on when the desk refuses the expansion at a window:
 *  the same plan without Education's increase, then without Health's, then the totals already signed. Used as the
 *  base of every matched comparison on the middle line, so that a small difference in cash changes what is signed,
 *  in the open, rather than throwing the whole plan away. */
export function middleAdaptive(shape: ShapeRoutes): Route {
  const m = shape.middle!();
  return { ...m, budget: {
    first: m.budget?.first,
    mid: [{ health: 'high', education: 'high', planning: 'regular' }, { health: 'high', education: 'regular', planning: 'regular' }, { health: 'regular', education: 'high', planning: 'regular' }, {}],
    final: [{ health: 'high', education: 'high', planning: 'high', defense: 'regular', justice: 'regular' }, { health: 'high', education: 'high', planning: 'high' }, { health: 'high', education: 'high' }, {}],
  } };
}

/** the port table with the compact talks open (region-ibicui-port-gate, face `compact`): the delegates sit beside the
 *  Confederation, no exemption, and the compact is registered with the port in its text (port_settlement = compact) */
const COMPACT_TABLE = [/seat the port delegates/i, /no exemption/i, /register it now/i, /put the settlement into the port/i];

const REGIONS = ['ibicui', 'mognagna', 'tekoku', 'tapira', 'ibira'] as const;
const r1 = (x: number) => Math.round(x * 10) / 10;
const r2 = (x: number) => Math.round(x * 100) / 100;

/** What every arm reads from the final state, beside the recorder's own end-of-term figures. Deltas are against
 *  inauguration day. */
export function capture(s: GameState, base: GameState): Record<string, unknown> {
  const f = s.flags;
  const regions = Object.fromEntries(REGIONS.map(id => {
    const r = s.regions[id]!, b = base.regions[id]!;
    return [id, {
      health: r1((r.health ?? 0) - (b.health ?? 0)), household: r1((r.household ?? 0) - (b.household ?? 0)),
      education: r1(r.education - b.education), infrastructure: r1(r.infrastructure - b.infrastructure),
      order: r1(r.stability - b.stability), col: r1(r.col - b.col), approval: r1(r.approval - b.approval), outputPct: r1(100 * (r.output / b.output - 1)),
    }];
  }));
  const relation = Object.fromEntries(['federation', 'zharan', 'arenza'].map(id => [id, r1((s.countries[id]?.relation ?? 0) - (base.countries[id]?.relation ?? 0))]));
  const opinion = Object.fromEntries(['pm', 'opp', 'cp', 'nf', 'ca', 'business', 'unions', 'cartels', 'armed_forces'].map(id => [id, r2((s.actors[id]?.loyalty ?? 0) - (base.actors[id]?.loyalty ?? 0))]));
  const pickFlags = (re: RegExp) => Object.fromEntries(Object.entries(f).filter(([k]) => re.test(k)).map(([k, v]) => [k, typeof v === 'number' ? r2(v) : v]));
  const projects = [1, 2, 3, 4].map(slot => f['project' + slot + '_awarded'] ? `${slot}:${f['project' + slot + '_awarded']}/${projectForm(s, slot) ?? '?'}${f['project' + slot + '_operating'] ? ' operating' : ' not open'}` : '').filter(Boolean);
  return {
    regions, relation, opinion, projects,
    technology: r2(s.nation.technology ?? 0), graft: r2(graft(s)), scandal: r2(scandal(s)), submission: submissionParts(s),
    cartels: r1(s.actors.cartels?.capacity ?? 0), ipi: r1(Number(s.resources.IPI ?? 0)),
    flags: pickFlags(/^(vote\.|tax_reformed$|initiative\.[a-z_]+$|control\.(health|education)$|export_(agreement|order|operating|turns|terms|concession_turns)$|rail_export_|ore_|zharan_trade$|arenza_terms$|projects\.upkeep_total$|project_paused$|project\d_(accelerated|inspection)$|labor_compact$|anticorruption_formed$|judicial_target$|crisis_avros$|hearing_|term_case|avros_|pec_|federal|strike_unresolved$|opp_ballot_result$|veldra_council_result$|debt_(crisis_response|default|rescue|borrowed_amount)$|arrears_(settlement|repaid_total|penalty_total|incurred_total)$|lean_state$|fund_conditions$|fund_deferr|fiscal_bank_instruction$|fiscal_payment_instruction$|ibira_landing$)/),
  };
}

export interface Experiment {
  id: string;
  /** the row of the brief's table */
  goal: string;
  question: string;
  /** X and Y of the 2x2 (when it is one), in words */
  x?: string; y?: string;
  /** arm name -> route; a 2x2 uses the names neither / X / Y / both */
  arms: Record<string, Route>;
  /** seeds to play every arm with (the first is the reference) */
  seeds: number[];
  note?: string;
}

/** The matched investigations (see BAL-02-RESULTS.md for what each answers). */
export function experiments(shape: ShapeRoutes): Experiment[] {
  const middle = middleAdaptive(shape);
  const out: Experiment[] = [];
  const two = (id: string, goal: string, question: string, x: string, y: string, arms: [Route, Route, Route, Route], seeds = [1], note?: string) =>
    out.push({ id, goal, question, x, y, arms: { neither: arms[0], X: arms[1], Y: arms[2], both: arms[3] }, seeds, note });

  // -- Deliver public services: clinics (Health programme) x a charge at the door (who pays) -----------------------
  const health = (who: RegExp, programme: RegExp) => vary(middle, { 'term-mandate-health': [who, programme] });
  two('services', 'Deliver public services', 'Do the clinics programme and a user charge interact in health, access and cost by state?',
    'staff additional clinics (public_health)', 'a charge at the door (control.health = mixed)',
    [health(/keep it free/i, /keep the current instructions/i), health(/keep it free/i, /staff additional clinics/i),
      health(/a charge at the door/i, /keep the current instructions/i), health(/a charge at the door/i, /staff additional clinics/i)], [1, 4]);

  // -- Sustain productive investment: basic education x municipal works (potential x efficiency) --------------------
  const school = (edu: RegExp, plan: RegExp) => vary(middle, { 'term-mandate-education': [/fees for the later years/i, edu], 'term-mandate-planning': [plan] });
  two('school-roads', 'Sustain productive investment', 'Is schooling worth more where roads are built (potential x efficiency), and vice versa?',
    'expand basic education (Mognagna, Ibira)', 'municipal works (Mognagna, Ibira, Ibicui)',
    [school(/keep the current instructions/i, /keep the current instructions/i), school(/expand basic education/i, /keep the current instructions/i),
      school(/keep the current instructions/i, /municipal works/i), school(/expand basic education/i, /municipal works/i)]);

  // -- Sustain productive investment: the second Great Project, each one the middle line can take, same date --------
  const second = (pick: RegExp, award: string, extra: Record<string, RegExp[]> = {}) => vary(middle, { 'term-project-second': [pick, /keep it domestic/i], [award]: [/sign the work order/i, /sign/i], ...extra });
  out.push({ id: 'second-project', goal: 'Sustain productive investment', question: 'What does each second Great Project give where it stands, nationally, to the Treasury and to households, at the same date and form?',
    arms: {
      none: vary(middle, { 'term-project-second': [/leave the capital uncommitted/i] }),
      'rare earths (1)': middle,
      'water (3)': second(/mognagna water/i, 'term-award-2-3'),
      'river network (5), landing revised': second(/ibira river network/i, 'term-award-2-5', { 'region-ibira-landing': [/offer a revised concession/i, /take the afternoon boat back/i] }),
      'river network (5), landing where authorised': second(/ibira river network/i, 'term-award-2-5', { 'region-ibira-landing': [/proceed where the government has authority/i, /take the afternoon boat back/i] }),
      'sanitation (6)': second(/housing and sanitation/i, 'term-award-2-6'),
      'rare earths, state company': { ...middle, control: { project1: 'mixed', project2: 'state' } },
      'rare earths, concession': { ...middle, control: { project1: 'mixed', project2: 'private' } },
    }, seeds: [1] });

  // -- the technology hub: the round-2 gate needs higher education and a lab partner (term-project-second); the extra
  //    cash order of 6.3 (term-project-works-second) needs only the cash. Does preparation change what it delivers?
  const hub = (edu: RegExp, late: RegExp, veldmoor: boolean, extra = false) => vary(middle, {
    'term-mandate-education': [/fees for the later years/i, veldmoor ? /accept\. send the twenty/i : /not this year/i, edu],
    'term-mandate-education-late': [late, /leave it as it is/i],
    'term-project-second': extra ? [/rare earths/i, /keep it domestic/i] : [/technology and university hub/i, /rare earths/i, /keep it domestic/i],
    'term-award-2-2': [/sign/i], 'term-award-2-1': [/sign the work order/i],
    ...(extra ? { 'term-project-works-second': [/order the technology hub as well/i, /a partnership with a private operator/i] } : {}),
  });
  out.push({ id: 'hub-preparation', goal: 'Sustain productive investment', question: 'Which gates lead to the technology hub, and does preparing for it change what it delivers?',
    arms: {
      'round 2, no preparation': hub(/expand basic education/i, /leave it as it is/i, false),
      'round 2, higher education early, no partner': hub(/fund research and higher education/i, /leave it as it is/i, false),
      'round 2, higher education early + Veldmoor': hub(/fund research and higher education/i, /leave it as it is/i, true),
      'round 2, higher education late (5.1) + Veldmoor': hub(/expand basic education/i, /fund research/i, true),
      'extra order 6.3, no preparation': hub(/expand basic education/i, /leave it as it is/i, false, true),
      'extra order 6.3, higher education early + Veldmoor': hub(/fund research and higher education/i, /leave it as it is/i, true, true),
    }, seeds: [1] });

  // -- Pass and sustain a reform: coalition office x the benches' deals on the tax reform ---------------------------
  const reform = (office: boolean, deals: boolean) => vary(middle, { 'term-mandate-chief_of_staff': [office ? /staff the coalition office/i : /keep the current instructions/i] },
    { budget: { first: { chief_of_staff: 'regular' } }, deals: { tax_reform: deals ? { opp: 'small', pm: 'favours' } : {} } });
  two('reform', 'Pass and sustain a reform', 'Does the coalition office stand in for the benches\' price on the tax reform, and what does each leave for the next vote?',
    'coalition office (Chief of Staff regular in both)', 'deals on the tax reform (opp small, pm favours)',
    [reform(false, false), reform(true, false), reform(false, true), reform(true, true)], [1, 4, 5],
    'The coalition office also raises Livia\'s Opposition ballot chance (term-story.ts opp_leadership): seeds 1, 4, 5 cover the draw.');

  // -- Preserve institutions: a corrupt contract x the anti-corruption department (G9 base) ------------------------
  const g9 = gov('G9');
  const inst = (corrupt: boolean, dept: boolean) => vary(g9, {
    'p2-contractor': corrupt ? [/the national consortium/i, /direct contracts with the kunasaian firms/i, /pay their prices/i] : [/hear the options/i, /renegotiate/i, /mixed model/i],
    'term-mandate-justice': [/keep it sealed/i, dept ? /staff the anti-corruption department/i : /keep the current instructions/i],
  }, { budget: { first: { justice: 'regular' } } });
  two('institutions', 'Preserve institutions', 'Does the anti-corruption department find a corrupt contract, and what does exposure cost the government and the record?',
    'corrupt sanitation contract (pay their prices)', 'anti-corruption department (Justice regular in all arms)',
    [inst(false, false), inst(true, false), inst(false, true), inst(true, true)], [1, 4]);
  // Justice pays for one programme at a time (term.ts mandateRoom: regular = 1, there is no higher tier)
  out.push({ id: 'justice-room', goal: 'Preserve institutions', question: 'Which Justice programme, when only one fits?',
    arms: {
      none: inst(false, false),
      'judicial: cartels': vary(inst(false, false), { 'term-mandate-justice': [/keep it sealed/i, /strengthen judicial capacity/i, /the cartels/i, /leave the other instructions/i] }),
      'judicial: estates': vary(inst(false, false), { 'term-mandate-justice': [/keep it sealed/i, /strengthen judicial capacity/i, /the estates/i, /leave the other instructions/i] }),
      'labour compact, port table by default': vary(inst(false, false), { 'term-mandate-justice': [/keep it sealed/i, /open compact negotiations/i, /leave the other instructions/i] }),
      'labour compact, port delegates seated and registered': vary(inst(false, false), { 'term-mandate-justice': [/keep it sealed/i, /open compact negotiations/i, /leave the other instructions/i], 'region-ibicui-port-gate': COMPACT_TABLE }),
      'anti-corruption': inst(false, true),
    }, seeds: [1] });

  // -- Retain diplomatic autonomy: Arenza's customs article x the Zharani equipment loan (G12 base) ----------------
  const g12 = gov('G12');
  const abroad = (arenza: boolean, loan: boolean, order: RegExp[]) => vary(g12, {
    'term-arenza': arenza ? [/sign the shared operating/i, /sign the customs article/i] : [/leave the draft unsigned/i, /leave it\./i],
    'term-award-1-4': loan ? [/existing yard with the zharani/i] : [/sign the work order for the existing yard\.?"?$/i, /existing yard/i],
    'term-export-order': order, 'term-export-dispatch': [/keep the reserved export schedule/i, /send the shared timetable/i, /accept one shared/i],
  });
  const prefer = [/sign the arenzan order/i, /sign the zharani order/i, /keep the yard/i];
  two('abroad', 'Retain diplomatic autonomy', 'Does a second buyer keep the railway\'s export without the reserved slots, and what does each partner then hold?',
    'Arenza customs article signed', 'Zharani equipment loan with the yard',
    [abroad(false, false, prefer), abroad(true, false, prefer), abroad(false, true, prefer), abroad(true, true, prefer)], [1]);
  out.push({ id: 'abroad-both-zharani', goal: 'Retain diplomatic autonomy', question: 'With both partners on the table, the Zharani order instead of the Arenzan one',
    arms: { 'both, Zharani order': abroad(true, true, [/sign the zharani order/i]), 'both, Arenzan order': abroad(true, true, prefer) }, seeds: [1] });

  // -- Govern the regions: services administered by the states x the labour compact (middle base) -----------------
  const regions = (states: boolean, compact: boolean) => vary(middle, {
    'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, states ? /let states administer/i : /keep the current rule/i, /file this draft/i],
    'term-mandate-justice': [/keep it sealed/i, compact ? /open compact negotiations/i : /keep the current instructions/i, /leave the other instructions/i],
    ...(compact ? { 'region-ibicui-port-gate': COMPACT_TABLE } : {}),
  }, { budget: { first: [{ health: 'regular', education: 'regular', planning: 'regular', justice: 'regular' }, { health: 'regular', education: 'regular', planning: 'low', justice: 'regular' }] } });
  two('regions', 'Govern the regions', 'Do the states administering services and the labour compact move the same states, and do they add up?',
    'constitutional package: states administer eligible services', 'labour compact (Justice regular in all arms)',
    [regions(false, false), regions(true, false), regions(false, true), regions(true, true)], [1]);

  // -- Protect livelihoods and land: household transfers x the Mognagna water works -------------------------------
  const land = (transfers: boolean, water: boolean) => vary(middle, {
    'term-mandate-health': [/a charge at the door/i, transfers ? /expand household transfers/i : /staff additional clinics/i],
    ...(water ? { 'term-project-second': [/mognagna water/i, /keep it domestic/i], 'term-award-2-3': [/sign the work order/i, /sign/i] } : {}),
    'p2-sadrah': [/hear the conditions/i, /here is our answer/i, /study it/i],
  });
  two('land', 'Protect livelihoods and land', 'Who in Mognagna gains from cash transfers, from water, and from both; does the water open a harvest sale?',
    'household transfers (instead of clinics)', 'Mognagna water as the second project (instead of the mine)',
    [land(false, false), land(true, false), land(false, true), land(true, true)], [1]);

  // -- Build a functioning administration: the Chief of Staff's office x Intelligence ---------------------------------
  const admin = (cos: 'cut' | 'regular', intel: 'cut' | 'regular') => vary(middle, {
    'term-mandate-intelligence': [/staff the domestic monitoring unit/i, /keep the current instructions/i],
    'term-mandate-chief_of_staff': [/staff the coalition office/i, /keep the current instructions/i],
  }, { budget: { first: [{ health: 'regular', education: 'regular', planning: 'regular', chief_of_staff: cos, intelligence: intel }, { health: 'regular', education: 'regular', planning: 'low', chief_of_staff: cos, intelligence: intel }] } });
  two('administration', 'Build a functioning administration', 'Do a staffed Chief of Staff\'s office and Intelligence bring earlier warning or more usable options?',
    'Chief of Staff regular with the coalition office (cut otherwise)', 'Intelligence regular with domestic monitoring (cut otherwise)',
    [admin('cut', 'cut'), admin('regular', 'cut'), admin('cut', 'regular'), admin('regular', 'regular')], [1]);

  // -- Keep financing viable: the G17 spiral, early fix x late fix ------------------------------------------------
  const g17 = gov('G17');
  const fin = (early: boolean, late: boolean) => vary(g17, {
    ...(early ? { 'institution-tax-notice': [/district offices/i, /cut procurement and payroll/i, /sell the katana. port authority/i] } : {}),
    ...(late ? { 'term-crisis-debt': [/we cannot pay/i] } : {}),
  });
  two('financing', 'Keep financing viable', 'An early fix (4.3 smaller state and port sale) and a late fix (5.3 suspension): what each buys, alone and together',
    'early: 4.3 smaller state and the port sold', 'late: 5.3 "We cannot pay"', [fin(false, false), fin(true, false), fin(false, true), fin(true, true)], [1]);
  out.push({ id: 'financing-prevention', goal: 'Keep financing viable', question: 'Prevention against remedy: G17 without the tax cut, without the Fund draw, and both',
    arms: {
      G17: g17,
      'no tax cut': vary(g17, { 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i] }),
      'no Fund draw': { ...vary(g17, { 'term-debt': [/keep the existing schedule/i] }), debt: undefined },
      'neither': { ...vary(g17, { 'p3-tax-reform': [/here's what we'll propose/i, /no reform this year/i], 'term-debt': [/keep the existing schedule/i] }), debt: undefined },
    }, seeds: [1] });
  // -- the cases the brief names, with what each gives and takes by state (no 2x2: the distribution behind the labels)
  const fam = families(shape), stress = stressCases(shape);
  const g12r = gov('G12');
  out.push({ id: 'named', goal: 'Cases named in the brief', question: 'Who gains and who pays in A-L1, its neighbours, G7b, G12/T2, S0 and G14?',
    arms: {
      'A-L1 (market, pays down at 7.1)': fam.A!.levels.L1!,
      'A-L1, services kept free': vary(fam.A!.levels.L1!, { 'term-mandate-health': [/keep it free/i, /staff additional clinics/i], 'term-mandate-education': [/keep it free/i, /expand basic education/i] }),
      'A-L1, middle taxes (loopholes, not lower and simpler)': vary(fam.A!.levels.L1!, { 'p3-tax-reform': [/here's what we'll propose/i, /close the loopholes/i] }),
      'middle line': middle,
      G7b: gov('G7b'), G12: g12r, T2: vary(g12r, { 'term-export-dispatch': [/accept one shared departure/i] }),
      S0: Object.values(stress)[0]!, G14: gov('G14'),
    }, seeds: [1] });

  // the Fund's one-instalment deferral (fiscal-payment-date 6.1, fiscal-bank-reply 6.2): does the promised move happen?
  out.push({ id: 'deferral', goal: 'Keep financing viable', question: 'Is the signed one-instalment deferral carried out, and what does it change?',
    arms: {
      'G17 as calibrated': g17,
      'G17, revised dates asked and the deferral signed': vary(g17, { 'fiscal-payment-date': [/ask the fund which revised dates/i], 'fiscal-bank-reply': [/sign the one-instalment deferral/i] }),
      'G15, revised dates asked and the deferral signed': vary(gov('G15'), { 'fiscal-payment-date': [/ask the fund which revised dates/i], 'fiscal-bank-reply': [/sign the one-instalment deferral/i] }),
      'G15 as calibrated': gov('G15'),
    }, seeds: [1] });
  return out;
}
