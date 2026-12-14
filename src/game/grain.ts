// One harvest and a finite stock of exportable grain. Domestic orders clear first.
// Output and customs receipts follow actual deliveries through the normal economy.
import { PROJECT_SLOTS } from '../core/control';
import { applyEffect } from '../core/effects';
import { paidShare } from '../core/fiscal';
import type { GameState } from '../core/types';
import { grainFreight } from './exports';
import { powerBreaks } from './record';

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const LOT = 3_000_000; // Tonnes in one seasonal contract, carried over many sailings.
const buyers = ['arenza', 'federation', 'zharan'] as const;
type Buyer = typeof buyers[number];
const labels = { arenza: 'Arenza', federation: 'Federation', zharan: 'Zharan' };

function move(s: GameState, index: 'infrastructure' | 'household' | 'stability', delta: number) {
  if (delta) applyEffect(s, { type:'region', regions:['tapira'], index, delta, rv:index === 'stability' });
}

// Independent of the source of roads. The yard can still send goods by road.
// Infrastructure already includes the effect of keeping the farm-road pledge.
export function farmAccess(s: GameState) {
  const t = s.regions.tapira, f = s.flags;
  const rail = PROJECT_SLOTS.some(slot => s.flags['project' + slot + '_operating'] === 4);
  const reserved = rail && ((f.ore_shipping && f.ore_on_rail === 'rail') ||
    (f.rail_shipping && f.rail_export_order === 'reserved' && f.rail_export_review !== 'released'));
  const road = clamp(((t?.infrastructure ?? 60) - 55) / 13);
  return { rail, reserved: !!reserved, road, access: rail && !reserved ? 1 : road };
}

export function harvest(s: GameState) {
  const f = s.flags, t = s.regions.tapira;
  const estate = f.grain_plan === 'estates', coOp = f.grain_plan === 'cooperative', publicFleet = f.grain_plan === 'public';
  if (!t || f.farm_result || !(f.grain_plan || f.planting_order || f.farm_title === 'transfer' || f.farm_title === 'purchase' ||
      f.farm_loan === 'bank' || f.farm_loan === 'pool' || f.tapira_bailout === 'crews_first')) return;
  const { rail, reserved, road, access } = farmAccess(s);
  const delay = f.farm_title === 'transfer' && !f.farm_registered;
  const credit = f.farm_loan === 'bank' || f.farm_loan === 'pool';
  const workers = f.farm_title === 'transfer' || f.farm_title === 'purchase' || f.tapira_bailout === 'crews_first';
  const planted = f.planting_order || (f.grain_plan && (f.tapira_bailout === 'plain' || f.tapira_bailout === 'crews_first'));
  // Machines bought on the estates' guarantee replace the need for a seasonal loan.
  // Public depots can hire out only the share of the fleet the Treasury can keep running.
  const machines = estate ? 0.56 : coOp ? 0.15 : publicFleet ? 0.57 * paidShare(s) : 0;
  const supply = (planted ? 0.85 : 0.45) + (credit ? 0.45 : 0) + machines;
  const readiness = clamp((t.education - 38) / 18) * clamp((t.stability - 45) / 32);
  const sale = delay ? 0 : supply * readiness * (0.45 + 0.55 * access);
  const loss = reserved ? (1 - road) * 1.6 : 0;
  const value = delay ? -1.6 : sale * (estate ? 0.55 : workers ? 2.2 : 1.2) - loss;
  move(s, 'household', value);
  if (delay) move(s, 'stability', -1);
  if (sale >= 0.8 && credit) move(s, 'infrastructure', 0.8);
  f.farm_result = delay ? 'late' : reserved && road < 0.75 ? 'freight' : sale >= 0.8 ? 'orders' : 'local';
  f.farm_sales_route = reserved ? 'diverted' : rail ? 'train' : 'truck';
  f.farm_income = Math.round(value * 100) / 100;
  if (f.grain_plan && f.farm_result === 'orders') {
    // Two lots go to local mills. Weighbridge returns are consolidated in hundreds of tonnes.
    f.grain_surplus = Math.max(0, Math.round(sale * (5 * LOT / 100)) * 100 - 2 * LOT);
    f.grain_shipped = 0;
  }
}

function open(s: GameState, buyer: Buyer) {
  const c = s.countries[buyer], f = s.flags;
  if (!c || c.embargo) return false;
  if (buyer === 'arenza') return !!f.arenza_charter_in_force || f.arenza_terms === 'signed' || f.arenza_terms === 'narrow';
  if (buyer === 'federation') return !f.federation_preferences_cut && !f.trade_preference_cut;
  return !powerBreaks(s).zharan;
}

export function grainExportTargetMet(s: GameState) {
  const f = s.flags;
  return Number(f.grain_shipped) >= 3 * LOT && buyers.filter(id => Number(f['grain_received.' + id]) >= LOT).length >= 2;
}

