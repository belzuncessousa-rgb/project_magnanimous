import { h } from './dom';
import { labelOf, normalizeLaraLook, type LaraLook } from './lara';
import { browseLaraLook, laraPortraitStems } from './lara-catalog';
import { loadPortrait } from './portraits';

const selectors = [['outfit', 'Outfit'], ['hair', 'Hairstyle'], ['demeanor', 'Pose & expression']] as const;

export function laraAppearance(initialLook: LaraLook, onChange: (look: LaraLook) => void): HTMLElement {
  let look = normalizeLaraLook(initialLook);
  const frame = h('div', { class: 'look-portrait' });
  const status = h('p', { class: 'look-note', role: 'status' });
  const note = h('p', { class: 'look-note', hidden: true });
  status.classList.add('look-announcement');
  let pending: HTMLImageElement | undefined;

  const render = (announce = false) => {
    const labels = rows.map(({ field, value }) => {
      const label = labelOf(field, look[field]);
      value.textContent = label;
      return label;
    });
    const description = labels.join(', ');
    const img = h('img', { alt: `Lara Vento, ${description}` });
    const stems = laraPortraitStems(look);
    pending = img;
    note.hidden = true;
    if (announce) status.textContent = description;
    loadPortrait(img, stems, (index) => {
      if (pending !== img) return;
      if (index > 0 && stems[0]?.startsWith('lara/combinations/')) {
        console.info('[lara] Portrait unavailable:', stems[0]);
        img.alt = 'Lara Vento, standard portrait';
        note.textContent = 'Showing Lara’s standard portrait while this portrait is unavailable.';
        note.hidden = false;
        status.textContent = note.textContent;
      }
      frame.replaceChildren(img);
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
