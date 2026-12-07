// Route harness: plays a whole term through the real calendar with a scripted choice list per scene and records what changed.
import { loadContent } from '../../src/content/loader';
import { Game } from '../../src/game/game';
import { applyDebtPolicy } from '../../src/game/debt';
import { canAfford } from '../../src/core/effects';
import { admittedDeals, canReturnToDraft, dealsCost, resolveVote, returnToDraft, whipOptions } from '../../src/game/politics';
import { allocationRefusal, commitMinistryTotals, countElection, inheritedBudget, ministryCeiling, termTurnsLeft } from '../../src/game/term';
import { budgetCostPerTurn, type BudgetChoice } from '../../src/game/politics';

export const content = loadContent();

export interface Route {
  /** per scene: preferences tried in order; the first that matches an offered option is taken and consumed */
  picks?: Record<string, RegExp[]>;
  /** optional scenes never opened (required scenes always play) */
  skip?: (string | RegExp)[];
  /** optional scenes opened before others whenever available, in this order */
  first?: string[];
  /** flag names (or patterns) to report; default is every flag except bookkeeping */
  watch?: (string | RegExp)[];
  /** state changes applied before the first turn, for fixtures the calendar cannot reach on its own */
  setup?: (game: Game) => void;
  /** the world seed (src/core/rng.ts) written before `setup` and before any story roll, so that a paired replay draws
   *  the same named outcomes (Celia's health, the Veldra council, the OPP leadership, ...). Default: the new game's
   *  random seed, as in play; ROUTE_SEED in the environment fixes it for every route that sets none. */
  seed?: number;
  /** BAL-03: a player who reads what the game now tells her. Called at the start of every turn with the live state;
   *  what it returns replaces the picks of the named scenes and the deals of the named bills, from that turn on. `note` is logged with
   *  the turn in the trace (`adapted`). Return nothing to change nothing. */
  adapt?: (state: Game['state']) => { picks?: Record<string, RegExp[]>; deals?: Record<string, Record<string, string>>; note: string } | undefined;
  /** last chapter.turn to play, e.g. 3.3; default plays to the end of the term */
  until?: number;
  /** prose lines (speaker: text) to record when shown, for checking conditional lines */
  hear?: RegExp;
  /** whip deals struck in the vote screen, per bill: { billId: { partyId: dealId } } (default: none) */
  deals?: Record<string, Record<string, string>>;
  /** the first chapter.turn at which `deals` are struck (default: every sitting of the bill). A bench bought at an
   *  earlier sitting is owed at the next one and asks more (src/game/politics.ts owedBench). */
  dealsFrom?: number;
  /** ministry tiers set at the desk: `first` overrides the inherited tiers at the first signature; `final` overrides the
   *  signed tiers at the final allocation (default: sign what is already in force) */
  /** the Marco warning at 3.1: 'avert' buys the palliatives, 'refuse' lets the Ibicuí strikes fire (default: the harness's first pick) */
  strike?: 'avert' | 'refuse';
  /** at the first vote screen of the constitutional package, press "Back to the draft" instead of calling the vote
   *  (once, as in the game); the second pass through the draft takes the picks that are left */
  redraft?: boolean;
  /** what the debt screen commits when the scene option that opens it matches this policy (pick that option in `picks`) */
  debt?: { policy: 1 | 2 | 3; amount: number };
  /** first allocation (2.3), mid-term window (5.1, `term-midterm-allocation`) and final allocation (6.2) */
  /** control choices (core/control.ts): who runs each Great Project, picked in the award scene's "who runs it" section.
   *  `foreign` is the concession to the foreign partner, offered only when one is already on the works.
   *  Default: `mixed`, the partnership, for both rounds. */
  control?: { project1?: ControlPick; project2?: ControlPick };
  budget?: { first?: BudgetPlan; mid?: BudgetPlan; final?: BudgetPlan };
}

type Tiers = Record<string, 'cut' | 'low' | 'regular' | 'high'>;
/** a plan for one window, or plans in order of preference (the first the desk accepts is signed) */
export type BudgetPlan = Tiers | Tiers[];
export type ControlPick = 'state' | 'mixed' | 'private' | 'foreign';
// a form the Treasury cannot pay for is not replaced by a cheaper one: the route reserves the capital instead
const OPERATOR: Record<ControlPick, RegExp[]> = {
  state: [/a state company runs it/i, /not today/i], mixed: [/a partnership with a private operator/i, /not today/i],
  private: [/a concession to a private operator/i], foreign: [/a concession to the foreign partner/i, /a concession to a private operator/i],
};

export interface Step {
  at: string;
  scene: string;
  choices: string[];
  changes: string[];
  heard: string[];
  /** played inside the meeting opened by this scene (front matter `follows`): no stop of its own */
  after?: string;
}

