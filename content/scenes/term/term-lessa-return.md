---
id: term-lessa-return
title: "The Second Reading"
kind: briefing
location: capital
required: false
when: "!flag.pec_passed && (flag.pec_deferred || flag.crisis_impasse || flag.reform_second_vote) && !flag.lessa_second_sitting_closed && ((chapter == 5 && turn >= 2) || chapter == 6 || chapter == 7)"
background: congress-gallery
portraits: [mertens, lessa, livia, belzens, vando, arturo, gaciarez]
openingCast: [lessa, mertens, livia]
---

⚙️ The second reading of the constitutional question, hosted in the promised sitting. Open from 5.2 when no package has passed and one of three things happened: the package was held at 4.1 (`pec_deferred`), the impasse crisis fired (`crisis_impasse`), or Lara promised Lessa a new vote in that crisis (`reform_second_vote`). Three ways through: the refiled motion (the promise), a second government package, or letting the file close. One vote per state is offered only here and only after `crisis_impasse`. A package passed here takes effect the next turn (`pec_due`, src/game/term.ts recordTermDecision). After "Back to the draft" on the vote screen this scene plays again from the top, so no option is `[once]`. Tone: tired, late; Lessa wants a result she can announce.

⚙️ Skeleton pass (chapter 5: what will you build or sell for the long run? Here the thing built is the rule the next election is counted by). People: Augusta Lessa wants her motion voted and keeps her signatures either way; Caio Mertens collects for the coalition and is tired of this file; Livia counts. Lucas Belzens and Vando Trembolo come up to the gallery when the count is on the table (D2), and Lucas can be spoken to alone when Lara has been decent to him before (D3: `bond.lucas` at two or more; he then holds back one of his bench's objections, `lucas_tempered`, felt in the count through the Capital Party's opinion of her). Earlier decisions answered for: the text filed or held at 4.1, the promise made to Lessa in the impasse, the Alliance's price at 3.3 (`ca_terms`). Who answers later: commencement the turn after a passed text (engine), the forum at 8.2 (`rival.lucas.charge = count` when one vote per state went on the paper), the epilogue (`pec_second_lapsed`). Compass: none of the options here carries a mark. The same clauses are unmarked at the drafting table of 4.1, and the default answers of this scene are the ones the calibrated counts take (see _COMPASS-COVERAGE.md).

## opening

The clerk has left a place beside the witness rail for the sponsors' papers. Lessa sets her folder there. Several pages have come loose from the binding. She finds the seat schedule by the pencilled initials down its margin.

> **Augusta Lessa:** "Most of these people were here for the first sitting. One had to catch the coach back to Ibicuí this morning. He asked me to stay for the count if there is one."

> `[if: flag.reform_second_vote]` **Augusta Lessa:** "The sponsors have refiled the schedule by state output for Senate seats. Today's paper leaves the presidential count and the rest of the constitution alone."

> `[if: !flag.reform_second_vote && flag.crisis_impasse]` **Caio Mertens:** "The clerk kept a sitting open for this. If you want a vote, we need to give him the exact text. The deputies keep asking which schedule they're coming in to vote on."

> `[if: !flag.reform_second_vote && !flag.crisis_impasse]` **Livia Harvan:** "The clerk brought back the text you held in February. He needs a decision on whether to put it on the order paper."

> `[if: flag.impasse_outcome == 7]` **Caio Mertens:** "The delegations threatened to challenge the regulations. The clerk has left their objections with the papers for this sitting."

> `[if: flag.impasse_outcome == 5]` **Livia Harvan:** "The proposed fund is in the papers. The governors still want to see who qualifies and when the first payments would be due."

1. **"Keep the promise and ask our bench to support the motion."** `[show if: flag.reform_second_vote]` `[flag: lessa_floor_position = support]` `[vote: term_lessa_return]` `→ outcome`
2. **"Open the government's text for a second reading."** `→ table`
3. **"Tell the sponsors the government is withdrawing its support."** `[show if: flag.reform_second_vote]` `[flag: lessa_second_sitting_closed = withdrawn]` `→ END`
   ↳ > **Augusta Lessa:** "I'll send your response with the sponsors' copy of the order paper."
