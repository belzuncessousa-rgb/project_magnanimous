---
id: p2-reform-push
title: The Lessa Motion
kind: fixed
location: capital
token: congress
portraits: [mertens, lessa, livia, belzens, vando]
openingCast: [mertens, lessa, livia]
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

Senator Lessa filed her motion last week. It would give each state a share of Senate seats based on what it produces. The Civic Alliance and about half of the Capital Party signed it, along with senators from Ibicuí.

Mertens has asked to see you before the drafting begins. Lessa takes the chair nearest the door and puts the filed motion on her lap. Livia tells Mertens the Capital Party's two senators are waiting in the next room.

> **Caio Mertens:** "Lessa's motion is on the Senate's list. The government can take a position on it and still put forward a package of its own. Before you draft that, we should see what each bench would need to vote for it."

Lessa puts the motion on the table. Beside the printed totals she has written the names of the states in order of the seats they would lose.

> "If I send this to Ibira, what do I tell them about the sixteen senators they'd lose?"

> **Augusta Lessa:** "I'd tell them exactly what I told my mayors. Our share can fall too. If the mines in Ibira start producing, the next count could give them more seats."

> **Livia Harvan:** "When would they get those seats?"

> **Augusta Lessa:** "At the next revision, once the figures were in."

> **Livia Harvan:** "And in the meantime four senators have to defend their share of the transfers. I spoke to the governor's office this morning. They wanted to know if you'd put a floor under the payments."

Lessa picks up her pen.

> **Augusta Lessa:** "I'd sit down with them about that. Will they come?"

> **Livia Harvan:** "I can ask. All they asked me for today was a copy of the motion."

→ round

## round | The Benches

⚙️ Hub. Four benches and a possible question on the local return from an investment, each once, and the exit to the government's position. Tone: a count taken aloud, each voice certain of its own arithmetic.

1. **"Caio. Your party, and the Front."** `[once]` `→ bench-mertens`
2. **"Livia. The governors, the Faith and Family Front, the Vanguard."** `[once]` `→ bench-livia`
3. **"Bring in the Capital Party."** `[once]` `→ bench-capital`
4. **"Senator Lessa. Your motion, and the Alliance."** `[once]` `→ bench-lessa`
5. **"Show me what Ibira gets while the mine is being built."** `[show if: flag.project1_awarded == 1 && flag.taua_award_scope != 'road']` `[once]` `→ mine-seats`
6. **"Which state gets the credit for freight on a national line?"** `[show if: flag.project1_awarded == 4]` `[once]` `→ rail-seats`
7. **"Does a better water supply buy a state a single seat?"** `[show if: flag.initiative.municipal_works && flag.project1_awarded != 4 && flag.project1_awarded != 1]` `[once]` `→ water-seats`
8. **"Let's talk about what I'll do."** `→ position`

## mine-seats

Lessa writes the year of the revision beside the year of the first survey.

> **Augusta Lessa:** "The contractor's local payroll counts this year. The ore counts when somebody buys it. When do you expect the first sale?"

> **Livia Harvan:** "The cabinet has a works calendar. I can bring it in if you like."

> **Caio Mertens:** "Leave it. If the governor comes up here with the very same calendar and asks for the old number of seats until then, what are you going to tell him?"

> **Augusta Lessa:** "That I'll discuss a floor for the transfers. I won't promise him a date for the first sale."

→ round

## rail-seats

> **Augusta Lessa:** "Where the operator earns it. If you want to divide the receipts by the distance travelled in each state you'll need a rule for that."

> **Livia Harvan:** "The governor of Tapira sent me one. It starts at the farm gate."

> **Caio Mertens:** "How far does the train go before it reaches the railway?"

Livia checks the letter. "In this example? Thirty kilometres."

→ round

## water-seats

> **Augusta Lessa:** "It might. What's happening in the district?"

> **Livia Harvan:** "The tanker stopped coming. The council used the saving to lay pipe to the school."

> **Augusta Lessa:** "Then I can count the work laying the pipe. Once it's laid, that district will have a smaller water bill."

> **Caio Mertens:** "There you have your answer for the governor. I'd send it to him before he comes up here."

→ round

## bench-mertens

