---
id: term-archives
title: "The Answer in the Register"
kind: briefing
location: capital
required: false
scheduled: true
when: "done.p2-files && flag.files_petition == 1"
background: president-office
portraits: [salgado, delmar]
chapter: 5
turn: 1
---

## opening

Rosa takes the receipt first and holds it beside the copy she brought from home.

> **Rosa Delmar:** "Same number. I thought they might have given it another one when they sent it upstairs."

> `[if: flag.files_study]` **Renata Salgado:** "The registry is still working through the records. The person who holds the next file is named in the notice."

> `[if: !flag.files_study]` **Renata Salgado:** "The registry has acknowledged the petition through its existing procedure. The government hasn’t commissioned a study."

1. **"The answer is yours. You decide whom to tell."** `[flag: archive_reply = private]`
   ↳ > **Rosa Delmar:** "I’ll take it home first. I want to read it with people who know the names."
2. **"Ask the registry about a family meeting."** `[flag: archive_reply = meeting]`
   ↳ > **Renata Salgado:** "I’ll ask what they can discuss before anyone sets a date."
