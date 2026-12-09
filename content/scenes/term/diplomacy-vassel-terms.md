---
id: diplomacy-vassel-terms
title: "A Place at the Table"
kind: briefing
location: capital
required: false
background: president-office
portraits: [aroun]
chapter: 7
turn: 2
when: "flag.arenza_terms == 'signed' && flag.strait_port_terms == 'capacity_requested'"
follows: diplomacy-arenza-delegation   # merged by meeting (revision, December 2026): one meeting with Aroun on the neighbours in 7.2
---

## opening

The Vasseli delegate unfolds the port authority's timetable on your desk. She has circled two evenings in pencil.

> **Vasseli delegate:** "Our port has room for extra calls on Tuesday and Thursday evenings. A shipping company can hold the slots for us. Before it puts a crew on the roster, it wants to know who pays if a sailing is missed and who can change the schedule."

> **Celeste Aroun:** "Our commission with Arenza handles trade and customs between the two of us. We can discuss the additional sailings with Vassel under a separate service agreement."

1. **"Ask for a separate service agreement covering those calls."** `[flag: vassel_port_instruction = separate_agreement]`
   ↳ The delegate folds the timetable and puts it back in her case. She'll ask which operators can keep both evenings free while the terms are discussed.
2. **"Share the timetable and keep the agreements as they stand."** `[flag: vassel_port_instruction = timetable_only]`
   ↳ Aroun reads the last confirmed sailing back to the delegate, who checks it against her copy. Both timetables go back to the operators with the same departures on them.
