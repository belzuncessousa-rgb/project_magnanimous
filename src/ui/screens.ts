// Budget screen ([open: budget]) and Congress vote screen ([vote: bill-id]). Modal over VN mode.
import type { ResourceAmounts } from '../core/effects';
import { canAfford } from '../core/effects';
import type { GameState } from '../core/types';
import { TIERS, type Bill, type Ministry, type Tier } from '../content/schema';
import { debtInterestDue, formulaFC, interestRate } from '../core/turn';
import { debtMeterWords } from '../core/fiscal';
import {
  applyBudget,
  budgetCostPerTurn,
  currentBudget,
  canReturnToDraft, CONSTITUTIONAL, constitutionalVote,
  dealsCost,
  favoursLeft,
  filedClauses,
  projectVote,
  resolveVote,
  returnToDraft,
  STANCE_WORD,
  VOTE,
  whipOptions,
  type BudgetChoice,
  type VoteResult,
} from '../game/politics';
import { applyDebtPolicy, debtLimits, debtPreview, type DebtPolicy } from '../game/debt';
import { CANDIDATES, candidateName, candidateWord } from '../game/election';
import { TUNING } from '../core/tuning';
import type { Geometry } from './map';
import { clear, h, s } from './dom';
import { letterhead, showDossier, type DossierPage } from './dossier';
import { bn, costText as fmtCost, pct1 } from './format';

const TIER_LABEL: Record<Tier, string> = { cut: 'Cut', low: 'Low', regular: 'Regular', high: 'High' };

const costText = (c: ResourceAmounts) => fmtCost(c) || 'Free';

const screenReturnFocus = new WeakMap<HTMLElement, HTMLElement | null>();

