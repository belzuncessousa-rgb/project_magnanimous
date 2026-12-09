---
id: party-coalition-calendar
title: The Coalition Calendar
kind: briefing
location: capital
token: congress
required: true
scheduled: true
order: -1
when: "flag.bench_debt.any || (!flag.voss_resigned && !flag.acting_chief_of_staff && !flag.salgado_resigned && !flag.kaval_resigned)"
chief_of_staff: true
portraits: [mertens, odel, livia, dara]
openingCast: [mertens, odel, livia]
background: vp-office
chapter: 6
turn: 2
---

⚙️ Every bench debt comes due (representation dossier, "Odel's Calendar"; budget dossier 7b-4 and review 1; merged plan 6.2, draft 2 D). The Vice President's office, before the final green case (order: Fontes's letters in `fiscal-bank-reply`, then this list, then the case), so that what is paid here is out of the Treasury before Fontes opens the case. Mertens collects for the coalition and is tired; Odel Harvan, the OPP's leader, has brought a desk diary in which every promise has a date; Livia counts what each answer does to the votes that are left. Tone: dry, ledger-like; nobody raises a voice. Two faces. Something is owed (`bench_debt.any`: one flag per bench, `bench_debt.<party>` = deal / money / ministry, written by the budget vote of 2.2 and the package votes; a personal appeal promised nothing and is not on the list; `bench_debt_bill.<party>` = term_budget / term_pec names the vote the debt came from): the benches read their list, the OPP's ministry promise included. Nothing is owed: the meeting is about something else, the one further authored departure of the term (pacing dossier, "A Minister Asks to Go"); it does not appear when Voss, Salgado, Kaval or Livia has already gone.
⚙️ Earlier decisions answered for: each whip deal and appeal of 2.2, 4.1 and 5.2, by the person who took it (Odel for the OPP; Mertens reading the others' notes: Vando Trembolo for the Capital Party, Daur for the Front, Telves for the Alliance, Keln for the Vanguard, Muul for the Faith and Family Front). Fontes warned at 5.1 that this list would arrive before the final allocation.
⚙️ Decision, debt face: `bench_debts` = honoured / renegotiated / broken, one answer for the whole list. Honoured costs money now (and a post, when a ministry was promised: `opp_ministry_honoured`), and Fontes reads it on the first page of the final case; it is counted in the coalition at the election. The district-money version is the corruption road used as a tool: the same `honoured`, cheaper, off the page. Renegotiated pays nothing now and leaves every owed bench a little colder. Broken is free at the Treasury; every owed bench remembers, and the OPP no longer accepts "a ministry, later" in any vote (src/game/politics.ts reads `bench_debts == 'broken'`). Who answers later: Fontes in the final case (this turn), Mertens at the Senate's warning if the government is failing, the benches at the record review (7.1) and the nomination (8.1). A list left unanswered counts as broken at 7.1. No compass movement: these are bills.
⚙️ Round-2 fixes (representation, budget and package reviews). Each owed bench names the vote its debt came from, so this room answers the bench round and the sitting of 4.1 as well as the ceiling of 2.2 (Vando for retention, Odel for his concession, Telves for the selection rule). The price follows the heaviest debt on the list and Livia states it: favours and deals only, district money promised to the OPP, or the ministry (which was not paid for at the vote: it is collected here, once). The three "pay" options are the same two answers at three prices; exactly one pair shows. Figures are placeholders for the balance pass. Dara's reason on the other face reads the seat schedule in force, so his leaving answers for the package.
⚙️ Decision, departure face: `cabinet_departure` = kept / released / coalition; released or coalition writes `dara_resigned`, and later scenes have an acting Health minister through the shared mechanism (src/game/acting.ts).

⚙️ Nominees (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who they are). Two posts are asked for in this room and each has a slot (content/characters.json, PLACEHOLDERS); the lines carry the function only.
⚙️ (1) `nominee_opp_works`: Odel's man for the secretariat for regional works, the OPP's "ministry, later". `asked.nominee_opp_works`; `nominee.opp_works` = accepted (he takes the post now, with `opp_ministry_honoured`) / other_name (the secretariat is paid on the page and goes to a second name: the OPP's opinion rises by one instead of two) / refused (she broke the list after asking). Readers: Mertens at the record review (7.1), the epilogue.
⚙️ (2) `nominee_opp_health`: the OPP's doctor for the Health ministry, on the other face. `asked.nominee_opp_health`; `nominee.opp_health` = accepted (the doctor takes the ministry now; later scenes give Dara's lines to the slot's label, src/game/acting.ts) / other_name (the chair is the OPP's, under a second name; one point less of its opinion) / refused (after asking, the deputy took the ministry).
⚙️ (3) One line from Odel about the port director of 2.1 (`nominee.opp_port`), so that appointment has a person who comes back for it.

## opening

`[if: !flag.bench_debt.any]` `→ departure`

Odel Harvan has a desk diary open on his knee. Caio Mertens has a single sheet. Neither offers you theirs.

> **Caio Mertens:** "The benches asked me to put the promises in one place before Fontes closes the budget. I've written the date of the vote beside each one."

> `[if: flag.bench_debt.opp == 'ministry']` **Odel Harvan:** "When I asked you about a ministry for my party, you said we'd settle it later. How much longer do you need, Lara?"

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The OPP's "ministry, later" is now a real ministry from its list: Justice, Interior and Labour, with Intelligence as its fallback. Slots `nominee_opp_justice`, `nominee_opp_intelligence` (PLACEHOLDERS). The existing answers are unchanged: paying the list in full gives the secretariat for regional works now, which is the smaller way to be even (`opp_ministry_honoured`, `nominee_opp_works`) and leaves no claim on the cabinet. The new answer pays the rest of the list at the ordinary price and promises the chair for the next cabinet (`bench_debts = honoured`, `ask.opp`, `ask.opp.fallback`); if the OPP gets neither chair at 8.1 the list counts as broken (`bench_debts = broken`, src/game/cabinet.ts). Justice collides with the Vanguard, the Alliance, Faith and Family and the Capital Party; Intelligence with the Vanguard.

> `[if: flag.bench_debt.opp == 'ministry']` **Odel Harvan:** "Justice, Interior and Labour in your next cabinet, and Intelligence if Justice is spoken for. I'd also settle for the secretariat for regional works in this term. It has a smaller budget. It decides which districts get their roads first."

> `[if: flag.bench_debt.opp == 'ministry' && flag.bench_debt_bill.opp == 'term_pec']` **Odel Harvan:** "I took that promise to my bench before the constitutional vote. I had spoken against parts of the text. My people asked what we'd received for coming back to the room."

> `[if: flag.bench_debt.opp && flag.bench_debt.opp != 'ministry' && flag.bench_debt_bill.opp != 'term_pec']` **Odel Harvan:** "My party voted your ceiling for a list of district works. I have the copy we gave Planning. The councils want to know what will make it into the final case."

> `[if: flag.bench_debt.opp && flag.bench_debt.opp != 'ministry' && flag.bench_debt_bill.opp == 'term_pec']` **Odel Harvan:** "My party voted your constitutional text for a concession you named in February. I have the sentence here, with the date."

> `[if: flag.bench_debt.opp && flag.nominee.opp_port == 'accepted' && !flag.port_director_moved]` **Odel Harvan:** "You appointed my candidate to the port in your first year. I'd be happy to put you in touch with the man I have in mind this time."

> `[if: flag.bench_debt.opp && flag.nominee.opp_port == 'accepted' && flag.port_director_moved]` **Odel Harvan:** "You appointed my candidate to the port in your first year, and then you moved him to another desk. Both dates are in this diary."

> `[if: flag.bench_debt.opp && flag.nominee.opp_port == 'other_name']` **Odel Harvan:** "You gave my party the port and sent back my first name for it. I wrote that down as well."

> `[if: flag.bench_debt.opp && flag.nominee.opp_port == 'refused']` **Odel Harvan:** "In your first year you asked who my candidate for the port was, and then gave it to somebody else. I wrote that down as well."

> `[if: flag.bench_debt.cp && flag.bench_debt_bill.cp != 'term_pec']` **Caio Mertens:** "Vando Trembolo sends a note. The Capital Party lent you its votes for a line to the farm districts. He has not seen the line."

> `[if: flag.bench_debt.cp && flag.bench_debt_bill.cp == 'term_pec' && flag.constitution.finance == 'retention']` **Caio Mertens:** "Vando Trembolo sends a note. He says the farm districts got the right to keep more of their revenue. He's asking what became of the rest of the deal."

> `[if: flag.bench_debt.cp && flag.bench_debt_bill.cp == 'term_pec' && flag.constitution.finance != 'retention']` **Caio Mertens:** "Vando Trembolo sends a note. He says he persuaded the farm districts to accept a constitution without retention because of what you promised them. They'd like a date."

> `[if: flag.bench_debt.nf]` **Caio Mertens:** "Daur, for the Front: the border road in Tekoku you agreed to look at kindly."

> `[if: flag.bench_debt.ca && flag.bench_debt_bill.ca != 'term_pec']` **Caio Mertens:** "Telves, for the Alliance: the audit office posts you said would be filled by competition."

> `[if: flag.bench_debt.ca && flag.bench_debt_bill.ca == 'term_pec']` **Caio Mertens:** "Telves, for the Alliance: they stayed in the room for your constitutional text. He wants the audit office posts filled by competition, as you said in the corridor."

> `[if: flag.bench_debt.cv && (!flag.side.cv.council || flag.side.cv.housing)]` **Caio Mertens:** "Keln, for the Vanguard: the housing line you promised them for their votes."

> `[if: flag.side.cv.council]` **Caio Mertens:** "Keln again: the seat on the wage council. Professor Babau has read ten years of minutes and has not been called to a meeting."

> `[if: flag.bench_debt.fff]` **Caio Mertens:** "Pastor Muul asks where the family centres stand in the services appropriation. He wants the figure before he answers the halls."

> `[if: flag.bench_debt.pm]` **Caio Mertens:** "I've heard from our own bench as well. They'd like an answer before the budget closes."

⚙️ Side-demands (`party-benches-rooms`, 4.1; src/game/benches.ts). Each promise made in the benches' rooms is on this list as that bench's debt, and the lines above already name it (the road, the centres, the housing line, the audit posts, the works list, the ministry). One line says where they came from. The answer to the list settles each of them: honoured writes `side_kept.<party>` and the demand's own effect; broken writes `side_broken.<party>`, a second cost on top of this room's, and that bench is paid before it votes from then on.

> `[if: flag.sides_taken]` **Caio Mertens:** "I've checked the dates against my diary. Some of these go all the way back to those meetings we had here in February."

> `[if: flag.side.opp.works]` **Odel Harvan:** "And the works list in my party's order. Mantel sent it to Planning the same night. I have the copy."

> `[if: flag.bench_debt.opp == 'ministry']` **Livia Harvan:** "16.0 if we put the whole settlement on the record, including the secretariat. We can pay the other items for 6.0 and carry Odel's claim into the next cabinet."

> `[if: flag.bench_debt.opp == 'money']` **Livia Harvan:** "10.0 on the record. Most of that is the district works Odel brought in. It comes out before Fontes opens the case."

> `[if: flag.bench_debt.opp != 'ministry' && flag.bench_debt.opp != 'money']` **Livia Harvan:** "6.0 to put the settlement in the public accounts before Fontes opens the case."

→ list

## list | The List

1. **"Keep the list open. It is paid from the first budget of the next term."** `[flag: bench_debts = renegotiated]` `[if: flag.bench_debt.opp]` `[opp opinion -1]` `[if: flag.bench_debt.cp]` `[cp opinion -1]` `[if: flag.bench_debt.nf]` `[nf opinion -1]` `[if: flag.bench_debt.ca]` `[ca opinion -1]` `[if: flag.bench_debt.cv]` `[cv opinion -1]` `[if: flag.bench_debt.fff]` `[fff opinion -1]` `→ after`
   ↳ > **Caio Mertens:** "I'll send the whole list on to the first budget of the next term. The benches will see today's date beside what we promised them the first time."
2. **"Pay it. All of it, on the page, before the final case."** `[show if: flag.bench_debt.opp != 'ministry' && flag.bench_debt.opp != 'money']` `[cost: 6 FC]` `[flag: bench_debts = honoured]` `[mertens loyalty +1]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: opp_ministry_honoured = true]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: nominee.opp_works = accepted]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +1]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +1]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +1]` `→ after`
   ↳ > **Caio Mertens:** "I'll give Treasury the schedule for the public accounts and send the benches a copy."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service == 'merit']` **Odel Harvan:** "Put my candidate through the merit examination. I'll tell him where to send his papers."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service != 'merit']` **Odel Harvan:** "I'll send the nomination for regional works to your office. He can bring the district list when you call him in."
