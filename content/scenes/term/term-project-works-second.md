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
background: planning-model-room
chapter: 6
turn: 3
---

⚙️ The second project meets the country (great-projects dossier D; merged plan 6.3). Same pattern as `p3-project-incident` at 4.1: one incident per round-two project, told by Marne in the model room, three answers each. Works are messy; nothing collapses, and a Great Project never fails: the worst case is a late or dirtier opening. The second works are short, so on most routes the project is opening as this is reported. Marne wants to build and wants the problem off his table by Friday. The sanitation variant offers the periphery post, the same two flags as the sewer branch of 4.1, so that a president who chose sanitation second can still pair it with security (combination 6+security).
⚙️ Earlier decisions answered for: the second award and who runs it (`project2_awarded`, `control.project2`); the site visit of 6.1, whose people come back with the problem (`hub_partner`, `water_keys`, `contractor`); the line taken with the cartels (`cartel_line`) on the mine road and the river; the Tarev stance on the hub's supply route.
⚙️ Decisions, one per project, first option always the cautious one (stop, check, lose a few weeks: `project_delayed_r2`). Paying is money now. The quiet deal is the corruption road used as a tool (`corruption`, and `cartel_toll` on the mine road and the river: a toll lowers export yield and is an input of the dominance meter). Sanitation: `periphery_security = true` with `periphery_post` = police (+1 FORCE) / community. Who answers later: Marco at the kitchen for the post (6.3 or 7.1), the foreman at the delivery (7.3, `term-delivery-late`), the case at 7.3 for a quiet deal, the Federation or Tarev at the creditor's visit for the hub's supplier (`hub_supplier`).

## opening

Marne has moved the second project to the middle of the model table. A red pin stands in it.

> **Tobias Marne:** "Nothing is broken. Something is in the way. I'd like an instruction before the week is out."

`[if: flag.project2_awarded == 1]` `→ mine`

`[if: flag.project2_awarded == 2]` `→ campus`

`[if: flag.project2_awarded == 3]` `→ water`

`[if: flag.project2_awarded == 4]` `→ rail`

`[if: flag.project2_awarded == 5]` `→ river`

→ sanitation

## mine | The Yard Road

> **Tobias Marne:** "The lorries from the cleared yard pass a river landing. Men at the landing have started counting them and asking the drivers for a contribution. The foreman has names. None of them is on a payroll we can see."

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften']` **Tobias Marne:** "We left those landings alone three years ago. They have had three years to learn the road."

1. **"Stop the lorries until the police have looked at that landing."** `[flag: project_delayed_r2 = true]` `[marne loyalty -1]` `→ extra`
   ↳ > **Tobias Marne:** "Some weeks of ore sitting in the yard. I'll tell the buyers."
