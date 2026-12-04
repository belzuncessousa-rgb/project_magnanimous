---
id: p2-reform-push
title: The Lessa Motion
kind: fixed
location: capital
token: congress
portraits: [mertens, lessa, livia, belzens, vando]
background: vp-office
chapter: 4
turn: 1
scheduled: true
order: 11
---

⚙️ After this scene the benches themselves are along the corridor (`party-benches-rooms`, same sitting): what Mertens and Livia report here is the short version, and a red line is reported as a refusal with a high price, never as "never" (src/game/politics.ts AGREEABILITY).
⚙️ The bench round before the drafting table (`term-pec-draft`) and the sitting (`term-pec-vote`). Each bench says what it wants in the constitutional text and what it will not sign; the numbers behind this are the clause table in content/bills.json `term_pec`. Mertens speaks for the Order and Progress Party and the National Front, Livia for the governors, the Faith and Family Front and the Vanguard, Lucas Belzens and Vando Trembolo for the Capital Party in person, Lessa as sponsor and for the Civic Alliance. Writes `reform_position` (1 support, 2 free vote, 3 oppose, 4 substitute) and leaves Lara's 1.2 reply in `reform_stance` (1 open, 2 concerned, 3 other priorities, 4 decentralization first), which the positions below read. Writes `rival.lucas.charge` (taxes / seats / count / none) and moves `popularity.cp` by one.
⚙️ Chapter question: which rules will you change, and for whom? This is the room where each bench says for whom. Earlier decisions answered for, each by the person who lives with it: the January reply to Lessa (`reform_stance`, Lessa); the budget votes she bought (`bench_debt.opp`: Mertens says Odel is already owed; `bench_debt.cp`: Vando says his bench is owed and is not collecting today); the dinner at 3.2 if she spoke to Lucas there (`bond.lucas`). Who answers later for what is said here: Lucas at the forum (8.2, `rival.lucas.charge`), the same pair at the second reading (5.2, `term-lessa-return`), Mertens at the coalition calendar (6.2). Compass: refusing retention to the Capital Party keeps the receipts at the centre (+1 STRUCT); supporting the motion -1 STRUCT; opposing it for the poor regions +1 WELF; the free vote moves nothing. Conceding retention and the substitute are the default answers of the measured routes and carry no mark here: the substitute's direction is marked by the clauses filed at the drafting table (see `_COMPASS-COVERAGE.md`, choices left unmarked).

## opening

Senator Lessa's motion was filed last week. It has signatures from Ibicuí's senators, the Civic Alliance and about half of the Capital Party.

Mertens has asked to see you about it, with Livia. Two senators of the Capital Party are waiting in the next room, and Lessa is with them.

> **Caio Mertens:** "The Senate can take up Lessa's motion on its own, or hear a government package instead. Before you draft anything, hear what each bench wants in a text and what it will not sign."

→ round

## round | The Benches

⚙️ Hub. Four conversations in any order, each once, and the exit to the government's position. Tone: a count taken aloud, each voice certain of its own arithmetic.

1. **"Caio. Your party, and the Front."** `[once]` `→ bench-mertens`
2. **"Livia. The governors, the Faith and Family Front, the Vanguard."** `[once]` `→ bench-livia`
3. **"Bring in the Capital Party."** `[once]` `→ bench-capital`
4. **"Senator Lessa. Your motion, and the Alliance."** `[once]` `→ bench-lessa`
5. **"Let's talk about what I'll do."** `→ position`

## bench-mertens

⚙️ Mertens for the Order and Progress Party: no seat change and no change to the presidential count, as party rule, not as a price; on everything else it has a price (a concession now or an office later). Then for the National Front: it asks for retention, state authority and emergency decrees left alone; its red line in his words. Dry, amused.

> **Caio Mertens:** "My party first. Odel is against a change to the Senate seats and against a change to the presidential count. He calls that the party and not a price. I have never seen him offered enough to find out."

