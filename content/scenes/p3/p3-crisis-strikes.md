---
id: p3-crisis-strikes
chapter: 3
title: The Port Stops
kind: crisis
location: katanai
token: strike
portraits: [sena, marco, salgado, mertens, voss, livia]
openingCast: []
background: port-gates
---

⚙️ Crisis (content/crises.json `strikes`): Ibicuí periphery and port strikes. Fires from the pressure meter (periphery CoL, no labour compact, no sanitation project, migration from the dry interior, CV and union mood…), from the end of 3.1 for a president with no lever. Marco joins the strikers (DECISIONS). Outcomes: emergency package through the Senate (`[vote: strike_package]`), decree, force, or personal mediation. Sets strike_outcome 1 package / 2 decree / 3 force / 4 unresolved; force also writes `marco_arrested`. The engine writes `strike_followup_due` (the turn after) and, for the decree, `strike_decree_due` (ninety days: two turns), both for the port table of chapter 4 (`region-ibicui-port-gate`, the strike's middle, still to rebuild) and the rota (`region-ibicui-port-rota`, its end).
⚙️ Earlier decisions answered for, by the people in the room: what Lara said in Marco's kitchen at 3.1 (`marco_stance == 'refused'`: Sena repeats her sentence; `port_talks`: the talks that did not finish; `port_settlement == 'wage_floor'`: the floor the operators granted and the crowd did not sign) and the warning of 1.3 (`warned_marco`). Who answers for the outcome: the port delegates at the table (chapter 4), Marco in his kitchen at 6.3 (`personal-marco-kitchen`: behind the counter or not, by `marco_arrested`), Ziara Keln at the record review (7.1, planned). Compass: the decree +1 STRUCT; force +2 FORCE and +1 STRUCT. Course: force is an outcome forced (twice).

## opening

The first report from Katanaí arrives shortly after five. The dock crews have stayed outside the gates. By nine, bus drivers on the slopes have stopped work too and more people are coming down to the port. On television you can see ships waiting in the gulf. By afternoon the transport depots in St. Veldra are also reporting stoppages.

The National Workers' Confederation did not call the strike. It broadcasts an appeal to go back to work. When the television station returns to the main gate, Marco is still sitting on a crate while people around him read a list of demands.

The chief of staff has gathered the vice president, the Justice and Defense ministers and Dorival Sena in the Blue Room. She lowers the television volume when Sena begins. `[room: sena salgado mertens voss livia]`

> **Dorival Sena:** "The list is housing and a sewer on the slopes, night buses, and higher pay at the port. The shift delegates want to hear the government's offer themselves. They turned down my request to speak for them."

> `[if: flag.marco_stance == 'refused']` **Dorival Sena:** "In the kitchen you told them the government can't buy every strike off. They repeat it at the gate. Word for word."

> `[if: flag.strike_palliatives == 'housing']` **Dorival Sena:** "People remember the money for temporary housing, the bus and the clinic in May. The delegates want to know what's going to last, and the housing list is still there."

> `[if: flag.strike_palliatives == 'meals']` **Dorival Sena:** "The money for the kitchens helped with meals in May. Some of the people at the gate ate there. They're asking what they can count on past a temporary order."

> `[if: flag.port_talks]` **Dorival Sena:** "We held four meetings after the ministry opened wage talks in May. The crews left those meetings waiting for a signed agreement. That's what they remember at the gate."

> `[if: flag.port_settlement == 'wage_floor']` **Dorival Sena:** "The operators put their floor on the payroll in May. The crews took it. They want a wage agreement with their signatures on it, so they know who to go to if the rate changes or the bus stops."

> **Renata Salgado:** "The port handles a third of our trade. Every day it's closed the Treasury loses receipts, and the carriers can move sailings to Vassel."

> **Aldric Voss:** "The police are asking for instructions. If you want to reopen the gates by force, I'd advise against bringing soldiers into the dispute. There's a real chance of people getting hurt."

→ questions

## questions

1. **"Can we meet their demands?"** `[once]` `→ questions`
   ↳ > **Renata Salgado:** "The Senate can vote money for the housing works, the buses and a temporary wage supplement. The vice president has a count."
   ↳ > `[if: flag.constitution.emergency == 'restricted']` **Renata Salgado:** "Under the new constitution the spending has to go through the Senate. I can't give you a temporary order for it."
   ↳ > `[if: flag.constitution.emergency != 'restricted']` **Renata Salgado:** "If Treasury has the money, you can also cover part of it by temporary order."

2. **"Caio, would the Senate pass it?"** `[once]` `→ questions`
   ↳ > **Caio Mertens:** "Narrowly, with the Vanguard and some help. The Capital Party will vote against anything that looks like rewarding a strike."
3. **"Is Marco leading this?"** `[once]` `→ questions`
   ↳ > **Dorival Sena:** "They brought people from each shift. Marco reads things out when they ask him to. If he thinks an offer is fair, the crews will at least stay to hear it."
   ↳ `[if: compass.WELF >= 6]` > **Dorival Sena:** "They've heard what you've said about people on wages. A few of the crew delegates have told me they expect you to hear them out yourself."
4. **"Here is what we'll do."** `→ decide`

## decide

1. **"An emergency package. Take it to the Senate today."** `→ vote`
2. **"I'll decree what the Treasury can pay for. The Senate can debate it later."** `[show if: flag.constitution.emergency != 'restricted']` `[cost: 30 FC]` `[household +8 @ ibicui]` `[unions opinion +2]` `[cp opinion -2]` `[+1 STRUCT]` `[flag: strike_outcome = 2]` `→ marco`
   ↳ > `[if: flag.constitution.emergency != 'review']` **Renata Salgado:** "It's legal, for ninety days. After that it needs the Senate."
   ↳ > `[if: flag.constitution.emergency == 'review']` **Renata Salgado:** "I'll send the signed order to the Senate for review. The port needs the expiry date on every notice it puts up."

3. **"Reopen the port. Police first, the army if necessary."** `[flag: strike_force_used = true]` `[flag: marco_arrested = true]` `[flag: strike_outcome = 3]` `[stability +5 @ ibicui]` `[approval -6 @ ibicui]` `[approval +2 @ tekoku, tapira]` `[unions opinion -4]` `[cv opinion -4]` `[marco loyalty -4]` `[+2 FORCE]` `[+1 STRUCT]` `[flag: path_harden += 2]` `→ force`
4. **"I'm going to the port to talk to them myself."** `[once]` `[cost: 2 PT]` `[marco loyalty +1]` `[unions opinion +1]` `[flag: lara_at_gates = true]` `→ gates`

## gates | At the Gates

You go to the port gates with your security detail. A crew delegate makes room by the gate. Marco looks up from the crate when he hears your name. `[room: reset marco]`

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda waits beside you with her notebook open.

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` An aide from your office waits beside you to take down any names the delegates give you.

> **Marco Prestes:** "Madam President. You came."

> **Marco Prestes:** "These people don't want speeches. They want to know what you'll do before the cold weather is over."

A driver has brought the timetable from the bus stop outside the gate. He holds it up by one corner so the people behind him can see. Somebody at the back asks him to read it out.

He turns the timetable round. Two women in work clothes move up beside him. One has a bundle of bus tickets held together with a hairpin.

> "Are those all from this week?"

The woman holding the tickets shakes her head.

> **Night cleaner:** "Since the first of the month. I collect them from the women who get the last bus. Every time we ask for a later one, the office wants to know how many of us there are."

> **Bus driver:** "Last bus up the hill, ten past ten. The people who clean the cranes come out at half past. Shall I tell you how many I can get in my car?"

1. **Return to the decision.** `→ decide`
2. **"What time would get the cleaners home?"** `[once]` `→ gates-heard`
   ↳ > **Bus driver:** "Eleven. Gives them time to wash and change. The operator has a bus standing empty at that hour. What he hasn't got is anybody paid to drive it."
3. **"Marco, who can speak for the crews?"** `[once]` `→ gates-heard`
   ↳ Marco beckons to a woman in an orange work jacket. He holds the timetable for her while she gets a folded sheet from her sleeve.
   ↳ > **Crew delegate:** "I've got the names from nights. If you send a paper, send a second copy. The morning shift took the last one home to read and we never saw it."

## gates-heard

A man beside the gate repeats the answer for the people at the back.

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda gives the driver the office number and asks for a copy of the timetable. He lets her take this one.

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged' || flag.amanda_status == 'moved_on']` The aide gives the driver the office number. He hands over the timetable and asks for a copy back once there is a new one.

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

That evening Marco calls you on the private line, from a public phone near the port. `[room: reset]`

> `[if: flag.strike_outcome == 2]` **Marco Prestes:** "I read them the ninety days. One of the cleaners wrote the last day on the notice in red. They're going back on Monday."

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package == 'watered']` **Marco Prestes:** "I had to read the wages part twice. Half the men thought I'd missed a line. They understand the buses and the housing money are in there. I'll ask them to go back on Monday."

> `[if: flag.strike_outcome == 1 && flag.vote.strike_package == 'passed']` **Marco Prestes:** "We read it out at the gate. The drivers stayed to hear the bus money, then they went to get the first shift sorted. I'll ask the dock crews to go back on Monday."

1. **"Thank you, Marco."** `[marco loyalty +2]` `→ end`
   ↳ > **Marco Prestes:** "Don't thank me. Build the pipe."
2. **"You could have told them to go back a week ago."** `[marco loyalty -1]` `→ end`
   ↳ > **Marco Prestes:** "I could have. They wouldn't have gone."

## force | The Port Reopens

The port sends word in the morning that traffic is moving through the gates again. Federal police report scuffles and forty-one arrests. `[room: reset]`

Marco Prestes is on the arrest list. Beside his name the officer has written “obstruction of a public road”. The television still shows the empty crate by the gate.

⚙️ The release is the amnesty (Claude, review round 2 B48): Salgado releases all forty-one, so "Release him today" writes `strike_amnesty` as well as `marco_released`. The port table's `charges` section then has nothing left to ask, and Marco's kitchen (6.3) does not open on a lock-up he never sat in.

> **Renata Salgado:** "Do you want me to drop the charge against Prestes?"

1. **"Yes. Release him today."** `[marco loyalty +1]` `[salgado loyalty -1]` `[flag: marco_released = true]` `[flag: strike_amnesty = true]` `→ end`
   ↳ > **Renata Salgado:** "Then I'll release all forty-one. I won't release one man because he knows the President."
2. **"No. The law applies to him like everyone else."** `[marco loyalty -3]` `[salgado loyalty +1]` `[flag: marco_charged = true]` `→ end`
   ↳ The Justice minister puts the instruction with the arrest report.

## unresolved

The port authority posts a rota covering half its usual work. The Confederation agrees to talk again with the government. The shift delegates have yet to send anyone.

1. **Keep trying** `[flag: strike_unresolved = true]` `→ end`

## end

1. **Close the file** `[flag: seen_crisis_strikes = true]`

→ END
