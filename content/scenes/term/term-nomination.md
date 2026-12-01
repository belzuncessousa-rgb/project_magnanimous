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
portraits: [avros, livia]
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

1. **"Seek the Popular Movement nomination."** `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
2. **"Accept the Communist Vanguard invitation to enter its selection."** `[show if: flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted')]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
   ↳ > **Ziara Keln:** "The conference authorized us to discuss a nomination. The programme is here, with the clauses members will not trade away."
   ↳ `[if: flag.labor_compact]` > **Ziara Keln:** "The delegates have the registered pay agreement. They want to know whether you'll keep inspectors on it after the election."
   ↳ `[if: flag.minimum_wage == 'raised' || flag.minimum_wage == 'indexed']` > **Ziara Keln:** "They also have the wage decree. It is the first thing on the page."
   ↳ `[if: flag.minimum_wage == 'refused']` > **Ziara Keln:** "They remember that you would not raise the wage before the election. They have invited you anyway. Some of them will ask why."
   ↳ `[if: flag.occupation == 'evicted']` > **Ziara Keln:** "And they will ask about the forty families in Mognagna. I would prepare that answer."
3. **"Accept the Capital Party invitation to enter its selection."** `[show if: (opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
   ↳ > **Capital Party delegate:** "The invitation came from the members authorized to put your name forward. They'll need your answer before they vote."
   ↳ `[if: flag.cp_nomination_platform]` > **Capital Party delegate:** "Our members cited the district settlement, the state revenue rule, and the veto on separable lines. Those are the terms on which they agreed to put your name forward."
   ↳ > **Livia Harvan:** "The Movement's voters will not follow you onto that ticket. You would be asking a different country for its vote."
4. **"Finish the term without standing."** `[flag: retired = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll tell the transition office when you want the announcement made."

## answer

> `[if: (flag.nomination_requested == 'pm' && opinion.pm >= 0 && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')) || (flag.nomination_requested == 'cv' && opinion.cv >= 4) || (flag.nomination_requested == 'cp' && (opinion.cp >= 5 || flag.cp_nomination_platform || flag.nomination_refused == 'market'))]` `[flag: nomination_approved = true]` **Election clerk:** "I have the signed return from the selection. I can register your candidacy when you give me the filing."

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && flag.avros_outcome == 1 && flag.accountant_review == 'referral']` **Bench clerk:** "Avros's district delegates voted against you. Their statement names the immunity vote and the referral of the payment records. The conference accepted the division."

⚙️ The Popular Movement refuses a market president: the delegates name what she enacted. Shown instead of the Avros line when the refusal is about the programme. Tone: a clerk reading a statement.

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')]` `[flag: nomination_refused = market]` **Bench clerk:** "The delegates' statement names the tax law and the clauses you carried with the Capital Party's votes. The conference voted not to send your name."

> `[if: !flag.nomination_approved]` **Election clerk:** "The party has confirmed it isn't sending your name. You can approach another party while filings remain open."

> `[if: !flag.nomination_approved && flag.nomination_refused == 'market' && !flag.nomination_tried.cp]` **Livia Harvan:** "The Capital Party's secretary telephoned ten minutes after the statement. What our delegates read against you, theirs read for you. The invitation is real."

> `[if: flag.nomination_approved && flag.nomination_requested == 'cp' && flag.nomination_refused == 'market' && !flag.cp_nomination_platform]` **Capital Party delegate:** "Our members read the Movement's statement as a recommendation. They voted this afternoon."

1. **"File the Popular Movement papers."** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[flag: candidate = pm]` `→ END`
2. **"File the Communist Vanguard papers."** `[show if: flag.nomination_requested == 'cv' && flag.nomination_approved]` `[flag: candidate = cv]` `→ END`
3. **"File the Capital Party papers."** `[show if: flag.nomination_requested == 'cp' && flag.nomination_approved]` `[flag: candidate = cp]` `→ END`
4. **"Let the filing deadline pass."** `[flag: nomination_closed = true]` `[flag: retired = true]` `→ END`
5. **"Ask the Popular Movement to consider my name."** `[show if: !flag.nomination_tried.pm && !flag.nomination_approved]` `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
6. **"Take up the Communist Vanguard's invitation."** `[show if: !flag.nomination_tried.cv && !flag.nomination_approved && flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted')]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
7. **"Take up the Capital Party's invitation."** `[show if: !flag.nomination_tried.cp && !flag.nomination_approved && ((opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform || flag.nomination_refused == 'market')]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
