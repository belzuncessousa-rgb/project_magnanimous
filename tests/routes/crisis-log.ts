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
  const later = /not this year|not now|not today|not yet|another time|leave it|no comment|nothing (more )?today/i;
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

export const describeMet = (log: CrisisLog) => log.met.map(m => `${m.id}@${m.at}${m.warned.length ? ` (warned ${m.warned.join(',')})` : ' (UNWARNED)'}`).join('; ') || 'none';
