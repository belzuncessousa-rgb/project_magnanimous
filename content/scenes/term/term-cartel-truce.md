---
id: term-cartel-truce
title: The River
kind: briefing
location: capital
token: security
required: true
scheduled: true
when: "done.p2-files"
order: 5
portraits: [kesht, salgado, voss, livia]
background: president-office
chapter: 3
turn: 3
follows: p2-files   # merged by meeting (revision, December 2026): the security cabinet does not leave the room between the files and the cartels' line
---

⚙️ The last item of the security cabinet and the mid-point of the cartel arc (cartels-security dossier, "press, loosen or keep"; merged plan 3.3). Same room and people as `p2-files`, played right after it; required, with "ignore" among the answers, so nobody passes 3.3 without a line on the river. The truce between the Red Tree (rivers of Ibira) and the Blue Piranhas (city peripheries) is breaking. Darian Kesht has the map and patience; Renata Salgado has cases and a conscience, and will not be party to an understanding; General Voss can start an operation and cannot say how it ends; Livia Harvan keeps the door and the minutes. Tone: a calm, procedural room discussing something that is not calm. This is the FORCE decision of chapter 3.
⚙️ Earlier decisions answered for, each by the minister who lives with it: the line of the Blue Room (`cartel_line`: Salgado counts what ten months of it left in her files), the three names of March (`informants`: Kesht says what he can still see), the arrests (`cartels_provoked`: he has men watching the roads to the Residence), a tacit calm (`cartel_accommodation`: somebody on the river believes there is an understanding), and the first budget (`initiative.border_staff`: whether Voss has boats; `judicial_target`: whether the courts' new capacity went to the river cases).
⚙️ Five answers, all kept. Keep building the cases: one step toward the patient line and no further (author, 1 December: the cabinet must not undo the Blue Room cheaply). From quiet, pressure or ignore it writes `cartel_line = quiet`; after an understanding (`soften`) it writes only `cartel_line = ignore` and `cartel_cases_late`: the understanding is withdrawn, but ten months of thin files are not made up in an afternoon, and Salgado says so. A tacit calm is retracted (`cartel_accommodation = 0`, `cartel_retracted`). Move now: `cartel_strike`, `cartels_provoked`, `cartel_line = pressure`, lasting capacity taken from them, money, the roads to the Residence. Let the Piranhas push the Tree out (offered only after a soft or absent line): `cartel_accommodation = 2`, `cartel_backed = piranhas`, `cartel_line = soften`, a rule bent (the voice follows). Keep it quiet: `cartel_accommodation = 2`, `cartel_line = soften`. Not this year: `cartel_line = ignore`. Compass: moving now +2 FORCE; either understanding -1 FORCE; the cases and "not this year" move nothing. Course: the operation is an outcome forced; either understanding is a rule bent.
⚙️ Who answers for it. The contractor on the Tauá road at 4.1 (`p3-project-incident`: under an understanding he "already pays someone"). The Federation's ambassador at 4.2 (`power-pryce-return`: security cooperation is offered to a government that struck or made a deal). From 5.1 the two meters of chapter 5, which this scene does not build: a strike or a provocation while the cartels are still strong leads to the cartel war (`term-cartel-war`: a burned post upriver, a bus in the periphery); an understanding or a river left alone leads to dominance (`term-cartel-dominance`: the mayor of a river town who thanks the government for "understanding the region"). The palace chain reads `cartels_provoked`. Kesht and Salgado again at the case lists (7.2, `term-case-lists`), where `cartel_backed` decides which organisation ends the term stronger; the campaign stops in Ibira and Ibicuí; the epilogue. Warnings spoken here, a turn or more before anything terminal: Voss on a war started too early, Kesht on the Residence, Kesht on a calm that is not the state's.

## opening

Kesht unrolls the map of Ibira across the space the clerk cleared for him. The rivers are drawn in two colours.

> **Darian Kesht:** "Since last autumn the Red Tree has had the rivers and the Blue Piranhas have had the cities. That arrangement is ending. The Piranhas raised what they charge on containers at Katanaí. The Tree answered by moving its stores upriver."

> `[if: flag.project.1]` **Darian Kesht:** "Upriver means the tributary below the Tauá Hills, where your mining road is going."

> `[if: !flag.project.1]` **Darian Kesht:** "Upriver means the landings, where there is one police post for a day's travel by boat."

> `[if: flag.informants == 1]` **Darian Kesht:** "Since the arrests in March both organisations have changed their people. I know less about what goes on there now. At least they know we're prepared to act."

> `[if: flag.informants == 2]` **Darian Kesht:** "The two men we left in place on the river are how I know this a month before the newspapers. The man at the port tells us what the Piranhas are charging."

> `[if: flag.informants == 3]` **Darian Kesht:** "They've replaced all three of the people we moved in March. It took them barely a season. I've got the names of the new people, though I don't know much about them yet."

> `[if: flag.informants == 4]` **Darian Kesht:** "The three names from March are at the same desks. Nobody has asked me to do anything about them."

> `[if: flag.cartel_line == 'quiet']` **Renata Salgado:** "We've spent ten months gathering evidence quietly, as you asked. I could take four cases to a judge tomorrow. If you asked me how many would end in a conviction, I couldn't give you one."

> `[if: flag.cartel_line == 'pressure']` **Renata Salgado:** "In January you said in public that we were watching. They heard it. So did the witnesses, and fewer of them come to my offices now."

> `[if: flag.cartel_line == 'ignore']` **Renata Salgado:** "We put other cases first in January. That was ten months ago. If you want us to take these up now, we'll need time to catch up on the statements."

> `[if: flag.cartel_line == 'soften']` **Renata Salgado:** "We put off the operations in Ibira in January. It's been quiet on the river since then. I wish I could tell you we'd had something to do with it."

> `[if: flag.judicial_target == 1]` **Renata Salgado:** "We used the extra time the courts gave us for the river cases. I doubt we'd have a case left without it."

> `[if: flag.cartel_accommodation >= 1]` **Darian Kesht:** "Somebody on the river believes there is an understanding with this government. I did not tell them so. Nobody told them otherwise."

> `[if: flag.cartels_provoked]` **Darian Kesht:** "One more observation. Since the arrests, men who are not ours have been watching the roads to the Residence. I would look at your detail."

> `[if: flag.initiative.border_staff]` **Aldric Voss:** "The border staff you funded gives me crews and boats on the upper river. I can hold two landings for as long as I am paid to."

> `[if: !flag.initiative.border_staff]` **Aldric Voss:** "My patrol boats on that river are older than the lieutenants in them. I can make a show of force. I cannot hold a landing."

→ questions

## questions

1. **"Why is it breaking now?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "Money. The port is worth more every year and the river is not. The Piranhas want the rivers too. The Tree wants a share of the port."
2. **"What happens if the government does nothing?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "One of them wins. Whichever it is will be stronger than either of them is today, and it will keep the calm itself."
3. **"General, could the army end it?"** `[once]` `→ questions`
   ↳ > **Aldric Voss:** "The army can start it this month. If we go in while they are this strong, they will not answer on the river. They will answer in the cities, and I cannot tell you when it stops."
4. **"Here is the government's line."** `→ decide`

## decide | The Line

⚙️ The decision. The third answer is offered only to a government whose line so far was soft or absent (`cartel_accommodation >= 1`, or `cartel_line` ignore or soften): Kesht would not carry that message for anyone else. The first answer is the patient one and commits nothing new.

1. **"Keep building the cases. No operation yet."** `[if: flag.cartel_line != 'soften']` `[flag: cartel_line = quiet]` `[if: flag.cartel_line == 'soften']` `[flag: cartel_cases_late = true]` `[if: flag.cartel_line == 'soften']` `[flag: cartel_line = ignore]` `[if: flag.cartel_accommodation]` `[flag: cartel_retracted = true]` `[flag: cartel_accommodation = 0]`
   ↳ `[if: flag.cartel_retracted]` > **Darian Kesht:** "I'll make it clear to the people on the river that there's no agreement with us. I expect we'll hear from them."
   ↳ `[if: flag.cartel_cases_late]` > **Renata Salgado:** "I'll have my staff go back through the files. We have months of statements and records still to collect before I can give you a date for any of them."
   ↳ `[if: !flag.cartel_cases_late]` > **Renata Salgado:** "I'll keep the people working on these files where they are. I'll tell you when I have enough to bring a case before a judge."
2. **"Move now, in Ibira and in Katanaí."** `[cost: 10 FC]` `[cartels capacity_rv -4]` `[cartels suspicion +20]` `[approval +2 @ tekoku, tapira]` `[stability -2 @ ibira]` `[voss loyalty +1]` `[+2 FORCE]` `[flag: cartel_strike = true]` `[flag: cartels_provoked = true]` `[flag: cartel_line = pressure]` `[flag: path_harden += 1]` `[if: flag.cartel_accommodation]` `[flag: cartel_retracted = true]` `[flag: cartel_accommodation = 0]`
   ↳ > **Aldric Voss:** "Two weeks to move the boats. The police take the port the same morning."
   ↳ > **Darian Kesht:** "They will answer, Madam President. I'd have the roads to the Residence looked at before they do."
3. **"Let the Piranhas know we won't be in their way while they push the Tree off the river."** `[show if: flag.cartel_accommodation >= 1 || flag.cartel_line == 'ignore' || flag.cartel_line == 'soften']` `[cartels capacity_rv -3]` `[salgado loyalty -3]` `[-1 FORCE]` `[flag: cartel_accommodation = 2]` `[flag: cartel_backed = piranhas]` `[flag: cartel_line = soften]` `[flag: corruption += 1]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ > **Renata Salgado:** "I did not hear that sentence. I would like the minutes to show I had left the room."
   ↳ > **Darian Kesht:** "I know who can carry it. It will be nobody on a payroll."
   ↳ `[if: flag.voice_tone == 'tentative']` *One organisation is easier to watch than two. It is only for a year.*
   ↳ `[if: flag.voice_tone == 'fluent']` *The Tree goes, and nobody in this room has to sign anything.*
   ↳ `[if: flag.voice_tone == 'bored']` *One is easier than two.*
   ↳ `[if: flag.voice_tone == 'hold']` *You have chosen which of them stays. Renata walked out so she would not have to hear it.*
   ↳ `[if: flag.voice_tone == 'harden']` *The Tree goes. The Piranhas will learn later whose river it is.*
4. **"Keep it quiet. Whatever keeps the river calm."** `[kesht loyalty -3]` `[cartels opinion +1]` `[-1 FORCE]` `[flag: cartel_accommodation = 2]` `[flag: cartel_line = soften]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ > **Darian Kesht:** "A calm river that is not ours. I've worked for other governments that were happy with that, Madam President. In my experience, the people you make that arrangement with keep asking for more."
   ↳ `[if: flag.voice_tone == 'tentative']` *Nobody is being shot on the river this month. That has to count for something.*
   ↳ `[if: flag.voice_tone == 'fluent']` *A calm river and a free year. You have paid more for less.*
   ↳ `[if: flag.voice_tone == 'bored']` *Calm is calm.*
   ↳ `[if: flag.voice_tone == 'hold']` *You have told three ministers to look away, and they heard you.*
   ↳ `[if: flag.voice_tone == 'harden']` *The river stays calm until you decide otherwise.*
5. **"This is not where the government's attention goes this year."** `[kesht loyalty -1]` `[flag: cartel_line = ignore]`
   ↳ > **Renata Salgado:** "All right. We'll finish up with the petition and the receipts today. I can't tell you who'll be running the river by the time we get back to it."
   ↳ > **Darian Kesht:** "I'll let you know as soon as I can, Minister."

## close

Kesht rolls up the map. Livia writes one line in the minutes and reads it back to the room before anyone stands.

1. **End the meeting.**

→ END
