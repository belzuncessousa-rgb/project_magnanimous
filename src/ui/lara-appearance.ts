import { h } from './dom';
import { labelOf, normalizeLaraLook, type LaraLook } from './lara';
import { browseLaraLook } from './lara-catalog';
import { loadPortrait } from './portraits';

import { paintLara } from './lara-portrait';

const selectors = [['outfit', 'Outfit'], ['hair', 'Hairstyle'], ['demeanor', 'Pose & expression'], ['accessory', 'Accessory']] as const;

export function laraAppearance(initialLook: LaraLook, onChange: (look: LaraLook) => void): HTMLElement {
  let look = normalizeLaraLook(initialLook);
  const frame = h('div', { class: 'look-portrait' });
  const status = h('p', { class: 'look-note', role: 'status' });
  const note = h('p', { class: 'look-note', hidden: true });
  status.classList.add('look-announcement');
  let pending: HTMLCanvasElement | undefined;

  const render = (announce = false) => {
    const labels = rows.map(({ field, value }) => {
      const label = labelOf(field, look[field]);
      value.textContent = label;
      return label;
    });
    const description = labels.join(', ');
    const canvas = h('canvas', { role: 'img', 'aria-label': 'Lara Vento, ' + description });
    pending = canvas;
    note.hidden = true;
    if (announce) status.textContent = description;
    paintLara(canvas, look).then(() => {
      if (pending === canvas) frame.replaceChildren(canvas);
    }).catch(() => {
      if (pending !== canvas) return;
      const img = h('img', { alt: 'Lara Vento, standard portrait' });
      frame.replaceChildren(img);
      loadPortrait(img, ['lara-standing', 'lara-seated', 'lara']);
      note.textContent = 'Custom portrait unavailable. Showing Lara’s standard portrait.';
      note.hidden = false;
      status.textContent = note.textContent;
    });
  };

  const rows = selectors.map(([field, label]) => {
    const step = (direction: 1 | -1) => {
      const updated = browseLaraLook(look, field, direction);
      look = updated;
      onChange(look);
      render(true);
    };
    const previous = h('button', { class: 'look-step', type: 'button', 'aria-label': `Previous ${label.toLowerCase()}`, onclick: () => step(-1) }, '‹');
    const next = h('button', { class: 'look-step', type: 'button', 'aria-label': `Next ${label.toLowerCase()}`, onclick: () => step(1) }, '›');
    const value = h('span', { class: 'look-value' });
    const row = h('div', {
      class: 'look-row', role: 'group', 'aria-label': label,
      onkeydown: (event) => {
        const key = (event as KeyboardEvent).key;
        if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
        event.preventDefault();
        step(key === 'ArrowLeft' ? -1 : 1);
      },
    },
    h('span', { class: 'look-label' }, label), previous, value, next);
    return { field, row, value };
  });
  render();
  return h('div', { class: 'look' }, frame, h('div', { class: 'look-controls' }, ...rows.map(({ row }) => row), note, status));
}
