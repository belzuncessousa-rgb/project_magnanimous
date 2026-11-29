---
id: term-final-forecast
title: "The Final Forecast"
kind: briefing
location: capital
required: true
scheduled: true
order: 1
background: president-office
portraits: [fontes]
chapter: 6
turn: 1
---

## opening

> **Alexander Fontes:** "These are the receipts that cleared, and these are the payments we still owe. The project has its own page. None of its instalments appears a second time in the ministry totals."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "The overdue balance is on its own page. The case leaves room for it before it shows what we can add to departments."

> `[if: flag.fiscal_estimate_instruction == 'transfer_review']` **Alexander Fontes:** "Treasury left the signed lines in place. The capital proposal still needs its own award against the available balance."

> `[if: flag.fiscal_estimate_instruction == 'protect']` **Alexander Fontes:** "The departments have returned their dates for the signed work. New starts are on a separate list."

> `[if: flag.fiscal_estimate_instruction == 'reserve']` **Alexander Fontes:** "I carried the reserve forward as instructed. This forecast shows what remains available for the final decision."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && flag.project1_operating]` **Alexander Fontes:** "Planning sent the opening notice and the authorized schedule for the rest. The dates refer to different parts of the order."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && flag.project1_awarded && !flag.project1_operating]` **Alexander Fontes:** "Planning confirmed its inspection schedule. The operating date stays blank until the inspector signs."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && !flag.project1_awarded]` **Alexander Fontes:** "Planning returned the appraisal with no start date. There is no work order on the timetable."

> `[if: flag.constitution.finance == 'retention']` **Alexander Fontes:** "The states' share stays in their accounts. The figure in the green case is what the federal offices have left to allocate."

> `[if: flag.constitution.finance == 'equalization']` **Alexander Fontes:** "The next team gets the protected state payments with their dates. I can give the district offices that schedule now if they need it."

1. **"Keep the signed commitments on their dates."** `[flag: forecast_protect = true]`
   ↳ > **Alexander Fontes:** "The remaining amount will be on the first page when you open the case."
2. **"Put the outstanding work in the handover papers."** `[flag: forecast_handover = true]`
   ↳ > **Alexander Fontes:** "I’ll attach the figures we can substantiate and the dates still outstanding."
3. **"Send the protected payment schedule to the district offices."** `[show if: flag.constitution.finance == 'equalization']` `[flag: equalization_schedule_shared = true]`
   ↳ Fontes sends the dates and Treasury's contact for discrepancies. The signed allocations keep their place in the forecast.
