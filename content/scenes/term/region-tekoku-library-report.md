---
id: region-tekoku-library-report
title: "The Room in Use"
kind: briefing
location: tekoku
required: false
when: "!flag.tekoku_external_jurisdiction && (flag.tekoku_heritage == 'festival' || flag.tekoku_heritage == 'museum')"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

The library director puts a visitor sheet on the table.

> `[if: flag.tekoku_heritage == 'museum']` **Curator:** "The collection stayed on site. These pieces went to the schools under the loan agreement."
> `[if: flag.tekoku_heritage == 'festival']` **Festival organizer:** "We had the stage until ten. The last group finished before the hall closed."

1. **"Review the results before another allocation."** `[flag: tekoku_heritage_report = review]` `[approval +1 @ tekoku]`
   ? The director supplies the attendance, school visits, staffing and costs.
2. **"Close the funded period."** `[flag: tekoku_heritage_report = closed]`
   ? The office pays confirmed obligations and records the end date.
