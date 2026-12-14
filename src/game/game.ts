// Game controller: turn flow, scene availability, newspapers, pop-ups, free actions. No DOM.
import { delegate, pendingOrders } from './delegation';
import { evaluateCrises } from '../core/crisis';
import { applyEffects, canAfford, pay } from '../core/effects';
import { normId, resolveCountry, resolveRegion } from '../core/ids';
import { domesticRegions, test } from '../core/query';
import { TUNING } from '../core/tuning';
import { simulateTurn } from '../core/turn';
import type { GameState } from '../core/types';
import { createState, STATE_VERSION } from '../core/world';import type { ChapterDef, ContentBundle, FreeAction, NewsItem, Paper, Popup, TurnDef } from '../content/schema';
import { SceneRunner, type RunnerOptions } from '../scene/runner';
import { budgetTurn } from './politics';
import { activateMandates, advanceTermRecords, applyServiceForms, applyForumAnswer, initializeTerm, recordCeiling, recordTermDecision, resolveElection, resolveRunoff, returnBudgetVote, withProgrammeStartCost } from './term';
import { electionRead } from './election';
import { finishStoryEncounter, prepareStoryTurn, recordStoryCrises, termEpilogue } from './term-story';
import { withActingMinisters } from './acting';
import { cabinetAfterChoice, closeCabinetList } from './cabinet';
import { staffTurn } from './staff';
import { meetingPostsFor, ticketReaction } from './social';
import type { Scene } from '../scene/types';

export interface Edition {
  dateLabel: string;
  papers: { paper: Paper; items: NewsItem[] }[];
}

export function makeEdition(dateLabel: string, publications: Paper[], items: NewsItem[]): Edition {
  const papers = publications
    .map((paper) => ({ paper, items: items.filter(item => item.paper === paper.id).sort((a, b) => a.priority - b.priority) }))
    .filter(entry => entry.items.length > 0);
  const unknown = items.filter(item => !publications.some(paper => paper.id === item.paper));
  if (unknown.length) papers.push({ paper: { id: 'wire', name: 'Wire Services', slant: '', tagline: '' }, items: unknown });
  return { dateLabel, papers };
}

export interface EndTurnResult {
  edition: Edition;
  firedCrises: string[];
  ended: boolean;
}

export interface FreeActionView {
  action: FreeAction;
  available: boolean;
  affordable: boolean;
  cooldown: number;
}

export class Game {
  constructor(
    readonly content: ContentBundle,
    public state: GameState,
  ) {}

  static newGame(content: ContentBundle): Game {
    const g = new Game(content, createState(content.world));
    const first = content.chapters[0];
    if (first && !content.world.start?.chapter) g.state.chapter = first.id;
    if (g.fullTerm) initializeTerm(g.state);
    g.startTurn();
    return g;
  }

  static fromState(content: ContentBundle, state: GameState): Game {
    if (state.version !== STATE_VERSION) throw new Error('Incompatible save');
    state.activePopups ??= [];
    // Saves from the previous opening can already be past the address.
    if (state.completedScenes.includes('p1-inauguration') && !state.completedScenes.includes('p1-tutorial')) {
      state.completedScenes.push('p1-tutorial');
      state.flags.seen_tutorial = state.flags.tutorial_done = true;
    }
    const game = new Game(content, state);
    if (game.fullTerm) initializeTerm(state);
    game.syncSceneReactions();
    return game;
  }

  // ---------------------------------------------------------------- structure

  get fullTerm(): boolean {
    return this.content.chapters.some(chapter => chapter.id === 8);
  }

  chapterDef(chapter = this.state.chapter): ChapterDef | undefined {
    return this.content.chapters.find((c) => c.id === chapter);
  }

  turnDef(): TurnDef | undefined {
    return this.chapterDef()?.turns.find((t) => t.turn === this.state.turn);
  }

  scene(id: string): Scene | undefined {
    return this.content.scenes.find((s) => s.id === id);
  }

  private crisisForScene(id: string) {
    return this.content.crises.find((c) => c.scene === id);
  }

