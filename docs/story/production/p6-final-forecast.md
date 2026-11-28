# The final forecast

*Chapter 6, Turn 1. Prepare the final allocation by reconciling actual receipts, debt service, outstanding implementation, operating costs, and the separately funded second Great Project. This scene does not authorize a new ministry initiative or change an existing contract.*

Fontes opens the folder with the receipts on the left and the remaining obligations on the right. The payment dates have been copied from the signed schedules.

> **Fontes:** "This is what has cleared. These are the payments we still owe before the end of the term. I have kept the Great Project on its own page so we do not charge its installments to a ministry twice."

He turns to the implementation ledger.

> **Fontes:** "The first allocation has already paid for the completed work shown here. The remaining installments are still committed. Where an initiative has upkeep, it begins on the date the service actually operates."

> **Lara:** "What can still be changed?"

> **Fontes:** "Only what has not been committed, and only within the authority we have. If an estimate is incomplete or a partner has not agreed, I have left it out of the available balance."

## Confirm the schedule

*Use actual values. Identify a shortfall, surplus or close forecast, and name which receipt or obligation makes the difference. Do not count a forecast receipt as cash. If a payment is due, reuse the response from [Payment date](TERM-REVIEWS.md#the-payment-date) or [The bank's answer](TERM-REVIEWS.md#the-banks-answer) only when that scene's condition is true.*

*Shortfall:* Fontes draws a line under the unpaid obligations. "After the receipts that have cleared, we are short by **{confirmed_shortfall}**. The **{confirmed_obligation}** falls due before **{confirmed_receipt_date}**. I have not counted that receipt as available yet. There is no free balance for a new ministry instruction unless an authorized source changes."

*No free balance, but no shortfall:* Fontes checks the final column. "The signed commitments and payments use the balance we have. We can meet the current schedule, but there is no uncommitted money for an added programme."

*Surplus:* Fontes turns the final page towards Lara. "After the obligations and upkeep, **{confirmed_free_balance}** remains. The **{confirmed_receipt_or_saving}** is what leaves that room. That is the amount I can put on the allocation page today. The forecast for later receipts is still on its own sheet."

*Close to forecast:* Fontes taps the line that changed. "The total is close to our estimate. The difference is **{confirmed_difference}**, because **{confirmed_receipt_or_payment}** cleared on a different date. I have kept the later receipt out until it arrives."

- **"Protect every signed commitment."** Fontes draws a line beside each installment and debt payment. "These dates stay in the schedule. What remains after them is **{confirmed_free_balance_or_zero}**. If that is zero, I will leave the final allocation page blank rather than promise money we do not have." No department receives a new order.
- **"Review the due payment with the lender."** `[show if: a scheduled payment is due, written renegotiation is available, or a creditor has sent a notice]` Fontes reads the date and terms from the actual notice. "The payment is due **{confirmed_due_date}** under these terms. I'll ask whether they will consider a change. The current schedule remains in force until we have their written agreement." Use the existing payment follow-up. A request to renegotiate does not suspend the current schedule.
- **"Use available funds to reduce principal."** `[show if: early repayment is permitted and free cash remains after obligations]` Fontes writes the payment and fee in the margin. "This leaves **{confirmed_remaining_cash}** after the creditor confirms receipt. The debt balance changes then; any lower future payment starts only on the date in the revised schedule." Lara may keep the funds in reserve instead. Do not assume future service costs fall before the new schedule takes effect.
- **"Hold the available balance for the final allocation."** Fontes seals the verified balance in the folder. "I will keep **{confirmed_held_balance}** uncommitted until you sign the final allocation. No ministry can place an order against it in the meantime." It remains uncommitted until Lara signs the Chapter 6, Turn 2 instructions.
- **"Ask the department to verify this discrepancy."** `[show if: a documented receipt or obligation conflicts with its signed record]` Fontes sets the inconsistent records side by side. "The signed ledger says **{confirmed_ledger_entry}**; this receipt says **{confirmed_conflicting_entry}**. I will ask **{confirmed_responsible_office}** to reconcile it. Until they do, I have held only the disputed amount out of free cash." Until it is resolved, exclude only that disputed amount from free cash; preserve all other decisions.

## Reconcile the second Great Project

*Show the selected GP2 separately from annual ministry totals. Read only the project identity, authorized scope, finance agreement, current phase, remaining installments, operating costs and partner or regional consent actually recorded. If no project was selected, the reserve remains available and there is no construction payment.*

*If the selected project has an authorized work order:*

Marne lays the project schedule beside Fontes's ledger.

> **Marne:** "The work order covers this phase. The next payment is due on the date written here. I’ve marked the site conditions the work office still has to satisfy. Nothing on this page approves an extension."

- **"Keep the signed project schedule."** Marne confirms the existing contractor, site and milestone. The project proceeds on its actual terms.
- **"Review a costed correction."** `[show if: a documented delay or defect has a complete estimate and lawful source]` Marne points to the affected phase. "The correction covers **{confirmed_correction_scope}** and costs **{confirmed_correction_cost}** from **{confirmed_funding_source}**. If you approve it, the next milestone moves to **{confirmed_revised_milestone_date}**." Lara may authorize it only if the available authority covers it; otherwise it remains an estimate for a later decision. If it does not fit, Fontes closes the estimate: "That source cannot cover this correction. The signed work stays on its current schedule; I have not added the cost to the commitments."
- **"Leave the project unchanged and record the remaining work."** Marne adds the next milestone and unpaid amount to the handover page. No phase is cancelled or expanded.

*If no second project was selected:* Fontes closes the blank project page. "There is no project contract and no construction payment to reserve here. The money remains in the forecast; you can consider it at the final allocation if it is still available and eligible."

*If a second project was selected and has no active work order:* Marne keeps the unsigned scope sheet separate from the ledger. "The selection identifies the priority, but no work order has started. There is no construction payment until the scope, authority, finance and site terms are confirmed."

Fontes totals the verified receipts, debt and project schedule. He closes the folder with the free balance and any unresolved discrepancy written on the cover.

> **Fontes:** "This is the figure we can decide on next. If one of these payments changes before then, I will revise the forecast. The instructions we already signed stay in force."

The final allocation reads this dated forecast. Any intervening receipt, payment, effective loan amendment or project correction updates it before Lara signs. No later scene may use the old balance as if nothing changed.
