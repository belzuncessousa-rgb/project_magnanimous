---
id: term-debt-second
title: "Eight Ways to Owe"
kind: briefing
location: capital
token: treasury
required: true
scheduled: true
order: 0
background: president-office
portraits: [fontes, aroun]
chapter: 5
turn: 1
---

⚙️ The second debt decision (great-powers-debt dossier; merged plan 5.1, draft 2 section D). The Treasury sitting of the mid-term, part one: how we owe. Part two, what we fund, is `term-midterm-allocation`, played right after it with the same minister. The Fund's loan comes up for renewal and Alexander Fontes lays every way of carrying the debt on the desk, each with what it costs and what it asks. Chapter question: what will you build or sell for the long run? Here the thing sold or kept is the country's freedom to decide later. Tone: the heaviest Treasury scene of the term; plain, no speeches. Fontes guards the Treasury and dislikes surprises; he recommends nothing and says which options he would lose sleep over. Celeste Aroun joins for the two foreign creditors and says what each one will want abroad.
⚙️ Earlier decisions answered for, by Fontes: the Fund loan of 2.3 and its conditions (`fund_conditions`: the list of state companies he was told to bring to this review; `fund_terms_eased`: the longer schedule asked of Royce at 2.1), principal paid on time (`clean_ledger_rate`), overdue payments (`arrears`), the tone taken with Pryce (`pryce_bargain`, chapter 4) and with Sadrah. By Aroun: the ore first refusal (`export_agreement == 'concession'`), the berth at Katanaí (`zharan_port`).
⚙️ The decision writes `debt_second` (hold / paydown / rollover / zharan / federation / bonds / repudiate / suspend); the engine applies it when the scene ends (src/game/chapter-five.ts applyDebtSecond): `debt_creditor`, `debt_bonds` (decided here and only here), `debt_repudiated`, `debt_default`, `fund_privatisation`, `no_more_fund`, `zharan_port`, the rate, the balance, the one cut of the Federation's trade preference (`trade_preference_cut`). Repudiation and suspension shock the economy directly; they are not crises. Who answers later: the creditor's visit at 7.1 (`term-treasury-late`), the payment date at 6.1 (`fiscal-payment-date`, which reads the bond and does not offer it), the bank's reply at 6.2, the National Front's meter (a new foreign creditor or the sale list fills it; bonds and repudiation drain it), the forum and the epilogue. Compass: a foreign creditor -1 IDEN; bonds +1 IDEN; repudiation +1 IDEN; accepting the Fund's sale list -1 ECON. Holding and paying down move nothing.

## opening

Fontes opens the debt register to the page he brought you before the first budget. Aroun reads down the column of payment dates while he sets out your copy.

> **Alexander Fontes:** "This balance goes back to the loans we inherited. We can keep paying on the old dates or review the terms now. I need your answer before we open the green case."

> **Lara Vento:** "Can I see the page we started with?"

Fontes lifts the top sheet. The paper underneath has a faint green mark across one corner where the cover has rubbed against it.

> **Alexander Fontes:** "Here you are. Look down this column first. If you go by the payment dates alone, it's quite easy to miss how much we still owe."

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "We've kept up the payments on the principal. Nothing's overdue. The Fund took that into account when they brought the rate down."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "I've marked the overdue payments in red. Changing the schedule still leaves us with bills we should already have paid."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The money we drew in the first year came with a spending ceiling and a list of companies for the Fund to review. I've clipped the list behind the terms."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "Until we settle that loan's conditions, the ceiling keeps every department below its expanded budget."

> `[if: flag.fund_terms_eased]` **Alexander Fontes:** "You asked Royce for longer terms. The board agreed to offer a smaller line of credit with no sale list. I've kept their letter with the register."

→ ways

## ways

⚙️ Hub. Every way to owe is one option; a locked way is hidden. The two foreign creditors and the two breaks with the Fund open a short section first, where the person who will live with it says what it means, and Lara can still go back. Holding the schedule is the refusal route and changes nothing.

⚙️ One gate and one line added by the projects writer (review round 2 B40; nothing else here was touched): the Federation's loan asks that no Zharani firm work in the ports, so it is not offered while Zharan holds the thirty-year lease at Katanaí (`zharan_port == 'lease'`, 4.3), and Aroun says why.