2. **"Federal police on the road until the first shipments are out."** `[cost: 6 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `→ extra`
   ↳ > **Tobias Marne:** "6.0 for the detachment. The drivers will be glad of it."
3. **"Tell the operator to settle it locally."** `[flag: cartel_toll = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[cartels opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "Then it becomes a cost of transport, and I never heard the word for it."
   ↳ *Every road in Ibira pays somebody. This one only pays less than the others.*

## campus | The Customs Shed

> **Tobias Marne:** "The hub's laboratory equipment has been in a shed at Katanaí customs for three weeks. The Federation lists half of it as controlled technology. Their embassy will release it to a supplier it has approved, at that supplier's price."

> `[if: flag.hub_partner == 'veldmoor']` **Helena Kaval:** "Veldmoor's academy ordered it in good faith. They are embarrassed, and not powerful enough to be anything else."

> `[if: flag.hub_partner == 'strawberry']` **Helena Kaval:** "Strawberry says it can find the same machines through a broker in Tarev. I didn't ask how."

1. **"We wait for the licence. The first intake starts on what we have."** `[flag: project_delayed_r2 = true]` `[kaval loyalty +1]` `→ extra`
   ↳ > **Helena Kaval:** "Chalk and borrowed benches for a term. The students have had worse."
2. **"Buy from the Federation's approved supplier."** `[cost: 5 FC]` `[flag: hub_supplier = federation]` `[federation relation +1]` `[-1 IDEN]` `→ extra`
   ↳ > **Tobias Marne:** "5.0 more, and their name on every crate. The shed empties on Monday."
3. **"Let the broker in Tarev find the machines."** `[flag: hub_supplier = tarev]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[federation relation -1]` `→ extra`
   ↳ > **Tobias Marne:** "They'll arrive without papers and work perfectly. I'd keep the invoice out of the ministry."

## water | The Colonel's Bend

> **Tobias Marne:** "A crew from the Almeida estate moved the pipeline stakes in the night. The line now bends past the estate's cattle tanks before it reaches the town cisterns. The district engineer moved them back. They were moved again."

> `[if: flag.water_keys == 'estates']` **Tobias Marne:** "We gave the estates the keys in August. They have taken that to include the pipe."

> `[if: flag.water_keys == 'municipal']` **Tobias Marne:** "The well-keepers' association photographed the stakes both times. They are the ones who told us."

1. **"Send it to the Justice ministry. The works wait for the ruling."** `[flag: project_delayed_r2 = true]` `[salgado loyalty +1]` `[approval -1 @ mognagna]` `[flag: path_hold += 1]` `→ extra`
   ↳ > **Renata Salgado:** "Trespass and damage to federal works. I can have a judge look at it this month. The estate has better lawyers than the town has water."
2. **"Reroute around the estate. Pay for the extra kilometres."** `[cost: 5 FC]` `→ extra`
   ↳ > **Tobias Marne:** "5.0 and four more kilometres of trench. The town gets its water and the colonel keeps his pride."
3. **"Let the bend stand. The estate waters its cattle and the town gets the rest."** `[flag: water_keys = estates]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[approval +1 @ mognagna]` `→ extra`
   ↳ > **Tobias Marne:** "On schedule, then. I'll redraw the map so the bend looks intended."

## rail | The Level Crossing

> **Tobias Marne:** "A works train hit a cattle truck at an unguarded crossing outside the junction. The driver of the truck is in hospital. The union wants the section closed until every crossing has a guard."

1. **"Close the section until the crossings are guarded."** `[flag: project_delayed_r2 = true]` `[unions opinion +2]` `→ extra`
   ↳ > **Tobias Marne:** "A month. The growers will ship by road and say so loudly."
2. **"Pay the family, hire the guards, and the trains run."** `[cost: 5 FC]` `[unions opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "5.0. I'll have guards on the crossings by the end of the week."
3. **"The operator carries it. It was their train."** `[show if: flag.control.project2 == 'private' || flag.control.project2 == 'mixed']` `[unions opinion -1]` `[business opinion -1]` `→ extra`
   ↳ > **Tobias Marne:** "The contract says so. Their lawyers will read the same clause differently."

## river | The Landing at Santa Fé

> `[if: flag.ibira_landing == 'suspended']` **Tobias Marne:** "The survey crew is still off the disputed stretch. The contractor has sent the dredger on to Santa Fé."

> `[if: flag.ibira_landing == 'revision']` **Tobias Marne:** "The contracts office has the request to redraw the path down to the water. Today's report comes from another landing, at Santa Fé."

> `[if: flag.ibira_landing == 'excluded']` **Tobias Marne:** "We left the disputed stretch out, as you asked. Santa Fé is on the part we can work."

> **Tobias Marne:** "The dredger has reached a landing the Blue Piranhas use. They have not threatened anyone. They have told the contractor what it costs to dredge there."

> `[if: flag.cartel_line == 'pressure']` **Tobias Marne:** "We have been arresting their people for three years. They are being polite about a boat. I'd take that as a measure of how much they want the channel too."

1. **"Dredge the other landings first. That one waits."** `[flag: project_delayed_r2 = true]` `→ extra`
   ↳ > **Tobias Marne:** "The service opens with one stop missing. People will ask which one, and why."
2. **"River police alongside the dredger."** `[cost: 6 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `→ extra`
   ↳ > **Tobias Marne:** "6.0 for the patrol boats. The crew will work faster with company."
3. **"The contractor pays what is asked. It is in their margin."** `[flag: cartel_toll = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[cartels opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "Then the boats will run on time, and so will theirs."

## sanitation | The Pipe Yard

> **Tobias Marne:** "Somebody is taking pipe from the yard at Vila Tamarin, a lorry-load a week. The crews will not work the upper lanes after dark. The contractor asks for a post at the bottom of the hill for as long as the works last, and the residents' committee has asked to run it."

> `[if: flag.periphery_security]` **Tobias Marne:** "The post from the first works is still there. It needs people on the night shift, nothing more."

1. **"No post. Lock the yard and finish the lower lanes first."** `[flag: project_delayed_r2 = true]` `→ extra`
   ↳ > **Tobias Marne:** "The upper lanes wait, then. They are used to it."
2. **"A police post at the bottom of the hill."** `[cost: 4 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = police]` `[+1 FORCE]` `[approval_rv -1 @ ibicui]` `→ extra`
   ↳ > **Renata Salgado:** "Twelve officers, 4.0 for the year. They will stop the lorries. They will also stop everyone else, and I will hear about it."
3. **"A post run by the residents' committee, paid by the works."** `[cost: 2 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = community]` `[approval_rv +1 @ ibicui]` `[unions opinion +1]` `→ extra`
   ↳ > **Tobias Marne:** "2.0, and Marco Prestes's volunteers on the gate. It is not in any manual. It may work."

## extra | The Other File

⚙️ The extra order of round 2 (author's direction D4: a min-max player may take more than one Great Project per round when money is left, even at the cost of ministry projects). Hosted here because Marne is already at the model table with the first order on site; no new meeting. One more work order. It gives its full outputs once open (the author's expectation; the quarter rate of the balance pass is gone). Its limit is its cost: twice the works' price (`extraOrderPrice` in src/core/control.ts), in cash, whoever runs it afterwards, and only from money the Treasury did not borrow (`debt_borrowed` hides the page). Must convey: this is the President choosing a second site over what the departments could have done with the money. Marne states the price rule in one line and does not recommend. The first answer keeps the money and changes nothing.

`[if: flag.project4_awarded || flag.debt_borrowed || !((!flag.project.1 && resource.FC >= 130) || (!flag.project.2 && resource.FC >= 100) || (!flag.project.3 && resource.FC >= 86) || (!flag.project.4 && resource.FC >= 136) || (!flag.project.5 && resource.FC >= 80) || (!flag.project.6 && resource.FC >= 72))]` `→ END`

> **Tobias Marne:** "One more page before you go. The second order is on site and the account still has capital on it. Planning has the other files from the spring. I can start one of them before the term runs out."

> **Tobias Marne:** "Fontes asked me to say it his way. Nobody has bid on a file that was never on the table. The Treasury pays the whole price at signature, whoever runs it afterwards, and the departments do not see that money again."

> **Tobias Marne:** "And it costs twice the price you were shown. No tender, no bank, and my engineers on two sites at once. Once it opens it runs like any other."

1. **"Keep the rest in the Treasury."** `→ END`
   ↳ > **Tobias Marne:** "Then the file goes back in the drawer. It keeps."
2. **"Order the Tauá mine as well, on the cleared yard."** `[show if: !flag.project.1 && resource.FC >= 130]` `[cost: 130 FC]` `[flag: project4_awarded = 1]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
3. **"Order the technology hub as well."** `[show if: !flag.project.2 && resource.FC >= 100]` `[cost: 100 FC]` `[flag: project4_awarded = 2]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
4. **"Order the Mognagna water system as well."** `[show if: !flag.project.3 && resource.FC >= 86]` `[cost: 86 FC]` `[flag: project4_awarded = 3]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
5. **"Order the railway as well."** `[show if: !flag.project.4 && resource.FC >= 136]` `[cost: 136 FC]` `[flag: project4_awarded = 4]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
6. **"Order the river network as well."** `[show if: !flag.project.5 && resource.FC >= 80]` `[cost: 80 FC]` `[flag: project4_awarded = 5]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
7. **"Order the sanitation works as well."** `[show if: !flag.project.6 && resource.FC >= 72]` `[cost: 72 FC]` `[flag: project4_awarded = 6]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."

## extra-operator | Who Runs the Second Order

⚙️ Who runs the extra order when it opens (`control.project4`), as at the award: a state company +2 ECON, a private operator -2 ECON, a partnership none. The Treasury has already paid the whole price; the form decides who keeps the income and how much the country gets out of it (TUNING.control.project). Marne reads the three lines; he does not recommend.

> **Tobias Marne:** "The order needs the name of whoever runs it when it opens. The price is paid either way. A state company keeps the income for the Treasury. A private operator keeps it for himself and gets more out of the thing, sooner. A partnership splits both."

1. **"A state company runs it."** `[flag: control.project4 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "Then it is ours to run, and ours to keep running."
2. **"A partnership runs it."** `[flag: control.project4 = mixed]`
   ↳ > **Tobias Marne:** "I'll find the partner. He will be surprised to be asked after the bill is paid."
3. **"A private operator runs it."** `[flag: control.project4 = private]` `[-2 ECON]`
   ↳ > **Tobias Marne:** "Built by the Treasury and run by someone else. Fontes will say it twice in cabinet. It will also carry more."

→ END
