---
id: p2-celia
title: Sunday in Vila Tamarin
kind: personal
location: vila-tamarin
token: personal
portraits: [celia, marco, amanda, ivone]
openingCast: [amanda]
background: tamarin-kitchen
chapter: 3
turn: 2
scheduled: true
required: false
---

⚙️ The private beat of 3.2 (personal-arc and religion dossiers): a Sunday in July at her mother's house. Celia's health shows a first sign (she fainted at church), Pastor Ezequiel of the Tabernacle wants a photograph with the President's mother, and Marco says what the slopes think of the budget. Celia wants to be treated like everyone else on her street and wants her daughter to stay for dinner; Amanda notices everything and says one line. Ordinary family, warm and a little stubborn. Optional and free to play.
⚙️ Earlier decisions answered for, each by a person: the monthly promise of the Sunday call (`mother_visits_promised`, `celia_visits`: Celia counts the crosses on the pharmacy calendar), the afternoon she left free before the budget (`mother_opening_visit`), the lunch at the cathedral (`holy_visit`: the pastor has already heard what the President told the Archbishop, and Celia repeats it), the first budget and the priority of 1.3 (Marco: the compact talks, the pipe).
⚙️ Decisions and who answers for them. The doctor (`celia_doctor`), the August appointment, or the move to the capital (`mother_asked_to_move`): Celia in the ward at 4.2 (`p3-celia-ill`: "you asked me in July") and the health roll of chapter 6. The photograph, `pastor_photo` / `pastor_photo_refused` / `promised_tabernacle_visit`: the Voice in this turn's edition, Pastor Muul at the centre and the Tabernacle visit of chapter 4 (`party-fff-centre`, `party-tabernacle-visit`), Celia at the family Sunday of 5.3 and in the epilogue. Compass: "please don't" -1 RELIG (the President keeps her family out of a church's newsletter), the promised visit +1 RELIG; leaving it to Celia moves nothing. Course: the promised visit is nine votes bought with a Sunday (the voice follows it). Staying or leaving before dinner, and respecting the August appointment, carry no course label (personal-arc dossier, defect 13).

## opening

It is a Sunday in July. You visit Vila Tamarin without the press. Amanda comes with you.

Your mother is at the kitchen table when you arrive. Her ankles are swollen and she's slipped her shoes off. Ivone, her neighbour, is making coffee at the stove. She reaches into the cupboard for two more cups when Amanda comes in behind you. `[room: celia ivone]`

> **Celia Vento:** "Don't look at me like that. I'm fine."

> **Ivone:** "She fainted at church on Wednesday. In the middle of the hymn."

> **Celia Vento:** "It was hot. Everyone was hot."

> `[if: flag.mother_visits_promised && flag.celia_visits >= 1]` **Celia Vento:** "And you came when you said you would. It's crossed out on the pharmacy calendar. Ivone has seen it."

> `[if: flag.mother_visits_promised && !flag.celia_visits]` **Celia Vento:** "Once a month, you said. It's on the pharmacy calendar. This is the first one I can cross out."

1. **"Have you seen a doctor?"**
   ↳ > **Celia Vento:** "The nurse saw me on Thursday. She took my pressure twice. Ask Ivone if you don't believe me."
2. **"Are you taking your insulin?"**
   ↳ > **Celia Vento:** "Mostly."
3. **Sit beside her and say nothing for a while**
   ↳ She takes your hand and pats it. Ivone puts your coffee where you can reach it without moving.

## health

Ivone takes the August appointment slip off the fridge and lays it by your cup. Your mother turns it round so you can read it.

> "Is that your writing, Mum?"

> **Celia Vento:** "The date is mine. Your father put the time on it."

> **Ivone:** "He's put the time the bus leaves. The appointment's an hour later."

> **Celia Vento:** "Yes, well, last time he did it the other way round."

> **Celia Vento:** "Your father says he'll take me. I've told him to get there early. Last time he wanted to fit the market in first."

1. **"I'll have a doctor come to the house this week."** `[celia loyalty -1]` `[flag: celia_doctor = true]`
   ↳ > **Celia Vento:** "A private doctor, sent by the President, to Vila Tamarin. Everyone will talk."
   ↳ > **Lara Vento:** "I'll ask the office to arrange it quietly."
2. **"Then you'll go to the August appointment, like everyone else."** `[celia loyalty +1]`
   ↳ > **Celia Vento:** "Good. I don't want special treatment."
   ↳ Amanda writes the date down.
3. **"Come and stay in the capital for a few weeks. Just until you're better."** `[celia loyalty -1]` `[flag: mother_asked_to_move = true]`
   ↳ > **Celia Vento:** "No. Your father and I have made our plans here. And I've promised Ivone I'll help with the meal on Wednesday. You can ask me again after August if you like."

