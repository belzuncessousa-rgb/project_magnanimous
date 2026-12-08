---
id: term-tapira
title: "Renewal Meeting in Tapira"
kind: briefing
location: tapira
required: false
scheduled: true
background: president-office
portraits: [vando]
chapter: 5
turn: 2
---

⚙️ The drought in Tapira and the growers' bailout (labour dossier, CHANGE `term-tapira`; education-technology: the cheaper planting measure after the trial). Tapira is the farm state: estates, cooperatives, cane and tobacco, the Capital Party's country. The rains failed. The growers' association asks the government to carry its debts for a season. Outside the door a crew foreman waits with a list of cutters who have not been paid for the last harvest. Chapter question: what will you build or sell for the long run? Here: whose season the state buys, the owners' or the crews'. Tone: a meeting in a cooperative hall; polite, with the heat in the room.
⚙️ People. A grower who speaks for the association (she keeps the approved opening line). Vando Trembolo, the Capital Party's bench leader and a Tapira man, sits beside her: he wants the bailout plain, and he will remember it at 5.3 (`party-capital-chairs`) and when his rural wing decides whether to stay. The crew foreman wants the back pay before the owners see a coin. Earlier decisions answered for: the trial plots (`tapira_trial_recorded`: with measurements on the register the planting measure is cheaper, and the grower says so; `region-tapira-trial`, 4.3, record at 5.1), the tobacco bill (`tobacco_draft_action`), the regional water order of 5.1.
⚙️ One decision, five answers: `tapira_bailout` = plain / crews_first / refused, or the costed planting measure (`planting_order`, the approved option), or waiting for the water schedule (`planting_wait`, the approved default). An unplayed meeting is `tapira_bailout = 'unanswered'` (src/game/chapter-five.ts). Who answers later: Vando Trembolo at the chairs (5.3, `party-capital-chairs`), the Ledger at 5.2 and the Canopy at 7.1 (the planting measure), the cane cutter at the Tapira campaign stop (`tapira_bailout`). Compass: the crews first +1 WELF; refusing the bailout -1 WELF; the plain bailout and the planting measure move nothing (any government may do either).

## opening

The growers' association has put the water office's last schedule on the wall of the cooperative hall. The woman who speaks for the growers has brought a seed invoice and marked the date when the supplier wants payment.

> **Grower:** "I can buy seed on a promise from the supplier. I can’t tell my workers when to come back until the water office gives me a date."

> **Vando Trembolo:** "The association is asking the Treasury to carry its debts for one season. That's 15.0. The growers expect to repay it once they can harvest again. We can give Treasury the list of loans and when each one falls due."

> `[if: flag.tapira_trial_recorded]` **Grower:** "The trial register tells us which plots we can start with and what water they received. I can put a smaller seed order together from that. We can get those plots planted for 5.0 billion."

> `[if: !flag.tapira_trial_recorded]` **Grower:** "We have a 9.0 estimate for the first planting order. That's for the farms the water office could reach once it confirms the schedule."

> `[if: flag.tobacco_draft_action == 'seek_support']` **Vando Trembolo:** "You asked my bench for its support on the tobacco rules. This is the week it would like to be asked for something easier."

The crew foreman is standing by the door. He takes a folded list out of his hat and opens it at the end of the table. The amounts beside the names are for work already done.

> **Crew foreman:** "Two hundred and ten cutters, Madam President. The last harvest was weighed in March. Nobody on this list has been paid. One of the men has been buying flour on my account since then. He asks me every Friday if I have a date."

1. **"Support the costed planting measure."** `[show if: !flag.tapira_trial_recorded]` `[cost: 9 FC]` `[flag: planting_order = true]` `[stability_rv +2 @ tapira]`
   ↳ > **Grower:** "I'll send the office the names of the farms we can confirm. We'll tell the crews when to come once we have the first water dates."
2. **"Support the costed planting measure."** `[show if: flag.tapira_trial_recorded]` `[cost: 5 FC]` `[flag: planting_order = true]` `[stability_rv +2 @ tapira]`
   ↳ > **Grower:** "I'll send the office the farms we can confirm. They'll get the trial seed first. I'll keep the irrigation dates beside the list so we know when each crew can start."
3. **"The Treasury carries the association's season."** `[cost: 15 FC]` `[flag: tapira_bailout = plain]` `[cp opinion +2]` `[business opinion +1]` `[stability +1 @ tapira]` `[approval +2 @ tapira]` `[landless opinion -1]`
   ↳ > **Vando Trembolo:** "I'll tell the association Treasury is carrying the loans for the season. I'll take the schedule to the banks."
   ↳ The foreman folds the wage list. He asks the grower to keep a copy for their next meeting.
4. **"It carries the season, and the crews' back pay is paid first."** `[cost: 15 FC]` `[flag: tapira_bailout = crews_first]` `[cp opinion +1]` `[unions opinion +1]` `[landless opinion +1]` `[stability +1 @ tapira]` `[approval +2 @ tapira]` `[+1 WELF]`
   ↳ > **Crew foreman:** "Can I have that in writing? When I tell them they’re getting paid first, they’re going to want to see it. I’ll bring the list round so we can put a date against each name."
5. **"No bailout. The association settles with its banks."** `[flag: tapira_bailout = refused]` `[cp opinion -2]` `[approval -4 @ tapira]` `[stability -1 @ tapira]` `[-1 WELF]`
   ↳ > **Vando Trembolo:** "The smaller farms have fewer months to carry those payments. I'll tell the association to go back to the banks and explain what we asked for here."
6. **"Return after the water schedule is confirmed."** `[flag: planting_wait = true]`
   ↳ The foreman opens his list and writes the palace telephone number under the last name.
   ↳ > **Crew foreman:** "I'll ring your office when the water dates come through. Some of these men are taking work up the road. I'll need a day's notice to get them here."
