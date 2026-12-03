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

Alexander Fontes has brought one folder and a second, thinner one that he keeps under his hand.

> **Alexander Fontes:** "The Fund's loan comes up for renewal this quarter. Before we open the green case I need to know how we carry the debt for the second half of the term. There are more ways than there were two years ago. I have costed all of them."

> `[if: flag.clean_ledger_rate]` **Alexander Fontes:** "We have paid principal on time and nothing is overdue. The Fund noticed. That is why our rate is lower than the one you inherited."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "We have payments overdue. Every lender in this folder knows it, and every offer in it is worse for that."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The loan we drew in the first year came with conditions. You were told the list of state companies was due at this review. This is the list."

He moves the thin folder to your side of the desk.

> `[if: flag.fund_conditions]` **Alexander Fontes:** "While those conditions run, the green case cannot raise any department to an expanded total. I will say it again when we open it."

> `[if: flag.fund_terms_eased]` **Alexander Fontes:** "You asked Royce for a longer schedule without conditions, and the board agreed. So the Fund has no list for us. It also has less to offer."

→ ways

## ways

⚙️ Hub. Every way to owe is one option; a locked way is hidden. The two foreign creditors and the two breaks with the Fund open a short section first, where the person who will live with it says what it means, and Lara can still go back. Holding the schedule is the refusal route and changes nothing.

⚙️ One gate and one line added by the projects writer (review round 2 B40; nothing else here was touched): the Federation's loan asks that no Zharani firm work in the ports, so it is not offered while Zharan holds the thirty-year lease at Katanaí (`zharan_port == 'lease'`, 4.3), and Aroun says why.

> `[if: flag.zharan_port == 'lease' && (flag.export_agreement == 'concession' || (relation.federation >= 6 && !flag.zharan_in_ibira))]` **Celeste Aroun:** "The Federation has no offer on this table. Its one condition was no Zharani firm in our ports, and Zharan holds Katanaí's berth for thirty years. Pryce did not need to write that down."

> **Alexander Fontes:** "Tell me which one I draft."

1. **"Keep the schedule as it is."** `[flag: debt_second = hold]` `→ close`
   ↳ > **Alexander Fontes:** "Then nothing changes. The next government inherits the same notice, with our interest paid on it."
2. **"Pay principal from the balance."** `[show if: resource.FC > 0 && !flag.arrears]` `[flag: debt_second = paydown]` `[flag: debt_policy = 1]` `[open: debt]` `→ close`
   ↳ > **Alexander Fontes:** "It comes out of what the green case could spend. I'll show you both figures."
3. **"Roll the Fund's loan over."** `[show if: !flag.no_more_fund]` `→ fund`
4. **"Hear Zharan's offer."** `[show if: done.p2-sadrah && relation.zharan >= 4]` `→ zharan`
5. **"Hear the Federation's offer."** `[show if: (flag.export_agreement == 'concession' || (relation.federation >= 6 && !flag.zharan_in_ibira)) && flag.zharan_port != 'lease']` `→ federation`
6. **"Sell bonds to our own savers."** `→ bonds`
7. **"The sanitation loan was overpriced. We do not owe that part."** `[show if: (flag.corvel_costed || flag.corvel_to_salgado || flag.corvel_lawsuit) && flag.corruption < 2 && !flag.arrears]` `→ repudiate`
8. **"We cannot pay this quarter. Say so."** `[show if: flag.arrears > 0]` `→ suspend`

## fund

⚙️ The Fund again. With conditions in force and no easing, renewing means accepting the sale list (`fund_privatisation`): unions and the Vanguard will hear of it, business will like it. With the terms eased (2.1) or bargained with Pryce (chapter 4) there is no list. Fresh credit is the same debt screen as at 2.3.

> `[if: flag.fund_conditions && !flag.pryce_bargain && !flag.fund_terms_eased]` **Alexander Fontes:** "They renew on one condition. We put two of the companies on that list up for sale before the end of the term. Which two is ours to choose, later. That we sell is not."

> `[if: (!flag.fund_conditions || flag.fund_terms_eased) && !flag.pryce_bargain]` **Alexander Fontes:** "They renew without a list. The rate stays where it is."

> `[if: flag.pryce_bargain]` **Alexander Fontes:** "They renew without a list, and a little cheaper on the share they renew. The Federation's director spoke for us, as Ambassador Pryce said he would."

