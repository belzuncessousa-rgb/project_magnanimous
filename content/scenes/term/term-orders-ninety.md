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
openingCast: [mertens, livia, salgado, belzens]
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

The chief of staff has cleared an hour. Caio Mertens is already seated, with the chamber's order paper folded in his hand.

> **Livia Harvan:** "The ninety days end on Friday. Caio has counted the votes for the orders that are in force. Lucas asked for ten minutes and I gave them to him. Ziara Keln is waiting outside."

> **Caio Mertens:** "The Vanguard’s with us, and so are some of our own people. Even if I count everybody who hasn’t given me a straight answer yet, we’re short."

> **Renata Salgado:** "The statute gives an order ninety days and leaves renewal to the Senate. A second presidential order on the same undertaking has never been tried. It could remain in force while a court decides whether you had the authority."

Lucas Belzens has remained standing. He waits for the Justice minister to finish.

> **Lucas Belzens:** "Madam President. The buyers signed sale contracts with the Republic. You put their undertakings under public administration for ninety days. My bench asks you to send the orders to the chamber. If they fall there, they fall by a vote."

> `[if: flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Lara, I’ve known you long enough to guess you’ve got another set of orders ready to sign. I wanted a chance to talk you out of it."

The chief of staff opens the door to the next room. Ziara Keln comes in without sitting down. `[room: keln]`

> `[if: flag.orders.port && flag.quay_voice == 'commission' && !flag.service_closed]` **Ziara Keln:** "The appointed committee has put your public rota up at all three gates. The elected delegates are asking whether they'll get a vote if the buyers come back."

> `[if: flag.orders.port && flag.quay_voice == 'ballot' && flag.quay_ratified]` **Ziara Keln:** "The crews have kept their half of the Saturday agreement. Who signs the renewal on Friday if the Senate votes you down?"

> `[if: flag.orders.port && !(flag.quay_voice == 'commission' && !flag.service_closed) && !flag.quay_ratified]` **Ziara Keln:** "The ships are loading under a public rota. The dock delegates asked me whose rota they'll work on Saturday."

> `[if: flag.orders.bank]` **Ziara Keln:** "The cooperatives are filing with the public administrator. If the board takes over on Friday, tell them who gets the applications already on the counter."

> `[if: flag.orders.utility]` **Ziara Keln:** "The households that had the higher tariff suspended want to know which rate will be on their next bill."

> **Livia Harvan:** "Whatever you decide about the Senate, I’ll need to tell the districts who’s in charge on Monday."

→ answer

## answer

1. **"Sign them again. They run until the country has voted."** `[flag: orders_status = renewed]` `[+2 STRUCT]` `[flag: path_harden += 2]` `[cv opinion_rv +2]` `[cp opinion_rv -2]` `[opp opinion_rv -2]` `[pm opinion_rv -1]` `[armed_forces opinion_rv -1]` `[media opinion_rv -1]` `[salgado loyalty -1]` `[cp capacity_rv +4]` `→ renewed`
2. **"Send them to the chamber. If they fall there, they fall by a vote."** `[flag: orders_status = struck]` `[flag: path_hold += 1]` `[cv opinion -3]` `[cp opinion +1]` `[opp opinion +1]` `[marco loyalty -1]` `[unions opinion -2]` `[if: flag.orders.port]` `[flag: control.port_authority = private]` `[-2 ECON]` `[approval -3 @ ibicui]` `[if: flag.orders.bank]` `[flag: control.development_bank = private]` `[-2 ECON]` `[if: flag.orders.utility]` `[flag: control.power_utility = private]` `[-2 ECON]` `[if: true]` `→ struck`

## renewed | Under Her Hand

⚙️ Reactions, one line each. Salgado drafts it and says once that she would not have. Lucas leaves with the sentence his campaign will use. Keln has nothing to bargain for. Mertens will carry it to a chamber that was not asked. No decision.

> **Renata Salgado:** "I'll draft the renewals for the undertakings already under order. I want my advice about the Senate entered in the file beside them."

> **Lucas Belzens:** "Then the Senate was not asked, and I will say so in every state until the count. Good afternoon, Madam President."

> **Ziara Keln:** "My conference meets before yours. It has read four years of your decrees. It will read these with some attention."

> **Caio Mertens:** "I'll take the signed copies to the chamber. The benches will see whose authority the renewals rest on."

1. **Close the file**

→ END

## struck | In the Chamber

⚙️ Reactions, one line each. The orders fall by a vote; the buyers return; the companies' accounts were already spent on the suppliers. Keln leaves first. No decision.

On Friday the clerk reads out the Senate's tally. The orders have fallen.

> **Caio Mertens:** "The buyers get their boards back. Treasury will carry forward the payments already made to suppliers from those accounts."

> **Ziara Keln:** "I'll tell my conference how the vote went. The people who work there will want the handover notices before the evening shift."

> **Lucas Belzens:** "Thank you. I will say in the chamber that you sent them, and I will not say more than that."

> **Livia Harvan:** "Send the notices to every office named in the orders before the radio reads out the tally."

1. **Close the file**

→ END
