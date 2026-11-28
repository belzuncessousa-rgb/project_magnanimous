---
id: diplomacy-financing-return
title: "The Unsigned Schedules"
kind: briefing
location: capital
required: false
background: president-office
portraits: [fontes, marne]
chapter: 3
turn: 2
when: "(flag.pryce_financing_project == flag.great_project || flag.zharan_financing_project == flag.great_project) && flag.great_project >= 1 && !flag.project1_awarded && !flag.project1_held"
---

## opening

Fontes has crossed out the space on the cover sheet where the Treasury usually records the date it can draw the money.

> `[if: flag.pryce_financing_project == flag.great_project]` **Alexander Fontes:** "Pryce's office identified a lender. The lender will only quote a repayment schedule once the review conditions are settled."

> `[if: flag.zharan_financing_project == flag.great_project]` **Tobias Marne:** "Sadrah's memorandum describes the work Zharani suppliers want. It's missing a separate price for the work we'd have to pay for ourselves."

> **Alexander Fontes:** "I can give you the domestic estimate. Any award still needs an appropriation and a site we can use."

1. **"Ask for a full price on only the orders they can finance."** `[flag: project_financing_followup = smaller_quote]`
   ? Fontes marks the figures the lenders would need to return. Marne keeps the domestic estimate in the award file.
2. **"Use the domestic schedule for the first affordable section."** `[flag: project_financing_followup = domestic]`
   ? > **Tobias Marne:** "I'll send the funded scope to the award review. The site office can keep the other work on its list."
3. **"Keep the capital in reserve until the price is settled."** `[flag: project_financing_followup = reserve]`
   ? Fontes takes the draft financing schedules out of the signature folder.