3. **"Pay it through the district offices. Nothing on the page."** `[show if: flag.bench_debt.opp != 'ministry' && flag.bench_debt.opp != 'money']` `[cost: 3 FC]` `[flag: bench_debts = honoured]` `[flag: bench_debts_quiet = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion -1]` `→ after`
   ↳ Mertens takes the district sheet back. The copy for Treasury shows the expense as district spending. The promises have come off the public schedule.
4. **"Pay it. All of it, on the page, before the final case."** `[show if: flag.bench_debt.opp == 'money']` `[cost: 10 FC]` `[flag: bench_debts = honoured]` `[mertens loyalty +1]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: opp_ministry_honoured = true]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: nominee.opp_works = accepted]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +1]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +1]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +1]` `→ after`
   ↳ > **Caio Mertens:** "I'll give Treasury the schedule for the public accounts and send the benches a copy."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service == 'merit']` **Odel Harvan:** "Put my candidate through the merit examination. I'll tell him where to send his papers."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service != 'merit']` **Odel Harvan:** "I'll send the nomination for regional works to your office. He can bring the district list when you call him in."
5. **"Pay it through the district offices. Nothing on the page."** `[show if: flag.bench_debt.opp == 'money']` `[cost: 5 FC]` `[flag: bench_debts = honoured]` `[flag: bench_debts_quiet = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion -1]` `→ after`
   ↳ > **Odel Harvan:** "The district office can take it from here. My nephew's firm has already drawn up a price for the road."
   ↳ Mertens turns the district sheet over. On the public schedule the road still has an empty line.