function overlay(root: HTMLElement, cls: string, card: HTMLElement): HTMLElement {
  const previousFocus = document.activeElement as HTMLElement | null;
  const title = card.querySelector<HTMLElement>('.screen-head h2');
  if (title) title.id = 'decision-screen-title';
  const o = h('div', {
    class: `screen-overlay overlay ${cls}`,
    role: 'dialog', 'aria-modal': 'true',
    'aria-labelledby': title ? title.id : undefined,
  }, card);
  screenReturnFocus.set(o, previousFocus);
  o.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusables = [...o.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter(el => el.getClientRects().length > 0);
    if (!focusables.length) { event.preventDefault(); return; }
    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  root.append(o);
  requestAnimationFrame(() => {
    const initial = o.querySelector<HTMLElement>('button[aria-pressed="true"]')
      ?? o.querySelector<HTMLElement>('button.primary:not(:disabled)')
      ?? o.querySelector<HTMLElement>('button:not(:disabled), input:not(:disabled)');
    initial?.focus({ preventScroll: true });
    if (o.scrollHeight > o.clientHeight) o.scrollTop = 0;
    requestAnimationFrame(() => o.classList.add('open'));
  });
  return o;
}

function close(o: HTMLElement): Promise<void> {
  o.classList.remove('open');
  return new Promise((r) => setTimeout(() => {
    o.remove();
    const previousFocus = screenReturnFocus.get(o);
    if (previousFocus?.isConnected) previousFocus.focus();
    r();
  }, 300));
}

/** The state rows of the election return: each state still in the count and who led there (flags written by the
 *  count, src/game/election.ts writeElectionReasons). No shares. */
export function electionStateRows(state: GameState): { id: string; name: string; leader: string }[] {
  return Object.values(state.regions).flatMap(region => {
    const leader = state.flags['election.leader.' + region.id];
    return typeof leader === 'string' ? [{ id: region.id, name: region.name, leader }] : [];
  });
}

export function showElectionReturn(root: HTMLElement, state: GameState, geo?: Geometry): Promise<void> {
  const field = CANDIDATES.flatMap((id, index) => {
    const count = state.flags['election.total.' + id];
    if (typeof count !== 'number') return [];
    const name = candidateName(state, id), word = candidateWord(state, id);
    const face = word === 'vando' || word === 'daur' ? word : word === 'pm' ? (name === 'Pelan Avros' ? 'avros' : null) : id === 'lucas' ? 'belzens' : id;
    const color = ['#33bfab', '#f6b951', '#b09bea'][index]!;
    const bar = h('i'), number = h('b');
    const row = h('div', { class: 'ticket budget-row', style: `--party:${color}` },
      h('img', { alt: '', src: face ? `portraits/web/${face}-standing.webp` : 'identity/kunasai-arms.svg' }),
      h('div', {}, h('strong', {}, name), h('div', { class: 'meter' }, bar)), number);
    return [{ id, word, name, count, row, bar, number, color }];
  });
  const total = field.reduce((sum,c) => sum + c.count, 0) || 1;
  const byState = !!state.flags.pec_electoral_effective;
  const winner = field.find(c => c.word === state.flags.election_winner);
  const counted = field.find(c => c.word === state.flags.return_winner);
  const verdict = winner && counted && state.flags.return_outcome === 'installed'
    ? `Count · ${counted.name} / Certified · ${winner.name}`
    : winner ? `${state.flags.return_pending ? 'Count leader' : 'Elected'} · ${winner.name}` : 'First round · Runoff required';
  const map = s('svg', { viewBox: '20 405 560 640', class: 'returns-map', 'aria-hidden': 'true' });
  const labels = s('g', {});
  const normal = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  const regions = electionStateRows(state).map(({id, name, leader}, i) => {
    const shape = geo?.regions.find(r => r.id === id);
    const polygon = s('polygon', { fill: '#99b3c6', stroke: '#152d42', 'stroke-width': 3,
      points: shape?.polygon.map(pt => pt.join(',')).join(' ') ?? '' });
    map.append(polygon);
    if (shape) {
      const label = s('text', { x: shape.center[0], y: shape.center[1], 'text-anchor': 'middle', fill: '#102337' });
      label.textContent = name;
      labels.append(label);
    }
    const cells = field.map(c => {
      const share = state.flags[`election.share.${id}.${c.id}`];
      const bar = h('i'), value = h('span');
      const cell = h('div', { style: `--party:${c.color}`, 'aria-label': c.name }, h('div', { class: 'meter' }, bar), value);
      const duration = 4800 + i*690 + Math.max(-750, Math.min(750, normal()*480));
      return { share: typeof share === 'number' ? share : null, bar, value, cell, duration };
    });
    const result = h('strong');
    const row = h('div', { class: 'return-state budget-row', 'data-state': id },
      h('div', {}, name, result), ...cells.map(c => c.cell));
    return { row, cells, polygon, result, leader, population: state.regions[id]!.population };
  });
  map.append(labels);
  const population = regions.reduce((sum,r) => sum + r.population,0) || 1;
  const detailed = regions.length && regions.every(r => r.cells.every(c => c.share !== null));
  return new Promise(resolve => {
    const report = h('strong', { 'aria-live': 'polite' });
    let frame = 0, done = false;
    const action = h('button', { class: 'primary', onclick: () => {
      if (!done) { cancelAnimationFrame(frame); draw(Infinity); return; }
      action.disabled = true;
      void close(dialog).then(resolve);
    } }, 'Skip counting');
    const dialog = overlay(root, 'election-return', h('div', { class: 'broadcast' },
      h('div', { class: 'screen-head' }, h('b', {}, 'KTV'), h('h2', {}, 'Election night'), h('strong', {}, byState ? 'States won' : 'Popular vote')),
      map, h('section', {}, ...field.map(c => c.row), h('div', { class: 'election-states' }, ...regions.map(r => r.row))),
      h('footer', {}, report, action)));
    dialog.addEventListener('keydown', e => { if (e.key === 'Escape') action.click(); });
    const start = performance.now();
    function draw(t: number) {
      if (!dialog.isConnected) return;
      const sums = field.map(() => 0);
      let called = 0;
      for (const r of regions) {
        const ready = r.cells.every(c => t >= c.duration);
        if (ready) called++;
        r.cells.forEach((cell,j) => {
          const share = (cell.share ?? 0) * Math.min(1, t / cell.duration);
          if (cell.share !== null) {
            cell.value.textContent = pct1(share*100);
            cell.bar.style.width = share*100 + '%';
          } else cell.cell.hidden = true;
          const c = field[j]!;
          if (ready && c.word === r.leader) {
            r.polygon.setAttribute('fill', c.color);
            r.result.textContent = c.name;
          }
          sums[j]! += byState ? Number(ready && c.word === r.leader) : share*r.population/population;
        });
      }
      done = called === regions.length;
      field.forEach((c,i) => {
        const share = done ? c.count/total : byState ? sums[i]!/total : sums[i]!;
        c.bar.style.width = share*100 + '%';
        c.number.textContent = byState ? String(done ? c.count : sums[i]) : pct1(share*100);
      });
      const status = done ? verdict : `Counting · ${called} of ${regions.length} states called`;
      if (report.textContent !== status) report.textContent = status;
      if (done) action.textContent = 'Close';
      else frame = requestAnimationFrame(now => draw(now - start));
    }
    draw(!detailed || matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : 0);
  });
}
// ------------------------------------------------------------------------------------------------ budget

/**
 * The budget as a desk document (author direction 2026-11-28): one sheet per ministry, then a summary sheet to sign.
 * Only names and costs are shown — never effects, never explanations.
 *   formal = true  → the green document case; signing applies the budget.
 *   formal = false → loose working papers for the simulation; nothing is applied.
 */
export async function showBudget(root: HTMLElement, state: GameState, ministries: Ministry[], formal = true): Promise<boolean> {
  if (!ministries.length) return false;
  const choices: Record<string, BudgetChoice> = {};
  const cur = currentBudget(state, ministries);
  for (const m of ministries) {
    const tiers = TIERS.filter((t) => m.tiers[t]);
    choices[m.id] = cur[m.id] ?? { tier: tiers.includes('regular') ? 'regular' : tiers[0]! };
    if (choices[m.id]!.tier === 'low' && !choices[m.id]!.initiative) choices[m.id]!.initiative = m.initiatives[0]?.id;
  }
  let signed = false;
  const office = 'Ministry of the Treasury';
  const ministryPage = (m: Ministry): DossierPage => ({
    tab: m.name,
    render: () => {
      const c = choices[m.id]!;
      const tiers = TIERS.filter((t) => m.tiers[t]);
      const sheet = h('div', { class: 'sheet sheet-budget' },
        formal ? letterhead(office) : h('div', { class: 'sheet-draft-mark' }, 'Working draft'),
        h('h2', { class: 'sheet-title' }, m.name),
        m.minister ? h('p', { class: 'sheet-sub' }, m.minister) : '');
      const list = h('div', { class: 'budget-lines', role: 'radiogroup', 'aria-label': `${m.name} allocation` });
      for (const t of tiers) {
        const on = c.tier === t;
        list.append(h('button', {
          class: `budget-line${on ? ' chosen' : ''}`, role: 'radio', 'aria-checked': String(on),
          onclick: () => {
            choices[m.id] = { tier: t, initiative: t === 'low' ? (c.initiative ?? m.initiatives[0]?.id) : undefined };
            sheet.replaceWith(ministryPage(m).render());
          },
        }, h('span', { class: 'budget-mark', 'aria-hidden': 'true' }), h('span', { class: 'budget-line-name' }, TIER_LABEL[t]),
          h('span', { class: 'budget-line-cost' }, `${bn(m.tiers[t]!.fc)} per period`)));
      }
      sheet.append(list);
      if (m.initiatives.length) {
        const keepOne = c.tier === 'low';
        sheet.append(h('h3', { class: 'sheet-section' }, keepOne ? 'Programme kept' : 'Programmes'),
          h('ul', { class: 'budget-programmes' }, ...m.initiatives.map((i) => {
            const funded = c.tier === 'regular' || c.tier === 'high' || (keepOne && c.initiative === i.id);
            return h('li', { class: funded ? 'funded' : 'unfunded' },
              keepOne
                ? h('button', { class: `programme-pick${c.initiative === i.id ? ' chosen' : ''}`, 'aria-pressed': String(c.initiative === i.id), onclick: () => { c.initiative = i.id; sheet.replaceWith(ministryPage(m).render()); } }, i.name)
                : h('span', {}, i.name),
              i.costOnce ? h('span', { class: 'budget-line-cost' }, `${bn(i.costOnce)} once`) : '');
          })));
      }
      return sheet;
    },
  });
  const summary: DossierPage = {
    tab: formal ? 'Signature' : 'Totals',
    render: () => {
      const fc = budgetCostPerTurn(ministries, choices);
      const free = formulaFC(state) - debtInterestDue(state);
      const over = fc > free;
      return h('div', { class: 'sheet sheet-budget sheet-summary' },
        formal ? letterhead(office) : h('div', { class: 'sheet-draft-mark' }, 'Working draft'),
        h('h2', { class: 'sheet-title' }, formal ? 'Budget of the Republic' : 'Draft totals'),
        h('table', { class: 'budget-totals' },
          h('tbody', {},
            ...ministries.map((m) => h('tr', {}, h('th', {}, m.name), h('td', {}, TIER_LABEL[choices[m.id]!.tier]), h('td', {}, bn(m.tiers[choices[m.id]!.tier]!.fc)))),
            h('tr', { class: 'total' }, h('th', {}, 'Total per period'), h('td', {}), h('td', {}, bn(fc))),
            h('tr', { class: `available${over ? ' over' : ''}` }, h('th', {}, 'Available per period'), h('td', {}), h('td', {}, bn(free))))),
        formal ? h('div', { class: `signature-line${signed ? ' signed' : ''}` }, h('span', { class: 'signature' }, 'Lara Vento'), h('small', {}, 'President of the Republic')) : '');
    },
  };
  return showDossier(root, {
    variant: formal ? 'case' : 'papers',
    title: formal ? 'Budget of the Republic' : 'Budget working papers',
    pages: [...ministries.map(ministryPage), summary],
    finish: formal ? { label: 'Sign the budget', onFinish: () => { signed = true; applyBudget(state, ministries, choices); } } : undefined,
    closeLabel: 'Put the papers down',
  });
}

// ------------------------------------------------------------------------------------------------ vote

const STANCE_ORDER: Record<string, number> = { for: 0, leaning: 1, undecided: 2, against: 3 };

/**
 * Congress as a hemicycle: one dot per seat, filled left to right by stance (for → leaning → undecided → against),
 * each party a contiguous block, with the majority line marked. Pure SVG, regenerated on every deal change.
 */
function hemicycle(parties: { party: string; name: string; seats: number; stance: string }[], majority: number): SVGSVGElement {
  const NS = 'http://www.w3.org/2000/svg';
  const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  };
  const total = parties.reduce((n, p) => n + p.seats, 0);
  const rows = total > 120 ? 7 : total > 60 ? 5 : 4;
  const r0 = 46, r1 = 100;
  const radii = Array.from({ length: rows }, (_, i) => r0 + (i * (r1 - r0)) / (rows - 1));
  const sumR = radii.reduce((a, b) => a + b, 0);
  const counts = radii.map((r) => Math.round((total * r) / sumR));
  counts[rows - 1]! += total - counts.reduce((a, b) => a + b, 0);
  const seats: { x: number; y: number; a: number }[] = [];
  radii.forEach((r, i) => {
    const n = counts[i]!;
    for (let k = 0; k < n; k++) {
      const a = Math.PI - (n === 1 ? Math.PI / 2 : (k * Math.PI) / (n - 1));
      seats.push({ x: 110 + r * Math.cos(a), y: 108 - r * Math.sin(a), a });
    }
  });
  seats.sort((p, q) => q.a - p.a);
  const ordered = [...parties].sort((p, q) => (STANCE_ORDER[p.stance] ?? 9) - (STANCE_ORDER[q.stance] ?? 9) || q.seats - p.seats);
  const svg = el('svg', { class: 'vote-hemicycle', viewBox: '0 0 220 116', role: 'img' });
  svg.setAttribute('aria-label', ordered.map((p) => `${p.name}: ${p.seats} seats, ${p.stance}`).join('; '));
  let at = 0;
  for (const p of ordered) {
    const g = el('g', { class: `hemi-party stance-${p.stance}` });
    const title = el('title', {}); title.textContent = `${p.name} — ${p.seats} seats`; g.append(title);
    for (let k = 0; k < p.seats && at < seats.length; k++, at++) {
      const s = seats[at]!;
      g.append(el('circle', { cx: s.x.toFixed(2), cy: s.y.toFixed(2), r: 3.3 }));
    }
    svg.append(g);
  }
  // majority marker: the angle where seat number `majority` sits
  const m = seats[Math.min(seats.length - 1, majority - 1)];
  if (m) {
    const ux = Math.cos(m.a), uy = -Math.sin(m.a);
    svg.append(el('line', { class: 'hemi-majority', x1: (110 + ux * (r0 - 9)).toFixed(1), y1: (108 + uy * (r0 - 9)).toFixed(1), x2: (110 + ux * (r1 + 7)).toFixed(1), y2: (108 + uy * (r1 + 7)).toFixed(1) }));
  }
  return svg;
}

