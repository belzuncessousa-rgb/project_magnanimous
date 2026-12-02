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

Aroun puts the commission's appointment list beside Vassel's letter. The Vasseli delegate brings a copy of the port authority's timetable with the evenings circled.

> **Vasseli delegate:** "Our port can consider additional calls on Tuesday and Thursday evenings. The operator wants a separate agreement on who would pay for a missed sailing and who could change the schedule."

> **Celeste Aroun:** "The Arenzan commission covers trade and customs between our two countries. I can ask Vassel to negotiate the port service directly with us."

1. **"Ask for a separate service agreement covering those calls."** `[flag: vassel_port_instruction = separate_agreement]`
   ↳ The delegate asks the Vasseli port authority which operators can commit to both days.
2. **"Share the timetable and keep the agreements as they stand."** `[flag: vassel_port_instruction = timetable_only]`
   ↳ Aroun clips the existing timetable to the reply. The operators keep running the departures already confirmed.
