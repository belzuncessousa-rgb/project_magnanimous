---
id: p3-crisis-impasse
chapter: 3
title: The Blocked Senate
kind: crisis
location: capital
token: crisis
portraits: [mertens, livia, lessa, avros, vando]
background: congress-gallery
---

⚙️ Crisis (content/crises.json `impasse`): the representation impasse. If the term's seat proposal was rejected, displaced, defeated as a status-quo text or held over, Lessa's bloc (Ibicuí's senators, the Civic Alliance, the Capital Party's urban wing) obstructs the Senate. If a seat schedule took effect, the losers obstruct it, and who they are depends on the schedule: by GDP, the Popular Movement's Mognagna and Ibira senators with the Faith and Family Front; by population, Vando Trembolo's Tapira senators with the Ibira senators. Routed by `constitution.representation`. Sets `impasse_outcome` (1 new vote, 2 commission, 3 waited out, 4 OPP procedure, 5 regional fund, 6 Avros, 7 not bought twice, 8 Tapira's price). After this crisis the second reading (`term-lessa-return`, 5.2) is open, and one vote per state can be offered there.

## opening

The Senate stops working. Every vote is delayed by procedural motions, every session runs out of time, and the budget review for next year cannot be scheduled.

Mertens comes to see you with Livia.

1. **Hear the situation** `[show if: !(flag.constitution.representation == 'population' || flag.constitution.representation == 'output')]` `→ blocked`
2. **Hear the situation** `[show if: flag.constitution.representation == 'output']` `→ backlash`
3. **Hear the situation** `[show if: flag.constitution.representation == 'population']` `→ backlash-population`

## blocked

> **Caio Mertens:** "Lessa's bloc is behind it: Ibicuí's senators, the Civic Alliance and the Capital Party's urban wing. The National Front joins them only when the motion is about a state's own powers. Not enough to pass anything. Enough to stop everything."

> **Livia Harvan:** "Their demand is simple: a new vote on the Senate before the end of the year. Lessa says she'll keep the Senate closed until she gets one."

> **Caio Mertens:** "In St. Veldra the business associations have paid for the posters. In Atiaiaba Solano tells his rallies that this is Ibicuí's Senate and Ibicuí's quarrel."

1. **"Give her the new vote, and the government supports her this time."** `[flag: impasse_outcome = 1]` `[flag: reform_second_vote = true]` `[approval +4 @ ibicui]` `[approval -4 @ mognagna, ibira]` `[opp opinion -2]` `[lessa loyalty +3]` `[pm opinion -1]`
   ↳ > **Caio Mertens:** "I'll have the sponsors refile their motion at the next sitting. I'll count the votes again. Odel has already asked to see the date."
2. **"Offer a constitutional commission to study representation for a year."** `[cost: 2 IPI]` `[flag: impasse_outcome = 2]` `[lessa loyalty +1]` `[stability_rv +2 @ ibicui]`
   ↳ > **Livia Harvan:** "She'll accept, because it's a victory she can announce. She'll also know it's a delay."
3. **"Wait them out. The public will tire of a closed Congress before we do."** `[flag: impasse_outcome = 3]` `[stability -4 @ ibicui]` `[approval -3 @ ibicui]` `[flag: path_harden += 1]`
   ↳ > **Caio Mertens:** "Possibly. Possibly the public will blame whoever is president."
4. **"Ask Odel what it would cost for the OPP to break the obstruction with procedure."** `[cost: 2 IPI, 10 FC]` `[flag: impasse_outcome = 4]` `[opp opinion +2]` `[flag: corruption += 1]` `[flag: voice += 1]`
   ↳ > **Caio Mertens:** "He'll ask for the Ports ministry if we ever create one. And a few things before that. I'll arrange it."
   ↳ *The Senate has to work. How it is made to work is a detail.*

→ close

## backlash

⚙️ Backlash, GDP face: the schedule by output is law. The Popular Movement's own senators from Mognagna and Ibira obstruct it, with the Faith and Family Front beside them; Avros leads quietly. Lara's party against Lara's law.

> **Caio Mertens:** "The schedule by output passed, and now the losers are fighting back. Our own senators from Mognagna and Ibira are blocking the regulations that would put it into effect, and the Faith and Family Front is voting with them. Pelan Avros is leading them, quietly."

> **Livia Harvan:** "Governor Porper says the poor states will 'never accept being silenced'. There were demonstrations in Sugar Bay."

1. **"Compensate the poorer states: a regional development fund, written into law."** `[cost: 20 FC]` `[flag: impasse_outcome = 5]` `[approval_rv +4 @ mognagna, ibira]` `[pm opinion_rv +2]` `[porper loyalty +2]`
   ↳ > **Caio Mertens:** "That will bring most of your senators back. Avros will claim the credit."
2. **"Talk to Avros directly. Whatever he wants."** `[flag: impasse_outcome = 6]` `[avros loyalty +2]` `[pm opinion +2]` `[flag: corruption += 1]` `[flag: shielded_avros = true]` `[flag: voice += 1]`
   ↳ > **Livia Harvan:** "What he wants is for Renata's department to slow down. You should know that before you call him."
   ↳ *Party unity is worth something. Renata can take a little longer.*
3. **"The reform is law. I won't buy it a second time."** `[flag: impasse_outcome = 7]` `[pm opinion -2]` `[approval -3 @ mognagna, ibira]` `[lessa loyalty +1]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "Then it will take months. The courts will have to settle it."

→ close

## backlash-population

⚙️ Backlash, population face: the schedule by population is law. Tapira loses nine seats and Vando Trembolo's Tapira senators obstruct it, with the Ibira senators of the Popular Movement and the Vanguard. Porper does not protest: Mognagna gained. The angry party is the Capital Party's farm wing.

> **Caio Mertens:** "The schedule by population passed, and now the losers are fighting back. Vando Trembolo's Tapira senators are blocking the regulations that would put it into effect. Ibira's senators are with them, ours and the Vanguard's."

⚙️ `impasse_outcome = 8` is Tapira's price. Reader still to build: `party-capital-chairs` (5.3), where Vando collects it.

> **Livia Harvan:** "Tapira and Ibira go from twenty seats to eleven each. Trembolo says the farms feed a country that has just voted to stop listening to them. Governor Gaciarez has sent the same message from Ibira in fewer words."

1. **"Compensate the two states: a regional development fund, written into law."** `[cost: 20 FC]` `[flag: impasse_outcome = 5]` `[approval_rv +4 @ tapira, ibira]` `[cp opinion_rv +1]` `[pm opinion_rv +1]`
   ↳ > **Caio Mertens:** "That will bring Ibira back. Trembolo will take the money and say it was owed."
2. **"Ask Trembolo what Tapira wants in exchange."** `[cost: 2 IPI]` `[flag: impasse_outcome = 8]` `[cp opinion +2]`
   ↳ > **Livia Harvan:** "He will ask for the agriculture schedule and a hearing on what the states keep. He will ask in writing."
3. **"The schedule is law. I won't buy it a second time."** `[flag: impasse_outcome = 7]` `[cp opinion -2]` `[approval -3 @ tapira, ibira]` `[lessa loyalty +1]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "Then it will take months. The courts will have to settle it."

→ close

## close

1. **End the meeting** `[flag: seen_crisis_impasse = true]`

→ END
