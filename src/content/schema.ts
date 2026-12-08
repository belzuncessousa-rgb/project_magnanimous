// Content normalisation: turns the (lenient) JSON/markdown written by content authors into engine types.
// Pure functions — the Vite-specific file discovery lives in loader.ts.
import type { CondEffect, ResourceAmounts } from '../core/effects';
import type { CrisisDef } from '../core/crisis';
import { normId } from '../core/ids';
import { AXES } from '../core/tuning';
import type { ActorKind, Compass } from '../core/types';
import type { ActorInput, CountryInput, RegionInput, WorldInput } from '../core/world';
import { splitFrontMatter } from '../scene/frontmatter';
import { normalizeMarkup, parseScene } from '../scene/parser';
import { parseAmounts, parseTokenSpan } from '../scene/tokens';
import type { Scene } from '../scene/types';

// ------------------------------------------------------------------------------------------------
// Types

export interface Paper {
  id: string;
  name: string;
  slant: string;
  tagline: string;
}

export interface NewsItem {
  id: string;
  paper: string;
  headline: string;
  post?: string;
  text: string;
  when?: string;
  chapter?: number;
  turn?: number;
  priority: number;
  /** printed only when explicitly queued with [news: ...] */
  queuedOnly: boolean;
  repeat: boolean;
  /** news from abroad (front matter `foreign: true`): the ambient layer prints exactly one per turn (tests/routes/ambient.test.ts) */
  foreign?: boolean;
}

/** Readables (content/readables.json) and ambient pop-ups (content/popups.json) share this shape. */
export interface Popup {
  id: string;
  kind: 'reaction' | 'note' | 'report' | 'incident' | 'popup';
  from?: string;
  afterScene?: string;
  /** flags set when the player opens it */
  flags?: Record<string, boolean | number | string>;
  title?: string;
  text: string;
  location?: string;
  when?: string;
  chapter?: number;
  turn?: number;
  repeat: boolean;
}

export type TargetKind = 'regions' | 'countries' | 'any';

export interface FreeAction {
  id: string;
  label: string;
  description?: string;
  cost: ResourceAmounts;
  targeted: boolean;
  targets: TargetKind | string[];
  effects: CondEffect[];
  when?: string;
  cooldown: number;
  scene?: string;
  result?: string;
}

export interface TurnDef {
  turn: number;
  date: string;
  scenes: string[];
  popups: string[];
  news: { paper?: string; id: string }[];
  /** scene that unlocks after every other scene of the turn and ends the turn */
  closing?: string;
  /** subtitle shown under the date */
  label?: string;
}

export interface ChapterDef {
  id: number;
  title: string;
  turns: TurnDef[];
}

export interface ContentBundle {
  world: WorldInput;
  scenes: Scene[];
  chapters: ChapterDef[];
  news: NewsItem[];
  popups: Popup[];
  freeActions: FreeAction[];
  crises: CrisisDef[];
  ministries: Ministry[];
  bills: Bill[];
  /** Great projects (content/projects.json): desk project folders. */
  projects: Project[];
  papers: Paper[];
  warnings: string[];
  /** which categories fell back to content/_demo */
  demo: string[];
}

export interface RawFile {
  /** path relative to repo root, e.g. /content/scenes/p1.md */
  path: string;
  /** raw text for .md, parsed object for .json */
  data: unknown;
}

// ------------------------------------------------------------------------------------------------
// Defaults (facts from docs/gdd + DECISIONS)

export const DEFAULT_PAPERS: Paper[] = [
  { id: 'ledger', name: 'The St. Veldra Ledger', slant: 'Establishment liberal', tagline: 'Of record since the Republic' },
  { id: 'clarion', name: 'The Kunasai Clarion', slant: 'Nationalist tabloid', tagline: 'The truth they won’t print' },
  { id: 'voice', name: 'The Katanaí Voice', slant: 'Unions & movements', tagline: 'Written from the periphery' },
  { id: 'dispatch', name: 'Arvane Dispatch', slant: 'Geopolitics', tagline: 'The continent, weekly' },
  { id: 'canopy', name: 'The Canopy Review', slant: 'Science, health & environment', tagline: 'Evidence before opinion' },
];

const GDD_REGIONS: Record<string, Partial<RegionInput>> = {
  tekoku: { name: 'Tekoku', population: 50, approval: 15 },
  ibicui: { name: 'Ibicuí', population: 100, approval: 41 },
  mognagna: { name: 'Mognagna', population: 70, approval: 80 },
  tapira: { name: 'Tapira', population: 30, approval: 25 },
  ibira: { name: 'Ibira', population: 30, approval: 70 },
};

