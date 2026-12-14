---
id: term-pec-draft
title: "What Goes in the Package"
kind: briefing
location: capital
required: true
scheduled: true
order: 12
background: president-office
portraits: [lessa, mertens, livia, salgado, fontes]
chapter: 4
turn: 1
---

⚙️ The drafting table. One hub per clause area, and every hub offers "keep the current rule", so a clause can be taken out again. Draft flags and the clause table (content/bills.json `term_pec`, `clauses`): each area writes one draft flag; older flag names are kept. seats → `pec_representation` (equal / output / population; `independent` = no government text); count → `pec_electoral_proposed` (true; offered only at the second reading, `term-lessa-return`, after the impasse); authority → `pec_authority` (federal / shared / state); finance → `pec_finance` (current / retention / equalization); veto → `pec_veto` (current / line_item / restricted); decrees → `pec_emergency` (current / review / restricted); immunity → `pec_immunity` (current / senate / president / both); religion → `pec_religion` (current / communion / tabernacle / secular); service → `pec_service` (current / merit). At commencement each filed clause is copied to `constitution.<name>` (src/game/term.ts). This scene plays a second time in the same turn after "Back to the draft" on the vote screen, so no option here is `[once]`.
⚙️ Chapter question: which rules will you change, and for whom? Every clause here is a political choice and carries a compass mark; "keep the current rule" and the cautious middles move nothing. Because a clause can be refiled, each area marks Lara once, on the first alternative she files in it (`pec_marked.<area>`): direction is what she tried to do. Marks: seats by output -1 WELF (rich against poor); state authority -1 STRUCT; retention -1 STRUCT, equalization +1 WELF; veto on separable lines +1 STRUCT, Senate override -1 STRUCT; review of temporary orders -1 STRUCT, ending them -2 STRUCT; immunity for the President (alone or with the senators) +1 STRUCT; the selection rule -1 STRUCT. Who answers for the filed text: the benches on the vote screen this turn, the clerk and one governor at commencement (5.1), the same Capital Party pair at the second reading (5.2), Salgado when her department meets the immunity clause (6.1), the states at the ballot.

## opening

⚙️ The seat page first: Lessa asks which schedule the government files. Mertens names the red line a schedule runs into as it is chosen, in one line, and only for a bench Lara did not receive in person (`room.<party>`, `party-benches-rooms`): a bench she received said it itself. A red line is a price since the agreeability rules (src/game/politics.ts AGREEABILITY), so nobody here says "never". One line reads the government's position from the bench round (`reform_position`).

`[if: flag.intel.lead.impasse && !flag.crisis_impasse]` Before you go in, you read a note from Domestic Monitoring. Several senators have asked the clerks how long they can hold up the next sitting if the seat vote goes against them. There are no names on the page.

`[if: flag.intel.lead.impasse && !flag.crisis_impasse]` A line in the margin reads, "Ask about the page on local powers."

The clerk has left three seat tables at the front of the folder. Lessa puts her signed motion beside the one headed 'National Output'.

> **Augusta Lessa:** "The sponsors signed this one. If you’d rather go by population, the government will have to introduce its own text. I’ve brought the present figures along so you can compare them."

You lay the three sheets side by side. On the first, Ibira has four seats. On the other two it has eleven and twenty.

> **Lara Vento:** "What do you say to the sixteen senators from Ibira who’d lose their seats under your proposal?"

Lessa draws the first sheet back towards her.

> **Augusta Lessa:** "One of them asked me that in the lift this morning. I told him I thought the states that earn most of the country’s income ought to have more say in how we spend it."

> **Lara Vento:** "And what did he say?"

> **Augusta Lessa:** "He asked me how much of it I thought we’d earn if his state stopped sending us goods down the river."

> `[if: flag.reform_position == 1]` **Caio Mertens:** "You told the benches you'd support her motion. If you put the output table in your own package, they'll vote on it together with whatever other clauses you file."

> `[if: flag.reform_position == 3]` **Caio Mertens:** "You told the benches you oppose her motion. They'll expect you to leave the seats alone. A population schedule would give them another change to consider."

> `[if: flag.reform_position == 4]` **Caio Mertens:** "You promised to leave the seats and give the states more powers and revenue. We can put that together from the other pages."

> `[if: flag.reform_position == 2]` **Caio Mertens:** "You released our senators to vote as they choose on her motion. If we file a package, we'll have to count again for that text."

