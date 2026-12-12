import type { Axis } from './tuning';

export type Compass = Record<Axis, number>;
export type FlagValue = boolean | number | string;

export const REGION_INDICES = ['approval', 'stability', 'col', 'education', 'infrastructure', 'output', 'population', 'health', 'household'] as const;
export type RegionIndex = (typeof REGION_INDICES)[number];

export interface Region {
  id: string;
  name: string;
  approval: number;
  stability: number;
  output: number;
  education: number;
  infrastructure: number;
  population: number;
  col: number;
  /** health services within reach (clinics, clean water, sanitation): 0 to 100; every state starts at
   *  TUNING.region.colInputStart, so the figure is what was gained or lost since inauguration day */
  health: number;
  /** what a household has to live on beyond what the state's output gives: wages agreed, transfers, prices and
   *  charges, and what people can earn undisturbed. Same scale and start as `health` */
  household: number;
  popSensitivity: number;
  welfareSensitivity: number;
  /** calibration constants so the starting state is at rest + accumulated "Events" modifiers */
  base: { approval: number; stability: number; output: number; education: number; col: number };
  /** what the region's people believe and care about (alignment with the president moves approval) */
  compass?: Compass;
  relevance?: Compass;
  /** per-capita output last turn (for Δ(Output/Population)%) */
  prevOutputPerCapita: number;
}

export interface Country {
  id: string;
  name: string;
  relation: number;
  trade: number;
  aggressiveness: number;
  /** economic weight 0..100 (GDD: "Economic Weight" / GDP proxy) */
  weight: number;
  military: number;
  embargo: boolean;
  /** context neighbours: newspaper/map only, excluded from EPI */
  context: boolean;
  base: { relation: number; aggressiveness: number };
  /** the relation on inauguration day: the vote and the Front's meter read how far Kunasai has moved toward or away
   *  from a power since then (absent in older saves: the relation as loaded) */
  relationStart?: number;
  /** its readiness to act against Kunasai on inauguration day (crisis meters read the change) */
  aggressivenessStart?: number;
  compass?: Compass;
  relevance?: Compass;
  diploSensitivity?: number;
}

export type ActorKind = 'character' | 'party' | 'faction';

export interface Actor {
  id: string;
  name: string;
  kind: ActorKind;
  role?: string;
  party?: string;
  portrait?: string;
  loyalty: number;
  suspicion: number;
  capacity: number;
  seats?: number;
  compass?: Compass;
  relevance?: Compass;
  /** counts towards IPI */
  ipi: boolean;
  /** multiplies TUNING.alignment.kLoyalty */
  sensitivity?: number;
  /** alignment penalty at game start (votes compare against it) */
  alignStart?: number;
  base: { loyalty: number; capacity: number };
  /** opinion of the President and capacity to act on inauguration day: the vote reads how far a party's standing
   *  has moved since (absent in older saves: the values as loaded) */
  opinionStart?: number;
  capacityStart?: number;
  aliases: string[];
}

export type ResourceId = 'PT' | 'FC' | 'IPI' | 'EPI';
export type Resources = Record<ResourceId, number>;

export interface QueuedNews {
  paper?: string;
  id: string;
}

/**
 * A move of the president's compass that the states have not finished answering (author direction D5, point 4).
 * Recorded when a choice moves her on an axis; over the next turns each affected state compares its own result since
 * the decision and moves on the same axis, toward her direction or away from it (src/game/election.ts compassResponse).
 */
export interface CompassImpulse {
  axis: Axis;
  /** how far she moved, signed */
  delta: number;
  /** the turn of the decision */
  turn: number;
  /** the states the decision affects: all of them unless the choice carried regional effects (or an explicit list) */
  regions: string[];
  /** each affected state's living conditions and output at the decision */
  start: Record<string, { col: number; output: number }>;
}

export interface GameState {
  version: number;
  chapter: number;
  /** turn inside the chapter (1-based) */
  turn: number;
  /** global turn counter (1-based) */
  turnIndex: number;
  dateLabel: string;
  regions: Record<string, Region>;
  countries: Record<string, Country>;
  actors: Record<string, Actor>;
  compass: Compass;
  /** moves of her compass the states are still answering (absent in older saves) */
  compassImpulses?: CompassImpulse[];
  flags: Record<string, FlagValue>;
  resources: Resources;
  taxes: { domestic: number; trade: number };
  nation: {
    debtInterest: number;
    /** the armed forces' strength (content/world.json `military`); `baseProwess` is where it stood on inauguration day */
    militaryProwess?: number;
    baseProwess?: number;
    /** what the universities and laboratories have added to what the country knows how to make, in points: each
     *  point raises every state's output potential by 1% (TUNING.nationStats.technologyOutput) */
    technology?: number;
    /** graft: how much of the government's business is done by favour (src/game/integrity.ts). 0 on inauguration
     *  day; it drifts toward a rest value (deeds tolerated, the Justice total, the cartels' strength) */
    graft?: number;
    /** scandal: what the public currently holds against the government over it. It rests at what can be seen of
     *  the graft; a hearing that implicates the President is a shock on top, which fades */
    scandal?: number;
    /** bookkeeping of src/game/integrity.ts: the deeds already counted in `graft`, the most exposure the public has
     *  seen so far, and whether the shock of a public hearing was taken */
    graftDeeds?: number;
    exposureSeen?: number;
    hearingSeen?: boolean;
    costPerCapita: number;
    /** legacy (pre-billions saves) */
    fcBracket?: number;
    /** principal paid every turn (bn), set on the debt screen */
    amortization?: number;
    /** outstanding public debt, in FC */
    debt?: number;
    /** FC paid last turn: interest and principal (for UI) */
    debtPaid?: { interest: number; principal: number };
    baseRevenue?: number;
    /** the debt meter on inauguration day (core/fiscal.ts): the share of receipts the interest took; absent = meter at rest */
    baseBurden?: number;
    /** each region's output at inauguration: fixed state costs are indexed to output growth */
    baseOutputs?: Record<string, number>;
  };
  completedScenes: string[];
  /** Registered speakers encountered in dialogue, absent in saves created before Codex tracking. */
  codexSpeakers?: string[];
  newsQueue: QueuedNews[];
  printedNews: string[];
  readTabletItems?: string[];
  /** Last published issue, separate from the cumulative list used to prevent reprints. */
  socialIssues?: { slot: string; dateLabel: string; ids: string[]; recruited: boolean; ticketPost?: string;
    developing?: boolean; updates?: { posts: string[]; articles: string[] }[] }[];
  lastIssue?: { slot: string; dateLabel: string; ids: string[] };
  popupQueue: string[];
  shownPopups: string[];
  /** pop-ups on the map this turn */
  activePopups: string[];
  /** `neglect`: turn ends in a row at which the crisis's `neglect` expression held; `warnedTurn`: turn index at which its first warning note was published */
  crisis: Record<string, { meter: number; fired: boolean; signalled: boolean; steps?: number[]; neglect?: number; warnedTurn?: number }>;
  cooldowns: Record<string, number>;
  freeActionsUsed: Record<string, number>;
  ended: boolean;
  /** per-game seed for named story outcomes (see core/rng.ts) */
  seed: number;
}
