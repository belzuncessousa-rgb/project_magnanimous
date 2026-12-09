---
id: term-port
title: "Names for the Port"
kind: briefing
location: capital
required: false
scheduled: true
background: president-office
portraits: [livia, mertens]
openingCast: [livia, mertens]
chapter: 2
turn: 1
---

## opening

Livia sets two folders on your desk. The thinner one is for the director's post at Katanaí. Mertens sits back while she opens it.

> **Livia Harvan:** "Let’s start with the director. The board’s gone through the applications, and I’ve got the department vacancies here for afterwards. Once you sign, the appointments take effect as soon as the board publishes them."

> `[if: flag.opp_price_1 == 1]` **Caio Mertens:** "Odel has sent a candidate for the director's post. The board says he meets the requirements. You can also take someone from the board's independent shortlist."

> `[if: flag.opp_price_1 == 1 && flag.port_require_qualifications]` **Livia Harvan:** "You asked me to have the qualifications checked. The harbourmaster signed off on the engineering record. I kept the reference from the party in a separate sleeve."

> `[if: flag.opp_price_1 == 2]` **Livia Harvan:** "You asked the board to consider the party's department nominees on merit. Their names are in this folder. The director's list came from the board."

> `[if: flag.opp_price_1 == 4]` **Livia Harvan:** "Odel's nominations are on hold until the budget talks. If you want to fill the director's post today, the board has its shortlist ready."

1. **"Use the independent shortlist."** `[flag: port_appointed = merit]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "I'll send the decision to the board. It can prepare the appointment notice for its candidate."
2. **"Appoint the qualified OPP nominee."** `[show if: flag.opp_price_1 == 1]` `[flag: port_appointed = opp]` `[flag: nominee.opp_port = accepted]` `[opp opinion_rv +2]` `→ staff`
   ↳ Livia marks Álvaro Neri's name on the decision sheet for the board. Mertens takes the second copy.
   ↳ > **Caio Mertens:** "I'll send Odel the appointment notice and ask what he can support when he sees the budget."
3. **"Keep the acting director."** `[flag: port_appointed = acting]` `[if: flag.asked.nominee_opp_port]` `[flag: nominee.opp_port = refused]` `→ staff`
   ↳ > **Livia Harvan:** "I’ll let the board know. The acting director can carry on for now."
4. **"Who is Odel's candidate?"** `[show if: flag.opp_price_1 == 1]` `[once]` `[flag: asked.nominee_opp_port = true]` `→ opening`
   ↳ > **Caio Mertens:** "Álvaro Neri. Harbour engineer, eighteen years at Katanaí. When the east quay subsided he kept two berths working while they rebuilt the wall. Ask any pilot who was there."
   ↳ > **Caio Mertens:** "The director signs off on berth assignments and the rota. He'll also sign future appointments to the departments once the board has cleared them. Odel would like to know whose desk they will cross."
   ↳ > **Livia Harvan:** "I worked with Neri on Melissa Matel's campaign. He kept the books. Every receipt was there when I asked for it. Several of the people he paid on the campaign are on Odel's list for the departments. He'd be signing their appointments if the board clears them and you confirm them."
5. **"The post is the OPP's. Ask Odel for a second name."** `[show if: flag.opp_price_1 == 1 && flag.asked.nominee_opp_port]` `[flag: port_appointed = opp]` `[flag: nominee.opp_port = other_name]` `[opp opinion +1]` `→ staff`
   ↳ Mertens puts Odel's letter back in its envelope.
   ↳ > **Caio Mertens:** "I'll ask him for a second name. The board will have to check that person's record before there's a notice to send."

## staff

`[if: flag.opp_price_1 != 1 && flag.opp_price_1 != 2]` `→ record`

Livia opens the thicker folder. Some of the applications have been returned with a slip attached.

> **Livia Harvan:** "The board has cleared the first group of department candidates. The rest are missing proof of experience. You can confirm the candidates who cleared review today. The board can keep the existing officers in place while it waits for the other records."

1. **"Confirm the department candidates who cleared review."** `[flag: port_staff_decision = confirmed]` `→ record`
   ↳ The board publishes the approved appointments and gives the remaining candidates the reasons their files stayed open.
2. **"Hold the department appointments for now."** `[flag: port_staff_decision = held]` `→ record`
   ↳ Mertens takes a copy of the hold notice. The board keeps the current officers at their desks.

## record

`[if: !flag.promised_integrity || (flag.port_appointed == 'acting' && flag.port_staff_decision != 'confirmed')]` `→ END`

> **Livia Harvan:** "The press asked how we applied your promise on merit. As the board issues appointment notices, it can publish the reasons alongside them. It can also keep the assessments in the register for anyone who wants to inspect them."

1. **"Publish the board's reasons with the appointments."** `[flag: port_assessment_public = true]` `→ END`
   ↳ Livia marks the criteria and qualifications for release with each appointment notice.
2. **"Keep the board's assessment in its register."** `→ END`
   ↳ The board leaves the reasons available for inspection under its ordinary procedure.
