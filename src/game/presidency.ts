import type { GameState } from '../core/types';
import { domesticRegions } from '../core/query';
import type { Tally } from './election';
import { hold, holdOpinion } from './standing';

// The commission still counts under the enacted electoral law. Margins are percentage
// points between the two leading candidates, nationally or in the pivotal state.
export const RETURN_LIMITS = { petition: 8, certificate: 3 };

function updateTerms(s: GameState) {
  const f = s.flags;
  const open = !!f.political_service && !f.service_closed;
  const committee = f.political_service === 'vanguard';
  const exclusion = f.quay_voice === 'commission';
  const ballot = f.quay_voice === 'ballot';
  const pact = f.port_settlement;
  const compact = pact === 'compact' || pact === 'indexed' || pact === 'strike_deal' || pact === 'sectoral';
  const paid = !!f.quay_rate || !!f.labor_compact || !!f.minimum_wage && ['raised', 'indexed'].includes(String(f.minimum_wage));
  // A new rota only helps while the crews work it. A public wage guarantee
  // survives the office that settled it. An ordinary collective agreement does too.
  const working = (exclusion && open) || (ballot && !!f.quay_ratified);
  const imposed = exclusion && open;
  hold(s, 'weekendRate', 'ibicui', 'household', f.quay_rate ? 2 : 0);
  hold(s, 'weekendQuay', 'ibicui', 'infrastructure', working ? 3 : 0);
  hold(s, 'weekendQuay', 'ibicui', 'stability', working ? (imposed && !paid && !compact ? -2 : 2) : ballot && !f.quay_ratified ? -2 : 0);
  holdOpinion(s, 'quayDelegates', 'unions', imposed ? -3 : ballot && working ? 1 : 0);
  holdOpinion(s, 'quayDelegates', 'marco', imposed ? -3 : 0);

  // The political office takes personnel from ordinary public work. Direct rule
  // leaves district business waiting on the palace. The slate binds the party.
  const bound = open && f.service_renewal === 'bound';
  holdOpinion(s, 'appointments', 'cv', bound && committee ? 3 : 0);
  holdOpinion(s, 'appointments', 'pm', bound ? (committee ? -2 : 2) : 0);
  holdOpinion(s, 'appointments', 'opp', bound ? -2 : 0);
  holdOpinion(s, 'appointments', 'salgado', open ? -2 : 0);
  if (bound && !committee) f.district_backlog = true;
  for (const r of domesticRegions(s)) {
    hold(s, 'deskBacklog', r.id, 'infrastructure', bound && !committee && (r.id === 'mognagna' || r.id === 'tapira') ? -2 : 0);
    hold(s, 'serviceInquiry', r.id, 'approval', f.service_public ? (open ? -6 : -2) : 0);
    hold(s, 'serviceInquiry', r.id, 'stability', f.service_public && open ? -2 : 0);
  }
}

/** A single review of the presidency's political mandate, independent of any
 * financial investigation. Coalition support does not itself authorize anything. */
export function preparePresidency(s: GameState) {
  const f = s.flags;
  if (!f.political_service || f.term_ending) return;
  if (s.chapter === 7 && s.turn === 2 && f.service_review === undefined) {
    const dispute = Number(f.quay_voice === 'commission') + Number(f.service_renewal === 'bound');
    const outside = Number(!!f.anticorruption_formed || !!f['initiative.judicial']) +
      Number(!!f.civic_right_in_force || f.press_story === 'published' || !!f.hearing_requested);
    f.service_review = dispute + outside >= 3 || f.valadares_dead || f.appeal_result === 'defied' ? 'published' : 'private';
    if (f.service_review === 'published') f.service_public = true;
  }
  updateTerms(s);
}

export function finishPresidency(s: GameState, id: string) {
  const f = s.flags;
  if (f.term_ending) return;
  if (!f.political_service) {
    if (id === 'term-quay-ballot' && f.quay_voice === 'ballot') updateTerms(s);
    return;
  }
  if (f.quay_voice === 'commission') {
    if (id === 'term-quay-ballot' && f.marco_bond !== 'broken') f.quay_broke_marco = true;
    f.marco_bond = 'broken';
  } else if (id === 'term-district-appeal' && f.quay_broke_marco && f.appeal_result === 'carried') {
    f.marco_bond = 'strained';
  }
  if (id === 'term-papers-review' && f.service_public && (!f.service_closed || f.valadares_dead)) {
    // A separate article in the existing Senate hearing. Keep the exhibits and
    // any private payment in the other case, including when immunity is in force.
    f.service_charge = true;
    f.hearing_requested = true;
  }
  if (id === 'term-certificate' && f.return_pending) {
    delete f.return_pending;
    if (f.return_request === 'claim' && f.return_backed) {
      f.return_outcome = 'installed';
      f['election.runner_up'] = f.return_winner!;
      f.election_winner = 'lara';
      f.term_ending = 'reelected';
    } else {
      f.return_outcome = f.return_request === 'claim' ? 'refused' : 'conceded';
      f.term_ending = 'defeated';
      if (f.return_outcome === 'refused') f.service_public = true;
    }
  }
  updateTerms(s);
}

/** Called only for the deciding count. No change to totals, shares or state leaders.
 * An eliminated candidate, withdrawal or landslide must never open this scene. */
export function contestedReturn(s: GameState, count: Tally): boolean {
  const f = s.flags;
  const winner = count.order[0];
  if (!winner || count.order[1] !== 'lara' || !f.candidate || f.withdrawn || f.service_closed ||
      !f.political_service || f.service_renewal !== 'bound' || f.return_commitment !== 'agreed' ||
      f.service_public || f.return_outcome || f.term_ending) return false;
  const byState = !!f.pec_electoral_effective;
  const votes = Object.values(count.votes).reduce((a, b) => a + b, 0);
  if (votes <= 0) return false;
  let gap = (count.votes[winner] - count.votes.lara) / votes * 100;
  if (byState) {
    if (count.totals[winner] !== 3 || count.totals.lara !== 2) return false;
    gap = Math.min(...Object.entries(count.leaders).filter(([, id]) => id === winner).map(([r]) =>
      100 * (Number(f['election.share.' + r + '.' + winner]) - Number(f['election.share.' + r + '.lara']))));
  }
  if (!(gap > 0 && gap <= RETURN_LIMITS.petition)) return false;
  f.return_gap = gap;
  f.return_winner = f.election_winner!;
  f.return_pending = true;
  const party = f.political_service === 'vanguard';
  const mandate = party
    ? (f.candidate === 'cv' || f['coalition_offer.cv'] === 'accepted' || f.cv_price === 'signed' || f['record.vanguard']) &&
      !f['cabinet_betrayed.cv'] && f['cabinet_deal.cv'] !== 'none' && f.cv_price !== 'warned' && (s.actors.cv?.loyalty ?? 0) > 0
    : f.candidate === 'pm' && !f['cabinet_betrayed.pm'] && (s.actors.pm?.loyalty ?? 0) > 0;
  f.return_backed = !!mandate && gap <= RETURN_LIMITS.certificate && !f.hearing_requested &&
    f.quay_voice === 'commission' && !f.debt_default;
  return true;
}
