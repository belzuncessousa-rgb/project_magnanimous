---
id: term-lessa-return
title: "The Second Reading"
kind: briefing
location: capital
required: false
when: "!flag.pec_passed && (flag.pec_deferred || flag.crisis_impasse || flag.reform_second_vote) && !flag.lessa_second_sitting_closed && ((chapter == 5 && turn >= 2) || chapter == 6 || chapter == 7)"
background: congress-gallery
portraits: [mertens, lessa, livia, belzens, vando]
---

⚙️ The second reading of the constitutional question, hosted in the promised sitting. Open from 5.2 when no package has passed and one of three things happened: the package was held at 4.1 (`pec_deferred`), the impasse crisis fired (`crisis_impasse`), or Lara promised Lessa a new vote in that crisis (`reform_second_vote`). Three ways through: the refiled motion (the promise), a second government package, or letting the file close. One vote per state is offered only here and only after `crisis_impasse`. A package passed here takes effect the next turn (`pec_due`, src/game/term.ts recordTermDecision). After "Back to the draft" on the vote screen this scene plays again from the top, so no option is `[once]`. Tone: tired, late; Lessa wants a result she can announce.

## opening

> `[if: flag.reform_second_vote]` **Augusta Lessa:** "The sponsors have refiled the schedule by state output for Senate seats. Today's paper leaves the presidential count and the rest of the constitution alone."

> `[if: !flag.reform_second_vote && flag.crisis_impasse]` **Caio Mertens:** "The Senate lost a season to this. The clerk has kept one constitutional sitting open. Either the government files something that can pass, or the question waits for the next president."

> `[if: !flag.reform_second_vote && !flag.crisis_impasse]` **Livia Harvan:** "The text you held in February is back on the table. The benches have had a season to count. The clerk needs to know whether it goes to the floor."

1. **"Keep the promise and ask our bench to support the motion."** `[show if: flag.reform_second_vote]` `[flag: lessa_floor_position = support]` `[vote: term_lessa_return]` `→ outcome`
2. **"Open the government's text for a second reading."** `→ table`
3. **"Tell the sponsors the government is withdrawing its support."** `[show if: flag.reform_second_vote]` `[flag: lessa_second_sitting_closed = withdrawn]` `→ END`
   ↳ > **Augusta Lessa:** "I'll send your response with the sponsors' copy of the order paper."
4. **"Leave the file closed for this term."** `[show if: !flag.reform_second_vote]` `[flag: lessa_second_sitting_closed = lapsed]` `[flag: pec_second_lapsed = true]` `[lessa loyalty -1]` `→ END`
   ↳ > **Augusta Lessa:** "Then the next president inherits it, with my signatures attached."

⚙️ `pec_second_lapsed`: reader is the epilogue (one line).

## table | The Second Text

⚙️ Hub: a shorter working copy. The seat page, state finance and local powers can be reopened; the powers clauses stay as filed at 4.1. One vote per state appears only after the impasse and only beside the current seat schedule. Exits: call the vote, or leave the table.

> **Caio Mertens:** "A shorter paper this time. Seats, money, local powers. Whatever you filed on the veto, the orders and immunity stays as it was."

1. **"Take up the seat schedule."** `→ seats`
2. **"Take up state finance."** `→ finance`
3. **"Take up local powers."** `→ authority`
4. **"Take up the Alliance's selection rule."** `[show if: flag.ca_terms == 'merit']` `→ service`
5. **"Consider one presidential vote for each state."** `[show if: flag.crisis_impasse && flag.pec_representation != 'population' && flag.pec_representation != 'output']` `→ count-read`
6. **"Call the vote on this text."** `[flag: pec_ready = true]` `[flag: pec_second_reading = true]` `[vote: term_pec]` `→ outcome`
7. **"Leave the table."** `→ opening`

## seats

⚙️ The seat page again. Choosing a schedule other than the current one takes one vote per state off the paper: the count is only offered beside equal seats.

> **Augusta Lessa:** "The same three pages as in February. I would still sign the second or the third."

1. **"Keep the current distribution of Senate seats."** `[flag: pec_representation = equal]` `→ table`
2. **"Weight the Senate by population."** `[flag: pec_representation = population]` `[flag: pec_electoral_proposed = false]` `→ table`
   ↳ > **Caio Mertens:** "Odel and the Front are against, as before. Nothing I can offer them moves that."
3. **"Weight the Senate by GDP."** `[flag: pec_representation = output]` `[flag: pec_electoral_proposed = false]` `→ table`
   ↳ > **Caio Mertens:** "Odel and the Vanguard are against, as before. Nothing I can offer them moves that."

## finance

⚙️ State finance, as at the drafting table, in one line from Livia (Fontes is not in the gallery).

> **Livia Harvan:** "Fontes's figures have not changed. Retention costs the Treasury about 2.0 billion a turn. Protected equalization commits about 1.0 billion a turn."

