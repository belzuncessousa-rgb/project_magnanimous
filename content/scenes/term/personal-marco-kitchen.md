---
id: personal-marco-kitchen
title: "Before the Kitchen Closes"
kind: personal
location: vila-tamarin
required: false
scheduled: false
when: "done.p3-marco || done.p2-celia || flag.celia_neighbours"
background: community-kitchen
portraits: [marco]
chapter: 6
turn: 3
---

## opening

At the kitchen a volunteer is drawing a line under the last delivery in the ledger. Marco wipes his hands on his apron and comes round to your side of the counter.

> `[if: done.p3-marco]` **Marco Prestes:** "You came when the queue was out in the street last time. If you want to sit down, now's your chance."

> `[if: !done.p3-marco]` **Marco Prestes:** "There's still coffee in the pot. Let me find you a cup."

> `[if: flag.celia_neighbours]` **Marco Prestes:** "Your mother sent my baking tray back. I thought she'd made me something. It was just a note telling me to wash it."

1. **"What are people asking for now?"** `→ requests`
2. **"Is there anything I can do before you close?"** `[cost: 1 PT]` `[marco loyalty +1]` `[flag: marco_kitchen_help = true]` `→ END`
   ↳ Marco gives you a clean towel. He washes and you dry. The volunteer asks whether the two of you can hear her reading the numbers from the ledger.
3. **"I'll let you get on with closing."** `→ END`
   ↳ Marco takes your cup before you can look for somewhere to put it.

## requests

Marco takes a folded bus timetable from beside the ledger. Someone has written the time of the late shift on the back.

> **Marco Prestes:** "They ask me where the last bus stops. I can tell them where it stopped yesterday."

1. **"Send me the route number so the district office can check it."** `[flag: marco_route_enquiry = true]` `→ END`
   ↳ Marco copies the number onto a clean sheet and writes down the stop the volunteer uses.
2. **"Leave it with the kitchen for now."** `→ END`
   ↳ He folds the timetable along the old crease and slides it back under the ledger.
