---
id: term-treasury-late
title: "What Comes Back to the Treasury"
kind: briefing
location: capital
token: treasury
required: false
scheduled: true
when: "done.term-record-review && (flag.debt_creditor || flag.fund_privatisation || flag.debt_bonds || flag.debt_repudiated || flag.debt_default || resource.FC >= 120)"
background: president-office
portraits: [fontes, aroun, dara, marne]
openingCast: [fontes]
chapter: 7
turn: 1
---

⚙️ The late Treasury sitting, two faces (economy-state `econ-surplus`; great-powers `power-creditor-collects`; draft 2 D "7.1"). The creditor face has priority: whoever Lara chose to owe at 5.1 (`term-debt-second`) comes to collect what the paper allows, and a person who lives with that choice is in the room or on the telephone. The surplus is its last section when the Treasury holds money, and the whole scene when no creditor collects. Fontes guards the Treasury and dislikes surprises; today he has one for each kind of president. Tone: the bill arriving; plain; money may be said aloud.
⚙️ Earlier decisions answered for: the second debt decision at 5.1 (`debt_creditor` = zharan / federation, `fund_privatisation`, `debt_bonds`, `debt_repudiated`, `debt_default`), the asset sales already made (`port_authority_sold`, `utility_sold`, `bank_sold`), four years of budgets (the cash on hand). Later scenes that answer for this one: `term-delivery-late` (7.3: a reserve changes what the next Treasury inherits), `term-final-address` and `term-epilogue` (the debt line, `record.debt` and `record.debt_holder`), the campaign stops (the winter push). Order of the evening (specialists' check, 3 December 2026): this sitting opens only once the record review of the same turn has been held (`done.term-record-review` in the gate), so Keln's call, the last place where the Vanguard's sheet can be signed, always comes before the creditor's visit and its hidden answer. It is listed at 7.1 only (`scheduled`), so it never plays later in the chapter. Skipped: the creditor acts on its own terms (`creditor_answer = default`, engine) and the money stays where it is.

## opening

Fontes sets the Treasury balance beside the debt register. He keeps a finger in the register while he takes his seat.

`[if: !(flag.debt_creditor || flag.fund_privatisation || flag.debt_bonds || flag.debt_repudiated || flag.debt_default)]` `→ kept`

> **Alexander Fontes:** "I've put the correspondence about last year's debt decision with the schedule. We can deal with it before we decide what to leave in the Treasury."

→ creditor

## creditor | The Creditor's Visit

⚙️ One branch per path, in this order: payments suspended or a share repudiated; Zharan; the Federation; the Fund's sale list; the savers. Exactly one plays. Each ends in `creditor_answer` (settled / held / granted / refused / sold / auction). No compass marks except where a state company is sold (the same mark as every other sale) and where Lara holds the line against the Fund's lawyers.

`[if: flag.debt_default || flag.debt_repudiated]` `→ lawyers`

`[if: flag.debt_creditor == 'zharan']` `→ zharan`

`[if: flag.debt_creditor == 'federation']` `→ federation`

`[if: flag.fund_privatisation]` `→ fund`

→ savers

## lawyers

⚙️ After a repudiation or a suspension: the Fund's lawyers have filed abroad and an Arennian bank has frozen a Kunasaian account. Celeste Aroun reads the neighbours' reaction; she has spent a year explaining the decision in other capitals and is tired of it. Settling costs money and restores some standing; holding the line is the nationalist answer and Solano's people will applaud it, which is not the same as agreeing with her.

> **Celeste Aroun:** "The Fund's lawyers filed in Saint Alder on Monday. An Arennian bank has frozen the embassy's account there. Arenza has asked whether we intend to honour our own agreements with them." `[room: aroun]`

> `[if: flag.debt_default]` **Alexander Fontes:** "Payments are suspended. The balance is still in the register, and this filing is a claim on it."

> `[if: !flag.debt_default && flag.debt_repudiated]` **Alexander Fontes:** "We have kept the rest of the sanitation loan on the schedule. Their lawyers want the disputed share as well."

> **Alexander Fontes:** "They'll take 10.0 as a partial settlement. The rest stays in dispute."

1. **"Offer a partial settlement."** `[cost: 10 FC]` `[flag: creditor_answer = settled]` `[federation relation +1]` `→ kept`
   ↳ > **Celeste Aroun:** "I'll send the offer and ask the bank to review the freeze. Arenza can have a copy of what we send." `[room: aroun]`
2. **"We hold the line. The account can stay frozen."** `[flag: creditor_answer = held]` `[nf opinion +1]` `[+1 IDEN]` `→ kept`
   ↳ > **Alexander Fontes:** "I’d better ring the banks before they read about it in the Clarion."

## zharan

⚙️ Zharan holds the debt: the terminal it financed is open and Nima Sadrah asks for a customs fast lane for Zharani cargo. The Katanaí dockworkers want the new berths hired locally first. A grant is one more thing given; a refusal slows the Zharani works. Deferred: the dossier's one degree of submission and the slipped turn are not built (the election's foreign term is not edited here); the relation carries it.

