---
id: party-fff-service-reply
title: "The Revised Kitchen Schedule"
kind: briefing
location: capital
required: false
when: "flag.communion_service_decision == 3 && (flag.communion_service_revised_ready || flag.communion_service_authorized && flag.communion_service_appropriated)"
background: president-office
portraits: [muul]
chapter: 5
turn: 1
---

## opening

The Communion representative has brought a new schedule and a signed municipal allocation. The revised agreement covers one kitchen until the delivery checks are complete. The funding covers six weeks with one paid coordinator. The kitchen will serve anyone who comes, and the coordinator must send the municipality a weekly delivery register.

> **Representative:** "We can start at the market kitchen this month. The second kitchen remains with the municipality."

1. **"Approve the revised agreement under the council's authorization."** `[flag: communion_service_decision = 1]` `-> legislative`
   ↳ The municipality issues the start notice for the market kitchen.
2. **"Leave meal delivery with the municipality."** `[flag: communion_service_decision = 2]` `-> legislative`
   ↳ The representative takes the schedule away.
3. **"Keep this under review."** `-> close`

## legislative

At the end of the next cabinet meeting, Muul brings the FFF proposal. It calls for two units in the next services appropriation for municipal meal centres. Applicants would need to admit anyone and file a monthly register of meals served.

1. **"Put the costed grant in the legislative agreement."** `[show if: seats.fff > 0]` `[flag: fff_bill_position = submitted]` `[flag: fff_negotiating_relationship = true]` `-> close`
   ↳ Muul takes the text to his bench. He says he can report its decision after the senators have read the bill.
2. **"Bring back a programme any eligible provider can use."** `[show if: seats.fff > 0]` `[flag: fff_bill_position = revise]` `[flag: fff_negotiating_relationship = true]` `-> close`
   ↳ Muul asks whether the municipalities can administer it and which appropriation would pay for it.
3. **"Keep the grant and the bill separate."** `[flag: fff_bill_position = separate]` `-> close`

## close

-> END