> `[if: !fiscal.lenders_closed]` **Alexander Fontes:** "They will also lend a little more, if you want cash for the second project. Every hundred we add takes more of our receipts in interest, and they stop at a limit of their own."

> `[if: fiscal.lenders_closed]` **Alexander Fontes:** "They will not lend more. The interest already takes too much of what we collect for their board to add to it."

1. **"Renew it, without new money."** `[flag: debt_second = rollover]` `[federation relation +1]` `→ close` `[if: flag.fund_conditions && !flag.pryce_bargain && !flag.fund_terms_eased]` `[unions opinion -1]` `[cv opinion -1]` `[business opinion +1]` `[-1 ECON]`
   ↳ > **Alexander Fontes:** "I'll sign the renewal. Their mission comes back in the last year to see what we did with it."
2. **"Renew it, and draw the new credit."** `[show if: !fiscal.lenders_closed]` `[flag: debt_second = rollover]` `[flag: debt_policy = 2]` `[open: debt]` `[federation relation +1]` `→ close` `[if: !flag.pryce_bargain && !flag.fund_terms_eased]` `[flag: fund_conditions = true]` `[unions opinion -1]` `[cv opinion -1]` `[business opinion +1]` `[-1 ECON]`
   ↳ > **Alexander Fontes:** "Cash now, a larger balance after. Their conditions run until it is repaid."
3. **"Not this one."** `→ ways`

## zharan

⚙️ Zharan refinances a large share of the balance at half the Fund's rate (after the lease of 4.3 a little better, after a refusal clearly worse: CHAPTER_FIVE_TUNING.debt.zharanByPort; balance pass, B39 / M21). The collateral is the berth at Katanaí on a lease (engine: `zharan_port = lease` unless a berth was already granted at 4.3). The Federation answers with the one cut of its trade preference. Aroun says what it costs abroad; Fontes says what it saves. Sadrah is not in the room.

> `[if: flag.zharan_port != 'lease' && flag.zharan_port != 'refused']` **Celeste Aroun:** "Nima Sadrah left the terms with me. Zharan takes over four tenths of what we owe the Fund, at half the rate. Their bank wants a lease on a berth at Katanaí as security."

> `[if: flag.zharan_port == 'lease']` **Celeste Aroun:** "Nima Sadrah left the terms with me. Zharan takes over four tenths of what we owe the Fund, at two fifths of the rate. He said the lease is why it is not half. Their bank wants that lease named as security."

> `[if: flag.zharan_port == 'refused']` **Celeste Aroun:** "Nima Sadrah left the terms with me. Zharan takes over four tenths of what we owe the Fund, at two thirds of the rate. It was half before you refused him the port. Their bank wants a lease on a berth at Katanaí as security."

> `[if: flag.zharan_port == 'berth' || flag.zharan_port == 'lease']` **Celeste Aroun:** "They already have the berth. This turns a courtesy into a mortgage."

> **Celeste Aroun:** "The Federation will read it the same morning. Pryce told me in advance what they would do: our exports lose their preference in Arennian ports."

> **Alexander Fontes:** "It is the cheapest money in the folder. The Fund's conditions end with the Fund's share. I would want the lease terms read by someone who is not grateful."

1. **"Sign with Zharan."** `[flag: debt_second = zharan]` `[zharan relation +2]` `[federation relation -3]` `[nf opinion_rv -1]` `[fontes loyalty -1]` `[-1 IDEN]` `→ close`
   ↳ > **Celeste Aroun:** "I'll tell Sadrah today and Pryce tomorrow. He will ask why he heard second."
2. **"Not this one."** `→ ways`

## federation

⚙️ The Federation's bridge loan: three tenths of the balance at two thirds of the rate. It asks that no Zharani firm work in Ibira or the ports for the rest of the term (an open Zharani financing request is closed: `zharan_financing_closed`) and writes cooperation on the river into the loan (`security_coop.federation = limited` if nothing was agreed at 4.2). Zharan takes it badly.

> **Celeste Aroun:** "Ambassador Pryce's offer is smaller and comes with a sentence I had to read twice. No Zharani company in Ibira or in our ports while the loan runs. And their officers on the river, under an agreement on cooperation."

> `[if: flag.export_agreement == 'concession']` **Celeste Aroun:** "They offer it because they already hold the first refusal on the ore. They are lending against their own contract."

> **Alexander Fontes:** "Three tenths of the balance, at two thirds of what the Fund charges. The Fund's conditions go with the share it replaces."

