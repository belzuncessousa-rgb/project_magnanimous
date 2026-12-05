---
id: term-budget-vote
title: "The List at the Door"
kind: briefing
location: capital
required: true
scheduled: true
order: 2
background: president-office
portraits: [livia, fontes]
chapter: 2
turn: 2
follows: term-budget-bargain   # merged by meeting (revision, December 2026): the bargain and the list at the door are one afternoon in the Senate
---

## opening

The Senate clerk is waiting outside the room. He has kept the place for the government's copy open in his register. Avros goes on ahead to join his bench.

> **Livia Harvan:** "The clerk has the same copy as the benches. You can put it to a vote or leave the standing authority in place."

⚙️ Deferral has a price and a return date (Claude, skeleton). The second reply line under "Let the existing authority stand" must convey: no new programme starts in any ministry until the Senate votes, and the vote comes back with the first results, next turn. Tone: Fontes stating terms, not a threat.

1. **"Call the Senate vote."** `[vote: term_budget]`
2. **"Let the existing authority stand."** `[flag: budget_deferred = true]`
   ↳ > **Alexander Fontes:** "Then I’ll bring you only the room we already have."
   ↳ > **Alexander Fontes:** "No new programme starts until the Senate votes. I’ll bring the ceiling back with the first results."