// Called by deliveryTurn after the ore and freight schedules have been established.
// Recheck access at every departure. A delayed ship never earns retroactive income.
export function grainTurn(s: GameState) {
  const f = s.flags;
  if (!f.grain_plan || f.farm_result !== 'orders' || f.grain_turn === s.turnIndex || f.term_ending || f['growth.paused']) return;
  f.grain_turn = s.turnIndex;
  for (const id of buyers) f['grain_bid.' + id] = open(s, id);
  if (!f.grain_buyer || f.grain_buyer === 'home' || f.grain_reserve) return;
  let remaining = Number(f.grain_surplus) - Number(f.grain_shipped);
  if (!(remaining > 0)) return;
  const first = buyers.find(key => key === f.grain_buyer);
  if (!first) return;
  const next = buyers.find(key => key === f.grain_followup);
  const reserve = () => {
    if (f.grain_followup !== 'home' || !remaining || f.grain_reserve) return;
    f.grain_reserve = remaining;
    applyEffect(s, { type:'region', regions:'all', index:'household', delta:Math.min(1.5, remaining / (2 * LOT)) });
  };
  const due = open(s, first) ? Math.max(0, LOT - Number(f['grain_received.' + first] ?? 0)) : 0;
  if (!due && f.grain_followup === 'home') { reserve(); return; }
  if (!due && !open(s, next ?? first)) { f.grain_hold = 'buyer'; return; }
  if (!s.regions.tapira || !s.regions.ibicui || f['export_disrupted.tapira'] || f['export_disrupted.ibicui'] ||
      (f.strike_unresolved && !f.rail_export_port_clearance && !f.rail_export_berth_assigned)) {
    f.grain_hold = 'port';
    return;
  }
  const { rail, reserved, road } = farmAccess(s);
  const train = rail && !reserved;
  const capacity = train ? 1 : 0.35 + 0.45 * road;
  const staffed = f.grain_plan === 'public' ? paidShare(s) : 1;
  const capacityTonnes = 100 * Math.floor(LOT / 100 * capacity * staffed * (f.delta_restricted ? 0.7 : 1));
  f.grain_hold = staffed < 1 ? 'arrears' : f.delta_restricted ? 'channel' : !train ? 'road' : '';
  let shipped = 0, receipts = 0;
  const send = (id: Buyer, limit: number) => {
    const tonnes = Math.min(remaining, limit, capacityTonnes - shipped);
    if (!tonnes) return;
    if (!open(s, id)) { f.grain_hold = 'buyer'; return; }
    remaining -= tonnes;
    shipped += tonnes;
    f['grain_received.' + id] = Number(f['grain_received.' + id] ?? 0) + tonnes;
    f.grain_last = id;
    // An open auction pays more for a competing bid after the first lot has cleared.
    // Buyers with poor relations discount it. The first mill guarantees its original rate.
    const competing = id !== first && Number(f['grain_received.' + first]) >= LOT;
    const premium = competing ? 0.15 * clamp((s.countries[id]!.relation + 3) / 5) : 0;
    const paid = tonnes / LOT * (1 + premium);
    receipts += paid;
    applyEffect(s, { type:'country', country:id, stat:'trade', delta:3 * paid });
  };
  // A short loading leaves part of the first lot due. Both buyers share the next shipping period.
  send(first, due);
  if (f.grain_followup === 'home') {
    if (shipped >= due) reserve();
  } else send(next ?? first, remaining);
  if (!shipped) return;
  f.grain_shipped = Number(f.grain_shipped) + shipped;
  grainFreight(s, receipts, shipped / LOT);
  if (f.grain_renewed && !f.grain_premium && Number(f.grain_shipped) > LOT) {
    move(s, 'household', 0.8);
    f.grain_premium = true;
  }
  // A dividend for members, a wage for public operators, or a smaller crew on the estate combines.
  const income = f.grain_plan === 'cooperative' ? 2.5 : f.grain_plan === 'public' ? 0.95 : 0.2;
  move(s, 'household', income * receipts);
  f.grain_markets = buyers.filter(k => Number(f['grain_received.' + k]) >= LOT).length;
  if (grainExportTargetMet(s)) f.grain_milestone ??= s.turnIndex;
}

export function grainReport(s: GameState): string {
  const f = s.flags;
  if (!f.grain_plan) return '';
  if (!f.farm_result) return f.grain_plan === 'public' ? 'Public machinery depots' :
    f.grain_plan === 'estates' ? 'Estate combines' : 'Cooperative machinery';
  if (f.farm_result === 'late') return 'Missed planting deadline';
  if (f.farm_result === 'freight') return 'Freight slots taken';
  if (f.farm_result === 'local') return 'Local sales only';
  if (f['delegated.gov-orders']) return 'Surplus sold locally';
  if (!f.grain_buyer) return Number(f.grain_surplus).toLocaleString('en-US') + ' t surplus';
  if (f.grain_buyer === 'home') return 'Reserved for local mills';
  const id = buyers.find(k => f.grain_last === k);
  const issue = f.grain_reserve ? 'Reserve' : f.grain_hold === 'port' ? 'Port closed' :
    f.grain_hold === 'buyer' ? 'Buyer suspended' : f.grain_hold === 'arrears' ? 'Unpaid crews' :
    f.grain_hold === 'channel' ? 'Light loads' : f.grain_hold === 'road' ? 'By road' :
    Number(f.grain_markets) >= 2 ? 'Two markets' : id ? labels[id] : 'Booked';
  return Number(f.grain_shipped).toLocaleString('en-US') + ' t sold · ' + issue;
}
