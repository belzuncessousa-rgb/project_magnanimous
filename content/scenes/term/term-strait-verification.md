---
id: term-strait-verification
title: The Embassy's Confirmation
kind: crisis
location: capital
required: true
order: -19
background: president-office
---

## opening

> `[if: relation.mondrath <= -7 && aggressiveness.mondrath >= 55]` `[flag: term_ending = war]` **Foreign Minister:** "The embassy has confirmed that hostilities began this morning. The port has sent us a separate notice about the affected route."

> `[if: !flag.term_ending]` **Foreign Minister:** "The embassy has checked the report. Operators can use the latest passenger notice. We can leave the diplomatic channel open."

→ END