const DEFAULT_COUNTRIES: CountryInput[] = [
  { id: 'federation', name: 'Arennian Federation', relation: 4, trade: 30, aggressiveness: -4, weight: 100, military: 95, culturalPower: 85, context: false },
  { id: 'zharan', name: 'Zharan', relation: 5, trade: 20, aggressiveness: -8, weight: 95, military: 90, culturalPower: 60, context: false },
  { id: 'arenza', name: 'Arenza', relation: -1, trade: 8, aggressiveness: 0, weight: 40, military: 45, culturalPower: 45, context: false },
  { id: 'tarev', name: 'Tarev', relation: 0, trade: 3, aggressiveness: 2, weight: 12, military: 20, culturalPower: 15, context: false },
  { id: 'veldmoor', name: 'Veldmoor', relation: 2, trade: 6, aggressiveness: -3, weight: 30, military: 25, culturalPower: 70, context: false },
  { id: 'mondrath', name: 'Mondrath', relation: -3, trade: 4, aggressiveness: 3, weight: 25, military: 40, culturalPower: 35, context: false },
  { id: 'vassel', name: 'Vassel', relation: 1, trade: 2, aggressiveness: 0, weight: 8, military: 10, culturalPower: 15, context: true },
  { id: 'orvane', name: 'Orvane', relation: 1, trade: 1, aggressiveness: 0, weight: 5, military: 8, culturalPower: 10, context: true },
  { id: 'selvara', name: 'Selvara', relation: 1, trade: 2, aggressiveness: 0, weight: 10, military: 12, culturalPower: 20, context: true },
  { id: 'cabral', name: 'Cabral', relation: 0, trade: 2, aggressiveness: 0, weight: 10, military: 15, culturalPower: 15, context: true },
  { id: 'torreval', name: 'Torreval', relation: 0, trade: 2, aggressiveness: 1, weight: 12, military: 18, culturalPower: 18, context: true },
];

// ------------------------------------------------------------------------------------------------
// helpers

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);

function pick(o: Obj, ...keys: string[]): unknown {
  for (const k of keys) if (o[k] !== undefined) return o[k];
  // case/underscore-insensitive
  const norm = (s: string) => s.toLowerCase().replace(/[_\s-]/g, '');
  const want = keys.map(norm);
  for (const [k, v] of Object.entries(o)) if (want.includes(norm(k)) && v !== undefined) return v;
  return undefined;
}
function n(o: Obj, def: number, ...keys: string[]): number {
  const v = pick(o, ...keys);
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
  return def;
}
function s(o: Obj, ...keys: string[]): string | undefined {
  const v = pick(o, ...keys);
  return typeof v === 'string' ? v : typeof v === 'number' ? String(v) : undefined;
}
function strList(v: unknown): string[] {
  if (Array.isArray(v)) return v.map((x) => (isObj(x) ? String(x.id ?? '') : String(x))).filter(Boolean);
  if (typeof v === 'string') return v.split(',').map((x) => x.trim()).filter(Boolean);
  return [];
}

/** Accept `[ {id,...} ]`, `{ id: {...} }` or `{ key: [ ... ] }`. */
export function listOf(v: unknown, key?: string): Obj[] {
  if (Array.isArray(v)) return v.filter(isObj);
  if (isObj(v)) {
    if (key && v[key] !== undefined) return listOf(v[key]);
    const vals = Object.entries(v);
    if (vals.every(([, x]) => isObj(x))) return vals.map(([id, x]) => ({ id, ...(x as Obj) }));
  }
  return [];
}

function compassOf(v: unknown): Compass | undefined {
  if (Array.isArray(v) && v.length >= AXES.length && v.every((x) => typeof x === 'number')) {
    return Object.fromEntries(AXES.map((a, i) => [a, v[i] as number])) as Compass;
  }
  if (isObj(v)) {
    const out = {} as Compass;
    let any = false;
    for (const a of AXES) {
      const x = pick(v, a, a.toLowerCase());
      out[a] = typeof x === 'number' ? x : 0;
      if (typeof x === 'number') any = true;
    }
    return any ? out : undefined;
  }
  return undefined;
}

// ------------------------------------------------------------------------------------------------
// world

export function normalizeRegions(raw: unknown): RegionInput[] {
  const list = listOf(raw, 'regions');
  const out: RegionInput[] = list.map((r) => {
    const id = normId(s(r, 'id') ?? s(r, 'name') ?? 'region');
    const g = GDD_REGIONS[id] ?? {};
    let population = n(r, g.population ?? 30, 'population', 'pop', 'populationM', 'population_m');
    if (population > 5000) population = population / 1e6; // raw head count
    return {
      id,
      name: s(r, 'name') ?? g.name ?? id,
      population,
      approval: n(r, g.approval ?? 50, 'approval', 'popularApproval'),
      stability: n(r, 50, 'stability'),
      output: n(r, population * 0.35, 'output', 'economicOutput'),
      education: n(r, 50, 'education'),
      infrastructure: n(r, 50, 'infrastructure', 'infra'),
      col: pick(r, 'col', 'conditionsOfLiving') !== undefined ? n(r, 50, 'col', 'conditionsOfLiving') : undefined,
      popSensitivity: pick(r, 'popSensitivity') !== undefined ? n(r, 0.5, 'popSensitivity') : undefined,
      welfareSensitivity: pick(r, 'welfareSensitivity') !== undefined ? n(r, 1, 'welfareSensitivity') : undefined,
      compass: compassOf(pick(r, 'compass')),
      relevance: compassOf(pick(r, 'relevance')),
    };
  });
  for (const [id, g] of Object.entries(GDD_REGIONS)) {
    if (!out.some((r) => r.id === id)) {
      out.push({ id, name: g.name!, population: g.population!, approval: g.approval!, stability: 50, output: g.population! * 0.35, education: 50, infrastructure: 50 });
    }
  }
  return out;
}

