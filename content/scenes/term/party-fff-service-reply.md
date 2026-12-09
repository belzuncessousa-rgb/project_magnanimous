---
id: party-fff-service-reply
title: "The Revised Kitchen Schedule"
kind: briefing
location: capital
required: false
when: "flag.communion_service_decision == 3 && flag.communion_service_revised_ready"
background: president-office
portraits: [muul]
openingCast: []
chapter: 5
turn: 1
---

## opening

The Archbishop's vicar has brought the schedule you sent back. The council has signed for six weeks and one paid coordinator at the market kitchen. He shows you the register the coordinator would return each week.

> **Representative:** "We can serve anyone who comes to the market kitchen once the council issues the notice. The second kitchen stays on the municipality's schedule while it checks the deliveries."

1. **"Approve the revised agreement under the council's authorization."** `[flag: communion_service_decision = 1]` `[flag: communion_service_scope = market_kitchen]` `-> legislative`
   ↳ The municipality issues the start notice for the market kitchen.
2. **"Leave meal delivery with the municipality."** `[flag: communion_service_decision = 2]` `-> legislative`
   ↳ The vicar takes the proposed schedule back. Both kitchens stay under the municipality's current instructions.
3. **"Keep this under review."** `-> close`
   ↳ The schedule stays in the file. The council can keep both kitchens on their current rota while it waits.

## legislative

Once the vicar has gone, Muul takes his seat with the FFF's proposal. He leaves the revised Communion schedule with the municipal papers. `[room: muul]`

> `[if: flag.communion_service_decision == 1]` **Kerner Muul:** "The market kitchen's got its notice. Joana's going to ask me how much longer our centres have to wait. Have you had a chance to look at our application?"

> `[if: flag.communion_service_decision == 2]` **Kerner Muul:** "The kitchens will stay with the municipality. The centres have a separate request I'd still like my bench to hear."

> **Kerner Muul:** "We propose two units in the next services appropriation for meal centres. The centres would admit anyone and file the meal register once a month."

1. **"Put the costed grant in the legislative agreement."** `[show if: seats.fff > 0]` `[flag: fff_bill_position = submitted]` `[flag: fff_negotiating_relationship = true]` `[flag: fff_deal = grant]` `[+1 RELIG]` `-> close`
   ↳ Muul folds the grant proposal inside his copy of the bill. "I'll ask them to read both. They can at least do me the courtesy of reading the page our people wrote."
2. **"Bring back a programme any eligible provider can use."** `[show if: seats.fff > 0]` `[flag: fff_bill_position = revise]` `[flag: fff_negotiating_relationship = true]` `[flag: fff_deal = open_rules]` `[flag: muul_bridge_possible = true]` `-> close`
   ↳ Muul makes a note to ask the municipalities what they would need to administer a grant under the same rules for every applicant.
3. **"Keep the grant and the bill separate."** `[flag: fff_bill_position = separate]` `[fff opinion -1]` `[-1 RELIG]` `-> close`
   ↳ Muul takes the legislative paper back. He says he'll contact the municipal grants office about the centres separately.

## close

-> END
