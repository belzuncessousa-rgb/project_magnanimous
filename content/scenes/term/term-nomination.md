---
id: term-nomination
title: "The Delegates’ Answer"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 1
background: president-office
portraits: [avros, livia, belzens, mertens]
chapter: 8
turn: 1
---

## opening

`[if: !flag.avros_charged && flag.avros_outcome != 3]` Avros has written the names of three delegates on the back of the agenda. He leaves it open on the table where you can read it.

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "They'll ask who would be in the cabinet next term. Two of them asked me already. I told them to wait until you were in the room."

> `[if: flag.avros_charged || flag.avros_outcome == 3]` **Bench clerk:** "The delegates sent their questions to this office. I can lodge your application with the conference or send you the other parties' filing dates."

⚙️ The delegates' answer (election rule R9; draft 2 B and D "7.1"). The warning that a market president may be refused by her own party is given one turn earlier, by Mertens in `term-record-review` (7.1); here only the answer is heard. Tension on the Popular Movement ticket is real: the delegates hold the lower tax, the veto on separable lines and the state revenue rule against her (`pm_market.*`, engine), and refuse below a neutral opinion. A president refused for her programme (`nomination_refused = market`) can reach the Capital Party's selection on that route: its members count for her what the Movement counted against her. The Vanguard's invitation reads what she answered Marco at 6.3 and Keln at 7.1 (`cv_price`, `coalition_offer.cv`, `minimum_wage`). People who answer here for earlier decisions: Avros or his successor on the bench (`bench_leader`, after the Avros crisis), Ziara Keln, the Capital Party's delegate. Later: the campaign (8.2), the count, the epilogue.

> `[if: flag.bench_leader == 'reformer']` **Bench clerk:** "The bench's new leader has released her delegates. She says they may vote as they read the record."

> `[if: flag.bench_leader == 'statist']` **Bench clerk:** "The bench's new leader has instructed his delegates to ask one question: what the Movement got for four years of its votes."

> `[if: flag.record_focus && flag.record_focus != 'undecided']` **Livia Harvan:** "The conference has the page we agreed in February. They will measure you against it, which is why we chose it."

> `[if: flag.cv_price == 'warned']` **Livia Harvan:** "The Vanguard has sent no invitation. Marco Prestes is speaking for its candidate."

⚙️ The Vanguard does not deny a president who acted the part (author's decision D5, review round 2). `record.vanguard` (engine, src/game/record.ts `vanguardRecord`) is true when she carried its measures in the economy (a project or an asset kept in public hands, the progressive tax), in social affairs (the registered compact, the wage decree, national districts) and empowered the Vanguard itself (its clauses signed in Marco's kitchen at 6.3, its coalition offer accepted at 7.1, or its opinion of her at the invitation's line). Then the invitation is certain and the selection is a formality; Keln says so before she is asked. Tone: Keln is dry and exact, and for once has nothing to bargain for.

> `[if: flag.record.vanguard]` **Ziara Keln:** "Madam President. My conference has read four years of your decrees. It has asked me to invite you, and it did not ask me to bargain."

1. **"Seek the Popular Movement nomination."** `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
2. **"Accept the Communist Vanguard invitation to enter its selection."** `[show if: flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted' || flag.record.vanguard)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
   ↳ > **Ziara Keln:** "The conference authorized us to discuss a nomination. The programme is here, with the clauses members will not trade away."
   ↳ `[if: flag.labor_compact]` > **Ziara Keln:** "The delegates have the registered pay agreement. They want to know whether you'll keep inspectors on it after the election."
   ↳ `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` > **Ziara Keln:** "They also have the wage decree. It is the first thing on the page."
   ↳ `[if: flag.minimum_wage == 'refused']` > **Ziara Keln:** "They remember that you would not raise the wage before the election. They have invited you anyway. Some of them will ask why."
   ↳ `[if: flag.occupation == 'evicted']` > **Ziara Keln:** "And they will ask about the forty families in Mognagna. I would prepare that answer."
3. **"Accept the Capital Party invitation to enter its selection."** `[show if: (opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
   ↳ > **Capital Party delegate:** "The invitation came from the members authorized to put your name forward. They'll need your answer before they vote."
   ↳ `[if: flag.cp_nomination_platform]` > **Capital Party delegate:** "Our members cited the district settlement, the state revenue rule, and the veto on separable lines. Those are the terms on which they agreed to put your name forward."
   ↳ > **Livia Harvan:** "The Movement's voters will not follow you onto that ticket."
4. **"Finish the term without standing."** `[flag: retired = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll tell the transition office when you want the announcement made."

## answer

> `[if: (flag.nomination_requested == 'pm' && opinion.pm >= 0 && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')) || (flag.nomination_requested == 'cv' && (opinion.cv >= 4 || flag.record.vanguard)) || (flag.nomination_requested == 'cp' && (opinion.cp >= 5 || flag.cp_nomination_platform || flag.nomination_refused == 'market'))]` `[flag: nomination_approved = true]` **Election clerk:** "I have the signed return from the selection. I can register your candidacy when you give me the filing."

⚙️ The Vanguard's answer and its price (author's decision D5). It asks little of a president it has just selected: two chairs in the next cabinet, Justice, Interior and Labour, and one security chair, Defense or Intelligence, whichever she names (author, 2 December: the Vanguard's end game is a communist coup, so it demands one of the two). It backed her four years ago and got no ministry (story bible), and Keln says so. Who answers for earlier decisions: Keln, for the compact, the wage decree and Marco's kitchen. Her answer to the price is taken after the filing, in `vanguard`, and written to `cv_terms`, which the epilogue reads. No mechanics are promised for a second term.

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && flag.record.vanguard]` **Ziara Keln:** "The conference voted before lunch. Nobody asked for the floor against you. That has not happened in my time."

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && !flag.record.vanguard]` **Ziara Keln:** "The conference voted for you. It was not unanimous. They will watch the first year."

⚙️ The price follows the record (author, 2 December 2026). A president who governed as the Vanguard's ally (`record.vanguard`) is asked for little: two chairs, Justice, Interior and Labour (one ministry, Renata Salgado's) and one security chair, Defense or Intelligence, which she names. A president who did not follow its policies and still seeks its ticket (the conference voted for her without unanimity) is asked for all three: Justice, Interior and Labour, Defense and Intelligence. Keln says so plainly.

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && flag.record.vanguard]` **Ziara Keln:** "Four years ago the Vanguard backed you and got no ministry. This time we ask for two chairs in the next cabinet, in writing: Justice, with Interior and Labour, and one of the two security chairs. Nothing else is on the page."

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && !flag.record.vanguard]` **Ziara Keln:** "Four years ago the Vanguard backed you and got no ministry. This time my conference voted for a president who did not govern as we would have. So it asks for three chairs in the next cabinet, in writing: Justice, with Interior and Labour; Defense; and Intelligence."

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && flag.avros_outcome == 1 && flag.accountant_review == 'referral']` **Bench clerk:** "Avros's district delegates voted against you. Their statement names the immunity vote and the referral of the payment records. The conference accepted the division."

⚙️ The Popular Movement refuses a market president: the delegates name what she enacted. Shown instead of the Avros line when the refusal is about the programme. Tone: a clerk reading a statement.

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')]` `[flag: nomination_refused = market]` **Bench clerk:** "The delegates' statement names the tax law and the clauses you carried with the Capital Party's votes. The conference voted not to send your name."