export function normalizeCountries(raw: unknown): CountryInput[] {
  const list = listOf(raw, 'countries');
  const out: CountryInput[] = list.map((c) => {
    const id = normId(s(c, 'id') ?? s(c, 'name') ?? 'country');
    const d = DEFAULT_COUNTRIES.find((x) => x.id === id);
    return {
      id,
      name: s(c, 'name') ?? d?.name ?? id,
      relation: n(c, d?.relation ?? 0, 'relation', 'diplomaticRelation'),
      trade: n(c, d?.trade ?? 2, 'trade', 'tradeVolume'),
      aggressiveness: n(c, d?.aggressiveness ?? 0, 'aggressiveness'),
      weight: n(c, d?.weight ?? 10, 'weight', 'economicWeight', 'gdp', 'nationalGdp'),
      military: n(c, d?.military ?? 20, 'military', 'militaryProwess'),
      culturalPower: n(c, d?.culturalPower ?? 20, 'culturalPower', 'culture'),
      context: typeof pick(c, 'context') === 'boolean' ? (pick(c, 'context') as boolean) : (d?.context ?? false),
      embargo: pick(c, 'embargo') === true,
      culturalInfluence: pick(c, 'culturalInfluence') !== undefined ? n(c, 0, 'culturalInfluence') : undefined,
      compass: compassOf(pick(c, 'compass')),
      relevance: compassOf(pick(c, 'relevance')),
      diploSensitivity: pick(c, 'diploSensitivity') !== undefined ? n(c, 1, 'diploSensitivity') : undefined,
    };
  });
  // GDP given in absolute units (e.g. 28000): rescale economic weight to 0..100 relative to the largest economy
  const maxW = Math.max(0, ...out.map((c) => c.weight));
  if (maxW > 100) for (const c of out) c.weight = (100 * c.weight) / maxW;
  for (const d of DEFAULT_COUNTRIES) if (!out.some((c) => c.id === d.id)) out.push({ ...d });
  return out;
}

function normalizeActor(a: Obj, kind: ActorKind): ActorInput {
  const id = normId(s(a, 'id') ?? s(a, 'name') ?? 'actor');
  const aliases = strList(pick(a, 'aliases', 'alias'));
  for (const k of ['short', 'abbr', 'acronym']) {
    const v = s(a, k);
    if (v) aliases.push(v);
  }
  const group = s(a, 'group');
  return {
    id,
    name: s(a, 'name', 'displayName') ?? id,
    kind: (s(a, 'kind', 'type') as ActorKind | undefined) && ['character', 'party', 'faction'].includes(s(a, 'kind', 'type')!) ? (s(a, 'kind', 'type') as ActorKind) : kind,
    role: s(a, 'role', 'title'),
    party: s(a, 'party'),
    portrait: s(a, 'portrait'),
    loyalty: n(a, 0, 'loyalty', 'opinion', 'personalLoyalty'),
    suspicion: n(a, 0, 'suspicion'),
    capacity: n(a, 50, 'capacity', 'capacityToAct', 'coa'),
    seats: pick(a, 'seats') !== undefined ? n(a, 0, 'seats') : undefined,
    compass: compassOf(pick(a, 'compass')),
    relevance: compassOf(pick(a, 'relevance')),
    sensitivity: pick(a, 'sensitivity') !== undefined ? n(a, 1, 'sensitivity') : undefined,
    ipi: typeof pick(a, 'ipi') === 'boolean' ? (pick(a, 'ipi') as boolean) : group ? ['government', 'cabinet', 'party'].includes(group) : undefined,
    aliases,
  };
}

/** world.regions[].flags: initial flag ids (set to true). */
function regionFlags(raw: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const r of listOf(raw, 'regions')) for (const f of strList(r.flags)) out[f] = true;
  return out;
}

export function normalizeWorld(worldRaw: unknown, charactersRaw: unknown): WorldInput {
  const w = isObj(worldRaw) ? worldRaw : {};
  const actors: ActorInput[] = [];
  const add = (a: ActorInput) => {
    const i = actors.findIndex((x) => x.id === a.id);
    if (i >= 0) actors[i] = { ...actors[i]!, ...Object.fromEntries(Object.entries(a).filter(([, v]) => v !== undefined)) } as ActorInput;
    else actors.push(a);
  };
  for (const p of listOf(w.parties)) add(normalizeActor(p, 'party'));
  for (const f of listOf(w.factions)) add(normalizeActor(f, 'faction'));
  for (const c of listOf(w.characters)) add(normalizeActor(c, 'character'));
  for (const c of listOf(charactersRaw, 'characters')) add(normalizeActor(c, 'character'));

  const start = isObj(w.start) ? w.start : {};
  const nation = isObj(w.nation) ? w.nation : {};
  const taxes = isObj(w.taxes) ? w.taxes : isObj(nation.taxes) ? nation.taxes : {};
  const resources = isObj(w.resources) ? w.resources : {};
  const player = isObj(w.player) ? w.player : {};
  return {
    regions: normalizeRegions(w.regions),
    countries: normalizeCountries(w.countries),
    actors,
    compass: compassOf(pick(player, 'compass') ?? w.compass),
    taxes: { domestic: typeof taxes.domestic === 'number' ? taxes.domestic : undefined, trade: typeof taxes.trade === 'number' ? taxes.trade : undefined },
    resources: Object.fromEntries(['PT', 'FC', 'IPI', 'EPI'].filter((k) => typeof resources[k] === 'number').map((k) => [k, resources[k] as number])),
    flags: { ...regionFlags(w.regions), ...(isObj(w.flags) ? (w.flags as Record<string, boolean | number | string>) : {}) },
    nation: {
      culturalPower: typeof nation.culturalPower === 'number' ? nation.culturalPower : typeof nation.culture === 'number' ? nation.culture : undefined,
      debtInterest: typeof nation.debtInterest === 'number' ? nation.debtInterest : undefined,
      military: typeof nation.military === 'number' ? nation.military : undefined,
    },
    start: { chapter: typeof start.chapter === 'number' ? start.chapter : undefined, turn: typeof start.turn === 'number' ? start.turn : undefined },
  };
}