1. **"Sign with the Federation."** `[flag: debt_second = federation]` `[flag: zharan_financing_closed = true]` `[federation relation +2]` `[zharan relation -3]` `[nf opinion_rv -1]` `[-1 IDEN]` `→ close` `[if: !flag.security_coop.federation]` `[flag: security_coop.federation = limited]`
   ↳ > **Celeste Aroun:** "I'll tell Pryce. Sadrah will ask for a meeting and I'll have nothing to give him."
2. **"Not this one."** `→ ways`

## bonds

⚙️ Domestic bonds, decided here and only here (`debt_bonds`). The state sells a part of the debt to Kunasaian savers. What they ask depends on how much they trust this government to stay and to put the country first (engine: bondRate, from her IDEN and national approval; `bond_offer` = better / worse than the Fund, written for this line). Fontes says which it is, in words. It crowds out a little private lending this year. The proceeds repay the Fund's conditional loan first, so `fund_conditions` ends. The National Front approves of owing Kunasaians.

> **Alexander Fontes:** "We sell a part of the debt to our own savers. Pension funds, the cooperative banks, anyone with a counter. They ask no conditions. They ask a rate."

> `[if: flag.bond_offer == 'better']` **Alexander Fontes:** "I sounded the banks. They would take it below what the Fund charges. They think this government will be here to pay, and they like being asked."

> `[if: flag.bond_offer != 'better']` **Alexander Fontes:** "I sounded the banks. They would take it, at more than the Fund charges. They are not sure of us. It would be dearer money that we owe to ourselves."

> **Alexander Fontes:** "It also takes some lending away from firms this year. A small cost, and a real one."

> `[if: flag.fund_conditions]` **Alexander Fontes:** "The proceeds would repay the Fund's loan of the first year before anything else. Their conditions end the day it is repaid."

1. **"Issue the bonds."** `[flag: debt_second = bonds]` `[nf opinion +1]` `[business opinion -1]` `[+1 IDEN]` `→ close`
   ↳ > **Alexander Fontes:** "I'll announce the auction for next month. The first buyers will want to be photographed."
2. **"Not this one."** `→ ways`

## repudiate

⚙️ Repudiating the overpriced share: only for a government with the evidence (the Corvel costing, the file sent to Salgado or the lawsuit) and clean hands (low corruption, nothing overdue). A part of the balance is written off. The Fund closes its door for good, the Federation cuts the trade preference, the economy takes one shock. The Capital Party gets an argument; the National Front loses one.

> **Alexander Fontes:** "The sanitation loan President Luz signed was priced a third above the works it paid for. We have the costing. A government with clean books can say it will not pay for the overcharge."

> **Celeste Aroun:** "The Fund will never lend to us again while any of us is alive. The Federation will take away the port preference. Arenza and Veldmoor will say nothing and watch what happens to us."

> **Alexander Fontes:** "The markets will punish us once, this year. I have costed that too. It is not small."

1. **"We do not owe that part. Write it off."** `[flag: debt_second = repudiate]` `[federation relation -3]` `[fontes loyalty -1]` `[nf opinion +2]` `[cv opinion +1]` `[business opinion -2]` `[flag: popularity.cp += 1]` `[+1 IDEN]` `→ close`
   ↳ > **Alexander Fontes:** "I'll file the notice with the costing attached. I would like my objection minuted, and then I will defend it in public as if it were mine."
2. **"Not this one."** `→ ways`

## suspend

⚙️ Suspending payments: the failure road of a government that is already behind. Interest stops for the rest of the term; the Fund closes; the Federation cuts the preference; the economy takes a larger shock and living conditions fall everywhere. The Capital Party campaigns on it.

> **Alexander Fontes:** "If we announce that we cannot pay, we stop paying. That is the whole of the advantage. The Fund closes. The preference goes. Prices rise within the month, and Lucas Belzens will read the notice aloud in the Senate."

> **Alexander Fontes:** "I will sign it if you tell me to. I will not tell you it is a plan."

1. **"Suspend payments."** `[flag: debt_second = suspend]` `[federation relation -3]` `[fontes loyalty -3]` `[business opinion -3]` `[flag: popularity.cp += 2]` `→ close`
   ↳ > **Alexander Fontes:** "Then I draft the notice tonight, and the letter to the banks before it."
2. **"Not this one."** `→ ways`

## close

⚙️ One closing line, then the green case (`term-midterm-allocation`, required, next).

> **Alexander Fontes:** "That settles how we owe. What we fund is in the green case. I'll bring it in."

→ END
