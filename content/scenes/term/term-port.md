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

> **Livia Harvan:** "The port board checked the director's shortlist separately from the department posts. The signed appointments take effect when the board publishes the notice."

> `[if: flag.opp_price_1 == 1]` **Caio Mertens:** "Odel sent a candidate for director. She meets the requirements. The board has its independent shortlist here as well."

> `[if: flag.opp_price_1 == 2]` **Livia Harvan:** "The OPP names are in the department file. The director stayed on the independent shortlist under your instructions."

> `[if: flag.opp_price_1 == 4]` **Livia Harvan:** "Odel's list is still on hold until the budget talks. The board can proceed with its ordinary shortlist if you want the vacancy filled now."

1. **"Use the independent shortlist."** `[flag: port_appointed = merit]` `→ staff`
   ↳ > **Livia Harvan:** "The board will file its assessment with the appointment notice."
2. **"Appoint the qualified OPP nominee."** `[show if: flag.opp_price_1 == 1]` `[flag: port_appointed = opp]` `[opp opinion +2]` `→ staff`
   ↳ > **Caio Mertens:** "I'll send Odel the appointment notice and ask what he can support when he sees the budget."
3. **"Keep the acting director."** `[flag: port_appointed = acting]` `→ staff`
   ↳ > **Livia Harvan:** "The acting authority stays in place."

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
