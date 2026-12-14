import type { Route } from './harness';

export function programme(route: Route, line: 'audit'|'stretch'|'priorities'|'borrow'): Route {
  const all = line === 'stretch' || line === 'borrow';
  const picks: Route['picks'] = {
    ...route.picks, 'term-mandate-justice': [/anti-corruption/i],
    'party-fff-centre': [/review the records renata/i, /refer the documented/i],
    'gov-grant': [/publish the contracts/i],
    'institution-kesht-referral': [/ask justice/i],
    'institution-port-accounts': [/audit both/i],
    'term-files-reckoning': [/confirm the ledger/i, /give the department/i],
    'gov-inquiry': [/publish/i],
    'term-cartel-truce': [/keep building the cases/i],
    'term-case-lists': [/back both/i],
  };
  if (all) Object.assign(picks, {
    'term-mandate-intelligence': [/domestic monitoring/i],
    'term-mandate-planning': [/municipal works/i],
    'term-mandate-defense': [/border staff/i],
  });
  if (line === 'borrow') picks['term-debt'] = [/draw on the fund offer/i];
  return { ...route, picks, ...(line==='borrow'? {debt:{policy:2, amount:140},first:['p2-fund-mission']} : {}),
    budget:{first: {
      ...route.budget?.first, justice:'regular',
      ...(line==='priorities' ? {education:'low' as const} : {}),
      ...(all ? {defense:'regular' as const, planning:'regular' as const, intelligence:'regular' as const} : {}),
    }} };
}

const open: Route['picks'] = {
  'p1-panorama':[/ready to decide/i,/no political appointments/i],
  'p1-avros-bench':[/every one is published/i,/tell all of it/i],
  'p1-treasury-briefing':[/send it to renata/i],
  'term-project-site-second':[/renegotiate annex/i],
  'p1-justice-briefing':[/open it/i],
  'term-budget-bargain':[/publish every allocation/i,/open the night work/i],
  'term-port':[/independent shortlist/i,/confirm the department/i,/publish the board/i],
  'p2-contractor':[/mixed model/i,/renegotiate/i,/state company with Halvard/i],
  'institution-port-accounts':[/both orders/i],
  'p3-year-end':[/decline it, and send/i],
  'term-tapira':[/support the costed/i],
  'gov-titles':[/transfer the recovered/i],
  'region-mognagna-land-register':[/independent hearings/i],
  'gov-docket':[/finish the procurement/i],
};
const deal:Route['picks']={
  'p1-panorama':[/ready to decide/i,/let the opp nominate/i],
  'term-budget-bargain':[/leave the requests/i,/keep the current rota/i],
  'term-port':[/qualified opp/i],
  'institution-port-accounts':[/let odel settle/i],
  'p3-year-end':[/decline it. write/i],
};
const privateOffer: Route['picks']={
  'p3-year-end':[/tell him i accept/i],
  'personal-amanda-crossroads':[/hand over the diary/i],
  'term-case':[/through counsel/i],
  'gov-inquiry':[/required by law/i],
};
export function approach(base: Route, line:string):Route {
  if (line==='overreach' || line==='triage') {
    const cabinet=approach(base,'prepared');
    const breadth=programme(cabinet,'stretch');
    return { ...breadth, deals:cabinet.deals,
      budget:line==='triage'?{first:{...breadth.budget?.first,planning:'low',education:'low'}}:breadth.budget,
      picks:{ ...breadth.picks, ...cabinet.picks,
        'term-mandate-defense':[/border staff/i], 'term-mandate-intelligence':[/domestic monitoring/i] } };
  }
  const audit=programme(base,'audit');
  const route=['private','reported','merchant','stand','exchange'].includes(line) ? base : audit;
  const plans:Record<string,Route['picks']>={
    default:audit.picks,
    rigid:open,
    transparent:{...open,'p1-panorama':[/ready to decide/i,/keep the director independent/i]},
    exchange:{...open,...deal,'p3-year-end':[/decline it. write/i], 'personal-amanda-crossroads':[/hand over the diary/i]},
    stand:{...open,...privateOffer,'p3-year-end':[/decline it. write/i]},
    reform:open,
    retrench:open,
    bridge:{...open,'institution-port-accounts':[/let odel settle/i]},
    bargain:{...open,...deal,'institution-port-accounts':[/both orders/i]},
    lean:{...open,'term-project-second':[/leave the capital uncommitted/i],'term-files-reckoning':[/truth without trials/i,/confirm the ledger/i]},
    trading:{...open,...deal,'term-files-reckoning':[/truth without trials/i,/give the department/i], 'term-case':[/through counsel/i]},
    oversight:{...open,...privateOffer,'p2-contractor':[/direct contracts/i],'term-files-reckoning':[/give the department/i]},
    prepared:{...open,'p1-panorama':[/ready to decide/i,/keep the director independent/i],
      'gov-credit':[/guarantee the cooperative/i],'gov-register':[/proof of residence/i],
      'gov-docket':[/extra team/i]},
    coalition:{...open,...deal},
    estates:{...open,...deal,'gov-titles':[/renew the leases/i],
      'term-tapira':[/treasury carries the association/i],
      'region-mognagna-land-register':[/estate stays off/i]},
    exposed:{...open,'p2-contractor':[/direct contracts/i],'p3-year-end':[/tell him i accept/i], 'personal-amanda-crossroads':[/hand over everything/i]},
    private:{...open,...privateOffer},
    reported:{...open,...privateOffer,'personal-amanda-crossroads':[/hand over everything/i]},
    merchant:{...open,...deal,...privateOffer},
    risk:{...open,...deal,'p1-avros-bench':[/come back. quietly/i,/nobody is telling/i],
      'p2-contractor':[/national consortium/i,/direct contracts/i,/pay their prices/i]},
  };
  const support=['reform','lean','prepared','oversight','exposed','bridge'].includes(line)?{term_budget:{opp:'medium-ipi',cv:'appeal',nf:'appeal',independents:'swing'}}:route.deals;
  if (!plans[line]) throw new Error('Unknown platform ' + line);
  const budget=line==='retrench'?{first:{...route.budget?.first,education:'low' as const}}:route.budget;
  return {...route, budget, deals:support, picks:{...route.picks,...plans[line]}};
}