export interface Trace {
  game: Game;
  steps: Step[];
  warnings: string[];
  /** scenes that were available at some point but never played */
  missed: string[];
  played: string[];
  /** the world seed the run was played with */
  seed: number;
  /** requested options the scene showed but refused (locked or unaffordable), so another option was taken (BAL-02) */
  refused: { at: string; scene: string; wanted: string; taken: string }[];
  /** BAL-03: the turns at which the route's `adapt` changed its plan, and why */
  adapted: { at: string; note: string }[];
}

/** The default answer to a reduced ceiling, for a route with no plan of its own: Planning is cut first, then Defense,
 *  then Intelligence, until the totals fit (the graded ceiling takes 3.0 to 8.0 a turn, so a hard line costs two cuts). */
export function cutToCeiling(state: Game['state'], choices: Record<string, BudgetChoice>): void {
  for (const id of ['planning', 'defense', 'intelligence', 'chief_of_staff']) {
    if (budgetCostPerTurn(content.ministries, choices) <= ministryCeiling(state, content) + 1e-9) return;
    choices[id] = { tier: 'cut' };
  }
}

const BOOKKEEPING = /^(seen_|unlocked\.|read\.|nomination_tried\.|vote\.|done\.|roll\.|baseline\.|growth\.|projects\.|response\.|record\.)/;
const EXIT = /finish|enough|leave|return|continue|keep|ready|file this|walk|close/i;

function matches(list: (string | RegExp)[] | undefined, value: string): boolean {
  return !!list?.some(item => (typeof item === 'string' ? item === value : item.test(value)));
}

function snapshot(game: Game): Record<string, unknown> {
  return { ...game.state.flags, 'FC': game.state.resources.FC, 'debt': game.state.nation.debt ?? 0 };
}

function diff(before: Record<string, unknown>, after: Record<string, unknown>, route: Route): string[] {
  const out: string[] = [];
  for (const key of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (before[key] === after[key]) continue;
    const watched = route.watch ? matches(route.watch, key) || key === 'FC' || key === 'debt' : !BOOKKEEPING.test(key);
    if (!watched) continue;
    const fmt = (v: unknown) => (typeof v === 'number' ? String(Math.round(v * 10) / 10) : JSON.stringify(v));
    out.push(`${key}: ${before[key] === undefined ? '∅' : fmt(before[key])} → ${after[key] === undefined ? '∅' : fmt(after[key])}`);
  }
  return out;
}

