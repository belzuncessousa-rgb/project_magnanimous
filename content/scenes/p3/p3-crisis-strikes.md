---
id: p3-crisis-strikes
chapter: 3
title: The Port Stops
kind: crisis
location: katanai
token: strike
portraits: [sena, marco, salgado, mertens, voss]
background: port-gates
---

⚙️ Crisis (content/crises.json `strikes`): Ibicuí periphery and port strikes. Fires from the pressure meter (periphery CoL, no labour compact, no sanitation project, migration from the dry interior, CV and union mood…), from the end of 3.1 for a president with no lever. Marco joins the strikers (DECISIONS). Outcomes: emergency package through the Senate (`[vote: strike_package]`), decree, force, or personal mediation. Sets strike_outcome 1 package / 2 decree / 3 force / 4 unresolved; force also writes `marco_arrested`. The engine writes `strike_followup_due` (the turn after) and, for the decree, `strike_decree_due` (ninety days: two turns), both for the port table of chapter 4 (`region-ibicui-port-gate`, the strike's middle, still to rebuild) and the rota (`region-ibicui-port-rota`, its end).
⚙️ Earlier decisions answered for, by the people in the room: what Lara said in Marco's kitchen at 3.1 (`marco_stance == 'refused'`: Sena repeats her sentence; `port_talks`: the talks that did not finish; `port_settlement == 'wage_floor'`: the floor the operators granted and the crowd did not sign) and the warning of 1.3 (`warned_marco`). Who answers for the outcome: the port delegates at the table (chapter 4), Marco in his kitchen at 6.3 (`personal-marco-kitchen`: behind the counter or not, by `marco_arrested`), Ziara Keln at the record review (7.1, planned). Compass: the decree +1 STRUCT; force +2 FORCE and +1 STRUCT. Course: force is an outcome forced (twice).

## opening

At five in the morning, the dock workers of Katanaí do not go in. By nine, bus drivers in the peripheries have joined them, and crowds from the upper slopes block the two roads into the port. Ships wait at anchor across the gulf. By the afternoon the strike has spread to St. Veldra's transport depots.

No union called it. The National Workers' Confederation has asked people to go back to work. Almost nobody has.

Marco Prestes is at the main gate, sitting on a crate in front of the crowd. He is not speaking. Television crews film him anyway.

Livia has gathered Salgado, Mertens, Voss and Dorival Sena in the Blue Room.

> **Dorival Sena:** "They want three things: housing and a sewer on the slopes, bus services at night, and a wage increase at the port. They don't trust the confederation to negotiate for them. They might trust you."

> `[if: flag.marco_stance == 'refused']` **Dorival Sena:** "In the kitchen you told them the government can't buy every strike off. They repeat it at the gate. Word for word."

> `[if: flag.port_talks]` **Dorival Sena:** "The talks Renata opened in May met four times and settled nothing. That is the other thing they repeat."

> `[if: flag.port_settlement == 'wage_floor']` **Dorival Sena:** "The operators have paid their floor since May. The men took it. They say a floor somebody grants is a floor somebody can take back, and they want their names on an agreement."

> **Renata Salgado:** "The port handles a third of our trade. Every day it's closed costs the Treasury, and the shipping companies will start sending ships to Vassel."

> **Aldric Voss:** "If you want the port reopened by force, the army can do it in a day. I'd advise against it. I'd do it if ordered."

→ questions

## questions

1. **"Renata, can we meet their demands?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "The Senate can vote money for the housing works, the buses and a temporary wage supplement. Caio has a count. I would let him give you that himself."
   ↳ > `[if: flag.constitution.emergency == 'restricted']` **Renata Salgado:** "Under the new constitution the spending has to go through the Senate. I can't give you a temporary order for it."
   ↳ > `[if: flag.constitution.emergency != 'restricted']` **Renata Salgado:** "If Treasury has the money, you can also cover part of it by temporary order."

2. **"Caio, would the Senate pass it?"** `[once]` `→ questions`
   ↳ > **Caio Mertens:** "Narrowly, with the Vanguard and some help. The Capital Party will vote against anything that looks like rewarding a strike."
3. **"Is Marco leading this?"** `[once]` `→ questions`
   ↳ > **Dorival Sena:** "No one is leading it. That's the problem. But they listen to him. If he says it's a fair deal, they'll go back."
   ↳ `[if: compass.WELF >= 6]` > **Dorival Sena:** "And one more thing. You've spent the year telling them they come first. They believed you. That's partly why they think they can stop the port and you'll understand."
4. **"Here is what we'll do."** `→ decide`

## decide

1. **"An emergency package. Take it to the Senate today."** `→ vote`
2. **"I'll decree what the Treasury can pay for. The Senate can debate it later."** `[show if: flag.constitution.emergency != 'restricted']` `[cost: 30 FC]` `[household +8 @ ibicui]` `[unions opinion +2]` `[cp opinion -2]` `[+1 STRUCT]` `[flag: strike_outcome = 2]` `→ marco`
   ↳ > `[if: flag.constitution.emergency != 'review']` **Renata Salgado:** "It's legal, for ninety days. After that it needs the Senate."
   ↳ > `[if: flag.constitution.emergency == 'review']` **Renata Salgado:** "I'll send the signed order to the Senate for review. The port needs the expiry date on every notice it puts up."

3. **"Reopen the port. Police first, the army if necessary."** `[flag: strike_force_used = true]` `[flag: marco_arrested = true]` `[flag: strike_outcome = 3]` `[stability +5 @ ibicui]` `[approval -6 @ ibicui]` `[approval +2 @ tekoku, tapira]` `[unions opinion -4]` `[cv opinion -4]` `[marco loyalty -4]` `[+2 FORCE]` `[+1 STRUCT]` `[flag: path_harden += 2]` `→ force`
4. **"I'm going to the port to talk to them myself."** `[once]` `[cost: 2 PT]` `[marco loyalty +1]` `[unions opinion +1]` `[flag: lara_at_gates = true]` `→ gates`

## gates | At the Gates

You go to the port gates with Amanda and four guards. The crowd parts to let you through and closes behind you. Marco stands up from his crate.

> **Marco Prestes:** "Madam President. You came."

> **Marco Prestes:** "These people don't want speeches. They want to know what you'll do before the cold weather is over."

A driver has brought the timetable from the bus stop outside the gate. He holds it up by one corner so the people behind him can see. Somebody at the back asks him to read it out.

> **Bus driver:** "Last bus up the hill, ten past ten. The people who clean the cranes come out at half past. Shall I tell you how many I can get in my car?"

1. **Return to the decision.** `→ decide`
2. **"What time would get the cleaners home?"** `[once]` `→ gates-heard`
   ↳ > **Bus driver:** "Eleven. Gives them time to wash and change. The operator has a bus standing empty at that hour. What he hasn't got is anybody paid to drive it."
3. **"Marco, who can speak for the crews?"** `[once]` `→ gates-heard`
   ↳ Marco beckons to a woman in an orange work jacket. He holds the timetable for her while she gets a folded sheet from her sleeve.
   ↳ > **Crew delegate:** "I've got the names from nights. If you send a paper, send a second copy. The morning shift took the last one home to read and we never saw it."

## gates-heard

A man beside the gate repeats the answer for the people at the back. Amanda gives the driver the office number and asks for a copy of the timetable. He lets her take this one.

→ decide

## vote

1. **Go through the count with Mertens** `[vote: strike_package]` `→ vote-result`

## vote-result | The Result

1. **The package passes** `[show if: flag.vote.strike_package == 'passed']` `[household +12 @ ibicui]` `[unions opinion_rv +3]` `[cv opinion_rv +2]` `[approval_rv +3 @ ibicui]` `[flag: strike_outcome = 1]` `→ marco`
   ↳ > **Caio Mertens:** "It passed. The clerk is sending the figures over now. Labour can tell the crews what was voted."
2. **It passes, reduced** `[show if: flag.vote.strike_package == 'watered']` `[household +4 @ ibicui]` `[unions opinion +1]` `[flag: strike_outcome = 1]` `→ marco`
   ↳ > **Caio Mertens:** "They cut the wage supplement. Housing and buses survived."
3. **It fails** `[show if: flag.vote.strike_package != 'passed' && flag.vote.strike_package != 'watered']` `[unions opinion -2]` `[approval -3 @ ibicui]` `[flag: strike_outcome = 4]` `→ unresolved`
   ↳ > **Caio Mertens:** "It failed. The strikers will hear it on the radio before you can tell them."

## marco

That evening Marco calls you on the private line, from a public phone near the port.

> `[if: flag.strike_outcome == 2]` **Marco Prestes:** "I read them the ninety days. One of the cleaners wrote the last day on the notice in red. They're going back on Monday."

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package == 'watered']` **Marco Prestes:** "I had to read the wages part twice. Half the men thought I'd missed a line. They understand the buses and the housing money are in there. I'll ask them to go back on Monday."

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package == 'passed']` **Marco Prestes:** "We read it out at the gate. The drivers stayed to hear the bus money, then they went to get the first shift sorted. I'll ask the dock crews to go back on Monday."

