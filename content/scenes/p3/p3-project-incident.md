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

Marne asks for an urgent meeting at the Ministry of Planning. Salgado is with him.

1. **Hear what happened** `[show if: flag.great_project == 1 && flag.cartel_accommodation != 2]` `→ mine`
2. **Hear what happened** `[show if: flag.great_project == 1 && flag.cartel_accommodation == 2]` `→ mine-toll`
3. **Hear what happened** `[show if: flag.great_project == 4]` `→ rail`
4. **Hear what happened** `[show if: flag.great_project == 6]` `→ sewer`
5. **Hear what happened** `[show if: !(flag.great_project == 1 || flag.great_project == 4 || flag.great_project == 6)]` `→ none`

## mine

> **Tobias Marne:** "Armed men burned two of the road crew's machines below the Tauá Hills on Saturday night. Nobody was hurt. The crew has stopped working and wants police protection."

> **Renata Salgado:** "It's almost certainly the Red Tree. A road through the forest means police on the river. They're sending a message."

⚙️ The forced consent comes back (Claude, review round 2 B44; the note in `term-award-1-1` promises it). When the full yard was signed over the two councils that had refused (`ibira_consent_breach`), Iracema Tuyú's councils have closed the survey road themselves: the crew cannot reach the burned machines without crossing their chain. Must convey that this is the councils and not the Red Tree, and that a police escort now crosses people who said no. Sending the police over the chain costs Ibira; the Ibira stop of the campaign (8.2) reads the same flag.

> `[if: flag.ibira_consent_breach]` **Tobias Marne:** "There is a second thing on that road, and it is not the Red Tree. The two councils that did not sign for the yard have put a chain across the survey track. Iracema Tuyú sent the photograph herself. The crew cannot reach its own machines without crossing it."

> `[if: flag.ibira_consent_breach]` **Renata Salgado:** "If I send police up that road they cross the chain first. I would like that to be your order and not my guess."

1. **"Federal police on the road, as long as it takes."** `[cost: 10 FC]` `[cartels capacity -2]` `[cartels suspicion +10]` `[flag: project_progress += 1]` `[flag: road_protected = true]` `[+1 FORCE]` `[if: flag.ibira_consent_breach]` `[approval -3 @ ibira]` `[if: flag.ibira_consent_breach]` `[indigenous opinion -2]`
   ↳ > **Renata Salgado:** "I'll send a unit next week."
2. **"Pause the road until we have a plan for the river."** `[flag: project_delayed = true]` `[marne loyalty -1]`
   ↳ > **Tobias Marne:** "A pause in the forest means the forest takes the road back. But all right."
3. **"Ask the contractor to come to an arrangement locally."** `[show if: flag.contractor == 1]` `[flag: project_progress += 1]` `[flag: corruption += 1]` `[cartels opinion +1]` `[flag: cartel_toll = true]` `[flag: voice += 1]` `[-1 FORCE]`
   ↳ > **Tobias Marne:** "I won't ask what kind of arrangement."
   ↳ *The road gets built. What the contractor pays to whom is the contractor's business.*

→ close

## mine-toll

⚙️ The mine under an explicit calm with the cartels (`cartel_accommodation == 2`): nothing is burned. Marne reports, uneasily, that the contractor's trucks pass because somebody is paid. Lara either lets the toll stand or stops it, which ends the calm (`cartel_accommodation = 1`) and provokes the Red Tree.

> **Tobias Marne:** "Nothing has happened on the Tauá road. That is why I asked to see you. The other crews upriver lose a machine a month. Ours lose none."

> **Renata Salgado:** "The contractor pays a fee at the second bridge, to men who are not the state. It is in his books as security. The river has been calm since your decision in November, and this is what the calm costs."

1. **"Leave it. The road is being built."** `[flag: cartel_toll = true]` `[flag: project_progress += 1]` `[flag: corruption += 1]` `[cartels opinion +1]` `[flag: voice += 1]` `[-1 FORCE]`
   ↳ > **Renata Salgado:** "Then I have not seen the contractor's books. I would like you to remember that I said so."
   ↳ *The ore will reach the port. Something will be taken from every truck on the way.*
