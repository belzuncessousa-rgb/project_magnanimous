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

⚙️ The market president's risk of losing her own party. This warning belongs one turn earlier, in the 7.1 record review (`term-record-review`, not built yet): move the line there when that scene exists and keep only the delegates' answer here. It must convey that the Popular Movement's delegates hold the tax cut, the veto on separable lines and the state revenue rule against her (`pm_market.*`, written by the engine when each is enacted), that they may refuse to send her name (the gate is `opinion.pm >= 0`), and that the Capital Party has noticed. Tone: a warning from staff, flat, no figures.

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention)]` **Livia Harvan:** "Before you ask the Movement. Its delegates have counted what you signed with the other side of the chamber. They may not send your name."

> `[if: opinion.pm < 3 && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && flag.cp_nomination_platform]` **Livia Harvan:** "The Capital Party has counted the same things. Its invitation is on the table for that reason."

1. **"Seek the Popular Movement nomination."** `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
2. **"Accept the Communist Vanguard invitation to enter its selection."** `[show if: opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
   ↳ > **Ziara Keln:** "The conference authorized us to discuss a nomination. The programme is here, with the clauses members will not trade away."
   ↳ `[if: flag.labor_compact]` > **Ziara Keln:** "The delegates have the registered pay agreement. They want to know whether you'll keep inspectors on it after the election."
3. **"Accept the Capital Party invitation to enter its selection."** `[show if: (opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
   ↳ > **Capital Party delegate:** "The invitation came from the members authorized to put your name forward. They'll need your answer before they vote."
   ↳ `[if: flag.cp_nomination_platform]` > **Capital Party delegate:** "Our members cited the district settlement, the state revenue rule, and the veto on separable lines. Those are the terms on which they agreed to put your name forward."
4. **"Finish the term without standing."** `[flag: retired = true]` `→ END`
   ↳ > **Livia Harvan:** "I'll tell the transition office when you want the announcement made."

## answer

> `[if: (flag.nomination_requested == 'pm' && opinion.pm >= 0 && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')) || (flag.nomination_requested == 'cv' && opinion.cv >= 4) || (flag.nomination_requested == 'cp' && (opinion.cp >= 5 || flag.cp_nomination_platform))]` `[flag: nomination_approved = true]` **Election clerk:** "I have the signed return from the selection. I can register your candidacy when you give me the filing."

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && flag.avros_outcome == 1 && flag.accountant_review == 'referral']` **Bench clerk:** "Avros's district delegates voted against you. Their statement names the immunity vote and the referral of the payment records. The conference accepted the division."

⚙️ The Popular Movement refuses a market president: the delegates name what she enacted. Shown instead of the Avros line when the refusal is about the programme. Tone: a clerk reading a statement.

> `[if: flag.nomination_requested == 'pm' && !flag.nomination_approved && (flag.pm_market.tax || flag.pm_market.veto || flag.pm_market.retention) && !(flag.avros_outcome == 1 && flag.accountant_review == 'referral')]` **Bench clerk:** "The delegates' statement names the tax law and the clauses you carried with the Capital Party's votes. The conference voted not to send your name."

> `[if: !flag.nomination_approved]` **Election clerk:** "The party has confirmed it isn't sending your name. You can approach another party while filings remain open."

1. **"File the Popular Movement papers."** `[show if: flag.nomination_requested == 'pm' && flag.nomination_approved]` `[flag: candidate = pm]` `→ END`
2. **"File the Communist Vanguard papers."** `[show if: flag.nomination_requested == 'cv' && flag.nomination_approved]` `[flag: candidate = cv]` `→ END`
3. **"File the Capital Party papers."** `[show if: flag.nomination_requested == 'cp' && flag.nomination_approved]` `[flag: candidate = cp]` `→ END`
4. **"Let the filing deadline pass."** `[flag: nomination_closed = true]` `[flag: retired = true]` `→ END`
5. **"Ask the Popular Movement to consider my name."** `[show if: !flag.nomination_tried.pm && !flag.nomination_approved]` `[flag: nomination_requested = pm]` `[flag: nomination_tried.pm = true]` `→ answer`
6. **"Take up the Communist Vanguard's invitation."** `[show if: !flag.nomination_tried.cv && !flag.nomination_approved && opinion.cv >= 3 && (flag.term_districts == 'national' || flag.labor_compact)]` `[flag: nomination_requested = cv]` `[flag: nomination_tried.cv = true]` `→ answer`
7. **"Take up the Capital Party's invitation."** `[show if: !flag.nomination_tried.cp && !flag.nomination_approved && ((opinion.cp >= 4 && (flag.term_districts == 'private' || flag.term_districts == 'public' || flag.constitution.veto == 'line_item')) || flag.cp_nomination_platform)]` `[flag: nomination_requested = cp]` `[flag: nomination_tried.cp = true]` `→ answer`