export function showVote(root: HTMLElement, state: GameState, bill: Bill | undefined): Promise<VoteResult | null> {
  return new Promise((resolve) => {
    if (!bill) { resolve(null); return; }
    const deals: Record<string, string> = {};
    const table = h('div', { class: 'vote-table', tabindex: 0 });
    const outlook = h('div', { class: 'vote-outlook' });
    const chamber = h('div', { class: 'vote-chamber' });
    const spend = h('div', { class: 'vote-spend' });
    const required = constitutionalVote(bill) ? CONSTITUTIONAL.required : VOTE.majority;
    const callBtn = h('button', { class: 'floor-action primary' }, 'Call vote');
    let expanded = 'pm';
    const render = () => {
      const p = projectVote(state, bill, deals);
      clear(table);
      clear(chamber);
      chamber.append(hemicycle(p.parties, required),
        h('div', { class: 'vote-count' }, h('strong', {}, String(Math.round(p.yes))), h('span', {}, `of ${required} needed`)));
      chamber.querySelectorAll('circle').forEach((dot,i) => dot.classList.toggle('backing', i < p.yes));
      for (const row of p.parties) {
        // a constitutional vote: once favours are called in on two benches the option is no longer offered to a third
        const favoursSpent = favoursLeft(bill, deals, state) <= 0;
        const opts = whipOptions(bill, row.party, state)
          .filter(d => deals[row.party] === d.id || !(favoursSpent && (d.id === 'favours' || d.id === 'small')));
        const open = row.party === expanded;
        const toggle = h('button', { class: 'vote-party', 'aria-expanded': String(open) },
          h('span', {}, h('strong', {}, row.name), h('small', {}, STANCE_WORD[row.stance])),
          h('span', {}, String(row.seats)), h('span', {}, deals[row.party] ? '✓' : open ? '−' : '+'));
        const details = h('div', { class: 'vote-deals', hidden: !open },
              ...opts.map((d) => {
                const on = deals[row.party] === d.id;
                return h('button', {
                  class: `deal${on ? ' active' : ''}${d.increments?.includes('corruption') ? ' corrupt' : ''}`,
                  'aria-pressed': String(on),
                  'data-cost': d.id === 'high' && !Object.keys(d.cost).length ? 'Promise' : costText(d.cost),
                  'aria-description': [costText(d.cost), d.id === 'high' ? 'A ministry promised' : '', d.increments?.includes('corruption') ? 'Corruption' : ''].filter(Boolean).join(' · '),
                  onclick: () => { if (on) delete deals[row.party]; else deals[row.party] = d.id;
                    const top = table.scrollTop;
                    render();
                    table.scrollTop = top;
                    table.querySelectorAll<HTMLButtonElement>('.vote-deals:not([hidden]) button')[opts.indexOf(d)]?.focus({ preventScroll: true }); },
                }, d.id === 'high' && row.party === 'opp' ? 'Offer a cabinet position' : d.label);
              }),
              h('div', { class: 'vote-why' }, row.why || row.reason || (!opts.length ? 'No further offers available.' : '')));
        toggle.onclick = () => {
          expanded = toggle.getAttribute('aria-expanded') === 'true' ? '' : row.party;
          for (const button of table.querySelectorAll('button.vote-party')) {
            const active = button === toggle && !!expanded;
            button.setAttribute('aria-expanded', String(active));
            (button.nextElementSibling as HTMLElement).hidden = !active;
            if (button.lastElementChild!.textContent !== '✓') button.lastElementChild!.textContent = active ? '−' : '+';
          }
          if (expanded) details.scrollIntoView({ block: 'nearest' });
        };
        table.append(h('div', { class: 'vote-row' }, toggle, details));
      }
      outlook.textContent = p.outlook;
      const cost = dealsCost(bill, deals, state);
      const ok = canAfford(state, cost);
      spend.textContent = (Object.keys(deals).length ? `Deals: ${costText(cost)}${ok ? '' : ' — more than you have'}` : 'No deals struck')
        + (favoursLeft(bill, deals, state) <= 0 ? ' · Favours are called in on two benches: a constitutional vote takes no more' : '');
      spend.classList.toggle('over', !ok);
      callBtn.disabled = !ok;
    };
    callBtn.addEventListener('click', async () => {
      const r = resolveVote(state, bill, deals);
      if (!r) return;
      callBtn.disabled = true;
      clear(card);
      card.classList.add('division');
      const continueButton = h('button', { class: 'floor-action primary', onclick: async () => { await close(o); resolve(r.result); } }, 'Return to chamber');
      card.append(
        h('div', { class: 'screen-head' }, h('h2', { id: 'decision-screen-title' }, bill.title)),
        chamber,
        h('div', { class: `vote-result result-${r.result}` }, r.result === 'passed' ? 'The bill passes.' : r.result === 'watered' ? 'It passes — watered down.' : 'The bill fails.'),
        h('div', { class: 'division-foot' }, h('span', {}, `${r.yes} votes in favour · ${required} required`), continueButton));
      requestAnimationFrame(() => continueButton.focus());
    });
    // the constitutional package: the filed clauses, one line each, and one way back to the drafting table
    const filed = filedClauses(state, bill);
    const clauses = bill.clauses.length
      ? h('ul', { class: 'vote-clauses' }, ...(filed.length
          ? filed.map(({ alternative }) => h('li', {}, alternative.label))
          : [h('li', {}, 'The text files no change to the current rules.')]))
      : null;
    const draftBtn = canReturnToDraft(state, bill)
      ? h('button', { class: 'btn', 'data-tip': 'Take the text back to the drafting table. This can be done once.', onclick: async () => {
          if (!returnToDraft(state, bill)) return;
          await close(o);
          resolve(null);
        } }, 'Back to the draft')
      : null;
    const motion = h('dialog', { class: 'motion-paper', 'aria-label': bill.title },
      letterhead('Senate of the Republic of Kunasai'), h('h2', {}, bill.title),
      h('h3', {}, 'Text before the Senate'), h('p', {}, bill.summary), clauses,
      h('h3', {}, 'Procedure'), h('p', {}, `Adoption requires ${required} affirmative votes.${constitutionalVote(bill) ? '' : ` With ${VOTE.wateredFrom} to ${required-1} votes, only a revised text may pass.`}`),
      h('small', {}, 'The Clerk shall enter the division in the record of this sitting and transmit the result to the office of the President. The filed text and the tally shall be retained together in the register of proceedings.'),
      h('button', { onclick: () => motion.close() }, 'Close document'));
    motion.onkeydown = e => e.stopPropagation();
    const card = h('div', { class: 'senate-floor' },
      h('div', { class: 'screen-head' }, h('small', {}, 'Republic of Kunasai　 /　 Senate'), h('h2', {}, bill.title)),
      h('section', { class: 'count-panel' }, chamber, h('div', {}, outlook, spend)),
      h('section', { class: 'bench-book' }, h('h3', {}, 'Party benches', h('small', {}, 'Seats')), table,
        h('div', { class: 'floor-actions' }, h('button', { class: 'floor-action', onclick: () => motion.showModal() }, 'Read motion'), draftBtn, callBtn)), motion);
    render();
    const o = overlay(root, 'vote-screen', card);
  });
}