> **Celeste Aroun:** "Sadrah has written about the Katanaí arrangement. He wants a separate customs lane for Zharani cargo. He calls it a courtesy between partners." `[room: aroun]`

> **Alexander Fontes:** "The dockers sent a letter of their own. They want local hiring written into the port terms before anyone promises faster clearance."

1. **"Local hiring first. The lane can wait."** `[flag: creditor_answer = refused]` `[zharan relation -1]` `[unions opinion +1]` `→ kept`
   ↳ > **Celeste Aroun:** "I'll ask the port office for written hiring terms before I answer him about the lane." `[room: aroun]`
2. **"Give him the lane."** `[flag: creditor_answer = granted]` `[zharan relation +1]` `[unions opinion -1]` `→ kept`
   ↳ > **Alexander Fontes:** "I'll tell Customs to put the lane in its instructions. The dockers will see what went through first."

## federation

⚙️ The Federation holds the debt: Lionel Pryce comes for the security clause of the bridge loan, Arennian advisers on the river in Ibira. It is the same question as the security cooperation at 4.2; `security_coop.federation` (full / limited) is written here only if it was never written.

> **Celeste Aroun:** "Pryce is pointing to the cooperation clause on the share the Federation financed. He's asking for Arennian advisers with the river police in Ibira before the election." `[room: aroun]`

1. **"Trainers, in a classroom, under our command."** `[flag: creditor_answer = refused]` `[federation relation -1]` `[if: !flag.security_coop.federation]` `[flag: security_coop.federation = limited]` `→ kept`
   ↳ > **Celeste Aroun:** "I'll send him the offer of classroom instruction under our command. He asked to place the advisers with the units." `[room: aroun]`
2. **"Let them come."** `[flag: creditor_answer = granted]` `[federation relation +1]` `[cartels capacity -2]` `[if: !flag.security_coop.federation]` `[flag: security_coop.federation = full]` `→ kept`
   ↳ > **Celeste Aroun:** "I'll tell Exterior to confirm the posting. Once the advisers arrive, Solano can point to them from the bank." `[room: aroun]`

## fund

⚙️ The Fund's rollover came with a sale list. The mission's new head has come to hear which company goes. The three inherited assets are the ones the engine already sells (content/assets.json; same tokens and the same compass mark as the sales at 4.3 and 5.1). A company sold earlier is off the list. Refusing is possible and is paid for: `fund_surcharge` makes the Fund's money dearer from this turn (src/core/turn.ts `interestRate`, `TUNING.debt.fundSurcharge` a turn on the balance, for as long as the balance is serviced).

> **Alexander Fontes:** "The Fund's head of mission is in the anteroom. He has the sale list we agreed to and wants one name for this year's sale. He's left the choice to us."

> `[if: flag.port_authority_sold && flag.utility_sold && flag.bank_sold]` **Alexander Fontes:** "I’ll have to tell him we’ve sold everything on his list. I imagine he’ll ask what else we own."

⚙️ The hidden door (engineered crisis 1, docs/story/arcs/_ENGINEERED-CRISES.md). One more line and one more answer exist only for a president who did all of this: accepted the Fund's sale list at 5.1 (the only way into this beat), sold the port authority and the development bank, still has suppliers unpaid (`arrears`), signed the Vanguard's sheet in Marco's kitchen or on Keln's call (`cv_price == 'signed'`) and left temporary orders in the constitution (`constitution.emergency`). The line is Fontes stating the failure. The answer does not say what it opens: it refuses the Fund exactly as the first answer does and writes `orders_room = open`, and `term-emergency-orders` then plays in this same sitting (`follows`).

> `[if: flag.control.port_authority == 'private' && flag.control.development_bank == 'private' && flag.arrears > 0]` **Alexander Fontes:** "We sold the port and the bank, and the suppliers are still unpaid. He has read that sheet too. He will ask what the next sale pays for."

1. **"Not this year. Tell him why."** `[flag: creditor_answer = refused]` `[flag: fund_surcharge = true]` `[federation relation -1]` `→ kept`
   ↳ > **Alexander Fontes:** "He will note it. The Fund charges us more on what we owe from this month. I will show you the line when it arrives."
2. **"The Katanaí port authority."** `[show if: !flag.port_authority_sold]` `[gain: 40 FC]` `[flag: control.port_authority = private]` `[flag: port_authority_sold = true]` `[flag: creditor_answer = sold]` `[unions opinion -1]` `[-2 ECON]` `→ kept`
   ↳ > **Alexander Fontes:** "40.0 once. The dockers will hear it from the radio before I am back at my desk."
3. **"The national power utility."** `[show if: !flag.utility_sold]` `[gain: 65 FC]` `[flag: control.power_utility = private]` `[flag: utility_sold = true]` `[flag: creditor_answer = sold]` `[-2 ECON]` `→ kept`
   ↳ > **Alexander Fontes:** "65.0 once. When the new owner sets the tariff, the poorer districts will want to see it before their first bills go out."
