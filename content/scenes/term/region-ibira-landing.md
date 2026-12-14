---
id: region-ibira-landing
title: "The Meeting at the Landing"
kind: briefing
location: ibira
required: false
when: "flag.project1_awarded == 1 || flag.great_project2 == 1 || flag.great_project2 == 5"
background: president-office
portraits: [tuyu, arruda, aroun]
openingCast: [tuyu]
chapter: 6
turn: 1
---

⚙️ The Ibira visit, second face (merged plan 5.2 and 6.1, draft 2 section D): for a government with the mine or the river network. The first item is the approved consent meeting about a landing the concession plan left out; then the same three items as the other face (`term-dry-river`, 5.2), each decided once across the two: the town's request, the settler camp, the river border. A government that took the mine or the river in round two has usually played the other face already and finds those items settled; then the visit is the landing alone. People: a representative of the river community; Mayor Aurelio Jatobá of Porto Jari (the same mayor as in `term-dry-river` and in `term-cartel-dominance`); Iracema Tuyú; Bento Arruda; the envoy of Tarev with Celeste Aroun. Chapter 6 asks what comes due: here it is the consent nobody asked for when the project was chosen.
⚙️ Flags: `ibira_landing` = suspended / revision / excluded (read by `term-award-2-5`: the work order for agreed landings is offered only when this part was neither suspended nor sent back for revision); then `ibira_river_service`, `ibira_camp`, `tarev_stance` as in the other face. Who answers later: the same readers as `term-dry-river`. Compass on the three shared items as there. The landing options keep their approved wording and are left unmarked: suspending is by rights -1 STRUCT and proceeding +1 STRUCT, but the first is the answer the calibrated routes take by default (listed for the next calibration, _COMPASS-COVERAGE.md).

## opening

The title officer has set a table in the shelter above the landing. A woman from the river community moves one of the chairs so she can reach the map. She came to speak about the place her father's boat stops. It has no mark on the plan.

> **Representative:** "The company has called this an unused stretch of river. That's where our boat stops."

> **Lara:** "Did anyone from the company come here?"

> **Representative:** "They spoke to the town hall. We found out when the surveyors arrived. Nobody had shown the plan to the people who use this landing."

She asks for a pencil. At the edge of the surveyor's blue line she draws a short stroke up the bank, then another one further inland.

> **Representative:** "First mark's where my father ties up this month. In the rains he takes the boat up to the second. Which one would you put on your map?"

The officer turns the plan over to check its date. It was drawn in the dry season. Tuyú, who has brought the Council's copy, puts it on the table beside his.

> **Lara:** "Where do people come down to meet him?"

> **Representative:** "There's a path between those marks. We take the children down it to catch the school boat. If a fence goes across it, it doesn't matter where my father ties up."

She leaves the pencil on the plan. The surveyor copies both marks onto his sheet.

> **Iracema Tuyú:** "Take the new drawing back to the people who use the path. The town hall can tell you where its land ends. The community needs its own chance to answer for access."

> `[if: flag.project1_awarded == 1]` **Official:** "The first Tauá work order has its own boundary. This meeting is about access at this landing. Any change to the signed scope needs its own decision."

> `[if: flag.great_project2 == 1 && flag.project1_awarded != 1]` **Official:** "Tauá's yard has a separate survey and title review. The landing and its path need a decision of their own."

> `[if: flag.great_project2 == 5 && !flag.project2_awarded && !flag.project2_held]` **Official:** "The river network order is still to come. I can mark this landing and its path separately so the contract office knows which part is waiting for an answer."

> `[if: flag.project2_awarded == 5]` **Official:** "The river network already has a signed order. I'll record what you decide about access here. Any change to the signed work goes back to the contract office."

> `[if: flag.great_project2 == 5 && flag.project2_held && !flag.project2_awarded]` **Official:** "The river network order stayed unsigned. I'll put the landing and path on the map the contract office will use if the estimate comes back."

1. **"Suspend this part until the territory and access are settled."** `[flag: ibira_landing = suspended]` `→ town`
   ↳ > **Representative:** "Bring it back here before anyone marks the ground again."
   ↳ The officer writes the instruction to suspend this stretch on the survey copy.
