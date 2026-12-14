---
id: gov-roads
title: "The maintenance list"
kind: briefing
location: capital
required: false
chapter: 4
turn: 3
when: "turn == 3 && (flag.initiative.municipal_works && (infrastructure@ibira < 20 || infrastructure@mognagna < 46))"
background: president-office
portraits: [marne]
---

## opening

Marne has grouped the outstanding tenders by district.

> **Tobias Marne:** "Ibira wants the landing road graded before the next delivery. The Mognagna depots have asked for the same crews."

> `[if: flag.budget.planning == 'high']` **Tobias Marne:** "We have money for overtime. I'd still have to hire the equipment."

1. **"Keep the published order."** `[flag: works_order = list]`
   ↳ > **Tobias Marne:** "The districts can use the dates they already have."
2. **"Send the crews to Ibira first."** `[flag: works_order = south]` `[infrastructure +1 @ ibira]` `[infrastructure -0.5 @ mognagna]`
   ↳ > **Tobias Marne:** "I'll move the depot contract into the next round."
3. **"Bring in a second crew for Mognagna."** `[cost: 5 FC]` `[flag: works_order = depot]` `[infrastructure +1.5 @ mognagna]`
   ↳ > **Tobias Marne:** "The depot road can take a full lorry once they finish."

→ END
