---
id: term-record-review
title: "What We Can Stand On"
kind: briefing
location: capital
token: palace
chief_of_staff: true
required: true
scheduled: true
background: president-office
portraits: [mertens, livia, fontes, amanda, keln, muul, telves]
chapter: 7
turn: 1
---

⚙️ Chapter 7's main meeting and its question: what can you stand on? (pacing dossier `term-record-review`; representation dossier `party-benches-late`; economy-state `econ-wage-floor`; corruption `press-ledger-question`; draft 2 D "7.1".) One evening, four sections: what the record supports, what the campaign stands on, who stands with us (a hub of at most two conversations), and the Ledger's call when a paper the government does not control exists. Mertens wants a short list and is tired of collecting. Livia wants the party to hear it first and counts states. Fontes says what is unpaid. Amanda writes it down, when she is still here (`amanda_status`). Tone: tired, frank, a little proud; nobody makes a speech. No figures.
⚙️ Earlier decisions answered for here, each by the person who lived with it: the programmes funded at the green cases (Dara's clinics, Kaval's schools), the Great Projects (Marne), the constitutional package and the tax law (Livia), the arrears (Fontes), the cartel line (Kesht's note read by Livia), the Avros affair (Mertens), the market measures the Popular Movement counts against her (`pm_market.*`: the nomination risk, one turn before the delegates answer at 8.1). Later scenes that answer for this one: `term-nomination` (8.1: the Vanguard's invitation reads `cv_price` and `coalition_offer.cv`), `party-fff-endorsement` (8.2), `term-campaign` and `term-final-address` (8.2: `record_focus`), `term-last-interview` (the honest line), `term-case` and `term-hearing-finding` (the Ledger's story), `term-epilogue`.

## opening

It is past eight. The lamps are on in the office and somebody has sent up sandwiches nobody ordered. Caio Mertens has taken the chair by the window. Alexander Fontes has a single sheet in front of him, face down.

> **Livia Harvan:** "Ten months to the count. Tonight we decide what we say we did. I'd like the party to hear it from us before it hears it from the Clarion."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda Troes sits at the end of the table with the notebook she has kept since the first night.

`[if: flag.amanda_status == 'moved_on']` The chair at the end of the table is empty. Amanda Troes is on the speaker telephone from her new office. A clerk from the secretariat takes the notes.

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged']` The chair at the end of the table is empty. A clerk from the secretariat takes the notes. He asks how to spell Fontes.

> **Caio Mertens:** "A short list, Lara. People remember three things. If we give them nine they remember the one that went wrong."

→ record

## record | What the Record Supports

⚙️ One line per thing the state of the game supports, and only then. Each is said by the person who would have to defend it in public. A government that did little hears a short list, and Mertens says so. Read: `initiative.*`, `project1_operating` / `project2_operating`, `pec_passed`, `tax_reformed`, `arrears`, `crisis_avros`, `record.cartels`, `record.social`, `record.abroad` (engine, src/game/record.ts).

> `[if: flag.initiative.public_health]` **Livia Harvan:** "Dara's clinics kept their longer hours. That is a thing a person can check on her own street."

> `[if: flag.initiative.basic_education]` **Livia Harvan:** "Kaval filled the teaching posts in the interior. The teachers are still there."

> `[if: flag.initiative.transfers]` **Caio Mertens:** "The transfers reached the families every month. The Archbishop counts plates. He says the count went down."

> `[if: flag.project1_operating || flag.project2_operating]` **Livia Harvan:** "Marne has works that are open. People use them."

> `[if: !flag.project1_operating && !flag.project2_operating && (flag.project1_awarded || flag.project2_awarded)]` **Livia Harvan:** "Marne has a site and a schedule. Nothing a voter can walk into yet."

> `[if: flag.pec_passed]` **Livia Harvan:** "The constitutional package is law. The states that lost by it will campaign on that."

> `[if: flag.tax_reformed]` **Alexander Fontes:** "The tax law is in force and collecting. I can defend what it raised."

⚙️ A big state's money (state-economy specialist, 3 December). Where the state owns and provides, far more passes through the Treasury every turn and no more is left to spend (`public_turnover`, whole billions a turn, written at every turn start from `publicTurnover` in src/core/control.ts; the measured state line stands near 120 here, the middle road under 20, the market and quiet lines at 0). The ledger's slip shows the larger sum; this is the one place where somebody says in plain words why it is not money. Livia asks as the campaign would; Fontes answers as the Treasury.

> `[if: flag.public_turnover >= 50]` **Livia Harvan:** "One thing the Clarion will ask. The Treasury takes in far more than it did when we came. People will want to know where it went."

> `[if: flag.public_turnover >= 50]` **Alexander Fontes:** "It went out again in the same month. The fares of a public company come in, and its wages and its repairs go out. The takings of everything the state runs come in, and the payroll of everything the state runs goes out. A state through which more money passes has more people on its payroll. It does not have more to spend. What is left at the end of the month is what I have always shown you, and it is no larger."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "And this sheet. Suppliers we have not paid. Lucas Belzens has the same sheet, because the suppliers sent it to him."

> `[if: flag.record.social == 'deteriorated']` **Caio Mertens:** "In some states people live worse than when we came in. Solano will say it in every one of them."

> `[if: flag.record.cartels == 'dominance']` **Livia Harvan:** "Kesht's note is one line. The river is quiet because somebody else keeps it quiet. We cannot campaign on that."

> `[if: flag.record.cartels == 'war']` **Livia Harvan:** "Kesht's note says the river is not settled. Voss's people are still on it."

> `[if: flag.crisis_avros]` **Caio Mertens:** "And Avros. Whatever we say about clean government, somebody will answer with his name."

> `[if: !flag.initiative.public_health && !flag.initiative.basic_education && !flag.initiative.transfers && !flag.project1_operating && !flag.project2_operating && !flag.pec_passed && !flag.tax_reformed]` **Caio Mertens:** "It is a short list. We kept the lights on and paid what we could."

⚙️ The nomination risk for a market president (endings dossier review, point 2; election rule R9): named here, one turn before the delegates answer. Mertens collects for the Movement and knows its delegates by name. The Capital Party's interest is the other half of the same fact. Gate: any `pm_market.*` and the Movement's opinion below a safe margin.

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Caio Mertens:** "Before you ask the Movement for its nomination in September. Its delegates have counted what you signed with the other side of the chamber: the tax law, the clauses. They may not send your name."

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Livia Harvan:** "The Capital Party has counted the same things. If our own delegates refuse you, theirs may not."

→ stand

## stand | What the Campaign Stands On

⚙️ The one decision of the chapter: `record_focus` = services / works / reforms / honest / undecided. It changes no index. It is what the campaign aide opens with at 8.2, which paragraph the last address offers first, and what the interviewer asks about. "I haven't decided" is a complete answer and keeps every option at the nomination. Options that the record cannot support are hidden.

> **Livia Harvan:** "So. What do we stand on?"

1. **"Leave it open. I haven't decided whether I'm standing."** `[flag: record_focus = undecided]`
   ↳ > **Livia Harvan:** "Then I'll prepare both diaries. Tell me before the conference does."
2. **"The services. What stayed open."** `[show if: flag.initiative.public_health || flag.initiative.basic_education || flag.initiative.transfers]` `[flag: record_focus = services]` `[pm opinion +1]`
   ↳ > **Caio Mertens:** "The Movement will like that. It is what they joined for."
3. **"What we built."** `[show if: flag.project1_operating || flag.project2_operating || flag.project1_awarded || flag.project2_awarded]` `[flag: record_focus = works]`
   ↳ > `[if: flag.project1_operating || flag.project2_operating]` **Livia Harvan:** "Then Marne travels with you."
   ↳ > `[if: !flag.project1_operating && !flag.project2_operating]` **Livia Harvan:** "Then we are asking people to vote for a site that is not open yet."
4. **"The reforms. The rules we changed."** `[show if: flag.pec_passed || flag.tax_reformed]` `[flag: record_focus = reforms]`
   ↳ > **Alexander Fontes:** "Then somebody has to explain them in one sentence."
5. **"We say what we didn't finish, before they say it for us."** `[flag: record_focus = honest]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "It costs something tonight. It may be worth something in October."
   ↳ `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda writes the sentence down as you said it.

→ benches

## benches | Who Stands With Us

⚙️ The stock-take of the benches (representation dossier), told by Mertens from his notes: one line each for what a bench got and whether it remembers. Then a hub: Lara may speak to at most two leaders tonight (`benches_asked`), and each conversation ends in `coalition_offer.<party>` = accepted / declined. Any accepted offer is one entry of the coalition count (engine, already built). Leaving without calling anyone is a complete answer. Read: `bench_debts` (6.2), `cv_price` (Marco's platform ask at 6.3), `labor_compact`, `ca_terms`, `fff_negotiating_relationship`, `nf_pact`, `record.main_rival`.

> **Caio Mertens:** "Then the benches. I have been round them all."

> `[if: flag.bench_debts == 'honoured']` **Caio Mertens:** "Odel Harvan's people were paid what they were promised. They remember it."

⚙️ Nominees who come back here (author, 2 December 2026), one line each from Mertens' notes, by office and not by name (the slots are PLACEHOLDERS): `nominee_opp_works` at the regional works secretariat (`nominee.opp_works`), `nominee_opp_health` at Health (`nominee.opp_health`), `nominee_nf_commission` in the chair of the Front's history commission (`nominee.nf_commission`).

> `[if: flag.opp_ministry_honoured && flag.nominee.opp_works != 'other_name']` **Caio Mertens:** "Rui Saldan has run regional works since September. He makes the engineers sign the waiting list as well as the work orders. Three mayors brought copies to Odel's office last week."

> `[if: flag.opp_ministry_honoured && flag.nominee.opp_works == 'other_name']` **Caio Mertens:** "And the regional works secretariat has been the OPP's since September, under the second name Odel sent. He mentions the secretariat in every speech, and the first name in none."

> `[if: flag.ask.opp]` **Caio Mertens:** "And Odel was promised a chair in the next cabinet: Justice, or failing that Intelligence. It is in his diary with the date of the filing beside it."

> `[if: flag.nominee.opp_health == 'accepted']` **Caio Mertens:** "Dr. Valim has had Health since Owin Dara left. Odel let him use the party office for his first district interviews. The next lot are at the ministry. The doctor asked for a room with a door he could shut."

> `[if: flag.nominee.opp_health == 'other_name']` **Caio Mertens:** "Health went to the OPP's second doctor when Owin Dara left. Odel counts the chair as his, a little less loudly."

> `[if: flag.bench_debts == 'renegotiated']` **Caio Mertens:** "Odel Harvan's people took less than they were promised and signed for it. They will not campaign against us. They will not campaign for us either."

> `[if: flag.bench_debts == 'broken']` **Caio Mertens:** "Odel Harvan's people were promised things in the budget that never arrived. They will not take a promise from this office again."

⚙️ Side-demands of 4.1 (`party-benches-rooms`), settled at 6.2: one line for each promise kept (`side_kept.<party>.<id>`) and one for each kind of promise broken (`side_broken.<party>`). These stand in for a general read-out: Mertens names only what was promised and what became of it.

> `[if: flag.side_kept.opp.works]` **Caio Mertens:** "Odel's districts got their works in his order. He says so at every opening."

> `[if: flag.side_kept.pm.districts]` **Caio Mertens:** "Our own bench got its districts first on the works list. Mognagna and Ibira have seen the crews."

> `[if: flag.side_kept.cp.farms]` **Caio Mertens:** "The road to Tapira's farm districts is under way. Vando Trembolo has been photographed on it."

> `[if: flag.side_kept.nf.road]` **Caio Mertens:** "The border road in Tekoku is under way. Daur tells the North he got it. He does not say from whom."

> `[if: flag.side_kept.fff.centres]` **Caio Mertens:** "The family centres have their line. The pastors named you from the pulpit when it was signed."

> `[if: flag.side_kept.ca.audit]` **Caio Mertens:** "The audit office published its first examination list. Telves quoted it in the Senate."

> `[if: flag.side_kept.cv.housing]` **Caio Mertens:** "The Vanguard's housing line is being spent in Ibira. Keln counts the houses herself."

> `[if: flag.side_kept.cv.council]` **Caio Mertens:** "Professor Babau sits on the wage council. The unions like it. The federations do not."

> `[if: flag.side_broken.cp || flag.side_broken.nf]` **Caio Mertens:** "The road you promised in February was never built. That bench says so in its own state, and it wants to be paid before it votes."

> `[if: flag.side_broken.cv || flag.side_broken.fff]` **Caio Mertens:** "The line in Social Programmes you promised in February never appeared. They tell their own people who promised it."

> `[if: flag.side_broken.ca]` **Caio Mertens:** "The audit posts were filled the old way. Telves has the list and reads from it."

> `[if: flag.side_broken.pm]` **Caio Mertens:** "Our own bench was promised its districts first and saw nothing. It has not forgotten who was in the room."

> `[if: flag.nf_pact]` **Caio Mertens:** "Daur's benches have their paper with us. Solano did not sign it, and he will campaign as if it did not exist."

> `[if: flag.nf_pact == 'curriculum' && flag.nominee.nf_commission == 'accepted']` **Caio Mertens:** "Tomás Veiga has sent the schools two chapters to try. A teacher in Sugar Bay sent him her pupils' questions about the years his old book left out. She copied them to us."

> `[if: flag.nf_pact == 'curriculum' && flag.nominee.nf_commission == 'other_name']` **Caio Mertens:** "The history commission sits under the chairman you asked Daur for in place of his first name. The Front has not forgotten which name that was."

> `[if: flag.record.main_rival == 'solano']` **Livia Harvan:** "Solano is the one in front of us where it is close. He draws the halls in the interior."

> `[if: flag.record.main_rival == 'lucas']` **Livia Harvan:** "Lucas Belzens is the one in front of us where it is close. Solano fills halls, but Lucas has the votes."

> **Caio Mertens:** "And the independent from Ibira will vote with whoever is ahead in his own state on the morning. He always has."

> `[if: flag.cv_price == 'warned']` **Caio Mertens:** "Keln sent nobody. After what you said to Marco Prestes, I did not expect her."

→ calls

## calls

⚙️ The hub. Two calls at most; the options disappear after two, and a bench that cannot be approached is not listed. "That's enough" is always there and is the default.

> `[if: !flag.benches_asked]` **Caio Mertens:** "There is time for two calls tonight."

1. **"That's enough for tonight."** `→ ledger`
2. **Call Ziara Keln, of the Communist Vanguard** `[show if: flag.benches_asked < 2 && seats.cv > 0 && flag.cv_price != 'warned' && (flag.labor_compact || opinion.cv >= 2 || flag.cv_price == 'signed')]` `[once]` `[flag: benches_asked += 1]` `→ keln`
3. **Call Pastor Kerner Muul, of the Faith and Family Front** `[show if: flag.benches_asked < 2 && seats.fff > 0]` `[once]` `[flag: benches_asked += 1]` `→ muul`
4. **Call Roan Telves, of the Civic Alliance** `[show if: flag.benches_asked < 2 && seats.ca > 0]` `[once]` `[flag: benches_asked += 1]` `→ telves`

## keln | The Vanguard's Price

⚙️ Ziara Keln leads the Communist Vanguard. Her price for standing with Lara is a national wage floor before the election (economy-state `econ-wage-floor`). It is the same fact as Marco's platform ask in the kitchen at 6.3: one flag, `cv_price` = signed / declined / warned, written by whichever came first and not overwritten here. The national wage itself is `minimum_wage` = raised / indexed / refused (it must not touch `port_settlement`, the port's own deal). Fontes says what it costs; Lucia Brandt's federation will answer for it at 7.2 (`term-katanai-terms`) and the Vanguard's invitation at 8.1 reads it. A real decision, so it carries a compass mark. Deferred: the dossier's slower growth for four turns is not built; business opinion carries the cost.

> `[if: flag.cv_price == 'signed']` **Ziara Keln:** "You signed our clauses in Marco's kitchen, Madam President. I am calling to ask when the first one becomes a wage."

> `[if: flag.cv_price == 'declined']` **Ziara Keln:** "You told Marco you would keep the compact and not sign our programme. I am asking for one clause of it, then. One."

> `[if: !flag.cv_price]` **Ziara Keln:** "Madam President. My conference meets before yours. It will ask me what the workers got from four years of a president who came from Vila Tamarin."

> **Ziara Keln:** "A national wage floor, decreed before the election. Not the port's rate. Everyone's."

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The Vanguard as an ally on another party's ticket asks Justice, Interior and Labour, and would take Defense: slots `nominee_cv_justice`, `nominee_cv_defense` (ideas in `term-nomination`, beat `vanguard`). The ask is written when she accepts its price here (`ask.cv`, `ask.cv.fallback`); if she later files on the Vanguard's own ticket, the nomination's rule replaces it.

> **Ziara Keln:** "One thing more, for the count. If my speakers stand on your platforms, my conference will want a chair in the next cabinet: Justice, with Interior and Labour. It would take Defense in its place."

> **Alexander Fontes:** "The Treasury pays part of it, in every ministry's wage bill. The employers pay the rest, and Lucia Brandt will be in this office within the week."

1. **"Raise it now."** `[flag: minimum_wage = raised]` `[flag: coalition_offer.cv = accepted]` `[flag: ask.cv = justice]` `[flag: ask.cv.fallback = defense]` `[cv opinion_rv +2]` `[business opinion_rv -2]` `[unions opinion_rv +1]` `[household +4 @ all]` `[+1 WELF]` `[if: !flag.cv_price]` `[flag: cv_price = signed]` `→ calls`
   ↳ > **Ziara Keln:** "Then my conference will hear your name with some patience."
2. **"Raise it in steps, tied to output."** `[flag: minimum_wage = indexed]` `[flag: coalition_offer.cv = accepted]` `[flag: ask.cv = justice]` `[flag: ask.cv.fallback = defense]` `[cv opinion_rv +1]` `[business opinion_rv -1]` `[if: !flag.cv_price]` `[flag: cv_price = signed]` `→ calls`
   ↳ > **Ziara Keln:** "I will tell them it is a floor."
3. **"Not before the election."** `[flag: minimum_wage = refused]` `[flag: coalition_offer.cv = declined]` `[cv opinion -2]` `[if: !flag.cv_price]` `[flag: cv_price = declined]` `→ calls`
   ↳ > **Ziara Keln:** "Then we will each go to our own conference, Madam President."
4. **"Who would your conference send to the cabinet?"** `[once]` `[flag: asked.nominee_cv_justice = true]` `[flag: asked.nominee_cv_defense = true]` `→ keln`
   ↳ > **Ziara Keln:** "It has a name for each of the two chairs, and it vouches for both. You will have them in writing."
   ↳ > **Livia Harvan:** "I have a reservation about each of them. Ask me before you answer her."

## muul | Faith and Family's Pulpits

⚙️ Pastor Kerner Muul leads the Faith and Family Front's bench. He wants what he has asked for since the centre at 4.2: municipal money for kitchens that admit anyone, and a president who is seen at his door. He offers pulpits in Tapira and Mognagna. Accepting here opens the written endorsement at 8.2 (`party-fff-endorsement`); declining leaves the Front free, and a Front that thinks badly of her endorses Solano (engine, `fff_endorses`). No compass mark: the church question was decided at the cathedral (3.1) and at the centre (4.2).

> **Kerner Muul:** "Madam President. Our people pray for whoever holds your office. Whom they vote for is a separate matter, and the conference decides it in September."

> `[if: flag.holy_visit == 'state']` **Kerner Muul:** "They remember that the Republic received the Holy Father. They noticed."

> `[if: flag.communion_service_operating || flag.fff_negotiating_relationship]` **Kerner Muul:** "They also remember the centre. You dealt with us as with anyone, which is what we asked."

> **Kerner Muul:** "If you want our halls, come to the conference with the meal centres in your programme. I will bring a text."

⚙️ Faith and Family's coalition price (see the note in `keln`): Education first, Justice, Interior and Labour as its fallback. Slots `nominee_fff_education`, `nominee_fff_justice` (PLACEHOLDERS). Written when she asks for his text (`ask.fff`, `ask.fff.fallback`). Education collides with the Alliance and the National Front; Helena Kaval's red line is a church writing the curriculum.
⚙️ IDEAS for `nominee_fff_education` and `nominee_fff_justice` (suggestions for the author and ChatGPT, not decisions). Education: (a) the author of the "family formation" text Pastor Baal offered at 6.2 (`faith_concession`); (b) a head teacher of the Tabernacle's schools; (c) Elom Durres (`durres`) if he is not the centres' coordinator. Justice: (a) Pastor Kerner Muul himself (`muul`), who would leave the bench; (b) a lawyer of the Front's centres (`party-fff-centre`). Hesitation: Education under a church is what Kaval resigned or nearly resigned over (`curriculum_answer`); Justice holds the police and the family courts.

> **Kerner Muul:** "And the conference will ask one thing more of a president it stands beside: a chair. Education first. Failing that, Justice with the Interior."

1. **"Bring the text. We'll talk before the conference."** `[flag: coalition_offer.fff = accepted]` `[flag: ask.fff = education]` `[flag: ask.fff.fallback = justice]` `[fff opinion_rv +1]` `→ calls`
   ↳ > **Kerner Muul:** "Then I will see you in a smaller room, nearer the day."
2. **"The programme is published. Your conference can read it."** `[flag: coalition_offer.fff = declined]` `→ calls`
   ↳ > **Kerner Muul:** "It can. I will tell them you said so."
3. **"Who would the conference send to the cabinet?"** `[once]` `[flag: asked.nominee_fff_education = true]` `[flag: asked.nominee_fff_justice = true]` `→ muul`
   ↳ > **Kerner Muul:** "It has a name for Education and another for Justice, and it vouches for both. I will bring them with the text."
   ↳ > **Livia Harvan:** "I have a reservation about each, and Helena Kaval will have a stronger one about the first."

## telves | The Alliance's Clause

⚙️ Nominee (author, 2 December 2026; the author and ChatGPT decide who it is). The audit office Lara offers has a slot behind it if she asks: `nominee_ca_audit` (PLACEHOLDER). Telves told her at 3.3 that the Alliance asks for no office, and says so again before he answers. `asked.nominee_ca_audit`; `nominee.ca_audit` = accepted (the offer stands and the Alliance's name heads it) / other_name (the office is filled by open competition: Telves is held to his own clause and approves, so it costs nothing) / refused (after asking, she declined to offer it). Readers: the campaign aide at 8.2, the epilogue.
⚙️ IDEAS for `nominee_ca_audit` (suggestions, not decisions). (a) Maria Curite (`curite`), the Alliance's Laurel laureate, who sat beside Telves at 3.3 with a notebook and did not speak. (b) The Treasury's accountant of the Avros review (`institution-accountant`, `accountant_review`). (c) The registrar who kept the copy (`institution-registrar`). Hesitation: an audit office that publishes first reads this office too, beginning with what was paid through the district offices (`bench_debts_quiet`, `corruption`); she owes the government nothing.
⚙️ Roan Telves leads the Civic Alliance. He wants the thing he named at 3.3 (`party-ca-terms`): offices filled by competition, and no immunity for anyone. He reads the record like an auditor. Where Lara gave him the merit clause he says so; where she enacted immunity for herself he will not stand with her at all (hidden option, his refusal as a line).

> `[if: flag.constitution.service == 'merit']` **Roan Telves:** "The first competitive lists are published. I have read them, and they were fairly drawn."

> `[if: flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both']` **Roan Telves:** "You wrote your own protection into the constitution, Madam President. I cannot stand on a platform beside that."

⚙️ The Alliance's other price (representation review, round 2, B74): at 3.3 Lara may have promised the education commitment instead of the clause (`ca_terms = education`). Telves checks it against the Education total signed at the final allocation (`budget.education`).

> `[if: flag.ca_terms == 'education' && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Roan Telves:** "You promised the Alliance the education commitment in place of our clause. I have read the last green case. It is there."

> `[if: flag.ca_terms == 'education' && flag.budget.education != 'regular' && flag.budget.education != 'high']` **Roan Telves:** "You promised the Alliance the education commitment in place of our clause. I have read the last green case. It is not there."

> `[if: flag.ca_terms != 'education' && flag.constitution.service != 'merit' && flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` **Roan Telves:** "We asked for one clause and did not get it. I am calling to ask whether it is in the next programme."

⚙️ The Alliance's coalition price (see the note in `keln`): Education first, Justice, Interior and Labour as its fallback. Slots `nominee_ca_education`, `nominee_ca_justice` (PLACEHOLDERS). Telves said at 3.3 that the Alliance asks for no office; a coalition is another matter, and he says so. Written when he agrees to stand with her (`ask.ca`, `ask.ca.fallback`). The audit office stays the small favour it was.
⚙️ IDEAS for `nominee_ca_education` and `nominee_ca_justice` (suggestions for the author and ChatGPT, not decisions). Education: (a) Maria Curite (`curite`), the Laurel laureate, if she is not the audit office's name; (b) the rector of the university of Tekoku (`term-project-site-second`); (c) the author of the literacy-voting proposal (story bible). Justice: (a) Roan Telves himself (`telves`); (b) the registrar of `institution-registrar`. Hesitation: an Alliance minister publishes everything and votes with nobody; in Education the Alliance's literacy agenda meets Mognagna's schools.

> `[if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` **Roan Telves:** "I told you in your first year that the Alliance asked for no office. A coalition is another matter. If we stand on your platform we sit in your cabinet: Education, or failing that Justice, Interior and Labour."

1. **"Stand with us, and the audit office is yours to design."** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[flag: coalition_offer.ca = accepted]` `[flag: ask.ca = education]` `[flag: ask.ca.fallback = justice]` `[flag: nominee.ca_audit = accepted]` `[ca opinion_rv +1]` `→ calls`
   ↳ > **Roan Telves:** "In writing, and published. Then yes."
2. **"I wanted you to hear the list from me. That's all."** `[flag: coalition_offer.ca = declined]` `[if: flag.asked.nominee_ca_audit]` `[flag: nominee.ca_audit = refused]` `→ calls`
   ↳ > **Roan Telves:** "Thank you for telling me yourself. Good night."
3. **"If there were an audit office, who would you put at the head of it?"** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[once]` `[flag: asked.nominee_ca_audit = true]` `→ telves`
   ↳ > **Roan Telves:** "You are asking a man who told you he wanted no office. Very well. The Alliance has a name it would vouch for."
   ↳ > **Roan Telves:** "The office would read the public accounts and publish what it found. That is the whole of the post."
   ↳ > **Livia Harvan:** "I have a reservation. An office that publishes what it finds will read this office too."
4. **"Stand with us. The audit office is filled by open competition, your name or anyone's."** `[show if: flag.asked.nominee_ca_audit && flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[flag: coalition_offer.ca = accepted]` `[flag: ask.ca = education]` `[flag: ask.ca.fallback = justice]` `[flag: nominee.ca_audit = other_name]` `[ca opinion_rv +1]` `→ calls`
   ↳ > **Roan Telves:** "You are holding me to my own clause. Then our name sits the competition like anyone, and I will not read the list until it is published. Yes."
5. **"Who would the Alliance send to the cabinet?"** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[once]` `[flag: asked.nominee_ca_education = true]` `[flag: asked.nominee_ca_justice = true]` `→ telves`
   ↳ > **Roan Telves:** "We have a name for Education and another for Justice, and we would publish both before you decided. The Alliance vouches for them."
   ↳ > **Livia Harvan:** "I have a reservation about each. Neither of them owes this office anything."

## ledger | The Ledger's Call

⚙️ The press channel (corruption dossier `press-ledger-question`), at the end of the same evening, only when a document the government does not control exists: the accountant's receipt, a hushed finding, the cartel toll, Lara's own gain, a suppressed file, or the OPP's man at the port with an informant near him. A Ledger reporter has it and asks for comment through Livia. Procedural. If Lara chose the honest line an hour ago, this is its first test. `press_story` = published / held; `press_pressured`. Later: the story is half an exposure at the ballot (engine, already built); at the hearing a free press lowers the bar for removal and a pressured one raises it, and the pressure itself becomes an exhibit (`term-hearing-finding`); one epilogue line. When the gate fails the evening simply ends.

⚙️ Press gate for Lara's own gain (corruption review, round 2; D1). The payment of 4.3 came through Pelan Avros's cousin's company, and Avros holds the receipt. The Ledger gets that document only when his network breaks: he was charged or made to resign (`avros_charged`, `avros_outcome == 3`), the review reached the cousin's contract (`avros_cousin_refused`), the department opened its own file (`own_file`), or Amanda is a witness (`amanda_status`). Until then burying it has a price that is already in the game: keeping Avros in his chair. `lara_benefit_exposed` is written when the story about the payment is printed (reader wanted in src/game/record.ts caseSource).

`[if: !((flag.accountant_review == 'receipt' || flag.trench_hushed || flag.cartel_toll || (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) || flag.own_file == 'suppressed' || (flag.port_appointed == 'opp' && flag.informants == 1)) && !flag.press_story_closed)]` `→ close`

The telephone on Livia's side of the table rings. She listens for a long time and writes one word.

> **Livia Harvan:** "The Ledger. They have a document. It did not come from us and I do not know who gave it to them. They print on Thursday and they are asking whether the President wishes to comment."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from != 'corvel']` **Livia Harvan:** "It concerns Pelan Avros's cousin's company. And a payment to you."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from == 'corvel']` **Livia Harvan:** "It concerns a director at Corvel. And a payment to you."

> `[if: flag.record_focus == 'honest']` **Caio Mertens:** "An hour ago we said we would tell people what we had not finished. Here is a chance, and sooner than I wanted."

1. **"No comment. Let them print what they have."** `[flag: press_story = published]` `[media opinion -1]` `[if: flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')]` `[flag: lara_benefit_exposed = true]` `→ close`
   ↳ > **Livia Harvan:** "Then Thursday's paper prints it without our answer."
2. **"Answer with the record. Give them the page and the date."** `[flag: press_story = published]` `[flag: press_answered = true]` `[flag: path_hold += 1]` `[-1 STRUCT]` `[if: flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')]` `[flag: lara_benefit_exposed = true]` `→ close`
   ↳ > **Livia Harvan:** "They will print it beside the document. People can compare."
3. **"Call the owner. Ask him to hold it until after the count."** `[show if: flag.domestic_monitoring || opinion.cp >= 2]` `[flag: press_story = held]` `[flag: press_pressured = true]` `[media opinion -2]` `[flag: path_harden += 1]` `[+1 STRUCT]` `→ close`
   ↳ > **Livia Harvan:** "He will hold it. He will also remember that you asked."
   ↳ `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda writes the time in the notebook, and nothing else.

## close

⚙️ The reminder that the payment exists (corruption review, round 2: nothing between 4.3 and 8.3 said so). Only when Lara took it and the network has not broken: Avros sends word through Livia, who does not know what it means. Tone: a courtesy.

> `[if: flag.lara_benefit > 0 && flag.lara_offer_from != 'corvel' && !(flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call'))]` **Livia Harvan:** "One more thing. Pelan Avros asked me to tell you that he keeps his papers in order. He said you would know which."

⚙️ The room empties. No decision; one gesture each from Mertens and Fontes, who answer for the list at 8.1 and 8.2.

Mertens gets up first and takes the last sandwich with him. Fontes turns his sheet face up, reads it once more, and puts it in his case.

1. **Turn off the lamp**

→ END
