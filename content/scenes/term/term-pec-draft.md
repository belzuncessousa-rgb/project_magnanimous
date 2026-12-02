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

⚙️ The drafting table. One hub per clause area, and every hub offers "keep the current rule", so a clause can be taken out again. Draft flags and the clause table (content/bills.json `term_pec`, `clauses`): each area writes one draft flag; older flag names are kept. seats → `pec_representation` (equal / output / population; `independent` = no government text); count → `pec_electoral_proposed` (true; offered only at the second reading, `term-lessa-return`, after the impasse); authority → `pec_authority` (federal / shared / state); finance → `pec_finance` (current / retention / equalization); veto → `pec_veto` (current / line_item / restricted); decrees → `pec_emergency` (current / review / restricted); immunity → `pec_immunity` (current / senate / president / both); service → `pec_service` (current / merit). At commencement each filed clause is copied to `constitution.<name>` (src/game/term.ts). This scene plays a second time in the same turn after "Back to the draft" on the vote screen, so no option here is `[once]`.
⚙️ Chapter question: which rules will you change, and for whom? Every clause here is a political choice and carries a compass mark; "keep the current rule" and the cautious middles move nothing. Because a clause can be refiled, each area marks Lara once, on the first alternative she files in it (`pec_marked.<area>`): direction is what she tried to do. Marks: seats by output -1 WELF (rich against poor); state authority -1 STRUCT; retention -1 STRUCT, equalization +1 WELF; veto on separable lines +1 STRUCT, Senate override -1 STRUCT; review of temporary orders -1 STRUCT, ending them -2 STRUCT; immunity for the President (alone or with the senators) +1 STRUCT; the selection rule -1 STRUCT. Who answers for the filed text: the benches on the vote screen this turn, the clerk and one governor at commencement (5.1), the same Capital Party pair at the second reading (5.2), Salgado when her department meets the immunity clause (6.1), the states at the ballot.

## opening

⚙️ The seat page first: Lessa asks which schedule the government files. Mertens names the red line a schedule runs into as it is chosen, in one line, and only for a bench Lara did not receive in person (`room.<party>`, `party-benches-rooms`): a bench she received said it itself. A red line is a price since the agreeability rules (src/game/politics.ts AGREEABILITY), so nobody here says "never". One line reads the government's position from the bench round (`reform_position`).

> **Augusta Lessa:** "The seat figures are on top. The delegations have brought their questions about money and authority separately. Which page do you want them to take home?"

> `[if: flag.reform_position == 1]` **Caio Mertens:** "You told the benches the government supports her motion. A government text by output would say the same thing in your name."

> `[if: flag.reform_position == 3]` **Caio Mertens:** "You told the benches the government opposes her motion. Keeping the seats as they are is the text that matches."

> `[if: flag.reform_position == 4]` **Caio Mertens:** "You promised a substitute. The clerk expects the seats left alone and the states given something else."

> `[if: flag.reform_position == 2]` **Caio Mertens:** "You freed our bench on her motion. The government's own text can still say what it likes."

1. **"Keep the current distribution of Senate seats."** `[flag: pec_representation = equal]` `→ terms`
2. **"Weight the Senate by population."** `[flag: pec_representation = population]` `→ terms`
   ↳ `[if: !flag.room.opp]` > **Caio Mertens:** "Odel's party is against any seat change. Its price for one is high: senators protected in the text and something outside it."
   ↳ `[if: !flag.room.nf]` > **Caio Mertens:** "The Front is against a text that puts Tekoku behind Mognagna. It wants retention, the services and a road before it would think again."
   ↳ > **Caio Mertens:** "That is thirty-two seats against unless both were given what they asked."
   ↳ `[if: flag.side.opp.ministry || flag.side.opp.works || flag.side.nf.road || flag.side.nf.statement]` > **Caio Mertens:** "You made a promise in the corridor. It counts only if the rest of the text is theirs as well."