2. **"Stop the payments. Federal police at the second bridge."** `[cost: 10 FC]` `[flag: cartel_accommodation = 1]` `[flag: cartels_provoked = true]` `[flag: road_protected = true]` `[cartels opinion -2]` `[cartels suspicion +10]` `[salgado loyalty +1]` `[flag: path_hold += 1]` `[+1 FORCE]`
   ↳ > **Renata Salgado:** "I'll send a unit next week. The calm on the river ends with it. You should tell Kesht tonight."

→ close

## rail

> **Tobias Marne:** "A crane collapsed at a bridge site on the first section on Thursday. Two workers were killed. The others have stopped work and the union is asking who checked the crane."

> **Renata Salgado:** "My inspectors say the crane hadn't been inspected for a year. The contractor says it had."

1. **"A full investigation. Work stops at that site until it's finished."** `[unions opinion +2]` `[salgado loyalty +1]` `[flag: project_delayed = true]` `[flag: path_hold += 1]`
   ↳ > **Tobias Marne:** "Three months lost on that bridge. It's the right decision."
2. **"Compensate the families and restart quickly, with new inspections."** `[cost: 10 FC]` `[unions opinion +1]` `[flag: project_progress += 1]`
   ↳ > **Renata Salgado:** "I'll still want to know who signed off the crane."
3. **"Blame the contractor publicly and change contractor on that section."** `[show if: flag.contractor == 1]` `[opp opinion -1]` `[marne loyalty -2]` `[approval +2 @ tapira]` `[flag: path_harden += 1]`
   ↳ > **Tobias Marne:** "They're friends of the OPP. Odel will hear about it."

→ close

## sewer

> **Tobias Marne:** "A trench wall collapsed on the sewer line above Vila Tamarin on Tuesday night. Nobody was in it. Three houses were damaged. One of them is two streets from your mother's."

> **Renata Salgado:** "The trench wasn't properly supported. That's a cost the contractor saved."

1. **"Rebuild the houses at the contractor's cost, and audit every trench on the line."** `[salgado loyalty +1]` `[approval +2 @ ibicui]` `[flag: project_delayed = true]` `[flag: path_hold += 1]`
   ↳ > **Renata Salgado:** "Corvel will go to court about the cost. We'll win."
2. **"The government pays for the houses now. We'll argue with the contractor later."** `[cost: 10 FC]` `[approval +3 @ ibicui]` `[flag: project_progress += 1]`
   ↳ > **Tobias Marne:** "The families will have their houses back by Christmas."
3. **"Keep it quiet. Repair the houses and keep working."** `[flag: project_progress += 1]` `[flag: corruption += 1]` `[flag: trench_hushed = true]` `[flag: voice += 1]`
   ↳ > **Renata Salgado:** "I can't keep it quiet, Madam President. I can only not make it loud."
   ↳ *Nobody was hurt. The pipe is moving. A scandal now would stop it for months.*

→ sewer-post

## sewer-post | The Line at Night

⚙️ The periphery post (cartels dossier; one fact, one flag: `periphery_security = true`, who runs it `periphery_post` = police / community). The crews on the sewer line pay a night fee to the Blue Piranhas, as the buses do. Salgado offers a police escort and a post that stays; Marne passes on what the neighbourhood association asks, which is Marco's: an office of their own, lit and staffed, with a telephone to the police. Declining is an answer: the fee goes on and the works go on. The same question returns with the sanitation works of round two (6.3) if it is not settled here.

> **Tobias Marne:** "One more thing about that line. The night crews pay a fee to work above the bus terminal. So do the bus drivers. It goes to the Blue Piranhas."

> **Renata Salgado:** "I can put an escort on the line and leave a police post there when the crews move on. About 5.0."

> **Tobias Marne:** "The neighbourhood association asked for something else. Marco Prestes signed the letter. An office of their own on the line, lit at night, with a telephone to the police. The same 5.0."

1. **"Not now. Finish the trench first."**
   ↳ > **Tobias Marne:** "Then the crews go on paying. They have told me they would rather pay than stop."
2. **"A police escort, and a post that stays."** `[cost: 5 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = police]` `[cartels capacity_rv -2]` `[salgado loyalty +1]` `[+1 FORCE]`
   ↳ > **Renata Salgado:** "Twelve officers, three shifts. The Piranhas will move their collection two streets down. That is still two streets."
