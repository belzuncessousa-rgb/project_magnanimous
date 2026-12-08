// All balancing constants live here. The GDD (docs/gdd/05-mechanics-reference) leaves several of these TBD;
// values below are simplifications chosen so the starting state sits at rest and nothing explodes.

export const AXES = ['ECON', 'WELF', 'IDEN', 'FORCE', 'STRUCT', 'RELIG'] as const;
export type Axis = (typeof AXES)[number];

export const TUNING = {
  compass: { min: -10, max: 10 },

  // Drift rates per turn (docs/gdd/05-mechanics-reference/indices/rest-values.md)
  drift: {
    approval: 1,
    stability: 0.6,
    /** Education has no drift rate of its own: it closes TUNING.education.convergence of the gap to its target. */
    education: 0,
    aggressiveness: 0.6,
    loyalty: 0.6,
    capacity: 1,
    /** Cultural influence (Rest Values page): CI += (own Cultural Power − theirs) / 100 every turn. */
    culturalInfluencePerPower: 0.01,
    /** Output has no drift rate in the GDD: it closes this fraction of the gap to its RV each turn. */
    outputFraction: 0.25,
  },

  region: {
    approvalStabilityWeight: 0.4,
    approvalOutputDeltaWeight: 0.6,
    approvalOutputDeltaClamp: 20,
    stabilityApprovalWeight: 0.5,
    popSensitivityDefault: 0.5,
    popSensitivityRange: [0.2, 1.0] as [number, number],
    welfareSensitivityDefault: 1,
    /** CoL weights: education, infrastructure, output per capita (normalised), stability */
    col: { education: 0.35, infrastructure: 0.3, outputPerCapita: 0.25, stability: 0.1 },
    /** output per capita (bn/month per million people) that maps to 100 on the CoL scale. The scale has no ceiling of
     *  its own (only living conditions themselves stop at 100): output raises living conditions slowly and for as
     *  long as it grows, which is the market line's road to them. Each state's starting value is calibrated away
     *  (calibrateRegion), so the reference only sets the slope: 0.25 x 100 / 7 = 3.6 points per bn a month per million. */
    colOutputPerCapitaRef: 7,
    /** Two more inputs of living conditions, beside the four of the design (author, 2 December 2026: living
     *  conditions follow their formula; nothing adds to them directly). `health`: clinics, clean water and sanitation
     *  within reach. `household`: what a household has to live on beyond the state's output: agreed wages, transfers,
     *  prices and charges. A point of either is worth this many points of living conditions. */
    colExtra: { health: 0.25, household: 0.25 },
    /** where both start in every state. Each state's starting living conditions are calibrated away, so the figure
     *  only leaves room to rise and to fall: the number is what was gained or lost since inauguration day */
    colInputStart: 50,
    /** a healthier workforce produces more: each point of `health` away from the start moves the state's output
     *  potential by this share (10 points of health is 1% of output) */
    outputPerHealth: 0.001,
  },

  /** Figures of the whole country that its neighbours and its economy read (src/core/turn.ts). */
  nationStats: {
    /** each point of technology (universities and laboratories, nation.technology) raises every state's output
     *  potential by this share */
    technologyOutput: 0.01,
    /** Deterrence: a neighbour's readiness to act against Kunasai (its aggressiveness rest value) falls by this much
     *  for each point the armed forces gained since inauguration day, and rises the same for each point they lost.
     *  It counts in full against a neighbour no stronger than Kunasai and less against a stronger one (own strength /
     *  theirs). `cap` is the most strength alone can move a neighbour, either way. Provocations are separate: they
     *  are the tokens that move the same rest value in the scenes. */
    deterrence: { perPoint: 0.3, cap: 4 },
  },

  country: {
    relationMin: -10,
    relationMax: 10,
    relationTradeWeight: 10,
    tradeGrowthBase: 1.001,
    tradeFloor: 0.5,
    /** fraction of the GDD's "−TV * trade_tax * 0.3" applied per turn (GDD value is per phase) */
    tradeTaxSuppressionPerTurn: 0.1,
    tradeTaxRelationThreshold: 0.25,
    tradeTaxRelationFactor: 8,
  },

  taxes: {
    domesticDefault: 0.3,
    tradeDefault: 0.1,
    domesticRange: [0.05, 0.6] as [number, number],
    tradeRange: [0, 0.4] as [number, number],
    highTaxThreshold: 0.45,
    highTaxFactor: 100,
    lowTaxThreshold: 0.15,
    lowTaxFactor: 60,
    reinvestmentBase: 0.08,
    reinvestmentPerEcon: 0.007,
  },

  resources: {
    PT: { min: 2, max: 8, carry: 0 },
    /** FC is money in billions (continuous): no per-turn clamp, only a floor of 0 on the balance */
    FC: { carry: 1 },
    IPI: { min: 1, max: 8, carry: 0.5 },
    EPI: { min: 1, max: 8, carry: 0.5 },
    /** Revenue per turn = Σ regional output (bn/month) × domestic tax + trade × trade tax.
     *  Fixed state costs (salaries, pensions, running costs) = this share of the initial revenue, held per capita.
     *  0.81 leaves ≈ 35 bn/turn of discretionary money after debt interest with the GDD data. */
    baseCostShare: 0.81,
    /** fixed costs scale with output^this (src/game/growth.ts): 1 = growth widens fiscal room only in proportion */
    costElasticity: 1,
    /** the lean-state choice (flag `lean_state`, the gap face of institution-tax-notice): a lasting cut of this share
     *  of the cost of the state (procurement and payroll), for the rest of the term (economy-market T3) */
    leanStateSaving: 0.06,
    /** inherited debt interest as a share of the initial tax revenue (DECISIONS: ≈ 11%) */
    debtInterestShare: 0.11,
    /** treasury cash at inauguration, bn */
    startingFC: 30,
  },

  /** Public debt (DECISIONS / author): a balance in FC; every turn a fixed % of the balance is paid as interest.
   *  Amortising lowers the balance, so next turn's interest is lower. Borrowing raises it. */
  debt: {
    /** interest paid each turn as a fraction of the outstanding balance */
    interestRatePerTurn: 0.04,
    /** the reward for restraint (economy-market S5): once principal has been paid on this many turns with no payment
     *  overdue, the flag `clean_ledger_rate` takes this much off the rate per turn. Any arrears lose it. */
    cleanLedgerTurns: 4,
    cleanLedgerDiscount: 0.004,
    /** the Fund's answer to a refused sale list (`fund_surcharge`, written at 7.1 in `term-treasury-late`): this much
     *  more a turn on the balance for the rest of the term. A tenth of the ordinary rate: on the balance of the
     *  measured government that renewed the Fund's loan (about 1,350) it is about 5.4 a turn. */
    fundSurcharge: 0.004,
    /** default principal per turn (bn) for debt_policy = 1 when the debt screen was not used */
    amortizationPerTurn: 10,
    /** default amount (bn) for debt_policy = 2 when the debt screen was not used (cash and balance) */
    borrowAmount: 30,
    /** debt screen sliders: pay-down max = share of discretionary income per turn, borrow max = share of balance */
    payDownMaxShareOfIncome: 0.25,
    payDownStep: 0.5,
    borrowMaxShareOfBalance: 0.15,
    /** the Fund's eased terms (longer schedule, no new conditions): this share of the ordinary offer */
    easedBorrowShare: 0.5,
    borrowStep: 1,
    /** The debt meter (src/core/fiscal.ts debtBurden): the share of what the Treasury receives each turn that the
     *  interest on everything it owes takes, at the terms its creditors signed. Inherited: 11 of every 100. Every
     *  consequence below is counted per point of that share above the inherited one (`stress`) or below it (`relief`). */
    meter: {
      /** points either side of the inherited share inside which nothing is felt (trade and prices move it a little) */
      tolerance: 0.25,
      /** an overdue bill weighs this many times a bill that is not yet due: lenders read arrears first */
      arrearsWeight: 2,
      /** added to the rate per turn for each point of stress (the risk premium), and the most it can add */
      premiumPerPoint: 0.002,
      premiumCap: 0.008,
      /** approval rest value in every state, per point of stress; per point of relief; the most relief can give; the
       *  most stress can take (`stressCap`) */
      approval: { stress: -1.5, relief: 0.4, reliefCap: 1, stressCap: 12 },
      /** stability rest value in every state (capital leaving, prices, closures), same three figures */
      stability: { stress: -0.8, relief: 0.3, reliefCap: 0.75, stressCap: 7 },
      /** the business sector's opinion rest value (confidence), same three figures; `stressCap` is the most it can lose */
      business: { stress: -0.8, relief: 0.3, reliefCap: 1, stressCap: 6 },
      /** private investment: % of output per turn, per point of stress (capital flight) or relief, each with its cap */
      growth: { stress: -0.12, relief: 0.04, reliefCap: 0.15, stressCap: 0.9 },
      /** points of stress beyond which nobody lends: the debt screen offers only what keeps the meter under it */
      lendLimit: 2.5,
      /** points of stress at which the debt crisis fires (content/crises.json `debt_crisis`) */
      crisisAt: 3.5,
      /** points the meter carries for the rest of the term after a downgrade (the crisis), a repudiation, a suspension */
      downgrade: 1,
      repudiated: 0.75,
      suspended: 2.5,
      /** the turn the crisis fires, once: approval and stability in every state, and the business sector's opinion */
      crisisShock: { approval: -5, stability: -4, business: -2 },
      /** a rescue by the Fund (the crisis scene) lends what is overdue plus this much, in bn */
      rescueCushion: 30,
    },
  },

  /** Unpaid bills (src/core/arrears.ts, src/core/fiscal.ts). The measure is the overdue balance as a share of what the
   *  Treasury receives in one turn (`ratio`: 0.5 means half a turn's receipts are overdue). */
  arrears: {
    /** late fees and penalty interest: the overdue balance grows by this share every turn it is not paid */
    penaltyRate: 0.04,
    /** the ratio beyond which more overdue bills change nothing more in the states, the sectors and output: a whole
     *  turn's receipts overdue is already the worst (the balance itself keeps growing, and so does the debt meter) */
    ratioCap: 1,
    /** approval and stability rest values per unit of ratio, in each state, times the state's welfare sensitivity
     *  (where wages and services go unpaid) */
    approval: -12,
    stability: -10,
    /** a payment missed this turn (a one-off shock, per unit of the unpaid amount over a turn's receipts) */
    missedApproval: -12,
    missedStability: -8,
    /** opinion rest value per unit of ratio: the unions (unpaid wages) and business (unpaid suppliers); and its floor */
    unions: -5,
    business: -2,
    opinionCap: 6,
    /** output lost per turn, % per unit of ratio (suppliers stop delivering, staff walk out), and the most it can take */
    growth: -1.5,
    growthCap: 1.5,
  },

  /** Upkeep (src/game/upkeep.ts): what the country already has wears down where its department's total does not pay
   *  for keeping it. The measure is the unpaid share of the upkeep (0 on the increased total, about a half on the
   *  inherited one, 1 on a total cut to nothing). */
  upkeep: {
    /** the department total that pays the whole upkeep */
    needTier: 'regular',
    /** the wear is the unpaid share of the upkeep to this power: 3 makes the inherited totals (half unpaid) wear an
     *  eighth as fast as a total cut to nothing */
    steepness: 3,
    /** points lost per turn in every state at a fully unpaid upkeep: Planning keeps infrastructure, Education keeps
     *  schooling, Health keeps the clinics (the `health` input of living conditions: 1 point of it is a quarter of a
     *  point of living conditions). Output and living conditions follow by their formulas. */
    stock: {
      planning: { index: 'infrastructure', perTurn: 0.4 },
      education: { index: 'education', perTurn: 0.25 },
      health: { index: 'health', perTurn: 1 },
    } as Record<string, { index: 'infrastructure' | 'education' | 'health'; perTurn: number }>,
    /** What a total above the bare upkeep builds, in points per turn in every state: the increased total and the
     *  expanded one. This is all a department total does for growth: roads and works raise how much of a state's
     *  potential is used, schooling and health raise the potential itself, and output follows its rest value
     *  (core/turn.ts outputMultiplier). There is no growth figure per total any more. Sized so that the same totals
     *  give about the growth they gave before: a point of infrastructure is about 0.75% of national output, a point
     *  of schooling about 0.6%, a point of health about 0.1%. */
    build: {
      planning: { regular: 0.45, high: 0.65 },
      education: { regular: 0.08, high: 0.15 },
      health: { regular: 0.25, high: 0.6 },
    } as Record<string, Record<string, number>>,
    /** the services that keep order: each takes this much off the stability rest value of every state per turn at a
     *  fully unpaid upkeep. A total cut to nothing is left to its own terms in content/ministries.json */
    order: { ministries: ['justice', 'defense', 'intelligence'] as string[], perTurn: 0.1 },
  },

  /** Federalism in the formulas (src/core/fiscal.ts; author, 30 November 2026). The constitution's settings are one
   *  parameter, how much is left to the states: `finance` adds its figure, `authority` adds its own. Positive: the
   *  states keep and decide more; negative: the Union redistributes. */
  federal: {
    finance: { retention: 1, equalization: -1 } as Record<string, number>,
    authority: { state: 0.5, shared: 0.25 } as Record<string, number>,
    /** revenue retention: the share of the domestic tax each state yields that stays with that state */
    retentionShare: 0.005,
    /** protected equalization: the share of the domestic tax take the Union pays to the states below the national
     *  output per person, in proportion to how far below they are and how many people live there */
    equalizationShare: 0.0025,
    /** growth: % of a state's own output per turn, per unit of the parameter, per unit of the state's output per
     *  person relative to the nation's (Tapira about +0.9, Ibira about -0.65). Left alone, rich states grow faster
     *  and poor states slower; equalization does the reverse */
    growth: 0.3,
    /** living conditions: points per bn a turn, per million people, that a state gains or loses in public money */
    colPerBnPerMillion: 200,
  },

  /** A crisis fires (src/game/term-story.ts recordStoryCrises): the day's damage is a shock, and it fades. Its own
   *  scene does the rest through the tokens of the answer chosen. */
  crisisDay: {
    /** output lost that turn in every state, in % (it is not taken from the rest value: production comes back) */
    output: 2,
    /** order lost that turn in every state (it drifts back; while it is low, output and approval rest lower) */
    stability: -2,
    /** what stays, for each crisis the term has met (the count, not which one): every state's order rests this
     *  much lower, up to `orderCap` (people have seen the state fail once more), and the business sector's opinion
     *  rests `confidence` lower (a country that has crises is a riskier place to invest; growth reads it as
     *  confidence, src/game/growth.ts). Output, approval and living conditions follow by their formulas: one crisis
     *  costs a little under 1% of output for the rest of the term (the old flat figure was 3.2%); eight, with what
     *  each of them leaves standing, cost a recession */
    order: -1,
    orderCap: 8,
    confidence: -0.75,
  },

  /** The tax reform (p3-tax-reform, src/game/term.ts): beside the rates themselves, which every formula already
   *  reads, the reform moves where the business sector's opinion rests, by its kind (1 progressive, 2 lower and
   *  simpler, 3 loopholes closed); half when it passed with amendments. Investment answers through confidence. */
  taxReform: { confidence: { 1: -2, 2: 5, 3: -1 } as Record<number, number> },

  /** A strike nobody settled (flag `strike_unresolved`): while it stands, the port's state rests this much lower in
   *  order; its output follows (src/game/growth.ts). */
  strike: { region: 'ibicui', stability: -4 },

  /** The green case (src/game/term.ts allocationRoom) and the debt screen's effect on it. */
  budget: {
    /** The Senate's vote on the spending ceiling (author's direction D4 and its budget follow-up). The amount per turn,
     *  against the inherited totals (23.0), follows the margin of the vote: rows of [yes votes of 100, amount], linear
     *  between rows, flat beyond the ends, rounded to 0.5 (src/game/term.ts ceilingAmount). 47 to 52 is exactly unchanged.
     *  One step of one ministry costs 2.0 to 5.0, so each bench brought over is roughly one more ministry raised.
     *  Measured at 2.2 (tests/routes/budget-rules.test.ts): a hard line 41 to 46 yes, two or three cuts; no deal 47 to 51;
     *  two or three ordinary deals 56 to 65, +6 to +15; nearly every bench 70 and more, +19 to +22. */
    ceilingScale: [[40, -8], [43, -6], [46, -3], [47, 0], [52, 0], [54, 4], [57, 7], [60, 10], [63, 13], [66, 16], [70, 19], [75, 22]] as [number, number][],
    ceilingRounding: 0.5,
    /** the typical amount of each named outcome: used only where the name is known and the vote is not (fixtures, old saves) */
    ceiling: { reduced: -6, flat: 0, growth: 10, large: 20 } as Record<string, number>,
    /** yes votes (of 100) from which each named outcome starts; below `flat` the ceiling is reduced. The names are for
     *  what characters say (reduced = a hard line; flat = no real compromise; growth = ordinary bargaining; large =
     *  nearly every bench bought); the money comes from ceilingScale. */
    ceilingVotes: { flat: 47, growth: 53, large: 69 },
    /** share of the per-turn principal payment taken off the room at the 5.1 and 6.2 windows */
    paydownDebitShare: 0.5,
    /** per turn, what a window (5.1 or 6.2) may sign above the Senate ceiling; the same at both, not cumulative */
    windowHeadroom: 5,
    /** per turn, written to budget_credit when the tax reform is enacted, by `tax_reformed`
     *  (1 progressive, 2 lower and simpler, 3 loopholes); halved when it passed with amendments */
    taxCredit: { 1: 8, 2: -4, 3: 3 } as Record<number, number>,
    /** IPI added at the start of each chapter while the Chief of Staff total is increased */
    chiefOfStaffIPI: 1,
    /** IPI lost at the start of each chapter while the Chief of Staff total is cut (budget rule R7, provisional) */
    chiefOfStaffCutIPI: 1,
    /** one-time cost (bn) of starting a ministry programme, charged when the instruction is given (R4; tune 3.0 to 6.0) */
    programmeStartCost: 5,
  },

  /**
   * Who owns, who operates and who pays (author's direction D4, second budget follow-up; src/core/control.ts).
   * One three-way setting, `state` / `mixed` / `private`, stored as flags `control.<thing>`. Funding a ministry or a
   * programme is not part of it: any government does that.
   * The moral the numbers are tuned to: state control gives the state more money and less output; the gap in output
   * compounds; output feeds living conditions slowly, public services feed them at once.
   */
  control: {
    /** the private share of the economy, in points (never shown): where the country starts, and how far it can move */
    privateBaseline: 50,
    privateRange: [20, 90] as [number, number],
    /** points each choice adds to the private share. Derived from the flags every time it is read (privateShare):
     *  the operating form of each awarded Great Project; the tax reform enacted (1 progressive, 2 lower and simpler,
     *  3 loopholes; halved when it passed with amendments); the lean state; who builds (contractor 1 Kunasaian firms
     *  hired directly, 2 the supervised or mixed form, 3 the open tender or foreign partner); who pays for Health and
     *  for Education; and each inherited asset sold (its own figure, content/assets.json) */
    share: {
      project: { state: -3, mixed: 0, private: 4 } as Record<string, number>,
      taxReform: { 1: -3, 2: 3, 3: -1 } as Record<number, number>,
      leanState: 3,
      contractor: { 1: 1, 2: 0, 3: 1 } as Record<number, number>,
      service: { state: 0, mixed: 1.5, private: 3 } as Record<string, number>,
    },
    /** growth amplifier: every turn's positive growth is multiplied by 1 + (private share - baseline) x this. It
     *  compounds, so a more private economy pulls away over the term and a more public one falls behind. */
    growthPerPoint: 0.012,
    /** what the state collects from the same output, per point of private share above the baseline (it falls; below
     *  the baseline it rises): state control gives the Treasury more every turn. */
    revenuePerPoint: 0.005,
    /** what the state itself costs, per point: a more private economy needs a somewhat smaller state (`above`), and a
     *  more public one a clearly larger one (`below`): a statist state is fatter, and part of what it collects goes
     *  to running itself. What is left over is for services. */
    costPerPoint: { above: 0.005, below: 0.011 },
    /** A big state (author, 2 December 2026): where the state owns and provides, a large part of the country's money
     *  passes through the Treasury, in and out, and what is left over each turn stays what it was. Two amounts are
     *  received and spent again in the same turn (control.ts publicTurnover; core/turn.ts stateIncome, stateCost):
     *  `perPoint`: for each point of the economy in public hands beyond the baseline, this share of the plain
     *  domestic tax take (the takings of the public sector on the way in; its payroll and purchases on the way out);
     *  `project`: what a state company takes in each turn, as a multiple of what it leaves the Treasury
     *  (`project.income`); the rest is its wages, fuel and upkeep. A partnership passes the state's half, a
     *  concession nothing. Measured (tests/routes/economy-shape.test.ts): at 8.1 the state line receives about 755 a
     *  turn where the middle line receives about 650 and the market line about 590, and keeps the same as before. */
    turnover: { perPoint: 0.02, project: 4 },
    /** Great Projects by operating form, chosen at the award (content/scenes/term/term-award-*.md, "who runs it").
     *  Who builds (flag `contractor`, p2-contractor at 3.1) is a separate fact: it sets the pace of the works and its
     *  own small step on the private share; any builder can hand over to any operator. */
    project: {
      /** share of the works' price the Treasury pays at signature */
      priceShare: { state: 1, mixed: 0.6, private: 0 } as Record<string, number>,
      /** share of the operating income the Treasury receives every turn once the project operates */
      incomeShare: { state: 1, mixed: 0.5, private: 0 } as Record<string, number>,
      /** share of the upkeep (term.ts PROJECT_UPKEEP) the Treasury carries */
      upkeepShare: { state: 1, mixed: 0.5, private: 0 } as Record<string, number>,
      /** multiplier on the project's own growth terms (growth.ts GROWTH_TUNING.projects) */
      growth: { state: 0.7, mixed: 1, private: 1.5 } as Record<string, number>,
      /** multiplier on what the project ships once a buyer is signed (exports.ts): a state company sells less of what
       *  it digs or carries than a concession does (author's direction D4: less output and slower growth, but income
       *  and control for the state). Tuned once at the end of the skeleton pass. */
      exportYield: { state: 0.8, mixed: 1, private: 1.15 } as Record<string, number>,
      /** what an extra order of a round (slots 3 and 4, core/control.ts EXTRA_SLOTS) costs, as a multiple of the
       *  works' price. Revision, December 2026: an extra order runs at the full rate once open, as the author asked;
       *  its price is the limit. Measured: the min-max line cannot pay for the early one; a president who leaves four
       *  departments unfunded all term can, and reaches about +156% GDP (tests/routes/economy-shape.test.ts). */
      extraOrderPrice: 2,
      /** multiplier on what a project's opening gives households and their health (term.ts PROJECT_PAYOFFS, the
       *  entries marked `charged`): a concession charges its users. What is built is built either way. */
      payoff: { state: 1, mixed: 1, private: 0.5 } as Record<string, number>,
      /** the works' price by round and project id (the same figures the award scenes print) */
      price: { 1: { 1: 61, 4: 65, 6: 34 }, 2: { 1: 65, 2: 50, 3: 43, 4: 68, 5: 40, 6: 36 } } as Record<number, Record<number, number>>,
      /** operating income per turn of a state company, by project id: extraction and transport earn, services little */
      income: { 1: 8, 2: 3, 3: 2, 4: 6, 5: 4, 6: 2 } as Record<number, number>,
      /** a concession pays once, at signature: this many turns of the state company's income, by round. It is always
       *  clearly less than the income given up over the rest of the term (tests/routes/control-model.test.ts). */
      concessionTurns: { 1: 2.5, 2: 1.5 } as Record<number, number>,
      /** a foreign operator already on the works pays this much more for the concession */
      foreignConcession: 1.3,
    },
    /** Who pays for services: one choice each for Health and Education (flags control.health, control.education),
     *  separate from how much is funded. `state`: free at the point of use, paid by taxes, as inherited. `private`:
     *  users, insurers and private providers pay. `mixed`: a co-payment and contracted providers. */
    service: {
      ministries: ['health', 'education'] as string[],
      /** share of the department total the Treasury pays for the same tier */
      costShare: { state: 1, mixed: 0.8, private: 0.6 } as Record<string, number>,
      /** share of each programme's effect on living conditions and schooling that reaches a state: the richer states
       *  (output per person at or above the national figure) and the poorer ones */
      effect: { state: { rich: 1, poor: 1 }, mixed: { rich: 0.95, poor: 0.8 }, private: { rich: 0.9, poor: 0.6 } } as Record<string, { rich: number; poor: number }>,
      /** what users paying takes from each state while that form stands (returned in full if the form is changed
       *  back): a charge at the clinic takes people out of reach of it (`health`), school fees come out of the
       *  household's money (`household`). In points of that input: 4 points are one point of living conditions.
       *  (Deepened in the poorer states in the simulation pass, from 12 and 20: roads and works now reach living
       *  conditions by the formula on every line, and the charge is what keeps the south of a market government
       *  worse off than it found it, as the housekeeper's cousin says.) */
      access: { state: { rich: 0, poor: 0 }, mixed: { rich: -4, poor: -15 }, private: { rich: -8, poor: -26 } } as Record<string, { rich: number; poor: number }>,
      /** which input each service's charge falls on */
      accessIndex: { health: 'health', education: 'household' } as Record<string, 'health' | 'household'>,
    },
    /** How much the state really provides, in points (src/core/control.ts stateProvision; flag `state_provision`,
     *  written at every turn start from chapter 3). The crises that fall on workers and on ordinary people's lives
     *  read it (content/crises.json: the port strike, the vigil), and so do the household's lines at the residence.
     *  Health and Education each count their funded total (`tier`) times who pays (`form`: free at the door counts
     *  whole, a charge half, users paying nothing); each Great Project the state operates counts `operator`, up to
     *  `operatorMax`; the registered labour compact counts `compact`; each inherited company taken back into public
     *  hands by an emergency order counts `retaken` (only those: a company that was never sold is where the country
     *  started and counts nothing, so no other government's figure moves). While bills are overdue the promise is not being
     *  kept: the sum is multiplied by `inArrears`. A welfare state at full stretch reaches 5; the measured state line
     *  4 from 6.2; the middle line 2.5; the market line and the quiet line 0. */
    provision: {
      tier: { regular: 1, high: 1.5 } as Record<string, number>,
      form: { state: 1, mixed: 0.5, private: 0 } as Record<string, number>,
      operator: { state: 0.5, mixed: 0.25, private: 0 } as Record<string, number>,
      operatorMax: 1,
      compact: 1,
      retaken: 0.5,
      inArrears: 0.5,
    },
    /** ECON compass points for a full step (state company, concession, sale) and for a mixed one; + is the state */
    econ: { full: 2, mixed: 1 },
  },

  /** Alignment (src/core/alignment.ts): penalty = Σ w·|player − entity|^exponent / Σ|w|; each use subtracts
   *  k × (penalty now − penalty at game start) from its rest value. */
  alignment: {
    exponent: 1.4,
    /** region approval RV per point of penalty */
    kRegion: 0.6,
    /** personal loyalty RV per point (× the actor's `sensitivity` if given) */
    kLoyalty: 0.25,
    /** diplomatic relation RV per point (× the country's `diploSensitivity` if given) */
    kDiplo: 0.15,
    /** vote position (−1..1) per point of change */
    kVote: 0.03,
    /** countries without relevance: Identity 3, Force 2, Power(STRUCT) 2, Religion 1, Economic 1, Welfare 0 — normalised */
    interstateRelevance: { ECON: 0.33, WELF: 0, IDEN: 1, FORCE: 0.67, STRUCT: 0.67, RELIG: 0.33 },
  },

  /** FIN-01 area 1: education as a stock with a target (core/effects.ts, core/turn.ts updateRegion). The percentage the
   *  player sees is `region.education`; `region.base.education` is where it is heading. Three kinds of input:
   *    one-off      a scene, a programme's start, a project's opening (`[education +n]`): the value and its target
   *                 move together, at once, and it lasts;
   *    sustained    what runs every turn: the programmes (initiatives' effects_per_turn), what a department total builds
   *                 above its upkeep, the wear of an unpaid upkeep, and a scene's `[education RV +n]`: the target moves,
   *                 by the paid and accessible share (politics.ts delivered, serviceEffects; upkeep.ts), and the value
   *                 follows by `convergence` of the gap each turn;
   *    structural   the rate itself: who pays for schooling (access share), the total signed (build per turn), the
   *                 bills (paid share). No new rate is invented here.
   *  A programme that stops being paid stops building: its past turns stay in the target, minus wear. A programme
   *  funded again resumes from there (its start effects are not repeated: politics.ts applyBudget). The target is
   *  bounded: a sustained gain above `saturationFrom` is scaled by (100 − target) / (100 − saturationFrom), and the
   *  target stays in 0..100. Off: every education effect moves the value and its target together (the c8647aa rule). */
  education: {
    enabled: true,
    /** share of the gap between the value and its target closed at each turn end */
    convergence: 0.25,
    /** a sustained gain starts to saturate above this level of the target */
    saturationFrom: 80,
  },

  /** BAL-03: delivery depends on sustained inputs (src/game/hub.ts; growth.ts) */
  projectInputs: {
    enabled: true,
    /** the technology hub's teaching and research (FIN-01: base + staff × paid share + local education's readiness +
     *  partner, 1 with all of them). `prepared`: points of education in the hub's state above inauguration day, not
     *  counting the hub's own opening payoff, at which the intake is fully prepared (readiness 1, continuous below). */
    hub: { base: 0.25, training: 0.25, education: 0.125, partner: 0.375, prepared: 4 },
  },

  /** BAL-03: staff time to intervene (src/game/staff.ts). Data for the scenes and the player; no outcome of its own. */
  staff: {
    enabled: true,
    /** the coalition office reads votes dated this turn and this many turns ahead */
    coalitionLookahead: 1,
    /** a live meter gives Intelligence a lead at this share of its first public warning level */
    leadShare: 0.5,
  },

  crisis: {
    /** fraction of threshold at which signal pop-ups/news are queued (unless a crisis defines its own) */
    signalFraction: 0.6,
    /** crises that may fire at one turn end; the others wait, unfired, for a later turn */
    maxPerTurn: 1,
    /** quiet turns required after an ordinary (non-terminal) crisis before the next one */
    cooldownTurns: 1,
    /** at most this many ordinary crises across the late chapters (inclusive range). Five is what one a turn, the
     *  quiet turn after each and the quiet 6.1 leave room for: the cap no longer cuts a government that ignored
     *  everything off from the crises it earned (author D6, 1 December), and an attentive one never comes near it */
    lateFromChapter: 5,
    lateToChapter: 7,
    lateMax: 5,
    /** neglect (author D6): while a crisis's `neglect` expression holds (the arc's meetings were never taken, its
     *  letters never answered), its meter gains this fraction of its threshold at every turn end, on top of its terms.
     *  The count starts again from nothing the turn the arc is engaged. */
    neglectPerTurn: 0.1,
    /** from this chapter on, an ordinary crisis with warning notes fires only after one of them was published at an
     *  earlier turn end: a meter that jumps over its threshold in one turn prints its note first and fires the turn after */
    warnedFirstFromChapter: 5,
    /** turn ends ("chapter.turn") at which no ordinary crisis fires: it would land on the final allocation (6.2) or beside the count (8.3) */
    quietTurnEnds: ['6.1', '8.2'] as string[],
    /** from this chapter on no new terminal chain starts; continuations of a chain already under way still fire */
    noNewTerminalFromChapter: 8,
  },

  /** The vote reads the simulation (src/game/election.ts; author, 2 December 2026: a lasting consequence is a rest
   *  value or a rule reading a simulated quantity; flags say what scenes show and remember). Each figure below is
   *  points of a candidate's score in a state, per unit of something the game simulates. */
  vote: {
    /** A rival's standing is his party's own standing. Its capacity to act (the party actor's `capacity`: its
     *  organisation, money and audience) against inauguration day: points per point gained or lost, and the least
     *  and the most it can give him. Scenes move it with `[cp capacity_rv +4]` (a lasting gain: a charge she handed
     *  him, a rally she answered badly) or `[cp capacity +4]` (the day's noise, which fades one point a turn). */
    rivalPerCapacity: 0.375,
    rivalCapacityMin: -3,
    rivalCapacityMax: 4.5,
    /** and how his party regards her: each point its opinion of her fell since inauguration day is points for him
     *  (a party she provoked campaigns harder); each point it rose takes the same from him. Capped either way. */
    rivalPerOpinion: 0.15,
    rivalOpinionCap: 1.5,
    /** The coalition: the parties that field nobody against her bring their voters in proportion to their seats
     *  and to their opinion of her. Points per seat and per point of opinion above zero, and the most it can give.
     *  A promise kept, a pact signed and a post given raise that opinion for good in the scenes; a broken list
     *  lowers it for good (src/game/benches.ts). */
    coalitionPerSeatPoint: 0.045,
    coalitionCap: 3.75,
    /** On a Capital Party run the Movement's candidate gains by how far the Popular Movement's opinion of her fell
     *  since inauguration day: points per point, and the most. */
    movementPerOpinion: 0.25,
    movementCap: 3,
    /** The Faith and Family Front's pulpits speak for Solano in the two states where its churches are strong, by
     *  how far its opinion of her is below zero: points per point, and the most. Nothing when it thinks well of her. */
    faithPerOpinion: 0.25,
    faithCap: 1,
    faithStates: ['tapira', 'mognagna'] as string[],
    /** Solano's charge of submission. How much closer Kunasai stands to each great power than on inauguration day
     *  (its diplomatic relation, beyond `foreignTolerance` points): points per point, up to `foreignCap`. A relation
     *  that fell takes the charge from him, up to `foreignDefianceCap` points. And the sovereignty axis: each point
     *  of her identity axis below zero is `foreignPerIden` for him, each point above it the same against him. */
    foreignPowers: ['federation', 'zharan'] as string[],
    foreignPerRelation: 1.2,
    foreignTolerance: 1,
    foreignCap: 5,
    foreignDefianceCap: 1.5,
    foreignPerIden: 0.25,
    foreignIdenCap: 1.5,
    /** Where the cartels rule they deliver votes to a government they are content with: in the two river states,
     *  points per point of the cartels' opinion above zero, times their capacity (as a share of 100). Capped. */
    machinePerOpinion: 1.2,
    machineCap: 3,
    machineStates: ['ibira', 'ibicui'] as string[],
  },

  /** The campaign is approval, and it fades (author, 2 December 2026): a stop, a forum answer, a statement between
   *  the rounds are shocks to approval in a state. Approval drifts back one point a turn, so a late stop counts
   *  for more than an early one. The stops' own figures are tokens in their scenes; these are the engine's. */
  campaign: {
    /** between the rounds, "stand on the programme": approval in each of the two closest states */
    statement: 1.5,
    /** the forum answer (8.2), in the closest state where the rival addressed is the one to beat: correcting a
     *  charge the record contradicts, standing on the programme, conceding the point */
    forum: { correct: 3, programme: 1.5, concede: -1.5 },
    /** the other lectern: a correction, in the closest state */
    lectern: 1.5,
    /** a charge left unanswered at the other lectern: the rival's party gains this much capacity for the day */
    lecternUnanswered: 2,
    /** the final address that asks for the vote: approval in every state */
    address: 1.5,
  },

  /** Graft and scandal (src/game/integrity.ts; author, 2 December 2026: corruption needs a simulated home). */
  integrity: {
    /** graft moves toward its rest value by this much a turn (a deed done counts at once) */
    drift: 0.25,
    /** what the Justice total adds to where graft rests: cut to nothing, nobody prosecutes; inherited, cases wait;
     *  increased, the courts keep up; expanded, they catch up */
    justice: { cut: 3, low: 0.5, regular: 0, high: -1 } as Record<string, number>,
    /** the cartels buy officials: per point of their capacity above inauguration day, and the most; and per point
     *  of their opinion of the government above zero (an understanding is paid for somewhere) */
    cartelPerCapacity: 0.1,
    cartelCapacityCap: 2,
    cartelPerOpinion: 0.4,
    /** Lara's own gain (`lara_benefit`, a fact the scenes keep) counts as this many points of graft once seen */
    benefit: 2,
    /** a government that runs on favours is seen to: from this much graft, this much of it is in plain sight even
     *  when no story was printed and no case opened */
    talkFrom: 4,
    talk: 0.25,
    /** what can be seen is multiplied by this when the anti-corruption department exists (it publishes what it
     *  finds); a public hearing is already all of it */
    exposureDepartment: 1.5,
    /** scandal rests at graft x this x how much of it the public can see (0 to 1, src/game/election.ts exposure) */
    scandalPerGraft: 1.5,
    /** the day a case that implicates her reaches a public hearing: added to the scandal at once; it fades */
    hearingShock: 8,
    /** scandal moves toward its rest value by this much a turn: what was seen is remembered for a long time */
    scandalDrift: 0.5,
    /** an exposure (a story printed, a notice made public, an ally charged, a hearing) is a shock to approval in
     *  every state: points per point of graft seen for the first time that day, and the most one day can take */
    approvalPerGraft: 1,
    approvalCap: 8,
  },

  /** A government that does not operate (author: "not a quiet government, a non-operating government ... lots of
   *  crises and a recession"). Two rules, both read by order (stability), by the business sector's confidence and,
   *  through them, by output and approval. */
  absent: {
    /** Services not delivered. For each of the three service departments (roads and works, schools, clinics) whose
     *  total is below the inherited one, the share of its upkeep left unpaid beyond what the inherited total left
     *  (src/game/upkeep.ts: 0 on the inherited total and above, 1 on a total cut to nothing) holds every state's
     *  order this much lower, and the business sector's opinion this much lower. */
    serviceOrder: -2.5,
    serviceConfidence: -1,
    /** Files nobody opens. Each arc of the country that the government is neglecting (a crisis meter whose
     *  `neglect` expression holds: meetings never taken, letters never answered) holds every state's order and the
     *  business sector's opinion this much lower while it lasts, up to `neglectMax` arcs. Taking the meeting gives
     *  it back. */
    neglectOrder: -0.8,
    neglectConfidence: -0.6,
    neglectMax: 8,
  },

  /** An organisation dismantled at the case lists (src/game/record.ts): in the state where it was based, order and
   *  approval rest this much higher from then on, and approval takes the same again that day. */
  cartelsFall: { home: { tree: 'ibira', piranhas: 'ibicui' } as Record<string, string>, stability: 4, approval: 3 },

  /** The Capital Party's rural wing leaves it (src/game/term-story.ts): the party's capacity rests this much lower. */
  wingLeft: -8,

  /** scene kinds that must be completed before "End turn" unlocks */
  requiredKinds: ['fixed', 'crisis', 'personal'] as string[],
} as const;

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Move `current` toward `target` by at most `rate`. */
export function driftToward(current: number, target: number, rate: number): number {
  if (current < target) return Math.min(target, current + rate);
  if (current > target) return Math.max(target, current - rate);
  return current;
}
