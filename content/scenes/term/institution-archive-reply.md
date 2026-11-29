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

The registrar's cover sheet gives the same reference number as the original petition. Salgado turns it so you can read the heading.

> **Renata Salgado:** "The registry accepted our request for a search. It can tell petitioners which offices were asked to look. Each petitioner gets their own reply."

1. **"Ask the registry to include the offices and reference number in each reply."** `[flag: archive_search_reply = traceable]` `→ END`
   ? > **Renata Salgado:** "I'll ask the registrar to send that information with the next status letter."
2. **"Leave the correspondence with the registry."** `[flag: archive_search_reply = private]` `→ END`
   ? Salgado clips the government's receipt to the assessment. The registry keeps the petitioners' copies.
3. **"Read the legal study's recommendation on the military registers."** `[show if: flag.files_study]` `→ registers`

## registers

> **Renata Salgado:** "The archive board cleared two registers from the military period for public inspection. Individual service files stay sealed. The registrar can open the approved series at the next review. Voss has told the office he'll leave when that happens."

1. **"Direct the registrar to open the two cleared registers."** `[flag: archive_military_release_ordered = true]` `→ END`
   ? The registrar files the order with the clearance. Defense gets its copy and the date when the reading room will open.
2. **"Leave the registers under their current rules."** `[flag: archive_military_release_held = true]` `→ END`
   ? The registry keeps sending each family its own search reply.
