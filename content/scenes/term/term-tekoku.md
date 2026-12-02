---
id: term-tekoku
title: "The Queue in Tekoku"
kind: briefing
location: tekoku
required: false
scheduled: true
background: president-office
portraits: []
chapter: 5
turn: 2
---

⚙️ The registry queue in Atiaiaba (nationalism dossier: services, not identity). Tekoku is the northern state: Veldran heritage, the university, the National Front's base. Its grievance is money and authority, and this is what that looks like at a counter: people sent back to an old office by notices nobody corrected. A registry clerk asks for staff to keep the offices open for the applications that piled up. Chapter question: what will you build or sell for the long run? The small answer: whether the federal state is present in the North on an ordinary Tuesday. Tone: a clerk who has explained this many times.
⚙️ Earlier decisions answered for, in the clerk's lines: the constitutional sitting (`constitution.authority`: with state authority the office answers to Atiaiaba now, and the clerk says who signs her hours), the rally if it has happened (`crisis_nf_mobilization`, `nf_rally_response`: what the queue says about it). Flags: `tekoku_intake` = true / existing, read by the Clarion's 5.2 item on the queue (`n52-clarion-queue-staffed`, `n52-clarion-queue-old`); `region-tekoku-library` (6.2) opens once this scene is played. Compass: none marked. Keeping the offices open is a +1 WELF decision by rights, but it is the answer the calibrated routes take by default; it is listed for the next calibration (_COMPASS-COVERAGE.md).

## opening

> **Registry clerk:** "When a place opens, somebody has to call the person who is next. The notices have been sending people back to the old office."

> `[if: flag.constitution.authority == 'state']` **Registry clerk:** "Since the new rule the office answers to the state government. The hours are signed in Atiaiaba now. The money for them still comes from you."

> `[if: flag.crisis_nf_mobilization && flag.nf_rally_response == 'answered']` **Registry clerk:** "People in the queue talk about the day you came to the square. Then they ask me whether the fund you promised pays for a second window."

> `[if: flag.crisis_nf_mobilization && flag.nf_rally_response != 'answered']` **Registry clerk:** "Half of this queue was in the cathedral square last month. They are polite to me. They say the capital only counts the North when it votes."

1. **"Keep the offices open for additional applications."** `[cost: 8 FC]` `[flag: tekoku_intake = true]` `[col +2 @ tekoku]`
   ↳ > **Registry clerk:** "I’ll print the new hours as soon as I have the staff."
2. **"Use the current office and correct the notices."** `[flag: tekoku_intake = existing]`
