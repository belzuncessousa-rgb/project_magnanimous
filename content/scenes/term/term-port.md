---
id: term-port
title: "Names for the Port"
kind: briefing
location: capital
required: false
scheduled: true
background: president-office
portraits: []
chapter: 2
turn: 1
---

## opening

⚙️ Nominee (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who they are). Odel Harvan's candidate for director is the slot `nominee_opp_port` (content/characters.json, a PLACEHOLDER). `asked.nominee_opp_port`; `nominee.opp_port` = accepted (appointed now) / other_name (the post is the OPP's, under a second name: the OPP's opinion rises by one instead of two) / refused (after asking, she took the board's shortlist or kept the acting director). The lines carry the function only: the party vouches, the requirements are met, Livia has a reservation. The director is referred to by office in the later scenes that already speak of him (Kesht's informants file and his referral, Telves at 3.3, the port gate); Odel comes back for the appointment at 6.2 (`party-coalition-calendar`). Note for the writer of the identity: those scenes say "he" and "the man"; Mertens's line here said "she" and now says "the candidate".
⚙️ IDEAS for `nominee_opp_port` (suggestions, not decisions). (a) A harbour engineer with long service on the Katanaí quays who also kept the books of Governor Melissa Matel's campaign (`matel`; Livia ran that office and can vouch for the books). (b) A relative of the Harvans, competent, whose deputy is the Piranhas' man (`p2-kesht`). (c) A shipping agent from the operators' side, who answers later for the port settlement (`port_settlement`). Hesitation: he will bring the OPP's forty officials in behind him and will know which salaries the party thinks it is owed; Kesht's file later asks whether he knew about his deputy.

> **Livia Harvan:** "The port board checked the director's shortlist separately from the department posts. The signed appointments take effect when the board publishes the notice."

> `[if: flag.opp_price_1 == 1]` **Caio Mertens:** "Odel sent a candidate for director. The candidate meets the requirements. The board has its independent shortlist here as well."

> `[if: flag.opp_price_1 == 2]` **Livia Harvan:** "The OPP names are in the department file. The director stayed on the independent shortlist under your instructions."

> `[if: flag.opp_price_1 == 4]` **Livia Harvan:** "Odel's list is still on hold until the budget talks. The board can proceed with its ordinary shortlist if you want the vacancy filled now."

1. **"Use the independent shortlist."** `[flag: port_appointed = merit]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "The board will file its assessment with the appointment notice."
2. **"Appoint the qualified OPP nominee."** `[show if: flag.opp_price_1 == 1]` `[flag: port_appointed = opp]` `[flag: nominee.opp_port = accepted]` `[opp opinion_rv +2]` `→ staff`
   ↳ > **Caio Mertens:** "I'll send Odel the appointment notice and ask what he can support when he sees the budget."
3. **"Keep the acting director."** `[flag: port_appointed = acting]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "The acting authority stays in place."
4. **"Who is Odel's candidate?"** `[show if: flag.opp_price_1 == 1]` `[once]` `[flag: asked.nominee_opp_port = true]` `→ opening`
   ↳ > **Caio Mertens:** "The name is in the file. Odel vouches for the candidate, and the board confirms the years of service the post requires."
   ↳ > **Caio Mertens:** "The director signs the berths, the rota and forty appointments below him. That is why Odel wants the chair."
   ↳ > **Livia Harvan:** "I have a reservation about the name. It is on the second page of the file, in my hand."
5. **"The post is the OPP's. Ask Odel for a second name."** `[show if: flag.opp_price_1 == 1 && flag.asked.nominee_opp_port]` `[flag: port_appointed = opp]` `[flag: nominee.opp_port = other_name]` `[opp opinion +1]` `→ staff`
   ↳ > **Caio Mertens:** "He will send one. He will also ask what was wrong with the first."

## staff

`[if: flag.opp_price_1 != 1 && flag.opp_price_1 != 2]` `→ record`

> **Livia Harvan:** "The board has cleared the first group of department candidates on the OPP list. It returned the other files for missing experience records. The director's appointment stands on its own."

1. **"Confirm the department candidates who cleared review."** `[flag: port_staff_decision = confirmed]` `→ record`
   ↳ The board publishes the approved appointments and gives the remaining candidates the reasons their files stayed open.
2. **"Hold the department appointments for now."** `[flag: port_staff_decision = held]` `→ record`
   ↳ Mertens takes a copy of the hold notice. The board keeps the current officers at their desks.

## record

`[if: !flag.promised_integrity || (flag.port_appointed == 'acting' && flag.port_staff_decision != 'confirmed')]` `→ END`

> **Livia Harvan:** "The press asked how we applied the promise in your address. The board can publish its reasons for the appointments it made, or leave the assessments in the register for inspection."

1. **"Publish the board's reasons with the appointments."** `[flag: port_assessment_public = true]` `→ END`
   ↳ The board releases the criteria and the approved candidates' relevant qualifications.
2. **"Keep the board's assessment in its register."** `→ END`
   ↳ The board leaves the reasons available for inspection under its ordinary procedure.
