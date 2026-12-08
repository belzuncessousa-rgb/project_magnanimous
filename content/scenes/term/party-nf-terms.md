---
id: party-nf-terms
title: Daur's List
kind: conditional
location: capital
token: congress
required: false
when: "(flag.nf_channel == 'open' || flag.nf_channel == 'tekoku') && opinion.nf >= 0 && !flag.tekoku_external_jurisdiction && !flag.nf_pact"
portraits: [daur, mertens]
background: president-office
chapter: 6
turn: 3
---

⚙️ What an alliance with the National Front costs (nationalism dossier N3; merged plan 6.3). The palace, the last sitting week of the year. Henrick Daur, the Front's bench leader, comes with a typed list; Edvar Solano is absent on purpose, so that nothing agreed here has his face on it, and Mertens is dry about that. The Front offers its twelve senators for the rest of the term and a quieter campaign from its harder speakers. One item buys the pact. Daur blames the inside (the capital, the parties, the ministries) where Solano blames the outside; his list mixes clauses that are reasonable and clauses that are not. Tone: transactional, uncomfortable. It appears only for a president who opened a channel to the Front at 3.2 or 3.3 (`nf_channel` = open / tekoku) and has not since lost its good opinion.
⚙️ Earlier decisions answered for: the meeting in Atiaiaba (`nf_channel`); the Guard disbanded at 1.2 (`jaguars_defunded`: the Front wants it back); the benches' list of 6.2 (`bench_debts`: Daur says in one line whether the Front was paid); and Kaval's answer on the curriculum (`curriculum_answer`): if she made Lara withdraw a pulpit's hour, no party gets the syllabus either and the item is hidden; if the hour stood and she left, Daur treats the classroom as already open.
⚙️ Decision: `nf_pact` = tekoku / defense / curriculum, or `nf_channel = declined`. Paid in cash here, never from allocation room (the final case is signed). Who answers for it: the coalition count at the nomination and the election (`nf_pact`), the mobilization meter, Solano in the green room at 8.2, the barracks meter for the defence pact (`jaguars_restored`), and Helena Kaval for the syllabus, in whichever of her scenes comes next (`term-late-services` at 7.2). Compass: the Tekoku port +1 IDEN; defence and the Guard +1 FORCE; the syllabus +1 IDEN. The first option leaves the list unanswered: the Front stays in opposition and nothing breaks. The scene's window closes with chapter 6, so Daur says the page is offered once (review round 2, B60: his earlier line promised "the same page in March", which no scene delivers).

⚙️ Nominee (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who it is). The third clause is "a commission my party names", and the commission has a chair: slot `nominee_nf_commission` (PLACEHOLDER). `asked.nominee_nf_commission`; `nominee.nf_commission` = accepted (the syllabus clause as written; the commission sits now, under the Front's chair) / other_name (the clause with another chair: the Front's opinion rises by one instead of two) / refused (after asking, no clause at all). The other two clauses name no person and leave it unset. Readers: Mertens at the record review (7.1), Helena Kaval at 7.2, the epilogue.

## opening

Henrick Daur puts one typed page on your desk, squares it with two fingers, and sits down without being asked.

> **Caio Mertens:** "Senator Solano sends his regrets. He has a photographer following him around Tekoku today. He wanted to be quite sure people knew where he was."

> **Henrick Daur:** "Edvar can talk about Zharan in the squares. I've brought you three things your own ministers could do here. Give me one clause and I can take an agreement to our twelve senators. I'll ask the speakers who travel with us to give you some room as well."

> `[if: flag.bench_debts == 'honoured' && flag.bench_debt.nf]` **Henrick Daur:** "You paid what you owed my bench in September. That is why I came in person."

> `[if: flag.bench_debts == 'broken' && flag.bench_debt.nf]` **Henrick Daur:** "You closed the last list with our road on it. This time my bench wants the clause in writing before it takes a position."

> `[if: flag.nf_channel == 'tekoku']` **Henrick Daur:** "In Atiaiaba you spoke about Tekoku as if it mattered to you. The first clause is the test of that."

→ list

## list | The List

> **Henrick Daur:** "First, put money into the Tekoku port and survey a second channel. I want to know what it would take to run trade without depending on the Strait."

> `[if: flag.jaguars_defunded && !flag.jaguars_restored]` **Henrick Daur:** "Second, put back the money for the Guard and authorize Defense to restore it."

> `[if: flag.curriculum_answer != 'withdrawn']` **Henrick Daur:** "Third, give a commission named by my party the national history syllabus. Education can sign it when the commission has written it."

> `[if: flag.curriculum_answer == 'kept']` **Henrick Daur:** "You've already found an hour a week for a pastor. Surely you can let us have a say in what children learn about their own country."

> `[if: flag.faith_concession == 'curriculum' && !flag.curriculum_answer && !flag.kaval_resigned]` **Caio Mertens:** "Baal has already asked her to put his text in the basic schools. If you take this too, Kaval will have a pastor asking for part of her timetable and a party asking for the history course. She still has to answer for what gets taught."

> `[if: flag.curriculum_answer == 'voluntary']` **Caio Mertens:** "Kaval offered Baal a room after class time. Giving Daur the syllabus would put his commission in the classroom itself."

> `[if: !flag.curriculum_answer && !flag.kaval_resigned && flag.faith_concession != 'curriculum']` **Caio Mertens:** "Once the commission chooses the chapters, Kaval will have to send its book to every school. I'd speak to her before you put that on paper."

