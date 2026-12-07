---
id: party-fff-centre
title: "The Room at the Community Centre"
kind: briefing
location: vila-tamarin
required: false
when: "flag.first_budget_signed && (flag.budget.health != 'cut' || flag.centre_audit_substantiated || flag.promised_tabernacle_visit || opinion.fff >= 0)"
background: community-kitchen
portraits: [muul, salgado, livia]
chapter: 4
turn: 2
---

⚙️ The new churches ask for their share (religion dossier; merged plan 4.2). Pastor Kerner Muul leads the Faith and Family Front's bench; he wants public money for the Tabernacle's centres and a line in the next agreement that he can read to his senators. The volunteer wants the room until three. Livia counts what the bench is worth. Chapter question: which rules will you change, and for whom? Here the rule is who may be paid by the state to feed people, and whether a party's vote buys it.
⚙️ Earlier decisions answered for, by Muul: the Archbishop's lunch at 3.1 (`holy_visit == 'state'`: the Republic receives one church; `communion_kitchens` = offered / state: the parishes in the municipal registers, or Lara's sentence that feeding people is the state's work), the first budget (`initiative.transfers`), and by Salgado the audit (`centre_audit_substantiated`). The Communion's proposal is brought by the Archbishop's vicar. The gate is wide so that a health cut does not close the arc: Muul comes when the hall was promised a visit or the Front is not hostile.
⚙️ Decisions and who answers. The grant (`centre_grant_request` municipal / costed / existing; `costed` is collected by the Front at 7.1, `existing` costs Muul's good will). The Communion's two kitchens (`communion_service_decision` 1 approved / 2 municipal / 3 returned): approving them before the Tabernacle's centres costs the Front's opinion, and Muul says so. The Front's price for its votes: `fff_bill_position` submitted / revise / separate, and one fact for the deal, `fff_deal` = grant (the costed grant written into the agreement) / open_rules (a programme any provider may use; `muul_bridge_possible`: Muul can defend it against Baal at 6.2). Read by the donations clause (5.3), Pastor Baal's offer (6.2), the endorsement (8.1). Compass: writing a grant for one church's centres into the legislative agreement +1 RELIG; paying the parishes' kitchens +1 RELIG; leaving meals with the municipality, and keeping the grant and the bill separate, -1 RELIG; open rules for any provider move nothing.

## opening

The community centre lends its front room to the Tabernacle three afternoons a week. When you arrive, two volunteers are clearing the tables after lunch. One keeps a plate covered for a man who has gone to collect his daughter.

Pastor Kerner Muul is waiting near the office door. He asks a volunteer whether they can use the room for another twenty minutes. She introduces herself as Joana Reis and checks a calendar pinned beside the door.

> **Joana Reis:** "Until three. After that the children have it."

Muul takes a chair beside the window. Joana sits at the other end of the table with last month's meal record.

> **Kerner Muul:** "We asked the municipality for a grant in January. They told us to apply again after the budget. Our senators would like to know whether the next agreement will include centres like this."

> `[if: flag.holy_visit == 'state']` **Kerner Muul:** "The Republic will receive the Holy Father as its guest. My people read that in the newspaper. They ask whether the Republic receives only one church."

> `[if: flag.communion_kitchens == 'offered']` **Kerner Muul:** "You told the Archbishop his parishes could apply to the municipality for payment by the plate. This hall feeds more people than most parishes. We ask for the same register. I brought our figures."

> `[if: flag.communion_kitchens == 'state']` **Kerner Muul:** "I am told you said to the Archbishop that feeding people is the state's work. This room has not seen the state at lunchtime. I would like to hear the sentence myself."

> **Lara Vento:** "Who decides who can use the service?"

> **Joana Reis:** "Anyone can eat here. Usually we run out around half past one. The names in this book are people we've agreed to deliver to."

`[if: (flag.initiative.transfers || flag.communion_kitchens_offered) && !flag.communion_service_proposal_ready] [flag: communion_service_proposal_ready = true] [flag: communion_service_authorized = true] [flag: communion_service_appropriated = true]` The municipal clerk sets aside a second appointment for the Communion. Its proposal has a schedule, the open-access rules, a reporting form and the council's signed funding authorization for two kitchens.

> **Kerner Muul:** "We have the meal figures, the application and a proposal from our bench. Which do you want to discuss first?"

-> centre-hub

## centre-hub

1. **"Review the centre's grant application."** `[once]` `-> application`
2. **"Review the records Justice can share."** `[show if: flag.centre_audit_substantiated]` `[once]` `-> records`
3. **"Consider the Communion's service proposal."** `[show if: flag.communion_service_proposal_ready]` `[once]` `-> service`
4. **"Discuss the FFF's legislative proposal."** `[show if: seats.fff > 0 && (!flag.communion_service_proposal_ready || flag.communion_service_decision == 1 || flag.communion_service_decision == 2)]` `[once]` `-> fff`
5. **"Finish the meeting."** `-> finish`

## application

1. **"Ask the municipality to decide the application under its current rules."** `[flag: centre_grant_request = municipal]` `-> centre-hub`
   ↳ The clerk gives the current eligibility form and the date of the next review.
2. **"Bring me a costed programme open to eligible providers."** `[flag: centre_grant_request = costed]` `-> centre-hub`
   ↳ Livia asks the municipality to estimate the amount, number of centres and staffing needed.
3. **"Keep the current funding process."** `[flag: centre_grant_request = existing]` `[fff opinion -1]` `-> centre-hub`
   ↳ Muul takes the application back.

## records

The Justice minister joins the table with the documents the audit office can release. The same kitchen-supply invoice appears on two paid municipal vouchers. The bank confirms both transfers. The auditor still needs the signed dispatch sheet to establish who released the second payment.

> **Renata Salgado:** "The council can review the duplicate payment. Keep the new service application with the grants office. It has its own record and its own decision."

1. **"Refer the documented question to the proper authority."** `[flag: centre_audit_referral = referred]` `-> centre-hub`
   ↳ The minister sends the records the authority may lawfully receive and lists any material withheld under the rules.
2. **"Ask for the missing records before referring it."** `[flag: centre_audit_referral = evidence_requested]` `-> centre-hub`
   ↳ The minister requests the listed records and gives Lara the next review date.
3. **"Do not make a referral now."** `[flag: centre_audit_referral = none]` `-> centre-hub`
   ↳ The minister records that no referral was authorized.

## service

At the separate appointment, the Archbishop's vicar lays out a list of kitchens already serving meals. Two sites can take a delivery this month; the other two need equipment first. The schedule names the receiving municipality and the reporting form.

> **Representative:** "These are the places we can serve now. The other kitchens need equipment. The agreement says who can apply and how the municipality will check the deliveries."

1. **"Approve the eligible service agreement on these terms."** `[show if: flag.communion_service_authorized && flag.communion_service_appropriated]` `[flag: communion_service_decision = 1]` `[flag: communion_service_scope = two_kitchens]` `[communion opinion +1]` `[fff opinion -2]` `[+1 RELIG]` `-> centre-hub`
   ↳ The municipality issues the start notice for the two approved sites under its own meal-services appropriation.
   ↳ > **Kerner Muul:** "So the Archbishop's kitchens open before ours have a form to fill. I will tell my bench what I saw."
2. **"Return the proposal for revised terms."** `[flag: communion_service_decision = 3]` `-> centre-hub`
   ↳ The representative takes the marked copy.
3. **"Leave meal delivery with the municipality."** `[flag: communion_service_decision = 2]` `[communion opinion -1]` `[-1 RELIG]` `-> centre-hub`
   ↳ The representative closes the proposal folder. Existing public services continue under their current authority.

## fff

Muul puts the meal record aside and opens the FFF proposal. It names the grant and the clauses the party wants included in the next agreement.

> **Kerner Muul:** "If our members are to support the bill, they'll ask which part of this proposal you're prepared to accept."

> **Kerner Muul:** "Two units from the next services appropriation for municipal meal centres. Applicants would need to admit anyone and file a monthly register of meals served."

1. **"Put the costed grant in the legislative agreement."** `[flag: fff_bill_position = submitted]` `[flag: fff_negotiating_relationship = true]` `[flag: fff_deal = grant]` `[+1 RELIG]` `-> centre-hub`
   ↳ Muul takes the text to his bench. He says he can report its decision after the senators have read the bill.
2. **"Bring back a programme any eligible provider can use."** `[flag: fff_bill_position = revise]` `[flag: fff_negotiating_relationship = true]` `[flag: fff_deal = open_rules]` `[flag: muul_bridge_possible = true]` `-> centre-hub`
   ↳ Muul asks whether the municipalities can administer it and which appropriation would pay for it.
3. **"Keep the grant and the bill separate."** `[flag: fff_bill_position = separate]` `[fff opinion -1]` `[-1 RELIG]` `-> centre-hub`
   ↳ Muul takes his proposal back to the FFF. The centre can still apply under the public funding process.

## finish

`[if: !flag.communion_service_decision]` The volunteer puts the municipal application back in her folder. Muul takes the party proposal with him.

1. **"Thank you. I'll review the documents we discussed."**
2. **"Let's finish here."**
   ↳ The volunteers clear the table for the children's session.

-> END
