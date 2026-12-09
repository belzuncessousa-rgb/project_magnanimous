---
id: term-project-works-second
title: The Second Works
kind: briefing
location: capital
token: project
required: false
scheduled: true
when: "flag.project2_awarded >= 1"
portraits: [marne, salgado, kaval]
openingCast: [marne]
background: planning-model-room
chapter: 6
turn: 3
---

⚙️ The second project meets the country (great-projects dossier D; merged plan 6.3). Same pattern as `p3-project-incident` at 4.1: one incident per round-two project, told by Marne in the model room, three answers each. Works are messy; nothing collapses, and a Great Project never fails: the worst case is a late or dirtier opening. The second works are short, so on most routes the project is opening as this is reported. Marne wants to build and wants the problem off his table by Friday. The sanitation variant offers the periphery post, the same two flags as the sewer branch of 4.1, so that a president who chose sanitation second can still pair it with security (combination 6+security).
⚙️ Earlier decisions answered for: the second award and who runs it (`project2_awarded`, `control.project2`); the site visit of 6.1, whose people come back with the problem (`hub_partner`, `water_keys`, `contractor`); the line taken with the cartels (`cartel_line`) on the mine road and the river; the Tarev stance on the hub's supply route.
⚙️ Decisions, one per project, first option always the cautious one (stop, check, lose a few weeks: `project_delayed_r2`). Paying is money now. The quiet deal is the corruption road used as a tool (`corruption`, and `cartel_toll` on the mine road and the river: a toll lowers export yield and is an input of the dominance meter). Sanitation: `periphery_security = true` with `periphery_post` = police (+1 FORCE) / community. Who answers later: Marco at the kitchen for the post (6.3 or 7.1), the foreman at the delivery (7.3, `term-delivery-late`), the case at 7.3 for a quiet deal, the Federation or Tarev at the creditor's visit for the hub's supplier (`hub_supplier`).

## opening

Marne has put the signed work order in the middle of the model table. Beside it is a report from the site, with the affected part of the plan marked in pencil.

> `[if: flag.project2_operating]` **Tobias Marne:** "The part already open has its own operating notice. I need an instruction for the next section. That's what this report covers."

> `[if: !flag.project2_operating]` **Tobias Marne:** "They’ve got your order, but the foreman’s waiting to hear what we’re going to do about this before he gives anyone a date."

`[if: flag.project2_awarded == 1]` `→ mine`

`[if: flag.project2_awarded == 2]` `→ campus`

`[if: flag.project2_awarded == 3]` `→ water`

`[if: flag.project2_awarded == 4]` `→ rail`

`[if: flag.project2_awarded == 5]` `→ river`

→ sanitation

## mine | The Yard Road

> **Tobias Marne:** "Drivers working out of the cleared yard say people at a landing are charging them to pass. The foreman sent the names he was given. His accounts show no charge approved for that landing."

> `[if: !flag.project2_operating]` **Tobias Marne:** "The lorries taking equipment to the yard are the ones affected. The first ore shipments still have to wait."

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften']` **Tobias Marne:** "We left that stretch of river to the district office. It has no one to check what people are collecting there."

