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
⚙️ IDEAS for `nominee_nf_commission` (suggestions, not decisions). (a) Edgar Monsoon (`monsoon`), owner of the Kunasai Clarion: the man whose paper writes Lara's history every morning would write the schools'; he would print the chapters in the Clarion first. (b) A historian who wrote the school primer of the military years, which ties the clause to the files and the Families (`files_petition`, `delmar`). (c) Henrick Daur himself (`daur`). Hesitation: Helena Kaval's red line is a party writing the curriculum (`curriculum_answer`), and the chair decides which chapters are removed.

## opening

Henrick Daur puts one typed page on your desk, squares it with two fingers, and sits down without being asked.

> **Caio Mertens:** "Senator Solano sends his regrets. He is in Tekoku, being photographed not being here."

> **Henrick Daur:** "Edvar speaks to the squares. I speak to governments. Twelve senators, Madam President, for every vote you have left, and a campaign in which our speakers talk about Zharan and the Federation and not about you. One clause from this page buys it. You may choose which."

> `[if: flag.bench_debts == 'honoured' && flag.bench_debt.nf]` **Henrick Daur:** "You paid what you owed my bench in September. That is why I came in person."

> `[if: flag.bench_debts == 'broken' && flag.bench_debt.nf]` **Henrick Daur:** "You owed my bench a road and did not pay. So this time the clause is delivered before the votes are."

> `[if: flag.nf_channel == 'tekoku']` **Henrick Daur:** "In Atiaiaba you spoke about Tekoku as if it mattered to you. The first clause is the test of that."

→ list

## list | The List

> **Henrick Daur:** "One. The Tekoku port enlarged, and a second channel surveyed so that our trade does not depend on the Strait. Two. The Defense budget, and the Guard that was disbanded, restored. Three. A national history syllabus, written by a commission my party names."

> `[if: flag.curriculum_answer == 'kept']` **Henrick Daur:** "On the third: your schools already give an hour to a pastor. A chapter for the nation is a smaller thing."

> **Caio Mertens:** "The first costs money. The second costs money and an argument with the Vanguard. The third costs nothing today, and Helena Kaval."

1. **"Leave the page with Caio. You'll have my answer before the conventions."** `→ END`
   ↳ > **Henrick Daur:** "The page is offered once, Madam President. After the conventions my benches answer to Edvar and not to me."
   ↳ > **Caio Mertens:** "He means it. There is no second sitting for this list."
2. **"The port, and the survey of the second channel."** `[cost: 12 FC]` `[flag: nf_pact = tekoku]` `[flag: nf_course += 1]` `[+1 IDEN]` `[nf opinion_rv +2]` `[approval_rv +3 @ tekoku]` `[cp opinion_rv -1]` `→ pact`
   ↳ > **Caio Mertens:** "12.0 from the Treasury, outside the case Fontes just closed. He will telephone you. Let him."
3. **"Defense, and the Guard restored."** `[show if: flag.jaguars_defunded && !flag.jaguars_restored]` `[cost: 6 FC]` `[flag: nf_pact = defense]` `[flag: jaguars_restored = true]` `[+1 FORCE]` `[nf opinion_rv +2]` `[armed_forces opinion_rv +2]` `[approval_rv +2 @ tekoku]` `[cv opinion_rv -1]` `→ pact`
   ↳ > **Henrick Daur:** "6.0 and a decree. The halberds were in a museum store. I had somebody check."
4. **"The syllabus. Your commission, my minister's signature."** `[show if: flag.curriculum_answer != 'withdrawn']` `[flag: nf_pact = curriculum]` `[flag: nominee.nf_commission = accepted]` `[flag: nf_course -= 1]` `[+1 IDEN]` `[nf opinion_rv +2]` `[approval_rv +2 @ tekoku]` `[approval_rv -1 @ ibira, mognagna]` `[amanda loyalty -1]` `→ pact`
   ↳ > **Caio Mertens:** "Then tell Helena yourself, and soon. She should not learn it from his press office."
5. **"No clause. The Front votes as it likes, and so do I."** `[flag: nf_channel = declined]` `[nf opinion -1]` `[if: flag.asked.nominee_nf_commission]` `[flag: nominee.nf_commission = refused]` `→ END`
   ↳ > **Henrick Daur:** "Then Edvar was right not to come. I will tell him you were courteous."
6. **"Who would chair that commission, Senator?"** `[show if: flag.curriculum_answer != 'withdrawn']` `[once]` `[flag: asked.nominee_nf_commission = true]` `→ list`
   ↳ > **Henrick Daur:** "The name is on the back of the page. My party chose it and vouches for it."
   ↳ > **Henrick Daur:** "The chair decides which chapters the commission writes first, and signs the syllabus before your minister does."
   ↳ > **Caio Mertens:** "I have a reservation about that name. Hear it before you initial anything."
7. **"The syllabus, and your commission. Under another chair."** `[show if: flag.asked.nominee_nf_commission && flag.curriculum_answer != 'withdrawn']` `[flag: nf_pact = curriculum]` `[flag: nominee.nf_commission = other_name]` `[flag: nf_course -= 1]` `[+1 IDEN]` `[nf opinion_rv +1]` `[approval_rv +2 @ tekoku]` `[approval_rv -1 @ ibira, mognagna]` `[amanda loyalty -1]` `→ pact`
   ↳ > **Henrick Daur:** "Edvar will be told that you struck out the name and signed the clause. He will decide which of the two he minds."
   ↳ > **Caio Mertens:** "Then tell Helena yourself, and soon. The chair is not the part she will mind."

## pact

Daur initials the clause, turns the page for you to do the same, and folds it into his jacket.

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The National Front's coalition price: Education first, Defense as its fallback (it already holds Intelligence through Darian Kesht). Slots `nominee_nf_education`, `nominee_nf_defense` (PLACEHOLDERS). Written here, with the pact (`ask.nf`, `ask.nf.fallback`). Education collides with the Alliance and Faith and Family; Defense collides with the Vanguard. If the Front gets neither chair at 8.1 the pact is withdrawn (`nf_pact = false`, the old value kept in `nf_pact_withdrawn`).
⚙️ IDEAS for `nominee_nf_education` and `nominee_nf_defense` (suggestions for the author and ChatGPT, not decisions). Education: (a) the chair of the history commission (`nominee_nf_commission`), promoted from the syllabus to the ministry; (b) a rector from Tekoku who answers for the transition there (`region-tekoku-transition`). Defense: (a) Henrick Daur himself (`daur`); (b) a retired general close to Ernesto Cazal (`cazal`), who answers for the Guard and the files (`jaguars_restored`, `files_petition`). Hesitation: Education is Kaval's red line again; Defense for the Front, beside Intelligence, gives one party both security chairs.

> `[flag: ask.nf = education]` `[flag: ask.nf.fallback = defense]` **Henrick Daur:** "A paper for the run has one more line. We hold Intelligence already. In the next cabinet my party asks Education, and if Education is spoken for, Defense."

> **Henrick Daur:** "Twelve votes, from Monday. We will not be friends. We will be punctual."

1. **"Twelve votes, then."** `→ END`
2. **"Who would the Front send to the cabinet?"** `[once]` `[flag: asked.nominee_nf_education = true]` `[flag: asked.nominee_nf_defense = true]` `→ pact`
   ↳ > **Henrick Daur:** "There is a name for each chair. My party chose them and vouches for both."
   ↳ > **Caio Mertens:** "I have a reservation about each, and they are not the same reservation."

→ END
