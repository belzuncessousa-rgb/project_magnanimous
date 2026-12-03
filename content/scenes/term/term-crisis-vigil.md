---
id: term-crisis-vigil
title: "Wednesday on the Esplanade"
kind: crisis
location: capital
token: crisis
required: true
order: -17
background: president-office
portraits: [muul, baal, salgado, kaval]
---

⚙️ Crisis scene (content/crises.json `faith_unrest`; religion dossier N3). A prayer vigil of the Tabernacle fills the Federal Esplanade on a Wednesday night and does not go home. The meter reads how far the Tabernacle has grown where the state is absent (`tabernacle_reach`, src/game/chapter-five.ts: it grows every chapter without basic schooling and where living conditions fell in Mognagna or Tapira), a state visit of the Holy Father (`holy_visit == 'state'`: the Republic chose a church), the donations clause (`vote.church_donations`), the Faith and Family Front's opinion, and what was conceded before. Sincere believers and paid buses stand side by side. Tone: tense, humane, no caricature.
⚙️ People. Pastor Kerner Muul leads the Front's bench and can be talked to; he wants his halls left alone and something to bring back. Pastor Suren Baal leads the party from a sound truck and wants the crowd to stay. Renata Salgado answers for the police. Helena Kaval answers for the schools that were not funded (`initiative.basic_education`), and for the curriculum if it is asked for. A Communion priest hands out water at the edge: the Archbishop's people, present and silent (`holy_visit`, `communion_kitchens`).
⚙️ The decision writes `vigil_response` (muul / concession / run / cleared) and, by branch, `muul_bridge`, `fff_baal_hostile`, `faith_concession` (holiday / kitchens). Compass: a concession +1 RELIG; letting it run with the road open +1 FORCE; clearing it +2 FORCE and +1 STRUCT; meeting Muul moves nothing (it is a negotiation). Who answers later: Pastor Baal at 6.2 (`party-fff-baal`, closed after `fff_baal_hostile`), Kaval's curriculum answer, the Front's endorsement at 8.2 (`party-fff-endorsement`), the epilogue.

## opening

From the window of the office you can see the Esplanade. The vigil began at seven, as it does every Wednesday outside some municipal office. Tonight it is here, and at eleven nobody has gone home.

> **Renata Salgado:** "Forty thousand, the police say. Half came on foot from the halls in the periphery. The other half came on buses with Faith and Family's name on the invoice."

> `[if: flag.holy_visit == 'state']` **Renata Salgado:** "The first banner anyone photographed says the Republic received one church and forgot the other. They mean the Holy Father's visit."

> `[if: flag.vote.church_donations == 'passed' || flag.vote.church_donations == 'watered']` **Renata Salgado:** "They are carrying the donations law, page by page. Baal reads from it between hymns."

> `[if: !flag.initiative.basic_education]` **Helena Kaval:** "Look at who is down there. Those are the neighbourhoods where we opened no classroom this term. The Tabernacle opened a hall in each of them. I have the map."

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "It is smaller than they hoped. Where the new classrooms opened, the Wednesday halls are half empty. This is the half that is left."

> `[if: flag.communion_kitchens || flag.holy_visit == 'state' || flag.holy_visit == 'pastoral']` At the edge of the crowd a Communion priest is handing out water from a parish van. He speaks to nobody on the platform and nobody on the platform speaks to him.

⚙️ A government that ignored everything (author's decision D6, review round 2): the vigil can fire on a president who never answered the Tabernacle at all (no service agreement, no Sunday visit, no tour). Then Muul says it at the gate in one line, so the crisis reads as the church acting on its own because nobody spoke to it. Names (religion review, change 3): "the Front" alone is the National Front; this party is "Faith and Family".

> `[if: !flag.fff_negotiating_relationship && flag.tabernacle_visit_status != 2 && !flag.pulpit_tour && !flag.holy_visit]` **Renata Salgado:** "Their bench wrote to this office about the centres, and the Tabernacle invited you on a Sunday. Neither letter was answered. Muul has both copies with him."

Pastor Suren Baal has the microphone on the sound truck. Pastor Kerner Muul is at the palace gate with two members of his bench, asking to be let in.

> **Kerner Muul:** "Madam President. I can take a message down to them. I can't take nothing."

→ decide

## decide

⚙️ Four answers. Meeting Muul without Baal splits Faith and Family: Muul gets something modest to carry out (the halls' registers stay as they are and the government will not tax them further), Baal calls it a betrayal. A concession is given to the whole crowd: a national day of prayer on the calendar, or the church kitchens freed of municipal fees. Letting it run costs nothing tonight and the vigil comes back. Clearing it ends it tonight.

1. **"Let it run. The police keep the road open and nothing else."** `[flag: vigil_response = run]` `[fff opinion -1]` `[approval -1 @ tapira, mognagna]` `[+1 FORCE]` `→ END`
   ↳ > **Renata Salgado:** "Then they will be here next Wednesday. I'll rotate the officers."
2. **"Bring Pastor Muul up. Without Pastor Baal."** `[cost: 1 IPI]` `[flag: vigil_response = muul]` `[flag: muul_bridge = true]` `[flag: fff_baal_hostile = true]` `[muul loyalty +2]` `[baal loyalty -3]` `→ muul`
3. **"Give them something to take home."** `→ concession`
4. **"Clear the Esplanade tonight."** `[flag: vigil_response = cleared]` `[fff opinion -4]` `[communion opinion -1]` `[approval -3 @ tapira, mognagna]` `[approval +1 @ ibicui]` `[salgado loyalty -1]` `[+2 FORCE]` `[+1 STRUCT]` `[flag: path_harden += 1]` `→ END`
   ↳ > **Renata Salgado:** "I'll give the order in writing, with your name on it and mine. The priest with the water van has asked to stay until the last of them leaves."

## muul

> **Kerner Muul:** "I will say that the halls keep their own books and that this government will not come for them again this term. I will say you received me. Pastor Baal will say I sold the vigil for a cup of coffee."

> **Kerner Muul:** "He may be right about the price. They will still go home tonight."

→ END

## concession

⚙️ What is given, in the crowd's own terms. The holiday is a national day of prayer: Kaval objects in one line (the school calendar). The kitchens: the church meal halls are freed of municipal fees and inspections fees, which Fontes will count later as a small sum.

1. **"A national day of prayer on the calendar."** `[flag: vigil_response = concession]` `[flag: faith_concession = holiday]` `[fff opinion_rv +2]` `[ca opinion_rv -2]` `[kaval loyalty -1]` `[+1 RELIG]` `→ END`
   ↳ > **Helena Kaval:** "Then I lose a school day and they gain a pulpit. I'll change the calendar. I wanted you to hear me say it."
2. **"The church kitchens pay no municipal fees."** `[cost: 4 FC]` `[flag: vigil_response = concession]` `[flag: faith_concession = kitchens]` `[fff opinion_rv +2]` `[communion opinion_rv +1]` `[ca opinion_rv -1]` `[+1 RELIG]` `→ END`
   ↳ > **Kerner Muul:** "That I can carry down. The Archbishop's kitchens will thank you too, though not aloud."
3. **"No. Not under a crowd."** `→ decide`
