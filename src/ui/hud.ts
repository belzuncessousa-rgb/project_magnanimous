// HUD (top right): date, PT · FC · IPI · EPI · Approval %.
import { nationalApproval } from '../core/query';
import type { GameState } from '../core/types';
import { h } from './dom';
import { bn, pct1 } from './format';
import { TUNING } from '../core/tuning';
import { treasuryFlows } from '../core/turn';
import { debtMeterWords } from '../core/fiscal';
import { budgetCostPerTurn, currentBudget } from '../game/politics';
import type { Ministry } from '../content/schema';

// Author 2026-11-28: ledger tooltips give the name only. FC instead opens a small green/red income slip (fcSlip).
const TIPS: Record<string, string> = {
  PT: 'Presidential Time',
  IPI: 'Internal Political Influence',
  EPI: 'External Political Influence',
  APP: 'National approval',
};
const UI_ID: Record<string, string> = { PT: 'hud-pt', FC: 'hud-fc', IPI: 'hud-ipi', EPI: 'hud-epi', APP: 'hud-approval' };

export class Hud {
  readonly el: HTMLElement;
  private date = h('div', { class: 'hud-date', 'data-ui': 'hud-date' });
  private fcSlip = h('aside', { class: 'fc-slip', id: 'fc-slip', tabindex: 0, 'aria-label': 'Financial Capital per period', hidden: true });
  private chapter = h('div', { class: 'hud-chapter' });
  private vals: Record<string, HTMLElement> = {};

  constructor() {
    const row = h('div', { class: 'hud-row' });
    this.el = h('section', { class: 'hud paper ledger', hidden: true, 'data-ui': 'hud', role: 'group', 'aria-label': 'Current turn ledger' },
      h('div', { class: 'ledger-header' },
        h('div', { class: 'ledger-letterhead' },
          h('img', { src: 'identity/kunasai-arms.svg', alt: '', draggable: 'false' }),
          h('span', {}, h('small', {}, 'OFFICE OF THE PRESIDENCY'), h('strong', {}, 'Turn ledger'))),
        h('div', { class: 'hud-top' }, this.chapter, this.date)),
      row, this.fcSlip);
    for (const k of ['PT', 'FC', 'IPI', 'EPI', 'APP']) {
      const v = h('span', { class: 'hud-val' });
      this.vals[k] = v;
      const key = h('span', { class: 'hud-key' }, k === 'APP' ? 'Approval' : k);
      const attrs = { class: `hud-res res-${k}`, 'data-ui': UI_ID[k] };
      if (k !== 'FC') {
        row.append(h('div', { ...attrs, tabindex: 0, 'data-tip': TIPS[k]! }, key, v));
        continue;
      }
      const treasury = h('button', {
        ...attrs, type: 'button', title: 'Financial Capital', 'aria-controls': 'fc-slip', 'aria-expanded': 'false',
      }, key, v);
      let pinned = false;
      const setOpen = (open: boolean) => {
        treasury.setAttribute('aria-expanded', String(open));
        this.fcSlip.hidden = !open;
      };
      treasury.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') setOpen(true); });
      this.el.addEventListener('pointerleave', () => { if (!pinned) setOpen(false); });
      treasury.addEventListener('click', () => {
        pinned = !pinned;
        setOpen(pinned);
      });
      document.addEventListener('pointerdown', (ev) => {
        if (ev.target instanceof Node && !treasury.contains(ev.target) && !this.fcSlip.contains(ev.target)) {
          pinned = false;
          setOpen(false);
        }
      });
      for (const target of [treasury, this.fcSlip]) {
        target.addEventListener('keydown', (ev) => {
          if (ev.key !== 'Escape' || this.fcSlip.hidden) return;
          ev.stopPropagation();
          pinned = false;
          setOpen(false);
          treasury.focus();
        });
      }
      row.append(treasury);
    }
  }

  private ministries: Ministry[] = [];
  setMinistries(m: Ministry[]) { this.ministries = m; }

  update(st: GameState, chapterTitle: string) {
    this.date.textContent = st.dateLabel;
    this.chapter.textContent = chapterTitle;
    const set = (k: string, v: string) => {
      const el = this.vals[k]!;
      if (el.textContent !== v) {
        el.textContent = v;
        el.classList.remove('bump');
        void el.offsetWidth;
        el.classList.add('bump');
      }
    };
    set('PT', String(Math.floor(st.resources.PT)));
    set('FC', bn(st.resources.FC));
    this.renderFcSlip(st);
    set('IPI', String(Math.floor(st.resources.IPI)));
    set('EPI', String(Math.floor(st.resources.EPI)));
    set('APP', pct1(nationalApproval(st)));
  }

  private renderFcSlip(st: GameState) {
    // the engine's own sums (core/turn.ts treasuryFlows): the slip's net is the money the turn really leaves
    const budget = this.ministries.length ? budgetCostPerTurn(this.ministries, currentBudget(st, this.ministries), st) : 0;
    const flows = treasuryFlows(st, budget);
    const policy = Number(st.flags.debt_policy) || 0;
    const repay = policy === 1 ? Math.min(st.nation.amortization ?? TUNING.debt.amortizationPerTurn, st.nation.debt ?? 0) : 0;
    const income: [string, number][] = [['Domestic taxes', flows.in.domestic], ['Trade taxes', flows.in.trade], ['Public companies and services', flows.in.public]];
    const out: [string, number][] = [['Running the state', flows.out.state], ['Public payroll and companies', flows.out.publicCosts], ['Ministry budgets', flows.out.ministries],
      ['Left with the states', flows.out.states], ['Debt interest', flows.out.interest]];
    if (repay > 0) out.push(['Debt repayment', repay]);
    const net = income.reduce((a, [, v]) => a + v, 0) - out.reduce((a, [, v]) => a + v, 0);
    const meter = debtMeterWords(st), overdue = Number(st.flags.arrears ?? 0);
    const row = (cls: string, label: string, v: number, sign: string) =>
      h('div', { class: `fc-line ${cls}` }, h('span', {}, label), h('span', {}, `${sign}${bn(Math.abs(v))}`));
    this.fcSlip.replaceChildren(
      h('div', { class: 'fc-slip-title' }, 'Financial Capital · per period'),
      ...income.filter(([, v]) => v > 0).map(([l, v]) => row('in', l, v, '+')),
      ...out.filter(([, v]) => v > 0).map(([l, v]) => row('out', l, v, '−')),
      h('div', { class: 'fc-line through' }, h('span', {}, 'Through the Treasury'), h('span', {}, `${bn(flows.totalIn)} in · ${bn(flows.totalIn - net)} out`)),
      row(`net ${net >= 0 ? 'in' : 'out'}`, 'Net', net, net >= 0 ? '+' : '−'),
      // unpaid bills and the debt meter, in plain words (core/fiscal.ts)
      ...(overdue > 0 ? [h('div', { class: 'fc-line out' }, h('span', {}, 'Bills overdue, growing with late fees'), h('span', {}, bn(overdue)))] : []),
      h('div', { class: 'fc-line through note' }, h('span', {}, meter.share)),
      h('div', { class: `fc-line note${meter.state === 'refused' || meter.state === 'crisis' ? ' harm' : ''}` }, h('span', {}, meter.standing)),
    );
  }
}