// ------------------------------------------------------------------------------------------------ debt

const POLICY_LABEL: Record<DebtPolicy, string> = { 1: 'Pay down the principal', 2: 'Borrow more from the Fund', 3: 'Status quo' };
const POLICY_NOTE: Record<DebtPolicy, string> = {
  1: 'A fixed amount of principal every turn. The balance falls, and so does the interest.',
  2: 'Cash now. The balance grows, and every future turn pays interest on it.',
  3: 'Interest only. Nothing changes.',
};

/** `[open: debt]`. If the scene already chose a policy (flag debt_policy), only that option is offered.
 *  `turnsLeft` is given in the full term: a loan then adds spending authority for the remaining turns (applyDebtPolicy). */
export function showDebt(root: HTMLElement, state: GameState, turnsLeft?: number): Promise<void> {
  return new Promise((resolve) => {
    const preset = Number(state.flags.debt_policy) as DebtPolicy;
    const allowed: DebtPolicy[] = preset === 1 || preset === 2 || preset === 3 ? [preset] : [1, 2, 3];
    let policy: DebtPolicy = allowed[0]!;
    const lim = debtLimits(state);
    const defaultAmount = (p: DebtPolicy) =>
      p === 1 ? Math.min(lim.payDownMax, TUNING.debt.amortizationPerTurn) : p === 2 ? Math.min(lim.borrowMax, TUNING.debt.borrowAmount) : 0;
    let amount = defaultAmount(policy);
    // what the Fund would offer if the lenders had no limit: the screen says so when the limit is what binds
    const roundOffer = Math.floor((state.nation.debt ?? 0) * TUNING.debt.borrowMaxShareOfBalance * (state.flags.fund_terms_eased ? TUNING.debt.easedBorrowShare : 1));
    const options = h('div', { class: 'debt-options' });
    const control = h('div', { class: 'debt-control' });
    const preview = h('dl', { class: 'debt-preview info-rows' });
    const renderPreview = () => {
      const pv = debtPreview(state, policy, amount);
      clear(preview);
      const rows: [string, string][] = [
        ['Public debt', bn(pv.balance)],
        ['Interest next turn', bn(pv.nextInterest)],
        ...(policy === 1 ? [['Principal next turn', bn(pv.nextPrincipal)] as [string, string]] : []),
        ['Treasury now', bn(pv.fcNow)],
        ['Treasury after next turn, before other spending', bn(pv.fcAfterTurn)],
      ];
      for (const [k, v] of rows) preview.append(h('dt', {}, k), h('dd', {}, v));
      // the debt meter in plain words (core/fiscal.ts), for the balance this decision would leave
      const meter = debtMeterWords(state, policy === 2 ? amount : 0);
      preview.append(h('dt', {}, 'What the debt takes'), h('dd', {}, meter.share), h('dt', {}, 'What lenders see'), h('dd', {}, meter.standing));
      if (policy === 2 && lim.borrowMax < roundOffer) preview.append(h('dt', {}, 'The offer'), h('dd', {}, lim.borrowMax > 0 ? 'The lenders will go no further than this amount.' : 'No lender will add to this balance.'));
    };
    const render = () => {
      clear(options);
      for (const p of allowed) {
        options.append(
          h('button', {
            class: `debt-option${p === policy ? ' active' : ''}`,
            'aria-pressed': String(p === policy),
            onclick: () => {
              policy = p;
              amount = defaultAmount(p);
              render();
            },
          }, h('strong', {}, POLICY_LABEL[p]), h('span', {}, POLICY_NOTE[p])));
      }
      clear(control);
      if (policy !== 3) {
        const max = policy === 1 ? lim.payDownMax : lim.borrowMax;
        const step = policy === 1 ? lim.payDownStep : lim.borrowStep;
        const out = h('output', { class: 'debt-amount' }, bn(amount));
        const slider = h('input', {
          type: 'range', min: 0, max, step, value: amount, class: 'debt-range',
          'aria-label': policy === 1 ? 'Principal per turn' : 'Amount to borrow',
        }) as HTMLInputElement;
        let digits = '';
        const keys = h('div', { class: 'treasury-keys' });
        for (const key of ['7','8','9','4','5','6','1','2','3','.','0','C']) {
          keys.append(h('button', { disabled: key === '.' && Number.isInteger(step),
            'aria-label': key === 'C' ? 'Clear amount' : key, onclick: () => {
              if (key === 'C') digits = '';
              else if (key === '.' && !digits.includes('.')) digits = (digits || '0') + '.';
              else if (key !== '.' && !/\.\d$/.test(digits)) digits += key;
              slider.value = String(Math.min(max, Number(digits)));
              amount = Number(slider.value);
              if (Number(digits) > max) digits = String(amount);
              out.textContent = digits.endsWith('.') ? digits : bn(amount);
              renderPreview();
            } }, key));
        }
        slider.addEventListener('input', () => {
          digits = '';
          amount = Number(slider.value);
          out.textContent = bn(amount);
          renderPreview();
        });
        control.append(
          h('label', { class: 'debt-label' }, policy === 1 ? 'Principal paid every turn' : 'Borrow now, one time'),
          h('div', { class: 'debt-slider' }, h('span', {}, bn(0)), slider, h('span', {}, bn(max))),
          out, keys);
      } else control.append(h('strong', {}, 'Interest only'), h('output', { class: 'debt-amount' }, bn(0)));
      renderPreview();
    };
    const card = h('div', { class: 'treasury-desk' },
      h('section', { class: 'ledger-page' },
      h('div', { class: 'screen-head' },
        h('div', { class: 'executive-letterhead' }, h('img', { src: 'identity/kunasai-arms.svg', alt: '' }), h('span', {}, 'Republic of Kunasai · Ministry of the Treasury')),
        h('h2', {}, 'The Debt'),
        h('div', { class: 'screen-sub' }, `Owed to the Fund: ${bn(state.nation.debt ?? 0)} · interest ${+(interestRate(state) * 100).toFixed(1)}% of the balance every turn`)),
      options, preview,
      h('div', { class: 'screen-foot' },
        h('span', { class: 'budget-total' }, `Free money per turn after interest: about ${bn(lim.income)}`))),
      h('section', { class: 'treasury-calc' }, h('small', {}, 'Treasury　 /　 BN'), control,
        h('button', { class: 'btn primary', onclick: async () => { applyDebtPolicy(state, policy, amount, turnsLeft); await close(o); resolve(); } }, 'Confirm')));
    render();
    const o = overlay(root, 'debt-screen', card);
  });
}