function playScene(game: Game, id: string, route: Route, picks: Record<string, RegExp[]>, warnings: string[], heard: string[] = [], refused: Trace['refused'] = []): string[] {
  const runner = game.startScene(id);
  const taken: string[] = [];
  const repeats = new Map<string, number>();
  for (let step = 0; step < 5000; step++) {
    const item = runner.next();
    if (item.type === 'prose' && route.hear) {
      const line = `${item.prose.speaker ? item.prose.speaker + ': ' : ''}${item.prose.text}`;
      if (route.hear.test(line)) heard.push(line.slice(0, 120));
    }
    if (item.type === 'end') {
      warnings.push(...runner.warnings.map(w => `${id}: ${w}`));
      game.completeScene(id, item.nextScene);
      return taken;
    }
    if (item.type === 'choices') {
      const options = item.options.filter(option => option.affordable && !option.locked);
      if (!options.length) {
        warnings.push(`${id}: no affordable option at ${runner.currentBeat}`);
        runner.choose(item.options[0]!.index);
        continue;
      }
      const prefs = picks[id] ?? [];
      let chosen = undefined as (typeof options)[number] | undefined;
      for (let i = 0; i < prefs.length && !chosen; i++) {
        chosen = options.find(option => prefs[i]!.test(option.choice.label));
        if (chosen) prefs.splice(i, 1);
      }
      if (!chosen) {
        const closed = item.options.filter(option => !option.affordable || option.locked);
        for (const pref of prefs) {
          const hit = closed.find(option => pref.test(option.choice.label));
          if (hit) refused.push({ at: `${game.state.chapter}.${game.state.turn}`, scene: id, wanted: hit.choice.label.replace(/\s+/g, ' ').slice(0, 90), taken: '' });
        }
      }
      const fresh = options.filter(option => (repeats.get(option.choice.label) ?? 0) < 2);
      const pool = fresh.length ? fresh : options;
      chosen ??= pool.find(option => EXIT.test(option.choice.label)) ?? pool[0]!;
      repeats.set(chosen.choice.label, (repeats.get(chosen.choice.label) ?? 0) + 1);
      taken.push(chosen.choice.label.replace(/\s+/g, ' ').slice(0, 90));
      for (const r of refused) if (r.scene === id && !r.taken) r.taken = taken[taken.length - 1]!;
      runner.choose(chosen.index);
    }
    if (item.type === 'ui') {
      const state = game.state;
      if (item.action === 'vote') {
        const bill = content.bills.find(candidate => candidate.id === item.arg);
        if (bill && route.redraft && canReturnToDraft(state, bill)) {
          // "Back to the draft": no vote, no deals; the drafting table reopens when this scene ends
          returnToDraft(state, bill);
        } else if (bill) {
          // the vote screen offers only the deals this bench has on this bill and refuses a set the Treasury cannot pay:
          // a route asking for either is reported, and the vote is called without those deals so a result is always written
          const asked = (route.dealsFrom === undefined || state.chapter + state.turn / 10 >= route.dealsFrom - 1e-9 ? route.deals?.[bill.id] : undefined) ?? {};
          let deals: Record<string, string> = {};
          for (const [party, deal] of Object.entries(asked)) {
            if (whipOptions(bill, party, state).some(option => option.id === deal)) deals[party] = deal;
            else warnings.push(`${id}: no deal '${deal}' for ${party} on ${bill.id}; voting without it`);
          }
          // a constitutional vote takes favours on two benches only: the screen stops offering them to a third
          const admitted = admittedDeals(bill, deals, state);
          for (const party of Object.keys(deals)) {
            if (!(party in admitted)) warnings.push(`${id}: favours on ${bill.id} are capped at two benches; voting without ${party}:${deals[party]}`);
          }
          deals = admitted;
          if (!canAfford(state, dealsCost(bill, deals, state))) {
            warnings.push(`${id}: deals on ${bill.id} unaffordable (${Object.entries(deals).map(([party, deal]) => `${party}:${deal}`).join(', ')}); voting without deals`);
            deals = {};
          }
          if (!resolveVote(state, bill, deals)) warnings.push(`${id}: vote on ${bill.id} not resolved`);
        }
      } else if (item.action === 'open' && item.arg === 'election-count') {
        // the commission counts while the scene is open, as in the game (src/ui/app.ts openScreen)
        countElection(state);
      } else if (item.arg === 'debt') {
        // like the debt screen: when the scene's option already fixed a policy only that policy is offered; the route's
        // amount applies when it names the same policy. A loan carries its spending credit (turns left), as in the game.
        const preset = Number(state.flags.debt_policy);
        const policy = preset === 1 || preset === 2 || preset === 3 ? preset : route.debt?.policy ?? 3;
        if (route.debt && route.debt.policy !== policy) warnings.push(`${id}: the debt screen offers policy ${policy}, not the route's ${route.debt.policy}`);
        applyDebtPolicy(state, policy, route.debt?.policy === policy ? route.debt.amount : 0, termTurnsLeft(state, content));
      } else if (item.arg === 'budget-sign' || item.arg === 'budget-final') {
        const final = item.arg === 'budget-final';
        const choices = inheritedBudget(content);
        if (final) for (const m of content.ministries) { const t = state.flags['budget.' + m.id]; if (typeof t === 'string') choices[m.id] = { tier: t as 'low' }; }
        // default for a route with no plan of its own: a reduced ceiling is met by cutting Planning, then Defense
        else if (state.flags.budget_outcome === 'reduced' && !route.budget?.first) cutToCeiling(state, choices);
        const plan = !final ? route.budget?.first : id === 'term-midterm-allocation' ? route.budget?.mid : route.budget?.final;
        // BAL-02: a route may name plans in order of preference, as a player tries a smaller plan when the desk refuses
        // one; each refusal is reported with its reason, and the plan finally signed is named
        const plans = Array.isArray(plan) ? plan : [plan];
        let signed = false;
        for (const [k, p] of plans.entries()) {
          const tried = { ...choices };
          for (const [m, tier] of Object.entries(p ?? {})) tried[m] = { tier };
          const refused = p ? allocationRefusal(state, content, tried, final) : null;
          if (commitMinistryTotals(state, content, tried, final)) {
            signed = true;
            if (k > 0) warnings.push(`${id}: signed preference ${k + 1} (${Object.entries(p ?? {}).map(([m, t]) => `${m}=${t}`).join(', ')})`);
            break;
          }
          warnings.push(`${id}: budget not signed${refused ? ` (${refused}: ${Object.entries(p ?? {}).map(([m, t]) => `${m}=${t}`).join(', ')})` : ''}`);
        }
        if (!signed) {
          // the first green case cannot be left unsigned in the game: a refused plan falls back to the harness default
          if (!final) {
            const fallback = inheritedBudget(content);
            if (state.flags.budget_outcome === 'reduced') cutToCeiling(state, fallback);
            if (commitMinistryTotals(state, content, fallback, false)) warnings.push(`${id}: signed the default totals instead`);
          }
        }
      }
    }
  }
  throw new Error(`Scene ${id} did not finish (at ${runner.currentBeat}); last choices: ${taken.slice(-4).join(' | ')}; counts: ${JSON.stringify([...repeats])}`);
}

