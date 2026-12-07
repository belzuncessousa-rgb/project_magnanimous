---
id: term-crisis-debt
title: "The Downgrade"
kind: crisis
location: capital
token: crisis
required: true
order: -18
background: president-office
portraits: [fontes]
---

⚙️ Crisis scene (content/crises.json `debt_crisis`; skeleton, economy pass of December 2026). The debt meter (src/core/fiscal.ts: the share of the Treasury's receipts that the interest on everything it owes takes, overdue bills counted double) has passed the point where lenders stop and the agencies mark Kunasai down. It fires for a government that borrowed to its limit and then fell behind, or one that promised services and never found the money. When it fires the engine has already applied the shock (src/game/debt-crisis.ts: approval and order fall in every state, the business sector's opinion falls, output takes the ordinary crisis shock) and written `debt_downgrade`, which the meter carries for the rest of the term: nobody lends, the rate carries its premium, investment leaves a little every turn.
⚙️ Tone: Fontes is tired and exact. He does not say "I warned you" unless he did (`fiscal-bank-reply`). One decision, three answers, written to `debt_crisis_response` (austerity / rescue / suspend). Austerity: overdue bills are paid first from every turn's cash (`arrears_settlement = pay`), the unions and the Movement take it badly. Rescue: the Fund lends once more against its full list of conditions (`fund_conditions`, `fund_privatisation`); the engine adds the loan to the balance and the cash. Suspend: the same act as at the Treasury sitting of 5.1 (`debt_default`), with everything that follows from it. Earlier decisions answered for: overdue bills (`fiscal.arrears_ratio`), the loans drawn (`debt_borrowed_amount`), a creditor chosen at 5.1 (`debt_creditor`). Later readers: `term-treasury-late`, the campaign, the epilogue.

## opening

Fontes comes in before the morning papers. He has one sheet, already creased.

> **Alexander Fontes:** "The agencies marked us down at midnight. Two grades. The letter says the interest takes too much of what we collect, and they do not believe it will take less."

> `[if: fiscal.arrears_ratio > 0]` **Alexander Fontes:** "They gave extra weight to the overdue bills. Their letter has the suppliers' ledger beside the debt schedule."

> `[if: flag.debt_borrowed_amount > 0]` **Alexander Fontes:** "They also counted what we drew. The loans were inside the limit when we signed them. The receipts did not follow."

> `[if: flag.debt_creditor == 'zharan' && flag.zharan_port == 'berth']` **Alexander Fontes:** "Sadrah's bank asked for the commercial berth terms again. Those are the papers we kept in force when they took over their share of the debt."

> `[if: flag.debt_creditor == 'zharan' && flag.zharan_port != 'berth']` **Alexander Fontes:** "Sadrah's bank asked for the lease papers at Katanaí. The loan names the lease as security."

> `[if: flag.debt_creditor == 'federation']` **Alexander Fontes:** "The Federation's Treasury sent no letter. Ambassador Pryce asked for an hour this week."

> **Alexander Fontes:** "The exchange opened lower. Three banks moved money abroad before nine. Importers are being asked for payment in advance. People will feel it in the shops by the end of the month."

> **Alexander Fontes:** "Nobody will lend to us this year at any rate I would sign. I need to know what we tell them."

1. **"We pay what is overdue first out of whatever the current bills leave us."** `[flag: debt_crisis_response = austerity]` `[flag: arrears_settlement = pay]` `[unions opinion_rv -2]` `[pm opinion_rv -1]` `[business opinion_rv +1]` `[fontes loyalty +1]` `[-1 WELF]`
   ↳ > **Alexander Fontes:** "I'll put that in writing. The orders we've signed still fall due on the same dates. If they take everything again next month, the people on this list will still be waiting."
2. **"Ask the Fund for a rescue, on its terms."** `[show if: !flag.no_more_fund && !flag.debt_default && !flag.debt_repudiated]` `[flag: debt_crisis_response = rescue]` `[flag: fund_conditions = true]` `[flag: fund_privatisation = true]` `[flag: arrears_settlement = pay]` `[federation relation +1]` `[unions opinion_rv -2]` `[cv opinion_rv -2]` `[nf opinion_rv -1]` `[-1 ECON]` `[-1 IDEN]`
   ↳ > **Alexander Fontes:** "The rescue adds one loan to the balance. It covers the overdue bills, with a little cash left over. The board wants the spending cap and the sale list in force. I'll have Treasury enter both conditions."
3. **"We cannot pay. Say so."** `[show if: !flag.debt_default]` `[flag: debt_crisis_response = suspend]` `[federation relation -3]` `[fontes loyalty -3]` `[business opinion -3]` `[cp capacity_rv +8]`
   ↳ > **Alexander Fontes:** "Then I draft the notice tonight. I will sign it. I will not tell you it is a plan."
4. **"Change nothing. They will come back."** `[flag: debt_crisis_response = none]` `[fontes loyalty -1]`
   ↳ > **Alexander Fontes:** "I'll tell the banks the schedule stands. They will ask what it stands on."

→ END
