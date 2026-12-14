import type { Actor, GameState } from '../core/types';
import { placeName, placeSubtitle, type Place } from './places';
import { h } from './dom';
import { avatarPortraitStems, loadPortrait } from './portraits';

// Only unique personal names can identify someone without the surrounding dialogue.
export class ScenePeople {
  private names = new Map<string, Actor | Place>();
  private pattern?: RegExp;
  private anchor?: HTMLElement;
  readonly card = h('aside', { class: 'vn-person-card', hidden: true, role: 'tooltip', id: 'vn-person-card' });

  constructor(private state: () => GameState, private places: Place[] = []) {}

  refresh() {
    this.close();
    this.names.clear();
    const ambiguous = new Set<string>();
    for (const actor of Object.values(this.state().actors)) {
      if (actor.kind !== 'character') continue;
      const parts = actor.name.split(/\s+/);
      for (const name of new Set([actor.name, ...parts.filter(p => p.length > 2 && !['Archbishop', 'III', 'Dr.'].includes(p))])) {
        if (this.names.get(name)?.name === actor.name) continue;
        if (this.names.has(name)) ambiguous.add(name);
        else this.names.set(name, actor);
      }
    }
    for (const name of ambiguous) this.names.delete(name);
    for (const place of this.places) {
      for (const name of [place.name, ...(place.aliases ?? [])]) this.names.set(name, place);
    }
    const names = [...this.names.keys()].sort((a, b) => b.length - a.length);
    const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    this.pattern = names.length ? new RegExp('(?<![\\p{L}\\p{N}])(?:' + names.map(escape).join('|') + ')(?![\\p{L}\\p{N}])', 'gu') : undefined;
  }

  annotate(root: HTMLElement, choice = false) {
    if (!this.pattern) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);
    for (const node of nodes) {
      const fragment = document.createDocumentFragment();
      let offset = 0;
      for (const match of node.data.matchAll(this.pattern)) {
        fragment.append(node.data.slice(offset, match.index));
        const entry = this.names.get(match[0])!;
        const label = h('span', { class: 'description' in entry ? 'vn-place-name' : 'vn-person-name' }, match[0]);
        this.bind(label, entry, choice);
        fragment.append(label);
        offset = match.index! + match[0].length;
      }
      if (offset) node.replaceWith(fragment, node.data.slice(offset));
    }
  }

  bind(label: HTMLElement, entry: Actor | Place, choice = false) {
    if (!choice) label.tabIndex = 0;
    const show = () => {
      if (this.anchor === label) return;
      this.close();
      this.anchor = label;
      label.setAttribute('aria-describedby', this.card.id);
      this.card.replaceChildren();
      if ('description' in entry) {
        this.card.append(h('div', {}, h('strong', {}, placeName(entry, this.state())),
          h('div', { class: 'info-sub' }, placeSubtitle(entry, this.state())), h('div', {}, entry.description)));
      } else {
        if (entry.portrait) {
          const img = h('img', { alt: '' });
          const face = h('span', { class: 'vn-card-face' }, img);
          this.card.append(face);
          const stems = avatarPortraitStems(entry.portrait);
          loadPortrait(img, stems);
        }
        const party = entry.party && (this.state().actors[entry.party]?.name ?? entry.party.toUpperCase());
        this.card.append(h('div', {}, h('strong', {}, entry.name), entry.role && h('div', {}, entry.role), party && h('small', {}, party)));
      }
      this.card.hidden = false;
      const rect = label.getBoundingClientRect();
      const card = this.card.getBoundingClientRect();
      this.card.style.left = Math.max(8, Math.min(rect.left, innerWidth - card.width - 8)) + 'px';
      this.card.style.top = Math.max(8, rect.bottom + card.height + 8 < innerHeight ? rect.bottom + 6 : rect.top - card.height - 6) + 'px';
    };
    label.addEventListener('pointerenter', show);
    label.addEventListener('pointerleave', () => { if (document.activeElement !== label) this.close(); });
    label.addEventListener('focus', show);
    label.addEventListener('blur', () => this.close());
    if (!choice) {
      label.addEventListener('click', e => { e.stopPropagation(); show(); });
      label.addEventListener('keydown', e => {
        if (['Enter', ' ', 'Escape'].includes(e.key)) {
          e.stopPropagation();
          e.preventDefault();
          if (e.key === 'Escape') this.close(); else show();
        }
      });
    }
  }

  close() {
    this.anchor?.removeAttribute('aria-describedby');
    this.anchor = undefined;
    this.card.hidden = true;
  }
}
