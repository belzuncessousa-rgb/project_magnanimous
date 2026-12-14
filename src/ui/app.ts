// Top-level UI controller: title ↔ rest state (map) ↔ VN mode ↔ presidential tablet.
import { resolveCountry, resolveRegion } from '../core/ids';
import { domesticRegions } from '../core/query';
import { waterReport } from '../game/conservation';
import { grainReport } from '../game/grain';
import { earnedNames } from '../game/achievements';
import type { ContentBundle, FreeAction, Popup } from '../content/schema';
import { validateContent } from '../content/validate';
import { Game, makeEdition, type Edition } from '../game/game';
import { deleteSave, loadGame, loadSettings, saveGame, saveSettings, type Settings } from '../game/save';
import { clear, h } from './dom';
import { attachScrollBall } from './scroll-ball';
import { costText, formatGdp, int, militaryWord, millions, money, pct1, relationWord } from './format';
import { atlasPlaces, placeName, placeSubtitle, type Place } from './places';
import { Hud } from './hud';
import { MapView, OFFMAP, type Geometry, type MarkerSpec } from './map';
import { showBudget, showDebt, showElectionReturn, showVote } from './screens';
import { deskProjects, projectPages } from './projects';
import { showDossier } from './dossier';
import { budgetPreview, draftOnDesk, showTermBudget } from './term-budget';
import { countElection, termTurnsLeft } from '../game/term';
import { showProjectFiles } from './project-files';
import { socialIssues } from '../game/social';
import { codexRole } from '../game/acting';
import { showTablet, type TabletApp, type TabletOptions, type TabletPage } from './tablet';
import { tokenFor } from './tokens';
import { VNView } from './vn';
import { sound } from './audio';
import { resolveDialogueStage } from './dialogue-stage';

export class App {
  private game: Game | null = null;
  private settings: Settings = loadSettings();
  private map: MapView;
  private places: Place[];
  private hud = new Hud();
  /** readable whose paper card is open (its map pin stays until the card closes) */
  private openCardId: string | null = null;
  private vn: VNView;
  private layer = h('div', { class: 'ui-layer', hidden: true });
  private sidebar = h('aside', { class: 'sidebar paper' });
  private info = h('div', { class: 'info-panel paper', hidden: true });
  private infoBody = h('div', { class: 'info-body', tabindex: 0 });
  private endBtn = h('button', { class: 'btn primary end-turn' }, 'End turn');
  private endTurnWrap = h('div', { class: 'bottom-right' });
  private banner = h('div', { class: 'target-banner', hidden: true });
  private toast = h('div', { class: 'toast', hidden: true });
  private termDocuments = h('div', { role: 'group', 'aria-label': 'Executive documents' });
  private titleScreen: HTMLElement | null = null;
  private targeting: FreeAction | null = null;
  private lastTabletPage: TabletPage = { app: 'home' };
  private busy = false;
  /** the scene on screen, for tools that drive the app (tools/app-walk) */
  playing: string | null = null;
  private hasTutorial = false;
  private card = h('div', { class: 'readable-card paper', hidden: true });
  private tip = h('div', { class: 'ui-tip', id: 'ui-tip', role: 'tooltip', hidden: true });

