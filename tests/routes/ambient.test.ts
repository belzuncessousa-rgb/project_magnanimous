/// <reference types="node" />
// The ambient layer of the term, turns 3.2 to 8.2: newspaper items (content/news, listed per turn in
// content/chapters.json) and map notes (content/readables.json).
//  1. every gate of a new item parses and reads only state that something in the repository writes;
//  2. on five whole terms (the harness default, a quiet, a market, a state and a hard-line government) every turn the
//     route reaches shows four to eight news items, at least two notes and exactly one item of foreign news;
//  3. nothing is shown twice.
// News is collected when a turn ends (it sees that turn's scenes); notes are chosen when a turn starts (they see the
// turns before). A crisis edition is thicker: its own items are untimed and print beside the turn's listed ones, and
// the Canopy Review's item gives way that turn (`flag.crisis.last_ordinary_turn != turnIndex - 1`).
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseExpr, type Expr } from '../../src/core/expr';
import { Game } from '../../src/game/game';
import { governments } from './election-governments';
import { content, runRoute, type Route } from './harness';

const FIRST = 3.2, LAST = 8.2;
/** ids of the ambient pass: n32-… / m32-… (news / notes of turn 3.2), nx-… / mx-… (untimed) */
const AMBIENT = /^[nm](\d\d|x)-/;
const inRange = (at: string) => Number(at) >= FIRST && Number(at) <= LAST;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** Every flag name the repository writes: scene tokens, engine assignments, crisis flags; plus the prefixes of names
 *  the engine builds (`budget.<ministry>`, `initiative.<id>`, `project.<n>`, `constitution.<area>`, `vote.<bill>`…). */
