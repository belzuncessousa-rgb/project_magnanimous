---
id: party-benches-rooms
title: "The Benches in Person"
kind: briefing
location: capital
token: congress
follows: p2-reform-push   # the same sitting in the Vice President's office: no stop of its own on the map
order: 11.5               # between the bench round (11) and the drafting table (12), which are played in order
when: "turn == 1 && !done.term-pec-vote"
portraits: [mertens, livia, odel, mantel, belzens, vando, solano, daur, baal, muul, telves, curite, keln, babau, avros]
openingCast: [mertens, livia]
resetCastAt: [corridor, rooms-close]
background: vp-office
chapter: 4
turn: 1
---

⚙️ Rooms, not notes (author, 2 December 2026: "She should meet everyone and have the chance to, along Mertens, meet the party leaders and vice-leaders. Parties should have scores of agreeability, so even a party severely against one policy could swallow it, should the rest meet their demands (or maybe some side-demands that are not in the PEC)."). One hosted sequence after the bench round (`p2-reform-push`) and before the drafting table (`term-pec-draft`). Mertens conducts. Seven rooms, each optional and short; a president can receive all of them or none. In each room the bench says in its own voice: what it wants in the text, the one thing it will not sign, what would make it sign anyway, and one or two requests outside the text (side-demands).
⚙️ Mechanics (src/game/politics.ts AGREEABILITY, src/game/benches.ts SIDE_DEMANDS). Decisions become numbers through the simulation (author, 2 December 2026): accepting a side-demand raises that party's opinion of Lara, as a rest value so that it holds (`[<party> opinion_rv +6]`; +4 for a second promise to the same bench; +3 to a bench already owed from the budget, Livia's rule), and the vote reads the opinion. No vote reads a promise flag. Entering a room writes `room.<party>`. Accepting a side-demand also writes `side.<party>.<id> = true` (for what later scenes say) and adds one to `sides_taken`; Mertens carries three at most (every accept option is hidden at three). Pairs that ask for the same scarce thing hide each other: the federal road (`side.nf.road` / `side.cp.farms`), the new line in Social Programmes (`side.cv.housing` / `side.fff.centres`), the order of the district works list (`side.opp.works` / `side.pm.districts`), how offices are filled (`side.opp.ministry` / `side.ca.audit`). When the scene ends each accepted demand becomes a debt on the list of 6.2 (`bench_debt.<party>`, `party-coalition-calendar`); kept, the thing itself exists (a road is infrastructure in that state, a line is living conditions, a council seat is the unions' opinion); broken, the party's opinion falls for good and its state hears of it (`side_kept.<party>` / `side_broken.<party>` remember which, for the record review at 7.1 and two campaign stops at 8.2).
⚙️ What the benches say here is true at the opinions each bench starts with, and is written as what the bench would need, not as a guarantee: a bench swallows its red line when its opinion of Lara, her compass against its own and the rest of the text together reach the line's price (a president a bench already likes needs less; one it dislikes needs more). At the starting opinions: Order and Progress, one promise and senators' immunity in the text, with no veto on separable lines or selection rule beside it. Capital Party (one vote per state, second reading), one promise, retention and one more of its clauses. National Front (seats by population; it starts hostile), both of its requests, with retention and state services in the text. Civic Alliance (immunity for both, the dearest line), one promise with the selection rule, temporary orders ended and the veto on separable lines. Vanguard (seats by GDP), one promise with equalization and temporary orders ended, or both requests with equalization. A bench that swallows brings three quarters of its seats (Mantel's fifteen of twenty, Daur's nine of twelve, Keln's four of six). A bench already owed from the budget (`bench_debt.<party>`) is moved less by a promise.
⚙️ State read in the rooms (never presumed): `bench_debt.<party>` (budget favours), `nominee.opp_port` and `port_appointed` (the port, 2.1), `reform_position` and `rival.lucas.charge` (this same sitting), `nf_channel` (Solano at 3.2: after a refusal he does not come and Daur speaks alone), `ca_terms` (3.3), `great_project`, `avros_outcome` (the Movement's room exists only while Avros leads the bench), `opinion.fff`. First speaking parts: Mantel Harvan, Amber Babau, Maria Curite. Lucas Belzens and Edvar Solano speak politics only.
⚙️ IDEAS for the prose pass (author and ChatGPT). Each room has space for one exchange between the two visitors (Mantel correcting Odel's count; Babau and Keln disagreeing on what can be explained to the conference; Curite persuading Telves in front of Lara; Vando and Lucas not looking at each other). Lara may get one expressive reply per room that moves nothing. The corridor can show who has seen whom going in: the benches know of each other, which is why three promises is the limit. Figures spoken here (posts in the audit office, years on Planning's map) are placeholders for the balance pass.

## opening

Lessa and the two Capital Party senators have left. Mertens stays in his chair and Livia closes the door.

> **Caio Mertens:** "The benches are waiting outside. We can hear from the people who'll have to take the draft back to their senators. I'll bring them in as you ask for them."

> **Caio Mertens:** "Ask them which objections they could live with and what they'd need in return. Some will want a clause changed. Some have brought requests for the next budget or the next cabinet."

> **Livia Harvan:** "I can keep three undertakings on the list. Some of them are asking for the same money or a different order on the same works list. I'll tell you what we've already given away."

> `[if: flag.bench_debt.any]` **Livia Harvan:** "Some of them are already owed from the budget. Those will ask for more."

1. **"Not today. I'll draft from what I have."** `→ rooms-close`
2. **"Bring them in, one at a time."** `→ corridor`

## corridor | The Corridor

⚙️ Hub. Any order, each room once. The first option leaves. A hub's own lines are not replayed when a room returns to it, so Mertens's word on the limit of three promises is said inside each room, before its requests. The Movement's room is listed only while Pelan Avros leads the bench.

> `[if: flag.avros_outcome == 1 || flag.avros_outcome == 3]` **Caio Mertens:** "Your own bench has no leader to send this week. Livia will speak for it at the count."

1. **"That's enough. Let's draft."** `→ rooms-close`
2. **Receive the Order and Progress Party** `[once]` `[flag: room.opp = true]` `→ room-opp`
3. **Receive the Capital Party** `[once]` `[flag: room.cp = true]` `→ room-cp`
4. **Receive the National Front** `[once]` `[flag: room.nf = true]` `→ room-nf`
5. **Receive the Faith and Family Front** `[once]` `[flag: room.fff = true]` `→ room-fff`
6. **Receive the Civic Alliance** `[once]` `[flag: room.ca = true]` `→ room-ca`
7. **Receive the Communist Vanguard** `[once]` `[flag: room.cv = true]` `→ room-cv`
8. **Receive your own bench** `[show if: !flag.avros_outcome || flag.avros_outcome == 2]` `[once]` `[flag: room.pm = true]` `→ room-pm`

## room-opp | Order and Progress

⚙️ Odel Harvan (party leader) and Mantel Harvan (bench leader, first speaking part). Red lines: any change to the Senate seats, any change to the presidential count. Swallowed with senators' immunity in the text and one promise outside it. Side-demands: a ministry in the next cabinet (the existing "ministry, later", collected at 6.2) or the district works list in the party's order. Dry, exact; Odel writes dates down.

Odel Harvan leads the Order and Progress Party, the Vice President's party and your coalition partner. He has brought his desk diary. Mantel Harvan, who leads the party's twenty senators on the floor, moves his chair close enough to set their list between them. `[room: odel mantel]`

> `[if: flag.lessa_odel_message == 'full']` **Odel Harvan:** "Livia rang me after Lessa came to you. I appreciated hearing what you said before somebody asked me to vote on it."

> `[if: flag.lessa_odel_message == 'no_text']` **Odel Harvan:** "I have Livia's message here from January. 'The President has agreed to no text.' I read that sentence to Mantel when he wanted to start counting votes."

> `[if: flag.lessa_odel_message == 'personal']` **Lara Vento:** "Odel, I wanted to hear you myself before we put anything on paper. You've had Lessa's figures. Which of them can you take back to your bench?"

> **Caio Mertens:** "Odel, Mantel. The President wants to hear it from you. Start with what you want in the text."

> **Odel Harvan:** "Very little. My party likes the constitution it has. If you are writing a new one, protect sitting senators from investigations the Senate has not authorized. And leave the offices alone. No examinations for posts a government is entitled to fill."

> **Odel Harvan:** "I'd have a hard time taking back a new Senate schedule or a new presidential count. Under the current Senate rule every state sends twenty. I have senators in the smaller states who want to keep it that way."

> **Caio Mertens:** "And if the President needs one of those changes?"

> **Odel Harvan:** "Then I would need two things to explain it. The protection for senators in the text. And something for the party outside the text, with a date."

Mantel runs his finger down the names before Odel closes the diary.

> **Mantel Harvan:** "I'd count fifteen of the twenty if we got that. The other five already know what their districts stand to lose. Add the line-item veto or the selection rule and some of the fifteen will ask what else we got."

> `[if: flag.reform_position == 1]` **Mantel Harvan:** "An hour ago the government supported the motion by output. My senators heard it before I did. They will want more than my word."

> `[if: flag.bench_debt.opp]` **Odel Harvan:** "You already owe my party for the budget. I have that date here. If you ask us to change the seats as well, I'll have to show the bench what we've secured this time."

> `[if: flag.nominee.opp_port == 'accepted']` **Odel Harvan:** "You took my name for the port in your first year. You know I can find you somebody for a ministry."

> `[if: flag.nominee.opp_port == 'refused']` **Odel Harvan:** "In your first year you asked for my name for the port and gave the post to someone else. I will write today's answer down more carefully."

> **Odel Harvan:** "There are two things you could do for us outside the text. I'd like a ministry for the party in your next cabinet. I'd also like our districts at the top of Planning's works list. We have councils waiting to hear when they can send in their estimates."

> `[if: flag.side.ca.audit]` **Mantel Harvan:** "We hear the Alliance was promised examinations for the audit posts. I can hardly ask you to make a party appointment in the same round of talks."

> `[if: flag.side.pm.districts]` **Mantel Harvan:** "Your own bench already has first place on the works list. The order we brought would put different councils at the top."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "Odel, we've already made three commitments. Let's hear what you have in mind, but I'm afraid we can't give you a fourth."

→ room-opp-ask

## room-opp-ask

1. **"That is all I can say today."** `→ corridor`
2. **"A ministry in the next cabinet. You have my word."** `[show if: flag.sides_taken < 3 && !flag.side.ca.audit]` `[once]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +3]` `[if: !flag.bench_debt.opp && flag.side.opp.works]` `[opp opinion_rv +4]` `[if: !flag.bench_debt.opp && !flag.side.opp.works]` `[opp opinion_rv +6]` `[if: true]` `[flag: side.opp.ministry = true]` `[flag: sides_taken += 1]` `→ room-opp-ask`
   ↳ > **Odel Harvan:** "I am writing it under today's date. I will read it to you again before the last allocation."
3. **"The works list in your order."** `[show if: flag.sides_taken < 3 && !flag.side.pm.districts]` `[once]` `[cost: 1 IPI]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +3]` `[if: !flag.bench_debt.opp && flag.side.opp.ministry]` `[opp opinion_rv +4]` `[if: !flag.bench_debt.opp && !flag.side.opp.ministry]` `[opp opinion_rv +6]` `[if: true]` `[flag: side.opp.works = true]` `[flag: sides_taken += 1]` `→ room-opp-ask`
   ↳ > **Mantel Harvan:** "I will send the list to Planning tonight, in order."

## room-cp | The Capital Party

⚙️ Lucas Belzens (party leader, Ibicuí) and Vando Trembolo (bench leader, Tapira), in person for the second time this sitting if Lara heard them in the bench round. Red line: one vote per state in the presidential count (Lucas; it can only be filed at the second reading, 5.2, and a promise made here still counts there). Swallowed with retention and one more of the party's clauses, and the road. Side-demand: the federal road to the farm districts of Tapira (collides with the Front's border road). Politics only.

`[if: flag.seen.p2-reform-push.round.3]` Lucas Belzens and Vando Trembolo come back in and take the chairs they had an hour ago. `[room: belzens vando]`

`[if: !flag.seen.p2-reform-push.round.3]` Lucas Belzens leads the Capital Party and sits for Ibicuí. Vando Trembolo leads its bench and sits for Tapira. They come in together and sit apart. `[room: belzens vando]`

> **Caio Mertens:** "Senators, I want to know what you can take from here to the rest of your bench."

> **Vando Trembolo:** "Put retention and state control of services in the draft. We'd also take a veto that lets you send back a line without holding up the rest of the bill."

> **Lucas Belzens:** "Before we count, there's an idea going round about giving each state one vote for president. I'd have to tell Ibicuí why more than a third of the voters would get a fifth of the count."

> **Caio Mertens:** "Nobody has filed it."

> **Lucas Belzens:** "I passed two of your senators discussing it on the stairs. I'd like them to hear my answer while they can still change their minds."

> **Caio Mertens:** "And if it were filed beside what Senator Trembolo listed?"

> **Lucas Belzens:** "If we had retention and one of those other provisions, I could ask the bench to hear it. We'd also want something concrete for Tapira. Some of our Ibicuí senators would still vote against."

> **Vando Trembolo:** "A road. The connection to the farm districts has been on Planning's map for eleven years. The dairy trucks go the long way round whenever the lower road floods. The mayors would like to have a date to tell them."

> `[if: flag.rival.lucas.charge == 'none']` **Vando Trembolo:** "You said retention goes in the government's text. Then the larger part is already on the table."

> `[if: flag.rival.lucas.charge == 'taxes']` **Vando Trembolo:** "You told us the Treasury cannot give up those receipts. Well, the mayors would still like that road. I can't promise you my bench for it."

> `[if: flag.bench_debt.cp]` **Vando Trembolo:** "My bench is still owed for the budget. I know exactly what they'll ask me. When are we getting what you promised us last time?"

> `[if: flag.side.nf.road]` **Vando Trembolo:** "I am told the road money went to Tekoku this morning. If Planning has only one place in the programme, I'll tell the mayors we've got to wait for the next one."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "Vando, we've promised as much as we can today. I'm happy to look at the map with you."

→ room-cp-ask

## room-cp-ask

1. **"That is all I can say today."** `→ corridor`
2. **"The road to the farm districts goes into Planning's programme."** `[show if: flag.sides_taken < 3 && !flag.side.nf.road]` `[once]` `[cost: 3 FC]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +3]` `[if: !flag.bench_debt.cp]` `[cp opinion_rv +6]` `[if: true]` `[flag: side.cp.farms = true]` `[flag: sides_taken += 1]` `→ room-cp-ask`
   ↳ > **Vando Trembolo:** "I will tell the farms tonight. They will ask me for the date."

## room-nf | The National Front

⚙️ Edvar Solano (party leader) and Henrick Daur (bench leader). After a refusal at 3.2 (`nf_channel == 'refused'`) Solano does not come and Daur speaks alone. Red line: a Senate by population (Tekoku behind Mognagna). The bench starts hostile, so it takes both requests, with retention and state services in the text. Side-demands: the border road in Tekoku (collides with the Capital Party's road) and a public statement (a deed done today: it costs time and a little approval in Mognagna, and leaves no debt). Solano: politics only; his private life is not written here.

`[if: flag.nf_channel == 'refused']` Henrick Daur comes in alone. He leads the National Front's twelve senators. `[room: daur]`

> `[if: flag.nf_channel == 'refused']` **Henrick Daur:** "Senator Solano is not coming. You told him you would oppose the Front in every state, and he took you at your word. I lead the bench, and the bench is what votes."

`[if: flag.nf_channel != 'refused']` Edvar Solano leads the National Front, whose strength is in Tekoku. Henrick Daur leads its twelve senators. Solano takes the chair by the window and lets Daur begin. `[room: solano daur]`

> **Caio Mertens:** "Senator Daur. The text first."

> **Henrick Daur:** "Three things. Tekoku keeps more of what it raises. The states run their own services. And the President's temporary orders stay as they are."

> **Henrick Daur:** "By population Tekoku would have eighteen seats and Mognagna twenty-five. I'd have to explain that at every stop from here to the border."

> `[if: flag.nf_channel != 'refused']` **Edvar Solano:** "The first question I'd get is what Tekoku can do with fewer senators than it can do today. I'd need an answer before I put my name to it."

> **Caio Mertens:** "What would you need?"

> **Henrick Daur:** "I'd need retention and the state services in the text. Then I'd have to show my senators what the government has agreed to do outside it."

> **Henrick Daur:** "Put the border road on Planning's list. Before the vote, say in public that no state of the Republic ranks behind another. Mognagna will hear that too. If I can show my bench both things and the clauses we asked for, I can try for nine of the twelve."

> `[if: flag.nf_channel == 'open']` **Edvar Solano:** "You said we want the same thing on sovereignty. I have repeated it. This would be the first time it cost you anything."

> `[if: flag.nf_channel == 'tekoku']` **Henrick Daur:** "You told us Tekoku's ports and services, and nothing wider. How about the road the lorries take to the port?"

> `[if: !flag.nf_channel]` **Henrick Daur:** "This is the first time your government has asked the Front into a room. We noticed the wait."

> `[if: flag.bench_debt.nf]` **Henrick Daur:** "The bench is also owed from the budget. Both requests may not be enough for a schedule by population while that stands."

> `[if: flag.side.cp.farms]` **Henrick Daur:** "The road has gone to Tapira's farms. Then I have the statement left to ask for, and it will not carry a schedule by population on its own."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "That's as far as we can go today, Senator. I've already got three promises to account for."

→ room-nf-ask

## room-nf-ask

1. **"That is all I can say today."** `→ corridor`
2. **"The border road goes into Planning's programme."** `[show if: flag.sides_taken < 3 && !flag.side.cp.farms]` `[once]` `[cost: 3 FC]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +3]` `[if: !flag.bench_debt.nf && flag.side.nf.statement]` `[nf opinion_rv +4]` `[if: !flag.bench_debt.nf && !flag.side.nf.statement]` `[nf opinion_rv +6]` `[if: true]` `[flag: side.nf.road = true]` `[flag: sides_taken += 1]` `→ room-nf-ask`
   ↳ > **Henrick Daur:** "I'll tell the border districts the road is in the programme. Send their offices a date when Planning has one."
3. **"I'll say it in public before the vote."** `[show if: flag.sides_taken < 3]` `[once]` `[cost: 1 PT]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +3]` `[if: !flag.bench_debt.nf && flag.side.nf.road]` `[nf opinion_rv +4]` `[if: !flag.bench_debt.nf && !flag.side.nf.road]` `[nf opinion_rv +6]` `[if: true]` `[flag: side.nf.statement = true]` `[flag: sides_taken += 1]` `[approval +1 @ tekoku]` `[approval -1 @ mognagna]` `→ room-nf-ask`
   ↳ Before the vote, the palace issues the statement. No state of the Republic ranks behind another.
   ↳ > **Henrick Daur:** "I'll send the Clarion the whole statement."

## room-fff | Faith and Family

⚙️ Pastor Suren Baal (party leader) and Pastor Kerner Muul (bench leader). No red line: the room shows a bench that can simply be pleased. It wants state authority over services and dislikes a Senate by output. Side-demand: the family centres as a line in Social Programmes (collides with the Vanguard's housing line). Courteous; Muul does the arithmetic.

Pastor Suren Baal leads the Faith and Family Front. Pastor Kerner Muul leads its nine senators. Baal shakes your hand and Mertens's before he sits. `[room: baal muul]`

> **Caio Mertens:** "Pastor Baal, Pastor Muul. Which part of the constitution brought you here?"

> **Suren Baal:** "We'd put services in the hands of the states. When a clinic shuts for the afternoon, our people can reach the governor's office. They can spend a week asking the ministry who has the schedule."

> **Kerner Muul:** "We have congregations in both Mognagna and Tapira. A Senate by output takes seats from Mognagna. A Senate by population takes them from Tapira. With either schedule, my bench will ask what the rest of the text gives those states."

> `[if: opinion.fff <= -3]` **Suren Baal:** "Your government has not been kind to us so far. We came anyway, because we were asked."

> **Caio Mertens:** "And outside the text?"

> **Kerner Muul:** "A line in Social Programmes for the family centres. One of our centres tells the women who cook that there will be work next week, then waits for Sunday's collection to see what it can pay them."

> `[if: flag.bench_debt.fff]` **Kerner Muul:** "You already owe us for the budget. We have not forgotten it, and we are not adding interest today."

> `[if: flag.side.cv.housing]` **Kerner Muul:** "We hear the new line in Social Programmes has gone to the Vanguard's housing. There is one new line. We will ask again at the next budget."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "Pastor, I can take down the details of the centres. We've made three commitments already, so I can't offer you anything today."

→ room-fff-ask

## room-fff-ask

1. **"That is all I can say today."** `→ corridor`
2. **"The family centres get their line."** `[show if: flag.sides_taken < 3 && !flag.side.cv.housing]` `[once]` `[cost: 2 FC]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +3]` `[if: !flag.bench_debt.fff]` `[fff opinion_rv +6]` `[if: true]` `[flag: side.fff.centres = true]` `[flag: sides_taken += 1]` `→ room-fff-ask`
   ↳ > **Suren Baal:** "Thank you. We will say from the pulpit who signed it."

## room-ca | The Civic Alliance

`[if: done.party-ca-terms]` Roan Telves and Maria Curite were in your office in November. Curite opens the notebook she brought then to a page she's marked with a folded corner. `[room: telves curite]`

`[if: !done.party-ca-terms]` Roan Telves, the Civic Alliance leader, takes a seat beside his colleague Maria Curite. She won the Laurel Award for her research. She puts an open notebook between them as Telves takes out his copy of the proposals. `[room: telves curite]`

> **Caio Mertens:** "Senator Telves, which provisions should we look at first?"

> **Roan Telves:** "Open competition for senior appointments. End the President's temporary orders or at least require the Senate to review them. On seats, we'd support counting what each state contributes to the economy."

> `[if: flag.ca_terms == 'merit']` **Roan Telves:** "You told us the selection rule would be in the government's text. We left the wording with your office. I'll look for it when you file."

> `[if: flag.ca_terms == 'education']` **Roan Telves:** "You gave us the education commitment. We'll check for an increased or expanded Education total when the final case closes. On the constitution, my bench will read the provisions you file."

> `[if: flag.ca_terms == 'none']` **Roan Telves:** "You made us no promise in November. We're here to hear what the government is prepared to file."

Telves turns his copy so Mertens can see the provision he has underlined.

> **Roan Telves:** "Protecting both the President and sitting senators from investigation would be very hard for us to accept."

> **Caio Mertens:** "What else would you need in the draft if that stayed in?"

Curite looks up from the notebook. Telves gives her the copy Mertens has been reading.

> **Maria Curite:** "I'd want the selection rule, an end to temporary orders, and a veto that can return one line while the rest of the bill goes through. I'd also want open competition for the audit office this year. I could take that package to the bench and explain what we would get for accepting immunity."

> `[if: flag.ca_terms != 'merit']` **Maria Curite:** "If the selection rule is out, we'd need something else in the draft. I'd look at giving the states seats in proportion to what they produce."

> **Roan Telves:** "The audit office has forty-one senior posts. Nine were filled by examination. We want the next appointments advertised and the results published."

> `[if: flag.side.opp.ministry]` **Maria Curite:** "We are told a ministry was promised in this room today. My bench will ask how a promise to advertise the audit posts would stand alongside it. I'll leave the figures with you."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "I'll keep those figures, Senator. We're already up to three commitments and I can't recommend another one."

→ room-ca-ask

## room-ca-ask

1. **"That is all I can say today."** `→ corridor`
2. **"The audit posts go to competition this year."** `[show if: flag.sides_taken < 3 && !flag.side.opp.ministry]` `[once]` `[cost: 1 IPI]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +3]` `[if: !flag.bench_debt.ca]` `[ca opinion_rv +6]` `[if: true]` `[flag: side.ca.audit = true]` `[flag: sides_taken += 1]` `→ room-ca-ask`
   ↳ Curite dates the entry in her notebook.
   ↳ > **Maria Curite:** "I'll ask the office when applicants can expect to see the first list of results."

## room-cv | The Communist Vanguard

⚙️ Ziara Keln (party and bench leader) and Professor Amber Babau (first speaking part; the party's theorist). Red line: a Senate by output. Swallowed with equalization and temporary orders ended in the text, and one promise. Side-demands: a housing line in Social Programmes (collides with the family centres) or a seat for Babau on the wage council (business dislikes it). The bench voted for Lara and holds no ministry: "critical support". Keln is practical; Babau explains.

Ziara Keln leads the Communist Vanguard. Its six senators voted for you and hold no ministry. Professor Amber Babau teaches at the university and writes the party's programme. Keln sits; Babau stays standing until Mertens points at a chair. `[room: keln babau]`

> **Caio Mertens:** "Senator Keln. Professor. Which clauses would give you something to take back to your party?"

> **Ziara Keln:** "The equalization payments protected, and the palace's temporary orders put under the Senate. We voted for you and got no ministry, so we read your texts closely."

> **Amber Babau:** "I write the circulars we send out after a vote. How am I supposed to explain to a member in Ibira that we've just voted to give him fewer senators because his state is poor?"

> **Caio Mertens:** "And if the rest of the text were yours?"

> **Ziara Keln:** "I would need equalization in the text and an end to temporary orders. With something to show outside the text, I might get four of our six to vote for it."

> **Ziara Keln:** "We'd like a housing line in Social Programmes. People bring us waiting lists with no dates on them. We would also take a seat on the wage council. Professor Babau would serve."

> `[if: flag.great_project == 6]` **Ziara Keln:** "You chose the housing and sanitation works. This would be a separate line in Social Programmes for people waiting for housing. They ask us about that at every meeting."

> `[if: flag.reform_position == 1]` **Amber Babau:** "This morning the government supported the motion by output. We are here to be told that was a mistake, or to be offered something. We would prefer the first."

> `[if: flag.bench_debt.cv]` **Ziara Keln:** "We are owed from the budget. For a Senate by output one of the two would not be enough now. We would want both."

> `[if: flag.side.fff.centres]` **Ziara Keln:** "The pastors have the new line in Social Programmes. Then it is the council seat."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "You have made three promises, Lara. I'll hear the Professor out, but I can't take on any more."

→ room-cv-ask

## room-cv-ask

1. **"That is all I can say today."** `→ corridor`
2. **"The housing line goes into Social Programmes."** `[show if: flag.sides_taken < 3 && !flag.side.fff.centres]` `[once]` `[cost: 2 FC]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +3]` `[if: !flag.bench_debt.cv && flag.side.cv.council]` `[cv opinion_rv +4]` `[if: !flag.bench_debt.cv && !flag.side.cv.council]` `[cv opinion_rv +6]` `[if: true]` `[flag: side.cv.housing = true]` `[flag: sides_taken += 1]` `→ room-cv-ask`
   ↳ > **Ziara Keln:** "I'll tell the conference which budget to look at. We'll ask Social Programmes how it intends to take applications."
3. **"Professor Babau sits on the wage council."** `[show if: flag.sides_taken < 3]` `[once]` `[cost: 1 IPI]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +3]` `[if: !flag.bench_debt.cv && flag.side.cv.housing]` `[cv opinion_rv +4]` `[if: !flag.bench_debt.cv && !flag.side.cv.housing]` `[cv opinion_rv +6]` `[if: true]` `[flag: side.cv.council = true]` `[flag: sides_taken += 1]` `[business opinion -1]` `→ room-cv-ask`
   ↳ > **Amber Babau:** "I will read the minutes of the last ten years before the first meeting."

## room-pm | Your Own Bench

⚙️ Pelan Avros, bench leader of the Popular Movement, alone: the party's leader is Lara. Listed only while he leads the bench (`avros_outcome` unset or 2). No red line; its Mognagna and Ibira senators vote against a Senate by output. Side-demand: the Movement's districts first on the works list (collides with the OPP's order). Warm, a little aggrieved.

Pelan Avros leads the Popular Movement's twenty-four senators. He comes in without a paper. `[room: avros]`

> **Caio Mertens:** "Pelan. How many of your people can we ask to support a change?"

> **Pelan Avros:** "It's your party, Madam President. I'll take them the text you file. If you go by output, both Mognagna and Ibira lose seats, and I'll have trouble in both delegations. By population Mognagna gains seats. I'll still have to sit down with Ibira."

> **Pelan Avros:** "In the text we want the equalization payments protected. We do not want the states keeping their receipts."

> `[if: flag.avros_outcome == 2]` **Pelan Avros:** "The government took no position when the Senate voted on my immunity. I am still here. I notice who asks me into rooms."

> **Pelan Avros:** "I want our districts first on the works list. They keep sending me the same estimates because they don't know what happened to the first copies. I'd like to go back with the order they're going in."

> `[if: flag.bench_debt.pm]` **Pelan Avros:** "And we are owed from the budget. A bench of the President's own party should not have to say so."

> `[if: flag.side.opp.works]` **Pelan Avros:** "Odel has the works list. Then our councils go after his. I'll take that order back to the bench."

> `[if: flag.sides_taken >= 3]` **Caio Mertens:** "Pelan, I can show you the three things we've already agreed to. I'm afraid that's our limit for today."

→ room-pm-ask

## room-pm-ask

1. **"That is all I can say today."** `→ corridor`
2. **"Our districts first on the works list."** `[show if: flag.sides_taken < 3 && !flag.side.opp.works]` `[once]` `[cost: 1 IPI]` `[if: flag.bench_debt.pm]` `[pm opinion_rv +3]` `[if: !flag.bench_debt.pm]` `[pm opinion_rv +6]` `[if: true]` `[flag: side.pm.districts = true]` `[flag: sides_taken += 1]` `→ room-pm-ask`
   ↳ > **Pelan Avros:** "I will tell the bench today. They will be pleased."

## rooms-close

⚙️ Mertens closes. One sentence on what the promises are (a list that comes due at 6.2). Then a short summary for each bench Lara neither received here nor asked about in the bench round (`seen.p2-reform-push.round.<n>`: 1 Mertens on the OPP and the Front, 2 Livia on Faith and Family and the Vanguard, 3 the Capital Party in person, 4 Lessa on the Alliance), so nothing is told twice.

> `[if: flag.sides_taken]` **Caio Mertens:** "I've written down what you offered. Before the last allocation they'll come back to ask which undertakings are ready and which are still waiting on a date."

> `[if: !flag.room.opp && !flag.seen.p2-reform-push.round.1]` **Caio Mertens:** "Odel, in one line: no change to the seats or to the presidential count, unless senators are protected in the text and the party gets something outside it."

> `[if: !flag.room.nf && !flag.seen.p2-reform-push.round.1]` **Caio Mertens:** "The Front: retention, the states running services, the orders left alone. No schedule by population unless it has the first two and a road."

> `[if: !flag.room.cp && !flag.seen.p2-reform-push.round.3]` **Caio Mertens:** "The Capital Party: retention first. Belzens will not sign one vote per state unless most of their clauses are beside it and Tapira gets something."

> `[if: !flag.room.ca && !flag.seen.p2-reform-push.round.4]` **Caio Mertens:** "The Alliance: the selection rule. No clause protecting senators and the President together, unless nearly everything else in the text is theirs."

> `[if: !flag.room.cv && !flag.seen.p2-reform-push.round.2]` **Caio Mertens:** "The Vanguard: equalization. No Senate by output unless equalization is in and they get something of their own."

> `[if: !flag.room.fff && !flag.seen.p2-reform-push.round.2]` **Caio Mertens:** "Faith and Family: the states running their services. They'll weigh the other provisions against what the seat schedule does to Mognagna and Tapira."

> **Caio Mertens:** "The clerk is waiting for a draft."

→ END
