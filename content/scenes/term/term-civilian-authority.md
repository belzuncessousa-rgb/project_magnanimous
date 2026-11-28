---
id: term-civilian-authority
title: The Order from Command
kind: crisis
location: capital
required: true
order: -18
chief_of_staff: true
portraits: [livia, voss]
background: president-office
---

## opening

The Chief of Staff hands you the statement the broadcaster has received. They keep their copy on the table.

> **Livia Harvan:** "They have named an authority to act in your place. The legislature hasn't done that."

> `[if: !flag.voss_resigned]` **Hendrik Voss:** "My office did not authorize this. I can send the legislature the position of the ministry."

1. **"Ask the legislature to assemble."** `[flag: authority_response = senate]` `→ response`
2. **"Give the clerk the official responses we have."** `[flag: authority_response = record]` `→ response`

## response

> `[if: opinion.pm >= 0 || opinion.opp >= 2]` **Clerk:** "The senators have confirmed a session. The civil offices will receive their instruction from the presiding officer."

> `[if: opinion.pm < 0 && opinion.opp < 2]` `[flag: term_ending = removed]` **Clerk:** "The ministries have stopped taking instructions from this office. I have their replies and the time they took effect."

→ END
