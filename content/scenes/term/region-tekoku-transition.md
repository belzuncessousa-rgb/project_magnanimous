---
id: region-tekoku-transition
title: "The Notice at the Counter"
kind: briefing
location: capital
required: false
when: "flag.tekoku_federal_settlement_effective || flag.tekoku_external_jurisdiction"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

The port clerk calls from the passenger counter. You have the signed notice on your desk. She reads out the name of the authority printed on the copy at the port and tells you which papers the desk has accepted since opening.

> `[if: flag.tekoku_federal_settlement_effective]` **Clerk:** "The federal settlement is in force. The Tekoku registry has taken its first application under the new instructions. People still travel on their federal papers, and the pensions office is paying on its existing schedule."

> `[if: flag.tekoku_external_jurisdiction == 'independent']` **Clerk:** "The transfer is in force. The Tekoku registry is issuing new passenger papers in its own name. Remember the man who rang about his ticket? He travelled on it this morning. I was at the counter when he came through."

> `[if: flag.tekoku_external_jurisdiction == 'union']` **Clerk:** "The transfer is in force. The Mondrath desk is open and taking new passenger applications. We've accepted the tickets people bought before the date on the notice."

> `[if: flag.tekoku_external_jurisdiction]` **Clerk:** "When people ring about a pension Kunasai's already awarded, I give them the federal number. Their payments still come from Kunasai."

> `[if: flag.tekoku_external_jurisdiction && (flag.tekoku_heritage == 'festival' || flag.tekoku_heritage == 'museum')]` **Clerk:** "The library will send the invoices due under its old grant. The new authority will decide about any future funding."

1. **"Send the confirmed instructions to federal pensions and passenger desks."** `[flag: tekoku_transition_circulated = true]`
   ↳ The clerk reads out the numbers for existing pensions and passenger papers. The secretariat puts them on the same notice it sends to the two federal desks.
2. **"File the clerk's account with the agreement."**
   ↳ The secretariat clips the report from the counter to the dated agreement and files both copies together.