3. **"Give the association its office, and the telephone."** `[cost: 5 FC]` `[flag: periphery_security = true]` `[flag: periphery_post = community]` `[cartels capacity_rv -1]` `[marco loyalty +1]` `[unions opinion +1]` `[-1 FORCE]`
   ↳ > **Tobias Marne:** "I'll have it wired with the site office. Marco will want to choose who sits in it."

→ close

## none

> **Tobias Marne:** "Nothing urgent, as it turns out. A false alarm. I'm sorry to have taken your time."

→ close

## close

1. **Thank them** `[flag: seen_project_incident = true]`

→ extra

## extra | The Other File

⚙️ The extra order of round 1 (Claude, revision pass; author's direction D4: a min-max player may take more than one Great Project per round when money is left, even at the cost of ministry projects). Hosted here because Marne is already at the model table with the first order on site; no new meeting. One more work order, offered only while the Treasury holds the whole price of a file not yet chosen, and paid in full from cash whoever runs it afterwards (no operator has bid on it and no bank has read it), so cash is the limit for a market president too. Must convey: this is the President spending what the departments could have had; Marne wants to build and says so, and passes on Fontes's objection without softening it. The first answer keeps the money and is complete. Writes `project3_awarded` and `control.project3`; the engine dates the works like the round's own (src/game/term.ts) and every per-project rule counts the slot (core/control.ts PROJECT_SLOTS). The prices are the round's (TUNING.control.project.price); nothing is repriced. Who answers later: growth, upkeep and the Treasury's income; the buyers' desk (`term-export-order`) reads a mine or a railway opened this way; the epilogue's project lines. The site and consent questions of the regular award are not asked again: the order is for the part already cleared.

`[if: flag.project3_awarded || !((!flag.project.1 && resource.FC >= 61) || (!flag.project.4 && resource.FC >= 65) || (!flag.project.6 && resource.FC >= 34))]` `→ END`

> **Tobias Marne:** "One more page before you go. Planning prepared three files in January and you signed one. After that order there is still capital on the account. I can put a second on site this year."

> **Tobias Marne:** "Fontes asked me to say it his way. Nobody has bid on a file that was never on the table. The Treasury pays the whole price at signature, whoever runs it afterwards, and the departments do not see that money again."

> **Tobias Marne:** "And it will not run like the first. My engineers and my inspectors are the same people on two sites. A second order carries less and sells less than it would alone."

1. **"Keep the rest in the Treasury."** `→ END`
   ↳ > **Tobias Marne:** "Then the file goes back in the drawer. It keeps."
2. **"Order the Tauá mine as well, on the cleared yard."** `[show if: !flag.project.1 && resource.FC >= 61]` `[cost: 61 FC]` `[flag: project3_awarded = 1]` `[flag: taua_award_scope = yard]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
3. **"Order the railway as well."** `[show if: !flag.project.4 && resource.FC >= 65]` `[cost: 65 FC]` `[flag: project3_awarded = 4]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."
4. **"Order the sanitation works as well."** `[show if: !flag.project.6 && resource.FC >= 34]` `[cost: 34 FC]` `[flag: project3_awarded = 6]` `→ extra-operator`
   ↳ > **Tobias Marne:** "I'll have the order typed tonight. Fontes will want to see your signature himself."

## extra-operator | Who Runs the Second Order

⚙️ Who runs the extra order when it opens (`control.project3`), as at the award: a state company +2 ECON, a private operator -2 ECON, a partnership none. The Treasury has already paid the whole price; the form decides who keeps the income and how much the country gets out of it (TUNING.control.project). Marne reads the three lines; he does not recommend.

> **Tobias Marne:** "The order needs the name of whoever runs it when it opens. The price is paid either way. A state company keeps the income for the Treasury. A private operator keeps it for himself and gets more out of the thing, sooner. A partnership splits both."

1. **"A state company runs it."** `[flag: control.project3 = state]` `[+2 ECON]`
   ↳ > **Tobias Marne:** "Then it is ours to run, and ours to keep running."
2. **"A partnership runs it."** `[flag: control.project3 = mixed]`
   ↳ > **Tobias Marne:** "I'll find the partner. He will be surprised to be asked after the bill is paid."
3. **"A private operator runs it."** `[flag: control.project3 = private]` `[-2 ECON]`
   ↳ > **Tobias Marne:** "Built by the Treasury and run by someone else. Fontes will say it twice in cabinet. It will also carry more."

→ END