3. **"Weight the Senate by GDP."** `[if: !flag.pec_marked.seats]` `[-1 WELF]` `[flag: pec_marked.seats = true]` `[if: true]` `[flag: pec_representation = output]` `→ terms`
   ↳ `[if: !flag.room.opp]` > **Caio Mertens:** "Odel's party is against any seat change. Its price for one is high: senators protected in the text and something outside it."
   ↳ `[if: !flag.room.cv]` > **Caio Mertens:** "The Vanguard is against a Senate by output. Equalization and something of its own might move it."
   ↳ > **Caio Mertens:** "Our own senators from Mognagna and Ibira will need a reason."
   ↳ `[if: flag.side.opp.ministry || flag.side.opp.works || flag.side.cv.housing || flag.side.cv.council]` > **Caio Mertens:** "You made a promise in the corridor. It counts only if the rest of the text is theirs as well."
4. **"Leave the government out of Lessa’s motion."** `[flag: pec_representation = independent]` `[flag: pec_ready = false]` `→ end`

## terms | The Working Copy

⚙️ Hub: the working copy. Each line opens one clause area and comes back here. Exits: file the draft, or return to the seat page. Flat, procedural; the clerk is waiting.

> **Caio Mertens:** "They’ll need a single proposal. Decide which other questions you want the clerk to include."

1. **"Take up local powers."** `→ authority`
2. **"Take up state finance."** `→ finance`
3. **"Take up the veto."** `→ veto`
4. **"Take up temporary orders."** `→ decrees`
5. **"Take up immunity."** `→ immunity`
6. **"Take up the Alliance's selection rule."** `[show if: flag.ca_terms == 'merit']` `→ service`
7. **"Go back to the seat page."** `→ opening`
8. **"File this draft."** `[flag: pec_ready = true]` `[if: flag.ca_terms == 'merit' && flag.pec_service != 'merit' && !flag.ca_clause_dropped]` `[ca opinion -2]` `[flag: ca_clause_dropped = true]` `→ end`
   ↳ `[if: flag.ca_clause_dropped && flag.pec_service != 'merit']` > **Livia Harvan:** "The selection rule is not in it. I'll tell Telves before he reads it."

## authority

⚙️ Authority over services. Livia speaks for the governors, Trembolo of Tapira among them. Shared is the cautious middle; state is what the governors and the Front want.

> **Livia Harvan:** "A governor who gets the duty will ask who can still pay for it. Trembolo in Tapira would sign for everything tomorrow. Porper and Gaciarez want to see the staff budget first."

1. **"Let states administer eligible services."** `[if: !flag.pec_marked.authority]` `[-1 STRUCT]` `[flag: pec_marked.authority = true]` `[if: true]` `[flag: pec_authority = state]` `→ terms`
   ↳ > **Livia Harvan:** "I'll list regular water delivery routes that cross municipal boundaries. The receiving state will need to sign for staff and ongoing costs before it can take over a route."
2. **"Share eligible services between the state and the federal office."** `[flag: pec_authority = shared]` `→ terms`
   ↳ > **Livia Harvan:** "Then each route keeps a federal depot and takes state staff. It costs less to hand over and it gives the governors less to announce."
3. **"Keep the current rule."** `[flag: pec_authority = federal]` `→ terms`

## finance

⚙️ State finance. Fontes on the money, in money: what each rule costs the federal Treasury every turn, and who pays for it in the states. Mertens answers for the bench round: what Lara told Lucas and Vando about retention an hour ago (`rival.lucas.charge`).

> **Alexander Fontes:** "Two rules are on the table and they pull opposite ways. If the states retain more of what they raise, the Treasury collects about 2.0 billion less every turn at first, and more as the states' revenue grows, and the transfers to Mognagna and Ibira thin. If the equalization payments are protected, the Treasury commits about 1.0 billion every turn, and Tekoku will say it is paying for the others."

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

> **Renata Salgado:** "I can give you the limits of each clause. A veto on separable lines lets you return one line of a bill and sign the rest. The restricted version runs the other way: the Senate may override a bill you return."