⚙️ Mertens for the Order and Progress Party: no seat change and no change to the presidential count, as party rule, not as a price; on everything else it has a price (a concession now or an office later). Then for the National Front: it asks for retention, state authority and emergency decrees left alone; its red line in his words. Dry, amused.

> **Caio Mertens:** "My party first. Odel wants to keep the Senate seats and the presidential count as they are. He told his bench that before he sent me in. It would take a great deal for him to go back with a different answer."

> **Caio Mertens:** "On the other clauses I can usually get Odel to move if we give him something. He's quite happy to wait for an appointment to come up."

> `[if: flag.bench_debt.opp]` **Caio Mertens:** "Of course, we're still paying him back for the budget. He's been good enough to remind me twice this week."

> **Caio Mertens:** "The National Front wants Tekoku to keep more of what it collects, the states to run their own services, and the President's emergency orders left alone. Daur asked me to put the last one in the minutes before he left."

> **Caio Mertens:** "He gave me a sentence to carry to you. 'The Front will not sign a text that puts Tekoku behind Mognagna.' By population, Tekoku would have eighteen seats to Mognagna's twenty-five. If you put that on the first page, he'll want a great deal from the rest of it."

1. **"And a schedule by output?"**
   ↳ > **Caio Mertens:** "Tekoku goes from twenty to nineteen and Mognagna falls to nine. The Front can live with that. It will not thank you for it."
2. **"Understood."**

→ round

## bench-livia

⚙️ Livia for the governors: Porper (Mognagna) and Gaciarez (Ibira) want equalization protected; Governor Trembolo of Tapira wants retention; all five want authority over services. Then the Faith and Family Front (state authority, against a Senate by output) and the Communist Vanguard (equalization; it will not sign a Senate by output). Practical, a little tired.

> **Livia Harvan:** "All five governors want more say over their services. Porper in Mognagna and Gaciarez in Ibira also want federal transfers protected. Those payments help poorer states meet the cost of services. Governor Trembolo of Tapira wants his state to keep more of the revenue it already collects."

> **Livia Harvan:** "Faith and Family would give the states control of services. A Senate by output would cost Mognagna seats. Population would cost Tapira seats. They have voters in both, so their bench will look at what the rest of the package gives those states."

> **Lara Vento:** "And what would Ziara say if I asked her to go home and defend this?"

> **Livia Harvan:** "Keln wants the transfers protected. She'll have a hard time defending a Senate by output to her bench when Mognagna and Ibira lose so many seats. She would need something substantial to take back with it."

1. **"And our own bench?"**
   ↳ > **Livia Harvan:** "By output, our delegations from Mognagna and Ibira both lose seats. By population, Mognagna gains five and Ibira still loses nine. Of the two changes, population gives our bench more to defend."
2. **"Understood."**

→ round

## bench-capital

⚙️ The Capital Party in person: Lucas Belzens (party leader, Ibicuí) and Vando Trembolo (bench leader, Tapira). Their split is the party's stance on each text. GDP suits both. Population divides them: Lucas for, Vando against. One vote per state reverses them: Vando for, Lucas will not sign. Retention is what Vando asks for in exchange. Lucas is courteous and exact; Vando is blunt. Politics only: their private lives are not written here (personal detail: author and ChatGPT). Vando answers for the budget vote when his bench was bought (`bench_debt.cp`); Lucas recalls the dinner at 3.2 when they spoke there (`bond.lucas`).

Livia brings in Lucas Belzens and Vando Trembolo. Belzens leads the Capital Party and sits for Ibicuí. Trembolo leads its Senate bench and sits for Tapira. He unfolds a copy of the table and puts a finger on his state's row. `[room: belzens vando]`

> `[if: flag.lucas_dinner == 'sharp']` **Lucas Belzens:** "After dinner I checked the minutes on the fish market. We let them cut the loading hall from the bill. You were right about my party."

> `[if: flag.bond.lucas >= 1]` **Lucas Belzens:** "We spoke at the dinner for President Arguedas about where we grew up. I brought the seat table for the whole state today."

> **Lucas Belzens:** "Madam President. A Senate by output suits my whole party. Ibicuí goes from twenty seats to forty-eight, and Tapira keeps its twenty."

> **Vando Trembolo:** "By output I sign today. By population I do not. Tapira goes from twenty seats to eleven."

