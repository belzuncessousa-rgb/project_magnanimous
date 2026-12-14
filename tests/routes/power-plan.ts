import type { Route } from './harness';

export function office(base: Route, party: boolean, choices: Record<string, RegExp[]> = {}): Route {
  return { ...base, seed: 1, picks: { ...base.picks,
    'term-mandate-intelligence': [/domestic monitoring/i, /leave the other/i],
    'term-political-office': [/standing office/i, ...(party ? [/bring keln/i, /vanguard can nominate/i] : [/appoint them myself/i])],
    'term-quay-ballot': [/interim committee/i, /bar the elected.*operators/i],
    'term-appointments': [party ? /accept the conference/i : /district appointment comes/i],
    'term-valadares': [/take my chances/i],
    'term-papers-review': [/closed session/i],
    'term-second-list': [/give them the appointments/i],
    'term-certificate': [/false certificate/i],
    ...choices,
  }};
}

export const indexed = { 'term-record-review': [/call ziara/i, /raise it in steps/i] };
export const fatalOrder = { 'term-valadares': [/what the district officers/i, /want her dead/i, /sign it myself/i] };
