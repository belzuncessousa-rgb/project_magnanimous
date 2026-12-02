---
id: p2-kesht
title: The List
kind: conditional
location: capital
token: security
portraits: [kesht]
background: intelligence-office
chapter: 2
turn: 1
scheduled: true
required: true
order: 2   # straight after the briefing (order 1), ahead of the budget draft (order 20), so the two play as one visit
follows: p2-intelligence-briefing   # merged by meeting (revision, December 2026): Kesht's briefing and the three names are one visit to his office
---

⚙️ Security theme; the second beat of the cartel arc (chapter question: what will you pay to govern?). Kesht has files and patience, and he has waited since January for this meeting. He names three paid people inside state offices: two belong to the Red Tree (a federal police officer on the upper Ibira, a clerk in the Justice office in Ibira) and one to the Blue Piranhas (a deputy director at the Port Authority of Katanaí). Earlier decision answered for: the line Lara took in the Blue Room (`cartel_line`): Kesht says what the services did with it since January, and "do nothing" is offered only after "not now" or "reduce the pressure". Required: the truce at 3.3 builds on what is decided here.
⚙️ Every choice has a price. Arrests are public, take capacity from the cartels for good (`capacity_rv`) and provoke them (`cartels_provoked`, read by the palace chain). Leaving them in place costs money now, keeps Salgado out of a case inside her own ministry, and works only while the service is funded (note for the chapter 5 run: `informants == 2` should stop protecting the palace when `budget.intelligence == 'cut'`). Moving them quietly buys little. Doing nothing after softening is a tacit calm (`cartel_accommodation = 1`). Who answers for these: Kesht and Salgado at 4.1 (`institution-kesht-referral`, which should name the Piranhas for the port deputy); Salgado, Kesht and Voss at 3.3 (`term-cartel-truce`); the police post on the upper Ibira in the map notes; the palace chain. Compass: arrests +1 FORCE, using them +1 STRUCT. Course: doing nothing leaves known men at their desks (a rule bent; the voice follows it).

## opening

The Ministry of Intelligence has no sign on its building. Kesht receives you in a windowless room on the third floor, with a table, two chairs and a single folder.

> **Darian Kesht:** "Thank you for coming, Madam President. I asked for this meeting in January."

> `[if: flag.cartel_line == 'quiet']` **Darian Kesht:** "You asked us to watch them without announcing it. We have. That is how the third name reached me."

> `[if: flag.cartel_line == 'pressure']` **Darian Kesht:** "You said in public that we were watching. Since then two of these three have changed their telephones. I still have them."

> `[if: flag.cartel_line == 'ignore']` **Darian Kesht:** "In January you had other priorities. The file was kept up to date, as Livia promised. This is the file."

> `[if: flag.cartel_line == 'soften']` **Darian Kesht:** "In January the operations in Ibira were postponed. The people in this folder noticed before the fishermen did."

> **Darian Kesht:** "Three names. Two of them are paid by the Red Tree. A federal police officer on the upper Ibira, who warned the smugglers before the November operation. And a clerk at the Ministry of Justice office in Ibira, who passes on case files."

> **Darian Kesht:** "The third is paid by the Blue Piranhas. He is a deputy director at the Port Authority of Katanaí, and he allows certain containers through without inspection."

> **Darian Kesht:** "I have recordings and bank records for all three. It is not enough for a trial yet. It is enough for me."

→ questions

## questions

1. **"The Port Authority? Who appointed him?"** `[once]` `→ questions`
   ↳ `[if: flag.port_appointed == 'opp']` > **Darian Kesht:** "He's the new director's deputy. The new director is the OPP's appointee. I don't believe the director knows. I'm not certain."
   ↳ `[if: flag.port_appointed != 'opp']` > **Darian Kesht:** "He has been there for six years. He survived three directors."
2. **"Why did Livia keep postponing this meeting?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "Ask her. My guess is that she likes to know what you know before you know it."
   ↳ `[if: compass.STRUCT <= -3]` > **Darian Kesht:** "And because you have said, more than once, that the state should be small and should step back. My service hopes you'll make an exception for us. A state that steps back too far stops being able to protect anyone."
3. **"What would you do?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "Leave the two on the river in place and use them to send the Red Tree false information. The man at the port I would only watch. The Piranhas don't use him for information. They use him for containers."
   ↳ > **Darian Kesht:** "It needs money and patience. It also means Renata is not told about a clerk in her own ministry. She will not thank either of us."
4. **"Here's what we'll do."** `→ decide`

## decide

1. **"Arrest all three. Publicly."** `[cartels capacity_rv -2]` `[cartels suspicion +15]` `[approval +2 @ tekoku, tapira]` `[kesht loyalty -1]` `[salgado loyalty +1]` `[+1 FORCE]` `[flag: informants = 1]` `[flag: cartels_provoked = true]`
   ↳ > **Darian Kesht:** "Renata will be pleased. The Red Tree and the Piranhas will both know exactly how much we know."
2. **"Leave them in place. Use them, as you said."** `[cost: 2 FC]` `[kesht loyalty +2]` `[salgado loyalty -1]` `[cartels capacity -2]` `[+1 STRUCT]` `[flag: informants = 2]`
   ↳ > **Darian Kesht:** "Thank you. It may take a year before you see results. The containers will keep passing in the meantime."
3. **"Move them quietly to jobs where they can't do harm."** `[cartels suspicion +5]` `[flag: informants = 3]`
   ↳ > **Darian Kesht:** "That will work for a while. Both organisations will buy new people."
4. **"Do nothing for now."** `[show if: flag.cartels_softened || flag.cartels_ignored]` `[kesht loyalty -2]` `[flag: informants = 4]` `[flag: voice += 1]` `[flag: path_corrupt += 1]` `[if: flag.cartels_softened]` `[flag: cartel_accommodation = 1]`
   ↳ > **Darian Kesht:** "As you wish, Madam President."
   ↳ `[if: flag.voice_tone == 'tentative']` *The cartels are calm at the moment. There is no need to change that yet.*
   ↳ `[if: flag.voice_tone == 'fluent']` *Three paid men in three offices, and a calm river. This year the calm is worth more.*
   ↳ `[if: flag.voice_tone == 'bored']` *Calm is calm.*
   ↳ `[if: flag.voice_tone == 'hold']` *You know their names now. You have left them at their desks.*
   ↳ `[if: flag.voice_tone == 'harden']` *The river is calm. It stays calm until you decide otherwise.*

## close

> **Darian Kesht:** "One more thing. If the budget allows, I'd like to set up a domestic monitoring department. We'll talk about it when you're ready."

1. **Leave** `[flag: seen_kesht = true]`

→ END