## pastor

Your mother takes a folded newsletter from beside the radio and lays it on the table. Two names in the meal rota are underlined.

> **Celia Vento:** "Pastor Ezequiel from the Tabernacle wants a photograph with me for the next one. He's been very kind since I fainted. He came every day. I told him I'd think about it."

Amanda looks at the newsletter when Celia turns it her way.

> **Amanda Troes:** "Once it's in print, the Faith and Family Front can put it in their own material. Would you still want to do it if they did?"

> **Celia Vento:** "People here know why I'd say yes. I don't suppose the party would put that under the picture."

> `[if: flag.holy_visit == 'state']` **Celia Vento:** "He also asked whether it's true the government plans to receive the Holy Father with a band and a carpet if he comes. I told him I don't read your post."

> `[if: flag.holy_visit == 'declined']` **Celia Vento:** "He says you told the Archbishop the Holy Father can wait. I said that was his way of putting it. Then I asked him if we were still doing soup on Wednesday."

> `[if: flag.holy_visit == 'pastoral']` **Celia Vento:** "He says the Communion can invite the Holy Father as its own guest next year. He thinks that's fair. He said so twice."

1. **"It's your church and your decision, Mum."** `[fff opinion +1]` `[celia loyalty +1]` `[flag: pastor_photo = true]`
   ↳ > **Celia Vento:** "Then I'll do it. He's a good man. He sings terribly."
2. **"Please don't. They'll use it against me."** `[celia loyalty -2]` `[-1 RELIG]` `[flag: pastor_photo_refused = true]`
   ↳ > **Celia Vento:** "Everything is about you now, is it?"
   ↳ She folds the newsletter along its old crease and sets it back beside the radio.
3. **"Tell him the President will visit his church herself one day."** `[fff opinion +2]` `[+1 RELIG]` `[flag: promised_tabernacle_visit = true]` `[flag: voice += 1]`
   ↳ > **Celia Vento:** "He'll faint too."
   ↳ She takes a pencil from the windowsill to note the message on the back of the newsletter.

## marco

Marco comes in at four, with bread from the kitchen. `[room: marco]`

`[if: flag.celia_savings == 1]` Your mother takes the lid off the biscuit tin for Marco. Under the biscuits you can still see the corner of the envelope. He chooses a broken one and gives you the other half.

> `[if: flag.celia_savings == 2]` **Marco Prestes:** "Your mother paid the grocer. First time in eight years I've been able to walk past his shop without crossing the road."

> `[if: flag.celia_savings == 2]` **Celia Vento:** "He was pleased to see you too. He gave you the bread you're eating."

> `[if: flag.celia_savings == 3]` **Ivone:** "I brought my first payment up on Friday. She made me sign beside my name, then she tore the page in half so I'd have a receipt too."

> **Marco Prestes:** "The slopes are fuller than in January. More families from the sertão every week."

1. **"What are people saying about the government?"**
   ↳ `[if: flag.initiative.labor_compact]` > **Marco Prestes:** "They heard about the talks with the unions. They want to see what comes of them."
   ↳ `[if: !flag.initiative.labor_compact]` > **Marco Prestes:** "The men at the kitchen ask me whether there'll be work for them this winter. I don't have a date or an office to send them to."
   ↳ `[if: flag.great_project == 6]` > **Marco Prestes:** "Ivone saw the engineers measuring at the plant. She asked me when that means she can stop paying for the tank. I told her to keep the money by."
   ↳ `[if: !(flag.great_project == 6)]` > **Marco Prestes:** "People still put money aside for the water tank every week. They ask me when they can stop."
   ↳ `[if: compass.ECON >= 4]` > **Marco Prestes:** "Some of the young ones say you talk about the state more than the Vanguard does. Ziara Keln has noticed. She asked me whether you're trying to take her voters."
2. **"How long do I have?"**
   ↳ > **Marco Prestes:** "Until the cold weather, maybe. People put up with more in summer."

## leaving

Amanda checks what time the car will be ready. Your mother opens the oven to look at the meal she put by earlier.

> **Celia Vento:** "There's enough for you and Amanda if you stay. You can set the table if you like."

> `[if: flag.mother_opening_visit == 'missed']` **Celia Vento:** "I left an afternoon free before the budget. Next time, tell me if you can't come."

1. **Stay for dinner** `[celia loyalty +2]` `[flag: stayed_for_dinner = true]`
   ↳ You stay until nine. Your father comes in at seven and tells the story of the neighbour's roof. Your mother corrects him twice, and asks why he took so long to bring the ladder back.
2. **Leave before dinner. There's work in the morning.** `[celia loyalty -1]`
   ↳ > **Celia Vento:** "Go. Presidents have work."

## close

1. **Go down the hill**

→ END