export function runRoute(route: Route): Trace {
  const game = Game.newGame(content);
  const fixed = route.seed ?? (process.env.ROUTE_SEED ? Number(process.env.ROUTE_SEED) : undefined);
  if (fixed !== undefined) game.state.seed = fixed >>> 0;
  route.setup?.(game);
  const picks: Record<string, RegExp[]> = Object.fromEntries(Object.entries(route.picks ?? {}).map(([k, v]) => [k, [...v]]));
  // the operating form is asked after the route's own picks in every award scene
  for (const scene of content.scenes) {
    const award = /^term-award-(1|2)-\d+$/.exec(scene.id);
    if (award) picks[scene.id] = [...(picks[scene.id] ?? []), ...OPERATOR[route.control?.[('project' + award[1]) as 'project1'] ?? 'mixed']];
  }
  if (route.budget?.mid && !picks['term-midterm-allocation']) picks['term-midterm-allocation'] = [/open the allocation/i];
  if (route.strike && !picks['p3-marco']) picks['p3-marco'] = [/here's what i can do now/i, route.strike === 'avert' ? /temporary housing/i : /what's in the budget/i];
  const steps: Step[] = [];
  const warnings: string[] = [];
  const refused: Trace['refused'] = [];
  const seenAvailable = new Set<string>();
  const live: Route = { ...route, deals: { ...(route.deals ?? {}) } };
  const adapted: Trace['adapted'] = [];
  for (let turn = 0; turn < 30 && !game.state.ended; turn++) {
    const at = `${game.state.chapter}.${game.state.turn}`;
    if (route.until !== undefined && Number(at) > route.until) break;
    const change = route.adapt?.(game.state);
    if (change) {
      for (const [scene, prefs] of Object.entries(change.picks ?? {})) picks[scene] = [...prefs];
      for (const [bill, deals] of Object.entries(change.deals ?? {})) live.deals![bill] = { ...deals };
      adapted.push({ at, note: change.note });
    }
    for (let i = 0; i < 80 && !game.state.ended; i++) {
      const available = game.availableScenes().filter(scene => !game.isLocked(scene));
      for (const scene of available) seenAvailable.add(scene.id);
      const optional = available.filter(scene => !matches(route.skip, scene.id));
      const rank = (id: string) => (route.first?.includes(id) ? route.first.indexOf(id) : 999);
      optional.sort((a, b) => rank(a.id) - rank(b.id));
      const next = game.forcedScene()
        ?? available.find(scene => game.isRequired(scene) && rank(scene.id) < 999)
        ?? (optional[0] && rank(optional[0].id) < 999 ? optional[0] : undefined)
        ?? available.find(scene => game.isRequired(scene))
        ?? optional[0];
      if (!next) break;
      // the scene, then every scene of the same meeting (front matter `follows`), as the app plays them
      const held: string[] = [];
      const follow = () => game.availableScenes().find(sc => !held.includes(sc.id) && !game.isLocked(sc) && !matches(route.skip, sc.id) && game.hostsOf(sc).some(host => held.includes(host)))?.id;
      for (let current: string | undefined = next.id; current && !game.state.ended; current = follow()) {
        const before = snapshot(game);
        const heard: string[] = [];
        const choices = playScene(game, current, live, picks, warnings, heard, refused);
        steps.push({ at, scene: current, choices, changes: diff(before, snapshot(game), route), heard, ...(held.length ? { after: held[0] } : {}) });
        held.push(current);
      }
    }
    if (game.state.ended) break;
    const before = snapshot(game);
    game.endTurn();
    const changes = diff(before, snapshot(game), route).filter(change => !/^(FC|debt):/.test(change));
    if (changes.length) steps.push({ at, scene: '(end of turn)', choices: [], changes, heard: [] });
  }
  const played = game.state.completedScenes;
  return { game, steps, warnings, played, missed: [...seenAvailable].filter(id => !played.includes(id)), seed: game.state.seed, refused, adapted };
}

/** Markdown table of a trace, for the writing exchange. */
export function formatTrace(trace: Trace, only?: (step: Step) => boolean): string {
  const rows = trace.steps.filter(step => (only ? only(step) : step.changes.length > 0));
  const lines = ['| Turn | Scene | Choices | State changes |', '|---|---|---|---|'];
  for (const step of rows) {
    const heard = step.heard.length ? `<br>heard: ${step.heard.join(' / ')}` : '';
    lines.push(`| ${step.at} | ${step.scene} | ${step.choices.join(' / ') || '—'} | ${step.changes.join('; ') || '—'}${heard} |`);
  }
  return lines.join('\n');
}