function writtenFlags(): { names: Set<string>; prefixes: string[]; suffixes: string[] } {
  const names = new Set<string>();
  const prefixes = new Set<string>();
  const suffixes = new Set<string>();
  for (const file of walk('content/scenes')) {
    for (const m of readFileSync(file, 'utf8').matchAll(/\[flag:\s*([\w.-]+)\s*(?:\+=|-=|=)/g)) names.add(m[1]!);
  }
  const assign = String.raw`\s*(?:=(?!=)|\?\?=|\|\|=|\+=|-=)`;
  for (const file of walk('src').filter(f => f.endsWith('.ts'))) {
    const src = readFileSync(file, 'utf8');
    for (const m of src.matchAll(new RegExp(String.raw`\b(?:flags|f)\.([A-Za-z_]\w*)` + assign, 'g'))) names.add(m[1]!);
    for (const m of src.matchAll(new RegExp(String.raw`\b(?:flags|f)\[['"]([\w.-]+)['"]\]` + assign, 'g'))) names.add(m[1]!);
    for (const m of src.matchAll(/\[`([\w.]+?[._])\$\{[^`]*`\]\s*(?:=(?!=)|\?\?=|\+=)/g)) prefixes.add(m[1]!);
    for (const m of src.matchAll(/\[['"]([\w.]+\.)['"]\s*\+[^\]]*\]\s*(?:=(?!=)|\?\?=|\+=)/g)) prefixes.add(m[1]!);
    // flags[project + '_operating'] = id
    for (const m of src.matchAll(/\[\w+\s*\+\s*['"](_\w+)['"]\]\s*(?:=(?!=)|\?\?=|\+=)/g)) suffixes.add(m[1]!);
  }
  for (const crisis of content.crises) names.add(`crisis_${crisis.id}`);
  return { names, prefixes: [...prefixes], suffixes: [...suffixes] };
}

function variables(e: Expr, out: string[] = []): string[] {
  if (e.t === 'var') out.push(e.name);
  else if (e.t === 'not' || e.t === 'neg') variables(e.e, out);
  else if (e.t === 'bin') { variables(e.l, out); variables(e.r, out); }
  return out;
}

describe('ambient layer: gates', () => {
  const news = content.news.filter(n => AMBIENT.test(n.id));
  const notes = content.popups.filter(p => AMBIENT.test(p.id));
  const state = Game.newGame(content).state;
  const written = writtenFlags();
  const scenes = new Set(content.scenes.map(s => s.id));
  const crises = new Set(content.crises.map(c => c.id));
  const INDICES = ['approval', 'stability', 'col', 'education', 'infrastructure', 'output'];

  /** why a variable of a gate cannot be true in any game, or undefined when something writes it */
  function unknown(name: string): string | undefined {
    if (['chapter', 'turn', 'turnIndex', 'approval'].includes(name)) return undefined;
    const at = name.indexOf('@');
    if (at > 0) {
      const region = name.slice(at + 1);
      return INDICES.includes(name.slice(0, at)) && (region === 'all' || state.regions[region]) ? undefined : `no index or region '${name}'`;
    }
    const dot = name.indexOf('.');
    const head = dot > 0 ? name.slice(0, dot) : '';
    const rest = name.slice(dot + 1);
    if (head === 'flag') {
      return written.names.has(rest) || written.prefixes.some(p => rest.startsWith(p)) || written.suffixes.some(x => rest.endsWith(x)) ? undefined : `nothing writes flag '${rest}'`;
    }
    if (head === 'done') return scenes.has(rest) ? undefined : `no scene '${rest}'`;
    if (head === 'crisis') return crises.has(rest.split('.')[0]!) ? undefined : `no crisis '${rest}'`;
    if (head === 'compass') return rest in state.compass ? undefined : `no axis '${rest}'`;
    if (['opinion', 'loyalty', 'capacity', 'seats', 'suspicion'].includes(head)) return state.actors[rest] ? undefined : `no actor '${rest}'`;
    if (['relation', 'trade', 'aggressiveness'].includes(head)) return state.countries[rest] ? undefined : `no country '${rest}'`;
    return `unsupported variable '${name}'`;
  }

  it('the pass wrote items, each with a gate', () => {
    expect(news.length).toBeGreaterThan(80);
    expect(notes.length).toBeGreaterThan(50);
    for (const item of [...news, ...notes]) expect(item.when, item.id).toBeTruthy();
  });

  it('the scan of the repository finds the flags scenes and engine write', () => {
    for (const name of ['cartel_line', 'port_settlement', 'debt_second', 'files_outcome', 'celia_died', 'federation_preferences_cut_turn', 'crisis_cartel_war']) {
      expect(written.names.has(name), name).toBe(true);
    }
    for (const prefix of ['budget.', 'initiative.', 'vote.', 'constitution.', 'project.']) expect(written.prefixes, prefix).toContain(prefix);
  });

  it('every gate parses and reads only state that a scene, the engine or a crisis writes', () => {
    const problems: string[] = [];
    for (const item of [...news, ...notes]) {
      let expr: Expr;
      try { expr = parseExpr(item.when!); } catch (e) { problems.push(`${item.id}: ${(e as Error).message}`); continue; }
      for (const name of variables(expr)) {
        const why = unknown(name);
        if (why) problems.push(`${item.id}: ${why}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('every news item of the pass is listed at its own turn or is untimed, and names a known paper', () => {
    const listed = new Map<string, string[]>();
    for (const ch of content.chapters) for (const t of ch.turns) for (const ref of t.news) listed.set(ref.id, [...(listed.get(ref.id) ?? []), `${ch.id}.${t.turn}`]);
    for (const item of news) {
      expect(content.papers.some(p => p.id === item.paper), item.id).toBe(true);
      if (item.id.startsWith('nx-')) expect(listed.has(item.id), item.id).toBe(false);
      else expect(listed.get(item.id)?.some(inRange), item.id).toBe(true);
    }
  });
});

interface Shown { at: string; news: string[]; notes: string[] }

/** Plays a whole term and records what each turn showed: the notes on the map and the edition printed at its end. */
function shown(route: Route): Shown[] {
  const turns: Shown[] = [];
  const setup = (game: Game) => {
    route.setup?.(game);
    const collect = game.collectEdition.bind(game);
    game.collectEdition = () => {
      const at = `${game.state.chapter}.${game.state.turn}`;
      const notes = [...game.state.activePopups];
      const edition = collect();
      turns.push({ at, news: edition.papers.flatMap(p => p.items.map(i => i.id)), notes });
      return edition;
    };
  };
  runRoute({ ...route, setup });
  return turns;
}

const stand = { 'term-nomination': [/seek the popular movement/i, /file the popular movement/i], 'term-campaign': [/continue with the public appearances/i] };
/** A hard line: no deals for the budget, no levers at the port, the cartels struck, both powers and the Front refused. */
const hardLine: Route = {
  strike: 'refuse',
  budget: { first: { planning: 'cut', chief_of_staff: 'cut' } },
  picks: {
    ...stand, 'p1-panorama': [/i'm ready to decide/i, /no political appointments/i], 'term-port': [/independent shortlist/i],
    'term-budget-bargain': [/keep the money in the national programme/i],
    'party-nf-solano': [/you'll have my answer/i, /i'll be plain/i],
    'term-cartel-truce': [/here is the government's line/i, /move now/i],
    'power-pryce-return': [/here is kunasai's position/i, /not on the agenda/i],
    'power-sadrah-port': [/tell me what you are asking/i, /not for lease/i],
    'term-dry-river': [/someone has crossed the river/i, /follow them across/i],
  },
};

describe('ambient layer: what a term shows', () => {
  const pick = (name: string) => governments().find(g => g.name.startsWith(name))!.route;
  const routes: Record<string, Route> = {
    'default (harness defaults)': pick('G19'), 'quiet services': pick('G1 '), 'market line': pick('G2 '), 'state-led line': pick('G3 '), 'hard line': hardLine,
  };
  const foreign = new Set(content.news.filter(n => n.foreign).map(n => n.id));
  const played = Object.entries(routes).map(([name, route]) => ({ name, turns: shown(route) }));
  if (process.env.AMBIENT_OUT) writeFileSync(process.env.AMBIENT_OUT, JSON.stringify(played.map(p => ({ ...p, turns: p.turns.map(t => ({ ...t, foreign: t.news.filter(id => foreign.has(id)) })) })), null, 1));

  for (const { name, turns } of played) {
    it(`${name}: four to eight news items, two notes or more and one foreign item on every turn from 3.2 to 8.2`, () => {
      const reached = turns.filter(t => inRange(t.at));
      expect(reached.length).toBeGreaterThan(3);
      const problems: string[] = [];
      for (const t of reached) {
        const abroad = t.news.filter(id => foreign.has(id));
        if (t.news.length < 4 || t.news.length > 8) problems.push(`${t.at}: ${t.news.length} news items (${t.news.join(', ')})`);
        if (t.notes.length < 2) problems.push(`${t.at}: ${t.notes.length} notes (${t.notes.join(', ')})`);
        if (abroad.length !== 1) problems.push(`${t.at}: ${abroad.length} foreign items (${abroad.join(', ')})`);
      }
      expect(problems).toEqual([]);
    });

    it(`${name}: no item is shown twice`, () => {
      for (const kind of ['news', 'notes'] as const) {
        const all = turns.flatMap(t => t[kind]);
        expect(all.filter((id, i) => all.indexOf(id) !== i), kind).toEqual([]);
      }
    });
  }

  it('the routes differ: any two of them see different papers and notes', () => {
    const sets = played.map(p => new Set(p.turns.filter(t => inRange(t.at)).flatMap(t => [...t.news, ...t.notes])));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const apart = [...sets[i]!].filter(id => !sets[j]!.has(id)).length + [...sets[j]!].filter(id => !sets[i]!.has(id)).length;
        expect(apart, `${played[i]!.name} / ${played[j]!.name}`).toBeGreaterThanOrEqual(8);
      }
    }
    const all = new Set(sets.flatMap(s => [...s]));
    expect(all.size).toBeGreaterThan(Math.max(...sets.map(s => s.size)) * 1.25);
  });
});
