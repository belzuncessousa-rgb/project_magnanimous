---
id: party-meal-receipts
title: The Plates That Go Upstairs
kind: briefing
location: sugar-bay
chapter: 7
turn: 3
required: false
when: "flag.faith_table == 'direct' || flag.faith_table == 'municipal'"
background: community-kitchen
---

## opening

At the meal hall, a driver is waiting with two covered plates. The clerk counts the one he eats here. She lets him take the other one upstairs to his father and puts a question mark beside it.

> `[if: flag.faith_table == 'direct']` **Alzira:** "We got our first payment at the depot. So did the chapel. We both left out the meals that went home with somebody. I didn't want to sign for something I hadn't seen them eat."

> `[if: flag.faith_table == 'municipal']` **Municipal cook:** "The late sitting is full. I can tell the clerk how many chairs we used. That man's father hasn't been down the stairs since April. I'd like to count his dinner too."

> **Driver:** "I'll take a slip back if you want. If Dad's asleep, I'm leaving the plate in the oven. Last time somebody woke him to sign for something he thought he'd bought a radio."

1. **Let the person carrying the meal sign for it at the counter.** `[flag: meal_receipt = runner]`
   ↳ The clerk adds a column for the carrier's name. The driver signs it and takes the plates while they're hot.
2. **Send a receipt home that can come back with the next plate.** `[flag: meal_receipt = return]`
   ↳ The cook folds the slip under the string around the plate. “Tomorrow will do,” she says. “And tell him I remembered about the onions.”
3. **Hear the clerk out and leave the form to the council.** `[flag: meal_receipt = council]`
   ↳ The clerk tears off a clean page and asks the driver to try the wording with his father. She'll take their copy to the next council sitting.

→ END
