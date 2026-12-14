---
id: term-pec-vote
title: "The Constitutional Vote"
kind: briefing
location: capital
required: true
scheduled: true
order: 13
background: congress-gallery
portraits: [livia, lessa, arturo, gaciarez, vando]
openingCast: [livia, lessa]
chapter: 4
turn: 1
follows: term-pec-draft   # merged by meeting (revision, December 2026): the drafting table and the vote are one sitting; "Back to the draft" reopens both as before
---

⚙️ The sitting: one vote, one "Back to the draft" (on the vote screen, once in the term) and "hold for the next sitting". Livia counts; Lessa keeps her motion ready. The rules are measured (content/bills.json `term_pec`, src/game/politics.ts) and are not changed here. Earlier decisions answered for: every clause filed at the drafting table (the vote screen lists them and the benches answer), the bench round (`reform_position`), and the favours of the budget votes (`bench_debt.<party>`: a bench already owed asks more for its next favour, which Livia says and the vote screen now charges: one more point of influence, src/game/politics.ts owedBench), the promises made in the benches' rooms (`side.<party>.<id>`, `party-benches-rooms`: each row of the vote screen says in words why the bench stands where it does). Who answers later: the clerk and a governor in this same sitting when a text carries (the `result` beat: the former commencement scene of 5.1, folded in here), Lessa and the Capital Party pair at the second reading (5.2, when the package was held, withdrawn or failed), Mertens at the coalition calendar (6.2) for every favour bought on this vote. Compass: calling the vote moves nothing by itself (the clauses carry the marks); letting the current rules stand, and holding the text, move nothing.

## opening

> `[if: flag.coalition.watch.term_pec.reach == 'fail' && flag.coalition.watch.tax_reform]` **Livia Harvan:** "The coalition office counted twice this morning. Even giving every bench what it asked for, we came up short on the amendment. Some of those same people are coming back for the tax vote. If we spend every favour today, Caio goes into that meeting empty-handed."

> `[if: flag.coalition.watch.term_pec.reach && flag.coalition.watch.term_pec.reach != 'fail' && (flag.coalition.watch.tax_reform.d1 == 'short' || flag.coalition.watch.tax_reform.d1 == 'fail')]` **Livia Harvan:** "The coalition office sent the tax count over with this one. If you want the higher rates through intact, we'll need something left to bargain with after today."

From the government seats you can see the clerk matching the names on the attendance roll to the members on the floor. Augusta Lessa waits at the end of a bench until he finishes. She has the sponsors' copy folded back at the signature page.

> **Augusta Lessa:** "If our motion comes up, Madam President, I'd like the sponsors to get the count today. Three of them have people waiting at their district offices."

> **Livia Harvan:** "I'll see that they get a copy."

> `[if: flag.side.cp.farms]` **Vando Trembolo:** "The growers keep asking which page the road is on. I've told them it goes through Planning. May I send them there when we're done here?" `[room: vando]`

> `[if: flag.side.cp.farms]` **Livia Harvan:** "Send them to my office. The road is a separate undertaking. I can tell them who has it in Planning."

> `[if: flag.ca_clause_dropped && flag.pec_service != 'merit' && flag.pec_ready]` **Civic Alliance senator:** "I've been through our copy twice. The rule for appointments has gone. Could I have the filed copy to take back to our bench?"

> `[if: flag.ca_clause_dropped && flag.pec_service != 'merit' && flag.pec_ready]` **Senate clerk:** "Yes, Senator. The wording on your desk is the wording the chamber will hear."

> `[if: flag.pec_ready]` **Livia Harvan:** "The clerk has the government's text. The Senate votes once on the whole package. If you want to change a clause, we'll have to go back to the draft before they call the division."

> `[if: !flag.pec_ready]` **Livia Harvan:** "The government has no text on the order paper. The sponsors' motion can still be heard on its own."

> `[if: flag.pec_ready && flag.bench_debt.any]` **Livia Harvan:** "We still owe a few parties favours from the budget vote. They’ll ask for more this time. Caio reckons he can come to terms with two of them today."

> `[if: flag.pec_ready && flag.sides_taken]` **Livia Harvan:** "I've counted what you promised the benches in the Vice President's office. Where they're still against, I've marked the clauses they say are keeping them there."

> `[if: flag.pec_representation == 'independent']` **Augusta Lessa:** "Our motion is the output table I filed. You can leave the transfers and presidential powers in the government's folder."