> `[if: flag.zharan_port == 'lease' && (flag.export_agreement == 'concession' || (relation.federation >= 6 && !flag.zharan_in_ibira))]` **Celeste Aroun:** "Pryce ruled out a loan while the thirty-year lease at Katanaí is in force. His government wants Zharani firms out of the ports."

> `[if: resource.FC > 0 && !flag.arrears]` **Alexander Fontes:** "If you want to pay down the principal, you can set an amount to come out each quarter. Leave it at zero and the balance stays available for the green case."

1. **"Keep the schedule as it is."** `[flag: debt_second = hold]` `→ close`
   ↳ > **Alexander Fontes:** "I'll keep the payment dates in the register."
2. **"Pay principal from the balance."** `[show if: resource.FC > 0 && !flag.arrears]` `[flag: debt_second = paydown]` `[flag: debt_policy = 1]` `[open: debt]` `→ close`
   ↳ > **Alexander Fontes:** "I'll use the amount you enter to revise the cash forecast."
3. **"Roll the Fund's loan over."** `[show if: !flag.no_more_fund]` `→ fund`
4. **"Hear Zharan's offer."** `[show if: done.p2-sadrah && relation.zharan >= 4]` `→ zharan`
5. **"Hear the Federation's offer."** `[show if: (flag.export_agreement == 'concession' || (relation.federation >= 6 && !flag.zharan_in_ibira)) && flag.zharan_port != 'lease']` `→ federation`
6. **"Sell bonds to our own savers."** `→ bonds`
7. **"The sanitation loan was overpriced. We do not owe that part."** `[show if: (flag.corvel_costed || flag.corvel_to_salgado || flag.corvel_lawsuit) && flag.corruption < 2 && !flag.arrears]` `→ repudiate`
8. **"We cannot pay this quarter. Say so."** `[show if: flag.arrears > 0]` `→ suspend`

## fund

⚙️ Renewing under standard conditions commits the government to the sale list (`fund_privatisation`). Royce's eased terms and the Pryce bargain waive the sale list. The Pryce bargain lowers the rate on the renewed share and leaves any existing spending ceiling in force. The debt screen adds fresh credit only on a positive draw.

> `[if: flag.fund_conditions && !flag.pryce_bargain && !flag.fund_terms_eased]` **Alexander Fontes:** "The board will renew if we put two companies from the list up for sale before the term ends. The choice of companies is ours."

> `[if: (!flag.fund_conditions || flag.fund_terms_eased) && !flag.pryce_bargain]` **Alexander Fontes:** "They renew without a list. The rate stays where it is."

> `[if: flag.pryce_bargain]` **Alexander Fontes:** "The Federation's director got us a lower rate on the share they're renewing. The board waived the sale list for this renewal. Any spending ceiling already in force stays in force."

> `[if: !fiscal.lenders_closed]` **Alexander Fontes:** "They've also offered us fresh credit. We could use it for the next project, though we'd start paying interest this quarter. They'll renew the old loan even if we turn the new money down."

> `[if: !fiscal.lenders_closed && !flag.fund_conditions && !flag.pryce_bargain && !flag.fund_terms_eased]` **Alexander Fontes:** "If we take new money, the board wants two state companies put up for sale before the term ends. It would also cap every department below its expanded budget."

> `[if: fiscal.lenders_closed]` **Alexander Fontes:** "Renewal is all the board will sign. Interest already takes too much of what we collect for them to advance any more."

1. **"Renew it, without new money."** `[flag: debt_second = rollover]` `[federation relation +1]` `→ close` `[if: flag.fund_conditions && !flag.pryce_bargain && !flag.fund_terms_eased]` `[unions opinion -1]` `[cv opinion -1]` `[business opinion +1]` `[-1 ECON]`
   ↳ > **Alexander Fontes:** "I'll send back the renewal on its own."
2. **"Renew it, and draw the new credit."** `[show if: !fiscal.lenders_closed]` `[flag: debt_second = rollover]` `[flag: debt_policy = 2]` `[open: debt]` `[federation relation +1]` `→ credit`
3. **"Not this one."** `→ ways`

## credit

`[if: !(flag.debt_borrowed_amount > 0)]` `[flag: debt_borrowed = false]` `[flag: debt_policy = 3]` `→ renewal-only`

