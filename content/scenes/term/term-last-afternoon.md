---
id: term-last-afternoon
title: A Last Afternoon
kind: briefing
location: capital
chapter: 8
turn: 3
required: true
order: 1
when: "!flag.candidate || flag.withdrawn"
chief_of_staff: true
portraits: [livia]
background: president-office
---

## opening

The press secretary sets the transition schedule beside the statement. The election commission's return will go in its own envelope.

> `[if: flag.withdrawn]` **Livia Harvan:** "The commission accepted the withdrawal. The notice gives the date they removed your name."

> `[if: flag.nomination_closed]` **Livia Harvan:** "The filing period closed before your name went on the ballot. The existing transition dates still apply."

> `[if: !flag.withdrawn && !flag.nomination_closed]` **Livia Harvan:** "The first paragraph says you won't seek another term. The clerk has left the name of your successor for the certified return."

1. **"Put the transfer date in the public notice."** `[flag: handover_notice = public]`
2. **"Release the notice with the certified return."** `[flag: handover_notice = certification]`

→ END