> **Caio Mertens:** "On everything else Odel has a price. A real concession now, or an office later. He prefers later. He likes to be owed."

> `[if: flag.bench_debt.opp]` **Caio Mertens:** "He is already owed, since the budget. He mentioned it to me twice this week, kindly."

> **Caio Mertens:** "The National Front. Daur asks for three things: Tekoku keeps more of its receipts, the states run their own services, and nobody touches emergency decrees. He will not say why he likes decrees."

> **Caio Mertens:** "And he gave me one sentence to carry to you. 'The Front will not sign a text that puts Tekoku behind Mognagna.' A schedule by population does that: eighteen seats against twenty-five."

1. **"And a schedule by output?"**
   ↳ > **Caio Mertens:** "Tekoku goes from twenty to nineteen and Mognagna falls to nine. The Front can live with that. It will not thank you for it."
2. **"Understood."**

→ round

## bench-livia

⚙️ Livia for the governors: Porper (Mognagna) and Gaciarez (Ibira) want equalization protected; Governor Trembolo of Tapira wants retention; all five want authority over services. Then the Faith and Family Front (state authority, against a Senate by output) and the Communist Vanguard (equalization; it will not sign a Senate by output). Practical, a little tired.

> **Livia Harvan:** "The governors want the same clause for different reasons. All five would take authority over services. Porper in Mognagna and Gaciarez in Ibira want the equalization payments protected in the text. Governor Trembolo of Tapira wants the opposite: the states keep more of what they raise."

> **Livia Harvan:** "The Faith and Family Front wants the states to run their own services. Its voters are in Mognagna and Tapira, so it dislikes a Senate by output and is cool on one by population. It has no line it won't cross."

> **Livia Harvan:** "The Vanguard does. Keln will sign equalization gladly. A Senate weighted by output is the clause she refuses. She would have to be given a great deal to explain it."

1. **"And our own bench?"**
   ↳ > **Livia Harvan:** "By output, our Mognagna and Ibira senators lose. By population, Mognagna gains five and only Ibira loses. If you must change the seats, population is the schedule our party can vote for."
2. **"Understood."**

→ round

## bench-capital

⚙️ The Capital Party in person: Lucas Belzens (party leader, Ibicuí) and Vando Trembolo (bench leader, Tapira). Their split is the party's stance on each text. GDP suits both. Population divides them: Lucas for, Vando against. One vote per state reverses them: Vando for, Lucas will not sign. Retention is what Vando asks for in exchange. Lucas is courteous and exact; Vando is blunt. Politics only: their private lives are not written here (personal detail: author and ChatGPT). Vando answers for the budget vote when his bench was bought (`bench_debt.cp`); Lucas recalls the dinner at 3.2 when they spoke there (`bond.lucas`).

Livia shows in two senators. Lucas Belzens leads the Capital Party and sits for Ibicuí. Vando Trembolo leads its bench and sits for Tapira. Lessa comes in behind them and takes the chair nearest the door.

> `[if: flag.bond.lucas >= 1]` **Lucas Belzens:** "We spoke at the dinner for President Arguedas. I will be as plain here as I was there."

> **Lucas Belzens:** "Madam President. A Senate by output suits my whole party. Ibicuí goes from twenty seats to forty-eight, and Tapira keeps its twenty."

> **Vando Trembolo:** "By output I sign today. By population I do not. Tapira goes from twenty seats to eleven."

> **Lucas Belzens:** "By population Ibicuí gains fifteen. I would vote for it. Senator Trembolo would not, and he leads the bench. You see our difficulty."

> **Vando Trembolo:** "There is a third idea in the corridors. One vote for each state when the country elects a president. Tapira would count as much as Ibicuí. I could explain that at home."

> **Lucas Belzens:** "I could not. Ibicuí is more than a third of the voters and would become a fifth of the count. I will not sign that, in any package."

> **Vando Trembolo:** "What I want is simple. The states keep more of what they raise. Put that in your text and I can bring the farms to almost anything else in it."

