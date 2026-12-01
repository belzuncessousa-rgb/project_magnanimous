// What a route met: every crisis that fired, the turn end it fired at, and the turn ends at which its warning notes
// were published before that. Shared by the neglect tests (D6) and the Strait chain (D8). Builders only: no tests here.
import { content, runRoute, type Route, type Trace } from './harness';
import type { Game } from '../../src/game/game';

export interface CrisisMet {
  id: string;
  /** "chapter.turn" of the turn end at which it fired */
  at: string;
  turnIndex: number;
  terminal: boolean;
  /** turn ends, before the one it fired at, at which one of its warning notes was published; earliest first */
  warned: string[];
}

export interface CrisisLog {
  trace: Trace;
  met: CrisisMet[];
  /** the meter of every crisis at each turn end, as a fraction of its threshold */
  meters: Record<string, Record<string, number>>;
}

/** every optional scene is left unopened (the harness plays required scenes whatever `skip` says) */
export const skipEverything: Route['skip'] = [/./];

/** "Not now" in every scene that offers it: the answers of a president who decides nothing. */
export function notNowPicks(extra: Record<string, RegExp[]> = {}): Record<string, RegExp[]> {
  const later = /not this year|not now|not today|not yet|another time|leave it|no comment|nothing (more )?today|do nothing|no reform this year|not where the government's attention|nothing this week|no new initiative|what's in the budget|must use its own funds|no promise today/i;
  const picks: Record<string, RegExp[]> = Object.fromEntries(content.scenes.map(scene => [scene.id, Array.from({ length: 6 }, () => later)]));
  for (const [id, list] of Object.entries(extra)) picks[id] = [...list, ...(picks[id] ?? [])];
  return picks;
}

export function crisisLog(route: Route): CrisisLog {
  const met: CrisisMet[] = [];
  const meters: CrisisLog['meters'] = {};
  const warned: Record<string, { at: string; turnIndex: number }[]> = {};
  const defs = new Map(content.crises.map(def => [def.id, def]));
  const trace = runRoute({ ...route, setup: (g: Game) => {
    route.setup?.(g);
    const end = g.endTurn.bind(g);
    g.endTurn = () => {
      const s = g.state, at = `${s.chapter}.${s.turn}`, turnIndex = s.turnIndex;
      const count = (c: { steps?: number[]; signalled?: boolean }) => (c.steps ?? []).length + (c.signalled ? 1 : 0);
      const stepsBefore = Object.fromEntries(Object.entries(s.crisis).map(([id, c]) => [id, count(c)]));
      const firedBefore = new Set(Object.entries(s.crisis).filter(([, c]) => c.fired).map(([id]) => id));
      const result = end();
      for (const [id, c] of Object.entries(g.state.crisis)) {
        const def = defs.get(id);
        if (!def) continue;
        (meters[id] ??= {})[at] = def.threshold > 0 ? c.meter / def.threshold : c.meter;
        if (count(c) > (stepsBefore[id] ?? 0)) (warned[id] ??= []).push({ at, turnIndex });
        if (c.fired && !firedBefore.has(id)) {
          const earlier = (warned[id] ?? []).filter(w => w.turnIndex < turnIndex);
          met.push({ id, at, turnIndex, terminal: !!def.terminal, warned: earlier.map(w => w.at) });
        }
      }
      return result;
    };
  } });
  return { trace, met, meters };
}

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };

/** The government that ignores everything (author D6): no optional scene is opened, and every required one is
 *  answered "not now" where it offers that answer. */
export function ignoreEverything(): Route {
  return { skip: skipEverything, picks: notNowPicks({ ...stand, 'p3-marco': [/here's what i can do now/i, /what's in the budget/i] }) };
}

/** The attentive middle (author D6): every meeting is taken and answered moderately, no cause is pursued. It keeps the
 *  seats and gives the states their services, feeds the periphery, answers every letter politely, signs what is
 *  ordinary and declines what is not. */
export function attentiveMiddle(): Route {
  return {
    deals: { term_budget: { opp: 'small' }, term_pec: { opp: 'medium-ipi', cp: 'appeal', independents: 'swing' } },
    picks: {
      ...stand,
      'p1-panorama': [/i'm ready to decide/i, /keep the director independent/i],
      'p2-fund-mission': [/i'll give you our position/i, /credible plan/i],
      'p2-pryce': [/here is our position/i, /talk to everyone/i],
      'p3-marco': [/here's what i can do now/i, /free meals/i],
      'p2-dry-season': [/here is what we'll do/i, /emergency programme/i],
      'p2-mondrath': [/let's draft a reply/i, /polite acknowledgement/i],
      'diplomacy-mondrath-note': [/answer it\. a page/i, /quiet assurance/i, /accept their date/i],
      'p3-tax-reform': [/here's what we'll propose/i, /close the loopholes/i],
      'term-pec-draft': [/keep the current distribution/i, /take up local powers/i, /let states administer/i, /file this draft/i],
      'term-pec-vote': [/call the vote/i],
    },
  };
}

export const describeMet = (log: CrisisLog) => log.met.map(m => `${m.id}@${m.at}${m.warned.length ? ` (warned ${m.warned.join(',')})` : ' (UNWARNED)'}`).join('; ') || 'none';
