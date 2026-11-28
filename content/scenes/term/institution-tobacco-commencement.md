---
id: institution-tobacco-commencement
title: The Notice for the Shops
kind: briefing
location: capital
chapter: 5
turn: 1
required: false
when: "done.institution-tobacco-vote"
background: president-office
---

## opening

> `[if: flag.tobacco_rules_effective]` **Ana Sollis:** "The signs came down at the first shops on the inspection list. The retailer who wrote to us has the notice covering stock she already ordered."

> `[if: flag.tobacco_commencement && !flag.tobacco_rules_effective]` **Ana Sollis:** "The retailers have the commencement notice. The changes begin on its stated date."

> `[if: !flag.tobacco_commencement]` **Ana Sollis:** "The current rules still apply. I told the shopkeeper she could keep the answer with her order confirmation."

> `[if: flag.tobacco_signature == 'levy_returned' && flag.tobacco_rules_effective]` **Ana Sollis:** "The Senate's deadline passed without a vote to restore the levy. The advertising rules apply. The shops are still paying the previous rate."

> `[if: flag.tobacco_rules_effective && flag.tobacco_signature != 'levy_returned']` **Ana Sollis:** "The new levy is on the same notice. It lists which orders fall under the new rate."

→ END
