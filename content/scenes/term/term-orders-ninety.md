---
id: term-orders-ninety
title: "The Ninetieth Day"
kind: briefing
location: capital
token: congress
required: true
chief_of_staff: true
when: "flag.emergency_orders == 'signed' && !flag.orders_status"
background: president-office
portraits: [mertens, salgado, belzens, keln, livia]
chapter: 7
turn: 3
---

⚙️ ENGINEERED CRISIS 1, the bill (docs/story/arcs/_ENGINEERED-CRISES.md). FUNCTIONAL SKELETON: placeholder lines for the author and ChatGPT. Two turns after the orders of 7.1 (`term-emergency-orders`) the ninety days end, as Salgado said they would (the same rule as the strike decree of `p3-crisis-strikes`). The orders can only be signed at 7.1: the Treasury sitting that hides their door is on the calendar of that turn alone, so this scene always comes due two turns after the signature and one turn before the nomination reads `orders_status` (state-economy specialist, 3 December; tests/routes/engineered-crisis.test.ts holds it). Nothing is paid or returned here: the companies' operating accounts were collected once, on the night of the orders, and spent on the suppliers; the money of the original sales stays with the Treasury whichever answer is given. Required once the orders are signed, so the question is always answered. What it must convey: the thing done in one night now has to be either defended in front of the Senate, where it falls, or done a second time by her hand alone, which nobody has done before. This is where the advantage is kept or given back.
⚙️ Who is in the room and what each wants. Caio Mertens, Vice President, has counted the chamber and reports that the orders do not pass. Renata Salgado says what the statute allows and what no president has done. Lucas Belzens has asked for ten minutes on behalf of the Capital Party's bench: he does politics only here (nothing about his private life is invented; personal detail: author and ChatGPT); his party's request is that she send the orders to the chamber and lose them there. Ziara Keln wants them kept and says what her people at the gates will do. Livia Harvan counts states.
⚙️ Decision: `orders_status` = renewed / struck.
⚙️ Renewed: she signs the same orders again and they run past the count. The companies stay public. It is a rule bent in the open (+2 STRUCT, two outcomes forced on Amanda's page) and the Capital Party, the OPP and her own bench answer for it in their opinion of her, which the ballot's coalition count, the hearing's blocking minority and the supports in a coup already read. The Capital Party's popularity rises again (`popularity.cp`).
⚙️ Struck: she sends them to the chamber and they fall. Each company taken goes back to its buyers (`control.<asset> = private` again, the sale's compass mark again), so the income and the Vanguard's economy count are lost; she keeps what the companies' accounts paid for. Keln's conference then votes on a president who gave the port back (`record.vanguard` is recomputed by the engine and may no longer hold).
⚙️ Later: the selection (8.1), the forum, the count, the epilogue's line by `orders_status`.

## opening

Livia has cleared an hour. Caio Mertens is already seated, with the chamber's order paper folded in his hand.

> **Livia Harvan:** "The ninety days end on Friday. The orders go to the chamber, or they come back to this desk. Caio has the count. Lucas Belzens asked for ten minutes and I gave them to him. Ziara Keln is in the next room."

> **Caio Mertens:** "I have been round the benches twice. The orders do not pass. The Vanguard votes for them and so does a part of our own bench. Nobody else does. I can tell you the number, and it would not comfort you."

> **Renata Salgado:** "The statute does not forbid a second order on the same matter. It does not provide for one either. No president has signed one. If you do, it will be argued in a court for years, and it will stand while it is argued."

Lucas Belzens has remained standing. He waits for Salgado to finish.

> **Lucas Belzens:** "Madam President. My bench did not buy the port and did not sell it. It asks one thing. What was sold under your signature should not be taken under your signature. Send the orders to the chamber. If they fall there, they fall by a vote."

> `[if: flag.bond.lucas >= 2]` **Lucas Belzens:** "I have sat across a table from you often enough to say this plainly. I think you will sign them again. I came so that you would have heard the other answer in this room first."

Livia opens the door to the next room, and Ziara Keln comes in without sitting down.

> **Ziara Keln:** "My people are still at the gates. The ships are loading and the counters are open. They will stay as long as the order does, and they will go home the day it falls. I have nothing to ask you today. I would like to hear which it is."

> **Livia Harvan:** "Ibicuí will be for you either way now. The farm states will not. I can count the rest only after you answer."

→ answer

## answer

1. **"Sign them again. They run until the country has voted."** `[flag: orders_status = renewed]` `[+2 STRUCT]` `[flag: path_harden += 2]` `[cv opinion_rv +2]` `[cp opinion_rv -2]` `[opp opinion_rv -2]` `[pm opinion_rv -1]` `[armed_forces opinion_rv -1]` `[media opinion_rv -1]` `[salgado loyalty -1]` `[flag: popularity.cp += 1]` `→ renewed`
2. **"Send them to the chamber. If they fall there, they fall by a vote."** `[flag: orders_status = struck]` `[flag: path_hold += 1]` `[cv opinion -3]` `[cp opinion +1]` `[opp opinion +1]` `[marco loyalty -1]` `[unions opinion -2]` `[if: flag.orders.port]` `[flag: control.port_authority = private]` `[-2 ECON]` `[approval -3 @ ibicui]` `[if: flag.orders.bank]` `[flag: control.development_bank = private]` `[-2 ECON]` `[if: flag.orders.utility]` `[flag: control.power_utility = private]` `[-2 ECON]` `[if: true]` `→ struck`

## renewed | Under Her Hand

⚙️ Reactions, one line each. Salgado drafts it and says once that she would not have. Lucas leaves with the sentence his campaign will use. Keln has nothing to bargain for. Mertens will carry it to a chamber that was not asked. No decision.

> **Renata Salgado:** "I will draft the second order tonight. I will draft it properly. I would not have signed it."

> **Lucas Belzens:** "Then the Senate was not asked, and I will say so in every state until the count. Good afternoon, Madam President."

> **Ziara Keln:** "My conference meets before yours. It has read four years of your decrees. It will read these with some attention."

> **Caio Mertens:** "I will tell the chamber it has been spared a vote. It will not thank either of us."

1. **Close the file**

→ END

## struck | In the Chamber

⚙️ Reactions, one line each. The orders fall by a vote; the buyers return; the companies' accounts were already spent on the suppliers. Keln leaves first. No decision.

> **Caio Mertens:** "They fall on Friday, then. The buyers will have their boards back within the month. What the accounts paid to the suppliers stays paid."

> **Ziara Keln:** "My people will be off the gates by the evening shift. My conference has read your decrees. It will now read how they ended."

> **Lucas Belzens:** "Thank you. I will say in the chamber that you sent them, and I will not say more than that."

> **Livia Harvan:** "Ibicuí will hear it from the radio. I would be in Katanaí before the weekend if I were you."

1. **Close the file**

→ END
