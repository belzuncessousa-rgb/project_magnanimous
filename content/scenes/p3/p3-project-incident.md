---
id: p3-project-incident
title: An Accident on the Works
kind: briefing
location: capital
token: project
portraits: [marne, salgado]
background: planning-model-room
chapter: 4
turn: 1
scheduled: true
when: "flag.project1_awarded"
---

⚙️ Great-project follow-up (DECISIONS: incidents that add or save cost; projects never fail). One incident per project, routed by great_project. The choice weighs speed, cost, blame and corruption.
⚙️ Chapter question: which rules will you change, and for whom? Here the rule is who may collect on a public work: the state, the contractor, or the men on the river. Marne wants to build and counts weeks; Salgado wants a file that will stand. Earlier decisions answered for: the builder chosen at 3.1 (`contractor`: the national consortium offers the "local arrangement" and saved on the trench), the line on the cartels (`cartel_accommodation == 2`, an explicit calm made at 3.3: the machines are not burned, Marne finds the contractor already paying), and for the sewer the street Lara came from. Who answers later: the river mayor and the case lists for the toll (`cartel_toll` lowers the mine's export yield and feeds the dominance meter; a hidden toll costs nothing at the ballot unless exposed); Marco and the port for the post in the periphery (`periphery_security = true`, `periphery_post` = police / community: a term of the strike meter and of the dominance meter; the sanitation works of round two offer the post again at 6.3). Compass: police on the road or on the line +1 FORCE; paying the toll, or ending an arrangement by leaving the road -1 FORCE / stopping it +1 FORCE; the post run with the neighbourhood -1 FORCE. Marks are on the options that are not the measured default.

## opening

Marne asks you to come to the Ministry of Planning. The Justice minister is waiting with him at the model table. Marne moves an estimate aside and opens the report from the site.

1. **Hear what happened** `[show if: flag.project1_awarded == 1 && flag.cartel_accommodation != 2]` `→ mine`
2. **Hear what happened** `[show if: flag.project1_awarded == 1 && flag.cartel_accommodation == 2]` `→ mine-toll`
3. **Hear what happened** `[show if: flag.project1_awarded == 4]` `→ rail`
4. **Hear what happened** `[show if: flag.project1_awarded == 6]` `→ sewer`
5. **Hear what happened** `[show if: !(flag.project1_awarded == 1 || flag.project1_awarded == 4 || flag.project1_awarded == 6)]` `→ none`

## mine

> **Tobias Marne:** "Armed men burned two of the road crew's machines below the Tauá Hills on Saturday night. Nobody was hurt. The crew stopped work on that stretch and asked for police protection."

> `[if: flag.taua_award_scope == 'road']` **Tobias Marne:** "This is the survey road in the signed order. The landing is in the same order. The yard is still outside it."

> `[if: flag.taua_award_scope == 'yard']` **Tobias Marne:** "The crew was on the approach to the cleared yard. The road to the third landing is outside the order."

> `[if: flag.taua_award_scope == 'full']` **Tobias Marne:** "This is the approach to the full yard you signed for. Any new instructions we give the crew need to stay inside the work order."

> `[if: flag.project.1 == 'operating']` **Tobias Marne:** "The site office is checking what this means for current shipments. The report only confirms that work stopped on the road."

> **Renata Salgado:** "The district office suspects the Red Tree. The report gives us enough to send investigators and talk to the crew. It gives us no finding yet on who set the fire."

⚙️ The forced consent comes back (Claude, review round 2 B44; the note in `term-award-1-1` promises it). When the full yard was signed over the two councils that had refused (`ibira_consent_breach`), Iracema Tuyú's councils have closed the survey road themselves: the crew cannot reach the burned machines without crossing their chain. Must convey that this is the councils and not the Red Tree, and that a police escort now crosses people who said no. Sending the police over the chain costs Ibira; the Ibira stop of the campaign (8.2) reads the same flag.

> `[if: flag.ibira_consent_breach]` **Tobias Marne:** "Iracema Tuyú sent a separate report. The two councils that objected to the full yard put a chain across the survey track. They want the work on the yard to stop. Their chain is between the crew and the machines."

> `[if: flag.ibira_consent_breach]` **Renata Salgado:** "The councils have put their names to that closure. Send an escort right through and you're directing the police to cross their line as well as protect the crew."

1. **"Federal police on the road, as long as it takes."** `[cost: 10 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `[flag: project_progress += 1]` `[flag: road_protected = true]` `[+1 FORCE]` `[if: flag.ibira_consent_breach]` `[approval -3 @ ibira]` `[if: flag.ibira_consent_breach]` `[indigenous opinion -2]`
   ↳ > **Renata Salgado:** "I'll arrange for federal police to go up next week. I'll have the district copy the instructions to the site and the councils."
2. **"Pause the road until we have a plan for the river."** `[flag: project_delayed = true]` `[marne loyalty -1]`
   ↳ > **Tobias Marne:** "I'll take the road work off the schedule and tell the crew. The estimate will have to allow for putting the surface back in order when we can return."
3. **"Ask the contractor to come to an arrangement locally."** `[show if: flag.contractor == 1]` `[flag: project_progress += 1]` `[flag: corruption += 1]` `[cartels opinion +1]` `[flag: cartel_toll = true]` `[flag: voice += 1]` `[-1 FORCE]`
   ↳ Marne pauses over the file, then folds the contractor's report back into it.
   ↳ > **Tobias Marne:** "The consortium has already asked to handle the payments locally. I'll tell them to take it up themselves. You should expect those payments to show up in what it costs to move the ore."

→ close

## mine-toll

⚙️ The mine under an explicit calm with the cartels (`cartel_accommodation == 2`): nothing is burned. Marne reports, uneasily, that the contractor's trucks pass because somebody is paid. Lara either lets the toll stand or stops it, which ends the calm (`cartel_accommodation = 1`) and provokes the Red Tree.

> **Tobias Marne:** "The Tauá contractor reported no damage to its road equipment. It also sent a bill under 'security' that I couldn't match to anything in the order."

> **Renata Salgado:** "The contractor pays a fee at the second bridge. The records point to the Red Tree. These payments have gone on under the understanding we reached about the river."

> `[if: flag.taua_award_scope == 'road']` **Tobias Marne:** "We signed for the survey road and landing. This is a charge on the crew's supplies now. The loading yard will need a separate decision."

> `[if: flag.taua_award_scope == 'yard']` **Tobias Marne:** "The charge is on deliveries to the cleared yard. The order leaves out the third landing's road."

> `[if: flag.ibira_consent_breach]` **Tobias Marne:** "Tuyú also wrote about the councils' objections to the full yard. She asked for an answer to their letters. The contractor's payments do nothing to settle those objections."

1. **"Leave it. The road is being built."** `[flag: cartel_toll = true]` `[flag: project_progress += 1]` `[flag: corruption += 1]` `[cartels opinion +1]` `[flag: voice += 1]` `[-1 FORCE]`
   ↳ > **Renata Salgado:** "Then the contractor will go on paying it. I'll keep a copy of the accounts with the report."
2. **"Stop the payments. Federal police at the second bridge."** `[cost: 10 FC]` `[flag: cartel_accommodation = 1]` `[flag: cartels_provoked = true]` `[flag: road_protected = true]` `[cartels opinion -2]` `[cartels suspicion +10]` `[salgado loyalty +1]` `[flag: path_hold += 1]` `[+1 FORCE]`
   ↳ > **Renata Salgado:** "I'll tell the contractor to stop and arrange for police protection. The Red Tree is likely to treat it as the end of our understanding. I'll let Intelligence know tonight."

→ close

## rail

> **Tobias Marne:** "A crane collapsed at the bridge works on Thursday. Two workers were killed. Work stopped at the site. The union has asked for the inspection record."

> `[if: flag.project.4 == 'operating']` **Tobias Marne:** "The freight yard has opened. The operator is checking whether any scheduled loads are affected. The stoppage the union reported is at the bridge works."

> `[if: flag.project.4 != 'operating']` **Tobias Marne:** "The junction is still being built. The site office can't give us an opening date until it knows when work on the bridge can resume."

The Justice minister sets a copy of the union's letter beside the site report. The families have asked when they can collect the men's belongings. One of them has drawn a little plan of the changing room in the margin and marked the two lockers.

> **Tobias Marne:** "Their delegate wrote, 'Tell the night shift when you'll post the inspection report. They hear everything a day later.'"

> **Renata Salgado:** "The inspection register has no entry for that crane in the past year. The contractor says there was a check and is sending its paperwork. We need to compare the records before we say what caused the collapse."

1. **"A full investigation. Work stops at that site until it's finished."** `[unions opinion +2]` `[salgado loyalty +1]` `[flag: project_delayed = true]` `[flag: path_hold += 1]` `[flag: works_incident_response = inquiry]`
   ↳ > **Tobias Marne:** "I'll keep the bridge site closed for the investigation. I'll tell the union who can speak to the families and revise the estimate when the inspectors report."
2. **"Compensate the families and restart quickly, with new inspections."** `[cost: 10 FC]` `[unions opinion +1]` `[flag: project_progress += 1]` `[flag: works_incident_response = compensation]`
   ↳ > **Renata Salgado:** "I'll have the payment office contact both families. The crew can return once the replacement equipment has been checked. The original inspection record still belongs in the case."
3. **"Blame the contractor publicly and change contractor on that section."** `[show if: flag.contractor == 1]` `[opp opinion -1]` `[marne loyalty -2]` `[approval +2 @ tapira]` `[flag: path_harden += 1]` `[flag: works_incident_response = replacement]`
   ↳ > **Tobias Marne:** "I'll tell the firms we're taking that section out of their hands. Odel knows the directors. He'll ask what we can already establish from the records."

→ close

## sewer

> **Tobias Marne:** "A trench wall collapsed on the Tamarin sewer works on Tuesday night. Three houses were damaged. The city says nobody was hurt."

> `[if: flag.sanitation_first_service == 'upper_lane']` **Tobias Marne:** "The trench is on the upper-lane section we signed. The damage report lists three addresses near your mother's street."

> `[if: flag.sanitation_first_service != 'upper_lane']` **Tobias Marne:** "The trench is on the lower-blocks section. The city's engineer has the addresses and has asked where to direct the families in the meantime."

> `[if: flag.project.6 == 'operating']` **Tobias Marne:** "The first connections are in use. The city is checking which of those houses can keep using the line while repairs go on."

> `[if: flag.project.6 != 'operating']` **Tobias Marne:** "The first connections still have to pass their tests. The city is asking about where those families will stay before it asks about an opening date."

> **Renata Salgado:** "The city's inspector says the support on that section didn't meet the plan. I'm asking the contractor for the work sheets."

Marne points to a line at the foot of the city engineer's report. The engineer is asking who will pay for temporary accommodation while the walls are checked.

1. **"Rebuild the houses at the contractor's cost, and audit every trench on the line."** `[salgado loyalty +1]` `[approval +2 @ ibicui]` `[flag: project_delayed = true]` `[flag: path_hold += 1]` `[flag: works_incident_response = audit]`
   ↳ `[if: flag.contractor == 1 || flag.contractor == 2]` > **Renata Salgado:** "I'll send Corvel the repair bill and ask the inspectors to check the rest of the line. Keep the city's report. We may have to defend the claim."
   ↳ `[if: !(flag.contractor == 1 || flag.contractor == 2)]` > **Renata Salgado:** "I'll send the bill to the company responsible for that section. The city's engineer can show the audit team which stretches have already been inspected."
2. **"The government pays for the houses now. We'll argue with the contractor later."** `[cost: 10 FC]` `[approval +3 @ ibicui]` `[flag: project_progress += 1]` `[flag: works_incident_response = advance]`
   ↳ > **Tobias Marne:** "I'll get the city the money for the repairs. Its engineer can give the families a date once the walls have been checked."
3. **"Keep it quiet. Repair the houses and keep working."** `[flag: project_progress += 1]` `[flag: corruption += 1]` `[flag: trench_hushed = true]` `[flag: voice += 1]` `[flag: works_incident_response = hushed]`
   ↳ > **Renata Salgado:** "I'll send the address list to the repairs office. If the city is asked for the damage report, it will still have its own copy."

→ sewer-post

## sewer-post | The Line at Night

⚙️ The periphery post (cartels dossier; one fact, one flag: `periphery_security = true`, who runs it `periphery_post` = police / community). The crews on the sewer line pay a night fee to the Blue Piranhas, as the buses do. Salgado offers a police escort and a post that stays; Marne passes on what the neighbourhood association asks, which is Marco's: an office of their own, lit and staffed, with a telephone to the police. Declining is an answer: the fee goes on and the works go on. The same question returns with the sanitation works of round two (6.3) if it is not settled here.

> **Tobias Marne:** "The city also sent a complaint from the night crews. They've been paying to work near the bus terminal. The drivers say they've been asked for money as well."

> **Renata Salgado:** "Justice has linked the demands to the Blue Piranhas. For 5.0 we can pay for police protection during the works and keep a post there afterward."

> **Tobias Marne:** "The neighbourhood association sent its own proposal. Marco Prestes signed the letter. They want an office residents can keep open at night, with a light and a phone to reach the police. The estimate is 5.0 as well."

1. **"Not now. Finish the trench first."**
   ↳ > **Tobias Marne:** "I'll tell the city to keep working on the repairs. The crews say they'll keep paying while they have nowhere to take their complaint."
2. **"A police escort, and a post that stays."** `[cost: 5 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = police]` `[cartels capacity_rv -2]` `[salgado loyalty +1]` `[+1 FORCE]`
   ↳ > **Renata Salgado:** "I'll ask the police to keep a post after the crews leave. The city can tell us if the demands start up on the next street."
3. **"Give the association its office, and the telephone."** `[cost: 5 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = community]` `[cartels capacity_rv -1]` `[marco loyalty +1]` `[unions opinion +1]` `[-1 FORCE]`
   ↳ > **Tobias Marne:** "I'll put the telephone and light in the site estimate. We'll ask the association who can staff the office and give those people a contact at the city."

→ close

## none

> **Tobias Marne:** "The site office rang back while you were on your way over. They had the wrong job on the report. As far as we know, everything's all right on our site. I'll keep the inspections as planned."

→ close

## close

1. **Thank them** `[flag: seen_project_incident = true]`

→ extra

## extra | The Other File

⚙️ The extra order of round 1 (author's direction D4: a min-max player may take more than one Great Project per round when money is left, even at the cost of ministry projects). Hosted here because Marne is already at the model table with the first order on site; no new meeting. One more work order. It gives its full outputs once open (the author's expectation; the quarter rate of the balance pass is gone). Its limit is its cost: twice the works' price (`extraOrderPrice` in src/core/control.ts), in cash, whoever runs it afterwards, and only from money the Treasury did not borrow (`debt_borrowed` hides the page). Must convey: this is the President choosing a second site over what the departments could have done with the money. Marne states the price rule in one line and does not recommend. The first answer keeps the money and changes nothing.

`[if: flag.project3_awarded || flag.debt_borrowed || !((!flag.project.1 && resource.FC >= 122) || (!flag.project.4 && resource.FC >= 130) || (!flag.project.6 && resource.FC >= 68))]` `→ END`

Marne puts the incident report aside. Under it is a sheet from Treasury showing the capital still available.

> **Tobias Marne:** "Fontes says we can still pay for another order out of cash we already have. There would be no new borrowing. If you use it here, the departments will have that much less for their own work."

> **Tobias Marne:** "We priced one order at a time in January. To take on another now, I'd have to staff two sites, and the Treasury would pay twice the first estimate, in full at signature. The choice of operator changes who runs it and who gets the receipts after it opens."

1. **"Keep the rest in the Treasury."** `→ END`
   ↳ > **Tobias Marne:** "I'll leave the appraisals on file and tell Fontes the balance is still available."
2. **"Order the Tauá mine as well, on the cleared yard."** `[show if: !flag.project.1 && resource.FC >= 122]` `[cost: 122 FC]` `[flag: project3_awarded = 1]` `[flag: taua_award_scope = yard]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll put the cleared yard on the order. Any approach outside the cleared parcel stays off the plan."
3. **"Order the railway as well."** `[show if: !flag.project.4 && resource.FC >= 130]` `[cost: 130 FC]` `[flag: project3_awarded = 4]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll put the first junction in the order. The office needs the loading terms before it can give the growers a service date."
4. **"Order the sanitation works as well."** `[show if: !flag.project.6 && resource.FC >= 68]` `[cost: 68 FC]` `[flag: project3_awarded = 6]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll bring the survey of the first blocks into the order. The city can tell residents which streets it covers once it's signed."

## extra-operator | Who Runs the Second Order

⚙️ Who runs the extra order when it opens (`control.project3`), as at the award: a state company +2 ECON, a private operator -2 ECON, a partnership none. The Treasury has already paid the whole price; the form decides who keeps the income and how much the country gets out of it (TUNING.control.project). Marne reads the three lines; he does not recommend.

> **Tobias Marne:** "The Treasury bears the full cost whichever operator you choose. A state company pays its earnings to us. With a partnership we share the receipts. A concession leaves the earnings with the operator. I'd expect an operator on a concession to handle more business sooner."

1. **"A state company runs it."** `[flag: control.project3 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll name the state company on the order. It will need an operating budget when the first phase is ready."
2. **"A partnership runs it."** `[flag: control.project3 = mixed]`
   ↳ > **Tobias Marne:** "I'll ask the contract office to prepare the operating partnership and the terms for sharing receipts."
3. **"A private operator runs it."** `[flag: control.project3 = private]` `[-2 ECON]`
   ↳ > **Tobias Marne:** "I'll send the operating terms to the contract office. The operator will take the receipts from service once it opens."

Marne brings the order back across the table for your signature.

→ END
