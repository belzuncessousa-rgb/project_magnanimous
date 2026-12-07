---
id: term-emergency-orders
title: "The List Has Changed"
kind: briefing
location: capital
token: palace
required: true
follows: term-treasury-late   # the same sitting: Fontes is still in the room and the Fund's man is still in the anteroom
when: "flag.orders_room == 'open' && !flag.emergency_orders"
background: president-office
portraits: [fontes, salgado, keln, voss, amanda]
chapter: 7
---

⚙️ ENGINEERED CRISIS 1, the turn (docs/story/arcs/_ENGINEERED-CRISES.md; author, 2 December 2026: "if she makes market go into economy and somehow she also makes sure that it will fail ... then maybe she can implement some hardline communist policies"). FUNCTIONAL SKELETON: the lines are placeholders for the author and ChatGPT. This scene exists only behind the hidden answer in the creditor's visit (`term-treasury-late`, beat `fund`, which writes `orders_room = open`). Nobody reaches it by governing well in any direction: she sold the port and the bank, accepted the Fund's sale list, cannot pay her suppliers, and has the Vanguard's sheet with her signature on it. What it must convey: the market line has failed on her own desk, the Fund's man is waiting for the name of the next company, and the statute on temporary orders (the one behind a strike decree, where she signed one) lets her do something no Senate would pass. Nobody in the room planned this. Tone: late, quiet, procedural; nobody raises a voice; the size of the thing is in how carefully each person chooses words.
⚙️ Who is in the room and what each wants. Renata Salgado (Justice, Interior and Labour) reads the statute and wants every step lawful and on paper; where the port strike was ended by decree (`strike_outcome == 2`, `p3-crisis-strikes`) she is the one who said "ninety days, then the Senate" then, and says so; on every other route no order of this president has rested on the statute and she reads it without that reference (labour and market specialists, 3 December). Alexander Fontes guards the Treasury, negotiated both sales and will be asked to receive the companies' accounts. Ziara Keln leads the Communist Vanguard; she was telephoned an hour ago by a president who sold the port, and her people are the only ones who will stand at the gates and the counters in the morning. Aldric Voss (Defense) answers for how the barracks read it. Amanda Troes writes it down, when she is still here.
⚙️ Earlier decisions answered for: the sales (`control.port_authority`, `control.development_bank`, `control.power_utility` = private), the Fund's list (`fund_privatisation`), the unpaid suppliers (`arrears`), the Vanguard's clauses signed in Marco's kitchen at 6.3 or on Keln's call earlier the same evening (`cv_price = signed`; the record review is always held before this sitting), the decrees clause left as it was at 4.1 (`constitution.emergency`).
⚙️ Decisions: one order per company sold (`orders.port`, `orders.bank`, `orders.utility`; `orders_count`), each a compass mark (+2 ECON: the reverse of the sale's mark) and each bringing the company's operating account into the Treasury. Then the signature: `emergency_orders = signed`. She may also hear it said aloud and send everyone home (`emergency_orders = withdrawn`), which costs her only Keln's patience. What the order does through levers that already exist (src/core/control.ts): the company is `state` again, so its income returns every turn, the private share of the economy falls (less growth, more revenue), and `vanguardRecord` (src/game/record.ts) counts it as the Vanguard's economy. `port_authority_sold` / `bank_sold` / `utility_sold` stay true: a company taken back cannot be sold a second time. Each company's operating account is paid in once: the order is hidden once drafted (`orders.<company>`), this scene plays once (`emergency_orders` closes its gate) and neither the renewal nor the vote at the ninetieth day pays or returns anything (tests/routes/engineered-crisis.test.ts). A company taken back also counts in how much the state provides (`state_provision`, src/core/control.ts: `TUNING.control.provision.retaken` each, only for a company under an order), so the strike and the vigil meters and the housekeeper notice it. The port order sets aside the five-year extension of the operators' concession where it was given for the wage floor at 3.1 (`port_concession_extension`): Salgado names it here and Brandt at Katanaí. The suppliers are paid from the companies' accounts (`arrears_settlement = pay`, src/core/arrears.ts).
⚙️ Who answers later: Lucia Brandt at Katanaí (7.2, `term-katanai-terms`); Ziara Keln at the selection (8.1, `term-nomination`: `record.vanguard`, and one line by what became of the orders, also when they were only heard aloud); the barracks' meter and the Senate's (content/crises.json, `civilian_authority` and `legitimacy` read `emergency_orders`); the Capital Party at the ballot (`popularity.cp`); the ninetieth day (7.3, `term-orders-ninety`, required once the orders are signed); the housekeeper's brother (7.2, 8.2) and the port at the Ibicuí stop (8.2), when the port was taken; the epilogue.

## opening

Fontes has not left. The Fund's head of mission is still in the anteroom with his list. The Justice minister brings in the statute book and opens it where a clerk has left a strip of paper.

> `[if: flag.strike_outcome == 2]` **Renata Salgado:** "You asked for the statute on temporary orders. It is the one we used at the port. An order of the President can place an undertaking under public administration when a public service is at risk. It holds for ninety days. After that the Senate has to take it up."

> `[if: flag.strike_outcome != 2]` **Renata Salgado:** "You asked for the statute on temporary orders. No order of yours has rested on it until now. An order of the President can place an undertaking under public administration when a public service is at risk. It holds for ninety days. After that the Senate has to take it up."

> **Alexander Fontes:** "We sold the port authority and the development bank, and we still have unpaid suppliers. If you put a company under public administration, I need to know which balance we're taking onto our books."

Ziara Keln is shown in a few minutes later. She has kept her coat on. She looks at Fontes, then at the volume on the desk, and sits where she can see the door.

> **Ziara Keln:** "Madam President. I was told the president who sold the port wished to see me tonight. I came to hear the reason from you."

> **Ziara Keln:** "If you put an undertaking under public administration, the people who work there will want to know who to report to in the morning. I can tell them as soon as I see which orders you've signed."

> **Aldric Voss:** "The General Staff will ask what you've signed and how long it runs. I'll take them the order and the statute together."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda Troes has opened the notebook and has not written anything yet.

→ orders

## orders | The Orders

⚙️ Hub. One order per company that was sold; each is taken once and returns here. The last two answers close it: the signature, shown once at least one order is drafted, or sending everyone home, shown only while nothing is drafted. Figures may be said aloud: they are the companies' operating accounts, which come to the Treasury with the companies (12.0, 20.0, 18.0).

> `[if: !flag.orders_count]` **Renata Salgado:** "Each undertaking needs its own order. It gives us authority to run the service for ninety days. The buyer's sale contract stays in the file."

1. **"The Katanaí port authority. Public administration, from tonight."** `[show if: flag.control.port_authority == 'private' && !flag.orders.port]` `[flag: control.port_authority = state]` `[flag: orders.port = true]` `[flag: orders_count += 1]` `[gain: 12 FC]` `[+2 ECON]` `[unions opinion +2]` `[business opinion -2]` `[approval +3 @ ibicui]` `[marco loyalty +1]` `→ orders`
   ↳ > **Renata Salgado:** "The berth operators keep their working contracts. The public authority takes back the rota, the charges and the gate."
   ↳ > `[if: flag.port_concession_extension]` **Renata Salgado:** "The operators hold five more years of their concession. You gave it to them for the wage floor. The order sets that paper aside. They will say the government broke its own bargain, and on the paper they will be right."
   ↳ > **Alexander Fontes:** "The port's operating account holds 12.0. I'll enter it separately from the 40.0 we received on the original sale."
2. **"The development bank. The same order."** `[show if: flag.control.development_bank == 'private' && !flag.orders.bank]` `[flag: control.development_bank = state]` `[flag: orders.bank = true]` `[flag: orders_count += 1]` `[gain: 20 FC]` `[+2 ECON]` `[business opinion -2]` `[approval +2 @ mognagna, ibira]` `→ orders`
   ↳ > **Alexander Fontes:** "The bank's operating account is 20.0. The public administrator takes over the loan book. Its borrowers can keep paying at the same counters."
   ↳ > **Ziara Keln:** "Can we put the administrator's name on the counter notice? The cooperatives should know where to take the applications still waiting for an answer."
3. **"The power utility as well."** `[show if: flag.control.power_utility == 'private' && !flag.orders.utility]` `[flag: control.power_utility = state]` `[flag: orders.utility = true]` `[flag: orders_count += 1]` `[gain: 18 FC]` `[+2 ECON]` `[business opinion -2]` `[household +4 @ mognagna, ibira]` `→ orders`
   ↳ > **Renata Salgado:** "I'll attach the tariff notice and mark its suspension. The company needs the same instruction at every billing office."
   ↳ > **Alexander Fontes:** "18.0 from the utility's operating account. I'll keep it on its own line."
4. **"That is the order. Have it printed tonight."** `[show if: flag.orders_count >= 1]` `[flag: emergency_orders = signed]` `[flag: arrears_settlement = pay]` `[+1 STRUCT]` `[cv opinion +3]` `[cp opinion -3]` `[opp opinion -1]` `[business opinion -2]` `[armed_forces opinion -2]` `[federation relation -2]` `[fontes loyalty -2]` `[cp capacity_rv +4]` `[flag: path_harden += 2]` `→ signed`
5. **"No. I wanted to hear it said aloud. Thank you all for coming."** `[show if: !flag.orders_count]` `[flag: emergency_orders = withdrawn]` `[cv opinion -1]` `→ withdrawn`

## signed | Printed Tonight

⚙️ The reactions, one line each from the person who will live with it. Fontes will pay the suppliers from the companies' accounts and says what he thinks once. Voss reports, he does not threaten. Keln says the thing the author asked for: her party did not expect this road. Marco telephones only if the port was taken. No decision.

> **Alexander Fontes:** "I'll put the operating money toward the overdue supplier bills. The Treasury receipt will show which accounts it came from. Put my name on the minute. I negotiated the sales."

> **Aldric Voss:** "I'll take the signed papers to the General Staff before the morning edition. They can read exactly what is under public administration."

> **Ziara Keln:** "When you sold the port, my conference asked when we would stop taking your calls. I said I'd bring back an answer when there was one. I'll take them the orders in the morning."

> **Renata Salgado:** "Ninety days from tonight. On the ninetieth it goes to the chamber or it comes back to this desk. I will remind you in good time."

`[if: flag.orders.port]` The private line rings before the clerk has taken the drafts away. It is a public telephone, and there are voices behind the caller.

> `[if: flag.orders.port]` **Marco Prestes:** "The men at gate four have taken the operator's sign down. Nobody told them to. I am telling you so you hear it from me and not from the radio."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda writes the hour at the top of the page, and then the names of the people in the room.

1. **Send the Fund's head of mission home**

→ END

## withdrawn

⚙️ She heard it and did not do it. Nothing changed except that Keln was called to the palace for nothing. Read by Keln's line at the selection (8.1, `term-nomination`).

> **Renata Salgado:** "Then I will take the volume back to the library. Nothing was drafted."

> **Ziara Keln:** "I crossed the city to watch a president close a book. I will remember the evening. Good night, Madam President."

1. **Send the Fund's head of mission home**

→ END
