---
id: p1-justice-briefing
title: The Envelope
kind: briefing
location: capital
token: security
portraits: [salgado, delmar]
openingCast: [salgado]
background: justice-office
chapter: 1
turn: 2
scheduled: true
---

⚙️ Justice, Interior & Labour meeting. Salgado's overview of her three possible programmes (for the chapter-2 budget), an unopened anonymous envelope about Pelan Avros (seed of the Avros-scandal crisis), and the petition of the Families of the Disappeared (Military Dictatorship Files — seed only; nothing is opened in chapters 1–3). Salgado has a conscience and a department: she will do what the law requires and write down what she was asked. Earlier decision answered for: none. Who answers for the envelope: Salgado herself after the budget (`term-mandate-justice`, 2.3: "the budget has passed; it is still sealed", or "the envelope you took"); Avros in the crisis (`p3-crisis-avros`); the committee (`term-case`, 7.3, which asks for an envelope the President kept). Who answers for the petition: Voss the same week (`p1-defense-jaguars`), Rosa Delmar's petition on the cabinet table at 3.3 (`p2-files`), Rosa in the reading room (`term-families-close`, planned, 7.2). Compass: taking the envelope +1 STRUCT; receiving Rosa in person -1 STRUCT. The armed forces' opinion falls for the week only; the lasting fall (`opinion_rv`, armed-forces dossier C0) waits for the barracks meter of chapter 5. Course: open = a line held, closed until the budget = a rule bent (voice beat), "give it to me" = an outcome forced.

## opening

The Ministry of Justice is an old stone building across the square from the Senate. In Salgado's office, her predecessor's portrait is still on the floor with its face to the wall.

Salgado is trying to make room for your chair. She picks up two folders from the seat and a third slides off her knee. You catch it. A letter from the Katanaí port workers sticks out past the cover.

> **Lara Vento:** "I know this handwriting. What's he asking you for?"

> **Renata Salgado:** "A date. He has to go back to his members and explain why they're still waiting to sit down over wages. If we funded a labour agreement in March I could give him one."

She leaves the letter where you can read the signature. The other folders are marked *Court postings* and *Office for public corruption*. The second is thin enough to bend when she picks it up.

> **Renata Salgado:** "These can both wait until the budget. If we spend the morning on them, though, my secretary will never forgive me. I promised her I'd have the chairs in the waiting room free by lunch."

There's also an envelope on the blotter. She has left it where it was.

→ questions

## questions

1. **"Which would you choose if you could fund only one?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "I'd take the thin folder. If a complaint names one of your own senators, I want the prosecutor who reads it to be able to get on with her morning. At present she has to ring me."
2. **"How likely are strikes without the labour agreement?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "In Katanaí, fairly likely within the year. The port workers' union is under pressure from its members. Many of them live in the peripheries, where conditions are getting worse."
3. **"Who needs the court postings?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "I've heard from judges in Ibira who need help getting cartel cases to trial. In Tapira and Mognagna it's landowners who can get a hearing put off until a witness gives up coming. Both want staff. I've only got enough experienced prosecutors to make up one team."
4. **"Have you found a place for the portrait?"** `[once]` `→ questions`
   ↳ Renata looks down at her predecessor. "There are hooks for three different heights behind the desk. Each new minister wanted his eyes level with the president's. I'm waiting for somebody to bring me a tape measure."
5. **"Can I see the union letter again?"** `[once]` `→ questions`
   ↳ She passes it over. The secretary of the port workers has signed off with his union title. Underneath, in smaller writing, he's added his home number.
   ↳ > **Lara Vento:** "He used to put that on letters to me in the Senate. His wife always answered."
   ↳ > **Renata Salgado:** "She still does. She made me ring back after supper last night so he could have one meal while it was hot."
6. **"And the envelope?"** `→ envelope`

## envelope

She lifts it by the edges. Somebody has gone over the flap with clear tape.

> **Renata Salgado:** "It came the day after the election. The porter wrote my name in the delivery book while the fellow waited. By the time he turned the book round for a signature, the man was halfway across the square."

> **Lara Vento:** "What makes you think it belongs on my desk?"

> **Renata Salgado:** "For years people have tried to tell me about public contracts in Mognagna. When I ask whether they're prepared to put Pelan Avros's name on paper, that's usually the last I hear from them. I think somebody may finally have done it."

> **Lara Vento:** "Suppose you're right. How many people get to read what's in there?"

> **Renata Salgado:** "A prosecutor, to start with. I can keep a witness out of the papers. If it goes to trial the defence gets to see their statement. I wish more people knew that before they wrote to me."

She looks at the flap again.

> **Renata Salgado:** "Once I've seen evidence of a crime, I have to act on it. If there's something you want to say to me about the timing, now would be a good moment."

