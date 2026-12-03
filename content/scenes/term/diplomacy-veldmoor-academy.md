---
id: diplomacy-veldmoor-academy
title: The Academy's Terms
kind: conditional
location: atiaiaba
token: education
portraits: [kaval, aroun]
background: university-hall
chapter: 4
turn: 2
required: false
---

⚙️ Veldmoor offers a research academy with the Federal University of Tekoku, and judges Kunasai's record before it signs (foreign-regional dossier; merged plan 4.2). A window scene: offered at 4.2 and still at 4.3. The envoy of the Veldmoor Academy is a new face (name: author and ChatGPT); she is polite, exacting and unhurried, and her kingdom gives standards, not gestures. Helena Kaval wants the academy more than she lets the envoy see. Celeste Aroun wants one partner abroad who is neither great power. Chapter question: which rules will you change, and for whom? Veldmoor asks whether Kunasai will accept rules written elsewhere for work done here, and names one of Lara's own decisions as its doubt.
⚙️ Earlier decisions answered for. The twenty places of 2.3 (`veldmoor_exchange`: accepted, the twenty are in Veldmoor and Kaval reads from one of their letters; declined, the envoy asks again with a different offer). The record, as ONE objection named by the envoy, in this order: an arrangement with the cartels (`cartel_toll`, `cartel_accommodation == 2`, `cartel_line == 'soften'`); the families' files left closed (`files_shelved`); the Tauá schedule forced past the objections (`taua_forced`). The scene writes the one it names to `veldmoor_objection` (cartels / files / taua). With two or more, the Academy withdraws the joint programme and only the places remain.
⚙️ Decisions: `veldmoor_terms` = academy / places / declined (unset when the scene is not played: Veldmoor's letter stays unanswered, which the accession scene of 7.3 treats as declined). The academy also writes `tech_partner = veldmoor` when no technology partner exists yet. "Answer the objection" takes the academy on Lara's word and writes `veldmoor_condition` = the objection: the owning arc honours or breaks it later (the case lists at 7.2, the files reckoning at 6.1, the Tauá second scope), and Veldmoor answers at 7.3. Who answers later: Kaval at the hub's intake (7.1), the envoy at the accession (7.3), Tekoku's mood. Compass: the academy under Veldmoor's rules -1 IDEN; declining +1 IDEN; the places alone move nothing.

## opening

`[if: flag.taua_forced]` `[flag: veldmoor_objection = taua]`
`[if: flag.files_shelved]` `[flag: veldmoor_objection = files]`
`[if: flag.cartel_toll || flag.cartel_accommodation == 2 || flag.cartel_line == 'soften']` `[flag: veldmoor_objection = cartels]`

The Federal University of Tekoku has lent its council room. The envoy of the Veldmoor Academy has laid three bound copies of one document on the table, one for each of you. Helena Kaval has already read hers. Celeste Aroun has brought the cover letter from the Veldran court.

> `[if: flag.veldmoor_exchange == 'accepted']` **Helena Kaval:** "Our twenty have been in Veldmoor for a year. One of them wrote to me last month. She said the libraries stay open all night and nobody asks her why she is there."

> `[if: flag.veldmoor_exchange == 'declined']` **Academy Envoy:** "Last year Kunasai declined twenty places. We understood the reason. The Academy has asked me to come with a different offer, in your own university."

> **Academy Envoy:** "The Academy proposes a joint programme here in Atiaiaba: materials science and public health, forty researchers, half of them ours. Its work is published in full. Its field stations follow our environmental rules. Those two conditions are the offer."

> **Celeste Aroun:** "It is the only offer this year that asks for nothing at the port."

→ record

## record

`[if: !flag.veldmoor_objection]` `→ decide`

⚙️ The objection. One line, the one the engine picked. The envoy states it as a fact she has to report, without heat. If two or more apply, she says the joint programme is withdrawn.

> `[if: flag.veldmoor_objection == 'cartels']` **Academy Envoy:** "The Academy's council reads the reports from your river. It understands that an arrangement exists with the people who control it. Our researchers would work under that arrangement. The council is troubled by it."

> `[if: flag.veldmoor_objection == 'files']` **Academy Envoy:** "The Academy's council read that the families' petition on the old files was left without an answer. An academy publishes what it finds. The council asks whether that will be welcome here."

> `[if: flag.veldmoor_objection == 'taua']` **Academy Envoy:** "The Academy's council read that the works in the Tauá Hills went ahead over the objections on the land. Our field stations could not operate that way. The council is troubled by it."

> `[if: (flag.files_shelved && flag.taua_forced) || (flag.files_shelved && (flag.cartel_toll || flag.cartel_accommodation == 2 || flag.cartel_line == 'soften')) || (flag.taua_forced && (flag.cartel_toll || flag.cartel_accommodation == 2 || flag.cartel_line == 'soften'))]` `[flag: veldmoor_withdrawn = true]` **Academy Envoy:** "It is not the only matter in the council's minutes. For this year it withdraws the joint programme. The places for your researchers remain open."

→ decide

## decide | The Answer

⚙️ The first answer takes the places and commits to nothing else. The academy and "answer the objection" are hidden when the council withdrew the programme.

1. **"We accept the places for our researchers."** `[flag: veldmoor_terms = places]` `[veldmoor relation +1]` `[kaval loyalty +1]`
   ↳ > **Helena Kaval:** "I'll have the list ready by the end of term. This time I know who to send."
2. **"We accept the academy, with your publishing and environmental rules."** `[show if: !flag.veldmoor_withdrawn]` `[flag: veldmoor_terms = academy]` `[veldmoor relation +2]` `[education +1 @ tekoku]` `[approval_rv +2 @ tekoku]` `[kaval loyalty +2]` `[-1 IDEN]` `[if: !flag.tech_partner]` `[flag: tech_partner = veldmoor]`
   ↳ > **Academy Envoy:** "Then the first researchers arrive with the dry season. The Academy does not announce things. You may."
   ↳ > **Helena Kaval:** "Tekoku has waited thirty years for a laboratory nobody in the capital could close."
3. **"The council's doubt is fair. I will have that decision looked at again."** `[show if: flag.veldmoor_objection && !flag.veldmoor_withdrawn]` `[flag: veldmoor_terms = academy]` `[flag: veldmoor_condition = cartels]` `[if: flag.veldmoor_objection == 'files']` `[flag: veldmoor_condition = files]` `[if: flag.veldmoor_objection == 'taua']` `[flag: veldmoor_condition = taua]` `[if: true]` `[veldmoor relation +1]` `[education +1 @ tekoku]` `[kaval loyalty +1]` `[flag: path_hold += 1]` `[if: !flag.tech_partner]` `[flag: tech_partner = veldmoor]`
   ↳ > **Academy Envoy:** "The Academy will sign on your word, Madam President. It will also read the next report."
   ↳ > **Celeste Aroun:** "They will. They read everything."
4. **"Kunasai's universities will set their own rules. Thank the Academy for us."** `[flag: veldmoor_terms = declined]` `[veldmoor relation -1]` `[kaval loyalty -1]` `[nf opinion +1]` `[+1 IDEN]`
   ↳ > **Academy Envoy:** "I will report it as you said it. The offer does not expire. It simply will not be repeated."

## close

Kaval walks you to the car past a corridor of closed doors. Two of them have names on them and no lights behind.

> `[if: flag.veldmoor_terms == 'academy']` **Helena Kaval:** "Those two rooms will be the first. I've had the keys since March."

> `[if: flag.veldmoor_terms != 'academy']` **Helena Kaval:** "Those rooms were built for a programme like this one. I'll keep the keys."

1. **Leave for the airport**

→ END