1. **"Stop the lorries until the police have looked at that landing."** `[flag: works_second_response = mine_hold]` `[flag: project_delayed_r2 = true]` `[marne loyalty -1]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the foreman to hold those lorries. I'll ask the site office to tell the carriers and revise the dates after the police report."
2. **"Federal police on the road until the first shipments are out."** `[flag: works_second_response = mine_escort]` `[cost: 6 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `→ extra`
   ↳ > **Tobias Marne:** "6.0 covers police protection for the first shipments on that stretch. I'll have the district office tell the drivers when it can provide it."
3. **"Tell the operator to settle it locally."** `[flag: works_second_response = mine_toll]` `[flag: cartel_toll = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[cartels opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the operator it can put the payment in its transport accounts. Every load on that road will cost more."

## campus | The Customs Shed

> **Tobias Marne:** "The laboratory equipment has been at Katanaí customs for three weeks. The Federation has put the export licence under review. It has offered equivalent equipment through a supplier it has already approved. That comes with a separate price." `[room: kaval]`

> `[if: flag.hub_partner == 'veldmoor']` **Helena Kaval:** "The Academy placed the original order. Its staff have arranged the teaching around those benches. I asked them which classes could start with what we already have."

> `[if: flag.hub_partner == 'strawberry']` **Helena Kaval:** "Strawberry put us in touch with a broker in Tarev. The broker says he can find the machines. He hasn't shown me the supplier's papers."

1. **"We wait for the licence. The first intake starts on what we have."** `[flag: works_second_response = hub_wait]` `[flag: project_delayed_r2 = true]` `[kaval loyalty +1]` `→ extra`
   ↳ > **Helena Kaval:** "I'll have the rector publish which classes can use the existing benches. We can add the other lab sessions once we've got the licence and the equipment is installed."
2. **"Buy from the Federation's approved supplier."** `[flag: works_second_response = hub_approved]` `[cost: 5 FC]` `[flag: hub_supplier = federation]` `[federation relation +1]` `[-1 IDEN]` `→ extra`
   ↳ > **Tobias Marne:** "It's 5.0 more from the approved supplier. I'll ask for the delivery and installation dates before we put the additional sessions on the timetable."
3. **"Let the broker in Tarev find the machines."** `[flag: works_second_response = hub_broker]` `[flag: hub_supplier = tarev]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[federation relation -1]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the brokers to proceed. If customs asks for the missing supplier papers, Planning will have to answer for the order."

## water | The Colonel's Bend

> **Tobias Marne:** "The district engineer says the Almeida estate moved the stakes for the next length of pipe. On the estate's line it would run past their cattle tanks before reaching the town's cisterns. The engineer put the original marks back and has asked us which plan the crews should use." `[room: salgado]`

> `[if: flag.water_keys == 'estates']` **Tobias Marne:** "We gave the estates responsibility for the cisterns. Almeida says the same arrangement ought to cover where the pipe runs."

> `[if: flag.water_keys == 'municipal']` **Tobias Marne:** "The well-keepers' association sent photos of the stakes. Their letter asks whether the town's cisterns will fill before the cattle tanks do."

1. **"Send it to the Justice ministry. The works wait for the ruling."** `[flag: works_second_response = water_hearing]` `[flag: project_delayed_r2 = true]` `[salgado loyalty +1]` `[approval -1 @ mognagna]` `[flag: path_hold += 1]` `→ extra`
   ↳ > **Renata Salgado:** "I'll put the route before the district court. The crews should hold that section until there's a ruling. I'll ask the district to tell the town where it can still collect water."
2. **"Reroute around the estate. Pay for the extra kilometres."** `[flag: works_second_response = water_detour]` `[cost: 5 FC]` `→ extra`
   ↳ > **Tobias Marne:** "5.0 for four more kilometres of trench. I'll have the district check the clearance for the detour and revise the date for the town's connection."
3. **"Let the bend stand. The estate waters its cattle and the town gets the rest."** `[flag: works_second_response = water_estate]` `[flag: water_keys = estates]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[approval +1 @ mognagna]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the engineer to use the estate's line. The cattle tanks will draw from it before the town's cisterns. The district will need that on its copy."

## rail | The Level Crossing

> **Tobias Marne:** "A works train hit a cattle truck at a crossing outside the junction. The truck driver is in hospital. His family has asked who will cover the wages he was due this week. The union wants that section closed until the crossings are staffed."

1. **"Close the section until the crossings are guarded."** `[flag: works_second_response = rail_close]` `[flag: project_delayed_r2 = true]` `[unions opinion +2]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the site to hold that section. The growers using the crossing will need a road schedule while we arrange the guards."
2. **"Pay the family, hire the guards, and the trains run."** `[flag: works_second_response = rail_guards]` `[cost: 5 FC]` `[unions opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "I'll put the 5.0 against the compensation and crossings. The train can use that section again when the guards are in place."
3. **"The operator carries it. It was their train."** `[flag: works_second_response = rail_operator]` `[show if: flag.control.project2 == 'private' || flag.control.project2 == 'mixed']` `[unions opinion -1]` `[business opinion -1]` `→ extra`
   ↳ > **Tobias Marne:** "I’ll send the operator the claim today and make sure the family knows who’s handling it."

## river | The Landing at Santa Fé

> `[if: flag.ibira_landing == 'suspended']` **Tobias Marne:** "We left the disputed stretch alone after the access meeting. The contractor's report is from a different landing, at Santa Fé."

> `[if: flag.ibira_landing == 'revision']` **Tobias Marne:** "The contracts office has the request to redraw the path down to the water. Today's report comes from another landing, at Santa Fé."

> `[if: flag.ibira_landing == 'excluded']` **Tobias Marne:** "We left the disputed stretch out, as you asked. Santa Fé is on the part we can work."

> **Tobias Marne:** "At Santa Fé someone approached the dredging contractor with a charge for working at the landing. The district office says the demand came from the Blue Piranhas. The people who take the market boat asked the foreman whether he'll still open their stop."

> `[if: flag.cartel_line == 'pressure']` **Tobias Marne:** "The district office has been taking their cases to Justice. It wants this demand in the record before the contractor answers it."

1. **"Dredge the other landings first. That one waits."** `[flag: works_second_response = river_wait]` `[flag: project_delayed_r2 = true]` `→ extra`
   ↳ > **Tobias Marne:** "I'll keep Santa Fé off the dredger's next schedule and ask the port office to tell the people waiting for that stop. The other landings can keep their own schedules."
2. **"River police alongside the dredger."** `[flag: works_second_response = river_escort]` `[cost: 6 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `→ extra`
   ↳ > **Tobias Marne:** "6.0 for police protection. I'll tell the contractor to check with the river office before it gives Santa Fé a date."
3. **"The contractor pays what is asked. It is in their margin."** `[flag: works_second_response = river_toll]` `[flag: cartel_toll = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[cartels opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "I'll tell the contractor we're leaving the payment in its accounts. The people who demanded it will still be there when the regular boats come through."

## sanitation | The Pipe Yard

> **Tobias Marne:** "The works office is missing pipe from the Vila Tamarin yard. The contractor won't send the next crew up to the lanes after dark. The residents' committee has asked to run a post by the yard so its volunteers can report what's happening."

> `[if: flag.periphery_security]` **Tobias Marne:** "There's already a post recorded for the neighbourhood. I'd ask who can staff it at night before we set up another one."

1. **"No post. Lock the yard and finish the lower lanes first."** `[flag: works_second_response = pipes_lock]` `[flag: project_delayed_r2 = true]` `→ extra`
   ↳ > **Tobias Marne:** "I'll have the contractor lock the yard and give the lower lanes priority on the next schedule. The households above them will need a new estimate for when a crew can come."
2. **"A police post at the bottom of the hill."** `[flag: works_second_response = pipes_police]` `[cost: 4 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = police]` `[+1 FORCE]` `[approval_rv -1 @ ibicui]` `→ extra`
   ↳ > **Renata Salgado:** "4.0 for the post. I'll ask the police to give the residents a contact for complaints. People going home from the last shift will want to know whom the officers are stopping."
3. **"A post run by the residents' committee, paid by the works."** `[flag: works_second_response = pipes_residents]` `[cost: 2 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = community]` `[approval_rv +1 @ ibicui]` `[unions opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "2.0. I'll ask the committee who can keep the post open and where they can call if something goes missing."

## extra | The Other File

⚙️ The extra order of round 2 (author's direction D4: a min-max player may take more than one Great Project per round when money is left, even at the cost of ministry projects). Hosted here because Marne is already at the model table with the first order on site; no new meeting. One more work order. It gives its full outputs once open (the author's expectation; the quarter rate of the balance pass is gone). Its limit is its cost: twice the works' price (`extraOrderPrice` in src/core/control.ts), in cash, whoever runs it afterwards, and only from money the Treasury did not borrow (`debt_borrowed` hides the page). Must convey: this is the President choosing a second site over what the departments could have done with the money. Marne states the price rule in one line and does not recommend. The first answer keeps the money and changes nothing.

`[if: flag.project4_awarded || flag.debt_borrowed || !((!flag.project.1 && resource.FC >= 130) || (!flag.project.2 && resource.FC >= 100) || (!flag.project.3 && resource.FC >= 86) || (!flag.project.4 && resource.FC >= 136) || (!flag.project.5 && resource.FC >= 80) || (!flag.project.6 && resource.FC >= 72))]` `→ END`

Marne sets the incident report aside. He leaves the other estimates on the table and opens Treasury's capital sheet.

> **Tobias Marne:** "Fontes has checked what's left. We could pay for another order from cash we already hold, without borrowing. Whatever goes into the order comes out of what the departments could still use."

> **Tobias Marne:** "We estimated one work order at a time. Putting another site into the schedule now costs twice the price we first showed you. The Treasury pays in full at signature, whoever operates it afterward."

> `[if: !flag.project.2 && resource.FC >= 100 && (!flag.initiative.higher_ed || flag.budget.education == 'cut')]` **Tobias Marne:** "One thing about the campus. I can order the buildings today. We'd be taking the first class without the programme that trains students for the laboratory work."

> `[if: !flag.project.2 && resource.FC >= 100 && flag.initiative.higher_ed && flag.budget.education != 'cut' && !(flag.strawberry_research || flag.strawberry_protected || flag.tech_partner || flag.veldmoor_exchange == 'accepted' || flag.veldmoor_terms == 'academy' || flag.veldmoor_terms == 'places' || flag.hub_partner == 'university' || flag.hub_partner == 'strawberry' || flag.hub_partner == 'veldmoor')]` **Tobias Marne:** "Education can fill the first class. The space for the laboratory partner on the campus order is still blank."

1. **"Keep the rest in the Treasury."** `→ END`
   ↳ > **Tobias Marne:** "I'll tell Treasury to leave the balance where it is and keep these estimates on file."
2. **"Order the Tauá mine as well, on the cleared yard."** `[show if: !flag.project.1 && resource.FC >= 130]` `[cost: 130 FC]` `[flag: project4_awarded = 1]` `[flag: taua_extra_scope = cleared_yard]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll mark the cleared yard on the order. Anything outside that boundary will need separate clearance."
3. **"Order the technology hub as well."** `[show if: !flag.project.2 && resource.FC >= 100]` `[cost: 100 FC]` `[flag: project4_awarded = 2]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll put the campus works on the page and ask Education what it still needs for the first intake."
4. **"Order the Mognagna water system as well."** `[show if: !flag.project.3 && resource.FC >= 86]` `[cost: 86 FC]` `[flag: project4_awarded = 3]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll mark the first cisterns and connections for the order. The districts should keep their water deliveries while it goes through."
5. **"Order the railway as well."** `[show if: !flag.project.4 && resource.FC >= 136]` `[cost: 136 FC]` `[flag: project4_awarded = 4]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll put the first junction on the work order. The operator will need a separate schedule before it can take bookings."
6. **"Order the river network as well."** `[show if: !flag.project.5 && resource.FC >= 80]` `[cost: 80 FC]` `[flag: project4_awarded = 5]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll list the cleared landings on the page. The river office will have to confirm when it can run a service to them."
7. **"Order the sanitation works as well."** `[show if: !flag.project.6 && resource.FC >= 72]` `[cost: 72 FC]` `[flag: project4_awarded = 6]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll check the addresses against the site survey. The city can explain which streets the first works cover."

## extra-operator | Who Runs the Second Order

⚙️ Who runs the extra order when it opens (`control.project4`), as at the award: a state company +2 ECON, a private operator -2 ECON, a partnership none. The Treasury has already paid the whole price; the form decides who keeps the income and how much the country gets out of it (TUNING.control.project). Marne reads the three lines; he does not recommend.

> **Tobias Marne:** "The Treasury covers the works under every option. The operating choice is about who runs the service and gets its receipts after it opens. A state company pays the Treasury. In a partnership we share the receipts. A concession leaves the receipts with the operator, who I'd expect to expand use sooner."

1. **"A state company runs it."** `[flag: control.project4 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "I'll name the state company on the order and ask what staff it will need to run the first phase."
2. **"A partnership runs it."** `[flag: control.project4 = mixed]`
   ↳ > **Tobias Marne:** "I'll have the contract office draw up the operating partnership and set out how we share the receipts."
3. **"A private operator runs it."** `[flag: control.project4 = private]` `[-2 ECON]`
   ↳ > **Tobias Marne:** "I'll put the concession on the operating page. The order still records the full cost to Treasury."

Marne sets the operating page on top and brings the order to you for signature.

→ END
