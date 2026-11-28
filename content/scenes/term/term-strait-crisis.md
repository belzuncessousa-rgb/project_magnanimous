---
id: term-strait-crisis
title: The Announcement from the Strait
kind: crisis
location: capital
required: true
order: -19
background: president-office
---

## opening

The foreign minister places the translated announcement beside the port authority's latest notice.

> **Foreign Minister:** "The other government has released its statement. Our embassy has confirmed the text. Vassel has offered to take a call before the notices go out."

1. **"Take the mediation offer."** `[flag: strait_response = mediation]` `→ reply`
2. **"Ask the embassy to confirm the report before I speak."** `[flag: strait_response = verify]` `→ reply`

## reply

> `[if: flag.strait_response == 'mediation' && (relation.vassel >= 0 || flag.mondrath_reply == 3)]` `[flag: strait_crisis_resolved = true]` **Foreign Minister:** "Both governments accepted the intermediary's terms. The operators have asked us to send the revised notice."

> `[if: !flag.strait_crisis_resolved]` `[flag: strait_verification_pending = true]` **Foreign Minister:** "The port can issue its passenger notice now. I'll come back when the embassy has an answer about the other report."

→ END
