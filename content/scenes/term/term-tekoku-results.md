---
id: term-tekoku-results
chapter: 7
turn: 1
title: The Next Intake
location: tekoku
kind: briefing
scheduled: true
required: false
when: "done.term-tekoku"
---

## opening

The clerk lifts one of the notices so you can see the address on the replacement underneath.

> `[if: flag.tekoku_intake == true]` **Registry clerk:** "We've opened the additional hours. People are still coming back with forms from the old office."
> `[if: flag.tekoku_intake != true]` **Registry clerk:** "The office kept its usual hours. Having the same address on both notices saved some trips, but there are still more applications than we can take."

1. **"Put one copy in each office."** `[flag: tekoku_notice = posted]`
   ↳ > **Registry clerk:** "I'll ask both desks to keep the same copy where they can see it."
2. **"Give me the unresolved cases without the applicants' names."** `[flag: tekoku_notice = review]`
   ↳ > **Registry clerk:** "I'll count the cases by office. It should be clear who can answer each one."
