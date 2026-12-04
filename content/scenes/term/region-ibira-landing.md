---
id: region-ibira-landing
title: "The Meeting at the Landing"
kind: briefing
location: ibira
required: false
when: "flag.project1_awarded == 1 || flag.great_project2 == 1 || flag.great_project2 == 5"
background: president-office
portraits: [tuyu, arruda, aroun]
chapter: 6
turn: 1
---

⚙️ The Ibira visit, second face (merged plan 5.2 and 6.1, draft 2 section D): for a government with the mine or the river network. The first item is the approved consent meeting about a landing the concession plan left out; then the same three items as the other face (`term-dry-river`, 5.2), each decided once across the two: the town's request, the settler camp, the river border. A government that took the mine or the river in round two has usually played the other face already and finds those items settled; then the visit is the landing alone. People: a representative of the river community; Mayor Aurelio Jatobá of Porto Jari (the same mayor as in `term-dry-river` and in `term-cartel-dominance`); Iracema Tuyú; Bento Arruda; the envoy of Tarev with Celeste Aroun. Chapter 6 asks what comes due: here it is the consent nobody asked for when the project was chosen.
⚙️ Flags: `ibira_landing` = suspended / revision / excluded (read by `term-award-2-5`: the work order for agreed landings is offered only when this part was neither suspended nor sent back for revision); then `ibira_river_service`, `ibira_camp`, `tarev_stance` as in the other face. Who answers later: the same readers as `term-dry-river`. Compass on the three shared items as there. The landing options keep their approved wording and are left unmarked: suspending is by rights -1 STRUCT and proceeding +1 STRUCT, but the first is the answer the calibrated routes take by default (listed for the next calibration, _COMPASS-COVERAGE.md).

## opening

The community representative asks the official beside you to move the map closer. She points to a landing omitted from the concession plan.

> **Representative:** “The company has called this an unused stretch of river. That's where our boat stops.”

> **Lara:** “Did anyone from the company come here?”

> **Representative:** “They spoke to the town hall. We found out when the surveyors arrived.”

She asks for a pencil. At the edge of the surveyor's blue line she draws a short stroke up the bank, then another one further inland.

> **Representative:** "First mark's where my father ties up this month. In the rains he takes the boat up to the second. Which one would you put on your map?"

The official turns the plan over to check its date. It was drawn in the dry season.

> **Lara:** "Where do people come down to meet him?"

> **Representative:** "There's a path between those marks. If a fence goes across it, it doesn't matter where he ties up."

She leaves the pencil on the plan. The surveyor waits for your instruction before he adds anything to his copy.

1. **"Suspend this part until the territory and access are settled."** `[flag: ibira_landing = suspended]` `→ town`
   ↳ > **Representative:** "Bring it back here before anyone marks the ground again."
2. **"Offer a revised concession with access and environmental conditions."** `[flag: ibira_landing = revision]` `→ town`
   ↳ > **Representative:** "We will review the map when it comes back. This is not our agreement yet."
3. **"Proceed where the government has authority."** `[flag: ibira_landing = excluded]` `→ town`
   ↳ > **Official:** "I will show which sections are clear and which remain contested."

## town