1. **"Keep the current distribution of Senate seats."** `[flag: pec_representation = equal]` `→ terms`
2. **"Weight the Senate by population."** `[flag: pec_representation = population]` `→ terms`
   ↳ `[if: !flag.room.opp]` > **Caio Mertens:** "Odel's party is against any seat change. Its price for one is high: senators protected in the text and something outside it."
   ↳ `[if: !flag.room.nf]` > **Caio Mertens:** "The Front is against a text that puts Tekoku behind Mognagna. It wants retention, the services and a road before it would think again."
   ↳ > **Caio Mertens:** "That’s thirty-two votes against us unless we can come to terms with both parties."
   ↳ `[if: flag.side.opp.ministry || flag.side.opp.works || flag.side.nf.road || flag.side.nf.statement]` > **Caio Mertens:** "They'll count what you promised in my office. They'll still read the other clauses before they give us their votes."
3. **"Weight the Senate by GDP."** `[if: !flag.pec_marked.seats]` `[-1 WELF]` `[flag: pec_marked.seats = true]` `[if: true]` `[flag: pec_representation = output]` `→ terms`
   ↳ `[if: !flag.room.opp]` > **Caio Mertens:** "Odel's party is against any seat change. Its price for one is high: senators protected in the text and something outside it."
   ↳ `[if: !flag.room.cv]` > **Caio Mertens:** "The Vanguard is against a Senate by output. Equalization and something of its own might move it."
   ↳ > **Caio Mertens:** "Our own senators from Mognagna and Ibira will need a reason."
   ↳ `[if: flag.side.opp.ministry || flag.side.opp.works || flag.side.cv.housing || flag.side.cv.council]` > **Caio Mertens:** "Your promise helps. I'll still need to see how much they can take back to their benches from the rest of the draft."
4. **"Leave the government out of Lessa’s motion."** `[flag: pec_representation = independent]` `[flag: pec_ready = false]` `→ end`
   ↳ Lessa takes her motion back from the table. The other papers stay in the government's folder.

## terms | The Working Copy

⚙️ Hub: the working copy. Each line opens one clause area and comes back here. Exits: file the draft, or return to the seat page. Flat, procedural; the clerk is waiting.

> **Caio Mertens:** "The clerk needs one copy to put before the Senate. We can still take any clause out before you send it."

1. **"Take up local powers."** `→ authority`
2. **"Take up state finance."** `→ finance`
3. **"Take up the veto."** `→ veto`
4. **"Take up temporary orders."** `→ decrees`
5. **"Take up immunity."** `→ immunity`
6. **"Take up the Alliance's selection rule."** `[show if: flag.ca_terms == 'merit']` `→ service`
7. **"Take up religion and the state."** `→ religion`
8. **"Go back to the seat page."** `→ opening`
9. **"File this draft."** `[flag: pec_ready = true]` `[if: flag.ca_terms == 'merit' && flag.pec_service != 'merit' && !flag.ca_clause_dropped]` `[ca opinion -2]` `[flag: ca_clause_dropped = true]` `→ end`
   ↳ `[if: flag.ca_clause_dropped && flag.pec_service != 'merit']` > **Livia Harvan:** "The selection rule is not in it. I'll tell Telves before he reads it."
   ↳ `[if: flag.rival.lucas.charge == 'none' && (!flag.pec_finance || flag.pec_finance == 'equalization')]` > **Caio Mertens:** "Trembolo is expecting retention. I'll take him a copy myself so he can see what you've filed."

## authority

⚙️ Authority over services. Livia speaks for the governors, Trembolo of Tapira among them. Shared is the cautious middle; state is what the governors and the Front want.

> **Livia Harvan:** "Take a water route that serves two municipalities. At present a federal office schedules it and pays the staff. A state could take over the route or work from the federal depot with its own staff. Porper and Gaciarez asked to see the cost before they accept either version."

> `[if: flag.intel.lead.impasse && !flag.crisis_impasse && !flag.pec_marked.authority]` **Livia Harvan:** "One of the senators put it to me this morning. If he comes home a seat short, he'd like to be able to tell his mayor she can get the water route changed without a trip to the capital."

1. **"Let states administer eligible services."** `[if: !flag.pec_marked.authority]` `[-1 STRUCT]` `[flag: pec_marked.authority = true]` `[if: true]` `[flag: pec_authority = state]` `→ terms`
   ↳ > **Livia Harvan:** "I'll put eligible routes in the draft. If it passes, a state will still have to sign for staff and continuing costs before it takes one over."
