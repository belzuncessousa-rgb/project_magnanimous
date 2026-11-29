---
id: diplomacy-arenza-reply
title: "The Reply from Arenza"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun]
chapter: 5
turn: 2
when: "done.p2-arguedas && flag.np_seed >= 1"
---

## opening

Aroun leaves a note from the embassy on your desk. Arguedas wants to know what his office may circulate about the customs commission while his campaign is drawing up its schedule.

> **Celeste Aroun:** "The brief is still trade and customs. We can confirm the brief through the embassy, or put it on the public record. Any date still needs to come from the two offices."

1. **"Confirm the scope privately and ask both offices for a date."** `[flag: arenza_commission_reply = private]`
   ↳ Aroun clips the narrow commission brief to the embassy's reply.
2. **"Publicly confirm that we intend to continue the commission's work."** `[flag: arenza_commission_reply = public]`
   ↳ The press office sends the agreed brief to the correspondents. Its statement gives no date for the next meeting.
3. **"Wait for the election result."** `[flag: arenza_commission_reply = wait]`
   ↳ Aroun acknowledges the note through the embassy and asks the offices to keep their current correspondence going.