> **Lucas Belzens:** "By population Ibicuí gains fifteen. I would vote for it. Senator Trembolo would not, and he leads the bench. You see our difficulty."

> **Vando Trembolo:** "There is a third idea in the corridors. One vote for each state when the country elects a president. Tapira would count as much as Ibicuí. I could explain that at home."

> **Lucas Belzens:** "Ibicuí has more than a third of the voters. That would give us a fifth of the presidential count. I will not sign that as it stands."

> **Vando Trembolo:** "What I want is simple. The states keep more of what they raise. Put that in your text and I can bring the farms to almost anything else in it."

> `[if: flag.bench_debt.cp]` **Vando Trembolo:** "My people voted for your budget. A few of them have started asking me when you're going to keep your end of the bargain."

1. **"Retention goes in the government's text. Tell your bench."** `[flag: rival.lucas.charge = none]` `[cp capacity_rv -4]` `[cp opinion +1]`
   ↳ > **Lucas Belzens:** "Then we have less to argue about than I expected. I will say so, in public."
2. **"The Treasury cannot give up those receipts."** `[flag: rival.lucas.charge = taxes]` `[cp capacity_rv +4]` `[+1 STRUCT]`
   ↳ > **Lucas Belzens:** "Then Ibicuí's taxes stay in the capital. I will say that too, in public."
3. **"I won't redraw the Senate for Ibicuí."** `[flag: rival.lucas.charge = seats]` `[cp capacity_rv +4]`
   ↳ > **Lucas Belzens:** "A president from Ibicuí who leaves it a fifth of the Senate. People at home will ask me about that."
4. **"If the seats stay as they are, the presidential count may have to change."** `[flag: rival.lucas.charge = count]` `[cp capacity_rv +4]`
   ↳ > **Lucas Belzens:** "Well, you know where I stand. If it comes to that, I'll be campaigning against you."
   ↳ > **Vando Trembolo:** "Mine was different."

Livia sees the two senators out. Trembolo takes his table with him. `[room: -belzens -vando]`

→ round

## bench-lessa

⚙️ Lessa as sponsor, a Capital Party senator who answers to neither Lucas nor Vando comfortably. She recalls what Lara told her at 1.2 (`reform_stance`). She also speaks for the Civic Alliance: for a Senate by output, for its selection rule, against immunity for everyone. Precise, patient, keeping count.

> **Augusta Lessa:** "My motion gives each state a share of the Senate equal to its share of national output. It leaves the presidential count and the powers of the states as they are."

> `[if: flag.reform_stance_public && flag.reform_stance == 1]` **Augusta Lessa:** "In January you told me you were open to changing the seats. The first page gives you the gain or loss in each delegation."

> `[if: flag.reform_stance_public && flag.reform_stance == 2]` **Augusta Lessa:** "In January you told me you were concerned for the smaller states. I have brought the alternatives I promised to show you."

> `[if: flag.reform_stance_public && flag.reform_stance == 3]` **Augusta Lessa:** "In January you told me you had other priorities. The motion was filed without you."

> `[if: flag.reform_stance_public && flag.reform_stance == 4]` **Augusta Lessa:** "In January you asked about decentralization first. My office drafted the possibilities. They are a different bill."

`[if: !flag.reform_stance_public && flag.reform_stance == 1]` She gives you a copy of the motion. A slip inside, in her own hand, says, *You said you would consider it. I would be glad of ten minutes once you have read it.*

`[if: !flag.reform_stance_public && flag.reform_stance == 2]` Inside your copy she has tucked a second table. The smaller states keep a minimum delegation under this version. She has circled the seats that would have to come from Ibicuí.

`[if: !flag.reform_stance_public && flag.reform_stance == 3]` Your copy comes with the clerk's receipt folded inside. Lessa filed the motion under her own name.

`[if: !flag.reform_stance_public && flag.reform_stance == 4]` Lessa gives you a separate envelope marked *For the President*. Inside is the draft on state powers you asked for in January. It carries no signatures.

> **Augusta Lessa:** "The Alliance signed this motion. For a package, they'd also want their rule for senior appointments. If you protect both senators and the President from investigation, Telves will want more in exchange."

1. **"Do you answer for your party's bench?"**
   ↳ > **Augusta Lessa:** "No. Senator Belzens leads the party and Senator Trembolo leads the bench. I have the signatures."
