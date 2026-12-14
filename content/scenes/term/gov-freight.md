---
id: gov-freight
title: "The afternoon service"
kind: briefing
location: tapira
required: false
chapter: 7
turn: 2
when: "turn == 2 && (flag.farm_result == 'freight')"
background: president-office
portraits: [marne]
---

## opening

> **Tobias Marne:** "The afternoon train reaches the market after the auction. The morning departures are committed."

> **Tobias Marne:** "The association paid for trucks this season. It's asking for one morning a week in the next timetable."

1. **"Keep the freight contract."** `[flag: freight_reply = keep]` `[business opinion +1]`
   ↳ > **Tobias Marne:** "The association will have to price another season by road."
2. **"Reserve a morning when the contract expires."** `[flag: freight_reply = return]` `[cp opinion +1]`
   ↳ > **Tobias Marne:** "I'll take the renewal premium out of the estimate."
3. **"Fund a collection point by the yard."** `[cost: 6 FC]` `[flag: freight_reply = yard]` `[infrastructure +1.5 @ tapira]`
   ↳ > **Tobias Marne:** "I'll have the operator publish the loading charges."

→ END
