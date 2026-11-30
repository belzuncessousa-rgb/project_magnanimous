---
id: term-lessa-return
title: "The Promised Sitting"
kind: briefing
location: capital
required: false
when: "flag.lessa_second_sitting_due <= turnindex && flag.reform_second_vote && !flag.lessa_second_sitting_closed"
background: congress-gallery
portraits: [mertens, lessa]
---

## opening

⚙️ The refiled motion is the same schedule by output (GDP) that failed at the first sitting.

> **Augusta Lessa:** "The sponsors have refiled the schedule by state output for Senate seats. Today's paper leaves the presidential count and the rest of the constitution alone."

1. **"Keep the promise and ask our bench to support the motion."** `[flag: lessa_floor_position = support]` `[vote: term_lessa_return]` `→ outcome`
2. **"Tell the sponsors the government is withdrawing its support."** `[flag: lessa_second_sitting_closed = withdrawn]` `→ END`
   ↳ > **Augusta Lessa:** "I'll send your response with the sponsors' copy of the order paper."

## outcome

> `[if: flag.vote.term_lessa_return == 'passed']` **Caio Mertens:** "The motion carried. The clerk will register the seat schedule at the next sitting."

> `[if: flag.vote.term_lessa_return == 'failed']` **Augusta Lessa:** "It went to the floor. The votes weren't there. Give our sponsors the division list."

1. **"File the recorded vote."** `[flag: lessa_second_sitting_closed = voted]`
