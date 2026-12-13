import type { Game } from '../game/game';
import { budgetCostPerTurn, currentBudget, type BudgetChoice } from '../game/politics';
import { serviceCostShare } from '../core/control';
import { allocationRefusal, allocationRefusalText, allocationRoom, commitMinistryTotals, inheritedBudget, reserveAllocation } from '../game/term';
import { TIERS, type Tier } from '../content/schema';
import { clear, h } from './dom';
import { bn } from './format';
import './term-documents.css';
import './budget-book.css';

const labels: Record<Tier, string> = { cut: 'Reduce', low: 'Maintain', regular: 'Increase', high: 'Expand' };

export function showTermBudget(root: HTMLElement, game: Game, mode: string): Promise<void> {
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
  let page = 0;
  return new Promise(resolve => {
    const heading = h('h2', { id: 'term-budget-title' }, draft ? 'Treasury working papers' : final ? 'Final allocation' : 'Ministry allocations');
    const brief = h('section', { class: 'folio-brief' });
    const body = h('div', { class: 'folio-choices' });
    const number = h('span');
    const summary = h('p', { class: 'folio-total', 'aria-live': 'polite' });
    const sign = h('button', { class: 'folio-sign' }, draft ? 'Save working copy' : 'Sign');
    const prior = h('button', {}, 'Previous');
    const next = h('button', {}, 'Next');
    const reserve = final ? h('button', { onclick: () => {
      reserveAllocation(state);
      finish();
    } }, 'Keep in reserve') : null;
    const overlay = h('div', { class: 'screen-overlay overlay open treasury', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'term-budget-title' },
      h('div', { class: 'budget-book' },
        h('div', { class: 'folio verso' },
          h('img', { src: 'identity/kunasai-arms.svg', alt: '' }),
          h('small', {}, 'Republic of Kunasai'), heading, brief),
        h('div', { class: 'folio recto' },
          h('header', {}, h('small', {}, 'Treasury'), number),
          h('h3', {}, 'Proposed spending'), body, summary,
          h('div', { class: 'folio-actions' }, reserve, sign),
          h('footer', {}, prior, next))));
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
      summary.textContent = draft ? `${bn(total)} per turn · Senate room not yet set` :
        refusal ? `${bn(total)} per turn · ${allocationRefusalText(refusal, state, content, final)}` :
        `${bn(total)} per turn · ${bn(Math.max(0, ceiling - total))} remaining`;
      prior.disabled = page === 0;
      next.disabled = page === ministries.length - 1;
      if (focus) body.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
    prior.onclick = () => { page--; render(true); };
    next.onclick = () => { page++; render(true); };
    sign.onclick = () => {
      if (draft) for (const [id, choice] of Object.entries(choices)) state.flags['budget_draft.' + id] = choice.tier;
      else if (!commitMinistryTotals(state, content, choices, final)) {
        // never a silent refusal: the engine's reason goes on the summary line and the case stays open
        const refusal = allocationRefusal(state, content, choices, final);
        summary.textContent = `${bn(budgetCostPerTurn(ministries, choices, state))} per turn · ${refusal ? allocationRefusalText(refusal, state, content, final) : 'Not signed'}`;
        return;
      }
      finish();
    };
    overlay.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const items = [...overlay.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
      else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
    });
    root.append(overlay);
    render(true);
  });
}