// ------------------------------------------------------------------------------------------------
// chapters

function newsRefs(v: unknown): { paper?: string; id: string }[] {
  if (!Array.isArray(v)) return strList(v).map((x) => parseNewsRef(x));
  return v.map((x) => (isObj(x) ? { paper: s(x, 'paper'), id: s(x, 'id', 'headline') ?? '' } : parseNewsRef(String(x)))).filter((x) => x.id);
}
function parseNewsRef(x: string): { paper?: string; id: string } {
  const m = /^([\w-]+)[/: ]+([\w.-]+)$/.exec(x.trim());
  return m ? { paper: m[1], id: m[2]! } : { id: x.trim() };
}

export function normalizeChapters(raw: unknown): ChapterDef[] {
  return listOf(raw, 'chapters')
    .map((c, ci) => {
      const turns = listOf(pick(c, 'turns')).map((t, ti) => ({
        turn: n(t, ti + 1, 'turn', 'id', 'number'),
        date: s(t, 'date', 'dateLabel', 'label') ?? `Turn ${ti + 1}`,
        scenes: strList(pick(t, 'scenes')),
        popups: [...strList(pick(t, 'popups', 'pops')), ...strList(pick(t, 'readables'))],
        news: newsRefs(pick(t, 'news', 'editions')),
        closing: s(t, 'closing'),
        label: s(t, 'label', 'subtitle'),
      }));
      return { id: n(c, ci + 1, 'id', 'chapter', 'number'), title: s(c, 'title', 'name') ?? `Chapter ${ci + 1}`, turns };
    })
    .sort((a, b) => a.id - b.id);
}

/** When no chapters.json exists: chapters/turns derived from scene front-matter. */
export function deriveChapters(scenes: Scene[]): ChapterDef[] {
  const byCh = new Map<number, number>();
  for (const sc of scenes) {
    const ch = sc.meta.chapter ?? 1;
    byCh.set(ch, Math.max(byCh.get(ch) ?? 1, sc.meta.turn ?? 1));
  }
  if (byCh.size === 0) byCh.set(1, 1);
  return [...byCh.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([id, turns]) => ({
      id,
      title: `Chapter ${id}`,
      turns: Array.from({ length: turns }, (_, i) => ({ turn: i + 1, date: `Chapter ${id} · Turn ${i + 1}`, scenes: [], popups: [], news: [] })),
    }));
}

// ------------------------------------------------------------------------------------------------
// news / popups / free actions / crises