6. **"Pay it. All of it, on the page, before the final case."** `[show if: flag.bench_debt.opp == 'ministry']` `[cost: 16 FC]` `[flag: bench_debts = honoured]` `[mertens loyalty +1]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: opp_ministry_honoured = true]` `[if: flag.bench_debt.opp == 'ministry']` `[flag: nominee.opp_works = accepted]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +1]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +1]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +1]` `→ after`
   ↳ > **Caio Mertens:** "I'll give Treasury the schedule for the public accounts and send the benches a copy."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service == 'merit']` **Odel Harvan:** "Put my candidate through the merit examination. I'll tell him where to send his papers."
   ↳ > `[if: flag.bench_debt.opp == 'ministry' && flag.constitution.service != 'merit']` **Odel Harvan:** "I'll send the nomination for regional works to your office. He can bring the district list when you call him in."
7. **"Pay it through the district offices. Nothing on the page."** `[show if: flag.bench_debt.opp == 'ministry']` `[cost: 8 FC]` `[flag: bench_debts = honoured]` `[flag: bench_debts_quiet = true]` `[flag: corruption += 1]` `[flag: path_corrupt += 1]` `[flag: voice += 1]` `[if: flag.bench_debt.opp]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion -1]` `→ after`
   ↳ > **Odel Harvan:** "I'll tell my bench we settled through the districts. The secretariat can stay out of this."
   ↳ Mertens gathers the district sheet before putting the public schedule back in the file.
8. **"No. The votes were cast and the ceiling is spent."** `[flag: bench_debts = broken]` `[mertens loyalty -2]` `[if: flag.bench_debt.opp]` `[opp opinion_rv -4]` `[if: flag.bench_debt.cp]` `[cp opinion_rv -2]` `[if: flag.bench_debt.nf]` `[nf opinion_rv -2]` `[if: flag.bench_debt.ca]` `[ca opinion_rv -2]` `[if: flag.bench_debt.cv]` `[cv opinion_rv -2]` `[if: flag.bench_debt.fff]` `[fff opinion_rv -2]` `[if: flag.bench_debt.opp == 'ministry' && flag.asked.nominee_opp_works]` `[flag: nominee.opp_works = refused]` `→ after`
   ↳ > **Odel Harvan:** "I'll close this page. The next time you ask for my votes, I'll ask to see the money first."
   ↳ > **Caio Mertens:** "I'll tell the other benches the list is closed. If we need them again, we'll start the count from the floor."
9. **"Who is your man for the secretariat, Odel?"** `[show if: flag.bench_debt.opp == 'ministry']` `[once]` `[flag: asked.nominee_opp_works = true]` `→ list`
   ↳ > **Odel Harvan:** "Rui Saldan, Melissa Matel's works secretary. During the floods he had the district engineers telephone him at six every morning. By the time the school buses went out, every driver knew which bridges were open."
   ↳ > **Odel Harvan:** "The secretariat decides which district works are built and in what order. I want it held by somebody who remembers what was promised."
   ↳ > `[if: flag.constitution.service == 'merit']` **Odel Harvan:** "And my candidate will sit your examination, as the new rule says."
   ↳ > **Livia Harvan:** "Rui sent me his first list of roads. Every one needs resurfacing. Then I asked him for the applications he left out. Three councils on that list had been waiting longer. All three had voted against Melissa."
10. **"Pay it, on the page. The secretariat is the OPP's, under another name."** `[show if: flag.bench_debt.opp == 'ministry' && flag.asked.nominee_opp_works]` `[cost: 16 FC]` `[flag: bench_debts = honoured]` `[mertens loyalty +1]` `[flag: opp_ministry_honoured = true]` `[flag: nominee.opp_works = other_name]` `[opp opinion_rv +1]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +1]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +1]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +1]` `→ after`
   ↳ > **Odel Harvan:** "Then I will send you a second name. I am writing down that you asked for it."
   ↳ > **Caio Mertens:** "I'll put the cost in the public schedule now. The name can go forward when Odel sends it."
11. **"The ministry, then, in the next cabinet. The rest of the list is paid on the page."** `[show if: flag.bench_debt.opp == 'ministry']` `[cost: 6 FC]` `[flag: bench_debts = honoured]` `[flag: ask.opp = justice]` `[flag: ask.opp.fallback = intelligence]` `[mertens loyalty +1]` `[opp opinion_rv +2]` `[if: flag.bench_debt.cp]` `[cp opinion_rv +1]` `[if: flag.bench_debt.nf]` `[nf opinion_rv +1]` `[if: flag.bench_debt.ca]` `[ca opinion_rv +1]` `[if: flag.bench_debt.cv]` `[cv opinion_rv +1]` `[if: flag.bench_debt.fff]` `[fff opinion_rv +1]` `→ after`
   ↳ > **Odel Harvan:** "Justice, or failing that Intelligence, when you file. I am writing it under today's date, and I will read it to you at the convention."
   ↳ > **Livia Harvan:** "That chair will be asked for by others before September. It can be given once."
12. **"Who would you send to the cabinet, Odel?"** `[show if: flag.bench_debt.opp == 'ministry']` `[once]` `[flag: asked.nominee_opp_justice = true]` `[flag: asked.nominee_opp_intelligence = true]` `→ list`
   ↳ > **Odel Harvan:** "Cecília Moura for Justice. She defended two senators of my party, both on legal aid before either had a seat. I'd like a minister who knows how long counsel can sit outside a locked visiting room."
   ↳ > **Livia Harvan:** "For Intelligence he proposes Gil Arantes. Gil was the service archivist who made Kesht sign for the files when he came in. He'd know where everything is. Cecília would have to hand over her party briefs, and Gil would be reviewing his own decisions on what to keep sealed."

## after

> `[if: flag.bench_debts == 'honoured']` **Livia Harvan:** "I'll take the settlement into account when I make the next count. The benches still have to see the business we're asking them to vote on."

> `[if: flag.bench_debts == 'renegotiated']` **Livia Harvan:** "I'll put the whole list in the handover. There'll be another count when we need a vote."

> `[if: flag.bench_debts == 'broken']` **Livia Harvan:** "I'll redo the count for every vote we have left. It will be shorter."

→ END

## departure | A Minister Asks to Go

⚙️ The face when nothing is owed. Owin Dara, Minister of Health and Social Programs, asks to leave before the campaign. With Health cut, he says the department was starved; otherwise the transfers and the clinics have made him a name, and Mognagna's party has offered him a Senate seat: one of its nine under the schedule by output, one of its five new seats under population, its seat as before under equal seats (`constitution.seats_applied`; representation review, round 2). Mertens is there because a vacant ministry is a coalition matter. Tone: courteous and personal. The first option keeps him.

Mertens has asked for ten minutes and brought Owin Dara with him. The Health minister has a letter in his jacket and has not taken it out. `[room: reset mertens dara]`

> `[if: flag.budget.health == 'cut']` **Owin Dara:** "Since the cut, the closure notices have gone out under my name. The campaign will ask me to defend them, and I would rather leave before then."

> `[if: flag.budget.health != 'cut' && flag.constitution.seats_applied == 'output']` **Owin Dara:** "Mognagna elects nine senators now, where it used to elect twenty. The party asked me to run for one of them. I'd have to leave the ministry to put my name down."

> `[if: flag.budget.health != 'cut' && flag.constitution.seats_applied == 'population']` **Owin Dara:** "Mognagna has five new Senate seats under the new schedule. The party asked me to stand for one. I'd have to leave the ministry before the lists close."

> `[if: flag.budget.health != 'cut' && flag.constitution.seats_applied != 'output' && flag.constitution.seats_applied != 'population']` **Owin Dara:** "Mognagna's party asked me to stand for the Senate. I'd have to leave the ministry before the lists close."

> **Caio Mertens:** "Owin, I hope you'll forgive me for bringing this up while you're still here. If you do decide to stand, my party has a doctor we'd like Lara to meet."

1. **"I'd like to keep you until the election, Owin."** `[flag: cabinet_departure = kept]` `[dara loyalty -1]`
   ↳ > **Owin Dara:** "Then I'll stay. I'd ask you to say a word in Mognagna when the lists reopen."
2. **"Go, with my thanks. Your deputy takes the ministry."** `[flag: cabinet_departure = released]` `[flag: dara_resigned = true]` `[dara loyalty +2]` `[approval +1 @ mognagna]` `[if: flag.asked.nominee_opp_health]` `[flag: nominee.opp_health = refused]`
   ↳ > **Owin Dara:** "She knows the files better than I do. Thank you. I'll leave the letter with Amanda."
3. **"Go, with my thanks. Caio, send me the OPP's doctor."** `[show if: seats.opp > 0]` `[flag: cabinet_departure = coalition]` `[flag: dara_resigned = true]` `[flag: nominee.opp_health = accepted]` `[opp opinion_rv +2]` `[dara loyalty +1]` `[pm opinion_rv -1]`
   ↳ > **Caio Mertens:** "I'll call Dr. Valim. He can meet you on Monday and go over what he expects to bring to the ministry."
4. **"Who is the OPP's doctor, Caio?"** `[show if: seats.opp > 0]` `[once]` `[flag: asked.nominee_opp_health = true]` `→ departure`
   ↳ > **Caio Mertens:** "Dr. Ivo Valim. He ran the night clinic at the Katanaí docks for eleven years. When two shipping lines pulled their contributions he kept it open by getting the stevedores and the ferry crews into the same fund."
   ↳ > **Caio Mertens:** "The chair is the whole ministry: the hospitals, the clinics and the transfers. Odel would count it as his."
   ↳ > **Livia Harvan:** "Valim agreed on condition he could bring his appointments secretary. Odel's office has already sent that man the list of district vacancies. I'd want to hear from Valim who gets to fill them."
5. **"Go, with my thanks. Caio, the chair is the OPP's. Send me a second name."** `[show if: seats.opp > 0 && flag.asked.nominee_opp_health]` `[flag: cabinet_departure = coalition]` `[flag: dara_resigned = true]` `[flag: nominee.opp_health = other_name]` `[opp opinion +1]` `[dara loyalty +1]` `[pm opinion -1]`
   ↳ > **Caio Mertens:** "I'll ask Odel for another doctor. I'll bring you the name once he's spoken to them."

→ END
