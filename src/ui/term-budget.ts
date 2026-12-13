import type { Game } from '../game/game';
import { budgetCostPerTurn, currentBudget, type BudgetChoice } from '../game/politics';
import { serviceCostShare } from '../core/control';
import { allocationRefusal, allocationRefusalText, allocationRoom, commitMinistryTotals, inheritedBudget, reserveAllocation } from '../game/term';
import { TIERS, type Tier } from '../content/schema';
import { clear, h } from './dom';
import { bn } from './format';
import { sound } from './audio';
import './term-documents.css';
import './budget-book.css';

const labels: Record<Tier, string> = { cut: 'Reduce', low: 'Maintain', regular: 'Increase', high: 'Expand' };

function cover() {
  return h('button', { class: 'treasury-cover', 'aria-label': 'Open the budget book' },
    h('span', {}, 'Republic of Kunasai'), h('strong', {}, 'Budget of the Republic'), h('em', {}, 'Treasury'));
}

export function draftOnDesk(game: Game) {
  const flags = game.state.flags;
  return game.fullTerm && !flags.first_budget_signed &&
    (flags.budget_folio !== undefined || game.content.ministries.some(m => flags['budget_draft.' + m.id] !== undefined));
}

export function budgetPreview(game: Game) {
  const holder = h('div', { class: 'treasury-mini', inert: true, 'aria-hidden': 'true' });
  if (game.state.flags.budget_closed) holder.append(cover());
  else mountBudget(holder, game, 'budget-draft', () => {}, true);
  return holder;
}

export function showTermBudget(root: HTMLElement, game: Game, mode: string): Promise<void> {
  return new Promise(resolve => mountBudget(root, game, mode, resolve));
}

