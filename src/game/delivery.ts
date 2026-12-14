// GOV-120. Economic follow-through uses the current region, including anything a different
// minister did for it. Record an outcome once when the event happens. Do not reprice history.
import { PROJECT_SLOTS, mineClosed } from '../core/control';
import { applyEffect } from '../core/effects';
import { paidShare } from '../core/fiscal';
import type { GameState } from '../core/types';
import { hubDelivery } from './hub';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const slotFor = (s: GameState, id: number) =>
  PROJECT_SLOTS.find(slot => Number(s.flags['project' + slot + '_operating']) === id);
const yard = (s: GameState) => {
  const slot = slotFor(s, 1);
  return slot === 1 && s.flags.taua_award_scope === 'road' ? undefined : slot;
};
function move(s: GameState, id: string, index: 'infrastructure' | 'household' | 'health' | 'stability' | 'education', delta: number) {
  if (!delta || !s.regions[id] || (id === 'tekoku' && s.flags.tekoku_external_jurisdiction)) return;
  applyEffect(s, { type: 'region', regions: [id], index, delta, rv: index === 'education' || index === 'stability' });
}

// Independent of the source of roads. The plant can always send some goods by road.
// Infrastructure already includes the effect of keeping the farm-road pledge.
export function farmAccess(s: GameState) {
  const t = s.regions.tapira, f = s.flags;
  const rail = !!slotFor(s, 4);
  const reserved = rail && ((f.ore_shipping && f.ore_on_rail === 'rail') ||
    (f.rail_shipping && f.rail_export_order === 'reserved' && f.rail_export_review !== 'released'));
  const road = clamp(((t?.infrastructure ?? 60) - 55) / 13);
  return { rail, reserved: !!reserved, road, access: rail && !reserved ? 1 : road };
}

function harvest(s: GameState) {
  const f = s.flags, t = s.regions.tapira;
  if (!t || f.farm_result || !(f.planting_order || f.farm_title === 'transfer' || f.farm_title === 'purchase' ||
      f.farm_loan === 'bank' || f.farm_loan === 'pool' || f.tapira_bailout === 'crews_first')) return;
  const { rail, reserved, road, access } = farmAccess(s);
  const delay = f.farm_title === 'transfer' && !f.farm_registered;
  const credit = f.farm_loan === 'bank' || f.farm_loan === 'pool';
  const workers = f.farm_title === 'transfer' || f.farm_title === 'purchase' || f.tapira_bailout === 'crews_first';
  // Inputs influence a single season. The education, stability and infrastructure gains
  // already in the economy persist. No extra GDP credit for opening a railway.
  const supply = (f.planting_order ? 0.85 : 0.45) + (credit ? 0.45 : 0);
  const readiness = clamp((t.education - 38) / 18) * clamp((t.stability - 45) / 32);
  const sale = delay ? 0 : supply * readiness * (0.45 + 0.55 * access);
  const loss = reserved ? (1 - road) * 1.6 : 0;
  const value = delay ? -1.6 : sale * (workers ? 2.2 : 1.2) - loss;
  move(s, 'tapira', 'household', value);
  if (delay) move(s, 'tapira', 'stability', -1);
  if (sale >= 0.8 && credit) move(s, 'tapira', 'infrastructure', 0.8); // reinvested receipts at the loading yard
  f.farm_result = delay ? 'late' : reserved && road < 0.75 ? 'freight' : sale >= 0.8 ? 'orders' : 'local';
  f.farm_sales_route = reserved ? 'diverted' : rail ? 'train' : 'truck';
  f.farm_income = Math.round(value * 100) / 100;
}

export function finishDeliveryDecision(s: GameState, id: string) {
  const f = s.flags;
  if (id === 'gov-titles' && f.farm_title === 'transfer')
    f.farm_registered = f.judicial_target === 2 && !!f['initiative.judicial'];
  if (id === 'gov-credit' && f.farm_loan === 'pool') f.farm_registered = true;
  if (id === 'gov-components' && f.parts_order === 'trial') f.parts_due = s.turnIndex + 1;
  if (id === 'gov-balance' && f.cash_answer === 'small' && !f.small_repaid) {
    s.nation.debt = Math.max(0, (s.nation.debt ?? 0) - 20);
    f.small_repaid = true;
  }
  if (id === 'term-project-works-second' && f.project4_awarded) f.extra_balance = s.resources.FC;
  if (id === 'term-cartel-war' && f.cartel_war === true && yard(s)) f.mine_stoppage = true;
}

// Run once per new turn after exports, before opening the map. All service / growth modifiers
// go through existing indices. The season, a supplier order and remedies cannot pay twice.
export function deliveryTurn(s: GameState) {
  const f = s.flags;
  if (s.chapter < 4 || f.term_ending || f['growth.paused'] || f.delivery_turn === s.turnIndex) return;
  f.delivery_turn = s.turnIndex;
  const mine = yard(s), active = !!mine && !mineClosed(s, mine);
  if (mine && !active) f.mine_stoppage = true;
  if (active && f.mine_stoppage && !f.mine_return) f.mine_return = s.turnIndex;
  const skills = f.strawberry_research || (f.strawberry_protected && (f['initiative.higher_ed'] ||
    (slotFor(s, 2) && hubDelivery(s) >= 0.625)));
  const retained = !s.crisis.brain_drain?.fired && f.strawberry_status !== 'relocated' && !f.tekoku_external_jurisdiction;
  f.parts_ready = !!(active && skills && retained && !f.cartel_dominance && (s.regions.ibira?.stability ?? 0) >= 30);
  if (f.parts_order === 'trial' && Number(f.parts_due) <= s.turnIndex && f.parts_ready && paidShare(s) >= 0.75) {
    f.parts_order = 'delivered';
    applyEffect(s, { type: 'nation', stat: 'technology', delta: 0.6 });
    move(s, 'tekoku', 'education', 0.4);
  }
  if (s.chapter === 7 && s.turn === 2) harvest(s);
  if (s.chapter === 7 && s.turn === 1 && f.project4_awarded && !f.debt_creditor && !f.fund_privatisation &&
      !f.debt_bonds && !f.debt_repudiated && !f.debt_default && s.resources.FC < 120) f.extra_short = true;
  if (s.chapter === 7 && s.turn === 3) {
    if (f.clinic_hours === 'evening') {
      const delivered = paidShare(s) * (f['initiative.public_health'] ? 1 : 0.5);
      move(s, 'ibicui', 'health', 2 * delivered);
      f.clinic_delivery = delivered >= 0.75 ? 'regular' : 'limited';
    }
    if (f.port_review === 'pay' && f.labor_compact && !f.compact_paused) move(s, 'ibicui', 'household', 1);
    if (f.farm_result === 'late' && f.farm_appeal === 'register') {
      f.farm_registered = true;
      move(s, 'tapira', 'stability', 1);
    }
  }
}
