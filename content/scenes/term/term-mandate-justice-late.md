---
id: term-mandate-justice-late
title: "Renata Salgado — Final instructions"
kind: briefing
location: capital
required: false
scheduled: true
when: "flag.second_budget_signed && flag.mandate_open.justice"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

> **Renata Salgado:** "Tell me what work you want the additional capacity to do. The terms will have to leave room for an independent decision."

1. **"Strengthen judicial capacity"** `[show if: !flag.initiative.judicial]` `[flag: mandate.judicial = true]`
   ↳ > **Renata Salgado:** "I’ll give the regional offices people who can examine the referrals."
2. **"Staff the anti-corruption department"** `[show if: !flag.initiative.anticorruption]` `[flag: mandate.anticorruption = true]`
   ↳ > **Renata Salgado:** "I’ll set out the department’s reporting terms."
3. **"Open compact negotiations"** `[show if: !flag.initiative.labor_compact]` `[flag: mandate.labor_compact = true]`
   ↳ > **Renata Salgado:** "I’ll ask the workers and employers whether they will come."
4. **"Keep the current instructions."**
   ↳ > **Renata Salgado:** "I’ll leave the existing work on its schedule."
