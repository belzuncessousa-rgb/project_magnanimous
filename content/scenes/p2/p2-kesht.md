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

## opening

Once Livia and Sá have gone, Kesht closes the door. He has kept one folder on the table.

> **Darian Kesht:** "This is the part I wanted to discuss with you alone, Madam President."

> `[if: flag.cartel_line == 'quiet']` **Darian Kesht:** "You asked us to watch them without announcing it. We have. That is how the third name reached me."

> `[if: flag.cartel_line == 'pressure']` **Darian Kesht:** "You said in public that we were watching. Since then the people in this file have become more careful about who speaks to them. We still have their names."

> `[if: flag.cartel_line == 'ignore']` **Darian Kesht:** "Livia said in January that we'd keep you up to date. I've brought you the names we have so far."

> `[if: flag.cartel_line == 'soften']` **Darian Kesht:** "In January the operations in Ibira were postponed. The people on this list still have access to the same offices."

> **Darian Kesht:** "Three names. Two of them are paid by the Red Tree. A federal police officer on the upper Ibira, who warned the smugglers before the November operation. And a clerk at the Ministry of Justice office in Ibira, who passes on case files."

> **Darian Kesht:** "The third is a deputy director at the Port Authority of Katanaí. We believe the Blue Piranhas are paying him to let containers through without inspection."

> **Lara Vento:** "If I brought Renata in here now, could you play her something she could use?"

> **Darian Kesht:** "I have recordings and bank records for all three. I'd put my name on a briefing about all three. Ask Salgado which of them she'd put in front of a judge."

> "How sure are you about the man at the port?"

Kesht opens the folder and looks through the pages at the back.

> **Darian Kesht:** "Less sure than I am about the other two. I can show you a payment. I have one man's account of what it was for, and so far I haven't been able to check it with anyone else."

> "How long have you had that account?"

> **Darian Kesht:** "Three weeks. The two people I'd usually put on it are still in Ibira. If I tell you I'll have an answer by Friday, I'll be guessing."

→ questions

## questions

1. **"The Port Authority? Who appointed him?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "He's been at the authority for six years, under three directors. This is about a deputy already on the staff."
   ↳ `[if: done.term-port && flag.port_appointed == 'opp']` > **Darian Kesht:** "He held his post before Odel was asked to nominate a director. I have nothing here that implicates a nominee."
   ↳ `[if: done.term-port && flag.port_appointed != 'opp']` > **Darian Kesht:** "He was already in the post when the board put its shortlist together. Your decision on the director doesn't change his appointment."
   ↳ `[if: !done.term-port]` > **Darian Kesht:** "If the board brings you a list for the director's post, keep the two matters separate. The name here belongs to an existing deputy."
2. **"Why did Livia keep postponing this meeting?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "You'd have to ask her. I sent the request through her office in January. She asked me twice whether Justice had seen the names."
   ↳ `[if: compass.STRUCT <= -3]` > **Darian Kesht:** "Perhaps she's been listening to your speeches about a smaller government. I hope I can persuade you to make an exception for my department."
3. **"What would you do?"** `[once]` `→ questions`
   ↳ > **Darian Kesht:** "I'd leave the two on the river in place for intelligence work and keep the port deputy under review. That would give my service time to see how far this goes."
   ↳ > **Darian Kesht:** "I'd need money for the work and time before we refer it. In the meantime, Renata would still have a clerk working in her ministry who ought to be in a case file. She will have every right to ask when I first knew."
4. **"Here's what we'll do."** `→ decide`

## decide

1. **"Arrest all three. Publicly."** `[cartels capacity_rv -2]` `[cartels suspicion +15]` `[approval +2 @ tekoku, tapira]` `[kesht loyalty -1]` `[salgado loyalty +1]` `[+1 FORCE]` `[flag: informants = 1]` `[flag: cartels_provoked = true]`
   ↳ > **Darian Kesht:** "I'll take the files to Renata. Once the arrests are public, both organisations will know whose names we had."
2. **"Leave them in place. Use them, as you said."** `[cost: 2 FC]` `[kesht loyalty +2]` `[salgado loyalty -1]` `[cartels capacity -2]` `[+1 STRUCT]` `[flag: informants = 2]`
   ↳ > **Darian Kesht:** "I'll keep the file with my service. There may be nothing to show you for months. The port deputy will still be at his desk."
3. **"Move them quietly to jobs where they can't do harm."** `[cartels suspicion +5]` `[flag: informants = 3]`
   ↳ > **Darian Kesht:** "I'll speak to the offices about the transfers. Those jobs will still need someone in them. I don't expect either organisation to stop with these three names."
4. **"Do nothing for now."** `[show if: flag.cartels_softened || flag.cartels_ignored]` `[kesht loyalty -2]` `[flag: informants = 4]` `[flag: voice += 1]` `[flag: path_corrupt += 1]` `[if: flag.cartels_softened]` `[flag: cartel_accommodation = 1]`
   ↳ > **Darian Kesht:** "As you wish, Madam President."
   ↳ `[if: flag.voice_tone == 'tentative']` *The cartels are calm at the moment. There is no need to change that yet.*
   ↳ `[if: flag.voice_tone == 'fluent']` *Three paid men in three offices, and a calm river. This year the calm is worth more.*
   ↳ `[if: flag.voice_tone == 'bored']` *We can leave things alone for a few more weeks.*
   ↳ `[if: flag.voice_tone == 'hold']` *You know their names now. You have left them at their desks.*
   ↳ `[if: flag.voice_tone == 'harden']` *The river is calm. It stays calm until you decide otherwise.*

## close

> **Darian Kesht:** "I'll keep the domestic team on the staffing proposal you just saw. We can discuss what it would be allowed to do after you decide the budget."

1. **Leave** `[flag: seen_kesht = true]`

→ END