2. **"Share eligible services between the state and the federal office."** `[flag: pec_authority = shared]` `→ terms`
   ↳ > **Livia Harvan:** "I'll keep the federal depots in the draft. The state can supply its own staff once the two offices have agreed who pays for them."
3. **"Keep the current rule."** `[flag: pec_authority = federal]` `→ terms`

## finance

⚙️ State finance. Fontes on the money, in money: what each rule costs the federal Treasury every turn, and who pays for it in the states. Mertens answers for the bench round: what Lara told Lucas and Vando about retention an hour ago (`rival.lucas.charge`).

> **Alexander Fontes:** "Under retention, the states keep a larger share of what they raise. At today's receipts the federal Treasury would give up about 2.0 billion a turn. Mognagna and Ibira would feel the loss of federal money more than they would gain from keeping more of their own."

> **Alexander Fontes:** "Protecting equalization commits about 1.0 billion a turn at today's receipts. It keeps money going to states that raise less per person and still have clinics and roads to pay for."

1. **"Retain more receipts where they are raised."** `[if: !flag.pec_marked.finance]` `[-1 STRUCT]` `[flag: pec_marked.finance = true]` `[if: true]` `[flag: pec_finance = retention]` `→ terms`
   ↳ > **Alexander Fontes:** "Then the federal Treasury will collect less. I'll show which obligations still fall to us."
   ↳ > **Caio Mertens:** "The Capital Party and the Front asked for this clause by name."
   ↳ `[if: flag.rival.lucas.charge == 'taxes']` > **Caio Mertens:** "An hour ago you told Belzens the Treasury could not give up those receipts. He will notice the change and take the credit."
2. **"Protect equalization payments."** `[if: !flag.pec_marked.finance]` `[+1 WELF]` `[flag: pec_marked.finance = true]` `[if: true]` `[flag: pec_finance = equalization]` `→ terms`
   ↳ > **Alexander Fontes:** "I’ll put the terms and their limits on the same page."
   ↳ > **Caio Mertens:** "Our bench and the Vanguard will like it. The Front will call it Tekoku's bill for the south."
3. **"Keep the current rule."** `[flag: pec_finance = current]` `→ terms`
   ↳ `[if: flag.rival.lucas.charge == 'none']` > **Caio Mertens:** "You told Trembolo retention would be in the text. He will read the draft tonight."

## veto

⚙️ The veto. Salgado on powers: what each clause lets the President do, and who gains.

> **Renata Salgado:** "If a bill pays for five districts, the first clause lets you return one district's appropriation if it can be separated from the rest. The other change would let the Senate override a veto and put a bill into law despite your objection."

1. **"Allow a veto on separable lines."** `[if: !flag.pec_marked.veto]` `[+1 STRUCT]` `[flag: pec_marked.veto = true]` `[if: true]` `[flag: pec_veto = line_item]` `→ terms`
   ↳ > **Renata Salgado:** "The Capital Party has it in its programme. Odel will read it as a threat to district lines."
2. **"Let the Senate override a returned bill."** `[if: !flag.pec_marked.veto]` `[-1 STRUCT]` `[flag: pec_marked.veto = true]` `[if: true]` `[flag: pec_veto = restricted]` `→ terms`
   ↳ > **Renata Salgado:** "Then a bill you return can come back as law. The benches that distrust the palace will sign more easily."
3. **"Keep the current rule."** `[flag: pec_veto = current]` `→ terms`

## decrees

⚙️ Temporary orders (emergency decrees). Salgado: review sends each order to the Senate; the restricted version leaves no temporary order at all.

> **Renata Salgado:** "If a district needs an extra water convoy today, you can issue a temporary order. Under the review clause, the Senate would have to take it up. If you end temporary orders, the extra convoy would have to wait for an ordinary allocation. The scheduled deliveries could still run."

1. **"Require Senate review of temporary orders."** `[if: !flag.pec_marked.decrees]` `[-1 STRUCT]` `[flag: pec_marked.decrees = true]` `[if: true]` `[flag: pec_emergency = review]` `→ terms`
2. **"End temporary orders."** `[if: !flag.pec_marked.decrees]` `[-2 STRUCT]` `[flag: pec_marked.decrees = true]` `[if: true]` `[flag: pec_emergency = restricted]` `→ terms`
   ↳ > **Renata Salgado:** "I'll take the power out of the draft. The Alliance and the Vanguard asked for that. The Front will want to see what you give the states in its place."
3. **"Keep the current rule."** `[flag: pec_emergency = current]` `→ terms`

## religion | The Republic and the Churches