> `[if: !flag.nomination_approved]` **Election clerk:** "The party has confirmed it isn't sending your name. You can approach another party while filings remain open."

> `[if: !flag.nomination_approved && flag.nomination_refused == 'market' && !flag.nomination_tried.cp]` **Livia Harvan:** "The Capital Party's secretary telephoned ten minutes after the statement. What our delegates read against you, theirs read for you. The invitation is real."

> `[if: flag.nomination_approved && flag.nomination_requested == 'cp' && flag.nomination_refused == 'market' && !flag.cp_nomination_platform]` **Capital Party delegate:** "Our members read the Movement's statement as a recommendation. They voted this afternoon."

1. **"File the Popular Movement papers."** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[flag: candidate = pm]` `→ list`
2. **"File the Communist Vanguard papers."** `[show if: flag.nomination_requested == 'cv' && flag.nomination_approved]` `[flag: candidate = cv]` `→ vanguard`
3. **"File the Capital Party papers."** `[show if: flag.nomination_requested == 'cp' && flag.nomination_approved]` `[flag: candidate = cp]` `[flag: running_mate = lucas]` `[pm opinion -3]` `[-1 ECON]` `→ ticket`
4. **"Let the filing deadline pass."** `[flag: nomination_closed = true]` `[flag: retired = true]` `→ END`
5. **"Ask the Popular Movement to consider my name."** `[show if: !flag.nomination_tried.pm && !flag.nomination_approved]` `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
6. **"Take up the Communist Vanguard's invitation."** `[show if: !flag.nomination_tried.cv && !flag.nomination_approved && flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted' || flag.record.vanguard)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
7. **"Take up the Capital Party's invitation."** `[show if: !flag.nomination_tried.cp && !flag.nomination_approved && ((opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform || flag.nomination_refused == 'market')]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`

## list | The List for the Run

⚙️ The cabinet for the run (author, 2 December 2026). After the filing, with Livia Harvan: ministry by ministry, Lara may decide whom she will announce for the next term: the sitting minister, the party's name (where the chair was promised: the Vanguard's chairs `cv_terms` / `cv_security`, the Capital Party bench's Planning `nominee.cp_planning`, the OPP's doctor at Health `nominee.opp_health`), or the competent, unaffiliated person she met during the term (only when `met.independent_<ministry>` is set). The beat is skipped when there is nothing to decide (nobody met and no chair promised). The first option leaves everything as promised and ends the scene: a player who does not care leaves at once, and a route's default pick changes nothing. Each ministry is one short choice group, visited once.
⚙️ Writes `cabinet.<ministry>` = sitting / party / independent, `cabinet.<ministry>.name` = the slot id when independent, and `cabinet_listed` once anything was settled. Nobody changes office in this term: this is the next term's cabinet (src/game/acting.ts is untouched by it). Competence pays in words in this pass: the epilogue names the chairs.
⚙️ Breaking a promise uses what already exists and adds no election term. Naming anyone but the party's name for a promised chair costs that party two points of opinion (the election already reads it: the coalition entries `cv_opinion`, `cp_opinion`, `opp_opinion` in src/game/election.ts; so do the hearing and the coup rules of chapter 8), and for the Vanguard it also withdraws its accepted coalition offer (`coalition_offer.cv = declined`, the entry `coalition_offer` and the aide's line at 8.2). `cabinet_broken.<party>` and `cabinet_broken.<ministry>` are written for the lines that answer (the epilogue). The public betrayal after the announcement is in `term-final-address` (8.2).
⚙️ The thought before each choice recalls where she met the person and what she saw; the people are PLACEHOLDER slots (ideas are in the notes of the scene where each is met). Communications is a seventh, optional seat: a secretariat, not a budgeted ministry (`list-communications`).

`[if: !(flag.met.independent_defense || flag.met.independent_justice || flag.met.independent_intelligence || flag.met.independent_planning || flag.met.independent_health || flag.met.independent_education || flag.met.celebrity_communications || flag.cv_terms || (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name'))]` `→ END`

> **Livia Harvan:** "The delegates asked who would be in the cabinet next term. The list goes out with the filing. You can settle a chair now, or let the list stand as it was promised."

1. **"Leave the list as it stands."** `→ END`
2. **Defense** `[show if: flag.met.independent_defense || (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[once]` `→ list-defense`
3. **Justice, Interior and Labour** `[show if: flag.met.independent_justice || flag.cv_terms]` `[once]` `→ list-justice`
4. **Intelligence** `[show if: flag.met.independent_intelligence || (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[once]` `→ list-intelligence`
5. **Planning and Development** `[show if: flag.met.independent_planning || (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[once]` `→ list-planning`
6. **Health and Social Programmes** `[show if: flag.met.independent_health]` `[once]` `→ list-health`
7. **Education** `[show if: flag.met.independent_education]` `[once]` `→ list-education`
8. **Communications** `[show if: flag.met.celebrity_communications]` `[once]` `→ list-communications`

## list-defense | Defense

`[if: flag.met.independent_defense]` *The quartermaster with the equipment register. Everything missing was already marked, with the post that was doing without it.*

> `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` **Livia Harvan:** "Defense is on the Vanguard's page, in the filing. Another name there breaks the page."

> `[if: !(flag.cv_terms == 'all' || flag.cv_security == 'defense') && !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's today, and the chair is promised to nobody."

> `[if: !(flag.cv_terms == 'all' || flag.cv_security == 'defense') && flag.voss_resigned]` **Livia Harvan:** "Defense has an acting minister, and the chair is promised to nobody."

1. **"Defense stays as it stands."** `[flag: cabinet_listed = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[flag: cabinet.defense = party]` `[if: !(flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[flag: cabinet.defense = sitting]` `→ list`
2. **"Name the person I met for Defense."** `[show if: flag.met.independent_defense]` `[flag: cabinet_listed = true]` `[flag: cabinet.defense = independent]` `[flag: cabinet.defense.name = independent_defense]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[cv opinion -2]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[flag: cabinet_broken.cv = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[flag: cabinet_broken.defense = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'defense')]` `[flag: coalition_offer.cv = declined]` `→ list`
   ↳ > `[if: flag.cabinet_broken.defense]` **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."
   ↳ > `[if: !flag.cabinet_broken.defense]` **Livia Harvan:** "I'll write the name in. The minister should hear it from you."
3. **"Aldric Voss keeps Defense, whatever was promised."** `[show if: (flag.cv_terms == 'all' || flag.cv_security == 'defense') && !flag.voss_resigned]` `[flag: cabinet_listed = true]` `[cv opinion -2]` `[flag: cabinet_broken.cv = true]` `[flag: cabinet_broken.defense = true]` `[flag: coalition_offer.cv = declined]` `[flag: cabinet.defense = sitting]` `→ list`
   ↳ > **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."

## list-justice | Justice, Interior and Labour

`[if: flag.met.independent_justice]` *The prosecutor at the end of the table with the case lists. The list of what would fail in court had been written first.*

> `[if: flag.cv_terms]` **Livia Harvan:** "Justice, Interior and Labour is on the Vanguard's page, in the filing. Another name there breaks the page."

> `[if: !flag.cv_terms && !flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour is Renata Salgado's today, and the chair is promised to nobody."

> `[if: !flag.cv_terms && flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour has an acting minister, and the chair is promised to nobody."

1. **"Justice, Interior and Labour stays as it stands."** `[flag: cabinet_listed = true]` `[if: flag.cv_terms]` `[flag: cabinet.justice = party]` `[if: !flag.cv_terms]` `[flag: cabinet.justice = sitting]` `→ list`
2. **"Name the person I met for Justice, Interior and Labour."** `[show if: flag.met.independent_justice]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = independent]` `[flag: cabinet.justice.name = independent_justice]` `[if: flag.cv_terms]` `[cv opinion -2]` `[if: flag.cv_terms]` `[flag: cabinet_broken.cv = true]` `[if: flag.cv_terms]` `[flag: cabinet_broken.justice = true]` `[if: flag.cv_terms]` `[flag: coalition_offer.cv = declined]` `→ list`
   ↳ > `[if: flag.cabinet_broken.justice]` **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."
   ↳ > `[if: !flag.cabinet_broken.justice]` **Livia Harvan:** "I'll write the name in. The minister should hear it from you."
3. **"Renata Salgado keeps Justice, Interior and Labour, whatever was promised."** `[show if: flag.cv_terms && !flag.salgado_resigned]` `[flag: cabinet_listed = true]` `[cv opinion -2]` `[flag: cabinet_broken.cv = true]` `[flag: cabinet_broken.justice = true]` `[flag: coalition_offer.cv = declined]` `[flag: cabinet.justice = sitting]` `→ list`
   ↳ > **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."

## list-intelligence | Intelligence

`[if: flag.met.independent_intelligence]` *The analyst who carried in Kesht's two files, in the second year. The column of what the service could not do was as long as the other.*

> `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` **Livia Harvan:** "Intelligence is on the Vanguard's page, in the filing. Another name there breaks the page."

> `[if: !(flag.cv_terms == 'all' || flag.cv_security == 'intelligence') && true]` **Livia Harvan:** "Intelligence is Darian Kesht's today, and the chair is promised to nobody."

1. **"Intelligence stays as it stands."** `[flag: cabinet_listed = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet.intelligence = party]` `[if: !(flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet.intelligence = sitting]` `→ list`
2. **"Name the person I met for Intelligence."** `[show if: flag.met.independent_intelligence]` `[flag: cabinet_listed = true]` `[flag: cabinet.intelligence = independent]` `[flag: cabinet.intelligence.name = independent_intelligence]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[cv opinion -2]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet_broken.cv = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet_broken.intelligence = true]` `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: coalition_offer.cv = declined]` `→ list`
   ↳ > `[if: flag.cabinet_broken.intelligence]` **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."
   ↳ > `[if: !flag.cabinet_broken.intelligence]` **Livia Harvan:** "I'll write the name in. The minister should hear it from you."
3. **"Darian Kesht keeps Intelligence, whatever was promised."** `[show if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet_listed = true]` `[cv opinion -2]` `[flag: cabinet_broken.cv = true]` `[flag: cabinet_broken.intelligence = true]` `[flag: coalition_offer.cv = declined]` `[flag: cabinet.intelligence = sitting]` `→ list`
   ↳ > **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."

## list-planning | Planning and Development

`[if: flag.met.independent_planning]` *The engineer at the second site, with the survey. The drawings showed where each objection fell and what moving the line would cost.*

> `[if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` **Livia Harvan:** "Planning and Development was promised to the Capital Party's bench at the ticket. Another name there breaks that word."

> `[if: !(flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name') && true]` **Livia Harvan:** "Planning and Development is Tobias Marne's today, and the chair is promised to nobody."

1. **"Planning and Development stays as it stands."** `[flag: cabinet_listed = true]` `[if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[flag: cabinet.planning = party]` `[if: !(flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[flag: cabinet.planning = sitting]` `→ list`
2. **"Name the person I met for Planning and Development."** `[show if: flag.met.independent_planning]` `[flag: cabinet_listed = true]` `[flag: cabinet.planning = independent]` `[flag: cabinet.planning.name = independent_planning]` `[if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[cp opinion -2]` `[if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[flag: cabinet_broken.cp = true]` `[if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[flag: cabinet_broken.planning = true]` `→ list`
   ↳ > `[if: flag.cabinet_broken.planning]` **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."
   ↳ > `[if: !flag.cabinet_broken.planning]` **Livia Harvan:** "I'll write the name in. The minister should hear it from you."
3. **"Tobias Marne keeps Planning and Development, whatever was promised."** `[show if: (flag.nominee.cp_planning == 'accepted' || flag.nominee.cp_planning == 'other_name')]` `[flag: cabinet_listed = true]` `[cp opinion -2]` `[flag: cabinet_broken.cp = true]` `[flag: cabinet_broken.planning = true]` `[flag: cabinet.planning = sitting]` `→ list`
   ↳ > **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."

## list-health | Health and Social Programmes

`[if: flag.met.independent_health]` *The district officer at Sugar Bay, moving names onto the rota. Every patient who lost a session had somewhere else to be seen.*

> `[if: (flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` **Livia Harvan:** "Health is the OPP's chair since Owin Dara left, and Odel counts it as his. Another name next term takes it from him."

> `[if: !(flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name') && !flag.dara_resigned]` **Livia Harvan:** "Health and Social Programmes is Owin Dara's today, and the chair is promised to nobody."

> `[if: !(flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name') && flag.dara_resigned]` **Livia Harvan:** "Health and Social Programmes has an acting minister, and the chair is promised to nobody."

1. **"Health and Social Programmes stays as it stands."** `[flag: cabinet_listed = true]` `[if: (flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` `[flag: cabinet.health = party]` `[if: !(flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` `[flag: cabinet.health = sitting]` `→ list`
2. **"Name the person I met for Health and Social Programmes."** `[show if: flag.met.independent_health]` `[flag: cabinet_listed = true]` `[flag: cabinet.health = independent]` `[flag: cabinet.health.name = independent_health]` `[if: (flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` `[opp opinion -2]` `[if: (flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` `[flag: cabinet_broken.opp = true]` `[if: (flag.nominee.opp_health == 'accepted' || flag.nominee.opp_health == 'other_name')]` `[flag: cabinet_broken.health = true]` `→ list`
   ↳ > `[if: flag.cabinet_broken.health]` **Livia Harvan:** "That chair was promised, and the promise is broken on that line. They will be told today, and they will answer in the campaign."
   ↳ > `[if: !flag.cabinet_broken.health]` **Livia Harvan:** "I'll write the name in. The minister should hear it from you."

## list-education | Education

`[if: flag.met.independent_education]` *The schools officer with the attendance sheets. Each vacancy had the date a replacement could really start.*

> `[if: !flag.kaval_resigned]` **Livia Harvan:** "Education is Helena Kaval's today, and the chair is promised to nobody."

> `[if: flag.kaval_resigned]` **Livia Harvan:** "Education has an acting minister, and the chair is promised to nobody."

1. **"Education stays as it stands."** `[flag: cabinet_listed = true]` `[flag: cabinet.education = sitting]` `→ list`
2. **"Name the person I met for Education."** `[show if: flag.met.independent_education]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = independent]` `[flag: cabinet.education.name = independent_education]` `→ list`
   ↳ > **Livia Harvan:** "I'll write the name in. The minister should hear it from you."

## list-communications | Communications

⚙️ The seventh seat (author, 2 December 2026: "a fun little twist"). A Secretary for Communications, not a ministry (nothing is added to content/ministries.json and nothing is budgeted), offered to the slot `celebrity_communications` (PLACEHOLDER; ideas in `p2-festival`, where she is met). It costs a little now (0.5 from the Treasury, and Livia winces) and raises Lara's popularity in the campaign through ONE input the election already reads: a campaign point in the state where they met (`campaign.mognagna`, summed and clamped with every other writer of it, src/game/election.ts). The risk is one line: at 8.2 the campaign aide reports that she said something on her own account (`term-campaign`). `cabinet.communications = celebrity`, `cabinet.communications.name`.

*The festival in Mognagna. The crowd followed the introduction more closely than it followed the Governor.*

> **Livia Harvan:** "A secretariat for Communications. It is an office and a small budget, not a ministry, and it costs 0.5 to open before the campaign. The name you have in mind would fill halls. I am not sure what else it would fill."

1. **"No secretariat. The press office does the work."** `→ list`
2. **"Offer Communications to the headliner from the festival."** `[cost: 0.5 FC]` `[flag: cabinet_listed = true]` `[flag: cabinet.communications = celebrity]` `[flag: cabinet.communications.name = celebrity_communications]` `[flag: campaign.mognagna += 1]` `→ list`
   ↳ > **Livia Harvan:** "Then I will telephone an agent. I did not expect to say that sentence in this office."

## ticket | The Second Name

⚙️ The Capital Party ticket (author's decision, 1 December 2026). She earned her place on it: the ticket has no price as such. Lucas Belzens, who would have been its candidate, takes the second place in person, as candidate for Vice President (`running_mate = lucas`). He and Vando Trembolo sat across the table from her at the bench round (4.1); one line is coloured by `bond.lucas`. Then the cost that is real: the Popular Movement does not sit the election out. It sends its own name against her, Pelan Avros while he leads the bench, otherwise the bench's new leader (`bench_leader`), and the engine counts him as the third candidate (`record.third_candidate = pm`, src/game/election.ts). NEUTRAL SKELETON: nothing about Lucas's private life or manner is invented. Personal detail: author and ChatGPT (what it costs him to stand second; what the two of them say once the clerk has left). Earlier decisions answered for: the bench round and the package (4.1), every warm or cold choice toward Lucas (`bond.lucas`), the Avros crisis. Later: the forum (8.2), where Lucas is beside her and the Movement's candidate holds the third lectern; the count; the epilogue.

The election clerk leaves the filing on the table. The second line is still blank. Lucas Belzens has come to sign it himself. Vando Trembolo waits by the door.

> **Lucas Belzens:** "My party's members put your name on the first line. I have come to put mine on the second."

> `[if: flag.bond.lucas >= 2]` **Lucas Belzens:** "I would not do this for a candidate I had only read about. I have sat across a table from you."

> `[if: !(flag.bond.lucas >= 2)]` **Lucas Belzens:** "We have been on opposite sides of one table for four years. I know how you count. That is enough for a ticket."

> `[if: flag.lucas_chair_offered]` **Lucas Belzens:** "I told you once that my party had a chair. I did not expect to be the one holding it out."

> **Vando Trembolo:** "The bench will campaign on the programme as filed. I have told them so."

> "Sign it."

⚙️ Vice President Caio Mertens (author's decision D2, review round 2). He serves out the term: one line. Then the cost: the second line of her ticket was the OPP's for four years, and the OPP is angry. Unless its relation with her is very good (its opinion of her at 4 or more AND the benches' list of 6.2 paid, or nothing owed to it), it turns against her: `opp_ticket = turned`, its opinion falls by four, and the rules that already read that opinion in chapter 8 apply (the coalition count at the ballot, the blocking minority at the hearing, the supports in a coup). Otherwise it sits the campaign out (`opp_ticket = stayed`). Earlier decisions answered for: the port appointment and the ministry promised "later" (2.1, 2.2), the benches' list (6.2). Tone: Mertens reports it flatly; he is the one who loses the line.

> **Caio Mertens:** "I am Vice President until the oath in January, and I will do the job until then."

> `[if: opinion.opp >= 4 && (flag.bench_debts == 'honoured' || !flag.bench_debt.opp)]` `[flag: opp_ticket = stayed]` **Caio Mertens:** "Odel has read the ticket. He says the OPP was paid what it was promised, and it will sit this campaign out."

> `[if: !flag.opp_ticket]` `[flag: opp_ticket = turned]` `[opp opinion -4]` **Caio Mertens:** "Odel has read the ticket too. For four years the second line was ours. His people will carry the Movement's posters, and he asked me to tell you so myself."

⚙️ The Movement fields its own candidate. One line: who it is. Tone: a fact reported, not a threat.

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Then the conference sends me. Somebody has to ask you, in front of the country, what the Movement got for four years of its votes."

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Livia Harvan:** "He means it. The Movement will have its own name on the ballot, and it will be his."

> `[if: flag.avros_charged || flag.avros_outcome == 3]` **Bench clerk:** "The conference has voted to send its own name against you. It is the bench's leader. The commission has the filing."

⚙️ Nominee (author, 2 December 2026). The ticket has no price, and Lucas says so again; but a ticket implies a cabinet, and Lara may ask whom his party would bring. Slot `nominee_cp_planning` (PLACEHOLDER): the bench's name for Planning and Development, Tobias Marne's chair today. `asked.nominee_cp_planning`; `nominee.cp_planning` = accepted / other_name (one point of the Capital Party's opinion) / refused. It moves no vote. The first option leaves the matter unspoken, as before. Nothing about Lucas's private life (author and ChatGPT).
⚙️ IDEAS for `nominee_cp_planning` (suggestions for the author and ChatGPT, not decisions). (a) Vando Trembolo (`vando`), in the room: the farm states' voice, who would answer for Tapira's price at the impasse (`impasse_outcome == 8`) and the drought (`tapira_bailout`); a Trembolo already governs Tapira (`arturo`). (b) Lucia Brandt (`brandt`), of the Katanaí Industrial Federation: the city's name, who answers for the port settlement and the wage floor. (c) A contractor's engineer from the Great Project awards (`contractor`). Hesitation: Planning signs every Great Project contract, and the nominee's own state or firm would be bidding.

1. **"Then we have a ticket."** `→ list`
2. **"Lucas, who would your party bring into a cabinet?"** `[once]` `[flag: asked.nominee_cp_planning = true]` `→ ticket`
   ↳ > **Lucas Belzens:** "The ticket has no price, and this is not one. But you asked. My bench has a name for Planning and Development, and it vouches for the name."
   ↳ > **Vando Trembolo:** "The bench would want the works to go where the freight is. That is all it asks of the chair."
   ↳ > **Livia Harvan:** "Planning signs every Great Project contract. I have a reservation about the name, and the chair is Tobias Marne's today. He has not been told there is a conversation."
3. **"Planning goes to your bench's name, if we win."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = accepted]` `→ list`
   ↳ > **Lucas Belzens:** "Then the bench will hear it tonight. I will say it was offered and not asked for."
4. **"Planning goes to your party. Send me another name."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = other_name]` `[cp opinion -1]` `→ list`
   ↳ > **Lucas Belzens:** "I will find you another. The bench will ask me what was wrong with the first."
5. **"No chair is promised before the count."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = refused]` `→ list`
   ↳ > **Lucas Belzens:** "That is what I would have answered. I had to ask on the bench's behalf, and now I have."

→ END

## vanguard | Two Chairs

⚙️ Her answer to the Vanguard's price (author's decision D5; rule of 2 December 2026). `cv_terms` = labour (Justice, Interior and Labour only) / ministries (that chair and one security chair, named in `security`: `cv_security` = defense / intelligence) / all (all three chairs, `cv_security` = both). With `record.vanguard` she is asked for two chairs and may give one: both answers are acceptable to Keln, who is in no position to deny her. Without it the conference asks for all three and will not sign for one: she gives all three, or two of the three at a cost in the Vanguard's opinion. Nothing happens to the present ministers in this term; the epilogue reads the flags when she wins. NEUTRAL SKELETON.
⚙️ Nominees (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who they are). Three slots stand behind the three chairs: `nominee_cv_justice`, `nominee_cv_defense`, `nominee_cv_intelligence` (content/characters.json, each a PLACEHOLDER). She may ask about each before she answers (`asked.nominee_cv_justice`, `asked.nominee_cv_defense`, `asked.nominee_cv_intelligence`); the questions are free and return to the same choice. Her answer about each person is `nominee.cv_justice` / `nominee.cv_defense` / `nominee.cv_intelligence` = accepted (the chair is given and the name stands) / other_name (the chair is given and she asked the conference for another name: one point of the Vanguard's opinion each) / refused (the chair is not given, after she asked about the name). Unset when she never engaged. The spoken lines carry the function only: the post, that the party vouches for the name, that Lara's side has a reservation. Livia says which sitting minister holds each chair (`salgado_resigned`, `voss_resigned`; Kesht has no departure).
⚙️ IDEAS for `nominee_cv_justice` (suggestions for the author and ChatGPT, not decisions). (a) Marco Prestes (`marco`): close to the Vanguard and not a member, so the first name is one she can sign easily; he would answer for the strike and the kitchen (`marco_arrested`, `strike_amnesty`, `cv_price`, `marco_bond`), and after an arrest he would be minister of the police who held him. (b) Amber Babau (`babau`), the party's theorist: a professor given the police, the prisons and the prosecutors. (c) A labour lawyer from the port strike who defended the forty-one files (`strike_outcome`). Hesitation: no experience of the police and prosecution side of the ministry; or a friend she could never dismiss.
⚙️ IDEAS for `nominee_cv_defense` (suggestions; the ideas should let an attentive player sense what the party wants the chair for, without anyone saying it). (a) A former junior officer cashiered under military rule who now runs a mutual aid society for sergeants and corporals, with a register of members by regiment and quarters that the General Staff does not hold. (b) The organiser of the stewards who kept order on the port picket (`strike_outcome`): disciplined men who take orders from the party. (c) A civilian from the Families of the Disappeared's side of the files (`files_petition`), whom the barracks would read as a purge. Hesitation: what he would know about the garrisons near the capital, and whom the NCOs would answer to.
⚙️ IDEAS for `nominee_cv_intelligence` (suggestions; same aim). (a) The party's secretary for organisation, watched by the service in her youth, who rebuilt the party's branches: the same craft from the other side of the door. (b) A former analyst of the service who passed the party its own file. (c) A records lawyer from the archive arc (`term-archives`). Hesitation: her first request would be the files the service keeps on serving officers and on the other parties; the chair is the National Front's only one (Kesht).

Ziara Keln has the filing in front of her and has not signed it yet. She turns the last page toward you.

> `[if: flag.record.vanguard]` **Ziara Keln:** "Two chairs. You may tell me now which of them you can give. I will sign either way. I would rather know before the campaign than after it."

> `[if: !flag.record.vanguard]` **Ziara Keln:** "Three chairs. I will be plain with you: my conference will not sign for one. It did not choose you for what you did, so it wants to hold what you will do. Give me all three, or tell me which two."

> `[if: !flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour is Renata Salgado's ministry. If that chair is on the page, she should hear it from you before she reads it."

> `[if: flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour has had an acting minister since Renata Salgado left. Nobody loses that chair."

> `[if: !flag.record.vanguard && !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's. Intelligence is Darian Kesht's, and it is the one chair the National Front holds. Neither of them has been told."

> `[if: !flag.record.vanguard && flag.voss_resigned]` **Livia Harvan:** "Defense has had an acting minister since Aldric Voss left. Intelligence is Darian Kesht's, and it is the one chair the National Front holds."

1. **"Both chairs. Write them into the filing."** `[show if: flag.record.vanguard]` `[flag: cv_terms = ministries]` `[cv opinion +1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ security`
   ↳ > **Ziara Keln:** "Then it is written. My members have waited a long time to read that page."
2. **"Justice, Interior and Labour. Defense stays where it is."** `[show if: flag.record.vanguard]` `[flag: cv_terms = labour]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ list`
   ↳ > **Ziara Keln:** "One chair, and the one that matters to the people who work. I will take it to them as it is."
3. **"All three chairs. Write them into the filing."** `[show if: !flag.record.vanguard]` `[flag: cv_terms = all]` `[flag: cv_security = both]` `[cv opinion +1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `[if: !flag.nominee.cv_defense]` `[flag: nominee.cv_defense = accepted]` `[if: !flag.nominee.cv_intelligence]` `[flag: nominee.cv_intelligence = accepted]` `→ list`
   ↳ > **Ziara Keln:** "Then it is written, all of it. My conference will be surprised. I will let it be."
4. **"Two of the three. Justice, Interior and Labour, and one security chair."** `[show if: !flag.record.vanguard]` `[flag: cv_terms = ministries]` `[cv opinion -1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ security`
   ↳ > **Ziara Keln:** "Two. My conference asked for three and will count the difference. I will sign, and I will tell them who subtracted."
5. **"Who would sit in Justice, Interior and Labour?"** `[once]` `[flag: asked.nominee_cv_justice = true]` `→ vanguard`
   ↳ > **Ziara Keln:** "My conference has one name for that ministry, and it vouches for the name. You will have it in writing with the filing."
   ↳ > **Ziara Keln:** "The chair is the whole ministry: the police, the prisons, the prosecutors and the labour inspectors. My members care most about the last."
   ↳ > **Livia Harvan:** "I have a reservation about that name. I would rather you heard it before you answer than after."
6. **"And the names for Defense and Intelligence?"** `[show if: !flag.record.vanguard]` `[once]` `[flag: asked.nominee_cv_defense = true]` `[flag: asked.nominee_cv_intelligence = true]` `→ security-names`
7. **"Not that name for Justice. Ask your conference for another."** `[show if: flag.asked.nominee_cv_justice && !flag.nominee.cv_justice]` `[once]` `[flag: nominee.cv_justice = other_name]` `[cv opinion -1]` `→ vanguard`
   ↳ > **Ziara Keln:** "Then my conference chooses again. You will have another name before the convention."
8. **"Not that name for Defense. Ask your conference for another."** `[show if: !flag.record.vanguard && flag.asked.nominee_cv_defense && !flag.nominee.cv_defense]` `[once]` `[flag: nominee.cv_defense = other_name]` `[cv opinion -1]` `→ vanguard`
   ↳ > **Ziara Keln:** "My conference chose that name with some care. It will choose again, with the same care."
9. **"Not that name for Intelligence. Ask your conference for another."** `[show if: !flag.record.vanguard && flag.asked.nominee_cv_intelligence && !flag.nominee.cv_intelligence]` `[once]` `[flag: nominee.cv_intelligence = other_name]` `[cv opinion -1]` `→ vanguard`
   ↳ > **Ziara Keln:** "I will make a note of it. You will be sent another name."

## security | The Second Chair

⚙️ Which security chair (author, 2 December 2026). The Vanguard's second demand is Defense or Intelligence, one of the two, and Lara says which: its long game is a communist seizure of power, and either chair is a step toward it. Keln does not say so; she says her members want to know who commands and who listens. `cv_security` = defense / intelligence, read by the epilogue. Nothing happens to the present ministers in this term. NEUTRAL SKELETON.
⚙️ Reached with `cv_terms = ministries`, on either path. She may ask who would hold each chair (the lines are in `security-names`, shared with the three-chair path), ask for another name for either, and, on the two-chair path only, withdraw the second chair once she has asked about the names (`cv_terms = labour`, one point of the Vanguard's opinion; a conference that asked for three will not sign for one). The chair she does not name is written as refused when she had asked about its nominee. Slots: `nominee_cv_defense`, `nominee_cv_intelligence` (ideas in the notes of `vanguard`).

> **Ziara Keln:** "Justice, Interior and Labour is the first. For the second my conference will take Defense or Intelligence. One of them. I would rather you chose than I did."

> `[if: flag.record.vanguard && !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's. Intelligence is Darian Kesht's, and it is the one chair the National Front holds. Neither of them has been told."

> `[if: flag.record.vanguard && flag.voss_resigned]` **Livia Harvan:** "Defense has had an acting minister since Aldric Voss left. Intelligence is Darian Kesht's, and it is the one chair the National Front holds."

1. **"Defense."** `[flag: cv_security = defense]` `[if: !flag.nominee.cv_defense]` `[flag: nominee.cv_defense = accepted]` `[if: flag.asked.nominee_cv_intelligence]` `[flag: nominee.cv_intelligence = refused]` `→ list`
   ↳ > **Ziara Keln:** "Then my members will learn the names of the regiments. Some of them know a few already."
2. **"Intelligence."** `[flag: cv_security = intelligence]` `[if: !flag.nominee.cv_intelligence]` `[flag: nominee.cv_intelligence = accepted]` `[if: flag.asked.nominee_cv_defense]` `[flag: nominee.cv_defense = refused]` `→ list`
   ↳ > **Ziara Keln:** "The quieter chair. I had thought you would say that one."
3. **"Who would hold each of them?"** `[show if: !flag.asked.nominee_cv_defense]` `[once]` `[flag: asked.nominee_cv_defense = true]` `[flag: asked.nominee_cv_intelligence = true]` `→ security-names`
4. **"Not that name for Defense. Ask your conference for another."** `[show if: flag.asked.nominee_cv_defense && !flag.nominee.cv_defense]` `[once]` `[flag: nominee.cv_defense = other_name]` `[cv opinion -1]` `→ security`
   ↳ > **Ziara Keln:** "My conference chose that name with some care. It will choose again, with the same care."
5. **"Not that name for Intelligence. Ask your conference for another."** `[show if: flag.asked.nominee_cv_intelligence && !flag.nominee.cv_intelligence]` `[once]` `[flag: nominee.cv_intelligence = other_name]` `[cv opinion -1]` `→ security`
   ↳ > **Ziara Keln:** "I will make a note of it. You will be sent another name."
6. **"Neither, with those names. One chair, as the first line says."** `[show if: flag.record.vanguard && flag.asked.nominee_cv_defense]` `[flag: cv_terms = labour]` `[cv opinion -1]` `[flag: nominee.cv_defense = refused]` `[flag: nominee.cv_intelligence = refused]` `→ list`
   ↳ > **Ziara Keln:** "You asked who they were and then closed the page. I will tell my conference it was the names and not the chairs."

## security-names | Two Names

⚙️ The two security nominees, told once, from either choice (the three-chair answer in `vanguard`, or the second chair in `security`); the last line returns to the choice she came from. Slots `nominee_cv_defense` and `nominee_cv_intelligence`, each a PLACEHOLDER (ideas in the notes of `vanguard`). The lines carry the function only: the party vouches for each name, and Livia has a reservation about each. When the identities are written, Keln's description should be a colleague's, flattering and guarded, and Livia's reservation should let an attentive player sense what the party wants these two chairs for; nobody says it.

> **Ziara Keln:** "For Defense my conference has one name, and for Intelligence another. It vouches for both. So do I."

> **Ziara Keln:** "The first would answer for the armed forces and their budget. The second for the service and its files. You will have both names in writing with the filing."

> **Livia Harvan:** "I have a reservation about each of them. They are different reservations. Both are in the folder in front of you."

`[if: flag.cv_terms == 'ministries']` `→ security`

→ vanguard
