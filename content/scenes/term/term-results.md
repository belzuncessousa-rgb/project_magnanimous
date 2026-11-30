---
id: term-results
title: "First Results in the Districts"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [dara, livia]
chapter: 3
turn: 1
---

## opening

> `[if: flag.initiative.public_health]` **Owin Dara:** "The first funded staff are on the rota. The office still has a list of patients it cannot see."

> `[if: flag.initiative.transfers]` **Owin Dara:** "The district has confirmed its first payments. I want the next report to include the households it could not reach."

> `[if: flag.budget.health == 'cut']` **District administrator:** "The amended rota is on the door. People are still arriving with the old copy."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health && !flag.initiative.transfers]` **District administrator:** "We are working the same hours as before the budget. The requests we couldn’t answer are still here."

⚙️ First results for the other funded programmes (Claude, skeleton; budget dossier 7b-5). One line each, shown only when that programme or tier was signed: Planning (municipal works; the works office that speeds an awarded Great Project), Education (each programme; a reduced total), Intelligence (each file; a reduced total), and an early line from Fontes when payments are already overdue. Must convey a first, small, concrete result, not success. Tone: reports read aloud in the same meeting.

> `[if: flag.initiative.municipal_works]` **Tobias Marne:** "The first municipal orders are out. Three mayors have sent back costed lists, and the rest have asked for the form."

> `[if: flag.initiative.great_project_works]` **Tobias Marne:** "The works office has its staff. Once there is an award, the site gets its orders a turn sooner."

> `[if: flag.initiative.basic_education]` **Helena Kaval:** "The first posts are filled. Some schools still have a class with no teacher."

> `[if: flag.initiative.higher_ed]` **Helena Kaval:** "The first grants are signed. The laboratories have asked when the second call opens."

> `[if: flag.budget.education == 'cut']` **Helena Kaval:** "The schools have merged classes to cover the term. The vacancies stay on the list."

> `[if: flag.initiative.foreign_shielding]` **Darian Kesht:** "The foreign file has its first analysts. They have two names our offices can corroborate."

> `[if: flag.initiative.domestic_monitoring]` **Darian Kesht:** "The monitoring unit is staffed. It works inside the limits you signed."

> `[if: flag.budget.intelligence == 'cut']` **Darian Kesht:** "I have closed two desks. What they were watching is no longer watched."

> `[if: flag.arrears > 0]` **Alexander Fontes:** "We are already behind on payments. The overdue amounts are on their own page, and I will bring it to you."

→ review

## review

1. **"Bring the office’s answer back with the original request."** `[flag: results_review = followup]` `→ after`
   ↳ > **Livia Harvan:** "I’ll keep both together so we can see what was actually agreed."
2. **"Keep the existing instructions."** `[flag: results_review = keep]` `→ after`

## after

`[if: flag.budget_deferred && !flag.budget_vote_returned]` `→ ceiling-vote`

→ END

## ceiling-vote

⚙️ The deferred ceiling vote returns here (Claude, skeleton; budget dossier 7b-3 and review item 2). Only on a route that chose "Let the existing authority stand" at 2.2. The vote is not optional this time. Its result sets the ceiling, lifts the block on new programmes, and puts the green case back on the desk this same turn (engine: returnBudgetVote). Must convey: the vote is today, and what follows from it. Tone: Livia and Fontes, procedural.

> **Livia Harvan:** "The ceiling you left standing is back on the Senate's list today. The clerk has the same copy as the benches."

1. **"Call the Senate vote."** `[vote: term_budget]` `→ ceiling-result`

## ceiling-result

> **Alexander Fontes:** "The Senate has voted. The green case is back on your desk with the new ceiling. The ministers can take new instructions once you sign it."

→ END