1. **"Retain more receipts where they are raised."** `[flag: pec_finance = retention]` `→ table`
2. **"Protect equalization payments."** `[flag: pec_finance = equalization]` `→ table`
3. **"Keep the current rule."** `[flag: pec_finance = current]` `→ table`

## authority

> **Livia Harvan:** "The governors' answer is the same as in February. All five would take the services."

1. **"Let states administer eligible services."** `[flag: pec_authority = state]` `→ table`
2. **"Share eligible services between the state and the federal office."** `[flag: pec_authority = shared]` `→ table`
3. **"Keep the current rule."** `[flag: pec_authority = federal]` `→ table`

## service

⚙️ The Alliance's clause is how its strong objection to one vote per state is bought: with the selection rule in the text the Alliance can be brought to the count.

> **Livia Harvan:** "Telves's selection rule. With it in the text, the Alliance has a reason to stay in the room for the rest."

1. **"Include the selection rule for senior offices."** `[flag: pec_service = merit]` `→ table`
2. **"Keep the current rule."** `[flag: pec_service = current]` `→ table`

## count-read

⚙️ Before Lara includes one vote per state, Livia gives a state-by-state read in words: who would carry each state today. STATIC SKELETON LINES. The election stage will supply this from a helper `electionRead(state)` (not built yet): replace the three lines below with its output. The point she must make: the rule that gives Tekoku parity also helps the National Front's candidate, and it lowers Ibicuí, Lara's own state.

> **Livia Harvan:** "One vote for each state. Five votes elect a president, and three of them win. Before you put it on paper, hear where the states stand today."

> **Livia Harvan:** "Ibicuí is yours, and it would count for a fifth instead of more than a third. Mognagna leans to you. Ibira leans to you while the transfers hold."

> **Livia Harvan:** "Tekoku is Solano's. Tapira is the Capital Party's on a good year and Solano's on a bad one. Under this rule a candidate who is strong in three states wins without the cities. Today that reads more like Solano than like you."

→ count-capital

## count-capital

⚙️ Lucas Belzens and Vando Trembolo return because the count is on the table. Vando is for it (Tapira's weight doubles). Lucas states his red line himself: the Capital Party will not sign one vote per state. The Order and Progress Party will not either (Mertens). The Civic Alliance objects strongly and can be brought round through its selection rule. Politics only.

Two senators have come up to the gallery. Lucas Belzens stays standing. Vando Trembolo takes a seat.

> **Vando Trembolo:** "If it is on the paper, Tapira counts as much as Ibicuí. I said in February I could explain that at home. I still can."

> **Lucas Belzens:** "And I said I could not. I will say it to you myself so that nobody relays it wrong. The Capital Party will not sign one vote per state. Not for retention, not for anything beside it."

> **Caio Mertens:** "Odel will not either. The count is the other half of his rule."

> `[if: flag.ca_terms == 'merit']` **Livia Harvan:** "The Alliance hates it, but it is not a rule for them. With their selection clause in the same text, Telves can be talked to."

> `[if: flag.ca_terms != 'merit']` **Livia Harvan:** "The Alliance hates it, and you have nothing of theirs in the text to hold them with."

1. **"Include one presidential vote for each state."** `[flag: pec_electoral_proposed = true]` `[flag: pec_representation = equal]` `→ table`
   ↳ > **Lucas Belzens:** "Then you will have my bench against you, and my answer in public."
2. **"Keep the current presidential count."** `[flag: pec_electoral_proposed = false]` `→ table`

## outcome

`[if: flag.pec_redraft]` `→ END`

> `[if: flag.vote.term_lessa_return == 'passed']` **Caio Mertens:** "The motion carried. The clerk will register the seat schedule at the next sitting."

> `[if: flag.vote.term_lessa_return == 'failed']` **Augusta Lessa:** "It went to the floor. The votes weren't there. Give our sponsors the division list."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed']` **Caio Mertens:** "The package carried on second reading. The clerk will register it at the next sitting."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_electoral_proposed]` **Livia Harvan:** "The next election counts states. The commission has been told."

> `[if: flag.pec_second_reading && flag.vote.term_pec != 'passed']` **Caio Mertens:** "It fell short again. The clerk has closed the sitting."

`[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))]` `→ safeguard`

→ record

## safeguard

⚙️ A seat schedule passed here takes effect next turn, after the 5.1 commencement scene. The same one decision is offered now: transfer safeguards in the regulations (`transfer_safeguard`), or the schedule as written.

> **Livia Harvan:** "The new schedule moves federal money with it unless the regulations say otherwise. Treasury can write safeguards for the states that lose seats."

1. **"Write transfer safeguards into the regulations."** `[cost: 1 IPI]` `[flag: transfer_safeguard = true]` `→ record`
2. **"Apply the schedule as written."** `[flag: transfer_safeguard = false]` `→ record`

## record

1. **"File the recorded vote."** `[flag: lessa_second_sitting_closed = voted]`

→ END
