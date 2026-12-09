---
id: term-dry-river
title: "The Ibira at the Pier"
kind: briefing
location: upper-ibira
token: project
required: false
when: "flag.project1_awarded != 1"
background: president-office
portraits: [tuyu, arruda, aroun]
openingCast: []
chapter: 5
turn: 2
---

⚙️ The Ibira visit, first face (pacing dossier `term-dry-river`; merged plan 5.2, draft 2 section D): what the north looks like to a government that built its first project elsewhere. Gated on "no mine awarded in round one"; a government with the mine gets the other face at 6.1 (`region-ibira-landing`), and a government that takes the mine or the river network in round two gets both. Porto Jari is a river town on the upper Ibira: low water, gold dredges, a clinic boat that comes twice a month, a police post of six. Tone: plain, distant; patient people who expect nothing. Chapter question: what will you build or sell for the long run? Here the answer so far is "not here", and the town says so without complaint.
⚙️ People. Mayor Aurelio Jatobá: the same mayor who appears in `term-cartel-dominance` if that crisis fires, before or after this visit (he reads `cartel_dominance` here; that scene reads `done.term-dry-river` and `ibira_river_service`). He wants a boat or policemen and has stopped asking for both. A community health agent of the Ibira Peoples' Council, with Iracema Tuyú (the Council's spokeswoman). Bento Arruda of the Landless Workers' Front, who came upriver with settler families from Tapira's estates. The envoy of Tarev (Chairman Morav's government, across the river) with Celeste Aroun.
⚙️ Three items, each decided once across the two faces of the visit (a flag already written hides the item): the town's request (`ibira_river_service` = funded / policing / deferred / none), the settler camp (`ibira_camp` = titled / cleared / left; labour dossier `region-ibira-camp`), the river border (`tarev_stance`, written once by the first host taken: Pryce's hub at 4.2, Sadrah's at 4.3 or this visit; here joint / pressure / none). Leaving without taking an item is an answer (engine: src/game/chapter-five.ts chapterFiveSkips). Who answers later: the cartel meters (police on the river, a camp left to itself), the border crisis with Tarev (chapter 6; it cannot fire in the turn the stance was written, `tarev_stance_turn`), the final allocation (a deferred request), the Ibira campaign stop (the mayor as host or critic), the epilogue. Compass: clinic boat +1 WELF; police +1 FORCE; titling the plots +1 WELF and -1 STRUCT; clearing the camp +1 FORCE; pursuit across the river +1 FORCE and +1 IDEN; a joint patrol -1 IDEN.

## opening

The boat ties up below the pier of Porto Jari at low water. Someone on the pier holds the ladder steady while you climb.

Two dredges are working the far bank. The clinic boat is moored beside the pier with its engine cover off. At the top of the steps, a man waiting by the blue police post takes off his hat and comes down to meet you.

> **Mayor Jatobá:** "Madam President, I'm Aurelio Jatobá. I've been mayor here eleven years. Castelar was the last president to come down to this pier. You should have heard the plans he had for our river."

> `[if: flag.cartel_dominance && done.term-cartel-dominance]` **Mayor Jatobá:** "You saw this stretch of river when you came before. We have the same boats and the same staff at the post."

> `[if: flag.cartel_dominance && !done.term-cartel-dominance]` **Mayor Jatobá:** "Some of the families upriver have left. People ask me whether the clinic will still call there. I'm keeping the stops on the list until I hear from the crew."

> `[if: flag.cartel_war == true && flag.cartel_war_response == 'army']` **Mayor Jatobá:** "You will excuse the sandbags at the post. Since the war began the boats come when the army says they can."

> `[if: flag.cartel_war == true && flag.cartel_war_response != 'army']` **Mayor Jatobá:** "You will excuse the sandbags at the post. Since the war began the boats come when the federal police have searched them, and there are nine policemen for the whole river."

> `[if: !flag.cartel_dominance && flag.cartel_war != true && (flag.cartel_line == 'ignore' || flag.cartels_softened)]` **Mayor Jatobá:** "It's quiet here now. I take it you'd prefer to leave it at that, Madam President."

> `[if: flag.project.5 || flag.project.1]` **Mayor Jatobá:** "I hear the capital has been looking at the Ibira again. If there is a plan that covers this landing, please send me a copy."

> `[if: !flag.project.5 && !flag.project.1]` **Mayor Jatobá:** "The investment papers I saw were for somewhere else. I brought you the list of stops for our boat. Most of the places on it have no road to a clinic."

→ pier

## pier

⚙️ Hub. Each item is offered while its flag is unset. The exit is always there.

1. **"What does the town need?"** `[show if: !flag.ibira_river_service]` `→ request`
2. **"Who are the families camped by the road?"** `[show if: !flag.ibira_camp]` `→ camp`
3. **"Minister Aroun says someone has crossed the river to see me."** `[show if: !flag.tarev_border_heard]` `→ border`
4. **"Take the afternoon boat back."** `→ END`
   ↳ > **Mayor Jatobá:** "Safe water, Madam President. We will be here."

## request | One Request

⚙️ The mayor asks for one thing and names two. The clinic boat (the health agent's ask: it runs twice a month and has no mechanic) or the police post (his own: six men for two hundred kilometres of river). Deferring puts it in the final allocation file (6.2 reads `ibira_river_service == 'deferred'`). Refusing politely is `none`.

> **Community health agent:** "The clinic boat comes twice a month when the engine runs. Last month it came once. I sent three women downriver in a fishing boat."

The health agent shows you the list she checks when the boat comes in. Two dates have been crossed out.

> **Community health agent:** "One woman came back the next morning. Her husband had taken the boat out to work without knowing she'd need it again. With a regular day I could tell her when to ask him to stay."

> **Mayor Jatobá:** "The post has six officers. It covers the landings as well as the town. I know you have other places asking for staff. I'd take the boat or the post if you can give us one."

1. **"Fund the clinic boat: a mechanic, fuel, every week."** `[cost: 4 FC]` `[flag: ibira_river_service = funded]` `[approval_rv +3 @ ibira]` `[health +4 @ ibira]` `[indigenous opinion +1]` `[+1 WELF]` `→ pier`
   ↳ > **Community health agent:** "I'll speak to the crew about the mechanic and fuel. When they confirm a day each week, I'll put the dates here at the pier."
2. **"Reinforce the police post."** `[cost: 3 FC]` `[flag: ibira_river_service = policing]` `[cartels capacity -1]` `[stability_rv +1 @ ibira]` `[indigenous opinion -1]` `[+1 FORCE]` `→ pier`
   ↳ > **Mayor Jatobá:** "I'll find beds once I know how many officers can come. We still have this notice for the clinic boat. I'll leave it where people can find it."
3. **"It goes in the final allocation file, with my name on it."** `[flag: ibira_river_service = deferred]` `→ pier`
   ↳ > **Mayor Jatobá:** "Give me the Treasury's reference when you have it. I'll use the present boat schedule until there's an allocation."
4. **"I can't promise either today."** `[flag: ibira_river_service = none]` `→ pier`
   ↳ > **Mayor Jatobá:** "Then you are the first one who said so on the pier and not in a letter."

## camp | The Camp by the Road

⚙️ The settler camp (labour dossier `region-ibira-camp`). About ninety families from Tapira's estates, landless, camped on public land where the road meets the river. Bento Arruda speaks for them: he wants title. Iracema Tuyú says the camp's edge crosses the boundary the Council claims: she wants to be asked first. The federal land officer says what the law allows. Earlier decision answered for: the Tauá consultation, if there was one (`taua_consulted`). `ibira_camp` = titled / cleared / left. A camp left to itself is where the Red Tree hires (it weighs on `cartel_dominance`).

Bento Arruda, who speaks for the Landless Workers' Front, has spread a sketch of the camp over the end of a bench. Iracema Tuyú, the Ibira Peoples' Council's spokeswoman, lays the Council's filed boundary beside it. `[room: reset arruda tuyu]`

> **Bento Arruda:** "Ninety families, Madam President. They cut cane in Tapira until the mills mechanised. We came here looking for ground the families could plant without being told to move on. I want the registry to tell us which plots it can title."

> **Iracema Tuyú:** "Part of it is public land. The upper edge crosses the line our Council filed nine years ago. We are willing to discuss the ground below the creek. Bring the survey to the Council so the communities can see where each plot ends."

> `[if: flag.taua_consulted]` **Iracema Tuyú:** "At Tauá you gave the councils a chance to speak before you decided where the work would go. Could we do that here too?"

> **Land officer:** "For titles below the creek I'd need a survey and the result of the consultation. Allow a season for that work. You can also ask the federal authorities to move the camp off the road, or leave it where it is for now."

A woman from the camp has been listening with a child asleep against her shoulder. She asks the land officer to point out the creek. He shows her where his finger crosses the blue line.

> **Woman from the camp:** "That's where my stove is. My boys sleep on the other side. If I give you my name today, where do I say we live?"

> **Iracema Tuyú:** "Come down with me when we're finished here. I'll show you where our people marked it. Bring the surveyor too, if he's coming."

The land officer writes her name on a separate sheet. He leaves the parcel number blank.

1. **"Title the plots below the creek, after the Council is consulted."** `[cost: 8 FC]` `[flag: ibira_camp = titled]` `[landless opinion +2]` `[indigenous opinion +1]` `[household +4 @ ibira]` `[+1 WELF]` `[-1 STRUCT]` `→ pier`
   ↳ > **Bento Arruda:** "A season is a long time in a tent. They will wait if there is a date on the paper."
   ↳ > **Land officer:** "I'll register the survey request and arrange a meeting with the Council. I'll leave the parcel numbers blank until we've checked the line."
2. **"Move the camp off the road."** `[flag: ibira_camp = cleared]` `[stability +1 @ ibira]` `[landless opinion -2]` `[cv opinion -1]` `[+1 FORCE]` `→ pier`
   ↳ > **Bento Arruda:** "I'll tell them who decided. Some have no place to go back to in Tapira. I'll need to tell them how much time they have to find somewhere else."
3. **"Leave it as it is for now."** `[flag: ibira_camp = left]` `→ pier`
   ↳ > **Land officer:** "I'll keep the list of households. I have no authority to issue a title against it today."

## border | Across the River

⚙️ The river border (foreign-regional dossier, regional options of `diplomacy-tarev-river`). Tarev is the other bank. The cartels' laboratories are there and Tarev denies it. Its envoy has crossed to meet the President at the pier, with Aroun. If the stance on the border was already written at 4.2 or 4.3 (`tarev_stance`), the envoy only answers for it. If the government ignored or eased off the cartels, the envoy first thanks Kunasai for the calm on the river: a compliment nobody wants (draft 2, section D). Otherwise three options: a joint patrol (costs influence abroad), pursuit across the river (the hard line; it feeds the border crisis of chapter 6), or leaving the border as it is. The crisis cannot fire in the turn the stance is written.

`[flag: tarev_border_heard = true]` A launch from the far bank is tied up below the dredges. The envoy of Tarev waits beside Celeste Aroun, with his hat in his hand. `[room: reset aroun]`

> `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` **Envoy of Tarev:** "Chairman Morav asks me to thank the President. There has been calm on the river since your government took office. Our side appreciates a neighbour who does not go looking for trouble."

> `[if: !(flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened)]` **Envoy of Tarev:** "Chairman Morav regrets the incidents on the river. Tarev has no laboratories on its bank. We have said so, and we are prepared to cooperate, in an appropriate form."

> **Celeste Aroun:** "His government has offered to talk. I'd ask for written terms before either side announces a patrol."

> `[if: flag.tarev_stance == 'federation']` **Envoy of Tarev:** "We have noted your arrangements with the Federation. My government asked what part in the river discussions you expect it to have."

> `[if: flag.tarev_stance == 'zharan']` **Envoy of Tarev:** "Our friends in Zharan have spoken to us on your behalf. We listened, as one listens to a creditor."

> `[if: flag.tarev_stance == 'joint' || flag.tarev_stance == 'pressure' || flag.tarev_stance == 'none']` **Celeste Aroun:** "Our position on the border is already on paper. He came to see whether you would repeat it to his face."

1. **"Propose a joint river patrol."** `[show if: !flag.tarev_stance]` `[cost: 1 EPI]` `[flag: tarev_stance = joint]` `[flag: tarev_stance_host = ibira]` `[tarev relation +1]` `[cartels capacity_rv -1]` `[-1 IDEN]` `→ pier`
   ↳ > **Envoy of Tarev:** "I'll send the Chairman your proposal. Our ministries can discuss what both sides would agree to before we announce anything."
2. **"Our police will follow them across the river if they must."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = pressure]` `[flag: tarev_stance_host = ibira]` `[tarev relation -2]` `[tarev aggressiveness_rv +2]` `[cartels capacity_rv -1]` `[veldmoor relation -1]` `[nf opinion +1]` `[+1 FORCE]` `[+1 IDEN]` `→ pier`
   ↳ > **Envoy of Tarev:** "I'll report your words to the Chairman exactly as you said them. I'm afraid he's likely to quote them back to you."
3. **"The border stays as it is."** `[show if: !flag.tarev_stance]` `[flag: tarev_stance = none]` `[flag: tarev_stance_host = ibira]` `→ pier` `[if: flag.cartel_line == 'ignore' || flag.cartel_line == 'soften' || flag.cartels_ignored || flag.cartels_softened]` `[tarev relation +1]`
   ↳ > **Envoy of Tarev:** "Then we understand each other, Madam President."
4. **"I have nothing to add to what is on paper."** `[show if: flag.tarev_stance]` `→ pier`
   ↳ > **Celeste Aroun:** "That should do it. He can tell the Chairman he's heard it from you himself."
