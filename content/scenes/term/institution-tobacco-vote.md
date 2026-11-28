---
id: institution-tobacco-vote
title: The Date in the Bill
kind: briefing
location: capital
chapter: 4
turn: 2
required: false
when: "flag.tobacco_draft_action == 'seek_support' || flag.tobacco_draft_action == 'cost_transition'"
background: president-office
---

## opening

> `[if: flag.tobacco_draft_action == 'cost_transition']` **Ana Sollis:** "Treasury has returned the longer transition. The shops get a second notice before the rule changes. We can put that version to the Senate."

> `[if: flag.tobacco_draft_action == 'seek_support']` **Ana Sollis:** "The benches have seen the text. If you send it to the floor, the clerk will publish the effective date with the return."

1. **"Submit the text to the Senate."** `[vote: tobacco_public_health]`
2. **"Keep the current rules in force."** `[flag: tobacco_draft_action = hold]`

→ END