2. **"Offer a revised concession with access and environmental conditions."** `[flag: ibira_landing = revision]` `→ town`
   ↳ > **Representative:** "Show us both places the boat ties up and the path between them. We'll take the revised plan to our meeting before we answer."
   ↳ > **Official:** "I'll send the plan back for revision. They'll have to keep the path open and catch the soil coming off the road. We'll need someone to check it at high water."
   ↳ > **Representative:** "A university team would do. So would the municipal crew or the rangers. Bring the station records if you have them."
3. **"Proceed where the government has authority."** `[flag: ibira_landing = excluded]` `→ town`
   ↳ > **Official:** "I'll mark the sections the title office has cleared and leave this landing and its path outside the proposed work. The community's request stays open."

## town

⚙️ Hub: the rest of the visit, at the pier of Porto Jari. The mayor greets her by how the river stands (the cartels' order, a war, or neither). Each item is offered while its flag is unset. The exit is always there.

> `[if: !flag.ibira_river_service || !flag.ibira_camp || !flag.tarev_border_heard]` **Mayor Jatobá:** "Madam President. Aurelio Jatobá, mayor of Porto Jari. If you have a little time before the afternoon boat, I'd like to show you what else is happening here in town."

> `[if: flag.cartel_dominance]` **Mayor Jatobá:** "People still have to ask the same men whether they can unload upriver. I've heard that all week from the boat crews."

> `[if: flag.cartel_war == true && flag.cartel_war_response == 'army']` **Mayor Jatobá:** "Since the army came upriver, people ask me first whether the boats are running. The town still has six officers at the post."

> `[if: flag.cartel_war == true && flag.cartel_war_response != 'army']` **Mayor Jatobá:** "The federal offices have been sending people upriver since the fighting began. The town still has six officers at the post. The crews come here when they're told a sailing is off."

1. **"What does the town need?"** `[show if: !flag.ibira_river_service]` `→ request`
2. **"Who are the families camped by the road?"** `[show if: !flag.ibira_camp]` `→ camp`
3. **"Minister Aroun says someone has crossed the river to see me."** `[show if: !flag.tarev_border_heard]` `→ border`
4. **"Take the afternoon boat back."** `→ END`

## request | One Request

⚙️ As in `term-dry-river`: the clinic boat or the police post, deferred or refused. `ibira_river_service`.

The community health agent hands Jatobá two lists. One is the boat's timetable. The other is the list of patients who still need to be seen.

> **Community health agent:** "The clinic boat comes twice a month when the engine runs. I had a woman wait here with her son last Thursday. When we got word it wasn't coming, she had to pay for another boat downriver."

> **Mayor Jatobá:** "The post has six officers. They cover the landings as well as the town. I'll take the boat or the post if there's room for one."

1. **"Fund the clinic boat: a mechanic, fuel, every week."** `[cost: 4 FC]` `[flag: ibira_river_service = funded]` `[approval_rv +3 @ ibira]` `[health +4 @ ibira]` `[indigenous opinion +1]` `[+1 WELF]` `→ town`
   ↳ > **Community health agent:** "I'll speak to the crew about the mechanic and fuel. When they confirm a day each week, I'll put the dates up at the pier."
2. **"Reinforce the police post."** `[cost: 3 FC]` `[flag: ibira_river_service = policing]` `[cartels capacity -1]` `[stability_rv +1 @ ibira]` `[indigenous opinion -1]` `[+1 FORCE]` `→ town`
   ↳ > **Mayor Jatobá:** "I'll ask the post to find beds once they know how many officers can come. The clinic boat can keep using this notice."
3. **"It goes in the final allocation file, with my name on it."** `[flag: ibira_river_service = deferred]` `→ town`
   ↳ > **Mayor Jatobá:** "Give me the Treasury reference when you have it. The health agent can keep using the present schedule while it waits for an allocation."
4. **"I can't promise either today."** `[flag: ibira_river_service = none]` `→ town`
   ↳ > **Mayor Jatobá:** "Well, thank you for coming down here to tell us. I'll let the crews know."

## camp | The Camp by the Road

⚙️ As in `term-dry-river` (labour dossier `region-ibira-camp`): the settler families beside the new road, the Council's boundary, the land officer. `ibira_camp` = titled / cleared / left.

Bento Arruda of the Landless Workers' Front shows you a sketch of the tents beside the road. Tuyú has the Council's filing with her. `[room: tuyu arruda]`

> **Bento Arruda:** "Ninety families, Madam President. They came from Tapira looking for land they could plant. Two of the men haven't dared put a seed order in because they don't know if they'll be here to use it."

> **Iracema Tuyú:** "The upper edge of the camp crosses the line our Council filed nine years ago. We are willing to discuss the public ground below the creek. Bring us the survey so the communities can see where the plots would end."

> **Land officer:** "Titles below the creek would need the survey and consultation first. We can put that work on the schedule, ask for the camp to be moved off the road, or leave it where it is for now."

A woman from the camp has been listening with a child asleep against her shoulder. She asks the land officer to point out the creek. He shows her where his finger crosses the blue line.

> **Woman from the camp:** "That's where my stove is. My boys sleep on the other side. If I give you my name today, where do I say we live?"

> **Iracema Tuyú:** "Come down with me when we're finished here. I'll show you where our people marked it. Bring the surveyor too, if he's coming."

The land officer writes her name on a separate sheet. He leaves the parcel number blank.

1. **"Title the plots below the creek, after the Council is consulted."** `[cost: 8 FC]` `[flag: ibira_camp = titled]` `[landless opinion +2]` `[indigenous opinion +1]` `[household +4 @ ibira]` `[+1 WELF]` `[-1 STRUCT]` `→ town`
   ↳ > **Bento Arruda:** "They will wait if there is a date on the paper."
   ↳ > **Land officer:** "I'll file the survey request and contact the Council before any titles go to the registry."
2. **"Move the camp off the road."** `[flag: ibira_camp = cleared]` `[stability +1 @ ibira]` `[landless opinion -2]` `[cv opinion -1]` `[+1 FORCE]` `→ town`
   ↳ > **Bento Arruda:** "I'll tell them who decided. I have to tell those with nowhere to go how long they have to find somewhere."
3. **"Leave it as it is for now."** `[flag: ibira_camp = left]` `→ town`
   ↳ > **Land officer:** "I'll keep the list. There'll be no new parcel numbers to give the families today."

## border | Across the River

⚙️ As in `term-dry-river` (foreign-regional dossier): the envoy of Tarev at the pier, with the thank-you line for a government that left the cartels alone. `tarev_stance` is written here only if no earlier host wrote it; the border crisis cannot fire in the turn it is written (`tarev_stance_turn`).

`[flag: tarev_border_heard = true]` A launch from the far bank is tied up below the works' jetty. The envoy of Tarev waits beside Celeste Aroun. `[room: reset aroun]`

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` **Envoy of Tarev:** "Chairman Morav asks me to thank the President. There has been calm on the river since your government took office. Our side appreciates a neighbour who does not go looking for trouble."

> `[if: !(flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened)]` **Envoy of Tarev:** "Chairman Morav regrets the incidents on the river. Tarev has no laboratories on its bank. We are prepared to cooperate, in an appropriate form."

> `[if: flag.tarev_stance]` **Celeste Aroun:** "Our position on the border is already on paper. The envoy has our copy. We can restate it here if he's asked for clarification."

1. **"Propose a joint river patrol."** `[show if: !flag.tarev_stance]` `[cost: 1 EPI]` `[flag: tarev_stance = joint]` `[flag: tarev_stance_host = ibira]` `[tarev relation +1]` `[cartels capacity_rv -1]` `[-1 IDEN]` `→ town`
   ↳ > **Envoy of Tarev:** "I'll take the proposal to the Chairman. Our offices can discuss the terms before either side announces a patrol."
2. **"Our police will follow them across the river if they must."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = pressure]` `[flag: tarev_stance_host = ibira]` `[tarev relation -2]` `[tarev aggressiveness_rv +2]` `[cartels capacity_rv -1]` `[veldmoor relation -1]` `[nf opinion +1]` `[+1 FORCE]` `[+1 IDEN]` `→ town`
   ↳ > **Envoy of Tarev:** "I will report the sentence exactly as you said it."
3. **"The border stays as it is."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = none]` `[flag: tarev_stance_host = ibira]` `→ town` `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` `[tarev relation +1]`
   ↳ > **Envoy of Tarev:** "Then we understand each other, Madam President."
4. **"I have nothing to add to what is on paper."** `[show if: flag.tarev_stance]` `→ town`
   ↳ > **Celeste Aroun:** "I'll give him another copy of our letter before he leaves."
