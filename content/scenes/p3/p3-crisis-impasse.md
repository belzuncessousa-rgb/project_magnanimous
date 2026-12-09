---
id: p3-crisis-impasse
chapter: 3
title: The Blocked Senate
kind: crisis
location: capital
token: crisis
portraits: [mertens, livia, lessa, avros, vando]
openingCast: [mertens, livia]
background: congress-gallery
---

## opening

From the Senate gallery, you watch the clerk cross out the last items on the order paper. The chamber spent the afternoon on procedural motions. When the sitting adjourns, the budget review still has no date.

Mertens and the chief of staff meet you outside the gallery. Mertens has a copy of the list of motions, with the sponsors' names underlined.

> "How much of tomorrow's sitting is left for the budget?"

Mertens looks towards the clerk, who is still sorting papers at the front of the chamber.

> **Caio Mertens:** "If they take as long over the minutes as they did today, we might just get to it by supper."

> **Livia Harvan:** "They've asked for a separate vote on each correction."

Mertens folds the list in half.

> **Caio Mertens:** "In that case I'd cancel supper."

1. **Hear the situation** `[show if: !(flag.constitution.representation == 'population' || flag.constitution.representation == 'output')]` `→ blocked`
2. **Hear the situation** `[show if: flag.constitution.representation == 'output']` `→ backlash`
3. **Hear the situation** `[show if: flag.constitution.representation == 'population']` `→ backlash-population`

## blocked

> **Caio Mertens:** "Lessa has Ibicuí's senators, the Civic Alliance and the Capital Party's urban wing. They can't pass a seat schedule on their own. They have enough senators to keep these motions coming. The National Front votes with them when the motion is about a state's own powers."

> `[if: !flag.pec_passed && !flag.lessa_second_sitting_closed && chapter <= 7]` **Livia Harvan:** "Lessa wants another vote on representation. There's still time to put her motion on the calendar if you want the government to support it."

> `[if: flag.pec_passed]` **Livia Harvan:** "Lessa wants another vote on representation. The package already passed, so we can't take it back up as a second sitting. We can still discuss how to end the obstruction."

> `[if: !flag.pec_passed && (flag.lessa_second_sitting_closed || chapter > 7)]` **Livia Harvan:** "Lessa still wants the Senate to reopen representation. The sitting for another vote is closed. We'd need a different way to get the chamber moving."

Mertens turns the page to the stalled business and points to the budget review.

1. **"Give her the new vote, and the government supports her this time."** `[show if: !flag.pec_passed && !flag.lessa_second_sitting_closed && chapter <= 7]` `[flag: impasse_outcome = 1]` `[flag: reform_second_vote = true]` `[approval +4 @ ibicui]` `[approval -4 @ mognagna, ibira]` `[opp opinion -2]` `[lessa loyalty +3]` `[pm opinion -1]`
   ↳ > **Caio Mertens:** "I'll ask the sponsors to refile, then take the calendar to Odel and count the votes. He'll want to know what we mean to put on the floor."
2. **"Offer a constitutional commission to study representation for a year."** `[cost: 2 IPI]` `[flag: impasse_outcome = 2]` `[lessa loyalty +1]` `[stability_rv +2 @ ibicui]`
   ↳ > **Livia Harvan:** "I'll ask whether she'll accept a commission with a year's remit. She'll want the finish date and the question it will study in writing."
3. **"Wait them out. The public will tire of a closed Congress before we do."** `[flag: impasse_outcome = 3]` `[stability -4 @ ibicui]` `[approval -3 @ ibicui]` `[flag: path_harden += 1]`
   ↳ > **Caio Mertens:** "I'll keep track of which bills slip. As soon as the budget review misses its window, our own senators will start asking what we're prepared to do."
4. **"Ask Odel what it would cost for the OPP to break the obstruction with procedure."** `[cost: 2 IPI, 10 FC]` `[flag: impasse_outcome = 4]` `[opp opinion +2]` `[flag: corruption += 1]` `[flag: voice += 1]`
   ↳ > **Caio Mertens:** "I'll ask which motions his senators can help dispose of. He'll want something in return for taking that vote."

