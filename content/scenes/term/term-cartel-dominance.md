---
id: term-cartel-dominance
title: "The Calm in Porto Jari"
kind: crisis
location: upper-ibira
token: security
required: true
order: -18
background: president-office
portraits: [salgado, tuyu, kesht]
---

⚙️ Crisis scene (content/crises.json `cartel_dominance`; cartels dossier, "concede into dominance" and "ignore"). Fires from 5.1 when the cartels were left alone or accommodated while still strong: the softened pressure of 1.1, the informants left untouched at 2.1 (`informants == 4`), a deal or a year of looking elsewhere at 3.3 (`cartel_accommodation`, `cartel_line == 'ignore'`), a toll paid on a project (`cartel_toll`). Porto Jari is a river town on the upper Ibira. What Lara sees is order: the boats run on time, the market is open late, nobody files complaints. Tone: unsettling calm. Nobody threatens anyone.
⚙️ People. Mayor Aurelio Jatobá of Porto Jari is the same mayor who receives her on the Ibira visit (`term-dry-river` at 5.2 or `region-ibira-landing` at 6.1): if that visit came first he reminds her of it and of what she answered (`ibira_river_service`); if this scene comes first, the visit reads `cartel_dominance`. He wants his town left in peace and is no longer sure by whom. Iracema Tuyú (Ibira Peoples' Council) names the families who left. Salgado is on the telephone from the capital with the Federation's demand (cartels dossier, review 2b): cooperate on the river or lose the certification; it is answered the turn after (src/game/security.ts), unless Kunasai already cooperates (`security_coop.federation`). Kesht answers one question by telephone.
⚙️ The decision. "Leave it" writes `cartel_dominance` and starts the approved package (src/game/security.ts: Ibira's calm frozen, living conditions falling slowly in Ibira and Ibicuí, part of Ibira's output off the books, a toll on what the mine ships, corruption again each year, Kesht's patience; the votes the organisations deliver and the scandal if exposed are in src/game/election.ts). "Take it back" clears the accommodation and re-enters the patient path late, at a price (`dominance_retaken` weighs on the war meter). Who answers later: the mayor on the Ibira visit, Salgado and Kesht at the case lists (7.2), the Ibira campaign stop (8.2, where the hall can be filled for her), the epilogue. Compass: leaving it -2 FORCE; taking it back +1 FORCE; denouncing it +1 STRUCT.

## opening

Porto Jari has one street that follows the river and one that leaves it. The boat from Tapira is on time. The market is still open at nine in the evening, which the district officer says it never was.

The mayor, Aurelio Jatobá, meets you at the landing himself.

> `[if: done.term-dry-river || done.region-ibira-landing]` **Mayor Jatobá:** "Madam President. You have been to my pier before. You see it is tidier."

> `[if: !done.term-dry-river && !done.region-ibira-landing]` **Mayor Jatobá:** "Madam President. I am Aurelio Jatobá. I have been mayor here for eleven years. You will find the town quiet."

> `[if: flag.cartel_accommodation >= 1]` **Mayor Jatobá:** "I want to thank the government for understanding the region. Since the winter nobody has been shot on this street."

> `[if: !flag.cartel_accommodation && (flag.cartel_line == 'ignore' || flag.cartels_ignored)]` **Mayor Jatobá:** "Nobody in the capital asked us for anything this year. So we made our own arrangements. They work."

> `[if: flag.ibira_river_service == 'policing']` **Mayor Jatobá:** "The men you sent are still at the police post. They get paid on time these days. Somebody here took care of that for you."

> `[if: flag.cartel_toll]` **Mayor Jatobá:** "The company at the works pays what everyone pays. It is not much, and the road is safe."

Iracema Tuyú of the Ibira Peoples' Council has come down from the upper landing. She waits until he has finished.

> **Iracema Tuyú:** "Has he told you who's gone? Four families from the upper landing since March. Our health agent went too. And who would we have gone to with a complaint?"

The mayor hands you his telephone. The Justice minister is calling from the capital.

> `[if: !flag.security_coop.federation]` **Renata Salgado:** "The Arennian embassy called an hour ago. They say that either we cooperate with them on the river or they stop certifying us as a government that fights this trade. I told them you were in Ibira. They knew."

> `[if: flag.security_coop.federation == 'full']` **Renata Salgado:** "The Arennian liaison has asked its embassy what the agreement means now that people are taking complaints out of the district offices. I need to be able to give them an answer."

> `[if: flag.security_coop.federation == 'limited']` **Renata Salgado:** "The Arennian embassy asked whether we will widen the agreement beyond liaison. It wants to know what the police post can still take up."

> `[if: flag.initiative.anticorruption]` **Renata Salgado:** "I've got the names of three municipal officials there on my list. If you want me to leave them alone, I'd appreciate it if you'd tell me yourself while I've got you on the phone."

→ decide

## decide

1. **"Darian, who runs this town now?"** `[once]` `[flag: cartel_order_names = true]` `→ decide`
   ↳ > **Darian Kesht:** "The Red Tree has people here taking payments and answering complaints. Around the Katanaí terminal the Piranhas have established the same practice. I have eleven names. Justice still needs statements it can put before a judge."
2. **"Leave it as it is."** `[flag: cartel_dominance = true]` `[flag: corruption += 1]` `[tarev relation +1]` `[veldmoor relation -1]` `[indigenous opinion -2]` `[kesht loyalty -1]` `[salgado loyalty -2]` `[cartels opinion +2]` `[-2 FORCE]` `[flag: voice += 1]` `[flag: path_corrupt += 1]` `→ END` `[if: flag.initiative.anticorruption]` `[salgado loyalty -2]`
   ↳ > **Mayor Jatobá:** "I'll tell them you came down, saw how quiet things were and went home. I think they'll be quite happy with that."
3. **"We take it back, town by town. Starting here."** `[show if: flag.budget.defense == 'regular' || flag.budget.defense == 'high']` `[cost: 6 FC]` `[flag: cartel_accommodation = 0]` `[flag: cartel_line = quiet]` `[flag: dominance_retaken = true]` `[cartels capacity_rv -3]` `[cartels opinion -2]` `[salgado loyalty +1]` `[kesht loyalty +1]` `[stability -2 @ ibira]` `[+1 FORCE]` `[flag: path_hold += 1]` `→ END`
   ↳ > **Mayor Jatobá:** "And after you get back on that boat, Madam President? I'm the one they'll come and see. Please have the police here before you announce anything."
4. **"I will say in the capital what this calm is."** `[show if: flag.budget.defense != 'regular' && flag.budget.defense != 'high']` `[flag: cartel_accommodation = 0]` `[flag: cartel_line = pressure]` `[flag: cartels_watch_loud = true]` `[flag: dominance_retaken = true]` `[cartels opinion -1]` `[salgado loyalty +1]` `[+1 STRUCT]` `→ END`
   ↳ > **Renata Salgado:** "I'll open the cases. Defense has no staff to send on the budget it has. Tell the town which office will take the complaints in the meantime."
