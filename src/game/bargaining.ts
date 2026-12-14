import { PROJECT_SLOTS } from '../core/control';
import type { GameState } from '../core/types';
import { hold, holdOpinion } from './standing';

// What local intermediaries can withhold. The same ledgers as other service interruptions
// make these reversible when a public alternative comes on line, including mid-turn.
export function regionalBargains(s: GameState) {
  const f = s.flags;
  if (s.chapter < 5 || f.term_ending) return;
  // Until the bank can take a deed, growers still depend on their former landlord's
  // guarantees. Clearing the deed ends the dispute. Independent credit replaces the advance.
  const transfer = f.farm_title === 'transfer';
  const disputed = transfer && !f.farm_registered;
  const dependent = transfer && f.farm_loan !== 'pool' && f.farm_loan !== 'bank';
  hold(s, 'estateCredit', 'tapira', 'stability', disputed ? -5 : dependent ? -1 : 0);
  hold(s, 'estateCredit', 'tapira', 'household', dependent ? (disputed ? -2 : -1) : 0);

  // The district loses access to estate trucks. A reviewed list preserves part of the
  // service. An independent route, public works or residential connections reduce reliance.
  const estate = f.mognagna_route === 'current' || f.mognagna_route === 'review';
  const water = f.regional_water === 'delivered' || PROJECT_SLOTS.some(slot => f['project' + slot + '_operating'] === 3);
  const share = !estate || water || f.mognagna_title_water === 'served' ? 0 :
    (f.mognagna_route === 'review' ? 0.5 : 1) * (f.joint_register === 'water' ? 0.5 : 1);
  const challenge = f.mognagna_title === 'hearings';
  // The emergency programme already established distribution points in all forty towns.
  // Army deliveries provide a smaller fallback. A district left on its own has neither.
  const gap = f.famine_relief === 1 ? 0.4 : f.famine_relief === 2 ? 1.5 : 3;
  const service = share * (challenge ? -gap : f.coronel_pact ? 1 : 0);
  hold(s, 'estateTrucks', 'mognagna', 'infrastructure', service);
  holdOpinion(s, 'estateDocket', 'porper', challenge ? -1 : 0);
}