> `[if: flag.bench_debt.cp]` **Vando Trembolo:** "My bench voted your budget and is owed for it. I am not collecting today. I am reminding you."

1. **"Retention goes in the government's text. Tell your bench."** `[flag: rival.lucas.charge = none]` `[cp capacity_rv -4]` `[cp opinion +1]`
   ↳ > **Lucas Belzens:** "Then we have less to argue about than I expected. I will say so, in public."
2. **"The Treasury cannot give up those receipts."** `[flag: rival.lucas.charge = taxes]` `[cp capacity_rv +4]` `[+1 STRUCT]`
   ↳ > **Lucas Belzens:** "Then Ibicuí's taxes stay in the capital. I will say that too, in public."
3. **"I won't redraw the Senate for Ibicuí."** `[flag: rival.lucas.charge = seats]` `[cp capacity_rv +4]`
   ↳ > **Lucas Belzens:** "A president from Ibicuí who leaves it a fifth of the Senate. People at home will ask me about that."
4. **"If the seats stay as they are, the presidential count may have to change."** `[flag: rival.lucas.charge = count]` `[cp capacity_rv +4]`
   ↳ > **Lucas Belzens:** "Then you have heard my answer before you asked. I will repeat it wherever I am invited to speak."
   ↳ > **Vando Trembolo:** "Mine was different."

⚙️ `rival.lucas.charge` is the charge Lucas makes in person at the forum. Reader still to build: `term-forum` (8.2). `popularity.cp` is read by the election (src/game/election.ts).

→ round

## bench-lessa

⚙️ Lessa as sponsor, a Capital Party senator who answers to neither Lucas nor Vando comfortably. She recalls what Lara told her at 1.2 (`reform_stance`). She also speaks for the Civic Alliance: for a Senate by output, for its selection rule, against immunity for everyone. Precise, patient, keeping count.

> **Augusta Lessa:** "My motion is short. Senate seats by each state's share of national output. Nothing else is in it."

> `[if: flag.reform_stance_public && flag.reform_stance == 1]` **Augusta Lessa:** "In January you told me you were open to changing the seats. The first page gives you the gain or loss in each delegation."

> `[if: flag.reform_stance_public && flag.reform_stance == 2]` **Augusta Lessa:** "In January you told me you were concerned for the smaller states. I have brought the alternatives I promised to show you."

> `[if: flag.reform_stance_public && flag.reform_stance == 3]` **Augusta Lessa:** "In January you told me you had other priorities. The motion was filed without you."

> `[if: flag.reform_stance_public && flag.reform_stance == 4]` **Augusta Lessa:** "In January you asked about decentralization first. My office drafted the possibilities. They are a different bill."

`[if: !flag.reform_stance_public && flag.reform_stance == 1]` She gives you a copy of the motion. A slip inside, in her own hand, says, *You said you would consider it. I would be glad of ten minutes once you have read it.*

`[if: !flag.reform_stance_public && flag.reform_stance == 2]` Inside your copy she has tucked a second table. The smaller states keep a minimum delegation under this version. She has circled the seats that would have to come from Ibicuí.

`[if: !flag.reform_stance_public && flag.reform_stance == 3]` Your copy comes with the clerk's receipt folded inside. Lessa filed the motion under her own name.

`[if: !flag.reform_stance_public && flag.reform_stance == 4]` Lessa gives you a separate envelope marked *For the President*. Inside is the draft on state powers you asked for in January. It carries no signatures.

> **Augusta Lessa:** "The Civic Alliance signs with me. It wants seats by contribution and its rule on how senior offices are filled. It will not sign a text that protects senators and the President together from investigation."

1. **"Do you answer for your party's bench?"**
   ↳ > **Augusta Lessa:** "No. Senator Belzens leads the party and Senator Trembolo leads the bench. I have the signatures."
2. **"Understood."**

→ round

## position | The Government's Position

⚙️ The government's position on Lessa's motion at 4.1, written to `reform_position`. Each option carries one line that reads the 1.2 reply (`reform_stance`): consistent with it, or a reversal that Lessa notices. `reform_position` is read by the drafting table.

