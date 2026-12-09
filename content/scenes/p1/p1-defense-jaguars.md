---
id: p1-defense-jaguars
title: The Jaguars
kind: briefing
location: capital
token: security
portraits: [voss]
background: palace-courtyard
chapter: 1
turn: 2
scheduled: true
---

⚙️ Defense meeting and the Jaguars decision (GDD 7.2: defunding the Jaguars = survival counter −1). Voss gives an overview, states his redline (the military archives) and mentions the border boats. Voss wants the Guard kept and the archives closed; he says both to her face. Earlier decision answered for: the address (a president who spoke against armies hears what the officers' clubs say) and the Delmar petition if Lara received her the same week. Who answers for these: the Guard itself on the afternoon of the palace incident (`term-palace-incident`, where a disbanded Guard is not at the door, and the guard review in the same scene); Voss in the security cabinet at 3.3 (`p2-files`, where he reports that Cazal wants to be kept informed in writing); Cazal at the barracks warning (`term-barracks-warning`, planned, 6.2). Compass: disband -1 STRUCT and -1 FORCE, keep as they are +1 FORCE, "boats alone won't solve Ibira" -1 FORCE. Not built here: the lasting fall of the armed forces' opinion (`opinion_rv`, armed-forces dossier C0). It must land together with the barracks meter (C1, chapter 5 and later): under today's one-step coup gate a lasting fall alone sends an ordinary government to the coup at 5.1. Course: disbanding and "I'll have my reasons" are lines held. The voice follows only "nobody is opening anything this year".

## opening

You find General Voss beside the steps to the courtyard. He has a folder under his arm and is watching the Jaguar Guard rehearse. You recognise the green armour from the inauguration. There are about forty guards on the gravel, and a few people have stopped at the fence to watch.

> **Aldric Voss:** "Good morning, Madam President. I had intended to show you the Treasury figures upstairs. Since the Guard was out, I thought we could start here."

> **Lara Vento:** "What's the rehearsal for?"

> **Aldric Voss:** "A presentation of honours. They'll do the entrance once more before they finish."

1. **"I'd like to watch for a moment."**
   ↳ At the officer's call, two lines of guards turn to face each other. An officer walks between them towards the steps. They lift their halberds as he passes. At the far end, one of the guards lifts hers a little early, and the officer asks the last pair to do it again.
   ↳ A boy at the fence points to the guard.
   ↳ > **Boy:** "That's my sister."
   ↳ The woman beside him has her phone raised. She lowers it a little so he can see the screen. You stay at the steps until the pair have tried it again.
   ↳ > **Aldric Voss:** "They'll do another rehearsal with the band. That usually takes longer."
2. **"Let's see the figures."**
   ↳ Voss takes the estimate out of his folder. When the officer calls for the last pair to repeat the turn, he waits for the courtyard to quiet down before he speaks.

## estimate

Voss sets the folder on the wide stone railing beside the steps. The first page has been marked by Treasury.

> **Aldric Voss:** "Fontes asked what we'd save if we stopped paying for the armour and the halberds. He also asked what we'd save if we had no Guard at all. We can answer the first question from this page."

> **Lara Vento:** "What else would he need for the second?"

> **Aldric Voss:** "A figure from the federal police. The work at the palace and the Residence would still have to be done, and they'd take over your protection as well. The Guard has three hundred and forty people. Most of them won't spend a day this month on a parade ground."

He turns the estimate so you can read it.

> **Aldric Voss:** "I'd keep the Guard as it is. If you need a saving from Defense, I can work with an ordinary uniform for these occasions. I'd leave the protection staff and their training alone. If we abolish the unit, I'd be concerned about how long the police would need to take over the work safely."

→ questions

## questions

1. **"How many attempts have there been?"** `[once]` `→ questions`
   ↳ > **Aldric Voss:** "Four in sixty years, as far as the records go. Two under the military government and two since. The Guard kept the president alive each time. The last was eleven years ago."
   ↳ He rests a hand on the folder.
   ↳ > **Aldric Voss:** "I can tell you what the Guard has done. I can't tell you how often you'll need them."
2. **"Couldn't the federal police do the same job?"** `[once]` `→ police`
3. **"How much does the ceremony cost?"** `[once]` `→ questions`
   ↳ Voss points out the replacements and repairs on the estimate.
   ↳ > **Aldric Voss:** "In a year, about what it costs us to put boots on a regiment."
   ↳ > **Lara Vento:** "Is that Fontes's comparison?"
   ↳ > **Aldric Voss:** "Mine. He asked me what else we could buy with the money and I told him."
   ↳ He looks back at the guards, who are waiting while the officer speaks to the last pair.
   ↳ > **Aldric Voss:** "The armour goes back to the imperial Guard. We still use it when we present honours or receive a head of state. I'd be sorry to lose that part of the ceremony. I'd also be glad to stop putting off some of the smaller orders in my budget."
4. **"Let's talk about what to do with them."** `→ decision`

## police

Voss looks up from the estimate.

> **Aldric Voss:** "I understand why a president might want the police to have it. They're a civilian service, and their responsibility would be clear. My concern is the changeover. The Guard has people who've done this work for years. The police would have to build that experience."

1. **"Would you help them take it over?"**
   ↳ > **Aldric Voss:** "Of course. I'd ask to sit down with their director this week. I'd want you to hear from both of us before we settle the date."
2. **Return to the estimate.**

→ questions

## decision

1. **"Disband them. A republic doesn't need an imperial guard."** `[flag: jaguars_defunded = true]` `[voss loyalty -3]` `[armed_forces opinion -1]` `[armed_forces opinion_rv -1]` `[-1 STRUCT]` `[-1 FORCE]` `[approval +2 @ ibicui]` `[flag: path_hold += 1]`
   ↳ Voss takes a moment to write down the decision.
   ↳ > **Aldric Voss:** "I'll arrange the transfer. The guards will return to regular army assignments. I'll put my objection in writing, and I'll speak to their commander myself."
2. **"Keep the Guard, but drop the ceremonial armour and halberds."** `[flag: jaguars_trimmed = true]` `[voss loyalty -1]` `[fontes loyalty +1]`
   ↳ He turns back to the first page and marks two lines on the estimate.
   ↳ > **Aldric Voss:** "These orders can come out. I'll tell the commander which duties are staying before we send the figures back to Treasury. I'd like her to be able to answer her people when they ask."
3. **"Keep them as they are. I'll tell Fontes."** `[flag: jaguars_kept = true]` `[voss loyalty +2]` `[fontes loyalty -1]` `[+1 FORCE]`
   ↳ Voss closes the folder.
   ↳ > **Aldric Voss:** "Thank you. When you speak to Fontes, tell him I'll bring him the other estimates myself. I owe him an answer on where else we can find a saving."

## files

At the bottom of the steps, the officer dismisses the formation. Voss waits while two guards pass on their way into the palace.

> **Aldric Voss:** "There's something I'd like to discuss with you in private. Do you have another minute?"

You follow him into the covered arcade.

> **Aldric Voss:** "It's about the archives from the military period. The families are going to ask you to open them."

1. **"Mrs. Delmar has already been to see me."** `[show if: flag.files_petition == 1]`
   ↳ > **Aldric Voss:** "I heard. I'm glad she had the chance to speak to you herself. I've seen some of the replies her group has had from my ministry. They were very short."
2. **"Renata is handling the petition."** `[show if: flag.files_petition == 2]`
   ↳ > **Aldric Voss:** "I'll make sure she has someone at Defense she can speak to directly."
3. **Hear him out.**

## driver

Voss takes off his cap. From this side of the arcade you can hear the guards greeting the people who waited for them at the fence.

> **Aldric Voss:** "A corporal I knew used to drive for the ministry. When he applied for his pension he had to fetch his old duty sheets. He showed me one. There was his name, the address he'd driven to and the hour he got back. He asked me what I'd make of that if I were his daughter."

> **Lara Vento:** "What would you make of it if you were looking for your brother?"

> **Aldric Voss:** "I'd want the address. I can see why Mrs. Delmar keeps asking. But I knew the driver. He said he spent most of those afternoons in the street waiting for an officer to come out. Nobody wrote that part down."

1. **"Did you ask him what he saw while he waited?"**
   ↳ Voss turns his cap over. "No. I wish I had now. I was helping an old man get his pension. If I could ask him now, I'd start with which door the officer went through."
2. **"What did you tell him to say to his daughter?"**
   ↳ > **Aldric Voss:** "To sit down with her and tell her about those years while she could still ask him questions. He told me she was twelve. I'd been picturing a grown woman."
3. **Let him finish.**
   ↳ He watches the last of the families leave the fence before he goes on.

## settlement

> **Aldric Voss:** "When the army went back to barracks, the civilian government agreed those files would stay sealed. Men with very little say in what went on went home on the strength of that agreement. Some still serve. If I ask them to take a government at its word again, what am I supposed to say about the last time?"

> **Lara Vento:** "What undertaking did anybody give Mrs. Delmar's mother?"

> **Aldric Voss:** "I don't know that anybody even went to see her. They should have. I'd go with Renata tomorrow if Mrs. Delmar wanted me there. What I'm asking you to keep is the agreement about the files. I've stood in front of men who served under me and told them it binds me too. If you decide otherwise you'll need somebody else at Defense to carry it out."

1. **"I understand, General."**
   ↳ He puts his cap back on.
   ↳ `[if: flag.address_force == 2]` > **Aldric Voss:** "I'll add one thing. Since the inauguration, the officers' clubs talk about very little except what you said about armies. I tell them a president is entitled to her opinions. They ask me whether she is entitled to their budget."
2. **"Nobody is opening anything this year."** `[voss loyalty +1]` `[flag: files_promise_voss = true]` `[flag: voice += 1]`
   ↳ > **Aldric Voss:** "I can tell them that much, then. They'll ask me about next year too."
   ↳ `[if: flag.delmar_time_asked]` *You told Rosa Delmar "not forever" and Voss "not this year". Both are true, for now.*
   ↳ `[if: !flag.delmar_time_asked && flag.voice_tone == 'tentative']` *It is true for this year. You said nothing about the next one.*
   ↳ `[if: !flag.delmar_time_asked && flag.voice_tone == 'hold']` *One year. He heard the word.*
   ↳ `[if: !flag.delmar_time_asked && flag.voice_tone != 'tentative' && flag.voice_tone != 'hold']` *A year is long enough to pass a budget with the army quiet.*
3. **"I owe those families an answer too, General."** `[voss loyalty -1]` `[flag: path_hold += 1]`
   ↳ > **Aldric Voss:** "Yes, you do. If you find an answer you can give them while keeping the files sealed, I'd like to hear it."
4. **"I'll examine the question before I decide."**
   ↳ > **Aldric Voss:** "I'll send you the ministry's reading of the settlement. I expect Renata will want to give you hers."

## border

> **Aldric Voss:** "One practical matter. The border units in Ibira patrol a very large area of forest and river with boats bought thirty years ago. The smugglers' boats are newer and faster. I'll include it in my budget request."

1. **"Put it in the request. We'll look at it in March."** `[voss loyalty +1]`
   ↳ > **Aldric Voss:** "It has been in every request for nine years. I'll send it again."
2. **"Ask Kesht what the cartels know about our patrols."** `[kesht loyalty +1]` `[voss loyalty -1]`
   ↳ > **Aldric Voss:** "He'll know something. He won't tell me how he knows it."
3. **"New boats alone won't solve Ibira."** `[-1 FORCE]`
   ↳ > **Aldric Voss:** "I'd agree with you there. I'd still like to be able to tell a boatman when he can have his engine back. At the moment the workshop has to strip one of the other boats to get the parts."

Voss walks with you as far as the door to the palace offices. His aide stays behind to gather the budget papers.


→ END