  constructor(
    private root: HTMLElement,
    private content: ContentBundle,
    private geo: Geometry,
  ) {
    this.places = atlasPlaces(geo);
    this.info.append(this.infoBody);
    attachScrollBall(this.infoBody, this.info);
    this.map = new MapView(geo, {
      onSelect: (id, x, y) => this.showInfo(id, x, y),
      onMarker: (id, x, y) => this.confirmScene(id, x, y),
      onTarget: (id) => this.finishTargeting(id),
      onBackground: () => { this.hideInfo(); this.hideCard(); },
      onMessages: (place, messages, x, y) => {
        this.hideCard();
        this.hideInfo();
        this.setInfo(
          h('div', { class: 'info-head' }, h('h3', {}, place), h('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.hideInfo() }, '×')),
          h('ul', { class: 'place-messages' }, ...messages.map(message => h('li', {},
            h('button', { onclick: () => this.showReadable(message.id, x, y) }, message.title ?? 'Dispatch')))));
        this.placeInfo(x, y);
        this.info.querySelector<HTMLButtonElement>('li button')?.focus();
      },
      onTablet: () => this.openTablet(),
      onDeskCase: () => void this.openDeskCase(),
      onDeskProject: () => void this.openDeskProject(),
      onScaleChange: (scale) => {
        this.settings.mapView = scale === 'kunasai' ? 'terrain' : 'political';
        saveSettings(this.settings);
      },
    });
    this.map.setView(this.settings.mapView);
    const player = content.world.actors.find((a) => a.id === 'lara' || /vento/i.test(a.name));
    this.vn = new VNView(() => this.game!.state, { places: this.places, transitions: this.settings.transitions, playerId: player?.id ?? 'lara' }, {
      onUi: (action, arg) => this.openScreen(action, arg),
      onHighlight: (ids) => this.setHighlight(ids),
      onSpeaker: (id) => {
        const state = this.game!.state;
        if (state.actors[id]?.kind !== 'character') return;
        const speakers = state.codexSpeakers ??= [];
        if (!speakers.includes(id)) speakers.push(id);
      },
      showCosts: () => this.tutorialDone(),
    });
    // a content set without a tutorial never hides costs
    this.hasTutorial = content.scenes.some((sc) => sc.source !== undefined && JSON.stringify(sc.beats).includes('tutorial_done'));
    this.applySettings();

    const topLeft = h('div', { class: 'top-left', role: 'group', 'aria-label': 'Game controls' },
      h('button', { class: 'btn ghost', onclick: () => this.openMenu() }, 'Menu'),
      h('button', { class: 'btn ghost', 'data-ui': 'actions', onclick: () => this.toggleSidebar() }, 'Actions'),
      h('button', { class: 'btn ghost', 'data-ui': 'notes', onclick: () => this.openNotes() }, 'Notes'));
    this.endBtn.dataset.ui = 'end-turn';
    this.endBtn.addEventListener('click', () => {
      if (this.endBtn.getAttribute('aria-disabled') === 'true') {
        // Blocked: a short tactile nudge; the reason stays in the tooltip / accessible label.
        this.endBtn.classList.remove('nudge');
        void this.endBtn.offsetWidth;
        this.endBtn.classList.add('nudge');
        return;
      }
      void this.endTurn();
    });
    // the term's working documents (project files, the green case) sit beside End Turn until they have a desk object
    this.endTurnWrap.append(this.termDocuments, this.endBtn);
    this.layer.append(topLeft, this.hud.el, this.sidebar, this.endTurnWrap, this.info, this.card, this.banner, this.toast);
    this.hud.el.hidden = false;
    root.append(this.map.el, this.layer, this.vn.el, this.tip);
    this.bindTooltips();

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        if (this.targeting) this.cancelTargeting();
        else if (!this.card.hidden) this.hideCard();
        else if (!this.info.hidden) this.hideInfo();
      }
    });
    if (content.warnings.length) console.warn('[content]', content.warnings);
    if (content.demo.length) console.info('[content] using demo files for:', content.demo.join(', '));
  }

  // ---------------------------------------------------------------- settings

  private applySettings() {
    document.documentElement.dataset.textSize = this.settings.textSize;
    sound.setLevels({ master: this.settings.masterVolume, music: this.settings.musicVolume, sfx: this.settings.sfxVolume, muted: this.settings.muted });
    document.documentElement.classList.toggle('no-transitions', !this.settings.transitions);
    this.vn.setOptions({ transitions: this.settings.transitions });
  }

  // ---------------------------------------------------------------- title

  showTitle() {
    sound.music('title-theme');
    this.layer.hidden = true;
    this.map.el.classList.add('dim');
    const save = loadGame();
    const cont = h('button', { class: 'btn', disabled: !save, onclick: () => this.continueGame() }, 'Continue');
    this.titleScreen?.remove();
    this.titleScreen = h('div', { class: 'title-screen overlay open' },
      h('div', { class: 'title-card paper' },
        h('img', { class: 'title-emblem', src: 'identity/kunasai-arms.svg', alt: 'Coat of arms of Kunasai' }),
        h('div', { class: 'title-kicker' }, 'The Republic of Kunasai'),
        h('h1', { class: 'title-name' }, 'Magnanimous'),
        h('div', { class: 'title-buttons' },
          h('button', { class: 'btn primary', onclick: () => this.createPresident(save?.dateLabel) }, 'New game'),
          cont,
          h('button', { class: 'btn', onclick: () => this.openSettings() }, 'Settings')),
        save ? h('div', { class: 'title-save' }, `Saved game: ${save.dateLabel}`) : null,
        this.content.demo.includes('scenes') ? h('div', { class: 'title-demo' }, 'Demo content — the story has not landed yet.') : null));
    this.root.append(this.titleScreen);
  }

  private closeTitle() {
    sound.music(this.settings.playMusic ? 'the-long-road' : null);
    this.titleScreen?.remove();
    this.titleScreen = null;
    this.map.el.classList.remove('dim');
    this.layer.hidden = false;
  }

  private createPresident(savedDate?: string) {
    const title = this.titleScreen;
    if (!title) return;
    if (!savedDate) { this.newGame(); return; }
    const body = h('div', {},
      h('p', {}, `Beginning a new term will replace your save from ${savedDate}.`),
      h('button', { class: 'btn', onclick: () => dialog.querySelector<HTMLButtonElement>('.x')?.click() }, 'Back'),
      h('button', { class: 'btn primary', onclick: () => { dialog.remove(); this.newGame(); } }, 'Begin presidency'));
    const dialog = this.modal('Begin a new presidency?', body, () => { title.inert = false; });
    title.inert = true;
  }

  private newGame() {
    this.game = Game.newGame(this.content);
    if (import.meta.env.DEV) {
      const locs = new Set([...this.geo.regions.map((r) => r.id), ...Object.keys(this.geo.points), ...Object.keys(OFFMAP)]);
      const w = validateContent(this.content, this.game.state, locs);
      if (w.length) console.warn('[content] cross-reference warnings:', w);
    }
    this.lastTabletPage = { app: 'home' };
    this.closeTitle();
    this.saveProgress();
    this.refresh();
    void this.playScene('p1-tutorial');
  }

  private continueGame() {
    const f = loadGame();
    if (!f) return;
    try {
      this.game = Game.fromState(this.content, f.state);
    } catch {
      this.flash('That save is from an older version and cannot be loaded.');
      return;
    }
    this.lastTabletPage = { app: 'home' };
    this.closeTitle();
    this.refresh();
    if (this.game.state.ended) void this.showEnd();
    else if (this.game.forcedScene()?.id === 'p1-tutorial') void this.playScene('p1-tutorial');
  }

  private modal(title: string, body: HTMLElement, onClose?: () => void): HTMLElement {
    const previousFocus = document.activeElement as HTMLElement | null;
    const close = () => {
      if (!m.isConnected) return;
      m.remove();
      sound.play('ui-back');
      onClose?.();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
    const m = h('div', {
      class: 'modal menu-folio overlay open', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: -1,
      onclick: (ev: Event) => { if (ev.target === m) close(); },
    },
      h('div', { class: 'modal-card paper' },
        h('div', { class: 'modal-head' }, h('h2', {}, title), h('button', { class: 'x', 'aria-label': 'Close', onclick: close }, '×')),
        body));
    m.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusables = [...m.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])')];
      if (!focusables.length) { event.preventDefault(); m.focus(); return; }
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    this.root.append(m);
    requestAnimationFrame(() => {
      const initial = m.querySelector<HTMLElement>('.menu-buttons button:not(:disabled)')
        ?? m.querySelector<HTMLElement>('.settings select:not(:disabled)')
        ?? m.querySelector<HTMLElement>('.settings input:not(:disabled)')
        ?? m.querySelector<HTMLElement>('.btn.primary:not(:disabled)')
        ?? m.querySelector<HTMLElement>('.x');
      initial?.focus();
    });
    return m;
  }

  private openSettings() {
    const sizes = ['small', 'medium', 'large'] as const;
    const body = h('div', { class: 'settings' },
      h('label', {}, 'Text size',
        h('select', { onchange: (ev: Event) => { this.settings.textSize = (ev.target as HTMLSelectElement).value as Settings['textSize']; saveSettings(this.settings); this.applySettings(); } },
          ...sizes.map((v) => h('option', { value: v, selected: this.settings.textSize === v }, v[0]!.toUpperCase() + v.slice(1))))),
      h('label', { class: 'check' },
        h('input', { type: 'checkbox', checked: this.settings.transitions, onchange: (ev: Event) => { this.settings.transitions = (ev.target as HTMLInputElement).checked; saveSettings(this.settings); this.applySettings(); } }),
        'Transitions & animations'),
      h('fieldset', { class: 'settings-audio' },
        h('legend', {}, 'Sound'),
        h('label', { class: 'check' },
          h('input', { type: 'checkbox', checked: this.settings.playMusic, onchange: (ev: Event) => {
            this.settings.playMusic = (ev.target as HTMLInputElement).checked;
            saveSettings(this.settings);
            if (this.game) sound.music(this.settings.playMusic ? 'the-long-road' : null);
          } }), 'Music during play'),
        ...([['masterVolume', 'Master volume'], ['musicVolume', 'Music'], ['sfxVolume', 'Interface sounds']] as const).map(([key, label]) =>
          h('label', { class: 'range' }, label,
            h('input', {
              type: 'range', min: 0, max: 100, step: 5, value: String(Math.round(this.settings[key] * 100)), 'aria-label': label,
              oninput: (ev: Event) => { this.settings[key] = Number((ev.target as HTMLInputElement).value) / 100; saveSettings(this.settings); this.applySettings(); },
              onchange: () => { if (key !== 'musicVolume') sound.play('ui-confirm'); },
            }))),
        h('label', { class: 'check' },
          h('input', { type: 'checkbox', checked: this.settings.muted, onchange: (ev: Event) => { this.settings.muted = (ev.target as HTMLInputElement).checked; saveSettings(this.settings); this.applySettings(); } }),
          'Mute all sound')),
      h('button', { class: 'btn danger', onclick: () => { if (confirm('Delete the saved game?')) { deleteSave(); this.flash('Save deleted.'); if (!this.game) this.showTitle(); } } }, 'Delete saved game'));
    this.modal('Settings', body);
  }

  private saveFailed = false;

  private saveProgress(manual = false): boolean {
    if (!this.game) return false;
    const saved = saveGame(this.game.state);
    if (!saved && (manual || !this.saveFailed)) {
      this.modal('Game could not be saved', h('p', { role: 'alert' },
        'Your game is still open. Allow browser storage or free up space, then choose Save in the menu before leaving.'));
    }
    this.saveFailed = !saved;
    return saved;
  }

  private openMenu() {
    sound.play('ui-confirm');
    let m: HTMLElement;
    const option = (icon: string, title: string, detail: string, onclick: () => void, extraClass = '') =>
      h('button', { class: `menu-option${extraClass ? ` ${extraClass}` : ''}`, onclick },
        h('span', { class: 'menu-option-icon', 'aria-hidden': 'true' }, icon),
        h('span', { class: 'menu-option-copy' }, h('strong', {}, title), h('small', {}, detail)),
        h('span', { class: 'menu-option-arrow', 'aria-hidden': 'true' }, '›'));
    const body = h('div', { class: 'menu-buttons' },
      h('div', { class: 'menu-section-label' }, 'SESSION'),
      option('↗', 'Resume', 'Return to the map', () => m.remove()),
      option('▣', 'Save', 'Keep your current progress', () => { m.remove(); if (this.saveProgress(true)) this.flash('Game saved.'); }),
      h('div', { class: 'menu-section-label menu-section-secondary' }, 'PREFERENCES'),
      option('☷', 'Settings', 'Text and display options', () => { m.remove(); this.openSettings(); }),
      option('⇱', 'Save & quit to title', 'Save before leaving this session', () => { m.remove(); if (!this.saveProgress(true)) return; this.game = null; this.showTitle(); }, 'menu-option-quit'));
    m = this.modal('Menu', body);
  }

  /** The green document case on the desk: opening it shows the budget to sign; signing clears it. */
  private async openDeskCase() {
    const g = this.game;
    if (!g || this.busy) return;
    this.busy = true;
    try {
      if (draftOnDesk(g)) {
        await showTermBudget(this.root, g, 'budget-draft');
        this.saveProgress();
        return;
      }
      const signed = await showBudget(this.root, g.state, this.content.ministries, true);
      if (signed) { delete g.state.flags.desk_budget; this.saveProgress(); }
    } finally {
      this.busy = false;
      this.refresh();
    }
  }

  /** The manila great-project folder: read-only dashboard plus the documents filed so far. */
  private async openDeskProject() {
    const g = this.game;
    if (!g || this.busy) return;
    const list = deskProjects(this.content.projects, g.state.flags);
    if (!list.length) return;
    this.busy = true;
    try {
      const seen = new Set(g.state.shownPopups);
      const filed = this.content.popups.filter((r) => seen.has(r.id));
      await showDossier(this.root, { variant: 'manila', title: list.length > 1 ? 'Great projects' : list[0]!.name, pages: projectPages(list, g.state.flags, filed) });
    } finally {
      this.busy = false;
      this.refresh();
    }
  }

  private openTablet() {
    const g = this.game;
    if (!g || this.busy) return;
    sound.play('tablet-open');
    this.hideInfo();
    this.hideCard();
    this.sidebar.classList.remove('open');
    void showTablet(this.root, this.tabletOptions(this.publishedEdition(), this.lastTabletPage));
  }

  /** Rebuild the resting tablet's face from the real device at its current app/page (no overlay shown). */
  private refreshTabletFace() {
    if (!this.game) return;
    void showTablet(this.root, { ...this.tabletOptions(this.publishedEdition(), this.lastTabletPage), previewOnly: true });
  }

  private tabletOptions(edition: Edition, initial: TabletApp | TabletPage = 'home', footer?: string, closeLabel?: string): TabletOptions {
    const initialPage: TabletPage = typeof initial === 'string' ? { app: initial } : initial;
    const g = this.game!;
    const ids = new Set(['lara', ...(g.state.codexSpeakers ?? [])]);
    for (const id of g.state.completedScenes) {
      for (const person of g.scene(id)?.meta.portraits ?? []) ids.add(person);
    }
    const people = Object.values(g.state.actors).filter((actor) => actor.kind === 'character' && ids.has(actor.id));
    const newsById = new Map(this.content.news.map(item => [item.id, item]));
    const seenReports = new Set([...g.state.shownPopups, ...g.state.activePopups]);
    return {
      edition,
      social: g.fullTerm ? socialIssues(g.state).map(({ slot, dateLabel, ids, posts }) => ({
        slot, dateLabel, posts,
        edition: makeEdition(dateLabel, this.content.papers, ids.flatMap(id => newsById.get(id) ?? [])),
      })) : undefined,
      people: people.map(person => {
        const profile = this.content.world.actors.find(actor => actor.id === person.id);
        const hometown = this.places.find(p => p.kind === 'city' && p.name === profile?.hometown);
        const party = person.party && g.state.actors[person.party];
        return { ...person, role: codexRole(person, g.state), age: profile?.age, hometown: hometown ? placeName(hometown, g.state) : profile?.hometown,
          hometownBrief: hometown?.description,
          biography: profile?.biography, partyName: party ? party.name : undefined };
      }),
      readItems: g.state.readTabletItems,
      onReadItems: ids => {
        g.state.readTabletItems = [...new Set([...(g.state.readTabletItems ?? []), ...ids])];
        this.saveProgress();
      },
      reports: this.content.popups
        .filter((popup) => popup.kind === 'report' && seenReports.has(popup.id))
        .sort((a, b) => g.state.shownPopups.indexOf(b.id) - g.state.shownPopups.indexOf(a.id))
        .map((popup) => ({ popup, read: g.isRead(popup.id) })),
      initialPage,
      footer,
      closeLabel,
      onAppChange: (_app, screen, page) => {
        this.lastTabletPage = page;
        this.map.setTabletPreview(screen, page.scroll ?? 0);
      },
      onOpenReport: (id) => {
        const game = this.game;
        if (!game) return undefined;
        const popup = game.readPopup(id);
        if (popup) {
          this.saveProgress();
          this.refresh();
        }
        return popup;
      },
    };
  }

  private publishedEdition(): Edition {
    const g = this.game!;
    // Older saves only recorded a cumulative history. Recover the most recent dated group.
    const byId = new Map(this.content.news.map(item => [item.id, item]));
    const history = (g.state.lastIssue?.ids ?? g.state.printedNews).flatMap(id => byId.get(id) ?? []);
    if (!g.state.lastIssue && history.length) {
      const last = history.slice().reverse().find(item => item.chapter !== undefined && item.turn !== undefined);
      if (last) {
        const turn = this.content.chapters.find(c => c.id === last.chapter)?.turns.find(t => t.turn === last.turn);
        const start = history.findIndex(item => item.chapter === last.chapter && item.turn === last.turn);
        g.state.lastIssue = { slot: String(last.chapter) + '.' + last.turn, dateLabel: turn?.date ?? g.state.dateLabel,
          ids: history.slice(start).map(item => item.id) };
      }
    }
    const printed = history.filter(item => !g.state.lastIssue || g.state.lastIssue.ids.includes(item.id));
    return makeEdition(g.state.lastIssue?.dateLabel ?? g.state.dateLabel, this.content.papers, printed);
  }

  // ---------------------------------------------------------------- rest state

  private chapterTitle(): string {
    const g = this.game!;
    const ch = g.chapterDef();
    return ch ? `Chapter ${ch.id} · ${ch.title}` : `Chapter ${g.state.chapter}`;
  }

  refresh() {
    const g = this.game;
    if (!g) return;
    this.hud.setMinistries(this.content.ministries);
    this.hud.update(g.state, this.chapterTitle());
    const scenes = g.availableScenes();
    clear(this.termDocuments);
    if (g.fullTerm && (g.state.flags.great_project || g.state.flags.great_project2)) {
      this.termDocuments.append(h('button', {
        class: 'btn term-folder project-folder', onclick: () => { if (!this.busy) showProjectFiles(this.root, g.state); },
      }, 'Project files'));
    }
    for (const sc of scenes.filter(scene => /^term-(first|final)-allocation$/.test(scene.id) && !g.isLocked(scene))) {
      this.termDocuments.append(h('button', {
        class: 'btn term-folder budget-folder', onclick: () => void this.playScene(sc.id),
      }, 'Green case'));
    }
    const foreign = new Set([...this.geo.regions.filter((r) => r.kind === 'country').map((r) => r.id), ...Object.keys(OFFMAP)]);
    // Forced-order scenes appear as map markers only after earlier scenes are completed.
    const markers: MarkerSpec[] = scenes.filter((sc) => !g.isLocked(sc) && !/^term-(first|final)-allocation$/.test(sc.id)).map((sc) => ({
      id: sc.id,
      title: sc.meta.title,
      kind: sc.meta.kind,
      token: tokenFor(sc, foreign),
      at: this.map.locate(sc.meta.location) ?? this.map.locate('capital')!,
      required: g.isRequired(sc),
      locked: g.isLocked(sc),
    }));
    const veldra = this.places.find(p => p.id === 'st-veldra');
    if (veldra) this.map.setCityName(veldra.id, placeName(veldra, g.state));
    this.map.setMarkers(markers);
    this.map.setToasts(
      // Author 2026-11-29: a note leaves the map once read (it stays open while its card is up); Notes keeps them all.
      g.activePopups().filter((p) => !g.isRead(p.id) || p.id === this.openCardId).map((p) => ({ id: p.id, title: p.kind === 'note' ? p.from ?? p.title : p.title, location: p.location ?? 'capital', at: this.map.locate(p.location) ?? this.map.locate('capital')! })),
    );
    // end turn
    const pending = g.pendingRequired().length;
    // Blocked stays focusable (aria-disabled) so keyboard and pointer users can still read why in the tooltip.
    const caseWaiting = g.state.flags.desk_budget === true;
    const blocked = !g.canEndTurn() || this.busy || caseWaiting;
    this.endBtn.disabled = false;
    this.endBtn.classList.toggle('is-blocked', blocked);
    this.endBtn.setAttribute('aria-disabled', String(blocked));
    const pendingLabel = `${pending} required ${pending === 1 ? 'matter' : 'matters'} remain`;
    const endTip = g.state.ended ? 'The story has reached its current ending.' : caseWaiting ? 'The budget is waiting for your signature.' : pending
      ? `${pendingLabel}. Complete them before ending the turn.`
      : 'All required matters are complete. End the turn.';
    this.endTurnWrap.dataset.tip = endTip;
    this.endBtn.title = endTip;
    this.endBtn.setAttribute('aria-label', pending ? `End turn. ${pendingLabel}.` : 'End turn. All required matters are complete.');
    this.renderSidebar();
    const draft = draftOnDesk(g);
    this.map.setDeskCase(draft || g.state.flags.desk_budget === true, draft ? budgetPreview(g) : null);
    const projects = deskProjects(this.content.projects, g.state.flags);
    this.map.setDeskProject(projects.length === 0 ? null : projects.length === 1 ? projects[0]!.name : 'Great projects');
    this.refreshTabletFace();
  }

  private toggleSidebar() {
    this.sidebar.classList.toggle('open');
  }

  private renderSidebar() {
    const g = this.game!;
    clear(this.sidebar);
    this.sidebar.append(h('h2', { class: 'panel-title' }, 'Free actions', h('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.toggleSidebar() }, '×')));
    const list = g.freeActions();
    if (!list.length) this.sidebar.append(h('div', { class: 'fa-empty' }, 'No actions available.'));
    for (const v of list) {
      const cost = costText(v.action.cost);
      this.sidebar.append(
        h('button', { class: 'fa-item', disabled: !v.available || this.busy, onclick: () => this.startAction(v.action) },
          h('span', { class: 'fa-label' }, v.action.label, v.action.targeted ? h('span', { class: 'fa-target' }, ' ⌖') : null),
          v.action.description ? h('span', { class: 'fa-desc' }, v.action.description) : null,
          h('span', { class: 'fa-cost' }, v.cooldown ? `Available in ${v.cooldown} turn${v.cooldown > 1 ? 's' : ''}` : cost || 'Free')));
    }
  }

  private geoIds() {
    return {
      regions: this.geo.regions.filter((r) => r.kind === 'region').map((r) => r.id),
      countries: [...this.geo.regions.filter((r) => r.kind === 'country').map((r) => r.id), ...Object.keys(OFFMAP)],
    };
  }

  private startAction(a: FreeAction) {
    const g = this.game!;
    if (!a.targeted) {
      this.runAction(a.id);
      return;
    }
    const valid = g.validTargets(a, this.geoIds());
    if (!valid.length) {
      this.flash('There is nowhere to do that right now.');
      return;
    }
    this.targeting = a;
    this.hideInfo();
    this.sidebar.classList.remove('open');
    this.map.setTargeting(valid);
    clear(this.banner);
    this.banner.append(h('span', {}, `${a.label}: choose a target on the map`), h('button', { class: 'btn ghost', onclick: () => this.cancelTargeting() }, 'Cancel (Esc)'));
    this.banner.hidden = false;
  }

  private cancelTargeting() {
    this.targeting = null;
    this.map.setTargeting(null);
    this.banner.hidden = true;
  }

  private finishTargeting(id: string) {
    const a = this.targeting;
    this.cancelTargeting();
    if (a) this.runAction(a.id, id);
  }

  private runAction(id: string, target?: string) {
    const g = this.game!;
    const r = g.doFreeAction(id, target);
    if (!r) return;
    this.flash(r.text);
    this.saveProgress();
    this.refresh();
    if (r.scene && g.scene(r.scene)) void this.playScene(r.scene, true);
  }

  private flash(text: string) {
    this.toast.textContent = text;
    this.toast.hidden = false;
    this.toast.classList.remove('show');
    void this.toast.offsetWidth;
    this.toast.classList.add('show');
    clearTimeout((this.toast as unknown as { _t?: number })._t);
    (this.toast as unknown as { _t?: number })._t = window.setTimeout(() => (this.toast.hidden = true), 3200);
  }

  private showInfo(id: string, x: number, y: number) {
    const g = this.game;
    if (!g) return;
    const st = g.state;
    const rows: [string, string][] = [];
    let title = id;
    let sub = '';
    const rid = resolveRegion(st, id);
    const cid = rid ? undefined : resolveCountry(st, id);
    const place = this.places.find(p => p.id === id);
    if (place?.kind === 'city') {
      title = placeName(place, st);
      sub = placeSubtitle(place, st);
    } else if (id === 'kunasai') {
      const regions = domesticRegions(st);
      const monthlyOutput = regions.reduce((sum, region) => sum + region.output, 0);
      title = 'Kunasai';
      sub = 'Republic · national overview';
      rows.push(['Regions', String(regions.length)],
        ['Population', millions(regions.reduce((sum, region) => sum + region.population, 0))],
        ['GDP', formatGdp(monthlyOutput * 12)],
        ['Economic output', `${money(monthlyOutput)} / month`]);
    } else if (rid) {
      const r = st.regions[rid]!;
      title = r.name;
      sub = rid === 'tekoku' && st.flags.tekoku_external_jurisdiction
        ? (st.flags.tekoku_external_jurisdiction === 'union' ? 'Under Mondrath jurisdiction' : 'Independent republic')
        : 'Region of Kunasai';
      rows.push(['Approval', pct1(r.approval)], ['Stability', int(r.stability)], ['Conditions of living', int(r.col)],
        ['Education', int(r.education)], ['Infrastructure', int(r.infrastructure)], ['Economic output', `${money(r.output)} / month`], ['Population', millions(r.population)]);
      const water = waterReport(st, rid);
      if (water) rows.push(['Water & land', water]);
      const grain = rid === 'tapira' ? grainReport(st) : '';
      if (grain) rows.push(['Wheat', grain]);
    } else if (cid) {
      const c = st.countries[cid]!;
      title = c.name;
      sub = c.context ? 'Neighbour' : 'Foreign power';
      const gdp = this.content.world.countries.find(country => country.id === cid)?.gdp;
      rows.push(['Relations', relationWord(c.relation)], ['Trade volume', money(c.trade)],
        ['GDP', gdp === undefined ? 'Unavailable' : formatGdp(gdp)], ['Military', militaryWord(c.military)]);
    } else {
      const shape = this.geo.regions.find((r) => r.id === id);
      title = shape?.name ?? OFFMAP[id]?.name ?? id;
      sub = 'No information';
    }
    const here = g.availableScenes().filter((sc) => sc.meta.location === id);
    const settlements = this.places.filter(p => p.area === id)
      .sort((a, b) => placeName(a, st).localeCompare(placeName(b, st)));
    this.setInfo(
      h('div', { class: 'info-head' }, h('div', {}, h('h3', {}, title), h('div', { class: 'info-sub' }, sub)), h('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.hideInfo() }, '×')),
      place ? h('p', { class: 'place-description' }, place.description) : '',
      rows.length ? h('dl', { class: 'info-rows' }, ...rows.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])) : '',
      settlements.length ? h('div', { class: 'info-events', role: 'group', 'aria-label': 'Settlements' },
        ...settlements.map(p => h('button', { class: 'btn small', onclick: () => {
          this.showInfo(p.id, x, y);
          this.info.querySelector<HTMLButtonElement>('.x')?.focus();
        } }, placeName(p, st)))) : '',
      here.length ? h('div', { class: 'info-events' }, ...here.map((sc) => h('button', { class: 'btn small', disabled: g.isLocked(sc), onclick: () => void this.playScene(sc.id) }, sc.meta.title))) : '',
    );
    this.placeInfo(x, y);
    this.map.setSelected(id);
  }

  private setInfo(header: HTMLElement, ...contents: (HTMLElement | string)[]) {
    this.info.querySelector('.info-head')?.remove();
    this.info.prepend(header);
    this.infoBody.replaceChildren(...contents);
    this.infoBody.scrollTop = 0;
  }

  private placeInfo(x: number, y: number) {
    this.info.hidden = false;
    this.info.style.left = Math.max(8, Math.min(x + 12, window.innerWidth - this.info.offsetWidth - 8)) + 'px';
    this.info.style.top = Math.max(8, Math.min(y - 30, window.innerHeight - this.info.offsetHeight - 8)) + 'px';
  }

  // ---------------------------------------------------------------- readables, tutorial, tooltips, screens

  private showReadable(id: string, x: number, y: number) {
    sound.play('document-open');
    const g = this.game;
    if (!g || this.busy) return;
    const p = g.readPopup(id);
    if (!p) return;
    this.openCardId = id;
    this.hideInfo();
    clear(this.card);
    const KIND: Record<string, string> = { reaction: 'Reaction', note: 'Note', report: 'Report', incident: 'Incident', popup: 'Dispatch' };
    this.card.className = `readable-card paper kind-${p.kind}`;
    if (p.kind === 'report') {
      this.card.append(h('div', { class: 'report-letterhead' },
        h('img', { src: 'identity/kunasai-arms.svg', alt: '' }), 'Republic of Kunasai'));
    }
    this.card.append(
      h('div', { class: 'info-head' },
        p.kind === 'note' ? null : h('div', {}, h('div', { class: 'info-sub' }, KIND[p.kind] ?? 'Report'), h('h3', {}, p.title ?? '')),
        h('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.hideCard() }, '×')),
      h('p', { class: 'readable-text' }, p.text),
      p.from ? h('div', { class: 'readable-from' }, p.kind === 'note' ? p.from : `— ${p.from}`) : '');
    this.card.hidden = false;
    const w = this.card.offsetWidth;
    const height = this.card.offsetHeight;
    this.card.style.left = `${Math.min(window.innerWidth - w - 16, Math.max(16, x + 16))}px`;
    this.card.style.top = `${Math.min(window.innerHeight - height - 16, Math.max(16, y - 30))}px`;
    this.saveProgress();
    this.refresh();
  }

  private hideCard() {
    const wasOpen = this.openCardId;
    this.card.hidden = true;
    this.openCardId = null;
    if (wasOpen) this.refresh();
  }

  /**
   * Author 2026-11-29: scene markers and notes look alike on the map, so a marker first shows a small paper invitation;
   * the scene starts only from its button.
   */
  private confirmScene(id: string, x: number, y: number) {
    const g = this.game;
    if (!g || this.busy) return;
    const sc = g.scene(id);
    if (!sc) return;
    sound.play('document-open');
    this.hideInfo();
    this.openCardId = null;
    clear(this.card);
    const crisis = sc.meta.kind === 'crisis';
    const room = resolveDialogueStage(sc.meta, 'lara').label;
    const go = h('button', { class: 'btn primary invite-go', onclick: () => { this.hideCard(); void this.playScene(id); } }, crisis ? 'Go to the crisis' : 'Go to the meeting');
    this.card.className = `readable-card paper kind-invite${crisis ? ' is-crisis' : ''}`;
    this.card.append(
      h('div', { class: 'info-head' },
        h('div', {}, h('div', { class: 'info-sub' }, crisis ? 'Crisis' : g.isRequired(sc) ? 'Meeting · required' : 'Meeting'), h('h3', {}, sc.meta.title)),
        h('button', { class: 'x', 'aria-label': 'Close', onclick: () => this.hideCard() }, '×')),
      room ? h('p', { class: 'invite-place' }, room) : '',
      h('div', { class: 'invite-actions' }, h('button', { class: 'btn ghost invite-later', onclick: () => this.hideCard() }, 'Not now'), go));
    this.card.hidden = false;
    const w = this.card.offsetWidth;
    const height = this.card.offsetHeight;
    this.card.style.left = `${Math.min(window.innerWidth - w - 16, Math.max(16, x + 16))}px`;
    this.card.style.top = `${Math.min(window.innerHeight - height - 16, Math.max(16, y - 30))}px`;
    go.focus();
  }

  /** Author 2026-11-29: everything read so far, newest first; a row reopens its paper card. */
  private openNotes() {
    const g = this.game;
    if (!g) return;
    sound.play('ui-confirm');
    const order = [...g.state.activePopups, ...[...g.state.shownPopups].reverse()];
    const seen = new Set<string>();
    const items = order.filter((pid) => !seen.has(pid) && (seen.add(pid), true))
      .map((pid) => g.popup(pid)).filter((p): p is NonNullable<typeof p> => !!p && p.kind !== 'report' && g.isRead(p.id));
    const KIND: Record<string, string> = { reaction: 'Reaction', note: 'Note', incident: 'Incident', popup: 'Dispatch' };
    let m: HTMLElement;
    const body = h('div', { class: 'notes-log' },
      items.length
        ? h('ul', { class: 'notes-list' }, ...items.map((p) => h('li', {},
          h('button', { class: 'notes-row', onclick: () => { m.remove(); this.showReadable(p.id, window.innerWidth / 2 - 160, window.innerHeight / 2 - 120); } },
            h('span', { class: 'notes-kind' }, KIND[p.kind] ?? 'Note'), h('span', { class: 'notes-title' }, p.kind === 'note' ? p.from ?? 'Correspondence' : p.title ?? 'Untitled'),
            p.kind === 'note' ? h('span', { class: 'notes-from' }, p.text.split('\n').filter(Boolean).at(-1) ?? '') : p.from ? h('span', { class: 'notes-from' }, p.from) : ''))))
        : h('p', { class: 'notes-empty' }, 'Nothing read yet.'));
    m = this.modal('Notes', body);
  }

  private tutorialDone(): boolean {
    return !this.hasTutorial || this.game?.state.flags.tutorial_done === true;
  }

  private devShowLocked(): boolean {
    if (!import.meta.env.DEV) return false;
    try { return new URLSearchParams(location.search).has('showLocked') || localStorage.getItem('magnanimous.dev.showLocked') === '1'; } catch { return false; }
  }

  /** Tutorial: outline UI elements by `data-ui` id while a block is shown (VN keeps them visible above the dim). */
  private setHighlight(ids: string[]) {
    this.map.previewTutorialView(ids.includes('atlas-country') ? 'political' : ids.includes('atlas-region') ? 'terrain' : undefined);
    for (const el of this.root.querySelectorAll('.tut-highlight, .tut-visible')) el.classList.remove('tut-highlight', 'tut-visible');
    this.root.classList.toggle('tutorial-on', ids.length > 0);
    for (const id of ids) {
      for (const el of this.root.querySelectorAll<HTMLElement | SVGElement>(`[data-ui="${id}"]`)) {
        el.classList.add('tut-highlight');
        // keep the top-level panel that contains it visible
        let p: Element | null = el;
        while (p && p.parentElement && p.parentElement !== this.layer && p.parentElement !== this.root) p = p.parentElement;
        p?.classList.add('tut-visible');
      }
    }
  }

  private bindTooltips() {
    const show = (el: HTMLElement) => {
      const t = el.dataset.tip;
      if (!t) return;
      this.tip.textContent = t;
      this.tip.hidden = false;
      for (const described of document.querySelectorAll('[aria-describedby="ui-tip"]')) described.removeAttribute('aria-describedby');
      if (document.activeElement === el) el.setAttribute('aria-describedby', this.tip.id);
      const r = el.getBoundingClientRect();
      const tw = Math.min(300, this.tip.offsetWidth);
      let left = r.left + r.width / 2 - tw / 2;
      left = Math.max(8, Math.min(window.innerWidth - tw - 8, left));
      const below = r.bottom + 8;
      this.tip.style.left = `${left}px`;
      const above = r.top - this.tip.offsetHeight - 8;
      const focused = document.activeElement === el;
      this.tip.style.top = `${focused && above >= 8 ? above : below + this.tip.offsetHeight > window.innerHeight - 8 ? Math.max(8, above) : below}px`;
    };
    const hide = () => {
      this.tip.hidden = true;
      for (const el of document.querySelectorAll('[aria-describedby="ui-tip"]')) el.removeAttribute('aria-describedby');
    };
    document.addEventListener('mouseover', (ev) => {
      let el = (ev.target as Element).closest<HTMLElement>('[data-tip]');
      // pins are re-rendered under the cursor when a card opens; their titles would cover the card
      if (el?.classList.contains('map-toast') && !this.card.hidden) el = null;
      if (el) show(el);
      else hide();
    });
    document.addEventListener('focusin', (ev) => {
      // keyboard focus only: a click already hid the tip on pointerdown and must not bring it back over what it opened
      const el = (ev.target as Element).matches(':focus-visible') ? (ev.target as Element).closest<HTMLElement>('[data-tip]') : null;
      if (el) show(el);
      else hide();
    });
    document.addEventListener('pointerdown', hide);
  }

  private async openScreen(action: string, arg: string): Promise<void> {
    const g = this.game;
    if (!g) return;
    if (action === 'open' && arg === 'budget') await showBudget(this.root, g.state, this.content.ministries, true);
    else if (action === 'open' && arg === 'election-result') await showElectionReturn(this.root, g.state, this.geo);
    else if (action === 'open' && arg === 'election-count') { countElection(g.state); await showElectionReturn(this.root, g.state, this.geo); }
    // the full term's budget papers (draft, signature, final reserve) are its own document; the prologue keeps the loose draft
    else if (action === 'open' && g.fullTerm && ['budget-draft', 'budget-sign', 'budget-final'].includes(arg)) await showTermBudget(this.root, g, arg);
    else if (action === 'open' && arg === 'budget-draft') await showBudget(this.root, g.state, this.content.ministries, false);
    // `[leave: budget]` — the case is left on Lara's desk to be signed later (DECISIONS "Desk documents").
    else if (action === 'leave' && arg === 'budget') { g.state.flags.desk_budget = true; this.refresh(); }
    else if (action === 'open' && arg === 'debt') await showDebt(this.root, g.state, g.fullTerm ? termTurnsLeft(g.state, this.content) : undefined);
    else if (action === 'vote') await showVote(this.root, g.state, this.content.bills.find((b) => b.id === arg));
    else console.warn(`[ui] unknown screen ${action}: ${arg}`);
    if (!g.fullTerm) this.saveProgress();
  }

  private hideInfo() {
    this.info.hidden = true;
    this.map.setSelected(null);
  }

  // ---------------------------------------------------------------- scenes & turns

  async playScene(id: string, force = false) {
    const g = this.game;
    if (!g || this.busy) return;
    const sc = g.scene(id);
    if (!sc || (!force && (!g.isAvailable(sc) || g.isLocked(sc)))) return;
    this.busy = true;
    this.hideInfo();
    this.cancelTargeting();
    this.layer.classList.add('hidden-ui');
    // The scene owns input until its return transition and autosave finish.
    this.map.el.inert = true;
    this.layer.inert = true;
    let closingDone = false;
    try {
      // One meeting at a time: the scene, then every scene that belongs to the same meeting (front matter `follows`),
      // without going back to the map in between. A scene jump unlocks the next marker on the map.
      const held: string[] = [];
      for (let current: string | undefined = id; current; current = g.followUp(held)?.id) {
        held.push(current);
        this.playing = current;
        if (current === 'term-first-allocation' && !g.state.flags.budget_deferred) {
          // the first green case opens straight onto its pages. It plays as a scene when the ceiling vote was deferred
          // (Fontes says which authority the pages carry), and the final allocation always does: Fontes has things to
          // say before the reserve (what a reserve leaves untouched, what was kept at the mid-term review)
          await showTermBudget(this.root, g, 'budget-sign');
          g.completeScene(current);
        } else {
          const runner = g.startScene(current, { showLocked: this.devShowLocked() });
          // the last button says whether the meeting goes on: any scene written to follow this one may still open
          const more = this.content.scenes.some((other) => g.hostsOf(other).some((host) => held.includes(host)) && !g.state.completedScenes.includes(other.id));
          const next = await this.vn.play(runner, g.scene(current)!.meta.title, more ? 'Continue' : 'Return to the map');
          if (g.turnDef()?.closing === current) closingDone = true;
          g.completeScene(current, next);
          for (const warning of runner.warnings) console.warn(`[scene ${current}]`, warning);
        }
        if (g.state.ended) break;
      }
      if (!this.vn.el.hidden) await this.vn.close();
    } finally {
      this.setHighlight([]);
      this.playing = null;
      this.busy = false;
      this.map.el.inert = false;
      this.layer.inert = false;
      this.layer.classList.remove('hidden-ui');
      this.saveProgress();
      this.refresh();
    }
    // DATA-SCHEMAS: the turn's closing scene ends the turn when finished
    if (g.state.ended) {
      await this.showEnd();
      return;
    }
    // ...unless optional matters are still on the map: the player ends the turn with the button, as on any other turn
    if (closingDone && g.canEndTurn() && g.availableScenes().length === 0) {
      void this.endTurn();
      return;
    }
  }

  private async endTurn(acceptDefaults = false) {
    const g = this.game;
    if (!g || !g.canEndTurn() || this.busy || g.state.flags.desk_budget === true) return;
    const pending = g.unattendedOrders();
    if (!acceptDefaults && pending.length) {
      if (this.root.querySelector('[data-pending-orders]')) return;
      const body = h('div', { 'data-pending-orders': 'true', style: 'max-height:65vh;overflow:auto' },
        h('p', {}, 'If you end the turn now, these decisions take effect.'),
        ...pending.map(order => h('p', {}, h('strong', {}, order.title), h('br'), order.notice)),
        h('button', { class: 'btn', onclick: () => dialog.querySelector<HTMLButtonElement>('.x')?.click() }, 'Return to the map'),
        h('button', { class: 'btn primary', onclick: () => { dialog.remove(); void this.endTurn(true); } }, 'Let the offices proceed'));
      const dialog = this.modal('Unanswered requests', body);
      return;
    }
    this.busy = true;
    this.hideInfo();
    this.cancelTargeting();
    const closingTurn = g.state.turnIndex;
    const res = g.endTurn();
    sound.play('end-turn');
    if (res.firedCrises.length) sound.play('crisis-alert');
    this.layer.classList.add('hidden-ui');
    if (res.edition.papers.length) {
      await showTablet(this.root, this.tabletOptions(
        res.edition,
        'news',
        res.ended ? 'The term goes on — to be continued.' : `Next: ${g.state.dateLabel}`,
        'Continue  ›',
      ));
    }
    this.layer.classList.remove('hidden-ui');
    this.busy = false;
    this.saveProgress();
    if (res.ended) {
      await this.showEnd();
      return;
    }
    this.refresh();
    const awards = earnedNames(g.state, closingTurn);
    if (awards.length) this.flash('Unlocked · ' + awards.join('  ·  '));
  }

  private async showEnd() {
    const awards = this.game?.fullTerm ? earnedNames(this.game.state) : [];
    sound.music('title-theme');
    this.layer.hidden = true;
    this.map.el.classList.add('dim');
    const el = h('div', { class: 'title-screen overlay open' },
      h('div', { class: 'title-card paper' },
        h('div', { class: 'title-kicker' }, this.game?.state.dateLabel ?? ''),
        h('h1', { class: 'title-name small' }, this.game?.fullTerm ? 'End of the first term' : 'To be continued'),
        h('div', { class: 'title-sub' }, this.game?.fullTerm ? 'Republic of Kunasai' : 'This is as far as the story goes for now.'),
        awards.length ? h('div', { class: 'title-save', role: 'status' },
          'Achievements · ' + awards.join('  ·  ')) : null,
        h('div', { class: 'title-buttons' }, h('button', { class: 'btn primary', onclick: () => { el.remove(); this.game = null; this.showTitle(); } }, 'Back to title'))));
    this.root.append(el);
  }
}