1. **"The government supports the motion. The states that pay should be heard."** `[flag: reform_position = 1]` `[approval +3 @ ibicui]` `[approval -4 @ mognagna, ibira]` `[opp opinion -2]` `[mertens loyalty -1]` `[lessa loyalty +2]` `[cv opinion -1]` `[-1 STRUCT]`
   ↳ > **Caio Mertens:** "Then I'll count for it, even though my party will vote against. That's my job."
   ↳ `[if: flag.reform_stance == 3 && !flag.reform_stance_public]` Lessa looks up from the motion. She turns it over and writes down the date.
   ↳ `[if: flag.reform_stance == 3 && flag.reform_stance_public]` > **Augusta Lessa:** "In January this was not a priority. I will not ask what changed."
2. **"The government opposes it. The poor regions need their senators."** `[flag: reform_position = 3]` `[approval +3 @ mognagna, ibira]` `[approval -4 @ ibicui]` `[opp opinion +1]` `[lessa loyalty -2]` `[+1 WELF]`
   ↳ > **Caio Mertens:** "Then it will fail. Lessa will make it a campaign."
   ↳ `[if: flag.reform_stance == 1 && !flag.reform_stance_public]` `[lessa loyalty -1]` Lessa takes the copy she had set aside for you and puts it back in her case.
   ↳ `[if: flag.reform_stance == 1 && flag.reform_stance_public]` `[lessa loyalty -1]` > **Augusta Lessa:** "In January you were open. I wrote the word down."
3. **"We'll propose an alternative: more powers and revenue for the states, and leave the Senate as it is."** `[flag: reform_position = 4]` `[flag: decentralisation_seed = true]` `[livia loyalty +1]` `[lessa loyalty -1]` `[approval +1 @ all]`
   ↳ > **Caio Mertens:** "A substitute bill. It's an old manoeuvre, but a good one. The OPP can live with it. Lessa will call it a trick."
   ↳ > **Livia Harvan:** "The governors will like it. All five of them, for different reasons."
   ↳ `[if: flag.reform_stance == 4 && !flag.reform_stance_public]` She has the draft on state powers ready when Mertens asks for it.
   ↳ `[if: flag.reform_stance == 4 && flag.reform_stance_public]` > **Augusta Lessa:** "You said as much in January. I cannot say I was not told."
4. **"The government takes no position. Each senator votes as they see fit."** `[flag: reform_position = 2]` `[flag: reform_bench_freed = true]` `[pm opinion +1]` `[lessa loyalty +1]`
   ↳ > **Caio Mertens:** "A free vote. It looks democratic and it lets your senators go home safe. It probably means the motion fails narrowly."

## lessa

> **Livia Harvan:** "Senator Lessa would like a word before the drafting begins."

1. **"Go ahead, Senator."** `→ lessa-in`
2. **"Not today. She'll have the government's position in writing."** `[lessa loyalty -1]` `→ close`

## lessa-in

Lessa stands.

> **Augusta Lessa:** "I'll be quick. I hear you've decided. I'd like to hear it from you."

1. **Tell her**
   ↳ `[if: flag.reform_position == 1]` > **Augusta Lessa:** "Thank you. I'll need your senators, not only your words. Your bench is the whole vote."
   ↳ `[if: flag.reform_position == 3]` > **Augusta Lessa:** "Then I'll lose on the floor, and I'll lose loudly. Ibicuí will remember which of its daughters voted against it."
   ↳ `[if: flag.reform_position == 4]` > **Augusta Lessa:** "A substitute. You'll give the states money so they stop asking for seats. It's clever. I'll vote against it, and I'll tell everyone why."
   ↳ `[if: flag.reform_position == 2]` > **Augusta Lessa:** "A free vote. Very well. It's more than any government has given me."

→ close

## close

1. **End the meeting** `[flag: seen_reform_push = true]`

→ END