1. **"Open it."** `[salgado loyalty +2]` `[avros suspicion +10]` `[flag: avros_envelope = 1]` `[flag: path_hold += 1]`
   ↳ She opens it and reads the two pages inside, then turns them face down.
   ↳ > **Renata Salgado:** "Names, dates and three contracts in Mognagna. Pelan Avros is named. So is an OPP senator. It isn't enough for a case yet. But now I have to start looking."
2. **"Keep it closed until the budget has passed."** `[salgado loyalty -2]` `[flag: avros_envelope = 2]` `[flag: voice += 1]` `[flag: path_corrupt += 1]`
   ↳ > **Renata Salgado:** "I'll keep it closed. I'll also write down the date you asked me to."
   ↳ `[if: flag.voice_tone == 'tentative']` *You need Avros's senators for the budget. After the budget, the law can take its course.*
   ↳ `[if: flag.voice_tone == 'hold']` *After the budget. She wrote down the date, and so will you.*
   ↳ `[if: flag.voice_tone != 'tentative' && flag.voice_tone != 'hold']` *After the vote, Avros can read about it over breakfast like everybody else. You need him in the chamber first.*
3. **"Give it to me."** `[salgado loyalty -1]` `[flag: avros_envelope = 3]` `[+1 STRUCT]` `[flag: path_harden += 1]`
   ↳ She hesitates, then hands it over.
   ↳ > **Renata Salgado:** "Then it's your responsibility now, Madam President."

## anteroom

Through the door you hear a woman ask the secretary to count the bundles before she signs for them. Renata glances at the clock.

> **Renata Salgado:** "Rosa Delmar. I said we'd give her a receipt. Forty thousand people signed that petition. I think she'd like to see whose hands it ends up in."

> **Lara Vento:** "Was it her brother who went missing in Sugar Bay?"

> **Renata Salgado:** "Yes. She was nineteen. She knows which door they took him through. What she wants now is to look him up in the old custody books and see where they sent him next. A clerk could have answered that in five minutes once."

The secretary starts counting aloud. Renata gets up and pulls the door almost shut.

> **Lara Vento:** "Does Voss know she's here?"

> **Renata Salgado:** "I expect someone will tell him. People who worked in those offices still come to the ministry for lunch with old friends. They remember the amnesty, and the day the records were sealed. Rosa remembers going home to her mother with nothing to tell her. I'd like her to go home with more than a receipt today."

1. **"I'll receive her myself."** `[flag: files_petition = 1]` `[voss loyalty -1]` `[armed_forces opinion_rv -1]` `[-1 STRUCT]` `→ delmar`
2. **"Receive them yourself, Renata. Tell them I'll write to them."** `[flag: files_petition = 2]` `[salgado loyalty +1]`
   ↳ > **Renata Salgado:** "I'll find out where she wants the letter sent. Things addressed to the families have a way of coming back here."
3. **"Not now. Thank them and ask them to be patient."** `[flag: files_petition = 3]` `[salgado loyalty -1]` `[voss loyalty +1]`
   ↳ > **Renata Salgado:** "Rosa will ask me when to come back. She always brings enough bus fare for the next trip. I'll have to tell her I don't know."

→ close

## delmar | Rosa Delmar

Rosa Delmar is a small woman in her late sixties. She carries the petition in a plastic shopping bag. The box broke on the bus, she says. `[room: delmar]`

> **Rosa Delmar:** "Thank you for seeing me. Most presidents didn't."

1. **Bring her a chair and let her put the bag down.**
   ↳ She takes the chair. The bag stays on her knees. "Someone once took a whole bundle off to make copies for me. I had to go back three mornings to get it."
2. **"Did you collect all these yourselves?"**
   ↳ "My sister-in-law took a bundle to the Sunday market. She came back with the sheets full on both sides and asked me whether the names on the back counted. Of course we counted them."

## signatures

> **Rosa Delmar:** "My mother used to say we must have gone to the wrong office. For years she thought that was why nobody could tell us anything. When they ask you why we're still coming here, would you tell them about the seal on those books? I'd like my family to hear somebody in this building say it out loud."

1. **"Yes. I'll tell them the files are sealed and how they came to be that way."** `[approval +2 @ mognagna]` `[flag: delmar_acknowledged = true]`
   ↳ > **Rosa Delmar:** "I'll tell my sister to listen for it. She keeps the radio on while she's making supper."
2. **"I can't promise you anything yet, and I won't pretend otherwise."** `[flag: path_hold += 1]`
   ↳ > **Rosa Delmar:** "Well, thank you for telling me yourself. May I leave the signatures with you?"
3. **"Give me time. Not forever, but time."** `[flag: delmar_time_asked = true]` `[flag: voice += 1]`
   ↳ > **Rosa Delmar:** "I'll tell the others you said 'not forever'. They're going to ask me when we can come back."

## close

1. **Thank Salgado and leave** `[flag: seen_justice_briefing = true]`

→ END
