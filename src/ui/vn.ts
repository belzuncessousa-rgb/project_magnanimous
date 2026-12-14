// VN MODE: dimmed map, centre text column, portraits left/right, choice buttons. No numeric feedback.
import { resolveActor } from '../core/ids';
import type { GameState } from '../core/types';
import type { ChoiceOption, SceneRunner } from '../scene/runner';
import type { Prose } from '../scene/types';
import { clear, h, inlineMd, wait } from './dom';
import { costText } from './format';
import { dialoguePortraitPose, resolveDialogueStage, stagePortraitSources, type DialoguePose } from './dialogue-stage';
import { avatarPortraitStems, loadPortrait } from './portraits';
import { attachScrollBall } from './scroll-ball';
import { SEATED_SCALE } from './portrait-scale';
import type { Place } from './places';
import { ScenePeople } from './scene-people';
import { sound } from './audio';

export interface VNHooks {
  /** `[open: …]` / `[vote: …]` tokens: show the screen, resolve when done */
  onUi?: (action: string, arg: string) => Promise<void>;
  /** tutorial highlights for the block on screen ([] clears) */
  onHighlight?: (ids: string[]) => void;
  onSpeaker?: (id: string) => void;
  /** costs are hidden until the tutorial is done, then shown as a tooltip */
  showCosts?: () => boolean;
}

export interface VNOptions {
  places?: Place[];
  transitions: boolean;
  /** Player character id (usually off-screen). */
  playerId: string;
}

interface Who {
  id?: string;
  name: string;
  portrait?: string;
}

function costLabel(o: ChoiceOption): string {
  return costText(o.choice.cost);
}

export class VNView {
  readonly el: HTMLElement;
  private log: HTMLElement;
  private choices: HTMLElement;
  private left: HTMLElement;
  private right: HTMLElement;
  private titleEl: HTMLElement;
  private advanceResolve: (() => void) | null = null;
  private people: ScenePeople;
  private roster = h('div', { class: 'vn-roster', 'aria-label': 'In the room' });
  private present = new Set<string>();
  private background: HTMLElement;
  private roomLabel: HTMLElement;
  private latest: HTMLButtonElement;
  private topbar: HTMLElement;
  private followLog = true;
  private finishReveal: (() => void) | null = null;