1. **"Thank you, Marco."** `[marco loyalty +2]` `→ end`
   ↳ > **Marco Prestes:** "Don't thank me. Build the pipe."
2. **"You could have told them to go back a week ago."** `[marco loyalty -1]` `→ end`
   ↳ > **Marco Prestes:** "I could have. They wouldn't have gone."

## force | The Port Reopens

Federal police clear the roads into the port at dawn, with army trucks behind them. There are scuffles at the main gate. Forty-one people are arrested.

One of them is Marco Prestes, sixty-nine years old, arrested for the fourth time in his life. The charge is obstructing a public road. He was sitting on a crate.

⚙️ The release is the amnesty (Claude, review round 2 B48): Salgado releases all forty-one, so "Release him today" writes `strike_amnesty` as well as `marco_released`. The port table's `charges` section then has nothing left to ask, and Marco's kitchen (6.3) does not open on a lock-up he never sat in.

> **Renata Salgado:** "Do you want me to drop the charge against Prestes?"

1. **"Yes. Release him today."** `[marco loyalty +1]` `[salgado loyalty -1]` `[flag: marco_released = true]` `[flag: strike_amnesty = true]` `→ end`
   ↳ > **Renata Salgado:** "Then I'll release all forty-one. I won't release one man because he knows the President."
2. **"No. The law applies to him like everyone else."** `[marco loyalty -3]` `[salgado loyalty +1]` `[flag: marco_charged = true]` `→ end`
   ↳ Amanda writes it down without being asked.

## unresolved

The strike continues for weeks. The port works at half capacity. The Confederation and the government open talks without the strikers.

1. **Keep trying** `[flag: strike_unresolved = true]` `→ end`

## end

1. **Close the file** `[flag: seen_crisis_strikes = true]`

→ END