4. **"Leave the file closed for this term."** `[show if: !flag.reform_second_vote]` `[flag: lessa_second_sitting_closed = lapsed]` `[flag: pec_second_lapsed = true]` `[lessa loyalty -1]` `→ END`
   ↳ > **Augusta Lessa:** "Then the next president inherits it, with my signatures attached."

⚙️ `pec_second_lapsed`: reader is the epilogue (one line).

## table | The Second Text

⚙️ Compass (mechanics-pec review, round 2, T35): nothing filed at this table carries a mark while it is being filed, because a mark applied here moves the benches' alignment between the count Livia gives and the vote (the measured route of the count then fails, tests/routes/pec-package.test.ts). The marks are applied when the recorded vote is filed (`record`, below).
⚙️ Hub: a shorter working copy. The seat page, state finance and local powers can be reopened; the powers clauses stay as filed at 4.1. One vote per state appears only after the impasse and only beside the current seat schedule. Exits: call the vote, or leave the table.

> **Caio Mertens:** "The pages we can reopen are seats, money and local powers. I've left the veto, the orders, religion and immunity where you put them in the first text."

> `[if: flag.personal_inquiry_source == 'department' && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Livia Harvan:** "The clerk asked me for the date we filed the immunity clause. I gave him the receipt from February."

> `[if: flag.personal_inquiry_source == 'department' && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Lara Vento:** "And the date Justice opened the file?"

> `[if: flag.personal_inquiry_source == 'department' && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Livia Harvan:** "He's got that one already. Both dates will be in the minutes if you call the vote."

> `[if: (flag.personal_inquiry_source == 'register' || flag.personal_inquiry_source == 'press') && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` **Livia Harvan:** "The committee's already asked for the payment records. Even if this passes today, we owe them an answer."

> `[if: flag.pec_religion == 'communion']` **Livia Harvan:** "The Communion is still named in the bill. Muul wants that read aloud before the division."

> `[if: flag.pec_religion == 'tabernacle']` **Livia Harvan:** "The Tabernacle clause is still there. The Archbishop asked for a copy this morning."

> `[if: flag.pec_religion == 'secular' && flag.faith_concession == 'curriculum']` **Livia Harvan:** "If your original text passes, the family hour will have to move outside the school day. I've told the head teachers to wait for the count."

> `[if: flag.pec_religion == 'secular' && flag.faith_concession != 'curriculum']` **Livia Harvan:** "The guarantee of a secular Republic is still in the text we filed."

1. **"Take up the seat schedule."** `→ seats`
2. **"Take up state finance."** `→ finance`
3. **"Take up local powers."** `→ authority`
4. **"Take up the Alliance's selection rule."** `[show if: flag.ca_terms == 'merit']` `→ service`
5. **"Consider one presidential vote for each state."** `[show if: flag.crisis_impasse && flag.pec_representation != 'population' && flag.pec_representation != 'output']` `→ count-read`
6. **"Speak to Lucas Belzens before the vote."** `[show if: flag.bond.lucas >= 2 && !flag.lucas_tempered && !flag.pec_electoral_proposed]` `→ lucas-word`
7. **"Call the vote on this text."** `[flag: pec_ready = true]` `[flag: pec_second_reading = true]` `[vote: term_pec]` `→ outcome`
8. **"Leave the table."** `→ opening`

## lucas-word | A Word in the Gallery

⚙️ D3 beat, offered only when the bond with Lucas Belzens stands at two or more (the state dinner at 3.2, the physician at 4.2). Lucas tempers one Capital Party objection: his bench will not be whipped against the government's text for what it does to the Treasury's receipts, so long as the presidential count stays as it is. He does it once, says why in one sentence that is not politics, and asks for nothing. Engine: no new rule. A constitutional vote already adds each bench's opinion of the President to its reading of the text (src/game/politics.ts CONSTITUTIONAL), so his word is written as the Capital Party's opinion rising; `lucas_tempered` records it for the forum and the epilogue. It does nothing against his red line. Personal detail: author and ChatGPT (the reason he gives is a placeholder about being dealt with straight, nothing about his life).

Lucas Belzens is standing at the back of the gallery, away from his own senators. He comes forward when you look at him. `[room: belzens]`

> **Lucas Belzens:** "You’ve been straight with me a couple of times now, Lara. So here’s what I can do. Leave the presidential count alone and I’ll let my senators vote as they please."

> **Lucas Belzens:** "I’d appreciate it if you kept that between us. I’ve got enough trouble with Trembolo back home."

1. **"Thank you. I'll remember who said it."** `[flag: lucas_tempered = true]` `[cp opinion +4]` `→ table`
   ↳ > **Lucas Belzens:** "Don't thank me in public. It would cost us both."
2. **"I'd rather win it without owing you."** `[flag: lucas_tempered = declined]` `→ table`
   ↳ > **Lucas Belzens:** "All right. I’ll tell them to vote against it."

## seats

⚙️ The seat page again. Choosing a schedule other than the current one takes one vote per state off the paper: the count is only offered beside equal seats.

> **Augusta Lessa:** "These are the same three proposals we had in February. I’d still sign either of the last two, whether you go by population or by what each state produces."

1. **"Keep the current distribution of Senate seats."** `[flag: pec_representation = equal]` `→ table`
2. **"Weight the Senate by population."** `[flag: pec_representation = population]` `[flag: pec_electoral_proposed = false]` `→ table`
   ↳ > **Caio Mertens:** "Odel and the Front are against, as before. Nothing I can offer them moves that."
3. **"Weight the Senate by GDP."** `[flag: pec_representation = output]` `[flag: pec_electoral_proposed = false]` `→ table`
   ↳ > **Caio Mertens:** "Odel and the Vanguard are against, as before. Nothing I can offer them moves that."

## finance

⚙️ State finance, as at the drafting table, in one line from Livia (Fontes is not in the gallery).

> **Livia Harvan:** "Fontes has kept the same figures. Retention leaves the federal Treasury with about 2.0 billion less each budget period. Protecting equalization commits about 1.0 billion over the same period."

1. **"Retain more receipts where they are raised."** `[flag: pec_finance = retention]` `→ table`
2. **"Protect equalization payments."** `[flag: pec_finance = equalization]` `→ table`
3. **"Keep the current rule."** `[flag: pec_finance = current]` `→ table`

## authority

⚙️ Local powers, as at the drafting table: who runs the eligible services. Livia speaks for the governors. State authority is what Tekoku asks for besides its money (it drains the National Front's meter, content/crises.json `nf_mobilization`).

> **Livia Harvan:** "All five governors wrote back in February. They would take the eligible services. If we share them instead, the handover will have to name who pays and which office people apply to."

1. **"Let states administer eligible services."** `[flag: pec_authority = state]` `→ table`
2. **"Share eligible services between the state and the federal office."** `[flag: pec_authority = shared]` `→ table`
3. **"Keep the current rule."** `[flag: pec_authority = federal]` `→ table`

## service

⚙️ The Alliance's clause is how its strong objection to one vote per state is bought: with the selection rule in the text the Alliance can be brought to the count.

> **Livia Harvan:** "Telves's rule puts senior appointments through competitive selection. If we include it, the Alliance has asked to see the rest of the text before it decides how to vote."

1. **"Include the selection rule for senior offices."** `[flag: pec_service = merit]` `→ table`
2. **"Keep the current rule."** `[flag: pec_service = current]` `→ table`

## count-read

⚙️ Before Lara includes one vote per state, Livia gives a state-by-state read in words: who would carry each state today. The lines are gated on the engine's read (`record.read.<region>`, `record.main_rival.<region>`, `record.states_leader`; src/game/election.ts electionRead, computed every turn from 5.2 and read again by her at 8.1). The point she must make: the rule that gives Tekoku parity also helps whoever is strong in three states, which is usually the National Front's candidate, and it lowers Ibicuí. Tone: a count, no figures.

> **Livia Harvan:** "One vote for each state. Five votes elect a president, and three of them win. Before you put it on paper, hear where the states stand today."

> `[if: flag.record.read.ibicui == 'ahead']` **Livia Harvan:** "Ibicuí is with you."

> `[if: flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is close. Lucas is the one to beat there."

> `[if: flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is close. Solano is the one to beat there."

> `[if: flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is Lucas's."

> `[if: flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is Solano's."

> `[if: flag.record.read.mognagna == 'ahead']` **Livia Harvan:** "Mognagna is with you."

> `[if: flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is close. Lucas is the one to beat there."

> `[if: flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is close. Solano is the one to beat there."

> `[if: flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is Lucas's."

> `[if: flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is Solano's."

> `[if: flag.record.read.tekoku == 'ahead']` **Livia Harvan:** "Tekoku is with you."

> `[if: flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is close. Lucas is the one to beat there."

> `[if: flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is close. Solano is the one to beat there."

> `[if: flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is Lucas's."

> `[if: flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is Solano's."

> `[if: flag.record.read.tapira == 'ahead']` **Livia Harvan:** "Tapira is with you."

> `[if: flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is close. Lucas is the one to beat there."

> `[if: flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is close. Solano is the one to beat there."

> `[if: flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is Lucas's."

> `[if: flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is Solano's."

> `[if: flag.record.read.ibira == 'ahead']` **Livia Harvan:** "Ibira is with you."

> `[if: flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is close. Lucas is the one to beat there."

> `[if: flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is close. Solano is the one to beat there."

> `[if: flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is Lucas's."

> `[if: flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is Solano's."

> **Livia Harvan:** "Ibicuí would count for a fifth instead of more than a third. Tekoku and Tapira would each count as much as Ibicuí."

> `[if: flag.record.states_leader == 'solano']` **Livia Harvan:** "Under this rule a candidate can win in three states without carrying the largest cities. If the polling holds, Solano has the states."

> `[if: flag.record.states_leader == 'lucas']` **Livia Harvan:** "Under this rule three states decide the election. If the polling holds, Lucas has the states."

> `[if: flag.record.states_leader == 'lara']` **Livia Harvan:** "Counted by states, you'd have enough today. These are estimates. A close state counts just as much as one you carry easily."

> `[if: flag.record.states_leader == 'none']` **Livia Harvan:** "Counted by states, nobody has three today. A state that moves could put any of you through."

→ count-capital

## count-capital

⚙️ Lucas Belzens and Vando Trembolo return because the count is on the table. Vando is for it (Tapira's weight doubles). Lucas states his red line himself: the Capital Party will not sign one vote per state. The Order and Progress Party will not either (Mertens). The Civic Alliance objects strongly and can be brought round through its selection rule. Politics only.

Two senators have come up to the gallery. Lucas Belzens stays standing. Vando Trembolo takes a seat. `[room: belzens vando arturo]`

> **Vando Trembolo:** "If it is on the paper, Tapira counts as much as Ibicuí. I said in February I could explain that at home. I still can."

> **Lucas Belzens:** "And I told you what my voters would make of that, Vando. Lara, even if you let us keep more of our taxes, I can’t get my party to agree to one vote per state."

> **Caio Mertens:** "Odel will not either. The count is the other half of his rule."

> `[if: flag.ca_terms == 'merit']` **Livia Harvan:** "The Alliance hates it, but it is not a rule for them. With their selection clause in the same text, Telves can be talked to."

> `[if: flag.ca_terms != 'merit']` **Livia Harvan:** "The Alliance hates it, and you have nothing of theirs in the text to hold them with."

1. **"Include one presidential vote for each state."** `[flag: pec_electoral_proposed = true]` `[flag: pec_representation = equal]` `[flag: rival.lucas.charge = count]` `→ table`
   ↳ > **Lucas Belzens:** "Then you will have my bench against you, and my answer in public."
2. **"Keep the current presidential count."** `[flag: pec_electoral_proposed = false]` `→ table`

## outcome

⚙️ The result, read by whoever counted it. After "Back to the draft" the scene ends here and replays from the top (`pec_redraft`).

`[if: flag.pec_redraft]` `→ END`

> `[if: flag.vote.term_lessa_return == 'passed']` **Caio Mertens:** "The motion carried. The clerk has the seat schedule for registration."

> `[if: flag.vote.term_lessa_return == 'failed']` **Augusta Lessa:** "It went to the floor. The votes weren't there. Give our sponsors the division list."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_religion == 'communion']` **Livia Harvan:** "The clerk wants to know who speaks for the Communion at Education. I'll ask the Archbishop to send a name."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_religion == 'tabernacle']` **Livia Harvan:** "Baal's people just asked for next year's Senate calendar. They're choosing a preacher for opening day."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_religion == 'secular']` **Livia Harvan:** "Education wants the exact wording of the guarantee. The heads have to send the timetable to the printers."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'failed' && (flag.pec_religion == 'communion' || flag.pec_religion == 'tabernacle')]` **Livia Harvan:** "I'll ring both offices. Whoever leads the service next year will still need an invitation."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed']` **Caio Mertens:** "The package carried on second reading. The clerk has it for registration."

`[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.personal_inquiry_source && (flag.pec_immunity == 'president' || flag.pec_immunity == 'both')]` The clerk writes the result in the margin. He leaves the original filing date at the top of the page.

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_electoral_proposed]` **Livia Harvan:** "Once the package takes effect, the next election counts states. The commission has the text it will have to apply."

> `[if: flag.pec_second_reading && flag.vote.term_pec != 'passed']` **Caio Mertens:** "It fell short. The clerk has closed the sitting."

⚙️ Commencement, said in the sitting that passed the text (review round 2, B52, T10, T19: a text passed here takes effect next turn and used to be acknowledged by nobody until election night). The same blocks as the `result` beat of `term-pec-vote` (4.1): Livia names what commences next month, the clerk reads the seats, Livia says aloud what the schedule does to each bench, a governor telephones, and the safeguard is decided. Keep the two files in step. Then Lucas Belzens, one line on every route, read from the charge he will bring to the forum (`rival.lucas.charge`): politics only (D10: nothing personal is added).

> `[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed')]` **Livia Harvan:** "It is in force from the first of next month. I'll say what changes, so that nobody hears it first from a newspaper."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` **Senate clerk:** "Ibicuí thirty-five. Mognagna twenty-five. Tekoku eighteen. Tapira eleven. Ibira eleven."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` **Livia Harvan:** "By bench: the Movement gains three seats and the Capital Party loses three. Faith and Family loses one, and the independents gain one. Once the schedule takes effect, those are the benches the clerk will count."

> `[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` **Senate clerk:** "Ibicuí forty-eight. Tapira twenty. Tekoku nineteen. Mognagna nine. Ibira four."

> `[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` **Livia Harvan:** "By bench: the Alliance gains three seats, the Capital Party two, Odel's party one, the independents one. The Movement loses three, Faith and Family two, the Vanguard two. Once the schedule takes effect, those are the benches the clerk will count."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_electoral_proposed]` **Livia Harvan:** "And the count: five states, one vote each, three to win. Ibicuí weighs a fifth where it weighed more than a third."

> `[if: flag.rival.lucas.charge == 'count']` **Lucas Belzens:** "I hope you’re ready to explain the new count in October, Lara. I’ll be asking you about it at the debate."

> `[if: flag.rival.lucas.charge == 'seats']` **Lucas Belzens:** "My party will speak about these seats until the election. Today I only came to hear the number read."

> `[if: flag.rival.lucas.charge == 'taxes' || flag.rival.lucas.charge == 'arrears']` **Lucas Belzens:** "I can live with the seats. I still want to know how the Treasury’s going to pay for this. Good evening, Madam President."

> `[if: !flag.rival.lucas.charge || flag.rival.lucas.charge == 'none']` **Lucas Belzens:** "The Capital Party will read the registered text before it says anything. Good evening, Madam President."

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'population']` **Arturo Trembolo:** "Madam President, I am on the clerk's telephone. Tapira has twenty senators tonight and will have eleven next month. The federal money for our roads was decided by those twenty. I want to know who decides it now."

> `[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_representation == 'output')]` **Marcia Gaciarez:** "Madam President, I am on the clerk's telephone. Ibira will have four senators. We cannot sit on all the committees. Tell me what happens to the transfers when nobody from Ibira is in the room." `[room: gaciarez]`

`[if: flag.vote.term_lessa_return == 'passed' || (flag.pec_second_reading && flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))]` `→ safeguard`

→ record

## safeguard

⚙️ A seat schedule passed here takes effect next turn. The same one decision as at the 4.1 sitting is offered now, to the governor who has just asked: transfer safeguards in the regulations (`transfer_safeguard`), or the schedule as written.

> `[if: flag.pec_second_reading && flag.vote.term_pec == 'passed' && flag.pec_finance == 'equalization']` **Livia Harvan:** "The governor can point to the equalization clause when Treasury issues the payments. A regulation would give the district offices the same instruction in writing."

> `[if: !flag.pec_second_reading || flag.vote.term_pec != 'passed' || flag.pec_finance != 'equalization']` **Livia Harvan:** "Treasury can write a safeguard for each state losing seats. Without it, the next transfer estimate will follow the new schedule."

1. **"Write transfer safeguards into the regulations."** `[cost: 1 IPI]` `[flag: transfer_safeguard = true]` `→ record`
   ↳ The clerk asks Treasury to send the revised instructions to the governors before it prepares the next transfer sheet.
2. **"Apply the schedule as written."** `[flag: transfer_safeguard = false]` `→ record`
   ↳ The clerk marks the schedule for Treasury with no additional transfer regulation.

## record

⚙️ The sitting closes on the recorded vote (`lessa_second_sitting_closed = voted`): the constitutional question is not reopened in this term.
⚙️ Compass (T35, balance pass of 2 December): the second text marks Lara here, after the vote, so the benches vote on the alignment Livia counted. The same marks as the drafting table and the same once-per-area rule (`pec_marked.<area>`): an area already marked at 4.1 is not marked again; seats by output -1 WELF, state authority -1 STRUCT, retention -1 STRUCT, equalization +1 WELF, the selection rule -1 STRUCT, and one vote per state -1 STRUCT (`pec_marked.count`). Direction is what she filed, whether or not it carried.

1. **"File the recorded vote."** `[flag: lessa_second_sitting_closed = voted]` `[if: flag.pec_second_reading && !flag.pec_marked.seats && flag.pec_representation == 'output']` `[-1 WELF]` `[flag: pec_marked.seats = true]` `[if: flag.pec_second_reading && !flag.pec_marked.authority && flag.pec_authority == 'state']` `[-1 STRUCT]` `[flag: pec_marked.authority = true]` `[if: flag.pec_second_reading && !flag.pec_marked.finance && flag.pec_finance == 'retention']` `[-1 STRUCT]` `[flag: pec_marked.finance = true]` `[if: flag.pec_second_reading && !flag.pec_marked.finance && flag.pec_finance == 'equalization']` `[+1 WELF]` `[flag: pec_marked.finance = true]` `[if: flag.pec_second_reading && !flag.pec_marked.service && flag.pec_service == 'merit']` `[-1 STRUCT]` `[flag: pec_marked.service = true]` `[if: flag.pec_second_reading && !flag.pec_marked.count && flag.pec_electoral_proposed]` `[-1 STRUCT]` `[flag: pec_marked.count = true]`

→ END