1. **"Call the vote."** `[show if: flag.pec_ready]` `[vote: term_pec]` `→ result`
2. **"Hold the package for the next sitting."** `[show if: flag.pec_ready && !flag.pec_deferred]` `[flag: pec_deferred = true]` `→ held`
3. **"Hear Lessa's motion if the government sets its draft aside."** `[show if: flag.pec_representation == 'independent' || flag.lessa_met || done.p1-lessa-visit]` `[flag: pec_withdrawn = true]` `→ lessa`
4. **"Let the current rules stand."** `[flag: pec_withdrawn = true]` `[approval_rv -2 @ ibicui]` `→ END`
   ↳ Livia goes down to the clerk's desk to say the government is leaving the question off today's vote.

## held

⚙️ Deferral: the text stays on the clerk's table and returns at the second reading (`term-lessa-return`, 5.2). Lessa is not satisfied but has a date. Short, cool. `pec_deferred` is read by the impasse meter and by the second reading's gate.

> **Livia Harvan:** "The clerk will hold the government's text for the next constitutional sitting. The sponsors' motion stays filed separately."

> `[if: flag.pec_immunity == 'president' || flag.pec_immunity == 'both']` **Livia Harvan:** "I'll leave the immunity page with the clerk. Once we come back for a second reading, we can't change that page."

> **Augusta Lessa:** "I'll give the sponsors the date. They're going to ask me whether they should bring their own motion again."

→ END

## lessa

⚙️ Lessa states her motion in one breath: seats by each state's share of national output, nothing else. Dry, exact.

> **Augusta Lessa:** "The clerk accepted our sponsors' signatures. This motion would distribute Senate seats by each state's share of national output. The presidential count stays as it is."

1. **"Ask our bench to support the sponsors' motion."** `[flag: lessa_floor_position = support]` `[vote: term_lessa]`
2. **"Leave our bench free to vote on her text."** `[flag: lessa_floor_position = free]` `[vote: term_lessa]`
3. **"Tell the clerk we oppose the motion."** `[flag: lessa_floor_position = oppose]` `[vote: term_lessa]`

→ result

## result | The Senate's Decision

⚙️ Commencement, folded into the sitting that passed the text (review round 2: pacing fold of chapter 5; mechanics-pec and representation reviews, B52, T7, T19). These are the blocks of the former scene `term-constitution-commencement` (5.1), which told the player a turn or more after the rules had changed. Plays only when the package or Lessa's motion carried; after "Back to the draft" or a failed vote the scene ends. The text takes effect at the start of next turn (src/game/term.ts), so everything is said as "from next month" and reads the draft flags (`pec_*`). Must convey: the seats by state, and, aloud, what the schedule does to each bench, because every later vote is counted in that Senate (M29). Then one governor on the telephone by branch, and the one decision (`transfer_safeguard`, read by the per-chapter drift) or, when equal seats were confirmed, whether Lessa gets a reply (`lessa_unanswered`, read at the Ibicuí campaign stop). The same blocks close the second reading (`term-lessa-return`, 5.2): keep the two in step.

`[if: flag.pec_redraft]` `→ END`

