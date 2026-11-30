---
id: p2-reform-push
title: The Lessa Motion
kind: fixed
location: capital
token: congress
portraits: [mertens, lessa, livia]
background: vp-office
chapter: 4
turn: 1
scheduled: true
order: 11
---

⚙️ Initial government position before the PEC draft and the Senate floor decision.

## opening

Senator Lessa's motion was filed last week. It has signatures from Ibicuí's senators, the Civic Alliance and about half of the Capital Party.

Mertens has asked to see you about it, with Livia.

> **Caio Mertens:** "The Senate can take up Lessa's motion on its own, or hear a government package instead. I need your opening position before we talk terms."


→ count

## count

> **Livia Harvan:** "Here is how the parties stand today. The Civic Alliance is for. The National Front is lukewarm: it wants Tekoku's money, not Ibicuí's Senate. The Capital Party likes a schedule by output, bankers and farmers both. The OPP is against. It's one of our two rules."

> **Caio Mertens:** "Your own bench is the difficulty. Eleven of the PM's twenty-four deputies are from Mognagna and Ibira. Those states would lose senators. They'll vote against unless you ask them very firmly, and maybe even then."

> **Caio Mertens:** "The Communist Vanguard is against: they say it takes power from the poor regions. The Faith and Family Front doesn't care much either way."

1. **"What happens if it passes?"** `[once]` `→ count-q`
   ↳ > **Caio Mertens:** "By output, Ibicuí would hold forty-eight seats. Tapira keeps its twenty and Tekoku nineteen. Mognagna drops to nine and Ibira to four. Over time, more federal money would follow the seats."
2. **"What does the OPP do if I support it?"** `[once]` `→ count-q`
   ↳ > **Caio Mertens:** "Odel will vote against, and he'll make the next price higher. He won't leave the coalition over it. Probably."
   ↳ `[if: compass.STRUCT >= 4]` > **Caio Mertens:** "And Odel asked me to mention something else. Your government likes a strong state. He says it reminds him of governments he did business with before the democracy. He meant it as a compliment. I'm passing it on as a warning."
3. **"Let's talk about what I'll do."** `→ position`

## count-q

1. **"What happens if it fails?"** `[once]` `→ count-q`
   ↳ > **Livia Harvan:** "Lessa will try again, with more noise. Ibicuí will feel ignored again. The National Front will say the capital only ever argues about itself."
2. **"And Lessa herself?"** `[once]` `→ count-q`
   ↳ > **Caio Mertens:** "She's outside. She asked for five minutes. I said I'd ask you."
3. **"Let's talk about what I'll do."** `→ position`

## position | The Government's Position

1. **"The government supports the motion. The states that pay should be heard."** `[flag: reform_stance = 1]` `[approval +3 @ ibicui]` `[approval -4 @ mognagna, ibira]` `[opp opinion -2]` `[mertens loyalty -1]` `[lessa loyalty +2]` `[cv opinion -1]` `[-1 STRUCT]`
   ↳ > **Caio Mertens:** "Then I'll count for it, even though my party will vote against. That's my job."
2. **"The government opposes it. The poor regions need their senators."** `[flag: reform_stance = 3]` `[approval +3 @ mognagna, ibira]` `[approval -4 @ ibicui]` `[opp opinion +1]` `[lessa loyalty -2]` `[+1 WELF]`
   ↳ > **Caio Mertens:** "Then it will fail. Lessa will make it a campaign."
3. **"We'll propose an alternative: more powers and revenue for the states, and leave the Senate as it is."** `[flag: reform_stance = 4]` `[flag: decentralisation_seed = true]` `[livia loyalty +1]` `[lessa loyalty -1]` `[approval +1 @ all]`
   ↳ > **Caio Mertens:** "A substitute bill. It's an old manoeuvre, but a good one. The OPP can live with it. Lessa will call it a trick."
   ↳ > **Livia Harvan:** "The governors will like it. All five of them, for different reasons."
4. **"The government takes no position. Each deputy votes as they see fit."** `[flag: reform_stance = 2]` `[flag: reform_bench_freed = true]` `[pm opinion +1]` `[lessa loyalty +1]`
   ↳ > **Caio Mertens:** "A free vote. It looks democratic and it lets your deputies go home safe. It probably means the motion passes narrowly, or fails narrowly."

## lessa

> **Livia Harvan:** "Senator Lessa is still waiting outside."

1. **"Let her in."** `→ lessa-in`
2. **"Not today. Tell her she'll have the government's position in writing."** `[lessa loyalty -1]` `→ close`

## lessa-in

Lessa comes in, nods to Mertens and does not sit down.

> **Augusta Lessa:** "I'll be quick. I hear you've decided. I'd like to hear it from you."

1. **Tell her**
   ↳ `[if: flag.reform_stance == 1]` > **Augusta Lessa:** "Thank you. I'll need your deputies, not only your words. Your bench is the whole vote."
   ↳ `[if: flag.reform_stance == 3]` > **Augusta Lessa:** "Then I'll lose on the floor, and I'll lose loudly. Ibicuí will remember which of its daughters voted against it."
   ↳ `[if: flag.reform_stance == 4]` > **Augusta Lessa:** "A substitute. You'll give the states money so they stop asking for seats. It's clever. I'll vote against it, and I'll tell everyone why."
   ↳ `[if: flag.reform_stance == 2]` > **Augusta Lessa:** "A free vote. Very well. It's more than any government has given me."

→ close

## close

1. **End the meeting** `[flag: seen_reform_push = true]`

→ END
