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
portraits: [avros, livia, belzens, mertens, vando, keln, celebrity_communications, porper, odel, daur]
openingCast: [livia]
chapter: 8
turn: 1
---

## opening

`[if: !flag.avros_charged && flag.avros_outcome != 3]` Avros has written the names of three delegates on the back of the agenda. He leaves it open on the table where you can read it. `[room: avros]`

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "They'll ask who would be in the cabinet next term. Two of them asked me already. I told them to wait until you were in the room."

> `[if: flag.avros_charged || flag.avros_outcome == 3]` **Bench clerk:** "The delegates sent their questions to this office. I can lodge your application with the conference or send you the other parties' filing dates."

⚙️ The delegates' answer (election rule R9; draft 2 B and D "7.1"). The warning that a market president may be refused by her own party is given one turn earlier, by Mertens in `term-record-review` (7.1); here only the answer is heard. Tension on the Popular Movement ticket is real: the delegates hold the lower tax, the veto on separable lines and the state revenue rule against her (`pm_market.*`, engine), and refuse below a neutral opinion. A president refused for her programme (`nomination_refused = market`) can reach the Capital Party's selection on that route: its members count for her what the Movement counted against her. The Vanguard's invitation reads what she answered Marco at 6.3 and Keln at 7.1 (`cv_price`, `coalition_offer.cv`, `minimum_wage`). People who answer here for earlier decisions: Avros or his successor on the bench (`bench_leader`, after the Avros crisis), Ziara Keln, the Capital Party's delegate. Later: the campaign (8.2), the count, the epilogue.

> `[if: flag.bench_leader == 'reformer']` **Bench clerk:** "The bench's new leader has released her delegates. She’s told them to make up their own minds."

> `[if: flag.bench_leader == 'statist']` **Bench clerk:** "The bench's new leader has instructed his delegates to ask one question: what the Movement got for four years of its votes."

> `[if: flag.record_focus && flag.record_focus != 'undecided']` **Livia Harvan:** "The conference has the page you chose at the record review. The delegates have brought their own copies."

> `[if: flag.cv_price == 'warned']` **Livia Harvan:** "The Vanguard has sent no invitation. Marco Prestes is speaking for its candidate."

⚙️ The Vanguard does not deny a president who acted the part (author's decision D5, review round 2). `record.vanguard` (engine, src/game/record.ts `vanguardRecord`) is true when she carried its measures in the economy (a project or an asset kept in public hands, the progressive tax), in social affairs (the registered compact, the wage decree, national districts) and empowered the Vanguard itself (its clauses signed in Marco's kitchen at 6.3, its coalition offer accepted at 7.1, or its opinion of her at the invitation's line). Then the invitation is certain and the selection is a formality; Keln says so before she is asked. Tone: Keln is dry and exact, and for once has nothing to bargain for.

> `[if: flag.record.vanguard]` **Ziara Keln:** "Madam President, we went through four years of your decrees yesterday. The delegates voted to invite you. For once they’ve sent me here without a list of demands."

⚙️ Engineered crisis 1 (docs/story/arcs/_ENGINEERED-CRISES.md): the road the Vanguard did not expect. One line by what became of the orders of 7.1 (`orders_status`, written at 7.3 in `term-orders-ninety`). Renewed: the conference is invited by a record it never planned for. Struck: she gave the companies back, the engine no longer counts them (`record.vanguard` may be false), and Keln says what her conference saw. Heard aloud and not signed (`emergency_orders == 'withdrawn'`): Keln remembers the evening (the line stood in the record review until the Treasury sitting was placed after it, 3 December).

> `[if: flag.orders_status == 'renewed' && flag.cv_price != 'warned']` **Ziara Keln:** "I had to read those last orders out twice. You’re about the last person we expected to sign them."

> `[if: flag.orders_status == 'struck' && flag.cv_price != 'warned']` **Ziara Keln:** "My conference watched you take back what you had sold and then send it to a chamber you knew would return it. It has not decided what to call that."

> `[if: flag.emergency_orders == 'withdrawn' && flag.cv_price != 'warned']` **Ziara Keln:** "I crossed the city one night in the spring to watch you close a statute book. My conference has been told about that evening. It asked me what you had wanted to hear."

1. **"Seek the Popular Movement nomination."** `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
2. **"Accept the Communist Vanguard invitation to enter its selection."** `[show if: flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted' || flag.record.vanguard)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
   ↳ > `[if: flag.record.vanguard]` **Ziara Keln:** "I'll take you into the selection with the record I gave the delegates. They already know the programme you carried."
   ↳ > `[if: !flag.record.vanguard]` **Ziara Keln:** "The conference agreed to consider you. Here are the terms the delegates will read before they vote."
   ↳ `[if: flag.labor_compact]` > **Ziara Keln:** "The delegates have the registered pay agreement. They want to know whether you'll keep inspectors on it after the election."
   ↳ `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` > **Ziara Keln:** "They also have the wage decree. It is the first thing on the page."
   ↳ `[if: flag.minimum_wage == 'refused']` > **Ziara Keln:** "They remember that you would not raise the wage before the election. They have invited you anyway. Some of them will ask why."
   ↳ `[if: flag.occupation == 'evicted']` > **Ziara Keln:** "And they will ask about the forty families in Mognagna. I would prepare that answer."
3. **"Accept the Capital Party invitation to enter its selection."** `[show if: (opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
   ↳ > **Capital Party delegate:** "The invitation came from the members authorized to put your name forward. They'll need your answer before they vote."
   ↳ `[if: flag.cp_nomination_platform]` > **Capital Party delegate:** "Our members cited the district settlement, the state revenue rule, and the veto on separable lines. Those are the terms on which they agreed to put your name forward."
   ↳ > **Livia Harvan:** "If you take their ticket, the Movement can put up its own candidate. You'd be asking its voters to come with you."
4. **"Finish the term without standing."** `[flag: retired = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll tell the transition office when you want the announcement made."

## answer

> `[if: (flag.nomination_requested == 'pm' && opinion.pm >= 0 && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')) || (flag.nomination_requested == 'cv' && (opinion.cv >= 4 || flag.record.vanguard)) || (flag.nomination_requested == 'cp' && (opinion.cp >= 5 || flag.cp_nomination_platform || flag.nomination_refused == 'market'))]` `[flag: nomination_approved = true]` **Election clerk:** "I have the signed return from the selection. I can register your candidacy when you give me the filing."

⚙️ The Vanguard's answer and its price (author's decision D5). It asks little of a president it has just selected: two chairs in the next cabinet, Justice, Interior and Labour, and one security chair, Defense or Intelligence, whichever she names (author, 2 December: the Vanguard's end game is a communist coup, so it demands one of the two). It backed her four years ago and got no ministry (story bible), and Keln says so. Who answers for earlier decisions: Keln, for the compact, the wage decree and Marco's kitchen. Her answer to the price is taken after the filing, in `vanguard`, and written to `cv_terms`, which the epilogue reads. No mechanics are promised for a second term.

⚙️ The coalition price (author, 2 December 2026: "the asks must collide"). When Lara secures a party's support for the run, the party asks for a ministry from the ones the design documents say it covets (docs/gdd, party pages "Coveted ministries" and ministry pages "Coveted by"; the six ministries of content/ministries.json only). First choice / fallback: OPP Justice / Intelligence; National Front Education / Defense; Communist Vanguard Justice / Defense (on its own ticket the author's rule instead); Faith and Family Education / Justice; Civic Alliance Education / Justice; Capital Party Planning / Justice; Popular Movement Health / Planning. The scene writes `ask.<party>` and `ask.<party>.fallback`; each chair is given once, in the list at 8.1 (`term-nomination`), and the outcome per party is computed when the list closes (src/game/cabinet.ts): `cabinet_deal.<party>` = first / second / none.
⚙️ The Popular Movement's own price on its ticket: Health and Social Programmes first, Planning and Development as its fallback. Slots `nominee_pm_health`, `nominee_pm_planning` (PLACEHOLDERS). Said by Pelan Avros while he leads the bench, otherwise by the bench clerk; written with the filing (`ask.pm`, `ask.pm.fallback`). Planning collides with the Capital Party; Health with nobody.

> `[if: flag.nomination_requested == 'pm' && flag.nomination_approved && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "The delegates had one question, and I answered it for them. They want someone from the Movement to run Health next term. If you’ve promised Health to somebody else, they’ll settle for Planning."

> `[if: flag.nomination_requested == 'pm' && flag.nomination_approved && (flag.avros_charged || flag.avros_outcome == 3)]` **Bench clerk:** "The delegates attached one request to the return. They want someone from the Movement to run Health next term. If you’ve promised Health to somebody else, they’ll settle for Planning."

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && flag.record.vanguard]` **Ziara Keln:** "The conference voted before lunch. Nobody asked for the floor against you. That has not happened in my time."

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && !flag.record.vanguard]` **Ziara Keln:** "The conference voted for you. It was not unanimous. They will watch the first year."

⚙️ The price follows the record (author, 2 December 2026). A president who governed as the Vanguard's ally (`record.vanguard`) is asked for little: two chairs, Justice, Interior and Labour (one ministry, Renata Salgado's) and one security chair, Defense or Intelligence, which she names. A president who did not follow its policies and still seeks its ticket (the conference voted for her without unanimity) is asked for all three: Justice, Interior and Labour, Defense and Intelligence. Keln says so plainly.

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && flag.record.vanguard]` **Ziara Keln:** "Four years ago the Vanguard backed you and got no ministry. This time we ask for two chairs in the next cabinet, in writing: Justice, with Interior and Labour, and one of the two security chairs. Nothing else is on the page."

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved && !flag.record.vanguard]` **Ziara Keln:** "Four years ago the Vanguard backed you and got no ministry. This time my conference voted for a president who did not govern as we would have. So it asks for three chairs in the next cabinet, in writing: Justice, with Interior and Labour; Defense; and Intelligence."

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && flag.avros_outcome == 1 && flag.accountant_review == 'referral']` **Bench clerk:** "Avros's district delegates voted against you. Their statement names the immunity vote and the referral of the payment records. The conference accepted the division."

