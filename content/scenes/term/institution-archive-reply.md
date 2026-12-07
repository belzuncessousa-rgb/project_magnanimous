---
id: institution-archive-reply
title: The Registry’s Receipt
kind: briefing
location: capital
required: false
when: "flag.archive_search_requested"
background: president-office
portraits: [salgado]
chapter: 5
turn: 2
---

## opening

`[if: !flag.archive_military_release_ordered && !flag.archive_military_release_held]` The Justice minister brings the registrar's cover sheet. The number at the top is the same one the families have on their petition. Beneath it are the offices that received requests to look for records.

> `[if: !flag.archive_military_release_ordered && !flag.archive_military_release_held]` **Renata Salgado:** "The registry has accepted the request and sent it to the custodians. This is the search receipt. The registrar can write to each family about which offices are looking for their records. We'll need a report from those offices to tell them what turned up."

> `[if: flag.archive_military_release_ordered || flag.archive_military_release_held]` **Renata Salgado:** "Now, about the letters. Do you want each family to have the list of offices we asked to look?"

1. **"Ask the registry to include the offices and reference number in each reply."** `[flag: archive_search_reply = traceable]` `→ END`
   ↳ > **Renata Salgado:** "I'll ask the registrar to put the office and reference number in the next status letter. Then people can tell us exactly which request they're asking about."
2. **"Leave the correspondence with the registry."** `[flag: archive_search_reply = private]` `→ END`
   ↳ The Justice minister clips the government's receipt to the assessment. The registrar keeps the individual replies and sends them directly to the petitioners under the existing procedure.
3. **"Read the legal study's recommendation on the military registers."** `[show if: flag.files_study && !flag.archive_military_release_ordered && !flag.archive_military_release_held]` `→ registers`

## registers

The Justice minister takes a second paper out of the folder. It carries the archive board's seal and names two registers.

> **Renata Salgado:** "The board cleared these two registers from the military period for public inspection. Individual service files stay sealed. A family looking for a particular record will still get its answer through the registry."

> **Renata Salgado:** "If you sign the order, the registrar can put the two registers in the reading room at the next review."

> `[if: !flag.voss_resigned && flag.files_promise_voss]` **Renata Salgado:** "Defense was told nothing would open during your first year. That year has passed. Their copy of any order should give the exact date and scope."

> `[if: !flag.voss_resigned]` **Renata Salgado:** "General Voss has told Justice he will leave when the registers open."

1. **"Direct the registrar to open the two cleared registers."** `[flag: archive_military_release_ordered = true]` `→ opening`
   ↳ You sign the order for the two registers. The registrar files it with the board's clearance and sends Defense a copy with the date the reading room will open.
2. **"Leave the registers under their current rules."** `[flag: archive_military_release_held = true]` `→ opening`
   ↳ The Justice minister returns the clearance to the file. The registrar will continue sending the families their individual search replies.
