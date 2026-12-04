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

⚙️ Odel proposes Álvaro Neri for the port. Asking identifies his qualifications and his connection to the party. Appointing a second nominee keeps the OPP appointment under a different person. The board reviews the department officers separately.

> **Livia Harvan:** "The port board checked the director's shortlist separately from the department posts. The signed appointments take effect when the board publishes the notice."

> `[if: flag.opp_price_1 == 1]` **Caio Mertens:** "Odel sent a candidate for director. The candidate meets the requirements. The board has its independent shortlist here as well."

> `[if: flag.opp_price_1 == 1 && flag.port_require_qualifications]` **Livia Harvan:** "You asked me to have the qualifications checked. The harbourmaster signed off on the engineering record. I kept the reference from the party in a separate sleeve."

> `[if: flag.opp_price_1 == 2]` **Livia Harvan:** "The OPP names are in the department file. The director stayed on the independent shortlist under your instructions."

> `[if: flag.opp_price_1 == 4]` **Livia Harvan:** "Odel's list is still on hold until the budget talks. The board can proceed with its ordinary shortlist if you want the vacancy filled now."

1. **"Use the independent shortlist."** `[flag: port_appointed = merit]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "The board will file its assessment with the appointment notice."
2. **"Appoint the qualified OPP nominee."** `[show if: flag.opp_price_1 == 1]` `[flag: port_appointed = opp]` `[flag: nominee.opp_port = accepted]` `[opp opinion_rv +2]` `→ staff`
   ↳ Livia signs the board's copy beside Álvaro Neri's name. Mertens folds the other copy into his jacket.
   ↳ > **Caio Mertens:** "I'll send Odel the appointment notice and ask what he can support when he sees the budget."
3. **"Keep the acting director."** `[flag: port_appointed = acting]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "The acting authority stays in place."
4. **"Who is Odel's candidate?"** `[show if: flag.opp_price_1 == 1]` `[once]` `[flag: asked.nominee_opp_port = true]` `→ opening`
   ↳ > **Caio Mertens:** "Álvaro Neri. Harbour engineer, eighteen years at Katanaí. When the east quay subsided he kept two berths working while they rebuilt the wall. Ask any pilot who was there."
   ↳ > **Caio Mertens:** "The director signs the berths, the rota and forty appointments below him. That is why Odel wants the chair."
   ↳ > **Livia Harvan:** "I worked with Neri on Melissa Matel's campaign. He kept the books. Every receipt was there when I asked for it. Several of the people he authorised payments to are on Odel's list for those forty jobs. He'd be signing their appointments."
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