  constructor(
    private state: () => GameState,
    private opts: VNOptions,
    private hooks: VNHooks = {},
  ) {
    this.people = new ScenePeople(this.state, opts.places);
    this.titleEl = h('div', { class: 'vn-title' });
    this.log = h('div', { class: 'vn-log', 'aria-live': 'polite' });
    this.choices = h('div', { class: 'vn-choices' });
    this.left = h('div', { class: 'portrait portrait-left' });
    this.right = h('div', { class: 'portrait portrait-right' });
    this.background = h('div', { class: 'vn-background', 'aria-hidden': 'true' });
    this.roomLabel = h('div', { class: 'vn-room-label' });
    this.latest = h('button', { class: 'vn-latest', hidden: true, onclick: () => { this.followLog = true; this.latest.hidden = true; this.scrollToEnd(); } }, 'Return to latest ↓');
    this.topbar = h('div', { class: 'vn-topbar' }, h('span', { class: 'vn-wordmark' }, h('img', { src: 'identity/kunasai-mark.svg', alt: '' }), 'KUNASAI'), h('span', { class: 'vn-date' }));
    this.log.append(this.choices);
    this.log.tabIndex = 0;
    const column = h('div', { class: 'vn-column paper' }, this.roomLabel, this.titleEl, this.latest, this.roster, this.log);
    this.el = h('div', { class: 'vn', hidden: true }, this.background, this.topbar, this.left, column, this.right, this.people.card);
    attachScrollBall(this.log, column);
    this.log.addEventListener('scroll', () => {
      this.people.close();
      this.followLog = this.log.scrollHeight - this.log.clientHeight - this.log.scrollTop < 48;
      this.latest.hidden = this.followLog;
    }, { passive: true });
    // the choice list grows/shrinks below the log: keep the newest block in view
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => this.scrollToEnd()).observe(this.log);
    column.addEventListener('click', (ev) => {
      if ((ev.target as Element).closest('button') || window.getSelection()?.toString()) return;
      this.advance();
    });
    window.addEventListener('keydown', (ev) => {
      if (!this.el.hidden && ev.key === 'Escape') this.people.close();
      if (this.el.hidden || ev.repeat || ev.ctrlKey || ev.altKey || ev.metaKey) return;
      if (document.querySelector('.screen-overlay.open, .modal.open, .newspaper.open')) return;
      if ((ev.target as Element | null)?.closest('input, textarea, select, [contenteditable=true]')) return;
      if (ev.key === ' ' || ev.key === 'Enter') {
        if (this.advanceResolve || this.finishReveal) {
          ev.preventDefault();
          this.advance();
        }
      } else if (/^[1-9]$/.test(ev.key)) {
        const btn = this.choices.querySelectorAll<HTMLButtonElement>('button.choice')[Number(ev.key) - 1];
        if (btn && !btn.disabled) { ev.preventDefault(); btn.click(); }
      }
    });
  }

  setOptions(o: Partial<VNOptions>) {
    Object.assign(this.opts, o);
  }

  private scrollToEnd() {
    if (this.followLog) this.log.scrollTop = this.log.scrollHeight;
    this.log.classList.toggle('overflow', this.log.scrollHeight > this.log.clientHeight + 4);
  }

  private advance() {
    if (this.finishReveal) { this.finishReveal(); return; }
    const r = this.advanceResolve;
    this.advanceResolve = null;
    r?.();
  }

  private who(name: string | undefined): Who {
    const st = this.state();
    if (!name) {
      const p = st.actors[this.opts.playerId];
      return { id: this.opts.playerId, name: p?.name ?? 'Lara Vento', portrait: p?.portrait ?? this.opts.playerId };
    }
    const id = resolveActor(st, name);
    const a = id ? st.actors[id] : undefined;
    return { id, name: a?.name ?? name, portrait: a?.portrait ?? id };
  }

  private renderPortrait(slot: HTMLElement, who: Who | null, pose: DialoguePose) {
    const key = who ? [who.id ?? who.name, who.portrait, pose].join('/') : '';
    if (slot.dataset.who === key) return;
    slot.dataset.who = key;
    slot.dataset.pose = pose;
    clear(slot);
    if (!who) return;
    const caption = h('figcaption', {}, who.name);
    const actor = who.id && this.state().actors[who.id];
    if (actor) this.people.bind(caption, actor);
    const fig = h('figure', { class: 'portrait-frame', hidden: true }, h('div', { class: 'silhouette' }), caption);
    if (who.portrait) {
      const img = h('img', { alt: '' });
      const right = slot === this.right;
      const sources = stagePortraitSources(who.portrait, pose, right);
      fig.querySelector('.silhouette')!.append(img);
      loadPortrait(img, sources.map(source => source.stem), (i) => {
        const source = sources[i]!;
        if (fig.parentElement !== slot) return;
        fig.hidden = false;
        slot.dataset.pose = source.pose ?? pose;
        img.classList.toggle('mirror-inward', right && !source.stem.endsWith('-right'));
        const scale = SEATED_SCALE[source.stem] ?? SEATED_SCALE[source.stem.replace(/-right$/, '')];
        if (source.pose === 'seated' && scale) img.style.setProperty('--fig-scale', String(scale));
        fig.classList.add(source.pose ? 'has-master' : 'has-img');
      });
    }
    slot.append(fig);
  }

  private stage(runner: SceneRunner) {
    const meta = runner.scene.meta;
    const visible = (id: string) => this.present.has(id) && !!this.state().actors[id]?.portrait;
    const st = resolveDialogueStage({ ...meta, portraits: meta.portraits.filter(visible) }, this.opts.playerId, runner.currentBeat);
    const supporting = meta.extra.supportingPortraits;
    if (Array.isArray(supporting)) st.supporting.push(...supporting.map(String).filter(visible));
    const cast = st.cast.map(x => this.who(x));
    const rosterKey = [...st.cast, '/', ...st.supporting].join(',');
    if (this.roster.dataset.cast !== rosterKey) {
      this.roster.dataset.cast = rosterKey;
      this.roster.replaceChildren();
      const rails = ['left', 'right'].map(side => h('div', { class: 'vn-cast-rail rail-' + side }));
      const supporting = [...new Set(st.supporting)].filter(id => !st.cast.includes(id));
      for (const [index, id] of supporting.entries()) {
        const actor = this.state().actors[id];
        if (!actor?.portrait) continue;
        const chip = h('span', { class: 'vn-cast-chip', 'aria-label': actor.name, hidden: true });
        const img = h('img', { alt: '' });
        chip.append(h('span', { class: 'vn-cast-face' }, img), h('span', { class: 'portrait-name' }, actor.name));
        this.people.bind(chip, actor);
        chip.style.order = String(index);
        rails[index % 2 === 0 ? 1 : 0]!.append(chip);
        loadPortrait(img, avatarPortraitStems(actor.portrait), () => { chip.hidden = false; });
      }
      for (const rail of rails) {
        rail.style.setProperty('--rail-count', String(Math.max(1, rail.childElementCount)));
        this.roster.append(rail);
      }
    }
    this.el.dataset.room = st.background;
    this.el.dataset.pose = st.pose;
    this.roomLabel.textContent = st.label;
    this.roomLabel.hidden = !st.label || st.label.toLowerCase() === this.titleEl.textContent?.toLowerCase();
    this.el.classList.toggle('vn-tutorial', runner.scene.id === 'p1-tutorial');
    this.topbar.hidden = runner.scene.id === 'p1-tutorial';
    this.topbar.querySelector('.vn-date')!.textContent = this.state().dateLabel;
    const slots = [this.left, this.right];
    slots.forEach((slot, index) => {
      const person = cast[index];
      const pose = dialoguePortraitPose(runner.scene.id, runner.currentBeat, person?.id, st.pose);
      this.renderPortrait(slot, person ?? null, pose);
    });
    const environment = st.showEnvironment ? st.background : '';
    if (this.background.dataset.environment === environment) return;
    this.background.dataset.environment = environment;
    clear(this.background);
    this.el.classList.remove('has-environment');
    if (st.showEnvironment) {
      const bg = h('img', { alt: '' });
      bg.addEventListener('load', () => {
        if (bg.parentElement === this.background) this.el.classList.add('has-environment');
      });
      bg.addEventListener('error', () => bg.remove());
      this.background.append(bg);
      bg.src = `backgrounds/${st.background}.webp`;
    }
  }

  private block(p: Prose): HTMLElement {
    if (p.role === 'speech') {
      const w = this.who(p.speaker);
      if (w.id && w.id !== this.opts.playerId) this.hooks.onSpeaker?.(w.id);
      const key = w.id ?? w.name;
      return h('div', { class: `blk speech${w.id === this.opts.playerId ? ' speech-player' : ''}`, 'data-speaker': key, style: `--speaker-color: ${speakerColor(key)}` },
        h('div', { class: 'speaker' }, w.name),
        h('div', { class: 'text', html: inlineMd(p.text) }));
    }
    return h('div', { class: `blk ${p.role}`, html: inlineMd(p.text) });
  }

  private async appendBlock(el: HTMLElement) {
    for (const old of this.log.querySelectorAll('.blk.current')) old.classList.remove('current');
    // G-13: adjacent speech by the same person forms one run — one name, one binder bar. Any other block between
    // (narration, thought, choice echo, a different speaker) ends the run; text and reveal boundaries are unchanged.
    const prev = this.choices.previousElementSibling as HTMLElement | null;
    if (el.classList.contains('speech') && prev?.classList.contains('speech') && prev.dataset.speaker === el.dataset.speaker) {
      el.classList.add('speech-cont');
      prev.classList.add('speech-runs-on');
    }
    const animate = this.opts.transitions && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.classList.add('current');
    if (animate) el.classList.add('enter');
    this.people.annotate(el);
    this.log.insertBefore(el, this.choices);
    this.scrollToEnd();
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter')));
  }

  /** Reveal only existing DOM text; keep inline formatting and runner effects intact. */
  private async reveal(el: HTMLElement): Promise<void> {
    if (!this.opts.transitions || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = el.querySelector('.text') ?? el;
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    const nodes: { node: Text; original: string; words: string[] }[] = [];
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const original = node.textContent ?? '';
      if (original) nodes.push({ node: node as Text, original, words: original.match(/\S+\s*|\s+/g) ?? [] });
    }
    if (!nodes.length) return;
    for (const entry of nodes) entry.node.data = '';
    let index = 0, word = 0;
    await new Promise<void>(resolve => {
      const finish = () => {
        window.clearInterval(timer);
        for (const entry of nodes) entry.node.data = entry.original;
        this.finishReveal = null;
        this.scrollToEnd();
        resolve();
      };
      const timer = window.setInterval(() => {
        const entry = nodes[index];
        if (!entry) { finish(); return; }
        entry.node.data += entry.words[word++] ?? '';
        if (word >= entry.words.length) { index++; word = 0; }
        this.scrollToEnd();
        if (index >= nodes.length) finish();
      }, 34);
      this.finishReveal = finish;
    });
  }

  private waitAdvance(label = 'Continue'): Promise<void> {
    clear(this.choices);
    const btn = h('button', { class: 'continue', onclick: () => this.advance() }, `${label} ▸`);
    this.choices.append(btn);
    this.scrollToEnd();
    return new Promise((res) => (this.advanceResolve = () => { clear(this.choices); res(); }));
  }

  private waitChoice(options: ChoiceOption[]): Promise<ChoiceOption> {
    clear(this.choices);
    return new Promise((res) => {
      options.forEach((o, i) => {
        const disabled = o.locked || !o.affordable;
        const cost = this.hooks.showCosts?.() === false ? '' : costLabel(o);
        const btn = h('button', {
          class: `choice${o.locked ? ' locked' : ''}${!o.affordable ? ' unaffordable' : ''}${o.choice.spoken ? ' spoken' : ''}`,
          disabled,
          'data-tip': o.locked ? 'Not available' : cost ? (o.affordable ? `Costs ${cost}` : `Not enough resources — costs ${cost}`) : !o.affordable ? 'Not enough resources' : undefined,
        },
          h('span', { class: 'num' }, `${i + 1}.`),
          h('span', { class: 'label', html: inlineMd(o.choice.label) }),
          o.locked ? h('span', { class: 'lock', 'aria-label': 'locked' }, '🔒︎') : null,
          cost ? h('span', { class: 'cost-dot', 'aria-label': `costs ${cost}` }, '◈') : null);
        btn.addEventListener('click', () => {
          clear(this.choices);
          res(o);
        });
        this.people.annotate(btn.querySelector<HTMLElement>('.label')!, true);
        this.choices.append(btn);
      });
      this.scrollToEnd();
    });
  }

  /** Play a runner to its end. Resolves with the next scene id if the scene chains into another. */
  async play(runner: SceneRunner, title: string, endLabel = 'Return to the map'): Promise<string | undefined> {
    clear(this.log);
    this.followLog = true;
    this.latest.hidden = true;
    this.log.classList.remove('overflow');
    clear(this.choices);
    this.log.append(this.choices);
    this.left.dataset.who = '';
    this.right.dataset.who = '';
    clear(this.left);
    clear(this.right);
    this.people.refresh();
    const initial = runner.scene.meta.extra.openingCast;
    const openingCast = Array.isArray(initial) ? initial.map(String) : runner.scene.meta.portraits;
    this.present = new Set(openingCast);
    this.titleEl.textContent = title;
    let stagedBeat = runner.currentBeat;
    this.stage(runner);
    this.el.hidden = false;
    document.body.classList.add('vn-active');
    await wait(this.opts.transitions ? 30 : 0);
    this.el.classList.add('open');
    let nextScene: string | undefined;
    for (;;) {
      const out = runner.next();
      if (out.type !== 'end' && runner.currentBeat !== stagedBeat) {
        stagedBeat = runner.currentBeat;
        const resetAt = runner.scene.meta.extra.resetCastAt;
        if (Array.isArray(resetAt) && resetAt.includes(stagedBeat)) {
          this.present = new Set(openingCast);
        }
        this.stage(runner);
      }
      if (out.type === 'ui') {
        this.hooks.onHighlight?.([]);
        await this.hooks.onUi?.(out.action, out.arg);
        continue;
      }
      if (out.type === 'prose') {
        this.hooks.onHighlight?.(out.prose.highlights ?? []);
        if (out.prose.room) {
          for (const change of out.prose.room) {
            if (change === 'reset') this.present.clear();
            else if (change.startsWith('-')) this.present.delete(change.slice(1));
            else this.present.add(change);
          }
          this.stage(runner);
        }
        const block = this.block(out.prose);
        await this.appendBlock(block);
        await this.reveal(block);
        const following = runner.peekPlainProse();
        const consecutiveSpeech = out.prose.role === 'speech' && !out.prose.effects.length &&
          !out.prose.highlights?.length &&
          following?.role === 'speech' && following.speaker === out.prose.speaker;
        if (!consecutiveSpeech) await this.waitAdvance();
      } else if (out.type === 'choices') {
        this.hooks.onHighlight?.([]);
        const o = await this.waitChoice(out.options);
        sound.play('choice-select');
        runner.choose(o.index);
        const echo = o.choice.spoken
          ? this.block({ role: 'speech', text: o.choice.label.replace(/^["“]|["”]$/g, ''), effects: [] })
          : h('div', { class: 'blk choice-echo', html: inlineMd(o.choice.label) });
        await this.appendBlock(echo);
      } else {
        this.hooks.onHighlight?.([]);
        nextScene = out.nextScene;
        await this.waitAdvance(endLabel);
        break;
      }
    }
    return nextScene;
  }

  async close() {
    this.people.close();
    this.finishReveal?.();
    this.el.classList.remove('open');
    document.body.classList.remove('vn-active');
    await wait(this.opts.transitions ? 450 : 0);
    this.el.hidden = true;
  }
}

/** A restrained, stable ink colour per speaker for names and run binders (never red: red is for crises). */
const SPEAKER_INKS = ['#1f5a47', '#3b5f86', '#7a5a2a', '#5b4a7a', '#2f6b6b', '#6b5a3a', '#4a6b3a', '#7a4f5e'];
function speakerColor(key: string): string {
  let h = 0;
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return SPEAKER_INKS[h % SPEAKER_INKS.length]!;
}