export function parseNewsFile(path: string, src: string): NewsItem[] {
  const { meta, body } = splitFrontMatter(src);
  const base = path.replace(/^.*\//, '').replace(/\.md$/i, '');
  const text = normalizeMarkup(body).trim();
  const common = {
    paper: normId(String(meta.paper ?? 'ledger')),
    when: meta.when != null ? String(meta.when) : undefined,
    chapter: typeof meta.chapter === 'number' ? meta.chapter : undefined,
    turn: typeof meta.turn === 'number' ? meta.turn : undefined,
    priority: typeof meta.priority === 'number' ? meta.priority : 0,
    queuedOnly: meta.queued === true || meta.trigger === 'queued',
    repeat: meta.repeat === true,
    ...(meta.foreign === true ? { foreign: true } : {}),
  };
  const id = meta.id != null ? String(meta.id) : base;
  // several "## Headline" sections = several items sharing the front-matter
  const sections = text.split(/^##\s+/m).filter((x) => x.trim());
  if (/^##\s+/m.test(text) && sections.length > 1) {
    const lead = text.startsWith('##') ? [] : [sections.shift()!];
    void lead;
    return sections.map((sec, i) => {
      const [h, ...rest] = sec.split('\n');
      return { ...common, id: `${id}-${i + 1}`, headline: h!.trim(), text: rest.join('\n').trim() };
    });
  }
  const lines = text.split('\n');
  let headline = meta.headline != null ? String(meta.headline) : '';
  let bodyLines = lines;
  if (!headline) {
    const hi = lines.findIndex((l) => l.trim());
    headline = (lines[hi] ?? id).replace(/^#+\s*/, '').replace(/^\*\*|\*\*$/g, '').trim();
    bodyLines = lines.slice(hi + 1);
  }
  return [{ ...common, id, headline, text: bodyLines.join('\n').trim() }];
}

const READABLE_KINDS = ['reaction', 'note', 'report', 'incident'];

export function normalizePopups(raw: unknown, key = 'popups'): Popup[] {
  return listOf(raw, key).map((p) => ({
    id: s(p, 'id') ?? 'popup',
    kind: (READABLE_KINDS.includes(s(p, 'kind') ?? '') ? s(p, 'kind') : 'popup') as Popup['kind'],
    from: s(p, 'from'),
    afterScene: s(p, 'afterScene'),
    flags: isObj(pick(p, 'flags')) ? (pick(p, 'flags') as Record<string, boolean>) : undefined,
    title: s(p, 'title'),
    text: s(p, 'text', 'body') ?? '',
    location: s(p, 'location', 'at', 'region'),
    when: s(p, 'when'),
    chapter: pick(p, 'chapter') !== undefined ? n(p, 1, 'chapter') : undefined,
    turn: pick(p, 'turn') !== undefined ? n(p, 1, 'turn') : undefined,
    repeat: pick(p, 'repeat') === true,
  }));
}

function tokensFrom(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === 'string') return [v];
  return [];
}

export function normalizeFreeActions(raw: unknown, warn: (m: string) => void): FreeAction[] {
  // A plain list, an id-keyed object, or an object with `actions` and/or `freeActions` lists — each read once.
  const items = isObj(raw) && ('actions' in raw || 'freeActions' in raw)
    ? listOf(raw.actions).concat(listOf(raw.freeActions))
    : listOf(raw);
  return items.map((a) => {
    const id = s(a, 'id') ?? 'action';
    const effects: CondEffect[] = [];
    let cost: ResourceAmounts = {};
    const costRaw = pick(a, 'cost');
    if (typeof costRaw === 'string') cost = parseAmounts(costRaw.replace(/^\[?cost:\s*|\]$/gi, '')) ?? {};
    else if (isObj(costRaw)) for (const [k, v] of Object.entries(costRaw)) if (typeof v === 'number') cost[k.toUpperCase() as keyof ResourceAmounts] = v;
    let cond: CondEffect['cond'];
    for (const span of tokensFrom(pick(a, 'effects', 'tokens'))) {
      for (const t of parseTokenSpan(span.replace(/`/g, ''))) {
        if (t.kind === 'effect') effects.push(cond ? { effect: t.effect, cond } : { effect: t.effect });
        else if (t.kind === 'if') cond = t.expr;
        else if (t.kind === 'gain') effects.push({ effect: { type: 'resource', amounts: t.amounts } });
        else if (t.kind === 'cost') for (const [k, v] of Object.entries(t.amounts)) cost[k as keyof ResourceAmounts] = (cost[k as keyof ResourceAmounts] ?? 0) + (v ?? 0);
        else warn(`free action ${id}: unsupported token in effects`);
      }
    }
    const tv = pick(a, 'targets', 'validTargets', 'target');
    let targets: TargetKind | string[] = 'any';
    if (Array.isArray(tv)) targets = tv.map((x) => normId(String(x)));
    else if (typeof tv === 'string') {
      const t = tv.toLowerCase();
      targets = t.startsWith('region') ? 'regions' : t.startsWith('countr') || t.startsWith('foreign') ? 'countries' : t === 'any' ? 'any' : t.split(',').map((x) => normId(x));
    }
    const targeted = pick(a, 'targeted') === true || (pick(a, 'targeted') === undefined && tv !== undefined);
    return {
      id,
      label: s(a, 'label', 'name', 'title') ?? id,
      description: s(a, 'description', 'desc', 'text'),
      cost,
      targeted,
      targets,
      effects,
      when: s(a, 'when'),
      cooldown: n(a, 0, 'cooldown'),
      scene: s(a, 'scene'),
      result: s(a, 'result', 'resultText', 'feedback'),
    };
  });
}

export function normalizeCrises(raw: unknown): CrisisDef[] {
  return listOf(raw, 'crises').map((c) => ({
    id: s(c, 'id') ?? 'crisis',
    scene: s(c, 'scene'),
    threshold: n(c, 10, 'threshold'),
    when: s(c, 'when') ?? (pick(c, 'from_chapter', 'fromChapter') !== undefined ? `chapter >= ${n(c, 1, 'from_chapter', 'fromChapter')}` : undefined),
    fireWhen: s(c, 'fire_when', 'fireWhen'),
    neglect: s(c, 'neglect'),
    terms: listOf(pick(c, 'terms', 'inputs', 'pressure')).map((t) => ({ expr: s(t, 'expr', 'expression') ?? '0', weight: n(t, 1, 'weight', 'w') })),
    steps: Array.isArray(pick(c, 'signals'))
      ? listOf(pick(c, 'signals')).map((g) => ({ at: n(g, 0.6, 'at'), publish: [...strList(pick(g, 'readable', 'readables', 'popup')), ...strList(pick(g, 'news'))] }))
      : undefined,
    accumulate: pick(c, 'accumulate') === true,
    decay: n(c, 0, 'decay'),
    signalAt: pick(c, 'signalAt') !== undefined ? n(c, 0.6, 'signalAt') : undefined,
    signals: isObj(pick(c, 'signals'))
      ? { popups: strList((pick(c, 'signals') as Obj).popups), news: newsRefs((pick(c, 'signals') as Obj).news) }
      : undefined,
    flags: isObj(pick(c, 'flags')) ? (pick(c, 'flags') as Record<string, boolean>) : undefined,
    terminal: pick(c, 'terminal') === true,
    continuation: pick(c, 'continuation') === true,
  }));
}

export function normalizePapers(raw: unknown): Paper[] {
  const list = listOf(raw, 'papers');
  if (!list.length) return DEFAULT_PAPERS;
  return list.map((p) => {
    const id = normId(s(p, 'id') ?? s(p, 'name') ?? 'paper');
    const d = DEFAULT_PAPERS.find((x) => x.id === id);
    return { id, name: s(p, 'name') ?? d?.name ?? id, slant: s(p, 'slant') ?? d?.slant ?? '', tagline: s(p, 'tagline') ?? d?.tagline ?? '' };
  });
}

// ------------------------------------------------------------------------------------------------
// bundle

const DEMO = '/content/_demo/';

function rel(path: string): string {
  const p = path.replace(/\\/g, '/');
  const i = p.indexOf('/content/');
  return i >= 0 ? p.slice(i) : p;
}

/**
 * Build the content bundle. Real files under /content/ win over /content/_demo/ per category
 * (scenes, news, world, characters, chapters, popups, free actions, crises).
 */
export function buildContent(files: RawFile[]): ContentBundle {
  const warnings: string[] = [];
  const demo: string[] = [];
  const all = files.map((f) => ({ ...f, path: rel(f.path) }));
  const real = all.filter((f) => !f.path.startsWith(DEMO));
  const dem = all.filter((f) => f.path.startsWith(DEMO));

  // story-bound demo files (chapters, news, pop-ups, crises) are only used together with the demo scenes
  const realScenes = real.some((f) => /^\/content\/scenes\/.*\.md$/.test(f.path));
  const storyBound = new Set(['chapters', 'news', 'popups', 'readables', 'crises', 'ministries', 'bills', 'projects']);
  function choose(cat: string, test: (p: string) => boolean): RawFile[] {
    const r = real.filter((f) => test(f.path.replace(/^\/content\//, '')));
    if (r.length) return r;
    if (realScenes && storyBound.has(cat)) return [];
    const d = dem.filter((f) => test(f.path.slice(DEMO.length)));
    if (d.length) demo.push(cat);
    return d;
  }
  const jsonOf = (cat: string, name: string): unknown => choose(cat, (p) => p === name)[0]?.data;

  const sceneFiles = choose('scenes', (p) => p.startsWith('scenes/') && p.endsWith('.md'));
  const scenes: Scene[] = [];
  for (const f of sceneFiles) {
    try {
      const sc = parseScene(String(f.data), { filename: f.path });
      if (scenes.some((x) => x.id === sc.id)) warnings.push(`duplicate scene id ${sc.id} (${f.path})`);
      else scenes.push(sc);
      warnings.push(...sc.warnings);
    } catch (e) {
      warnings.push(`${f.path}: ${(e as Error).message}`);
    }
  }

  const worldRaw = jsonOf('world', 'world.json');
  const world = normalizeWorld(worldRaw, jsonOf('characters', 'characters.json'));
  const chaptersRaw = jsonOf('chapters', 'chapters.json');
  let chapters = chaptersRaw ? normalizeChapters(chaptersRaw) : [];
  if (!chapters.length || chapters.every((c) => !c.turns.length)) chapters = deriveChapters(scenes);

  const news = choose('news', (p) => p.startsWith('news/') && p.endsWith('.md')).flatMap((f) => parseNewsFile(f.path, String(f.data)));
  const social = jsonOf('news', 'social.json');
  if (isObj(social)) {
    for (const item of news) {
      const post = social[item.id];
      if (typeof post === 'string' && post.trim()) item.post = post;
    }
  }
  const popups = [...normalizePopups(jsonOf('readables', 'readables.json'), 'readables'), ...normalizePopups(jsonOf('popups', 'popups.json'))];
  const ministries = normalizeMinistries(jsonOf('ministries', 'ministries.json'), (m) => warnings.push(m));
  const bills = normalizeBills(jsonOf('bills', 'bills.json'), (m) => warnings.push(m));
  const projects = normalizeProjects(jsonOf('projects', 'projects.json'), (m) => warnings.push(m));
  const freeActions = normalizeFreeActions(jsonOf('free-actions', 'free-actions.json'), (m) => warnings.push(m));
  const crisesRaw = jsonOf('crises', 'crises.json') ?? (isObj(worldRaw) ? worldRaw.crises : undefined);
  const crises = normalizeCrises(crisesRaw);
  const papers = normalizePapers(isObj(worldRaw) ? worldRaw.papers : undefined);

  return { world, scenes, chapters, news, popups, freeActions, crises, papers, ministries, bills, projects, warnings, demo };
}

// ------------------------------------------------------------------------------------------------
// ministries (budget screen) & bills (congress votes)

export type Tier = 'cut' | 'low' | 'regular' | 'high';
export const TIERS: Tier[] = ['cut', 'low', 'regular', 'high'];

export interface Initiative {
  id: string;
  name: string;
  summary: string;
  perTurn: CondEffect[];
  once: CondEffect[];
  /** One-time cost in FC, shown on budget papers when the content provides it (`cost_once`). */
  costOnce?: number;
}

export interface Ministry {
  id: string;
  name: string;
  minister?: string;
  tiers: Partial<Record<Tier, { fc: number; effects: CondEffect[]; label?: string }>>;
  initiatives: Initiative[];
}

export interface BillPosition {
  base: number;
  ifs: { when: string; delta: number }[];
}

/** One alternative of a clause area. The first alternative of an area is "keep the current rule" and moves nobody. */
export interface BillClauseAlternative {
  id: string;
  /** one line for the vote screen ("Senate seats by population") */
  label: string;
  /** the flag value that files this alternative (default: the alternative's id) */
  value: string | boolean;
  /** per bench: shift in its position on the whole text when this alternative is filed */
  positions: Record<string, number>;
  /** per bench: a red line, with the reason the vote screen prints ("the seat change"). No deal moves that bench. */
  red: Record<string, string>;
  /** per bench: the price of that red line (`{ red, price }` in content/bills.json; default 1). The bench's goodwill
   *  must reach it for the bench to vote the text anyway (src/game/politics.ts AGREEABILITY). */
  redPrice?: Record<string, number>;
}

/** A clause area of a constitutional text: the draft flag that files it and its alternatives. */
export interface BillClauseArea {
  id: string;
  /** the draft flag the scenes write (`pec_<area>`; older names are kept, see content/bills.json `term_pec`) */
  flag: string;
  alternatives: BillClauseAlternative[];
}

export interface Bill {
  id: string;
  title: string;
  summary: string;
  positions: Record<string, BillPosition>;
  /** clause areas whose filed alternative moves the benches (constitutional package) */
  clauses: BillClauseArea[];
  /** per bench: a red line on the whole bill, with its reason in words */
  red: Record<string, string>;
  /** per party: cost of the plain whip deal (tokens like "1 IPI" or "[cost: 2 FC]") */
  whipCosts: Record<string, ResourceAmounts>;
}

/** Parse a token string ("[approval +1 @ all] [flag: x = true]") into effects. */
export function effectsFromTokens(src: unknown, warn: (m: string) => void, where: string): CondEffect[] {
  const out: CondEffect[] = [];
  let cond: CondEffect['cond'];
  for (const span of tokensFrom(src)) {
    for (const t of parseTokenSpan(span.replace(/`/g, ''))) {
      if (t.kind === 'effect') out.push(cond ? { effect: t.effect, cond } : { effect: t.effect });
      else if (t.kind === 'if') cond = t.expr;
      else if (t.kind === 'gain') out.push({ effect: { type: 'resource', amounts: t.amounts } });
      else if (t.kind === 'cost') {
        const neg: ResourceAmounts = {};
        for (const [k, v] of Object.entries(t.amounts)) neg[k as keyof ResourceAmounts] = -(v ?? 0);
        out.push({ effect: { type: 'resource', amounts: neg } });
      } else warn(`${where}: unsupported token`);
    }
  }
  return out;
}

function costOf(v: unknown): ResourceAmounts | undefined {
  if (typeof v === 'number') return { FC: v };
  if (typeof v === 'string') {
    const inner = /\[\s*cost\s*:\s*([^\]]+)\]/i.exec(v)?.[1] ?? v;
    return parseAmounts(inner.replace(/[[\]`]/g, ''));
  }
  if (isObj(v)) {
    const out: ResourceAmounts = {};
    for (const [k, x] of Object.entries(v)) if (typeof x === 'number') out[k.toUpperCase() as keyof ResourceAmounts] = x;
    return out;
  }
  return undefined;
}

export function normalizeMinistries(raw: unknown, warn: (m: string) => void): Ministry[] {
  return listOf(raw, 'ministries').map((m) => {
    const id = s(m, 'id') ?? 'ministry';
    const tiersRaw = isObj(pick(m, 'tiers')) ? (pick(m, 'tiers') as Obj) : {};
    const tiers: Ministry['tiers'] = {};
    for (const t of TIERS) {
      const tr = tiersRaw[t];
      if (tr === undefined || tr === null) continue;
      const o = isObj(tr) ? tr : { fc_per_turn: tr };
      tiers[t] = {
        fc: n(o, 0, 'fc_per_turn', 'fcPerTurn', 'fc', 'cost'),
        effects: effectsFromTokens(pick(o, 'effects', 'effects_per_turn'), warn, `ministry ${id}/${t}`),
        label: s(o, 'label', 'summary'),
      };
    }
    return {
      id,
      name: s(m, 'name') ?? id,
      minister: s(m, 'minister'),
      tiers,
      initiatives: listOf(pick(m, 'initiatives')).map((i) => ({
        id: s(i, 'id') ?? 'initiative',
        name: s(i, 'name', 'title') ?? s(i, 'id') ?? '',
        summary: s(i, 'summary', 'description') ?? '',
        perTurn: effectsFromTokens(pick(i, 'effects_per_turn', 'effectsPerTurn', 'effects'), warn, `initiative ${s(i, 'id')}`),
        once: effectsFromTokens(pick(i, 'once'), warn, `initiative ${s(i, 'id')}`),
        costOnce: typeof pick(i, 'cost_once', 'one_time_cost') === 'number' ? (pick(i, 'cost_once', 'one_time_cost') as number) : undefined,
      })),
    };
  });
}

export function normalizeBills(raw: unknown, warn: (m: string) => void): Bill[] {
  return listOf(raw, 'bills').map((b) => {
    const id = s(b, 'id') ?? 'bill';
    const positions: Record<string, BillPosition> = {};
    const pr = pick(b, 'positions');
    if (isObj(pr)) {
      for (const [party, v] of Object.entries(pr)) {
        const o = isObj(v) ? v : { base: v };
        positions[normId(party)] = {
          base: n(o, 0, 'base'),
          ifs: listOf(pick(o, 'ifs', 'if', 'modifiers')).map((x) => ({ when: s(x, 'when', 'if') ?? 'false', delta: n(x, 0, 'delta') })),
        };
      }
    }
    const whipCosts: Record<string, ResourceAmounts> = {};
    const wc = pick(b, 'whip_costs', 'whipCosts');
    if (isObj(wc)) {
      for (const [party, v] of Object.entries(wc)) {
        const c = costOf(v);
        if (c) whipCosts[normId(party)] = c;
        else warn(`bill ${id}: cannot read whip cost for ${party}`);
      }
    }
    const red: Record<string, string> = {};
    const rr = pick(b, 'red', 'red_lines');
    if (isObj(rr)) for (const [party, why] of Object.entries(rr)) red[normId(party)] = String(why);
    const clauses: BillClauseArea[] = [];
    const cr = pick(b, 'clauses');
    if (isObj(cr)) {
      for (const [area, v] of Object.entries(cr)) {
        if (!isObj(v)) { warn(`bill ${id}: clause area ${area} is not an object`); continue; }
        const alts = pick(v, 'alternatives');
        const alternatives: BillClauseAlternative[] = [];
        if (isObj(alts)) {
          for (const [alt, av] of Object.entries(alts)) {
            const o = isObj(av) ? av : {};
            const deltas: Record<string, number> = {};
            const reds: Record<string, string> = {};
            const prices: Record<string, number> = {};
            const ps = pick(o, 'positions');
            if (isObj(ps)) {
              for (const [party, pv] of Object.entries(ps)) {
                if (typeof pv === 'number') deltas[normId(party)] = pv;
                else if (isObj(pv) && typeof pick(pv, 'red') === 'string') {
                  reds[normId(party)] = String(pick(pv, 'red'));
                  if (typeof pick(pv, 'price') === 'number') prices[normId(party)] = Number(pick(pv, 'price'));
                }
                else warn(`bill ${id}: clause ${area}.${alt}: cannot read the position of ${party}`);
              }
            }
            const value = pick(o, 'value');
            alternatives.push({
              id: alt, label: s(o, 'label') ?? alt,
              value: typeof value === 'boolean' || typeof value === 'string' ? value : alt,
              positions: deltas, red: reds, ...(Object.keys(prices).length ? { redPrice: prices } : {}),
            });
          }
        }
        if (!alternatives.length) warn(`bill ${id}: clause area ${area} has no alternatives`);
        clauses.push({ id: area, flag: s(v, 'flag') ?? 'pec_' + area, alternatives });
      }
    }
    return { id, title: s(b, 'title', 'name') ?? id, summary: s(b, 'summary', 'description') ?? '', positions, whipCosts, clauses, red };
  });
}

// ------------------------------------------------------------------------------------------------
// great projects (desk project folders)

export interface ProjectPhase {
  name: string;
  /** flag that marks the phase as done */
  flag?: string;
}

export interface Project {
  id: string;
  /** value of the `great_project` flag that selects this project */
  flag: number;
  name: string;
  region?: string;
  site?: string;
  /** one-time cost in bn, only when the content provides it */
  costOnce?: number;
  /** cost per period in bn, only when the content provides it */
  costPerPeriod?: number;
  phases: ProjectPhase[];
  pausedFlag?: string;
  completeFlag?: string;
}

export function normalizeProjects(raw: unknown, warn: (m: string) => void): Project[] {
  const num = (o: Obj, ...keys: string[]): number | undefined => {
    const v = pick(o, ...keys);
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
    return undefined;
  };
  const out: Project[] = [];
  for (const p of listOf(raw, 'projects')) {
    const id = s(p, 'id') ?? 'project';
    const flag = num(p, 'flag', 'great_project');
    if (flag === undefined) { warn(`project ${id}: missing great_project flag value`); continue; }
    out.push({
      id,
      flag,
      name: s(p, 'name', 'title') ?? id,
      region: s(p, 'region'),
      site: s(p, 'site', 'place'),
      costOnce: num(p, 'cost_once', 'costOnce'),
      costPerPeriod: num(p, 'cost_per_period', 'costPerPeriod', 'cost_per_turn'),
      phases: listOf(pick(p, 'phases')).map((x) => ({ name: s(x, 'name', 'title') ?? '', flag: s(x, 'flag') })).filter((x) => x.name),
      pausedFlag: s(p, 'paused_flag', 'pausedFlag'),
      completeFlag: s(p, 'complete_flag', 'completeFlag'),
    });
  }
  return out;
}
