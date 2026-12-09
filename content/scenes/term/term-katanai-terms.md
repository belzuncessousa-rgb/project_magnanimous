---
id: term-katanai-terms
title: "Held to Its Terms"
kind: briefing
location: katanai
token: strike
required: false
scheduled: true
when: "flag.labor_compact || flag.port_settlement == 'compact' || flag.tax_reformed == 2 || flag.export_agreement || flag.private_coinvestment || flag.port_concession_extension || flag.control.port_authority == 'private' || flag.control.project1 == 'private' || flag.control.project2 == 'private' || flag.emergency_orders == 'signed'"
background: port-office
portraits: [brandt, salgado, sena]
openingCast: [brandt]
chapter: 7
turn: 2
---

⚙️ The late Katanaí meeting, with a face by economic line (labour dossier `term-compact-breach`; economy-market S6 `term-market-record`; draft 2 D "7.2–7.3": the market face's gate is widened beyond the port). Lucia Brandt, president of the Katanaí Industrial Federation, is the one business face of the term and is in both faces: she wants rules that stay the same for a year at a time and says so. Compact face (`labor_compact`, or the port settled by compact): the agreement Lara registered is held to its terms, because both sides have broken it once. Market face (the lower tax, a concession, a private operator, an offtake): the terms the government signed are asked for in public before the election. A government that did both hears both, one after the other, in the same office. Tone: an inspection, not a negotiation. The chapter's question: what can you stand on, when the people you made the deal with test it.
⚙️ Earlier decisions answered for: the port table of 4.2 and the registration (`labor_compact`, `port_settlement`), the tax law (`tax_reformed == 2`), who runs the works and the inherited companies (`control.*`), the ore offtake (`export_agreement`), co-investment with Brandt at 5.3 (`private_coinvestment`), and the national wage decided the turn before (`minimum_wage`, 7.1). Later: `compact_enforced` = both / employers_first / waived is read at the Ibicuí stop (8.2), by the Vanguard at the nomination and in the epilogue; `concession_terms_public` is one entry of the coalition count (already built) and is read by the last address and the epilogue. Skipped: the inspectorate keeps the file and the contracts office publishes on its ordinary schedule, after the count.

## opening

From the inspectorate's window you can see a column of trucks waiting to enter the container yard. Lucia Brandt is standing beside the window with her coat on.

> **Lucia Brandt:** "Madam President. I was told this would take half an hour."

⚙️ Engineered crisis 1 (docs/story/arcs/_ENGINEERED-CRISES.md): the business answer to the orders of 7.1 (`emergency_orders`, `orders.port`; the scene's gate admits them). Brandt's members bought neither company, but they sign contracts with the state. One line, two when the port itself was taken, three when the port order set aside the concession extension her members were given for the wage floor (`port_concession_extension`, 3.1; market specialist, 3 December).

> `[if: flag.emergency_orders == 'signed']` **Lucia Brandt:** "Before we start, my members want to know what their signatures on a sale contract are worth these days. I didn't know what to tell them."

> `[if: flag.emergency_orders == 'signed' && flag.orders.port]` **Lucia Brandt:** "There are men at the port gate this morning who are neither police nor the authority's staff. The ships are loading. My members would still like to know who they are."

> `[if: flag.emergency_orders == 'signed' && flag.orders.port && flag.port_concession_extension]` **Lucia Brandt:** "My members agreed to pay your wage floor in exchange for five more years on their concession. Your order cost them those five years. We're still paying the new rate."

> `[if: flag.minimum_wage == 'raised']` **Lucia Brandt:** "The wage decree went straight into my members' pay calculations. A few of them learned what rate to budget from a newspaper at breakfast."

> `[if: flag.minimum_wage == 'indexed']` **Lucia Brandt:** "My members can work with a floor tied to output. They want the date the new rate goes into the payroll."

⚙️ Katanaí is the port that pays Mondrath's fees, and Brandt's members are the ones who pay them (foreign-regional dossier, review round 2). One line by what was done about the Strait: the first reply (`mondrath_reply`), the review date (`strait_port_terms == 'hold_charge_agreed'`), Vassel's calls (`vassel_port_instruction`) and how the announcement was answered (`strait_outcome`).

> `[if: flag.strait_outcome == 'conceded']` **Lucia Brandt:** "The extra day at the narrows is costing us on every sailing. We've had to put it in our prices."

> `[if: flag.strait_outcome == 'standoff']` **Lucia Brandt:** "My members can see warships from the end of the quay. We've already heard from the insurers. I expect the customers will be next."

> `[if: flag.strait_outcome == 'mediated']` **Lucia Brandt:** "And thank you for settling the register in the Strait. Once both navies have signed it, our clerks can actually give a customer a date."

> `[if: flag.strait_outcome == 'rerouted']` **Lucia Brandt:** "Going the long way round the Strait costs us more per tonne. My members would still rather pay it than let a foreign officer into the hold."

> `[if: !flag.strait_outcome && flag.strait_port_terms == 'hold_charge_agreed']` **Lucia Brandt:** "One thing I did not expect to say. The pilotage charge has not moved since the review date was agreed. My members can quote a year ahead."

> `[if: !flag.strait_outcome && flag.vassel_port_instruction && flag.strait_port_terms != 'hold_charge_agreed']` **Lucia Brandt:** "The evening calls at Vassel have helped. Mondrath knows now we can take our business elsewhere."

> `[if: !flag.strait_outcome && !flag.vassel_port_instruction && flag.strait_port_terms != 'hold_charge_agreed' && (flag.mondrath_reply == 0 || flag.mondrath_reply == 1)]` **Lucia Brandt:** "We've been paying fifteen per cent more for pilotage since your first year. I've yet to hear anyone in the capital mention it."

`[if: flag.labor_compact || flag.port_settlement == 'compact']` `→ compact`

→ market

## compact | The Compact, Held

⚙️ Both sides broke the text once: a contractor kept two payrolls, and a section walked out over it without the notice the compact requires. The inspector holds both files. Renata Salgado's ministry enforces the compact (the acting minister if she has resigned). Dorival Sena speaks for the confederation and wants the contractor named. The middle answer is the default and moves nothing.

> `[if: flag.port_settlement == 'compact' && flag.labor_compact]` **Inspector:** "The port is in the compact. On the north quay a contractor kept one payroll for this office and another for his crew. They stopped work that afternoon, before the seven days' notice the port agreed to give."

> `[if: flag.port_settlement == 'compact' && !flag.labor_compact]` **Inspector:** "The port is still on the interim terms from the table. A contractor on the north quay sent us a different payroll from the one he paid his crew on. They found out and stopped work that afternoon. Both complaints are here."

> `[if: flag.port_settlement != 'compact' && flag.labor_compact]` **Inspector:** "This firm is on the Ibicuí public contractors' list. It sent us a pay register with hours missing from the slips it gave the crew. They brought us both copies after stopping work. There's a separate complaint about the notice they gave."

`[if: flag.compact_exemption]` The inspector has clipped an old exemption to the complaint. The contractor's first year on the smaller firms' register is underlined twice.

> `[if: flag.compact_exemption]` **Inspector:** "His solicitor sent me that. The year you gave the small firms ran out in March. I've left the earlier slips out of the count. These are all from April."

> **Dorival Sena:** "Read the hours on both copies. The crew asked him for an answer before they stopped. I want his name on the notice when it goes out." `[room: sena]`

> **Lucia Brandt:** "He's a member of my federation. The pay records speak for themselves. I also want an answer on the stoppage. Other employers are reading the same notice rules."

> `[if: !flag.salgado_resigned]` **Renata Salgado:** "We can issue both notices or fine the employer and put the stoppage through as a dispute. Give the inspector an instruction she can sign." `[room: salgado]`

> `[if: flag.salgado_resigned]` **Acting Justice Minister:** "The inspector can put a penalty on the employer's notice and enter the stoppage as a dispute. If you want a penalty for the crew as well, it needs its own notice."

1. **"Fine the contractor. Discipline the section under the text."** `[flag: compact_enforced = employers_first]` `→ after-compact`
   ↳ > **Inspector:** "Both notices go out today, his first."
2. **"Fine the contractor. Register the stoppage as a dispute, with no penalty."** `[flag: compact_enforced = both]` `[unions opinion +1]` `[cv opinion +1]` `[business opinion -1]` `→ after-compact`
   ↳ > **Dorival Sena:** "Give the crew a copy of the dispute entry. They'll want to take it back to the shift."
3. **"Settle it with the contractor quietly. No notices."** `[flag: compact_enforced = waived]` `[business opinion +1]` `[unions opinion -2]` `[flag: path_corrupt += 1]` `→ after-compact`
   ↳ > **Dorival Sena:** "The Voice will have it by Friday."

## after-compact

⚙️ A government that took both lines goes on to the market face in the same office.

`[if: flag.tax_reformed == 2 || flag.export_agreement || flag.private_coinvestment || flag.port_concession_extension || flag.control.port_authority == 'private' || flag.control.project1 == 'private' || flag.control.project2 == 'private']` `→ market`

→ close

## market | The Terms, Published

⚙️ The market line's late account. The Chamber's members did well by the lower rates and the concessions and Brandt says so plainly; the question is whether the terms the government signed are published before the election or after it. The ordinary schedule (after the count) is the default and moves nothing. Publishing now is a small act of confidence and counts with the other parties. Sealing them is possible and is the kind of thing a later inquiry finds, more so where the port's concession was simply extended (`port_settlement == 'plain'`).

> `[if: flag.tax_reformed == 2]` **Lucia Brandt:** "The lower rates did what we said they would. My members hired."

> `[if: flag.control.port_authority == 'private' || flag.port_concession_extension]` **Lucia Brandt:** "The port runs to a timetable now. The men who load it will tell you what the timetable costs them."

> `[if: flag.export_agreement]` **Lucia Brandt:** "The ore agreement is on the contracts list. The carriers would like to see which shipments and companies it covers."

> `[if: flag.private_coinvestment && flag.project2_advance_returned]` **Lucia Brandt:** "Treasury returned our advance when the order went unsigned. We'd booked six months of a surveyor's time. I had to find her another job."

> `[if: flag.private_coinvestment && flag.project2_awarded]` **Lucia Brandt:** "I still have the letter for our advance. The signed order names the operator on a separate page. Three of my members asked for a copy the day that order went through."

> **Lucia Brandt:** "The contracts office publishes concession terms a year after signature. That falls after the election. The Ledger has asked for them now. So, I am told, has Lucas Belzens."

1. **"Leave it to the ordinary schedule."** `[flag: concession_terms = scheduled]` `→ close`
   ↳ > **Lucia Brandt:** "Then nothing changes."
2. **"Publish them now. All of them."** `[flag: concession_terms = public]` `[flag: concession_terms_public = true]` `[media opinion +1]` `[ca opinion_rv +1]` `[flag: path_hold += 1]` `→ close`
   ↳ > **Lucia Brandt:** "I can think of two members who'll ring me tonight. I'll have to remind them they agreed to the terms in the first place."
3. **"Seal them for five years. Commercial confidence."** `[flag: concession_terms = sealed]` `[media opinion_rv -1]` `[if: flag.port_settlement == 'plain']` `[flag: corruption += 0.5]` `→ close`
   ↳ > **Lucia Brandt:** "I did not ask for that, Madam President. I would like that to be remembered if someone asks later."

## close

⚙️ Brandt leaves. No decision.

Brandt buttons her coat. At the door she steps aside to let the inspector through with the files.

1. **Go back to the car**

→ END