function mountBudget(root: HTMLElement, game: Game, mode: string, resolve: () => void, preview = false) {
  const { state, content } = game;
  const draft = mode === 'budget-draft';
  const final = mode === 'budget-final';
  const ministries = content.ministries;
  const baseline = inheritedBudget(content);
  const current = currentBudget(state, ministries);
  const choices: Record<string, BudgetChoice> = {};
  for (const ministry of ministries) {
    const proposal = state.flags['budget_draft.' + ministry.id] as Tier;
    choices[ministry.id] = (final ? current[ministry.id] : ministry.tiers[proposal] && { tier: proposal }) ?? baseline[ministry.id]!;
  }
  // the room on the summary line is the engine's own (allocationRoom): what is shown as remaining can always be signed
  const ceiling = allocationRoom(state, content, final).room;
  const lastFocus = document.activeElement as HTMLElement | null;
  let page = Math.max(0, ministries.findIndex(m => m.id === state.flags.budget_folio));
  let closed = draft && (state.flags.budget_closed === true || !draftOnDesk(game));
  const heading = h('h2', { id: 'term-budget-title' }, draft ? 'Treasury working papers' : final ? 'Final allocation' : 'Ministry allocations');
  const brief = h('section', { class: 'folio-brief' });
  const body = h('div', { class: 'folio-choices' });
  const number = h('span');
  const summary = h('p', { class: 'folio-total', 'aria-live': 'polite' });
  const sign = h('button', { class: 'folio-sign' }, draft ? 'Put down' : 'Sign');
  const prior = h('button', {}, 'Previous');
  const next = h('button', {}, 'Next');
  const reserve = final ? h('button', { onclick: () => {
    reserveAllocation(state);
    finish();
  } }, 'Keep in reserve') : null;
  const book = h('div', { class: 'budget-book' },
      h('div', { class: 'folio verso' },
        h('img', { src: 'identity/kunasai-arms.svg', alt: '' }),
        h('small', {}, 'Republic of Kunasai'), heading, brief, h('footer', {}, prior)),
      h('div', { class: 'folio recto' },
        h('header', {}, h('small', {}, 'Treasury'), number),
        h('h3', {}, 'Proposed spending'), body, summary,
        !draft && h('div', { class: 'folio-actions' }, reserve, sign),
        h('footer', {}, next)));
  const front = cover();
  const close = h('button', { class: 'close-book' }, 'Close book');
  const overlay = h('div', { class: 'screen-overlay overlay open treasury', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Budget of the Republic' },
    draft && h('div', { class: 'treasury-tools' }, close, sign), draft && front, book);
  function setClosed(value: boolean) {
    closed = value;
    book.hidden = close.hidden = closed;
    front.hidden = !closed;
    if (closed) front.focus({ preventScroll: true });
    else render(true);
    overlay.scrollTop = 0;
  }
  front.onclick = () => setClosed(false);
  close.onclick = () => setClosed(true);
  function finish() {
    overlay.remove();
    lastFocus?.focus();
    resolve();
  }
  function render(focus = false) {
    clear(body);
    const ministry = ministries[page]!;
    const chosen = choices[ministry.id]!;
    const minimum = final ? ministry.tiers[current[ministry.id]?.tier ?? baseline[ministry.id]!.tier]?.fc ?? 0 : 0;
    const options = TIERS.filter(tier => ministry.tiers[tier] && ministry.tiers[tier]!.fc >= minimum);
    clear(brief);
    brief.dataset.hand = String(page % 4);
    number.textContent = `Folio ${String(page + 1).padStart(2, '0')} / ${ministries.length}`;
    brief.append(h('h3', {}, ministry.name),
      h('div', { class: 'folio-minister' }, ministry.minister ?? ''),
      h('small', {}, 'Initiatives'),
      h('ul', {}, ...ministry.initiatives.map(i => h('li', {}, i.name))));
    body.append(...options.map(tier => h('button', {
        'aria-pressed': String(chosen.tier === tier),
        onclick: () => { choices[ministry.id] = { tier }; render(true); },
      }, h('span', {}, labels[tier]), h('span', {}, bn(ministry.tiers[tier]!.fc * serviceCostShare(state, ministry.id))))));
    // what the Treasury pays: Health and Education cost it less for the same total where users pay for the service
    const total = budgetCostPerTurn(ministries, choices, state);
    // the working papers are only a proposal: they are compared with the room but never refused
    const refusal = allocationRefusal(state, content, choices, final);
    sign.disabled = !draft && refusal !== null;
    summary.textContent = draft && state.flags.budget_ceiling === undefined ? `${bn(total)} per turn · Senate room not yet set` :
      refusal ? `${bn(total)} per turn · ${allocationRefusalText(refusal, state, content, final)}` :
      `${bn(total)} per turn · ${bn(Math.max(0, ceiling - total))} remaining`;
    prior.disabled = page === 0;
    next.disabled = page === ministries.length - 1;
    if (focus) body.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }
  function turn(direction: -1 | 1) {
    page += direction;
    sound.play('document-open');
    render(true);
    overlay.scrollTop = 0;
  }
  prior.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  sign.onclick = () => {
    if (draft) {
      state.flags.budget_closed = closed;
      state.flags.budget_folio = ministries[page]!.id;
      for (const [id, choice] of Object.entries(choices)) state.flags['budget_draft.' + id] = choice.tier;
    }
    else if (!commitMinistryTotals(state, content, choices, final)) {
      // never a silent refusal: the engine's reason goes on the summary line and the case stays open
      const refusal = allocationRefusal(state, content, choices, final);
      summary.textContent = `${bn(budgetCostPerTurn(ministries, choices, state))} per turn · ${refusal ? allocationRefusalText(refusal, state, content, final) : 'Not signed'}`;
      return;
    }
    finish();
  };
  overlay.addEventListener('keydown', event => {
    if (draft && event.key === 'Escape') { event.stopPropagation(); sign.click(); return; }
    if (event.key !== 'Tab') return;
    const items = [...overlay.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')].filter(b => !b.closest('[hidden]'));
    if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
    else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
  });
  if (preview) {
    render();
    heading.removeAttribute('id');
    root.append(book.cloneNode(true));
    return;
  }
  root.append(overlay);
  setClosed(closed);
}