  isAvailable(sc: Scene): boolean {
    const s = this.state;
    if (s.ended || s.completedScenes.includes(sc.id)) return false;
    if (this.fullTerm && s.flags.term_ending) return sc.id === termEpilogue(String(s.flags.term_ending));
    // unlocked by a `→ scene:<id>` jump from a finished scene: available now, played from the map
    if (s.flags[`unlocked.${sc.id}`]) return test(s, sc.meta.when, { sceneId: sc.id });
    const td = this.turnDef();
    if (td?.closing === sc.id) {
      // closing scene: only once every other scene of the turn has been played
      const others = this.content.scenes.filter((o) => o.id !== sc.id && (!this.fullTerm || this.isRequired(o)) && this.isAvailable(o));
      return others.length === 0 && test(s, sc.meta.when, { sceneId: sc.id });
    }
    if (this.isClosingElsewhere(sc.id)) return false;
    const listed = td?.scenes.includes(sc.id) ?? false;
    const crisis = this.crisisForScene(sc.id);
    if (crisis && !s.crisis[crisis.id]?.fired) return false;
    if (!listed && !crisis) {
      if (this.fullTerm && sc.meta.extra.scheduled === true) return false;
      if (sc.meta.chapter !== undefined && sc.meta.chapter !== s.chapter) return false;
      if (sc.meta.turn !== undefined && sc.meta.turn > s.turn) return false;
      if (sc.meta.chapter === undefined && sc.meta.turn === undefined && sc.meta.kind !== 'crisis' && !sc.meta.when) return false;
    }
    if (!test(s, sc.meta.when, { sceneId: sc.id })) return false;
    // part of another scene's meeting (`follows`): no stop of its own on the map while that meeting is still to be held
    return !this.hostsOf(sc).some((host) => this.hostPending(sc, host));
  }

  /** The meetings a scene belongs to: front matter `follows: <scene id>` or a list of ids. Such a scene plays straight
   *  after the meeting it names, with no marker of its own, when both are open in the same turn (merge by meeting:
   *  the same people at the same point of the story, whatever the topic). When the meeting is not on the calendar it
   *  stands alone as before. */
  hostsOf(sc: Scene): string[] {
    const follows = sc.meta.extra.follows;
    return Array.isArray(follows) ? follows.map(String) : typeof follows === 'string' ? [follows] : [];
  }

  /** A required scene is never hidden behind an optional meeting: skipping the meeting must not skip it. */
  private hostPending(guest: Scene, hostId: string): boolean {
    const host = this.scene(hostId);
    return !!host && host.id !== guest.id && (this.isRequired(host) || !this.isRequired(guest)) && this.isAvailable(host);
  }

  /** What plays next in the meeting just held: the first open scene that follows one of the scenes played in it. */
  followUp(played: string[]): Scene | undefined {
    return this.availableScenes().find((sc) => !played.includes(sc.id) && !this.isLocked(sc) && this.hostsOf(sc).some((host) => played.includes(host)));
  }

  /** a scene used as `closing` of some turn is never offered as an ordinary scene */
  private isClosingElsewhere(id: string): boolean {
    return this.content.chapters.some((c) => c.turns.some((t) => t.closing === id));
  }

  isClosing(sc: Scene): boolean {
    return this.turnDef()?.closing === sc.id;
  }

  isRequired(sc: Scene): boolean {
    if (this.isClosing(sc)) return true;
    return sc.meta.required ?? TUNING.requiredKinds.includes(sc.meta.kind);
  }

  /** Scenes playable now, ordered: forced-order scenes first, then required, then the rest. */
  availableScenes(): Scene[] {
    const list = this.content.scenes.filter((s) => this.isAvailable(s));
    const key = (s: Scene) => [s.meta.order ?? 999, this.isRequired(s) ? 0 : 1] as const;
    return list.sort((a, b) => {
      const ka = key(a);
      const kb = key(b);
      return ka[0] - kb[0] || ka[1] - kb[1];
    });
  }

  /** The scene that must be played before anything else (lowest `order`), if any. */
  forcedScene(): Scene | undefined {
    return this.availableScenes().find((s) => s.meta.order !== undefined);
  }

  isLocked(sc: Scene): boolean {
    const f = this.forcedScene();
    return !!f && f.id !== sc.id;
  }

  pendingRequired(): Scene[] {
    const pending = this.availableScenes().filter((s) => this.isRequired(s));
    const closing = this.turnDef()?.closing;
    if (closing && pending.length === 0 && this.scene(closing) && !this.state.completedScenes.includes(closing)) {
      // closing scene not yet unlocked (optional scenes remain) still blocks the end of the turn
      return [this.scene(closing)!];
    }
    return pending;
  }

  canEndTurn(): boolean {
    return !this.state.ended && this.pendingRequired().length === 0;
  }

  // ---------------------------------------------------------------- scenes