⚙️ Hub: the rest of the visit, at the pier of Porto Jari. The mayor greets her by how the river stands (the cartels' order, a war, or neither). Each item is offered while its flag is unset. The exit is always there.

> `[if: !flag.ibira_river_service || !flag.ibira_camp || !flag.tarev_border_heard]` **Mayor Jatobá:** "Madam President. Aurelio Jatobá, mayor of Porto Jari. The works are the capital's business. The town has business of its own, if you have the afternoon."

> `[if: flag.cartel_dominance]` **Mayor Jatobá:** "You know how the town is kept. I will not pretend to you that the works changed it."

> `[if: flag.cartel_war == true && flag.cartel_war_response == 'army']` **Mayor Jatobá:** "The works have soldiers on the road now. The town has six policemen, as before."

> `[if: flag.cartel_war == true && flag.cartel_war_response != 'army']` **Mayor Jatobá:** "The works have federal police on the road now, and a prosecutor who sleeps at the post. The town has six policemen, as before."

1. **"What does the town need?"** `[show if: !flag.ibira_river_service]` `→ request`
2. **"Who are the families camped by the road?"** `[show if: !flag.ibira_camp]` `→ camp`
3. **"Minister Aroun says someone has crossed the river to see me."** `[show if: !flag.tarev_border_heard]` `→ border`
4. **"Take the afternoon boat back."** `→ END`

## request | One Request

⚙️ As in `term-dry-river`: the clinic boat or the police post, deferred or refused. `ibira_river_service`.

> **Community health agent:** "The clinic boat comes twice a month when the engine runs. The company's doctor sees the company's men."

> **Mayor Jatobá:** "And the post has six men. I do not ask you for both. I have learned to ask for one."

1. **"Fund the clinic boat: a mechanic, fuel, every week."** `[cost: 4 FC]` `[flag: ibira_river_service = funded]` `[approval_rv +3 @ ibira]` `[health +4 @ ibira]` `[indigenous opinion +1]` `[+1 WELF]` `→ town`
   ↳ > **Community health agent:** "Every week. I will write the days on the pier so people believe it."
2. **"Reinforce the police post."** `[cost: 3 FC]` `[flag: ibira_river_service = policing]` `[cartels capacity -1]` `[stability_rv +1 @ ibira]` `[indigenous opinion -1]` `[+1 FORCE]` `→ town`
   ↳ > **Mayor Jatobá:** "Twelve men, then. Tell them who pays them, and tell them often."
3. **"It goes in the final allocation file, with my name on it."** `[flag: ibira_river_service = deferred]` `→ town`
   ↳ > **Mayor Jatobá:** "A file. Good. I will ask your Treasury for its number."
4. **"I can't promise either today."** `[flag: ibira_river_service = none]` `→ town`
   ↳ > **Mayor Jatobá:** "Then you said so on the pier and not in a letter."

## camp | The Camp by the Road

⚙️ As in `term-dry-river` (labour dossier `region-ibira-camp`): the settler families beside the new road, the Council's boundary, the land officer. `ibira_camp` = titled / cleared / left.

> **Bento Arruda:** "Ninety families, Madam President. They followed the new road here because a road means work. This is public land and nobody is using it. Give them paper and they will plant."

> **Iracema Tuyú:** "The upper edge of that camp is inside the line our Council filed nine years ago. They can stay below the creek. Ask us before you draw above it."

> **Land officer:** "I can title the plots below the creek after a consultation. Or the federal police can move the camp off the road. Or it stays as it is, and I file nothing."

A woman from the camp has been listening with a child asleep against her shoulder. She asks the land officer to point out the creek. He shows her where his finger crosses the blue line.

> **Woman from the camp:** "That's where my stove is. My boys sleep on the other side. If I give you my name today, where do I say we live?"

> **Iracema Tuyú:** "Come down with me when we're finished here. I'll show you where our people marked it. Bring the surveyor too, if he's coming."

The land officer writes her name on a separate sheet. He leaves the parcel number blank.

1. **"Title the plots below the creek, after the Council is consulted."** `[cost: 8 FC]` `[flag: ibira_camp = titled]` `[landless opinion +2]` `[indigenous opinion +1]` `[household +4 @ ibira]` `[+1 WELF]` `[-1 STRUCT]` `→ town`
   ↳ > **Bento Arruda:** "They will wait if there is a date on the paper."
2. **"Move the camp off the road."** `[flag: ibira_camp = cleared]` `[stability +1 @ ibira]` `[landless opinion -2]` `[cv opinion -1]` `[+1 FORCE]` `→ town`
   ↳ > **Bento Arruda:** "Then they go back to Tapira with nothing, and I tell them who decided."
3. **"Leave it as it is for now."** `[flag: ibira_camp = left]` `→ town`
   ↳ > **Land officer:** "Then I file nothing. Somebody else will offer them work before we do."

## border | Across the River

⚙️ As in `term-dry-river` (foreign-regional dossier): the envoy of Tarev at the pier, with the thank-you line for a government that left the cartels alone. `tarev_stance` is written here only if no earlier host wrote it; the border crisis cannot fire in the turn it is written (`tarev_stance_turn`).

`[flag: tarev_border_heard = true]` A launch from the far bank is tied up below the works' jetty. The envoy of Tarev waits beside Celeste Aroun.

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` **Envoy of Tarev:** "Chairman Morav asks me to thank the President. There has been calm on the river since your government took office. Our side appreciates a neighbour who does not go looking for trouble."

> `[if: !(flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened)]` **Envoy of Tarev:** "Chairman Morav regrets the incidents on the river. Tarev has no laboratories on its bank. We are prepared to cooperate, in an appropriate form."

> `[if: flag.tarev_stance]` **Celeste Aroun:** "Our position on the border is already on paper. He came to see whether you would repeat it to his face."

1. **"Propose a joint river patrol."** `[show if: !flag.tarev_stance]` `[cost: 1 EPI]` `[flag: tarev_stance = joint]` `[flag: tarev_stance_host = ibira]` `[tarev relation +1]` `[cartels capacity_rv -1]` `[-1 IDEN]` `→ town`
   ↳ > **Envoy of Tarev:** "The Chairman will be pleased to announce it."
2. **"Our police will follow them across the river if they must."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = pressure]` `[flag: tarev_stance_host = ibira]` `[tarev relation -2]` `[tarev aggressiveness_rv +2]` `[cartels capacity_rv -1]` `[veldmoor relation -1]` `[nf opinion +1]` `[+1 FORCE]` `[+1 IDEN]` `→ town`
   ↳ > **Envoy of Tarev:** "I will report the sentence exactly as you said it."
3. **"The border stays as it is."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = none]` `[flag: tarev_stance_host = ibira]` `→ town` `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` `[tarev relation +1]`
   ↳ > **Envoy of Tarev:** "Then we understand each other, Madam President."
4. **"I have nothing to add to what is on paper."** `[show if: flag.tarev_stance]` `→ town`
   ↳ > **Celeste Aroun:** "That will do. He has his sentence to take home."