→ close

## backlash

> **Caio Mertens:** "The output schedule passed. Our own senators from Mognagna and Ibira are blocking the regulations that put it into effect, and the Faith and Family Front is voting with them."

> `[if: !flag.avros_charged && flag.avros_outcome != 3 && !flag.salgado_resigned]` **Caio Mertens:** "Avros has the numbers for our side. He'd want to speak to you privately before he talks to those senators."

> `[if: flag.avros_charged || flag.avros_outcome == 3]` **Caio Mertens:** "The two delegations are speaking for themselves in this. I'd take any proposal to them directly."

> `[if: !flag.avros_charged && flag.avros_outcome != 3 && flag.salgado_resigned]` **Caio Mertens:** "We have the two delegations' names and their amendments. We can ask their sponsors what they need to get back to the regulations."

> **Livia Harvan:** "Governor Porper sent a statement saying the smaller economies will 'never accept being silenced'. The people demonstrating in Sugar Bay have asked for a hearing as well."

1. **"Compensate the poorer states: a regional development fund, written into law."** `[cost: 20 FC]` `[flag: impasse_outcome = 5]` `[approval_rv +4 @ mognagna, ibira]` `[pm opinion_rv +2]` `[porper loyalty +2]`
   ↳ > **Caio Mertens:** "I'll put the proposed fund in front of both delegations. They'll want to see how the law divides the money before they give us their votes."
2. **"Talk to Avros directly. Whatever he wants."** `[show if: !flag.avros_charged && flag.avros_outcome != 3 && !flag.salgado_resigned]` `[flag: impasse_outcome = 6]` `[avros loyalty +2]` `[pm opinion +2]` `[flag: corruption += 1]` `[flag: shielded_avros = true]` `[flag: voice += 1]`
   ↳ > **Livia Harvan:** "His condition is that the Anti-Corruption Department give him more time. I'll record what he asked for when we pass the instruction to the bench."
3. **"The reform is law. I won't buy it a second time."** `[flag: impasse_outcome = 7]` `[pm opinion -2]` `[approval -3 @ mognagna, ibira]` `[lessa loyalty +1]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "I'll tell the delegations we're proceeding under the schedule. If they challenge the regulations in court, the delay could last months."

→ close

## backlash-population

> **Caio Mertens:** "Vando Trembolo's Tapira senators are blocking the regulations for the new population schedule. Ibira's senators are with them, ours and the Vanguard's."

> **Livia Harvan:** "Tapira and Ibira go from twenty seats to eleven each. Trembolo says the farms feed a country that has just voted to stop listening to them. Governor Gaciarez has sent the same message from Ibira in fewer words."

1. **"Compensate the two states: a regional development fund, written into law."** `[cost: 20 FC]` `[flag: impasse_outcome = 5]` `[approval_rv +4 @ tapira, ibira]` `[cp opinion_rv +1]` `[pm opinion_rv +1]`
   ↳ > **Caio Mertens:** "I'll show both delegations what the fund would cover. Ibira has already asked whether it could go directly to the states."
2. **"Ask Trembolo what Tapira wants in exchange."** `[cost: 2 IPI]` `[flag: impasse_outcome = 8]` `[cp opinion +2]`
   ↳ > **Livia Harvan:** "I'll ask for his terms in writing. He's already asked for a hearing on the agriculture schedule and what the states keep."
3. **"The schedule is law. I won't buy it a second time."** `[flag: impasse_outcome = 7]` `[cp opinion -2]` `[approval -3 @ tapira, ibira]` `[lessa loyalty +1]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "I'll tell both delegations we're proceeding under the law. They may hold up the regulations while they look at a court challenge."

→ close

## close

1. **End the meeting** `[flag: seen_crisis_impasse = true]`

→ END