  startScene(id: string, opts: RunnerOptions = {}): SceneRunner {
    const sc = this.scene(id);
    if (!sc) throw new Error(`Unknown scene ${id}`);
    // ministers who have left: their lines go to the acting officeholders (src/game/acting.ts)
    const played = withActingMinisters(sc, this.state);
    // a minister's instructions: each programme started carries the one-time start cost (R4)
    // the cabinet list is closed, and a late switch applied, by the engine at the choice that asks for it (src/game/cabinet.ts)
    const options: RunnerOptions = { ...opts, afterChoice: state => { opts.afterChoice?.(state); cabinetAfterChoice(state); } };
    return new SceneRunner(this.fullTerm && id.startsWith('term-mandate-') ? withProgrammeStartCost(played) : played, this.state, options);
  }

  /** Mark a scene played. A chained `→ scene:<id>` is not auto-played: it becomes available on the map. */
  completeScene(id: string, nextScene?: string): void {
    if (this.state.completedScenes.includes(id)) return;
    if (nextScene && this.scene(nextScene)) this.state.flags[`unlocked.${nextScene}`] = true;
    if (!this.state.completedScenes.includes(id)) this.state.completedScenes.push(id);
    // DATA-SCHEMAS: seen_<scene_id_with_underscores>
    this.state.flags[`seen_${id.replace(/-/g, '_')}`] = true;
    this.syncSceneReactions(id);
    if (!this.fullTerm) return;
    recordTermDecision(this.state, id);
    finishStoryEncounter(this.state, id);
    const flags = this.state.flags;
    if (id === 'term-budget-vote') {
      // no vote: the existing authority stands (flat) until the deferred vote returns with the first results
      const margin = flags['vote.term_budget.margin'];
      if (typeof margin === 'number') recordCeiling(this.state, margin + 50);
      else { flags.budget_outcome = 'flat'; flags.budget_ceiling = 0; }
    }
    if (id === 'term-results') returnBudgetVote(this.state, this.content);
    if (id === 'term-first-allocation' || id === 'term-midterm-allocation' || id === 'term-final-allocation' || id.startsWith('term-mandate-')) {
      activateMandates(this.state, this.content);
      // who pays for Health and Education, when a sitting changed it
      if (id.startsWith('term-mandate-')) applyServiceForms(this.state, this.content);
    }
    if (id === 'term-election' || id === 'term-last-afternoon') {
      resolveElection(this.state);
    }
    if (id === 'term-runoff') resolveRunoff(this.state);
    if (id === 'term-forum') applyForumAnswer(this.state);
    // a filing whose list was never opened is closed as promised (src/game/cabinet.ts)
    if (id === 'term-nomination') closeCabinetList(this.state);
    // the read follows the ticket she filed, and is written whenever the term has ended (also early) for the epilogue
    if (id === 'term-nomination' || (flags.term_ending && !flags['record.read_final'])) {
      electionRead(this.state);
      if (flags.term_ending) flags['record.read_final'] = true;
    }
    if (flags.term_ending && id === termEpilogue(String(flags.term_ending))) this.state.ended = true;
    this.publishMeeting(id);
  }

  private publishMeeting(scene: string): void {
    const s = this.state;
    const ids = this.content.news.filter(item => item.afterScene === scene &&
      (item.chapter === undefined || item.chapter === s.chapter) && (item.turn === undefined || item.turn === s.turn) &&
      !s.printedNews.includes(item.id) && test(s, item.when)).map(item => item.id);
    const posts = meetingPostsFor(scene, s);
    if (!ids.length && !posts.length) return;
    const slot = s.chapter + '.' + s.turn;
    const history = s.socialIssues ??= [];
    if (!history.length && s.lastIssue && s.lastIssue.slot !== slot) {
      history.push({ ...s.lastIssue, recruited: s.flags['cabinet.communications'] === 'celebrity' });
    }
    let issue = history.find(entry => entry.slot === slot);
    if (!issue) {
      issue = { slot, dateLabel: s.dateLabel, ids: [], recruited: false, developing: true };
      history.push(issue);
    }
    (issue.updates ??= []).unshift({ posts, articles: ids });
    if (ids.length) {
      issue.ids.unshift(...ids);
      issue.ticketPost ??= ticketReaction(ids, s.flags);
      s.printedNews.push(...ids);
      s.lastIssue = { slot, dateLabel: s.dateLabel, ids: [...issue.ids] };
    }
  }

  // ---------------------------------------------------------------- turn flow