> **Livia Harvan:** "We have two letters about the service that opens the Senate year. The Archbishop sent the order of service. The Tabernacle sent the clerk a list of people who'd like to take a turn."

> **Lara Vento:** "What happens if I leave that page out?"

> **Renata Salgado:** "The clerk goes on inviting whoever the chair asks for. Neither church has a legal claim. You can still work with either of them."

> `[if: flag.holy_visit == 'state']` **Livia Harvan:** "The Archbishop's office cited the state visit. I told them the invitation was for one afternoon."

> **Lara Vento:** "And if we make one of them the state church?"

> **Renata Salgado:** "It leads the service every year. Education has to hear its representatives before changing the syllabus. The minister still signs the syllabus."

> **Caio Mertens:** "The old church has friends in Order and Progress. For the Tabernacle I'd start with Muul. Telves will fight either name."

> **Lara Vento:** "What did the Alliance send us?"

> **Renata Salgado:** "A secular guarantee. No state church, no reserved hearing. Any religious classes have to be voluntary and outside the school day. The municipality still awards the kitchen contracts under all three texts."

1. **"Leave the constitution as it is on religion."** `[flag: pec_religion = current]` `→ terms`
2. **"Name the Communion as the state church."** `[if: !flag.pec_marked.religion]` `[+2 RELIG]` `[flag: pec_marked.religion = true]` `[if: true]` `[flag: pec_religion = communion]` `→ terms`
3. **"Name the Tabernacle as the state church."** `[if: !flag.pec_marked.religion]` `[+2 RELIG]` `[flag: pec_marked.religion = true]` `[if: true]` `[flag: pec_religion = tabernacle]` `→ terms`
4. **"Guarantee a secular Republic and keep religious instruction outside class hours."** `[if: !flag.pec_marked.religion]` `[-2 RELIG]` `[flag: pec_marked.religion = true]` `[if: true]` `[flag: pec_religion = secular]` `→ terms`

## immunity

⚙️ Immunity. Salgado, who runs the investigations, says plainly what each version does to her own work, including Lara's file. Immunity for both is the Civic Alliance's red line (its price is in its room, `party-benches-rooms`).

> **Renata Salgado:** "Under the first clause, my office would need the Senate's permission for investigative steps against a sitting senator. The presidential clause would stop us opening a file on you until you leave office. You can put both protections in the same draft."

> **Lara Vento:** "Suppose you already had a file open when the law came into force?"

> **Renata Salgado:** "I'd keep the file. The Senate could still call for it. They have their own rules for removing a president."

1. **"Protect sitting senators from unauthorized investigative steps."** `[flag: pec_immunity = senate]` `→ terms`
2. **"Protect the President while in office."** `[if: !flag.pec_marked.immunity]` `[+1 STRUCT]` `[flag: pec_marked.immunity = true]` `[if: true]` `[flag: pec_immunity = president]` `→ terms`
   ↳ Salgado marks the provision that says when the protection ends.
3. **"Protect both."** `[if: !flag.pec_marked.immunity]` `[+1 STRUCT]` `[flag: pec_marked.immunity = true]` `[if: true]` `[flag: pec_immunity = both]` `→ terms`
   ↳ `[if: !flag.room.ca]` > **Caio Mertens:** "That’s the clause the Civic Alliance objects to most. To bring it back to them I'd want their selection rule, the orders ended, the veto on separable lines and the audit posts filled by competition."
   ↳ > **Caio Mertens:** "Odel will sign it twice."
4. **"Keep the current rule."** `[flag: pec_immunity = current]` `→ terms`

## service

⚙️ The Civic Alliance's clause, on the table only when Lara accepted it at 3.3 (`ca_terms == 'merit'`): senior offices filled by competitive selection. Filing a draft without it after promising it costs the Alliance's opinion, once (`ca_clause_dropped`, written and read by "File this draft"). Its later consumers: the bench-debt calendar (6.2, to build), where an office promised to the OPP must go through selection, and one epilogue line.

> **Livia Harvan:** "Telves sent this after you spoke. If the clause takes effect, the next vacancy in a senior public office would go to competition and the results would be published. He'll look for that wording in the filed copy."

1. **"Include the selection rule for senior offices."** `[if: !flag.pec_marked.service]` `[-1 STRUCT]` `[flag: pec_marked.service = true]` `[if: true]` `[flag: pec_service = merit]` `→ terms`
   ↳ > **Caio Mertens:** "Odel fills offices for a living. He will take it personally."
2. **"Keep the current rule."** `[flag: pec_service = current]` `→ terms`

## end

→ END