4. **"The development bank."** `[show if: !flag.bank_sold]` `[gain: 50 FC]` `[flag: control.development_bank = private]` `[flag: bank_sold = true]` `[flag: creditor_answer = sold]` `[-2 ECON]` `→ kept`
   ↳ > **Alexander Fontes:** "50.0 once. The cooperatives borrow somewhere else from now on."
5. **"Not this year. And ask him to wait. I want the Justice minister here, with the statute book."** `[show if: flag.control.port_authority == 'private' && flag.control.development_bank == 'private' && flag.arrears > 0 && flag.cv_price == 'signed' && flag.constitution.emergency != 'review' && flag.constitution.emergency != 'restricted']` `[flag: creditor_answer = refused]` `[flag: fund_surcharge = true]` `[flag: orders_room = open]` `[federation relation -1]` `→ kept`
   ↳ > **Alexander Fontes:** "I'll send for Justice. The Fund will put the surcharge on our next notice."

## savers

⚙️ The debt went to Kunasaian savers (`debt_bonds`). The second auction is this month and Fontes reports how it went: a government people approve of sells easily, an unpopular one pays more. Information and a signature; nothing to decide. The people who bought are named.

> `[if: approval >= 50]` **Alexander Fontes:** "The second auction closed in an hour. The teachers' pension fund took a quarter of it."

> `[if: approval < 50]` **Alexander Fontes:** "The second auction took two days and a better rate than I wanted to pay. The savings banks bought it, slowly."

1. **Sign the auction notice** `[flag: creditor_answer = auction]` `→ kept`

## kept | What the Treasury Kept

⚙️ The surplus (economy-state `econ-surplus`): only when the Treasury holds 120.0 or more (150.0 before the balance pass). Owin Dara and Tobias Marne each want it; Fontes wants it left alone. "Pay down" pays whoever holds the debt (the line names the holder from `record.debt_holder`), and the engine takes 60.0 off the principal (src/game/record.ts). The winter push is the one late spending decision and carries its compass mark. A reserve is what the next government finds (`legacy.reserve`, read at 7.3 and in the epilogue). Balance pass (2 December, budget review M26): with 250.0 or more on hand a fourth option spends 120.0 on the same push at twice the size, so a government the Senate ceiling kept from spending has one late use for the pile.

`[if: resource.FC < 120]` `→ close`

> **Alexander Fontes:** "Here is the cash still available. We can leave it for the handover or decide what to draw on it this year."

> **Owin Dara:** "Sixty would put a clinic team and a winter roof into every district that asked for one. I have the list by district." `[room: dara]`

> **Tobias Marne:** "Or it stays where the next government can find it, whoever that is." `[room: marne]`

1. **"Leave a reserve for the next government."** `[flag: treasury_kept = reserve]` `[flag: legacy.reserve = true]` `→ close`
   ↳ > **Alexander Fontes:** "I will write the amount on the first page of the handover."
2. **"Pay down what we owe."** `[cost: 60 FC]` `[flag: treasury_kept = paydown]` `[if: flag.record.debt_holder == 'fund']` `[flag: fund_conditions = false]` `→ close`
   ↳ > `[if: flag.record.debt_holder == 'fund']` **Alexander Fontes:** "60.0 against the Fund principal. I'll attach confirmation of any spending terms cleared by the payment."
   ↳ > `[if: flag.record.debt_holder == 'zharan']` **Alexander Fontes:** "60.0 to Zharan's bank."
   ↳ > `[if: flag.record.debt_holder == 'federation']` **Alexander Fontes:** "60.0 to the Federation's Treasury."
   ↳ > `[if: flag.record.debt_holder == 'savers']` **Alexander Fontes:** "60.0 toward the debt held by our savers. I'll enter the lower balance beside their coupon dates."
   ↳ > `[if: flag.record.debt_holder == 'repudiated' || flag.record.debt_holder == 'default']` **Alexander Fontes:** "60.0 against the balance still on our books. I'll make sure the handover schedule shows the payment separately from the dispute."
3. **"A housing and clinics push before winter."** `[cost: 60 FC]` `[flag: treasury_kept = push]` `[health +4 @ ibicui, mognagna, ibira]` `[household +4 @ ibicui, mognagna, ibira]` `[+1 WELF]` `→ close`
   ↳ > **Owin Dara:** "The teams can be on the road in three weeks. I will send you the first district's name when they arrive."
4. **"The whole list, every district that asked."** `[show if: resource.FC >= 250]` `[cost: 120 FC]` `[flag: treasury_kept = push]` `[health +8 @ ibicui, mognagna, ibira]` `[household +8 @ ibicui, mognagna, ibira]` `[+1 WELF]` `→ close`
   ↳ > **Owin Dara:** "All of them? That’s 120.0 billion. I’ll ring the district offices tonight so they can start taking on staff."

## close

⚙️ Fontes leaves. No decision.

Fontes closes the register and slips the Treasury statement into his case.

1. **Thank him**

→ END