  /** Prepare the current turn: date label, pop-ups. Called on new game and after each end turn. */
  startTurn(): void {
    const td = this.turnDef();
    if (this.fullTerm) {
      advanceTermRecords(this.state);
      prepareStoryTurn(this.state);
      // what the Chief of Staff's office and Intelligence can see before the rest of the government (staff.ts, BAL-03)
      staffTurn(this.state, this.content);
    }
    if (td) this.state.dateLabel = td.date;
    else if (!this.state.dateLabel) this.state.dateLabel = `Chapter ${this.state.chapter} · Turn ${this.state.turn}`;
    this.state.activePopups = this.selectPopups().map((p) => p.id);
    for (const id of this.state.activePopups) if (!this.state.shownPopups.includes(id)) this.state.shownPopups.push(id);
    this.state.popupQueue = [];
  }

  popup(id: string): Popup | undefined {
    return this.content.popups.find((p) => p.id === id);
  }

  /** Player opened a readable: remember it and set its optional flags. */
  readPopup(id: string): Popup | undefined {
    const p = this.popup(id);
    if (!p) return undefined;
    this.state.flags[`read.${id}`] = true;
    for (const [k, v] of Object.entries(p.flags ?? {})) this.state.flags[k] = v;
    return p;
  }

  isRead(id: string): boolean {
    return this.state.flags[`read.${id}`] === true;
  }

  activePopups(): Popup[] {
    return this.state.activePopups.map((id) => this.popup(id)).filter((p): p is Popup => !!p);
  }

  /** Resolve same-turn reactions only once the triggering choices have been made.
   * Older saves may already have a default reaction queued before the speech. */
  private syncSceneReactions(sceneId?: string) {
    const s = this.state;
    for (const p of this.content.popups) {
      if (!p.afterScene || (sceneId && p.afterScene !== sceneId) || p.chapter !== s.chapter || p.turn !== s.turn) continue;
      if (s.completedScenes.includes(p.afterScene) && test(s, p.when)) {
        if (!s.activePopups.includes(p.id)) s.activePopups.push(p.id);
        if (!s.shownPopups.includes(p.id)) s.shownPopups.push(p.id);
      } else if (s.activePopups.includes(p.id)) {
        s.activePopups = s.activePopups.filter(id => id !== p.id);
        if (!this.isRead(p.id)) s.shownPopups = s.shownPopups.filter(id => id !== p.id);
      }
    }
  }

  private selectPopups(): Popup[] {
    const s = this.state;
    const listed = new Set(this.turnDef()?.popups ?? []);
    const queued = new Set(s.popupQueue);
    return this.content.popups.filter((p) => {
      if (p.afterScene) return false;
      if (!p.repeat && s.shownPopups.includes(p.id)) return false;
      const timed = p.chapter !== undefined || p.turn !== undefined;
      const timeOk = (p.chapter === undefined || p.chapter === s.chapter) && (p.turn === undefined || p.turn === s.turn);
      const eligible = queued.has(p.id) || listed.has(p.id) || (timed ? timeOk : !!p.when);
      return eligible && test(s, p.when);
    });
  }

  /** Newspaper items for the turn that is ending. Marks them printed. */
  collectEdition(): Edition {
    const s = this.state;
    const slot = s.chapter + '.' + s.turn;
    const existing = s.socialIssues?.find(entry => entry.slot === slot);
    const chosen: NewsItem[] = [];
    const add = (it: NewsItem | undefined) => {
      if (it && !chosen.includes(it)) chosen.push(it);
    };
    if (existing?.developing) {
      for (const id of existing.ids) add(this.content.news.find(item => item.id === id));
    }
    const find = (ref: { paper?: string; id: string }) =>
      this.content.news.find((n) => n.id === ref.id && (!ref.paper || n.paper === normId(ref.paper))) ??
      this.content.news.find((n) => n.id === ref.id);
    for (const ref of s.newsQueue) {
      const it = find(ref);
      if (it && test(s, it.when)) add(it);
    }
    for (const ref of this.turnDef()?.news ?? []) {
      const it = find(ref);
      if (it && (it.repeat || !s.printedNews.includes(it.id)) && test(s, it.when)) add(it);
    }
    // an item listed in the calendar prints only at its listed slot, whatever slot its own front matter carries
    const listedAnywhere = new Set(this.content.chapters.flatMap((c) => c.turns.flatMap((t) => (t.news ?? []).map((ref) => (typeof ref === 'string' ? ref : ref.id)))));
    for (const it of this.content.news) {
      if (it.queuedOnly || listedAnywhere.has(it.id)) continue;
      if (!it.repeat && s.printedNews.includes(it.id)) continue;
      const timed = it.chapter !== undefined || it.turn !== undefined;
      if (timed) {
        if (it.chapter !== undefined && it.chapter !== s.chapter) continue;
        if (it.turn !== undefined && it.turn !== s.turn) continue;
      } else if (!it.when) continue;
      if (test(s, it.when)) add(it);
    }
    s.newsQueue = [];
    for (const it of chosen) if (!s.printedNews.includes(it.id)) s.printedNews.push(it.id);
    const issue = { slot, dateLabel: s.dateLabel, ids: chosen.map(it => it.id) };
    if (chosen.length) s.lastIssue = issue;
    // The calendar includes weeks with no papers. Social still publishes on those dates.
    if (this.fullTerm && (!existing || existing.developing)) {
      const closed = { ...issue, ids: [...issue.ids], recruited: s.flags['cabinet.communications'] === 'celebrity',
        ticketPost: existing?.ticketPost ?? ticketReaction(issue.ids, s.flags) };
      if (existing) Object.assign(existing, closed, { developing: false });
      else (s.socialIssues ??= []).push(closed);
    }
    return makeEdition(s.dateLabel, this.content.papers, chosen);
  }