1. **"Allow a veto on separable lines."** `[if: !flag.pec_marked.veto]` `[+1 STRUCT]` `[flag: pec_marked.veto = true]` `[if: true]` `[flag: pec_veto = line_item]` `→ terms`
   ↳ > **Renata Salgado:** "The Capital Party has it in its programme. Odel will read it as a threat to district lines."
2. **"Let the Senate override a returned bill."** `[if: !flag.pec_marked.veto]` `[-1 STRUCT]` `[flag: pec_marked.veto = true]` `[if: true]` `[flag: pec_veto = restricted]` `→ terms`
   ↳ > **Renata Salgado:** "Then a bill you return can come back as law. The benches that distrust the palace will sign more easily."
3. **"Keep the current rule."** `[flag: pec_veto = current]` `→ terms`

## decrees

⚙️ Temporary orders (emergency decrees). Salgado: review sends each order to the Senate; the restricted version leaves no temporary order at all.

> **Renata Salgado:** "Temporary orders. Today you sign one and it runs. With review, each order goes to the Senate. The restricted clause leaves no temporary order at all: spending waits for an ordinary allocation."

1. **"Require Senate review of temporary orders."** `[if: !flag.pec_marked.decrees]` `[-1 STRUCT]` `[flag: pec_marked.decrees = true]` `[if: true]` `[flag: pec_emergency = review]` `→ terms`
2. **"End temporary orders."** `[if: !flag.pec_marked.decrees]` `[-2 STRUCT]` `[flag: pec_marked.decrees = true]` `[if: true]` `[flag: pec_emergency = restricted]` `→ terms`
   ↳ > **Renata Salgado:** "The Alliance and the Vanguard will sign that. The Front will not forgive it. And the next dry season waits for a budget."
3. **"Keep the current rule."** `[flag: pec_emergency = current]` `→ terms`

## immunity

⚙️ Immunity. Salgado, who runs the investigations, says plainly what each version does to her own work, including Lara's file. Immunity for both is the Civic Alliance's red line (its price is in its room, `party-benches-rooms`).

> **Renata Salgado:** "Check the office and the action each clause covers. One protects sitting senators from investigative steps the Senate has not authorized. One protects the President while in office. One does both."

1. **"Protect sitting senators from unauthorized investigative steps."** `[flag: pec_immunity = senate]` `→ terms`
2. **"Protect the President while in office."** `[if: !flag.pec_marked.immunity]` `[+1 STRUCT]` `[flag: pec_marked.immunity = true]` `[if: true]` `[flag: pec_immunity = president]` `→ terms`
   ↳ > **Renata Salgado:** "Then my department cannot open a file on you until you leave. You should hear that from me, since it is my department."
3. **"Protect both."** `[if: !flag.pec_marked.immunity]` `[+1 STRUCT]` `[flag: pec_marked.immunity = true]` `[if: true]` `[flag: pec_immunity = both]` `→ terms`
   ↳ `[if: !flag.room.ca]` > **Caio Mertens:** "The Civic Alliance is against that clause more than against anything else. It would take their selection rule, the orders ended and the audit posts to move them."
   ↳ > **Caio Mertens:** "Odel will sign it twice."
4. **"Keep the current rule."** `[flag: pec_immunity = current]` `→ terms`

## service

⚙️ The Civic Alliance's clause, on the table only when Lara accepted it at 3.3 (`ca_terms == 'merit'`): senior offices filled by competitive selection. Filing a draft without it after promising it costs the Alliance's opinion, once (`ca_clause_dropped`, written and read by "File this draft"). Its later consumers: the bench-debt calendar (6.2, to build), where an office promised to the OPP must go through selection, and one epilogue line.

> **Livia Harvan:** "Telves's clause. Senior offices filled by competitive selection. You told him it would be in the text."

1. **"Include the selection rule for senior offices."** `[if: !flag.pec_marked.service]` `[-1 STRUCT]` `[flag: pec_marked.service = true]` `[if: true]` `[flag: pec_service = merit]` `→ terms`
   ↳ > **Caio Mertens:** "Odel fills offices for a living. He will take it personally."
2. **"Keep the current rule."** `[flag: pec_service = current]` `→ terms`

## end

→ END