1. **"Leave the page with Caio. You'll have my answer before the conventions."** `→ END`
   ↳ > **Henrick Daur:** "The page is offered once, Madam President. After the conventions my benches answer to Edvar and not to me."
   ↳ > **Caio Mertens:** "He means it. There is no second sitting for this list."
2. **"The port, and the survey of the second channel."** `[cost: 12 FC]` `[flag: nf_pact = tekoku]` `[flag: nf_course += 1]` `[+1 IDEN]` `[nf opinion_rv +2]` `[approval_rv +3 @ tekoku]` `[cp opinion_rv -1]` `→ pact`
   ↳ > **Caio Mertens:** "12.0 from the Treasury, outside the case Fontes just closed. The port can price the works. The survey will tell us whether the channel is usable."
3. **"Defense, and the Guard restored."** `[show if: flag.jaguars_defunded && !flag.jaguars_restored]` `[cost: 6 FC]` `[flag: nf_pact = defense]` `[flag: jaguars_restored = true]` `[+1 FORCE]` `[nf opinion_rv +2]` `[armed_forces opinion_rv +2]` `[approval_rv +2 @ tekoku]` `[cv opinion_rv -1]` `→ pact`
   ↳ > **Henrick Daur:** "6.0 and a decree. The halberds were in a museum store. I had somebody check."
4. **"The syllabus. Your commission, my minister's signature."** `[show if: flag.curriculum_answer != 'withdrawn']` `[flag: nf_pact = curriculum]` `[flag: nominee.nf_commission = accepted]` `[flag: nf_course -= 1]` `[+1 IDEN]` `[nf opinion_rv +2]` `[approval_rv +2 @ tekoku]` `[approval_rv -1 @ ibira, mognagna]` `[amanda loyalty -1]` `→ pact`
   ↳ > **Caio Mertens:** "Tell Education before Daur publishes the clause. The minister will be the one asked to sign what his commission writes."
5. **"No clause. The Front votes as it likes, and so do I."** `[flag: nf_channel = declined]` `[nf opinion -1]` `[if: flag.asked.nominee_nf_commission]` `[flag: nominee.nf_commission = refused]` `→ END`
   ↳ > **Henrick Daur:** "Then Edvar was right not to come. I will tell him you were courteous."
6. **"Who would chair that commission, Senator?"** `[show if: flag.curriculum_answer != 'withdrawn']` `[once]` `[flag: asked.nominee_nf_commission = true]` `→ list`
   ↳ > **Henrick Daur:** "Tomás Veiga. He wrote the school history I learned from. My father left school at twelve and learned to read properly doing the questions at the back with me."
   ↳ > **Henrick Daur:** "The chair decides which chapters the commission writes first, and signs the syllabus before your minister does."
   ↳ > **Caio Mertens:** "I had that book too. Mine ended the year before the disappearances. Veiga put out three more editions and never added a chapter. I'd ask him where he intends to stop this time."
7. **"The syllabus, and your commission. Under another chair."** `[show if: flag.asked.nominee_nf_commission && flag.curriculum_answer != 'withdrawn']` `[flag: nf_pact = curriculum]` `[flag: nominee.nf_commission = other_name]` `[flag: nf_course -= 1]` `[+1 IDEN]` `[nf opinion_rv +1]` `[approval_rv +2 @ tekoku]` `[approval_rv -1 @ ibira, mognagna]` `[amanda loyalty -1]` `→ pact`
   ↳ > **Henrick Daur:** "I'll tell Edvar the party keeps the commission and owes you another name for its chair."
   ↳ > **Caio Mertens:** "Education will still have to sign the commission's syllabus. I'll take that to the minister today."

## pact

Daur initials the clause, turns the page for you to do the same, and folds it into his jacket.

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The National Front's coalition price: Education first, Defense as its fallback (it already holds Intelligence through Darian Kesht). Slots `nominee_nf_education`, `nominee_nf_defense` (PLACEHOLDERS). Written here, with the pact (`ask.nf`, `ask.nf.fallback`). Education collides with the Alliance and Faith and Family; Defense collides with the Vanguard. If the Front gets neither chair at 8.1 the pact is withdrawn (`nf_pact = false`, the old value kept in `nf_pact_withdrawn`).

> `[flag: ask.nf = education]` `[flag: ask.nf.fallback = defense]` **Henrick Daur:** "There is another line for the election. In the next cabinet my party asks Education, and if Education is spoken for, Defense."

> **Henrick Daur:** "I'll put the agreement to our twelve on Monday. Next time you have a bill, send me the text before you count us in."

1. **"Twelve votes, then."** `→ END`
2. **"Who would the Front send to the cabinet?"** `[once]` `[flag: asked.nominee_nf_education = true]` `[flag: asked.nominee_nf_defense = true]` `→ pact`
   ↳ > **Henrick Daur:** "Ana Vilas for Education. She's run a teachers' college in Tekoku for twelve years. Ask the students who arrived without the money for their books. And for Defense, Captain Bento Prado, retired. He got the survivors' pensions paid before the barracks where he served closed."
   ↳ > **Caio Mertens:** "Vilas signed Daur's petition to give the party a say in the history course. Prado used to answer to General Cazal. I'd like to hear from him when he last disagreed with the general."

→ END