  /** Decisions that expire on the current date, also previewed by the calendar. */
  unattendedOrders() {
    return this.fullTerm && this.state.chapter >= 4 && !this.state.flags.term_ending
      ? pendingOrders(this.state, this.availableScenes()) : [];
  }

  endTurn(): EndTurnResult {
    for (const order of this.unattendedOrders()) {
      delegate(this.state, order.id);
      this.publishMeeting('delegated.' + order.id);
    }
    const edition = this.collectEdition();
    simulateTurn(this.state);
    budgetTurn(this.state, this.content.ministries, this.fullTerm);
    const firedCrises = evaluateCrises(this.state, this.content.crises);
    if (this.fullTerm) recordStoryCrises(this.state, firedCrises);
    this.advance();
    if (!this.state.ended) this.startTurn();
    return { edition, firedCrises, ended: this.state.ended };
  }

  private advance(): void {
    const s = this.state;
    s.turnIndex++;
    const ch = this.chapterDef();
    const upcoming = ch?.turns.find(t => t.turn > s.turn);
    if (upcoming) {
      s.turn = upcoming.turn;
      return;
    }
    // chapters without turns are unwritten (todo): the story stops there for now
    const next = this.content.chapters.find((c) => c.id > s.chapter);
    if (next && next.turns.length) {
      s.chapter = next.id;
      s.turn = Math.min(...next.turns.map((t) => t.turn));
    } else {
      s.ended = true;
    }
  }

  // ---------------------------------------------------------------- free actions

  freeActions(): FreeActionView[] {
    return this.content.freeActions
      .filter((a) => test(this.state, a.when))
      .map((a) => {
        const cooldown = this.state.cooldowns[a.id] ?? 0;
        const affordable = canAfford(this.state, a.cost);
        return { action: a, affordable, cooldown, available: affordable && cooldown === 0 && !this.state.ended };
      });
  }

  validTargets(a: FreeAction, geometryIds: { regions: string[]; countries: string[] }): string[] {
    const domestic = domesticRegions(this.state);
    const regions = geometryIds.regions.filter(id => domestic.some(region => region.id === resolveRegion(this.state, id)));
    const countries = geometryIds.countries.filter((id) => !!resolveCountry(this.state, id));
    if (a.targets === 'regions') return regions;
    if (a.targets === 'countries') return countries;
    if (a.targets === 'any') return [...regions, ...countries];
    return a.targets.filter(id => domestic.some(region => region.id === resolveRegion(this.state, id)) || resolveCountry(this.state, id));
  }

  /** Perform a free action. Returns the result text (no numbers) or null if not possible. */
  doFreeAction(id: string, target?: string): { text: string; scene?: string } | null {
    const view = this.freeActions().find((v) => v.action.id === id);
    if (!view || !view.available) return null;
    const a = view.action;
    if (a.targeted && !target) return null;
    if (target && this.state.flags.tekoku_external_jurisdiction && resolveRegion(this.state, target) === 'tekoku') return null;
    pay(this.state, a.cost);
    applyEffects(this.state, a.effects, { target, vars: target ? { target } : undefined });
    if (a.cooldown > 0) this.state.cooldowns[a.id] = a.cooldown;
    this.state.freeActionsUsed[a.id] = (this.state.freeActionsUsed[a.id] ?? 0) + 1;
    const tname = target ? (this.state.regions[target]?.name ?? this.state.countries[target]?.name ?? target) : '';
    const text = (a.result ?? `${a.label}${tname ? ` — ${tname}` : ''}.`).replace(/\{target\}/g, tname);
    return { text, scene: a.scene };
  }
}