> `[if: flag.vote.term_lessa == 'failed']` **Augusta Lessa:** "May I have the division list now? I told the others I'd ring them myself."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_religion == 'communion']` **Livia Harvan:** "The clerk wants to know who speaks for the Communion at Education. I'll ask the Archbishop to send a name."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_religion == 'tabernacle']` **Livia Harvan:** "Baal's people just asked for next year's Senate calendar. They're choosing a preacher for opening day."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_religion == 'secular']` **Livia Harvan:** "Education wants the exact wording of the guarantee. The heads have to send the timetable to the printers."

> `[if: flag.vote.term_pec == 'failed' && (flag.pec_religion == 'communion' || flag.pec_religion == 'tabernacle')]` **Livia Harvan:** "I'll ring both offices. Whoever leads the service next year will still need an invitation."

> `[if: flag.vote.term_pec == 'failed' && flag.vote.term_lessa != 'passed']` **Livia Harvan:** "The current rules stay in force. I'll tell the governors. They have people drawing up next month's accounts."

`[if: flag.vote.term_lessa == 'failed' || flag.vote.term_pec == 'failed']` The clerk reads the last pair of names back to the tellers. Only when both have signed does he let the waiting senators take their copies.

`[if: flag.vote.term_pec != 'passed' && flag.vote.term_lessa != 'passed']` `→ END`

The Senate clerk brings the seat schedule up from its flat drawer before the chamber has emptied.

> **Livia Harvan:** "It carried. The clerk registers it tonight, and it is in force from the first of next month."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` **Senate clerk:** "Ibicuí thirty-five. Mognagna twenty-five. Tekoku eighteen. Tapira eleven. Ibira eleven."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` **Livia Harvan:** "By bench, from next month, the Movement gains three seats and the Capital Party loses three. Faith and Family loses one, and the independents gain one. I'll have our floor leader use that count from the first."

> `[if: flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` **Senate clerk:** "Ibicuí forty-eight. Tapira twenty. Tekoku nineteen. Mognagna nine. Ibira four."

> `[if: flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` **Livia Harvan:** "By bench, from next month, the Alliance gains three seats, the Capital Party two, Odel's party one and the independents one. The Movement loses three, Faith and Family two, and the Vanguard two. I'll send our floor leader the schedule tonight."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'equal']` **Senate clerk:** "The schedule is the one you know. Twenty seats for each state, confirmed by the vote."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'independent']` **Livia Harvan:** "The package leaves the seats as they are. Lessa still has her sponsors' motion."

> `[if: flag.vote.term_pec == 'passed' && flag.pec_authority == 'state']` **Livia Harvan:** "Next month the states can start taking over eligible services. The first water route still needs a state office to sign for the staff and costs."

`[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` `→ population`

`[if: flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` `→ output`

`[if: flag.vote.term_pec == 'passed' && flag.pec_representation == 'equal']` `→ confirmed`

→ END

## population

⚙️ Schedule by population. Governor Arturo Trembolo of Tapira is on the telephone before the clerk has closed the drawer: his state goes from twenty seats to eleven. Angry, exact about money. Porper does not call: Mognagna gained.

> **Livia Harvan:** "Governor Trembolo is on the line from Tapira. He has asked twice."

> **Arturo Trembolo:** "Madam President. Tapira has twenty senators tonight and will have eleven next month. The federal money for our roads was decided by those twenty. I want to know who decides it now."

→ safeguard

## output

⚙️ Schedule by output (GDP), the government's or Lessa's. Governor Gaciarez of Ibira is on the telephone: four senators. Quiet, not pleading.

> **Livia Harvan:** "Governor Gaciarez is on the line from Ibira."

> **Marcia Gaciarez:** "Ibira will have four senators. I counted the committees. We cannot sit on all of them. Tell me what happens to the transfers when nobody from Ibira is in the room."

→ safeguard

## safeguard

⚙️ The one decision: write transfer safeguards into the regulations (costs influence; the losing states keep their federal money) or apply the schedule as written (their Conditions of Living slip a little every chapter unless equalization is in the constitution). The governors hear the answer again at the campaign stops of 8.1 and 8.2.

> `[if: flag.pec_finance == 'equalization' && flag.vote.term_pec == 'passed']` **Livia Harvan:** "The equalization clause protects the payments once it takes effect. We can also spell that out in the regulations Treasury sends the governors."

1. **"Write transfer safeguards into the regulations."** `[cost: 1 IPI]` `[flag: transfer_safeguard = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll have Treasury draft it. The states that gained seats will ask why the old shares are frozen."
2. **"Apply the schedule as written."** `[flag: transfer_safeguard = false]` `→ END`
   ↳ > `[if: flag.pec_finance == 'equalization' && flag.vote.term_pec == 'passed']` **Livia Harvan:** "I'll send the governor the equalization clause. Treasury can cite it directly when it issues the payments."
   ↳ > `[if: flag.pec_finance != 'equalization' || flag.vote.term_pec != 'passed']` **Livia Harvan:** "I'll tell the governor to plan on the new seat schedule affecting future transfers. The next figures will show how much they can expect."

## confirmed

⚙️ The current schedule confirmed by a passed package. Lessa has sent the seat table back with a note. Reply or not. `lessa_unanswered` is read at the Ibicuí campaign stop (`term-campaign-ibicui`).

> **Livia Harvan:** "Senator Lessa sent the seat table back to the clerk's desk before she left the floor. There is a note on it. 'For the President's records, since nothing in it has changed.'"

1. **"Send her a reply."** `[cost: 1 PT]` `[lessa loyalty +1]` `→ END`
   ↳ > **Livia Harvan:** "I’ll draft something. The first thing she’ll look for is a date."
2. **"No reply."** `[flag: lessa_unanswered = true]` `→ END`
   ↳ The clerk puts the table back in the drawer.