⚙️ The Popular Movement refuses a market president: the delegates name what she enacted. Shown instead of the Avros line when the refusal is about the programme. Tone: a clerk reading a statement.

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')]` `[flag: nomination_refused = market]` **Bench clerk:** "The delegates' statement names the tax law and the clauses you carried with the Capital Party's votes. The conference voted not to send your name."

> `[if: !flag.nomination_approved]` **Election clerk:** "The party has confirmed it isn't sending your name. You can approach another party while filings remain open."

> `[if: !flag.nomination_approved && flag.nomination_refused == 'market' && !flag.nomination_tried.cp]` **Livia Harvan:** "The Capital Party’s secretary was on the phone ten minutes later. He says half his delegates would be delighted to run on the very things ours objected to. They want you to stand."

> `[if: flag.nomination_approved && flag.nomination_requested == 'cp' && flag.nomination_refused == 'market' && !flag.cp_nomination_platform]` **Capital Party delegate:** "Our members read the Movement's statement as a recommendation. They voted this afternoon."

1. **"File the Popular Movement papers."** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[flag: candidate = pm]` `[flag: ask.pm = health]` `[flag: ask.pm.fallback = planning]` `→ list`
2. **"File the Communist Vanguard papers."** `[show if: flag.nomination_requested == 'cv' && flag.nomination_approved]` `[flag: candidate = cv]` `→ vanguard`
3. **"File the Capital Party papers."** `[show if: flag.nomination_requested == 'cp' && flag.nomination_approved]` `[flag: candidate = cp]` `[flag: ask.cp = planning]` `[flag: ask.cp.fallback = justice]` `[flag: running_mate = lucas]` `[pm opinion -3]` `[-1 ECON]` `[if: flag.cp_nomination_platform]` `[cp opinion_rv +5]` `→ ticket`
4. **"Let the filing deadline pass."** `[flag: nomination_closed = true]` `[flag: retired = true]` `→ END`
5. **"Ask the Popular Movement to consider my name."** `[show if: !flag.nomination_tried.pm && !flag.nomination_approved]` `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
6. **"Take up the Communist Vanguard's invitation."** `[show if: !flag.nomination_tried.cv && !flag.nomination_approved && flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted' || flag.record.vanguard)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
7. **"Take up the Capital Party's invitation."** `[show if: !flag.nomination_tried.cp && !flag.nomination_approved && ((opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform || flag.nomination_refused == 'market')]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
8. **"Who would the bench send to the cabinet?"** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[once]` `[flag: asked.nominee_pm_health = true]` `[flag: asked.nominee_pm_planning = true]` `→ answer`
   ↳ > `[if: !flag.dara_resigned]` **Livia Harvan:** "Owin Dara for Health. He's already got a full in-tray. He'd like to finish what's in it. If you let the bench claim his appointment, it will expect a say in who comes after him."
   ↳ > `[if: flag.dara_resigned]` **Livia Harvan:** "Julio Porper for Health. He wants the mayors to have somebody they can ring on Sunday. Most of the mayors who have his home number are in Mognagna."
   ↳ > **Livia Harvan:** "For Planning, Elisa Monte. She priced the repairs on the interior roads. Three of the districts whose applications she'd be ranking have paid for her work. I'd ask her how the fourth district gets a hearing."

## list | The List for the Run

⚙️ Filing the ticket opens a draft. The review uses the same order of prior agreements as the signed list. A second bid is a request for two offices, never an automatic allocation.

`[if: flag.list_started]` `→ folders`

`[flag: list_started = true]` Livia has six folders open on the carpet. She's been using the decent chairs for the people who've come in to ask for jobs.

> **Livia Harvan:** "I've called back everybody we promised a place. I thought you might like to know how many of them wrote down the same ministry."

> **Lara Vento:** "How many?"

> **Livia Harvan:** "Let's put it this way. One of them asked me if Justice came with the office on the corner. I told him he'd have to share the window."

> **Livia Harvan:** "I'll start with the promises we made first. If a job's taken, I try the other name. You can put a name against any of these before I do that."

> `[if: flag.second_bid.pm]` **Livia Harvan:** "The Movement wants Health and Planning together. Their mayors in Ibicuí have offered to take the two candidates round the districts as a pair."

> `[if: flag.second_bid.opp]` **Livia Harvan:** "Odel sent back the page. He crossed out “or” between Justice and Intelligence. The local committees in Mognagna are waiting to see if you initial it."

> `[if: flag.second_bid.nf]` **Livia Harvan:** "The Front wants both Education and Defense. Daur will bring the Tekoku district chairs out for a joint tour if he gets the two names."

> `[if: flag.second_bid.cp]` **Livia Harvan:** "The Capital bench wants Justice as well as Planning. Trembolo has put a week of meetings in Tapira on hold."

> `[if: flag.second_bid.pm || flag.second_bid.opp || flag.second_bid.cp || flag.second_bid.nf]` **Lara Vento:** "They agreed to one."

> `[if: flag.second_bid.pm || flag.second_bid.opp || flag.second_bid.cp || flag.second_bid.nf]` **Livia Harvan:** "They'll honour that. If you want the extra help, give them both jobs yourself. Smaller benches settle sooner. So do the people who still take your word for things."

> `[if: flag.met.celebrity_communications]` **Livia Harvan:** "Somebody in the campaign office wrote Nara Luzia under Education. I assumed they wanted her to sing at the announcement. They meant the job."

→ folders

## folders

1. **"Leave the list as it stands. Read it back before I sign."** `[flag: review_list = true]` `→ review-list`
2. **Defense** `[show if: flag.met.independent_defense || ((flag.cv_terms == 'all' || flag.cv_security == 'defense') || (flag.candidate != 'cv' && flag.ask.cv.fallback == 'defense')) || (flag.ask.nf == 'defense' || flag.ask.nf.fallback == 'defense')]` `→ list-defense`
3. **Justice, Interior and Labour** `[show if: flag.met.independent_justice || (flag.cv_terms || flag.ask.cv == 'justice') || (flag.ask.opp == 'justice' || flag.ask.opp.fallback == 'justice') || (flag.ask.ca == 'justice' || flag.ask.ca.fallback == 'justice') || (flag.ask.fff == 'justice' || flag.ask.fff.fallback == 'justice') || (flag.ask.cp == 'justice' || flag.ask.cp.fallback == 'justice')]` `→ list-justice`
4. **Intelligence** `[show if: flag.met.independent_intelligence || (flag.cv_terms == 'all' || flag.cv_security == 'intelligence') || (flag.ask.opp == 'intelligence' || flag.ask.opp.fallback == 'intelligence')]` `→ list-intelligence`
5. **Planning and Development** `[show if: flag.met.independent_planning || (flag.ask.cp == 'planning' || flag.ask.cp.fallback == 'planning') || (flag.ask.pm == 'planning' || flag.ask.pm.fallback == 'planning')]` `→ list-planning`
6. **Health and Social Programmes** `[show if: flag.met.independent_health || (flag.festival && !flag.dara_resigned) || (flag.ask.pm == 'health' || flag.ask.pm.fallback == 'health')]` `→ list-health`
7. **Education** `[show if: flag.met.celebrity_communications || flag.met.independent_education || (flag.ask.ca == 'education' || flag.ask.ca.fallback == 'education') || (flag.ask.fff == 'education' || flag.ask.fff.fallback == 'education') || (flag.ask.nf == 'education' || flag.ask.nf.fallback == 'education')]` `→ list-education`
8. **"Ask the Movement about Health and Planning together."** `[show if: flag.second_bid.pm]` `→ pair-pm`
9. **"Call Odel about Justice and Intelligence together."** `[show if: flag.second_bid.opp]` `→ pair-opp`
10. **"Ask Daur why he needs two ministries."** `[show if: flag.second_bid.nf]` `→ pair-nf`
11. **"Call Trembolo about Planning and Justice together."** `[show if: flag.second_bid.cp]` `→ pair-cp`

## pair-pm | Two Days in Ibicuí

> **Caio Mertens:** "Our mayors are very keen to help. They've agreed to take us on a two-day tour of every clinic with an unfinished access road."

> **Lara Vento:** "I could do without that tour."

> **Caio Mertens:** "So could I. With Elisa Monte along we'd have somebody who can tell them when the roads are due."

> `[if: !flag.dara_resigned]` **Lara Vento:** "Owin already has Health. All I'm giving the Movement is the right to say it was their idea."

> `[if: !flag.dara_resigned]` **Caio Mertens:** "And the right to name his successor if he leaves. That's the bit they're interested in."

> `[if: flag.dara_resigned]` **Caio Mertens:** "They want Porper for Health. He'll take their instructions if Monte's on the bus with him."

1. **"Put the Movement down for both jobs. Book the tour."** `[flag: cabinet_listed = true]` `[flag: cabinet.health = pm]` `[flag: cabinet.planning = pm]` `→ folders`
2. **"I'll decide one job at a time."** `→ folders`

## pair-opp | The Correction

> **Lara Vento:** "I have your amendment, Odel. In green ink. Did you think I wouldn't see it in black?"

> **Odel Harvan:** "I was in a school when you rang. The headmistress lent me her pen."

> **Lara Vento:** "Cecília Moura at Justice and Gil Arantes at Intelligence. What on earth would I do if I wanted to investigate a member of your party?"

> **Odel Harvan:** "Cecília's represented half of them. She'd be able to give you their addresses."

He lets you wait for the rest of the answer.

> **Odel Harvan:** "Give me one name and I'll go on the radio for you, as agreed. Give me both and I'll spend the last week in Mognagna with the county chairs. You know what those men can do in a week."

1. **"Write in Moura and Arantes. I'll take the week."** `[flag: cabinet_listed = true]` `[flag: cabinet.justice = opp]` `[flag: cabinet.intelligence = opp]` `→ folders`
2. **"The radio will do. I'll finish the list myself."** `→ folders`

## pair-nf | A Place on the Platform

> **Henrick Daur:** "Vilas and Prado. Ask them how many towns in Tekoku have a college that trains teachers, and how many have a pension society. Put the two lists together and there are only four places we can't fill a hall."

> **Lara Vento:** "What happens in the other four?"

> **Henrick Daur:** "I speak."

> **Lara Vento:** "For me?"

> **Henrick Daur:** "For the agreement. Edvar and I are both entitled to read it aloud."

1. **"Put Vilas at Education and Prado at Defense."** `[flag: cabinet_listed = true]` `[flag: cabinet.education = nf]` `[flag: cabinet.defense = nf]` `→ folders`
2. **"You can have the hall. I'm keeping the list open."** `→ folders`

## pair-cp | The Growers' Congress

> **Vando Trembolo:** "If you come to Tapira with a Planning minister the first question will be about the freight rates. You'll do well there."

> **Lara Vento:** "And the second?"

> **Vando Trembolo:** "Who'll settle the cases against the carriers. I'd like João Faria on the platform for that one."

> **Lara Vento:** "Half the carriers are his clients."

> **Vando Trembolo:** "Which gives him an excellent reason to settle before he takes the oath."

> `[if: flag.nominee.cp_planning == 'other_name']` **Lara Vento:** "And I still want a replacement for Lia Veras. We settled that."

1. **"Give your bench Planning and Justice. I'll open the congress."** `[flag: cabinet_listed = true]` `[flag: cabinet.planning = cp]` `[flag: cabinet.justice = cp]` `→ folders`
2. **"I'll take the questions myself. Leave the draft alone."** `→ folders`

## list-defense | Defense

`[if: flag.met.independent_defense]` *Davi Rios, the quartermaster. You remember Voss taking a pencil to his own book after Rios showed him the depot copy.*

> `[if: ((flag.cv_terms == 'all' || flag.cv_security == 'defense') || (flag.candidate != 'cv' && flag.ask.cv.fallback == 'defense')) && flag.nominee.cv_defense != 'other_name']` **Livia Harvan:** "The Vanguard asked for this chair. The name on the page is Bruno Sera."

> `[if: ((flag.cv_terms == 'all' || flag.cv_security == 'defense') || (flag.candidate != 'cv' && flag.ask.cv.fallback == 'defense')) && flag.nominee.cv_defense == 'other_name']` **Livia Harvan:** "Bruno Sera was struck out at your request. The Vanguard still wants the chair for its replacement."

> `[if: (flag.ask.nf == 'defense' || flag.ask.nf.fallback == 'defense')]` **Livia Harvan:** "The National Front would take this chair as its second choice. Captain Bento Prado is its nominee."

> `[if: !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's today."

> `[if: flag.voss_resigned]` **Livia Harvan:** "Defense has an acting minister today."

> `[if: flag.met.independent_defense]` **Livia Harvan:** "Rios is prepared to put his depot figures on the air. He'll be most useful if you paid for the work he can show the garrisons."

1. **"Defense stays as it stands."** `→ folders`
2. **"Aldric Voss keeps Defense, whatever was promised."** `[show if: !flag.voss_resigned]` `[flag: cabinet_listed = true]` `[flag: cabinet.defense = sitting]` `→ folders`
3. **"Defense goes to the Vanguard's name."** `[show if: ((flag.cv_terms == 'all' || flag.cv_security == 'defense') || (flag.candidate != 'cv' && flag.ask.cv.fallback == 'defense'))]` `[flag: cabinet_listed = true]` `[flag: cabinet.defense = cv]` `→ folders`
4. **"Defense goes to the National Front's name."** `[show if: (flag.ask.nf == 'defense' || flag.ask.nf.fallback == 'defense')]` `[flag: cabinet_listed = true]` `[flag: cabinet.defense = nf]` `→ folders`
5. **"Name Davi Rios for Defense."** `[show if: flag.met.independent_defense]` `[flag: cabinet_listed = true]` `[flag: cabinet.defense = independent]` `[flag: cabinet.defense.name = independent_defense]` `→ folders`

## list-justice | Justice, Interior and Labour

`[if: flag.met.independent_justice]` *Rosa Vilar, who turned the case files over and showed you the same witness number on both.*

> `[if: (flag.cv_terms || flag.ask.cv == 'justice') && flag.nominee.cv_justice != 'other_name']` **Livia Harvan:** "The Vanguard asked for this chair first. The name on the page is Eva Amaro."

> `[if: (flag.cv_terms || flag.ask.cv == 'justice') && flag.nominee.cv_justice == 'other_name']` **Livia Harvan:** "Eva Amaro was struck out at your request. The Vanguard still wants the chair for its replacement."

> `[if: (flag.ask.opp == 'justice' || flag.ask.opp.fallback == 'justice')]` **Livia Harvan:** "The OPP asked for this chair first. Cecília Moura would leave her practice to take it."

> `[if: (flag.ask.ca == 'justice' || flag.ask.ca.fallback == 'justice')]` **Livia Harvan:** "The Alliance would take this chair as its second choice. Vera Domar runs its legal clinic."

> `[if: (flag.ask.fff == 'justice' || flag.ask.fff.fallback == 'justice')]` **Livia Harvan:** "Faith and Family would take this chair as its second choice. Their solicitor, Samuel Orta, has agreed to serve."

> `[if: (flag.ask.cp == 'justice' || flag.ask.cp.fallback == 'justice')]` **Livia Harvan:** "The Capital Party's bench would take this chair as its second choice. João Faria is the lawyer it proposes."

> `[if: !flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour is Renata Salgado's today."

> `[if: flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour has an acting minister today."

> `[if: flag.met.independent_justice]` **Livia Harvan:** "Vilar will meet the court reporters. The first thing they'll ask is whether she's free to look at your own office."

1. **"Justice, Interior and Labour stays as it stands."** `→ folders`
2. **"Renata Salgado keeps Justice, Interior and Labour, whatever was promised."** `[show if: !flag.salgado_resigned]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = sitting]` `→ folders`
3. **"Justice, Interior and Labour goes to the Vanguard's name."** `[show if: (flag.cv_terms || flag.ask.cv == 'justice')]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = cv]` `→ folders`
4. **"Justice, Interior and Labour goes to the OPP's name."** `[show if: (flag.ask.opp == 'justice' || flag.ask.opp.fallback == 'justice')]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = opp]` `→ folders`
5. **"Justice, Interior and Labour goes to the Alliance's name."** `[show if: (flag.ask.ca == 'justice' || flag.ask.ca.fallback == 'justice')]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = ca]` `→ folders`
6. **"Justice, Interior and Labour goes to Faith and Family's name."** `[show if: (flag.ask.fff == 'justice' || flag.ask.fff.fallback == 'justice')]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = fff]` `→ folders`
7. **"Justice, Interior and Labour goes to the Capital Party bench's name."** `[show if: (flag.ask.cp == 'justice' || flag.ask.cp.fallback == 'justice')]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = cp]` `→ folders`
8. **"Name Rosa Vilar for Justice, Interior and Labour."** `[show if: flag.met.independent_justice]` `[flag: cabinet_listed = true]` `[flag: cabinet.justice = independent]` `[flag: cabinet.justice.name = independent_justice]` `→ folders`

## list-intelligence | Intelligence

`[if: flag.met.independent_intelligence]` *Nuno Sá, who spotted the translator carried at full time on two different staffing lists.*

> `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence') && flag.nominee.cv_intelligence != 'other_name']` **Livia Harvan:** "The Vanguard asked for this chair. The name on the page is Ada Urbel."

> `[if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence') && flag.nominee.cv_intelligence == 'other_name']` **Livia Harvan:** "Ada Urbel was struck out at your request. The Vanguard still wants the chair for its replacement."

> `[if: (flag.ask.opp == 'intelligence' || flag.ask.opp.fallback == 'intelligence')]` **Livia Harvan:** "The OPP would take this chair as its second choice. Gil Arantes worked in the service archive."

> **Livia Harvan:** "Intelligence is Darian Kesht's today."

> `[if: flag.met.independent_intelligence]` **Livia Harvan:** "Sá has the translators' association behind him. He'll answer questions about the records in Tekoku, provided the district officers stay out of it."

1. **"Intelligence stays as it stands."** `→ folders`
2. **"Darian Kesht keeps Intelligence, whatever was promised."** `[flag: cabinet_listed = true]` `[flag: cabinet.intelligence = sitting]` `→ folders`
3. **"Intelligence goes to the Vanguard's name."** `[show if: (flag.cv_terms == 'all' || flag.cv_security == 'intelligence')]` `[flag: cabinet_listed = true]` `[flag: cabinet.intelligence = cv]` `→ folders`
4. **"Intelligence goes to the OPP's name."** `[show if: (flag.ask.opp == 'intelligence' || flag.ask.opp.fallback == 'intelligence')]` `[flag: cabinet_listed = true]` `[flag: cabinet.intelligence = opp]` `→ folders`
5. **"Name Nuno Sá for Intelligence."** `[show if: flag.met.independent_intelligence]` `[flag: cabinet_listed = true]` `[flag: cabinet.intelligence = independent]` `[flag: cabinet.intelligence.name = independent_intelligence]` `→ folders`

## list-planning | Planning and Development

`[if: flag.met.independent_planning]` *Iara Melo, the engineer who let each group draw on a clean copy of the survey before bringing them together.*

> `[if: (flag.ask.cp == 'planning' || flag.ask.cp.fallback == 'planning') && flag.nominee.cp_planning != 'other_name']` **Livia Harvan:** "The Capital Party's bench asked for this chair first. The name on the page is Lia Veras."

> `[if: (flag.ask.cp == 'planning' || flag.ask.cp.fallback == 'planning') && flag.nominee.cp_planning == 'other_name']` **Livia Harvan:** "Lia Veras was struck out at your request. The Capital Party still wants the chair for its replacement."

> `[if: (flag.ask.pm == 'planning' || flag.ask.pm.fallback == 'planning')]` **Livia Harvan:** "The Movement's bench would take this chair as its second choice. Their engineer, Elisa Monte, has already asked to see the district road estimates."

> **Livia Harvan:** "Planning and Development is Tobias Marne's today."

> `[if: flag.met.independent_planning]` **Livia Harvan:** "Melo can take the civil engineers through the works in Tapira. If there's a finished project to visit, they'll put on the buses."

1. **"Planning and Development stays as it stands."** `→ folders`
2. **"Tobias Marne keeps Planning and Development, whatever was promised."** `[flag: cabinet_listed = true]` `[flag: cabinet.planning = sitting]` `→ folders`
3. **"Planning and Development goes to the Capital Party bench's name."** `[show if: (flag.ask.cp == 'planning' || flag.ask.cp.fallback == 'planning')]` `[flag: cabinet_listed = true]` `[flag: cabinet.planning = cp]` `→ folders`
4. **"Planning and Development goes to the Movement bench's name."** `[show if: (flag.ask.pm == 'planning' || flag.ask.pm.fallback == 'planning')]` `[flag: cabinet_listed = true]` `[flag: cabinet.planning = pm]` `→ folders`
5. **"Name Iara Melo for Planning and Development."** `[show if: flag.met.independent_planning]` `[flag: cabinet_listed = true]` `[flag: cabinet.planning = independent]` `[flag: cabinet.planning.name = independent_planning]` `→ folders`

## list-health | Health and Social Programmes

`[if: flag.met.independent_health]` *Inês Vidal's name is on the list. You remember the bus timetable under the glass at her desk in Sugar Bay.*

> `[if: (flag.ask.pm == 'health' || flag.ask.pm.fallback == 'health')]` **Livia Harvan:** "The Movement's bench asked for this chair first."

> `[if: !flag.dara_resigned]` **Livia Harvan:** "Health and Social Programmes is Owin Dara's today."

> `[if: flag.dara_resigned && flag.nominee.opp_health != 'accepted']` **Livia Harvan:** "Health and Social Programmes has an acting minister today."

> `[if: flag.dara_resigned && flag.nominee.opp_health == 'accepted']` **Livia Harvan:** "Dr. Valim holds Health. He came in under your agreement with the OPP when Owin left."

> `[if: flag.met.independent_health]` **Livia Harvan:** "Vidal has kept the clinic rosters. She'll do the Sugar Bay broadcast, and she wants us to let the callers check those hours."

1. **"Health and Social Programmes stays as it stands."** `→ folders`
2. **"Owin Dara keeps Health and Social Programmes, whatever was promised."** `[show if: !flag.dara_resigned]` `[flag: cabinet_listed = true]` `[flag: cabinet.health = sitting]` `→ folders`
3. **"Health and Social Programmes goes to the Movement bench's name."** `[show if: (flag.ask.pm == 'health' || flag.ask.pm.fallback == 'health')]` `[flag: cabinet_listed = true]` `[flag: cabinet.health = pm]` `→ folders`
4. **"Name Inês Vidal for Health and Social Programmes."** `[show if: flag.met.independent_health]` `[flag: cabinet_listed = true]` `[flag: cabinet.health = independent]` `[flag: cabinet.health.name = independent_health]` `→ folders`

5. **"Ask Porper to stand for Health in his own right."** `[show if: flag.festival && !flag.dara_resigned]` `→ porper`

## porper | The Sunday Number

> **Julio Porper:** "I rang your people about a bus. They told me you'd like me to run Health. I'd like to know whether I can have the bus first."

> **Lara Vento:** "Where's it going?"

> **Julio Porper:** "The dialysis unit. A woman in the village I took you to for the festival has been spending two nights a week in a boarding house because the county bus comes home before she's finished."

> **Lara Vento:** "And if I offered you the ministry?"

> **Julio Porper:** "I'd like the mayors to be able to change a timetable without coming to the capital. Give me that and I'll take you round every town in the valley."

> `[if: flag.mognagna_route == 'current']` **Livia Harvan:** "He can put the whole water committee to work on the campaign by tomorrow. It's the same people who draw up the delivery lists."

> `[if: flag.mognagna_route != 'current']` **Livia Harvan:** "Several of those mayors still want control of the water deliveries. He's offering you their platforms."

> `[if: flag.ask.pm]` **Livia Harvan:** "He wants to choose his own staff. The Movement will insist you find them something else."

1. **"Give Porper Health. The towns can set the schedules."** `[flag: cabinet_listed = true]` `[flag: cabinet.health = independent]` `[flag: cabinet.health.name = porper]` `→ folders`
2. **"Send the timetable to Dara. I'll call you about the bus."** `→ list-health`

## list-education | Education

> `[if: flag.met.celebrity_communications]` **Livia Harvan:** "Nara sold out the stadium in Katanaí twice. We had to bus people in to fill the sports hall across the road. I can see why the campaign wants her."

`[if: flag.met.independent_education]` *Marta Leal, the district schools officer in Mognagna. Dates in ink for the teachers who had said yes. Dates in pencil for the ones she was still ringing.*

> `[if: (flag.ask.ca == 'education' || flag.ask.ca.fallback == 'education')]` **Livia Harvan:** "The Alliance asked for this chair first. Maria Curite is prepared to take it."

> `[if: (flag.ask.fff == 'education' || flag.ask.fff.fallback == 'education')]` **Livia Harvan:** "Faith and Family asked for this chair first. Dina Salém would leave her night school for it."

> `[if: (flag.ask.nf == 'education' || flag.ask.nf.fallback == 'education')]` **Livia Harvan:** "The National Front asked for this chair first. Ana Vilas directs the teachers' college in Tekoku."

> `[if: !flag.kaval_resigned]` **Livia Harvan:** "Education is Helena Kaval's today."

> `[if: flag.kaval_resigned]` **Livia Harvan:** "Education has an acting minister today."

> `[if: flag.met.independent_education]` **Livia Harvan:** "Leal can tell the hill towns which teachers will actually be there. If you paid for the posts, she'll get a good hearing."

1. **"Education stays as it stands."** `→ folders`
2. **"Helena Kaval keeps Education, whatever was promised."** `[show if: !flag.kaval_resigned]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = sitting]` `→ folders`
3. **"Education goes to the Alliance's name."** `[show if: (flag.ask.ca == 'education' || flag.ask.ca.fallback == 'education')]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = ca]` `→ folders`
4. **"Education goes to Faith and Family's name."** `[show if: (flag.ask.fff == 'education' || flag.ask.fff.fallback == 'education')]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = fff]` `→ folders`
5. **"Education goes to the National Front's name."** `[show if: (flag.ask.nf == 'education' || flag.ask.nf.fallback == 'education')]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = nf]` `→ folders`
6. **"Name Marta Leal for Education."** `[show if: flag.met.independent_education]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = independent]` `[flag: cabinet.education.name = independent_education]` `→ folders`
7. **"Get Nara Luzia on the phone about Education."** `[show if: flag.met.celebrity_communications]` `→ luzia`

## luzia | The Invitation

> `[if: flag.met.independent_education]` **Livia Harvan:** "Before I dial, what do I say to Marta Leal? She's been at the school since seven waiting for this call."

> `[if: !flag.met.independent_education && !flag.kaval_resigned]` **Livia Harvan:** "Helena's down the hall. I'd rather you told her yourself."

> **Lara Vento:** "Ask Nara if she's free on Friday."

The first thing you hear is the end of a song. A man in the studio asks for another take.

> **Nara Luzia:** "Friday? I've sold both houses. I could get you two seats if you don't mind sitting behind the piano."

> **Lara Vento:** "I'm announcing my cabinet on Friday. I want to offer you Education."

For a while the only sound on the line is the man asking if anybody can hear him.

> **Nara Luzia:** "Sorry. Did you say you wanted me to be the minister?"

> **Lara Vento:** "If we win."

> **Nara Luzia:** "Lara, the last time I was inside a school I had to get my mother to sign me out."

> `[if: flag.nara_spot == 'breakfast']` **Nara Luzia:** "I told half the country I was voting for you over a piece of cake. You could have asked me for a second appearance."

> `[if: flag.nara_spot == 'music']` **Nara Luzia:** "When Livia rang I thought you wanted another song."

> **Nara Luzia:** "Why me?"

1. **"You can get people to come and hear me who'd never come on their own."** `→ crowd`
2. **"I want someone from outside government. How would you start?"** `→ staff`
3. **"Perhaps I'll just take the tickets."** `→ folders`

## crowd

> **Nara Luzia:** "I can do that. I'd have to ask the band about Friday."

> **Lara Vento:** "So you'll say yes?"

> **Nara Luzia:** "When I was twenty I let a record company put my name on a perfume. I found out what it smelled like at the airport."

> **Nara Luzia:** "If I say yes to this, I get the keys to the office. Is that understood?"

1. **"Yes. Nara Luzia for Education. Put her on the list."** `[flag: nara_pitch = crowd]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = independent]` `[flag: cabinet.education.name = nara]` `→ folders`
   ↳ > **Nara Luzia:** "Give me five minutes to tell the band. If I ring Mama first they'll hear it from her."
2. **"I was hoping you'd just do the appearances. Let's leave it."** `→ folders`
   ↳ > **Nara Luzia:** "You can have the two seats on Friday. That's about as far as I'd go."

## staff

> **Nara Luzia:** "How long would I have between the election and going in?"

> **Lara Vento:** "A few weeks."

> **Nara Luzia:** "All right. I'd sit in on the meetings. For the first few I'd need somebody beside me who'd write down what the letters stand for."

> **Lara Vento:** "The letters?"

> **Nara Luzia:** "I opened one of your ministry reports while we were talking. I'm on page two."

> **Nara Luzia:** "Look, I'd give it a go. I'd have to give up the tour. If you change your mind, tell me before I send everybody home."

1. **"You'll have the few weeks. Nara Luzia for Education."** `[flag: nara_pitch = job]` `[flag: cabinet_listed = true]` `[flag: cabinet.education = independent]` `[flag: cabinet.education.name = nara]` `→ folders`
2. **"Keep the tour. I'd be asking too much of you."** `→ list-education`

## review-list | Before the Announcement

Livia lays out a clean copy for the photographer. The signature line is empty.

`[if: flag.draft.defense == 'independent_defense']` *Defense · Davi Rios*

`[if: flag.draft.defense == 'sitting' && !flag.voss_resigned]` *Defense · Aldric Voss*

`[if: flag.draft.defense == 'sitting' && flag.voss_resigned]` *Defense · the acting minister*

`[if: flag.draft.defense == 'nf']` *Defense · Bento Prado*

`[if: flag.draft.defense == 'cv' && flag.nominee.cv_defense == 'refused' || flag.nominee.cv_defense == 'other_name']` *Defense · replacement from the Vanguard*

`[if: flag.draft.defense == 'cv' && flag.nominee.cv_defense != 'refused' && flag.nominee.cv_defense != 'other_name']` *Defense · Bruno Sera*

`[if: flag.draft.justice == 'independent_justice']` *Justice · Rosa Vilar*

`[if: flag.draft.justice == 'sitting' && !flag.salgado_resigned]` *Justice · Renata Salgado*

`[if: flag.draft.justice == 'sitting' && flag.salgado_resigned]` *Justice · the acting minister*

`[if: flag.draft.justice == 'opp']` *Justice · Cecília Moura*

`[if: flag.draft.justice == 'fff']` *Justice · Samuel Orta*

`[if: flag.draft.justice == 'ca']` *Justice · Vera Domar*

`[if: flag.draft.justice == 'cp']` *Justice · João Faria*

`[if: flag.draft.justice == 'cv' && flag.nominee.cv_justice == 'other_name']` *Justice · replacement from the Vanguard*

`[if: flag.draft.justice == 'cv' && flag.nominee.cv_justice != 'other_name']` *Justice · Eva Amaro*

`[if: flag.draft.intelligence == 'independent_intelligence']` *Intelligence · Nuno Sá*

`[if: flag.draft.intelligence == 'sitting']` *Intelligence · Darian Kesht*

`[if: flag.draft.intelligence == 'opp']` *Intelligence · Gil Arantes*

`[if: flag.draft.intelligence == 'cv' && flag.nominee.cv_intelligence == 'other_name']` *Intelligence · replacement from the Vanguard*

`[if: flag.draft.intelligence == 'cv' && flag.nominee.cv_intelligence != 'other_name']` *Intelligence · Ada Urbel*

`[if: flag.draft.planning == 'independent_planning']` *Planning · Iara Melo*

`[if: flag.draft.planning == 'sitting']` *Planning · Tobias Marne*

`[if: flag.draft.planning == 'cp' && flag.nominee.cp_planning == 'other_name']` *Planning · replacement from the Capital Party*

`[if: flag.draft.planning == 'cp' && flag.nominee.cp_planning != 'other_name']` *Planning · Lia Veras*

`[if: flag.draft.planning == 'pm']` *Planning · Elisa Monte*

`[if: flag.draft.health == 'independent_health']` *Health · Inês Vidal*

`[if: flag.draft.health == 'porper']` *Health · Julio Porper, on his own terms*

`[if: flag.draft.health == 'sitting' && !flag.dara_resigned]` *Health · Owin Dara*

`[if: flag.draft.health == 'sitting' && flag.dara_resigned && flag.nominee.opp_health == 'accepted']` *Health · Dr. Ivo Valim*

`[if: flag.draft.health == 'sitting' && flag.dara_resigned && flag.nominee.opp_health != 'accepted']` *Health · the acting minister*

`[if: flag.draft.health == 'pm' && flag.dara_resigned]` *Health · Julio Porper, for the Movement*

`[if: flag.draft.health == 'pm' && !flag.dara_resigned]` *Health · Owin Dara, for the Movement*

`[if: flag.draft.education == 'independent_education']` *Education · Marta Leal*

`[if: flag.draft.education == 'sitting' && !flag.kaval_resigned]` *Education · Helena Kaval*

`[if: flag.draft.education == 'sitting' && flag.kaval_resigned]` *Education · the acting minister*

`[if: flag.draft.education == 'ca']` *Education · Maria Curite*

`[if: flag.draft.education == 'fff']` *Education · Dina Salém*

`[if: flag.draft.education == 'nf']` *Education · Ana Vilas*

`[if: flag.draft.education == 'nara']` *Education · Nara Luzia*

> `[if: flag.draft.deal.opp == 'none']` **Livia Harvan:** "Odel gets nothing. If you sign this, the OPP will pull its organisers."

> `[if: flag.draft.deal.pm == 'none']` **Livia Harvan:** "The Movement gets nothing. If you sign this, its deputies will go home."

> `[if: flag.draft.deal.nf == 'none']` **Livia Harvan:** "Daur gets nothing. If you sign this, the Front will withdraw from the pact."

> `[if: flag.draft.deal.ca == 'none']` **Livia Harvan:** "Telves gets nothing. If you sign this, the Alliance will withdraw its endorsement."

> `[if: flag.draft.deal.fff == 'none']` **Livia Harvan:** "Muul gets nothing. If you sign this, he will send his congregations to Solano."

> `[if: flag.draft.deal.cv == 'none']` **Livia Harvan:** "Keln gets nothing. If you sign this, her conference will walk out."

> `[if: flag.draft.deal.cp == 'none']` **Livia Harvan:** "Trembolo gets nothing. If you sign this, the Capital bench will pull out."

> `[if: flag.draft.deal.cv == 'second' && flag.candidate == 'cv']` **Livia Harvan:** "Keln will see you've left part of the conference agreement out."

> `[if: flag.draft.pair.pm]` **Livia Harvan:** "Both Movement names are in. I'll tell the organisers in Ibicuí to go ahead."

> `[if: flag.draft.pair.opp]` **Livia Harvan:** "Both OPP names are in. I'll tell the organisers in Mognagna to go ahead."

> `[if: flag.draft.pair.nf]` **Livia Harvan:** "Both National Front names are in. I'll tell the organisers in Tekoku to go ahead."

> `[if: flag.draft.pair.cp]` **Livia Harvan:** "Both Capital Party names are in. I'll tell the organisers in Tapira to go ahead."

> `[if: flag.draft.education == 'nara' && flag.met.independent_education]` **Livia Harvan:** "Marta rang back. She wanted to know whether the story about Nara was true. I said I'd call her as soon as you signed."

> `[if: flag.draft.education == 'nara' && flag.kaval_resigned]` **Livia Harvan:** "The press have Kaval's resignation letter. You'll have to explain why a singer gets the job she left."

1. **"Sign it. Leave the list as it stands."** `[flag: cabinet_closing = true]` `→ list-close`
2. **"Hold the photograph. I want to make a change."** `→ folders`

## list-close | The Announcement

⚙️ Livia reads the closed list back, one line per party whose support Lara has (`cabinet_deal.<party>`, written by the engine at the choice that closed the list). First choice: content. Fallback: one line of grumbling (one point of its opinion). Nothing: its support for the run is withdrawn. No decision here.

> **Livia Harvan:** "Let me run through who’s still with us now that they’ve seen the list."

> `[if: flag.cabinet_deal.opp == 'first' && !flag.joint_campaign.opp]` **Livia Harvan:** "Odel’s got his first choice. He’ll be out campaigning for you."

> `[if: flag.cabinet_deal.opp == 'second']` **Livia Harvan:** "Odel will take his second choice. He’s made sure his deputies know what he asked for first."

> `[if: flag.cabinet_deal.opp == 'none']` **Livia Harvan:** "There’s nobody from the OPP in this cabinet. Odel’s withdrawn his support."

> `[if: flag.cabinet_deal.nf == 'first' && !flag.joint_campaign.nf]` **Livia Harvan:** "The National Front got the ministry it wanted. They’ll announce it on the campaign trail."

> `[if: flag.cabinet_deal.nf == 'second']` **Livia Harvan:** "The Front’s accepted its second choice. They want it known they had to compromise."

> `[if: flag.cabinet_deal.nf == 'none']` **Livia Harvan:** "The National Front won’t campaign for a cabinet it has no part in. They’ve pulled out."

> `[if: flag.cabinet_deal.cv == 'first']` **Livia Harvan:** "Keln can tell her members they got what they asked for. She’ll say so at the rallies."

> `[if: flag.cabinet_deal.cv == 'second']` **Livia Harvan:** "The Vanguard will take the alternative. Keln’s going to tell the delegates which post she’d have preferred."

> `[if: flag.cabinet_deal.cv == 'none']` **Livia Harvan:** "Keln’s seen the list. Without a seat in cabinet, the Vanguard won’t back you."

> `[if: flag.cabinet_deal.fff == 'first']` **Livia Harvan:** "Faith and Family got its first choice. You’ll hear about it at their next meeting."

> `[if: flag.cabinet_deal.fff == 'second']` **Livia Harvan:** "Faith and Family will stay with us. They’ve accepted their second choice and intend to say so publicly."

> `[if: flag.cabinet_deal.fff == 'none']` **Livia Harvan:** "Faith and Family wanted a place in government. Now that they’re out, so is their endorsement."

> `[if: flag.cabinet_deal.ca == 'first']` **Livia Harvan:** "The Alliance is ready to campaign on the appointment it asked for."

> `[if: flag.cabinet_deal.ca == 'second']` **Livia Harvan:** "The Alliance has agreed to its second choice. They’ll explain the compromise to their voters."

> `[if: flag.cabinet_deal.ca == 'none']` **Livia Harvan:** "The Alliance has withdrawn its endorsement. They’d counted on a ministry."

> `[if: flag.cabinet_deal.pm == 'first' && !flag.joint_campaign.pm]` **Livia Harvan:** "The Movement deputies have their first choice. They’ll be happy to tell the voters."

> `[if: flag.cabinet_deal.pm == 'second']` **Livia Harvan:** "The Movement deputies will take Planning. They’ll want people to know they asked for Health first."

> `[if: flag.cabinet_deal.pm == 'none']` **Livia Harvan:** "The Movement deputies have walked away. They expected to see one of their own on that list."

> `[if: flag.cabinet_deal.cp == 'first' && !flag.joint_campaign.cp]` **Livia Harvan:** "The Capital Party deputies can go home and tell their voters they got Planning."

> `[if: flag.cabinet_deal.cp == 'second']` **Livia Harvan:** "The Capital Party deputies will settle for Justice. They’re still telling everyone they wanted Planning."

> `[if: flag.cabinet_deal.cp == 'none']` **Livia Harvan:** "The Capital Party deputies have pulled their support. Neither of the jobs they asked for came through."


> `[if: flag.joint_campaign.pm]` **Caio Mertens:** "I had the mayor of Katanaí on the phone wanting to know which of our two ministers he should meet at the station. I told him to bring a bigger car."

> `[if: flag.joint_campaign.opp]` **Livia Harvan:** "Odel's cancelled his trip home. He's taking both names round Mognagna himself."

> `[if: flag.joint_campaign.nf]` **Livia Harvan:** "Daur wants a photograph with his two ministers. The district chairs have already started arriving in Tekoku."

> `[if: flag.joint_campaign.cp]` **Livia Harvan:** "Trembolo has booked both candidates into the growers' congress in Tapira. They'll open the meeting for you."

→ END

## ticket | The Second Name

⚙️ The Capital Party ticket (author's decision, 1 December 2026). She earned her place on it: the ticket has no price as such. Lucas Belzens, who would have been its candidate, takes the second place in person, as candidate for Vice President (`running_mate = lucas`). He and Vando Trembolo sat across the table from her at the bench round (4.1); one line is coloured by `bond.lucas`. Then the cost that is real: the Popular Movement does not sit the election out. It sends its own name against her, Pelan Avros while he leads the bench, otherwise the bench's new leader (`bench_leader`), and the engine counts him as the third candidate (`record.third_candidate = pm`, src/game/election.ts). NEUTRAL SKELETON: nothing about Lucas's private life or manner is invented. Personal detail: author and ChatGPT (what it costs him to stand second; what the two of them say once the clerk has left). Earlier decisions answered for: the bench round and the package (4.1), every warm or cold choice toward Lucas (`bond.lucas`), the Avros crisis. Later: the forum (8.2), where Lucas is beside her and the Movement's candidate holds the third lectern; the count; the epilogue.

The election clerk leaves the filing on the table. The second line is still blank. Lucas Belzens has come to sign it himself. Vando Trembolo waits by the door. `[room: reset belzens vando]`

Lucas checks the order of the names and takes the cap off his pen.

> `[if: flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "I told them I’d be happy to do it. By now I’ve probably spent more time negotiating with you than half your cabinet has."

> `[if: !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Vento and Belzens. My constituency office will need a day or two to get used to saying that. Where do I sign?"

> `[if: flag.lucas_breach]` **Lucas Belzens:** "The executive wants you at the top of the ticket. I'll sign. I'd like the party secretary present whenever we settle terms."

> `[if: flag.lucas_chair_offered]` **Lucas Belzens:** "I told you once that my party had a chair. I did not expect to be the one holding it out."

> **Vando Trembolo:** "The bench will campaign on the programme as filed. I have told them so."

⚙️ The Capital Party bench's price on its ticket (see the note in `answer`): Planning and Development first, Justice, Interior and Labour as its fallback. Vando says it; Lucas does not. Slots `nominee_cp_planning` (below) and `nominee_cp_justice` (PLACEHOLDER). Written with the filing (`ask.cp`, `ask.cp.fallback`). Refusing any chair before the count now removes the ask and costs two points of the bench's opinion.

> **Vando Trembolo:** "And the bench asks one chair of the ticket it campaigns for: Planning and Development. If that is promised elsewhere, Justice, Interior and Labour."

> "Sign it."

⚙️ Vice President Caio Mertens (author's decision D2, review round 2). He serves out the term: one line. Then the cost: the second line of her ticket was the OPP's for four years, and the OPP is angry. Unless its relation with her is very good (its opinion of her at 4 or more AND the benches' list of 6.2 paid, or nothing owed to it), it turns against her: `opp_ticket = turned`, its opinion falls by four, and the rules that already read that opinion in chapter 8 apply (the coalition count at the ballot, the blocking minority at the hearing, the supports in a coup). Otherwise it sits the campaign out (`opp_ticket = stayed`). Earlier decisions answered for: the port appointment and the ministry promised "later" (2.1, 2.2), the benches' list (6.2). Tone: Mertens reports it flatly; he is the one who loses the line.

> **Caio Mertens:** "I am Vice President until the oath in January, and I will do the job until then." `[room: mertens]`

> `[if: opinion.opp >= 4 && (flag.bench_debts == 'honoured' || !flag.bench_debt.opp)]` `[flag: opp_ticket = stayed]` **Caio Mertens:** "Odel has read the ticket. He says the OPP will sit this campaign out. We can still speak to them in the Senate."

> `[if: !flag.opp_ticket]` `[flag: opp_ticket = turned]` `[opp opinion -4]` **Caio Mertens:** "Odel has read the ticket too. For four years the second line was ours. His people will carry the Movement's posters, and he asked me to tell you so myself."

⚙️ The Movement fields its own candidate. One line: who it is. Tone: a fact reported, not a threat.

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Then the conference sends me. Somebody has to ask you, in front of the country, what the Movement got for four years of its votes."

> `[if: !flag.avros_charged && flag.avros_outcome != 3]` **Livia Harvan:** "He means it. The Movement will have its own name on the ballot, and it will be his."

> `[if: flag.avros_charged || flag.avros_outcome == 3]` **Bench clerk:** "The conference has voted to send its own name against you. It is the bench's leader. The commission has the filing."

⚙️ Nominee (author, 2 December 2026). The ticket has no price, and Lucas says so again; but a ticket implies a cabinet, and Lara may ask whom his party would bring. Slot `nominee_cp_planning` (PLACEHOLDER): the bench's name for Planning and Development, Tobias Marne's chair today. `asked.nominee_cp_planning`; `nominee.cp_planning` = accepted / other_name (one point of the Capital Party's opinion) / refused. It moves no vote. The first option leaves the matter unspoken, as before. Nothing about Lucas's private life (author and ChatGPT).

→ ticket-terms

## ticket-terms

1. **"Then we have a ticket."** `→ list`
2. **"Lucas, who would your party bring into a cabinet?"** `[once]` `[flag: asked.nominee_cp_planning = true]` `[flag: asked.nominee_cp_justice = true]` `→ ticket-terms`
   ↳ > **Lucas Belzens:** "Lia Veras for Planning. She ran the freight exchange at Katanaí. The small growers used to lose half a day there waiting for a lorry with space. She got the depots to post their empty loads the night before."
   ↳ > **Vando Trembolo:** "She knows what it costs to leave a wagon sitting in a siding. For Justice we'd put up João Faria. He drew up the first agreement the carriers and their drivers both signed."
   ↳ > **Livia Harvan:** "Lia still owns a share in the exchange. A rail order could change what it's worth in an afternoon. And João acts for the carriers when an inspector takes one of them to court. Before Tobias hears his job offered round I'd like an answer on those two things."
3. **"Planning goes to your bench's name, if we win."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = accepted]` `→ list`
   ↳ > **Lucas Belzens:** "I'll tell the bench you agreed to put Lia on the proposed list. Marne has the job until the term ends."
4. **"Planning goes to your party. Send me another name."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = other_name]` `[cp opinion -1]` `→ list`
   ↳ > **Lucas Belzens:** "I will find you another. The bench will ask me what was wrong with the first."
5. **"No chair is promised before the count."** `[show if: flag.asked.nominee_cp_planning]` `[flag: nominee.cp_planning = refused]` `[flag: ask.cp = none]` `[flag: ask.cp.fallback = none]` `[cp opinion -2]` `→ list`
   ↳ > **Lucas Belzens:** "That is what I would have answered. I had to ask on the bench's behalf, and now I have."

→ END

## vanguard | Two Chairs

⚙️ Her answer to the Vanguard's price (author's decision D5; rule of 2 December 2026). `cv_terms` = labour (Justice, Interior and Labour only) / ministries (that chair and one security chair, named in `security`: `cv_security` = defense / intelligence) / all (all three chairs, `cv_security` = both). With `record.vanguard` she is asked for two chairs and may give one: both answers are acceptable to Keln, who is in no position to deny her. Without it the conference asks for all three and will not sign for one: she gives all three, or two of the three at a cost in the Vanguard's opinion. Nothing happens to the present ministers in this term; the epilogue reads the flags when she wins. NEUTRAL SKELETON.
⚙️ Nominees (author, 2 December 2026: "Lara should be able to ask who they are"; the author and ChatGPT decide who they are). Three slots stand behind the three chairs: `nominee_cv_justice`, `nominee_cv_defense`, `nominee_cv_intelligence` (content/characters.json, each a PLACEHOLDER). She may ask about each before she answers (`asked.nominee_cv_justice`, `asked.nominee_cv_defense`, `asked.nominee_cv_intelligence`); the questions are free and return to the same choice. Her answer about each person is `nominee.cv_justice` / `nominee.cv_defense` / `nominee.cv_intelligence` = accepted (the chair is given and the name stands) / other_name (the chair is given and she asked the conference for another name: one point of the Vanguard's opinion each) / refused (the chair is not given, after she asked about the name). Unset when she never engaged. The spoken lines carry the function only: the post, that the party vouches for the name, that Lara's side has a reservation. Livia says which sitting minister holds each chair (`salgado_resigned`, `voss_resigned`; Kesht has no departure).

Ziara Keln has the filing in front of her and has not signed it yet. She turns the last page toward you. `[room: reset keln]`

> `[if: flag.record.vanguard]` **Ziara Keln:** "Two chairs. You may tell me now if you can only give us Justice. On the record you brought us, I can sign for that alone."

> `[if: !flag.record.vanguard]` **Ziara Keln:** "Three chairs. I will be plain with you: my conference will not sign for one. It did not choose you for what you did, so it wants to hold what you will do. Give me all three, or tell me which two."

> `[if: !flag.salgado_resigned]` **Livia Harvan:** "Justice, Interior and Labour is Renata Salgado's ministry. If that chair is on the page, she should hear it from you before she reads it."

> `[if: flag.salgado_resigned]` **Livia Harvan:** "Justice has an acting minister. That office will still have the files and the authority until the term ends."

> `[if: !flag.record.vanguard && !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's. Intelligence is Darian Kesht's, and it is the one chair the National Front holds. Neither of them has been told."

> `[if: !flag.record.vanguard && flag.voss_resigned]` **Livia Harvan:** "Defense has had an acting minister since Aldric Voss left. Intelligence is Darian Kesht's, and it is the one chair the National Front holds."

→ vanguard-terms

## vanguard-terms

1. **"Both chairs. Write them into the filing."** `[show if: flag.record.vanguard]` `[flag: cv_terms = ministries]` `[cv opinion_rv +1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ security`
   ↳ > **Ziara Keln:** "Then it is written. My members have waited a long time to read that page."
2. **"Justice, Interior and Labour. Defense stays where it is."** `[show if: flag.record.vanguard]` `[flag: cv_terms = labour]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ list`
   ↳ > **Ziara Keln:** "One chair, and the one that matters to the people who work. I will take it to them as it is."
3. **"All three chairs. Write them into the filing."** `[show if: !flag.record.vanguard]` `[flag: cv_terms = all]` `[flag: cv_security = both]` `[cv opinion_rv +1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `[if: !flag.nominee.cv_defense]` `[flag: nominee.cv_defense = accepted]` `[if: !flag.nominee.cv_intelligence]` `[flag: nominee.cv_intelligence = accepted]` `→ list`
   ↳ > **Ziara Keln:** "All three? I’ll take the signed copy back myself. I doubt they’d believe me over the phone."
4. **"Two of the three. Justice, Interior and Labour, and one security chair."** `[show if: !flag.record.vanguard]` `[flag: cv_terms = ministries]` `[cv opinion -1]` `[if: !flag.nominee.cv_justice]` `[flag: nominee.cv_justice = accepted]` `→ security`
   ↳ > **Ziara Keln:** "I can get them to accept two. You’ll have to explain to them yourself why you drew the line there."
5. **"Who would sit in Justice, Interior and Labour?"** `[once]` `[flag: asked.nominee_cv_justice = true]` `→ vanguard-terms`
   ↳ > **Ziara Keln:** "Eva Amaro. She takes the Friday sitting for the dockworkers. I once brought her a man who had been given a full day's wages for a week of lifting. She got him his week's pay and sent me back to the hall to find the other seven men on the same shift."
   ↳ > **Ziara Keln:** "She's willing to leave her practice. She asked me who gets the letters the inspectors send up from the ports. For a lawyer who has spent years waiting for answers, that's a considerable inducement."
   ↳ > **Livia Harvan:** "She still represents people with claims against the ministry. I'd want to know who takes those cases on Monday. Her clients ought to hear that from her."
6. **"And the names for Defense and Intelligence?"** `[show if: !flag.record.vanguard]` `[once]` `[flag: asked.nominee_cv_defense = true]` `[flag: asked.nominee_cv_intelligence = true]` `→ security-names`
7. **"Not that name for Justice. Ask your conference for another."** `[show if: flag.asked.nominee_cv_justice && !flag.nominee.cv_justice]` `[once]` `[flag: nominee.cv_justice = other_name]` `[cv opinion -1]` `→ vanguard-terms`
   ↳ > **Ziara Keln:** "Then my conference chooses again. You will have another name before the convention."
8. **"Not that name for Defense. Ask your conference for another."** `[show if: !flag.record.vanguard && flag.asked.nominee_cv_defense && !flag.nominee.cv_defense]` `[once]` `[flag: nominee.cv_defense = other_name]` `[cv opinion -1]` `→ vanguard-terms`
   ↳ > **Ziara Keln:** "We took a long time settling on him. I’ll ask them to draw up another list."
9. **"Not that name for Intelligence. Ask your conference for another."** `[show if: !flag.record.vanguard && flag.asked.nominee_cv_intelligence && !flag.nominee.cv_intelligence]` `[once]` `[flag: nominee.cv_intelligence = other_name]` `[cv opinion -1]` `→ vanguard-terms`
   ↳ > **Ziara Keln:** "I will make a note of it. You will be sent another name."

## security | The Second Chair

⚙️ Which security chair (author, 2 December 2026). The Vanguard's second demand is Defense or Intelligence, one of the two, and Lara says which: its long game is a communist seizure of power, and either chair is a step toward it. Keln does not say so; she says her members want to know who commands and who listens. `cv_security` = defense / intelligence, read by the epilogue. Nothing happens to the present ministers in this term. NEUTRAL SKELETON.
⚙️ Reached with `cv_terms = ministries`, on either path. She may ask who would hold each chair (the lines are in `security-names`, shared with the three-chair path), ask for another name for either, and, on the two-chair path only, withdraw the second chair once she has asked about the names (`cv_terms = labour`, one point of the Vanguard's opinion; a conference that asked for three will not sign for one). The chair she does not name is written as refused when she had asked about its nominee. Slots: `nominee_cv_defense`, `nominee_cv_intelligence` (ideas in the notes of `vanguard`).

> **Ziara Keln:** "Justice, Interior and Labour is the first. For the second my conference will take Defense or Intelligence. One of them. I would rather you chose than I did."

> `[if: flag.record.vanguard && !flag.voss_resigned]` **Livia Harvan:** "Defense is Aldric Voss's. Intelligence is Darian Kesht's, and it is the one chair the National Front holds. Neither of them has been told."

> `[if: flag.record.vanguard && flag.voss_resigned]` **Livia Harvan:** "Defense has had an acting minister since Aldric Voss left. Intelligence is Darian Kesht's, and it is the one chair the National Front holds."

→ security-terms

## security-terms

1. **"Defense."** `[flag: cv_security = defense]` `[if: !flag.nominee.cv_defense]` `[flag: nominee.cv_defense = accepted]` `[if: flag.asked.nominee_cv_intelligence]` `[flag: nominee.cv_intelligence = refused]` `→ list`
   ↳ > **Ziara Keln:** "I'll enter Defense on the programme. The delegates who followed the pension appeals will ask who is to take them up."
2. **"Intelligence."** `[flag: cv_security = intelligence]` `[if: !flag.nominee.cv_intelligence]` `[flag: nominee.cv_intelligence = accepted]` `[if: flag.asked.nominee_cv_defense]` `[flag: nominee.cv_defense = refused]` `→ list`
   ↳ > **Ziara Keln:** "I'll enter Intelligence. Whoever takes the chair will have letters waiting from people who still want to see their own files."
3. **"Who would hold each of them?"** `[show if: !flag.asked.nominee_cv_defense || !flag.asked.nominee_cv_intelligence]` `[once]` `[flag: asked.nominee_cv_defense = true]` `[flag: asked.nominee_cv_intelligence = true]` `→ security-names`
4. **"Not that name for Defense. Ask your conference for another."** `[show if: flag.asked.nominee_cv_defense && !flag.nominee.cv_defense]` `[once]` `[flag: nominee.cv_defense = other_name]` `[cv opinion -1]` `→ security-terms`
   ↳ > **Ziara Keln:** "We took a long time settling on him. I’ll ask them to draw up another list."
5. **"Not that name for Intelligence. Ask your conference for another."** `[show if: flag.asked.nominee_cv_intelligence && !flag.nominee.cv_intelligence]` `[once]` `[flag: nominee.cv_intelligence = other_name]` `[cv opinion -1]` `→ security-terms`
   ↳ > **Ziara Keln:** "I will make a note of it. You will be sent another name."
6. **"Neither, with those names. One chair, as the first line says."** `[show if: flag.record.vanguard && flag.asked.nominee_cv_defense]` `[flag: cv_terms = labour]` `[cv opinion -1]` `[flag: nominee.cv_defense = refused]` `[flag: nominee.cv_intelligence = refused]` `→ list`
   ↳ > **Ziara Keln:** "You asked who they were and then closed the page. I will tell my conference it was the names and not the chairs."

## security-names | Two Names

⚙️ The two security nominees, told once, from either choice (the three-chair answer in `vanguard`, or the second chair in `security`); the last line returns to the choice she came from. Slots `nominee_cv_defense` and `nominee_cv_intelligence`, each a PLACEHOLDER (ideas in the notes of `vanguard`). The lines carry the function only: the party vouches for each name, and Livia has a reservation about each. When the identities are written, Keln's description should be a colleague's, flattering and guarded, and Livia's reservation should let an attentive player sense what the party wants these two chairs for; nobody says it.

> **Ziara Keln:** "Bruno Sera for Defense. When my brother died it took the pensions office nine months to decide he had served. Bruno turned up with the missing papers on a Sunday. My mother still sets a place for him at Christmas."

> **Ziara Keln:** "Ada Urbel for Intelligence. She was nineteen when the service opened a file on her. Years later she helped families read the files that had been kept on them. She can tell a witness's words from a clerk's guess, even when they're typed on the same page."

> **Livia Harvan:** "Sera still chairs the society that disputes those pension decisions. He'd hear appeals against his own ministry. Urbel wrote to Kesht asking to see her file. He hasn't answered. If she takes his chair, somebody else ought to answer that letter."

`[if: flag.cv_terms == 'ministries']` `→ security-terms`

→ vanguard-terms
