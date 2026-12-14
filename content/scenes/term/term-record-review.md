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
openingCast: [mertens, livia, fontes, amanda]
chapter: 7
turn: 1
---

⚙️ Chapter 7's main meeting and its question: what can you stand on? (pacing dossier `term-record-review`; representation dossier `party-benches-late`; economy-state `econ-wage-floor`; corruption `press-ledger-question`; draft 2 D "7.1".) One evening, four sections: what the record supports, what the campaign stands on, who stands with us (a hub of at most two conversations), and the Ledger's call when a paper the government does not control exists. Mertens wants a short list and is tired of collecting. Livia wants the party to hear it first and counts states. Fontes says what is unpaid. Amanda writes it down, when she is still here (`amanda_status`). Tone: tired, frank, a little proud; nobody makes a speech. No figures.
⚙️ Earlier decisions answered for here, each by the person who lived with it: the programmes funded at the green cases (Dara's clinics, Kaval's schools), the Great Projects (Marne), the constitutional package and the tax law (Livia), the arrears (Fontes), the cartel line (Kesht's note read by Livia), the Avros affair (Mertens), the market measures the Popular Movement counts against her (`pm_market.*`: the nomination risk, one turn before the delegates answer at 8.1). Later scenes that answer for this one: `term-nomination` (8.1: the Vanguard's invitation reads `cv_price` and `coalition_offer.cv`), `party-fff-endorsement` (8.2), `term-campaign` and `term-final-address` (8.2: `record_focus`), `term-last-interview` (the honest line), `term-case` and `term-hearing-finding` (the Ledger's story), `term-epilogue`.

## opening

It is past eight. Somebody has sent up sandwiches. Caio Mertens takes the chair by the window while Fontes sets the Treasury sheet face down in front of him.

`[if: flag.project2_advance_returned]` Fontes turns the sheet over. A receipt for the return of the advance is stapled to the top.

> `[if: flag.project2_advance_returned && flag.project2_financing == 'private']` **Alexander Fontes:** "Brandt's members have their advance back. The deadline passed without a work order. Keep the site off the list of works under way."

> `[if: flag.project2_advance_returned && flag.project2_financing != 'private']` **Alexander Fontes:** "The deadline passed without a signed order. We've returned the foreign advance. Make sure the campaign office knows before it prints the map."

`[if: flag.public_credit]` A photograph from the development bank shows a row of sewing machines in a former cinema in Mognagna. The floor still slopes towards the screen. Someone has put blocks of wood under the front legs of every table.

> `[if: flag.public_credit && infrastructure@mognagna >= 42 && stability@mognagna >= 60]` `[flag: credit_workshop = orders]` `[household +2 @ mognagna]` **Alexander Fontes:** "The uniforms came in on time. They got a second order and paid the first instalment out of it. The bank can lend that money again."

> `[if: flag.public_credit && infrastructure@mognagna < 42]` `[flag: credit_workshop = freight]` **Alexander Fontes:** "A van can get as far as the cinema. A lorry can't. By the time they got the uniforms to the depot in van loads, they'd spent the first instalment on freight."

> `[if: flag.public_credit && infrastructure@mognagna >= 42 && stability@mognagna < 60]` `[flag: credit_workshop = insurance]` **Alexander Fontes:** "The haulier can get a lorry right up to the doors now. His insurer has stopped covering the night run. The workshop paid for storage with the money it owed the bank."

> **Livia Harvan:** "The party will ask for a record before it chooses a candidate. Let's give them the work we can show them before the Clarion gives them its list."

`[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda Troes sits at the end of the table with the notebook she has kept since the first night.

`[if: flag.amanda_status == 'moved_on']` The chair at the end of the table is empty. Amanda Troes is on the speaker telephone from her new office. A clerk from the secretariat takes the notes.

`[if: flag.amanda_status == 'resigned' || flag.amanda_status == 'estranged']` The chair at the end of the table is empty. A clerk from the secretariat takes the notes. He asks how to spell Fontes.

> **Caio Mertens:** "Can we keep it short, Lara? Last time I went on the radio with a list like this I got halfway through it before they cut to the weather."

→ record

## record | What the Record Supports

⚙️ One line per thing the state of the game supports, and only then. Each is said by the person who would have to defend it in public. A government that did little hears a short list, and Mertens says so. Read: `initiative.*`, `project1_operating` / `project2_operating`, `pec_passed`, `tax_reformed`, `arrears`, `crisis_avros`, `record.cartels`, `record.social`, `record.abroad` (engine, src/game/record.ts).

> `[if: flag.grain_plan == 'estates']` **Alexander Fontes:** "Trembolo wants you in a photograph with the first combine. I've seen the payroll he sent you. Ask for the list of people who were on it last year before you say yes."

> `[if: flag.grain_plan == 'cooperative']` **Alexander Fontes:** "The cooperative has booked an entire morning at the yard. The bank wants the weighbridge slips before it releases the members' share."

> `[if: flag.grain_plan == 'public' && flag.arrears > 0]` **Alexander Fontes:** "The depots sent me a list of drivers we owe money to. There's no point booking a ship for wheat we can't get out of the district."

> `[if: flag.grain_plan == 'public' && !flag.arrears]` **Alexander Fontes:** "The fleet reached the last two districts on Tuesday. One of the mayors has sent in the mileage. He'd like the depot moved nearer his end of the road."

> `[if: flag.grain_plan && (flag.ore_on_rail == 'rail' || (flag.rail_export_order == 'reserved' && flag.rail_export_review != 'released'))]` **Alexander Fontes:** "The grain merchants are pricing trucks. We promised their morning trains to somebody else."

> `[if: flag.initiative.public_health]` **Livia Harvan:** "The clinics that got longer hours have kept them. Health can give us the list of districts. Put the addresses and the hours on the same page."

> `[if: flag.initiative.basic_education]` **Livia Harvan:** "Education can give us the posts the programme filled in the interior. Put the vacancies on that sheet too."

> `[if: flag.initiative.transfers]` **Caio Mertens:** "The payments office can tell us which families received the transfers. I'd bring the waiting list as well. That's where the district reporters will start."

> `[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` **Livia Harvan:** "Marne can take us through what's open. Leave the signed orders on a separate page, with their inspection dates."

> `[if: !flag.project1_operating && !flag.project2_operating && !flag.project3_operating && !flag.project4_operating && (flag.project1_awarded || flag.project2_awarded || flag.project3_awarded || flag.project4_awarded)]` **Livia Harvan:** "Marne has a site and a schedule. Nothing a voter can walk into yet."

> `[if: flag.pec_passed]` **Livia Harvan:** "The constitutional package is law. The states that lost by it will campaign on that."

> `[if: flag.tax_reformed]` **Alexander Fontes:** "The tax law is in force. I'll put the old returns beside the ones collected under the new rates."

⚙️ A big state's money (state-economy specialist, 3 December). Where the state owns and provides, far more passes through the Treasury every turn and no more is left to spend (`public_turnover`, whole billions a turn, written at every turn start from `publicTurnover` in src/core/control.ts; the measured state line stands near 120 here, the middle road under 20, the market and quiet lines at 0). The ledger's slip shows the larger sum; this is the one place where somebody says in plain words why it is not money. Livia asks as the campaign would; Fontes answers as the Treasury.

> `[if: flag.public_turnover >= 50]` **Livia Harvan:** "One thing the Clarion will ask. The Treasury takes in far more than it did when we came. People will want to know where it went."

> `[if: flag.public_turnover >= 50]` **Alexander Fontes:** "Take the ferry. We collect every fare now. That looks wonderful in the accounts until you turn the page and see what it costs to pay the crew and keep the thing afloat."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "These are the suppliers we still owe money to. They’ve sent Lucas Belzens a copy, by the way."

> `[if: flag.record.social == 'deteriorated']` **Caio Mertens:** "In some states people live worse than when we came in. Solano will say it in every one of them."

> `[if: flag.record.cartels == 'dominance']` **Livia Harvan:** "Kesht's note is one line. The river is quiet because somebody else keeps it quiet. We cannot campaign on that."

> `[if: flag.record.cartels == 'war']` **Livia Harvan:** "Kesht's note says the river is not settled. Voss's people are still on it."

> `[if: flag.crisis_avros]` **Caio Mertens:** "And Avros. Whatever we say about clean government, somebody will answer with his name."

> `[if: !flag.initiative.public_health && !flag.initiative.basic_education && !flag.initiative.transfers && !flag.project1_operating && !flag.project2_operating && !flag.project3_operating && !flag.project4_operating && !flag.pec_passed && !flag.tax_reformed]` **Caio Mertens:** "It is a short list. We kept the lights on and paid what we could."

⚙️ The nomination risk for a market president (endings dossier review, point 2; election rule R9): named here, one turn before the delegates answer. Mertens collects for the Movement and knows its delegates by name. The Capital Party's interest is the other half of the same fact. Gate: any `pm_market.*` and the Movement's opinion below a safe margin.

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Caio Mertens:** "There’s something I’d like you to think about before September. Our delegates remember how often you needed the Capital Party to get a vote through. The tax law, those clauses in the constitution. You could go to the Movement conference and come home without the nomination."

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Livia Harvan:** "It’s worth finding out what the Capital Party would do if that happened. You’ve got friends there now."

→ stand

## stand | What the Campaign Stands On

⚙️ The one decision of the chapter: `record_focus` = services / works / reforms / honest / undecided. It changes no index. It is what the campaign aide opens with at 8.2, which paragraph the last address offers first, and what the interviewer asks about. "I haven't decided" is a complete answer and keeps every option at the nomination. Options that the record cannot support are hidden.

> **Livia Harvan:** "So. What do we stand on?"

1. **"Leave it open. I haven't decided whether I'm standing."** `[flag: record_focus = undecided]`
   ↳ > **Livia Harvan:** "Then I'll prepare both diaries. Tell me before the conference does."
2. **"The services. What stayed open."** `[show if: flag.initiative.public_health || flag.initiative.basic_education || flag.initiative.transfers]` `[flag: record_focus = services]` `[pm opinion +1]`
   ↳ > **Caio Mertens:** "The Movement will like that. It is what they joined for."
3. **"What we built."** `[show if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating || flag.project1_awarded || flag.project2_awarded || flag.project3_awarded || flag.project4_awarded]` `[flag: record_focus = works]`
   ↳ > `[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` **Livia Harvan:** "Then Marne travels with you. He can take the reporters to an operating site."
   ↳ > `[if: !flag.project1_operating && !flag.project2_operating && !flag.project3_operating && !flag.project4_operating]` **Livia Harvan:** "Then we are asking people to vote for a site that is not open yet."
4. **"The reforms. The rules we changed."** `[show if: flag.pec_passed || flag.tax_reformed]` `[flag: record_focus = reforms]`
   ↳ > **Alexander Fontes:** "Then somebody has to explain them in one sentence."
5. **"We say what we didn't finish, before they say it for us."** `[flag: record_focus = honest]` `[flag: path_hold += 1]`
   ↳ > **Caio Mertens:** "It costs something tonight. It may be worth something in October."
   ↳ `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on']` Amanda writes the sentence down as you said it.

→ benches

## benches | Who Stands With Us

⚙️ The stock-take of the benches (representation dossier), told by Mertens from his notes: one line each for what a bench got and whether it remembers. Then a hub: Lara may speak to at most two leaders tonight (`benches_asked`), and each conversation ends in `coalition_offer.<party>` = accepted / declined. Any accepted offer is one entry of the coalition count (engine, already built). Leaving without calling anyone is a complete answer. Read: `bench_debts` (6.2), `cv_price` (Marco's platform ask at 6.3), `labor_compact`, `ca_terms`, `fff_negotiating_relationship`, `nf_pact`, `record.main_rival`.

> **Caio Mertens:** "Then the benches. I have been round them all."

> `[if: flag.bench_debts == 'honoured' && !flag.bench_debts_quiet]` **Caio Mertens:** "Treasury put the settlement on the public schedule. The benches have the same copy we do."

> `[if: flag.bench_debts == 'honoured' && flag.bench_debts_quiet]` **Caio Mertens:** "The district offices got the money. The Ledger is asking why the public schedule still shows no settlement. I'm getting calls from the benches about what they should say."

⚙️ Nominees who come back here (author, 2 December 2026), one line each from Mertens' notes, by office and not by name (the slots are PLACEHOLDERS): `nominee_opp_works` at the regional works secretariat (`nominee.opp_works`), `nominee_opp_health` at Health (`nominee.opp_health`), `nominee_nf_commission` in the chair of the Front's history commission (`nominee.nf_commission`).

> `[if: flag.opp_ministry_honoured && flag.nominee.opp_works != 'other_name']` **Caio Mertens:** "Rui Saldan has run regional works since September. He makes the engineers sign the waiting list as well as the work orders. Three mayors brought copies to Odel's office last week."

> `[if: flag.opp_ministry_honoured && flag.nominee.opp_works == 'other_name']` **Caio Mertens:** "And the regional works secretariat has been the OPP's since September, under the second name Odel sent. He mentions the secretariat in every speech, and the first name in none."

> `[if: flag.ask.opp]` **Caio Mertens:** "And Odel was promised a chair in the next cabinet: Justice, or failing that Intelligence. It is in his diary with the date of the filing beside it."

> `[if: flag.nominee.opp_health == 'accepted']` **Caio Mertens:** "Dr. Valim has had Health since Owin Dara left. Odel let him use the party office for his first district interviews. The next lot are at the ministry. The doctor asked for a room with a door he could shut."

> `[if: flag.nominee.opp_health == 'other_name']` **Caio Mertens:** "Health went to the OPP's second doctor when Owin Dara left. Odel counts the chair as his, a little less loudly."

> `[if: flag.bench_debts == 'renegotiated']` **Caio Mertens:** "The whole list went into the handover. The benches are still waiting. They'll ask to see the first budget from whoever takes office."

> `[if: flag.bench_debts == 'broken']` **Caio Mertens:** "The benches that were on the list still have their copies. They want to see the terms of any new agreement up front."

⚙️ Side-demands of 4.1 (`party-benches-rooms`), settled at 6.2: one line for each promise kept (`side_kept.<party>.<id>`) and one for each kind of promise broken (`side_broken.<party>`). These stand in for a general read-out: Mertens names only what was promised and what became of it.

> `[if: flag.side_kept.opp.works]` **Caio Mertens:** "Odel's districts got their works in his order. He says so at every opening."

> `[if: flag.side_kept.pm.districts]` **Caio Mertens:** "Our own bench got its districts first on the works list. Mognagna and Ibira have seen the crews."

> `[if: flag.side_kept.cp.farms]` **Caio Mertens:** "The road to Tapira's farm districts is under way. Vando Trembolo has been photographed on it."

> `[if: flag.side_kept.nf.road]` **Caio Mertens:** "Work’s started on the border road in Tekoku. You should hear Daur taking credit for it up north."

> `[if: flag.side_kept.fff.centres]` **Caio Mertens:** "The family centres have their line. The pastors named you from the pulpit when it was signed."

> `[if: flag.side_kept.ca.audit]` **Caio Mertens:** "The audit office published its first examination list. Telves quoted it in the Senate."

> `[if: flag.side_kept.cv.housing]` **Caio Mertens:** "The Vanguard's housing line is being spent in Ibira. Keln counts the houses herself."

> `[if: flag.side_kept.cv.council]` **Caio Mertens:** "Professor Babau sits on the wage council. The unions like it. The federations do not."

> `[if: flag.side_broken.cp || flag.side_broken.nf]` **Caio Mertens:** "The road you promised in February was never built. That bench says so in its own state, and it wants to be paid before it votes."

> `[if: flag.side_broken.cv || flag.side_broken.fff]` **Caio Mertens:** "The line in Social Programmes you promised in February never appeared. They tell their own people who promised it."

> `[if: flag.side_broken.ca]` **Caio Mertens:** "Telves is still asking for an open competition for the audit posts. He sent me a copy of the paragraph he wanted in the announcement."

> `[if: flag.side_broken.pm]` **Caio Mertens:** "Our own people were supposed to get the first crews in their districts. They’re still waiting, and I’m the one they ring every Friday."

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

> `[if: flag.political_service == 'vanguard' && flag.service_renewal == 'bound' && !flag.service_closed]` **Ziara Keln:** "Before we begin, I'd like to know why the woman I sent you for a district job is ringing my delegates to ask how they'll vote at conference."

> `[if: flag.quay_voice == 'commission' && flag.quay_rate]` **Ziara Keln:** "The Saturday money was welcome. Do remember that the people who pack the fruit on Friday are on a different agreement."

⚙️ Ziara Keln leads the Communist Vanguard. Her price for standing with Lara is a national wage floor before the election (economy-state `econ-wage-floor`). It is the same fact as Marco's platform ask in the kitchen at 6.3: one flag, `cv_price` = signed / declined / warned, written by whichever came first and not overwritten here. The national wage itself is `minimum_wage` = raised / indexed / refused (it must not touch `port_settlement`, the port's own deal). Fontes says what it costs; Lucia Brandt's federation will answer for it at 7.2 (`term-katanai-terms`) and the Vanguard's invitation at 8.1 reads it. A real decision, so it carries a compass mark. Deferred: the dossier's slower growth for four turns is not built; business opinion carries the cost.

> `[if: flag.cv_price == 'signed']` **Ziara Keln:** "You signed our clauses in Marco's kitchen, Madam President. I am calling to ask when the first one becomes a wage."

> `[if: flag.cv_price == 'declined']` **Ziara Keln:** "You told Marco you would keep the compact and not sign our programme. I am asking for one clause of it, then. One."

> `[if: !flag.cv_price]` **Ziara Keln:** "Madam President. My conference meets before yours. It will ask me what the workers got from four years of a president who came from Vila Tamarin."

> **Ziara Keln:** "I want you to set a minimum wage by decree before the election. It ought to cover every worker in the country, wherever they earn their living."

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The Vanguard as an ally on another party's ticket asks Justice, Interior and Labour, and would take Defense: slots `nominee_cv_justice`, `nominee_cv_defense` (ideas in `term-nomination`, beat `vanguard`). The ask is written when she accepts its price here (`ask.cv`, `ask.cv.fallback`); if she later files on the Vanguard's own ticket, the nomination's rule replaces it.

> **Ziara Keln:** "One thing more, for the count. If my speakers stand on your platforms, my conference will want a chair in the next cabinet: Justice, with Interior and Labour. It would take Defense in its place."

> **Alexander Fontes:** "Treasury has to allow for it on public payrolls. Private employers have to allow for it on theirs. Brandt will ask whether they should enter the full increase now or wait for the output figures."

1. **"Raise it now."** `[flag: minimum_wage = raised]` `[flag: coalition_offer.cv = accepted]` `[flag: ask.cv = justice]` `[flag: ask.cv.fallback = defense]` `[cv opinion_rv +2]` `[business opinion_rv -2]` `[unions opinion_rv +1]` `[household +4 @ all]` `[+1 WELF]` `[if: !flag.cv_price]` `[flag: cv_price = signed]` `→ calls`
   ↳ > **Ziara Keln:** "Then my conference will hear your name with some patience."
2. **"Raise it in steps, tied to output."** `[flag: minimum_wage = indexed]` `[flag: coalition_offer.cv = accepted]` `[flag: ask.cv = justice]` `[flag: ask.cv.fallback = defense]` `[cv opinion_rv +1]` `[business opinion_rv -1]` `[if: !flag.cv_price]` `[flag: cv_price = signed]` `→ calls`
   ↳ > **Ziara Keln:** "I will tell them it is a floor."
3. **"Not before the election."** `[flag: minimum_wage = refused]` `[flag: coalition_offer.cv = declined]` `[cv opinion -2]` `[if: !flag.cv_price]` `[flag: cv_price = declined]` `→ calls`
   ↳ > **Ziara Keln:** "Then we will each go to our own conference, Madam President."
4. **"Who would your conference send to the cabinet?"** `[once]` `[flag: asked.nominee_cv_justice = true]` `[flag: asked.nominee_cv_defense = true]` `→ keln`
   ↳ > **Ziara Keln:** "Eva Amaro for Justice. The dockworkers keep a chair in the hall for her on Fridays and send people in one at a time with their pay slips. For Defense, Bruno Sera. Half the old soldiers in my street had their pension appeals heard because he took them up."
   ↳ > **Livia Harvan:** "I'd ask them both the same question. Which of those people have cases open against the ministry they'd take over? We owe those people a hearing too."

## muul | Faith and Family's Pulpits

⚙️ Pastor Kerner Muul leads the Faith and Family Front's bench. He wants what he has asked for since the centre at 4.2: municipal money for kitchens that admit anyone, and a president who is seen at his door. He offers pulpits in Tapira and Mognagna. Accepting here opens the written endorsement at 8.2 (`party-fff-endorsement`); declining leaves the Front free, and a Front that thinks badly of her endorses Solano (engine, `fff_endorses`). No compass mark: the church question was decided at the cathedral (3.1) and at the centre (4.2).

> **Kerner Muul:** "Madam President. Our people pray for whoever holds your office. Whom they vote for is a separate matter, and the conference decides it in September."

> `[if: flag.holy_visit == 'state']` **Kerner Muul:** "They remember that the Republic received the Holy Father. They noticed."

> `[if: flag.communion_service_operating || flag.fff_negotiating_relationship]` **Kerner Muul:** "They also remember the centre. You dealt with us as with anyone, which is what we asked."

> **Kerner Muul:** "If you want our halls, come to the conference with the meal centres in your programme. I will bring a text."

⚙️ Faith and Family's coalition price (see the note in `keln`): Education first, Justice, Interior and Labour as its fallback. Slots `nominee_fff_education`, `nominee_fff_justice` (PLACEHOLDERS). Written when she asks for his text (`ask.fff`, `ask.fff.fallback`). Education collides with the Alliance and the National Front; Helena Kaval's red line is a church writing the curriculum.

> **Kerner Muul:** "And the conference will ask one thing more of a president it stands beside: a chair. Education first. Failing that, Justice with the Interior."

1. **"Bring the text. We'll talk before the conference."** `[flag: coalition_offer.fff = accepted]` `[flag: ask.fff = education]` `[flag: ask.fff.fallback = justice]` `[fff opinion_rv +1]` `→ calls`
   ↳ > **Kerner Muul:** "Then I will see you in a smaller room, nearer the day."
2. **"The programme is published. Your conference can read it."** `[flag: coalition_offer.fff = declined]` `→ calls`
   ↳ > **Kerner Muul:** "It can. I will tell them you said so."
3. **"Who would the conference send to the cabinet?"** `[once]` `[flag: asked.nominee_fff_education = true]` `[flag: asked.nominee_fff_justice = true]` `→ muul`
   ↳ > **Kerner Muul:** "Education would go to Dina Salém. She teaches the oldest class at our night school. My father learned his letters there after he retired. For Justice we propose Samuel Orta, the solicitor who got the municipal kitchens the right to appeal a closure."
   ↳ > **Livia Harvan:** "Dina helped write the family-hour lessons. I'd ask her who picks the books in a school that doesn't want her course. Samuel still has two closure appeals pending. His clients will need another solicitor."

## telves | The Alliance's Clause

> `[if: flag.constitution.service == 'merit']` **Roan Telves:** "I've read the first lists published under the selection rule. An applicant can now see where she placed. I'd like the next notice to tell her where she can appeal."

> `[if: flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both']` **Roan Telves:** "Under the constitution you put through, Justice would have to wait until you leave office to investigate you. You can give me your record, Madam President. I won't campaign beside you."

> `[if: flag.ca_terms == 'education' && (flag.budget.education == 'regular' || flag.budget.education == 'high')]` **Roan Telves:** "You made us the education commitment. I read the department's total in the last green case. It meets the increase we asked for. What the ministry does about the teaching posts is a separate question."

> `[if: flag.ca_terms == 'education' && flag.budget.education != 'regular' && flag.budget.education != 'high']` **Roan Telves:** "You made us the education commitment. I read the department's total in the last green case. It falls short of the increase we agreed. That is what I'll have to report to my bench."

> `[if: flag.ca_terms != 'education' && flag.constitution.service != 'merit' && flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` **Roan Telves:** "I still want to see senior appointments advertised before any names go forward. Will the selection rule be in your next programme?"

> `[if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` **Roan Telves:** "When we spoke about the constitution, we asked for no office. If we campaign together, we'll want a seat in the next cabinet. Education, or failing that Justice, Interior and Labour."

1. **"Stand with us, and the audit office is yours to design."** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[flag: coalition_offer.ca = accepted]` `[flag: ask.ca = education]` `[flag: ask.ca.fallback = justice]` `[flag: nominee.ca_audit = accepted]` `[ca opinion_rv +1]` `→ calls`
   ↳ > **Roan Telves:** "Yes. Send me the terms for the audit office in writing. I'd like the public to see what we're agreeing to when we announce it."
2. **"I wanted you to hear the list from me. That's all."** `[flag: coalition_offer.ca = declined]` `[if: flag.asked.nominee_ca_audit]` `[flag: nominee.ca_audit = refused]` `→ calls`
   ↳ > **Roan Telves:** "I appreciate the call. Good night, Madam President."
3. **"If there were an audit office, who would you put at the head of it?"** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[once]` `[flag: asked.nominee_ca_audit = true]` `→ telves`
   ↳ > **Roan Telves:** "Leonor Paes, the Justice registrar. A permanent secretary once asked her to clear a request because his department had sent half the papers. She read him the names of the ones she was still waiting for. He sent them the next morning."
   ↳ `[if: done.institution-registrar]` You remember the carbon copy she carried into Salgado's office to settle a single digit.
   ↳ > **Roan Telves:** "She'd want the right to publish a list of outstanding requests with her findings. That includes any requests to my party."
   ↳ > **Livia Harvan:** "We sign the district payments. If she asks for our accounts, she can put us on the list as soon as a deadline passes. We should settle how much time departments get to answer."
4. **"Stand with us. The audit office is filled by open competition, your name or anyone's."** `[show if: flag.asked.nominee_ca_audit && flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[flag: coalition_offer.ca = accepted]` `[flag: ask.ca = education]` `[flag: ask.ca.fallback = justice]` `[flag: nominee.ca_audit = other_name]` `[ca opinion_rv +1]` `→ calls`
   ↳ > **Roan Telves:** "Yes. I'll tell Paes where to send her application when the notice goes up. I'll read the results when they're published."
5. **"Who would the Alliance send to the cabinet?"** `[show if: flag.constitution.immunity != 'president' && flag.constitution.immunity != 'both']` `[once]` `[flag: asked.nominee_ca_education = true]` `[flag: asked.nominee_ca_justice = true]` `→ telves`
   ↳ > **Roan Telves:** "Maria Curite for Education. Her department used numbered papers last year so the examiners couldn't see the applicants' names. For Justice, Vera Domar. Her legal clinic got a group of unsuccessful candidates access to their marks. They'd been asking the appointments board for months."
   ↳ > **Livia Harvan:** "I'd ask Curite whether the ministry would pay the fare for a teacher who has to travel to sit the exam. And I'd ask Domar which details of an appointment appeal she'd make public. The people filing one may already work for the office they're appealing against."

## ledger | The Ledger's Call

⚙️ The press channel (corruption dossier `press-ledger-question`), at the end of the same evening, only when a document the government does not control exists: the accountant's receipt, a hushed finding, the cartel toll, Lara's own gain, a suppressed file, or the OPP's man at the port with an informant near him. A Ledger reporter has it and asks for comment through Livia. Procedural. If Lara chose the honest line an hour ago, this is its first test. `press_story` = published / held; `press_pressured`. Later: the story is half an exposure at the ballot (engine, already built); at the hearing a free press lowers the bar for removal and a pressured one raises it, and the pressure itself becomes an exhibit (`term-hearing-finding`); one epilogue line. When the gate fails the evening simply ends.

⚙️ Press gate for Lara's own gain (corruption review, round 2; D1). The payment of 4.3 came through Pelan Avros's cousin's company, and Avros holds the receipt. The Ledger gets that document only when his network breaks: he was charged or made to resign (`avros_charged`, `avros_outcome == 3`), the review reached the cousin's contract (`avros_cousin_refused`), the department opened its own file (`own_file`), or Amanda is a witness (`amanda_status`). Until then burying it has a price that is already in the game: keeping Avros in his chair. `lara_benefit_exposed` is written when the story about the payment is printed (reader wanted in src/game/record.ts caseSource).

`[if: !((flag.accountant_review == 'receipt' || flag.trench_hushed || flag.cartel_toll || (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) || flag.own_file == 'suppressed' || (flag.port_appointed == 'opp' && flag.informants == 1)) && !flag.press_story_closed)]` `→ close`

The telephone on Livia's side of the table rings. She listens for a long time and writes one word.

> **Livia Harvan:** "That was the Ledger. Somebody’s given them a document. I don’t know who, but it didn’t come from this office. They’re running it on Thursday and they’d like a comment from you."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from != 'corvel' && flag.lara_offer != 'care']` **Livia Harvan:** "They say they’ve got a record of a payment to you from the company Pelan Avros’s cousin runs."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from != 'corvel' && flag.lara_offer == 'care']` **Livia Harvan:** "It names Pelan Avros's cousin's company. The company paid for your mother's care. The money went straight to the provider. The reporter read me the entry."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from == 'corvel' && flag.lara_offer != 'care']` **Livia Harvan:** "It names a director at Corvel. Apparently there’s a payment to you on there, too."

> `[if: (flag.lara_benefit > 0 && (flag.avros_charged || flag.avros_outcome == 3 || flag.avros_cousin_refused || flag.own_file || flag.amanda_status == 'witness' || flag.amanda_status == 'her_call')) && flag.lara_offer_from == 'corvel' && flag.lara_offer == 'care']` **Livia Harvan:** "It names a director at Corvel and a payment from the consortium to your mother's care provider. The reporter read me the entry."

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
