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

Fontes lays a narrow payment calendar beside the ministry returns. The dates run past the end of the term.

> **Lara Vento:** "You've gone past the election here. Did you mean to?"

> **Alexander Fontes:** "Yes. We still owe the builders for a roof even if somebody else gets to cut the ribbon. I've started with the money that's actually come in. Here are the promises we've made to the ministries. If you're looking for the instalments on the work orders, they're on the capital page. I've checked we haven't counted them twice."

⚙️ What comes due (Claude, skeleton; chapter 6). Two lines so the forecast names the chapter's bills before they arrive, each only when true: the benches' list (`bench_debt.any`, collected at 6.2 in `party-coalition-calendar`, before the final case) and the payment date (`fiscal-payment-date`, this turn). Tone: Fontes dislikes surprises and is removing two.

`[if: flag.defense_report_action == 'equipment']` Davi Rios has clipped a copy of the corrected delivery register to the Defense return. The workshop bills are in a separate pile, each with a blank line for the date the work is accepted.

`[if: flag.defense_report_action == 'institute']` Rios has attached the Institute's reply. The proposed host has signed its page. Beside each teaching post there are two columns, one for the name proposed and one for a signed acceptance.

`[if: flag.defense_report_action == 'current']` A single slip in Davi Rios's handwriting lists the dates the depots have corrected since you saw the register. The original orders are still in force.

> `[if: flag.bench_debt.any]` **Alexander Fontes:** "Mertens is bringing the benches' promises back before the final allocation. Leave some room if you mean to settle them out of this year's money."

> `[if: done.term-debt && !flag.debt_default]` **Alexander Fontes:** "I have the debt schedule here too. We can take up the next payment as soon as we're through this page."

> `[if: flag.debt_default]` **Alexander Fontes:** "The debt stays in the handover papers. The payment calendar leaves the dates blank while the suspension is in force."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "I've allowed for the overdue bills in the cash forecast. You can see what the departments have left after them."

> `[if: flag.fiscal_estimate_instruction == 'transfer_review']` **Alexander Fontes:** "After the transfer review we kept the commitments we'd signed. We'd still have to award a contract and find the money for anything else."

> `[if: flag.fiscal_estimate_instruction == 'protect']` **Alexander Fontes:** "The departments have returned their dates for the signed work. New starts are on a separate list."

> `[if: flag.fiscal_estimate_instruction == 'reserve']` **Alexander Fontes:** "I carried the reserve forward. The forecast shows how much is still free when you open the case."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && flag.project1_operating]` **Alexander Fontes:** "Planning put the operating date on the timetable. Any remaining work has its own dates under the signed order."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && flag.project1_awarded && !flag.project1_operating]` **Alexander Fontes:** "Planning gave me the inspection dates. I've left the opening date for the inspector to confirm."

> `[if: flag.fiscal_accounts_instruction == 'timetable' && !flag.project1_awarded]` **Alexander Fontes:** "Planning returned the appraisal with no start date. There is no work order on the timetable."

> `[if: flag.constitution.finance == 'retention']` **Alexander Fontes:** "The states' share stays in their accounts. The figure in the green case is what the federal offices have left to allocate."

> `[if: flag.constitution.finance == 'equalization']` **Alexander Fontes:** "The protected payments to the states are dated through the handover. We can send that page to the district offices so they know when to expect them."

> `[if: flag.debt_bonds]` **Alexander Fontes:** "There’s a letter in there from the treasurer of the bus drivers’ pension fund. He can find our payments to foreign lenders. He wants to be able to point to his members’ money on the same page. Half his committee voted against buying the bonds."

1. **"Keep the signed commitments on their dates."** `[flag: forecast_protect = true]`
   ↳ > **Alexander Fontes:** "The remaining amount will be on the first page when you open the case."
2. **"Put the outstanding work in the handover papers."** `[flag: forecast_handover = true]`
   ↳ > **Alexander Fontes:** "I'll attach what is still owed, and mark the jobs that are waiting for an inspection or a signature."
3. **"Send the protected payment schedule to the district offices."** `[show if: flag.constitution.finance == 'equalization']` `[flag: equalization_schedule_shared = true]`
   ↳ Fontes sends the dates and Treasury's contact for discrepancies. The signed allocations keep their place in the forecast.
4. **"Show the bond payments beside the foreign instalments in the public forecast."** `[show if: flag.debt_bonds]` `[flag: forecast_bonds_published = true]`
   ↳ > **Alexander Fontes:** "I'll send him the page we print. I bought one of those bonds myself. My statement gives me the interest to the last cent and tells me next to nothing about the rest of the loan."
