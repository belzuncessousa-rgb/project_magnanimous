---
id: term-runoff
title: "Between Rounds"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
when: "flag.runoff"
order: 2
background: president-office
portraits: []
chapter: 8
turn: 3
---

## opening

The broadcast cuts to the qualifying names. The campaign aide waits until the presenter repeats them.

> `[if: flag.runoff_lara]` **Campaign aide:** "The commission will publish the next date tonight. If you want to speak, the stations will ask before morning."

> `[if: !flag.runoff_lara]` **Livia Harvan:** "The other campaigns have booked their halls again. I've asked the transition staff to stay until the commission certifies a winner."

1. **"Stand on the programme we've already published."** `[show if: flag.runoff_lara && !flag.campaign_stopped]` `[flag: runoff_statement = programme]`
   ↳ > **Campaign aide:** "I’ll send the copy they already have."
2. **"Make no further appearances."** `[show if: flag.runoff_lara]` `[flag: campaign_stopped = true]`
   ↳ > **Campaign aide:** "Your name stays on the ballot."
3. **"Ask the transition office to prepare for the result."** `[show if: !flag.runoff_lara]`
4. **"Read the first-round return."** `[once]` `[open: election-result]` `→ opening`
