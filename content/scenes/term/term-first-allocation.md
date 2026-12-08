---
id: term-first-allocation
title: "Green Case: Ministry Allocations"
kind: briefing
location: capital
required: true
scheduled: true
order: 2
when: "chapter == 2 || (flag.budget_deferred && done.term-results)"
background: president-office
portraits: [fontes]
chapter: 2
turn: 3
follows: term-debt   # merged by meeting (revision, December 2026): Fontes brings the debt schedule and the green case to the same sitting
---

## opening

⚙️ Deferral (Claude, skeleton). When the ceiling vote was left standing at 2.2 this case opens twice: at 2.3 under the standing authority, with no new programme allowed, and again at 3.1 the turn the Senate has voted (engine: returnBudgetVote). The two lines below must convey which of the two this is. Tone: Fontes, plain.

> `[if: flag.budget_deferred && !flag.budget_vote_returned]` **Alexander Fontes:** "These are the totals the standing authority allows. No new programme starts until the Senate has voted."

> `[if: flag.budget_vote_returned]` **Alexander Fontes:** "The Senate has voted. These pages carry the new ceiling, and you can sign the totals again."

Fontes turns the case so the department tabs face you. Each minister has initialled the figure requested. The space beside it, for the figure authorized, is yours.

> **Lara Vento:** "Did any of them ask for less than they had last year?"

Fontes looks down the row of initials.

> **Alexander Fontes:** "I'd have to check. We've had several versions of some of these requests. This is the one they've each agreed to put their name to."

> **Alexander Fontes:** "What I need from you now is a figure for each department. If there's money to start something new, the minister will come back to ask which job you want done first."

1. **"Open the green case."** `[open: budget-sign]`
