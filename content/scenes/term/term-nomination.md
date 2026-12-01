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

> `[if: flag.nomination_requested == 'cv' && flag.nomination_approved]` **Ziara Keln:** "Four years ago the Vanguard backed you and got no ministry. This time we ask for two chairs in the next cabinet, in writing: Justice, with Interior and Labour, and Defense. Nothing else is on the page."

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && flag.avros_outcome == 1 && flag.accountant_review == 'referral']` **Bench clerk:** "Avros's district delegates voted against you. Their statement names the immunity vote and the referral of the payment records. The conference accepted the division."

⚙️ The Popular Movement refuses a market president: the delegates name what she enacted. Shown instead of the Avros line when the refusal is about the programme. Tone: a clerk reading a statement.

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')]` `[flag: nomination_refused = market]` **Bench clerk:** "The delegates' statement names the tax law and the clauses you carried with the Capital Party's votes. The conference voted not to send your name."

> `[if: !flag.nomination_approved]` **Election clerk:** "The party has confirmed it isn't sending your name. You can approach another party while filings remain open."

> `[if: !flag.nomination_approved && flag.nomination_refused == 'market' && !flag.nomination_tried.cp]` **Livia Harvan:** "The Capital Party's secretary telephoned ten minutes after the statement. What our delegates read against you, theirs read for you. The invitation is real."

> `[if: flag.nomination_approved && flag.nomination_requested == 'cp' && flag.nomination_refused == 'market' && !flag.cp_nomination_platform]` **Capital Party delegate:** "Our members read the Movement's statement as a recommendation. They voted this afternoon."

1. **"File the Popular Movement papers."** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[flag: candidate = pm]` `→ END`
2. **"File the Communist Vanguard papers."** `[show if: flag.nomination_requested == 'cv' && flag.nomination_approved]` `[flag: candidate = cv]` `→ vanguard`
3. **"File the Capital Party papers."** `[show if: flag.nomination_requested == 'cp' && flag.nomination_approved]` `[flag: candidate = cp]` `[flag: running_mate = lucas]` `[pm opinion -3]` `[-1 ECON]` `→ ticket`
4. **"Let the filing deadline pass."** `[flag: nomination_closed = true]` `[flag: retired = true]` `→ END`
5. **"Ask the Popular Movement to consider my name."** `[show if: !flag.nomination_tried.pm && !flag.nomination_approved]` `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
6. **"Take up the Communist Vanguard's invitation."** `[show if: !flag.nomination_tried.cv && !flag.nomination_approved && flag.cv_price != 'warned' && ((opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)) || flag.cv_price == 'signed' || flag.coalition_offer.cv == 'accepted' || flag.record.vanguard)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
7. **"Take up the Capital Party's invitation."** `[show if: !flag.nomination_tried.cp && !flag.nomination_approved && ((opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform || flag.nomination_refused == 'market')]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`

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

→ END

## vanguard | Two Chairs

⚙️ Her answer to the Vanguard's price (author's decision D5). `cv_terms` = ministries (both chairs; she then names the security chair in `security`, `cv_security` = defense / intelligence) / labour (Justice, Interior and Labour only). Both are acceptable to Keln: the Vanguard is in no position to deny her, and says so. Nothing happens to the present ministers in this term; the epilogue reads the flag when she wins. NEUTRAL SKELETON.

Ziara Keln has the filing in front of her and has not signed it yet. She turns the last page toward you.

> **Ziara Keln:** "Two chairs. You may tell me now which of them you can give. I will sign either way. I would rather know before the campaign than after it."

1. **"Both chairs. Write them into the filing."** `[flag: cv_terms = ministries]` `[cv opinion +1]` `→ security`
   ↳ > **Ziara Keln:** "Then it is written. My members have waited a long time to read that page."
2. **"Justice, Interior and Labour. Defense stays where it is."** `[flag: cv_terms = labour]` `→ END`
   ↳ > **Ziara Keln:** "One chair, and the one that matters to the people who work. I will take it to them as it is."

## security | The Second Chair

⚙️ Which security chair (author, 2 December 2026). The Vanguard's second demand is Defense or Intelligence, one of the two, and Lara says which: its long game is a communist seizure of power, and either chair is a step toward it. Keln does not say so; she says her members want to know who commands and who listens. `cv_security` = defense / intelligence, read by the epilogue. Nothing happens to the present ministers in this term. NEUTRAL SKELETON.

> **Ziara Keln:** "Justice, Interior and Labour is the first. For the second my conference will take Defense or Intelligence. One of them. I would rather you chose than I did."

1. **"Defense."** `[flag: cv_security = defense]` `→ END`
   ↳ > **Ziara Keln:** "Then my members will learn the names of the regiments. Some of them know a few already."
2. **"Intelligence."** `[flag: cv_security = intelligence]` `→ END`
   ↳ > **Ziara Keln:** "The quieter chair. I had thought you would say that one."
