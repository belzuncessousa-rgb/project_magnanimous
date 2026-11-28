import type { GameState } from '../core/types';
import { h } from './dom';

const projectNames = [
  '',
  'Ibira rare-earth development',
  'Technology and university hub',
  'Mognagna water system',
  'National railway',
  'Ibira river network',
  'Housing and sanitation',
];

export function showProjectFiles(root: HTMLElement, state: GameState): void {
  const previous = document.activeElement as HTMLElement | null;
  const close = () => { overlay.remove(); previous?.focus(); };
  const papers = [1, 2].flatMap(round => {
    const id = Number(state.flags[round === 1 ? 'great_project' : 'great_project2'] ?? 0);
    if (!projectNames[id]) return [];
    const key = 'project' + round;
    const status = state.flags[key + '_operating'] ? 'First phase in service'
      : state.flags[key + '_awarded'] ? 'Work order issued'
      : state.flags[key + '_held'] ? 'Estimate held' : 'Priority selected';
    return [h('section', { class: 'budget-row' },
      h('div', { class: 'budget-name' }, h('strong', {}, projectNames[id]!), h('span', {}, status),
        state.flags[key + '_inspection'] ? h('span', {}, 'Site inspection filed') : null))];
  });
  const closeButton = h('button', { class: 'btn primary', onclick: close }, 'Close folder');
  const overlay = h('div', { class: 'screen-overlay overlay open', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'project-files-title' },
    h('div', { class: 'screen-card paper budget' },
      h('div', { class: 'screen-head' }, h('h2', { id: 'project-files-title' }, 'Great Project Files')),
      h('div', { class: 'budget-rows' }, ...papers),
      h('div', { class: 'screen-foot' }, closeButton)));
  overlay.onkeydown = event => {
    if (event.key === 'Escape') close();
    if (event.key === 'Tab') event.preventDefault();
  };
  root.append(overlay);
  closeButton.focus();
}