2. **"Understood."**

→ round

## position | The Government's Position

⚙️ The government's position on Lessa's motion at 4.1, written to `reform_position`. Each option carries one line that reads the 1.2 reply (`reform_stance`): consistent with it, or a reversal that Lessa notices. `reform_position` is read by the drafting table.

1. **"The government supports the motion. The states that pay should be heard."** `[flag: reform_position = 1]` `[approval +3 @ ibicui]` `[approval -4 @ mognagna, ibira]` `[opp opinion -2]` `[mertens loyalty -1]` `[lessa loyalty +2]` `[cv opinion -1]` `[-1 STRUCT]`
   ↳ > **Caio Mertens:** "I'll count the votes for her motion. I expect Odel to lead my bench against it."
   ↳ `[if: flag.reform_stance == 3 && !flag.reform_stance_public]` Lessa looks up from the motion. She turns it over and writes down the date.
   ↳ `[if: flag.reform_stance == 3 && flag.reform_stance_public]` > **Augusta Lessa:** "In January this was not a priority. I will not ask what changed."
2. **"The government opposes it. The poor regions need their senators."** `[flag: reform_position = 3]` `[approval +3 @ mognagna, ibira]` `[approval -4 @ ibicui]` `[opp opinion +1]` `[lessa loyalty -2]` `[+1 WELF]`
   ↳ > **Caio Mertens:** "It will be hard for her to carry it without the government. She can still ask the clerk to put it to a vote."
   ↳ `[if: flag.reform_stance == 1 && !flag.reform_stance_public]` `[lessa loyalty -1]` Lessa takes the copy she had set aside for you and puts it back in her case.
   ↳ `[if: flag.reform_stance == 1 && flag.reform_stance_public]` `[lessa loyalty -1]` > **Augusta Lessa:** "You said in January you'd consider it. I wish you'd told me sooner what you'd decided."
3. **"We'll propose an alternative: more powers and revenue for the states, and leave the Senate as it is."** `[flag: reform_position = 4]` `[flag: decentralisation_seed = true]` `[livia loyalty +1]` `[lessa loyalty -1]` `[approval +1 @ all]`
   ↳ > **Caio Mertens:** "I'll tell the clerk you're preparing a government text with the same seats and more powers for the states. Odel can look at its other clauses once we have them."
   ↳ > **Livia Harvan:** "We should have the draft ready before the governors ask which powers and which receipts."
   ↳ `[if: flag.reform_stance == 4 && !flag.reform_stance_public]` She has the draft on state powers ready when Mertens asks for it.
   ↳ `[if: flag.reform_stance == 4 && flag.reform_stance_public]` > **Augusta Lessa:** "I thought you might go that way after our talk in January."
4. **"The government takes no position. Each senator votes as they see fit."** `[flag: reform_position = 2]` `[flag: reform_bench_freed = true]` `[pm opinion +1]` `[lessa loyalty +1]`
   ↳ > **Caio Mertens:** "I'll count it as a free vote. Some of our senators have been waiting to hear that. The government can still bring its own draft."

## lessa

> **Livia Harvan:** "Senator Lessa would like a word before the drafting begins."

1. **"Go ahead, Senator."** `→ lessa-in`
2. **"Not today. She'll have the government's position in writing."** `[lessa loyalty -1]` `→ close`

## lessa-in

Lessa stands.

> **Augusta Lessa:** "Before I go back to the chamber, can I be quite sure what you want me to tell the sponsors?"

1. **Tell her**
   ↳ `[if: flag.reform_position == 1]` > **Augusta Lessa:** "Thank you. I'll ask your floor leader how many of your senators I can count."
   ↳ `[if: flag.reform_position == 3]` > **Augusta Lessa:** "I'll ask for the motion to be heard anyway. I owe the sponsors a count they can take back to Ibicuí."
   ↳ `[if: flag.reform_position == 4]` > **Augusta Lessa:** "I'll read your substitute. A governor may get more say over the schools and still come here with twenty senators. That's the question I'm asking the Senate to vote on."
   ↳ `[if: flag.reform_position == 2]` > **Augusta Lessa:** "A free vote. Very well. It's more than any government has given me."

→ close

## close

1. **End the meeting** `[flag: seen_reform_push = true]`

→ END