> `[if: !flag.pryce_bargain && !flag.fund_terms_eased]` `[flag: fund_conditions = true]` `[unions opinion -1]` `[cv opinion -1]` `[business opinion +1]` `[-1 ECON]` **Alexander Fontes:** "I'll enter the draw under the standard terms. The green case will use the Fund ceiling. I'll need two names for the sale list before the term ends."

> `[if: flag.pryce_bargain || flag.fund_terms_eased]` **Alexander Fontes:** "I'll attach the credit schedule. The board has waived the list of companies."

→ close

## renewal-only

> **Alexander Fontes:** "Zero on the new line. I'll renew the old balance and leave the credit form unsigned."

→ close

## zharan

⚙️ Zharan refinances four tenths of the balance. The rate depends on the decision about Katanaí at 4.3 (`CHAPTER_FIVE_TUNING.debt.zharanByPort`). An existing commercial berth or lease remains in force. In the other cases the agreement pledges a lease. The Federation answers with the one cut of its trade preference.

> `[if: flag.zharan_port != 'lease' && flag.zharan_port != 'refused']` **Celeste Aroun:** "Sadrah's bank will take over four tenths of the Fund balance at half the Fund rate."

> `[if: flag.zharan_port == 'lease']` **Celeste Aroun:** "Sadrah's bank will take over four tenths of the Fund balance at two fifths of the Fund rate. The agreement names their existing lease on Katanaí's eastern terminal as security."

> `[if: flag.zharan_port == 'refused']` **Celeste Aroun:** "Sadrah's bank will take over four tenths of the Fund balance. The rate they sent after you refused them the port is sixty-five percent of the Fund rate."

> `[if: flag.zharan_port == 'berth']` **Celeste Aroun:** "The bank asks us to keep their commercial berth. It stays under the port authority on the terms we agreed."

> `[if: flag.zharan_port != 'berth' && flag.zharan_port != 'lease']` **Celeste Aroun:** "The bank wants a lease on a berth at Katanaí as security. It is part of the agreement you'd be signing today."

> `[if: !flag.federation_preferences_cut]` **Celeste Aroun:** "Pryce has made clear what this means for our exporters. The Federation strips the preference in its ports when we borrow from Zharan."

> `[if: flag.federation_preferences_cut]` **Celeste Aroun:** "Our exporters are already paying the full rate at Arennian ports. Signing with Sadrah would make it harder for me to get that rate reviewed."

> **Alexander Fontes:** "We still owe the principal. The saving is on the interest, and the Fund's spending and sale conditions end. I'll put the freight figures beside the saving before we enter it in the forecast."

1. **"Sign with Zharan."** `[flag: debt_second = zharan]` `[zharan relation +2]` `[federation relation -3]` `[nf opinion_rv -1]` `[fontes loyalty -1]` `[-1 IDEN]` `→ close`
   ↳ > **Celeste Aroun:** "I'll send Sadrah the acceptance and have Trade alert the exporters before their next consignments leave."
2. **"Not this one."** `→ ways`

## federation

⚙️ The Federation's bridge loan: three tenths of the balance at two thirds of the rate. It asks that no Zharani firm work in Ibira or the ports for the rest of the term (an open Zharani financing request is closed: `zharan_financing_closed`) and writes cooperation on the river into the loan (`security_coop.federation = limited` if nothing was agreed at 4.2). Zharan takes it badly.

> **Celeste Aroun:** "Pryce's terms bar Zharani firms from Ibira and our ports while the loan runs. That closes any request for Zharani financing we still have open. Cooperation with the Federation on the river goes into the loan as well."

> `[if: flag.export_agreement == 'concession']` **Celeste Aroun:** "They offer it because they already hold the first refusal on the ore. They are lending against their own contract."

> **Alexander Fontes:** "They take over three tenths of the balance at two thirds of the Fund rate. The Fund's spending and sale conditions end. We still owe the rest of the balance to the Fund."

1. **"Sign with the Federation."** `[flag: debt_second = federation]` `[flag: zharan_financing_closed = true]` `[federation relation +2]` `[zharan relation -3]` `[nf opinion_rv -1]` `[-1 IDEN]` `→ close` `[if: !flag.security_coop.federation]` `[flag: security_coop.federation = limited]`
   ↳ > **Celeste Aroun:** "I'll send Pryce our answer and send the restriction to the ports and the project office."
2. **"Not this one."** `→ ways`

## bonds

