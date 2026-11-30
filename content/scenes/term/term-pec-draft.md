---
id: term-pec-draft
title: "What Goes in the Package"
kind: briefing
location: capital
required: true
scheduled: true
order: 12
background: president-office
portraits: [lessa, mertens, livia, salgado]
chapter: 4
turn: 1
---

⚙️ Draft flags and the clause table (content/bills.json `term_pec`, `clauses`). Each area writes one draft flag; older flag names are kept. seats → `pec_representation` (equal / output / population; `independent` = no government text); count → `pec_electoral_proposed` (true); authority → `pec_authority` (shared / state); finance → `pec_finance` (retention / equalization); veto → `pec_veto` (line_item / restricted); decrees → `pec_emergency` (review / restricted); immunity → `pec_immunity` (senate / president / both); service → `pec_service` (merit). At commencement each is copied to `constitution.<name>` (src/game/term.ts).

## opening

> **Augusta Lessa:** "The seat figures are on top. The delegations have brought their questions about money and authority separately. Which page do you want them to take home?"

1. **"Keep the current distribution of Senate seats."** `[flag: pec_representation = equal]`
2. **"Weight the Senate by population."** `[flag: pec_representation = population]`
3. **"Weight the Senate by GDP."** `[flag: pec_representation = output]`
4. **"Leave the government out of Lessa’s motion."** `[flag: pec_representation = independent]` `→ end`

## terms

> **Caio Mertens:** "They’ll need a single proposal. Decide which other questions you want the clerk to include."

1. **"Take up local powers and state finance."** `→ finance`
2. **"Take up presidential powers and investigation."** `→ powers`
3. **"Consider an equal vote for each state in the presidential count."** `[show if: flag.pec_representation == 'equal' && (flag.reform_stance == 3 || approval@tekoku < 45)]` `→ electoral`
4. **"File this draft."** `[flag: pec_ready = true]` `→ end`

## finance

> **Livia Harvan:** "A governor who gets the duty will ask who can still pay for it."

1. **"Let states administer eligible services."** `[flag: pec_authority = state]` `→ terms`
   ↳ > **Livia Harvan:** "I'll list regular water delivery routes that cross municipal boundaries. The receiving state will need to sign for staff and ongoing costs before it can take over a route."
2. **"Protect equalization payments."** `[flag: pec_finance = equalization]` `→ terms`
   ↳ > **Alexander Fontes:** "I’ll put the terms and their limits on the same page."
3. **"Retain more receipts where they are raised."** `[flag: pec_finance = retention]` `→ terms`
   ↳ > **Alexander Fontes:** "Then the federal Treasury will collect less. I'll show which obligations still fall to us."
   ↳ `[if: flag.pec_electoral_proposed]` > **Caio Mertens:** "The Capital Party asked to see this clause before committing its bench. It still won't sign a change to the presidential count, and neither will Odel."
4. **"Return to the draft."** `→ terms`

## powers

> **Renata Salgado:** "I can give you the limits of each clause. Check the office and the action it covers before we file it."

1. **"Allow a veto on separable lines."** `[flag: pec_veto = line_item]` `→ terms`
2. **"Require Senate review of temporary orders."** `[flag: pec_emergency = review]` `→ terms`
3. **"Protect sitting senators from unauthorized investigative steps."** `[flag: pec_immunity = senate]` `→ terms`
4. **"Return to the draft."** `→ terms`

## electoral

> **Augusta Lessa:** "One presidential vote per state would change the count. The timetable must say which election it applies to."

1. **"Include equal state votes for president."** `[flag: pec_electoral_proposed = true]` `→ terms`
2. **"Keep the current presidential count."** `[flag: pec_electoral_proposed = false]` `→ terms`

## end

→ END
