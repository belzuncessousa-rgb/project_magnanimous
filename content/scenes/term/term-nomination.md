---
id: term-nomination
title: "The Delegates’ Answer"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [avros, livia]
chapter: 8
turn: 1
---

## opening

> **Pelan Avros:** "The clerk wants to know which papers you intend to file. The delegations can choose who carries their name."

1. **"Seek the Popular Movement nomination."** `[show if: opinion.pm >= -4]` `[flag: candidate = pm]`
   ↳ > **Pelan Avros:** "I’ll give the clerk the confirmed delegates’ answer."
2. **"Accept the Communist Vanguard invitation."** `[show if: opinion.cv >= 3]` `[flag: candidate = cv]`
   ↳ > **Ziara Keln:** "We’ll put the programme before our people before your name goes on the ballot."
3. **"Accept the Capital Party invitation."** `[show if: opinion.cp >= 4]` `[flag: candidate = cp]`
   ↳ > **Capital Party delegate:** "The party has confirmed the invitation. The clerk will need the signed papers from both offices."
4. **"Finish the term without standing."** `[flag: retired = true]`
   ↳ > **Livia Harvan:** "I’ll tell the transition office when you want the announcement made."