⚙️ Domestic bonds, decided here and only here (`debt_bonds`). The state sells a part of the debt to Kunasaian savers. What they ask depends on how much they trust this government to stay and to put the country first (engine: bondRate, from her IDEN and national approval; `bond_offer` = better / worse than the Fund, written for this line). Fontes says which it is, in words. It crowds out a little private lending this year. The proceeds repay the Fund's conditional loan first, so `fund_conditions` ends. The National Front approves of owing Kunasaians.

> **Alexander Fontes:** "We can sell bonds here. The pension funds and cooperative banks buy them, and we use their money to pay down part of the Fund balance. Our debt stays on the books. We pay the bondholders for that share."

> `[if: flag.bond_offer == 'better']` **Alexander Fontes:** "The banks would bid below the Fund's standard rate. They seem willing to trust our next budgets."

> `[if: flag.bond_offer != 'better']` **Alexander Fontes:** "The banks want at least the Fund's standard rate. They would buy the bonds, but they want to be paid for the risk."

> **Alexander Fontes:** "What the banks put into the auction is money they would otherwise have lent to firms. We would feel some of that this year."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The proceeds would repay the Fund's loan of the first year before anything else. Their conditions end the day it is repaid."

1. **"Issue the bonds."** `[flag: debt_second = bonds]` `[nf opinion +1]` `[business opinion -1]` `[+1 IDEN]` `→ close`
   ↳ > **Alexander Fontes:** "I'll publish the auction notice. The banks can bid on the same terms as the pension funds."
2. **"Not this one."** `→ ways`

## repudiate

⚙️ Repudiating the overpriced share: only for a government with the evidence (the Corvel costing, the file sent to Salgado or the lawsuit) and clean hands (low corruption, nothing overdue). A part of the balance is written off. The Fund closes its door for good, the Federation cuts the trade preference, the economy takes one shock. The Capital Party gets an argument; the National Front loses one.

> **Alexander Fontes:** "I've put the prices in President Luz's sanitation contract beside the cost of the work. Annex nine is where most of the difference comes from. We can dispute the overcharge and stop paying that share. The rest stays on the schedule."

> `[if: !flag.federation_preferences_cut]` **Celeste Aroun:** "The Fund will close its books to us. The Federation will withdraw the preference our exporters have at its ports."

> `[if: flag.federation_preferences_cut]` **Celeste Aroun:** "The Fund will close its books to us. Our exporters have already lost the preference at Arennian ports."

> **Alexander Fontes:** "It's true we'd owe less. Look at the line just below that, though. That's how much output I think we'd lose once the buyers and the lenders start pulling back."

1. **"We do not owe that part. Write it off."** `[flag: debt_second = repudiate]` `[federation relation -3]` `[fontes loyalty -1]` `[nf opinion +2]` `[cv opinion +1]` `[business opinion -2]` `[cp capacity_rv +4]` `[+1 IDEN]` `→ close`
   ↳ > **Alexander Fontes:** "I'll file the notice with the costing attached. I would like my objection minuted, and then I will defend it in public as if it were mine."
2. **"Not this one."** `→ ways`

## suspend

⚙️ Suspending payments: the failure road of a government that is already behind. Interest stops for the rest of the term; the Fund closes; the Federation cuts the preference; the economy takes a larger shock and living conditions fall everywhere. The Capital Party campaigns on it.

> **Alexander Fontes:** "The overdue bills are still in the register. This would suspend payments for the rest of the term. We would carry the balance forward, and the Fund would close its books to us."

> `[if: !flag.federation_preferences_cut]` **Celeste Aroun:** "Our exporters lose the Federation preference as well."

> `[if: flag.federation_preferences_cut]` **Celeste Aroun:** "Our exporters are already paying the higher rate at Arennian ports."

> **Alexander Fontes:** "I've put the drop in output into the forecast. We will have less coming in by the time the next ministry bills arrive."

1. **"Suspend payments."** `[flag: debt_second = suspend]` `[federation relation -3]` `[fontes loyalty -3]` `[business opinion -3]` `[cp capacity_rv +8]` `→ close`
   ↳ > **Alexander Fontes:** "I'll write to the banks first. I can have the notice ready tonight."
2. **"Not this one."** `→ ways`

## close

⚙️ One closing line, then the green case (`term-midterm-allocation`, required, next).

Fontes closes the register and draws the green case to his side of the desk.

→ END
