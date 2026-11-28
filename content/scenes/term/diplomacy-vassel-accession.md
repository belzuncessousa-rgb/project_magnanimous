---
id: diplomacy-vassel-accession
title: "Vassel's Accession"
kind: briefing
location: capital
required: false
scheduled: false
when: "flag.arenza_charter_in_force && flag.strait_port_terms == 'capacity_requested'"
background: president-office
portraits: [aroun]
chapter: 7
turn: 3
---

## opening

> **Vasseli delegate:** "Our operator has reserved the Tuesday and Thursday calls. Our assembly will take up accession if the text says a member has to approve changes to calls at its ports."

> **Celeste Aroun:** "Arenza has signed its consent on those terms. Under the charter you can give Kunasai's consent. Vassel will still have to deposit its own instrument before the calls move to the joint timetable."

1. **"Give Kunasai's consent with the port safeguard."** `[flag: vassel_accession_decision = consent]`
   ? Aroun files both members' consents with the council. Vassel's delegate sends the text to her assembly for ratification.
2. **"Ask for a separate service agreement on those calls."** `[flag: vassel_accession_decision = bilateral]` `[flag: vassel_port_instruction = separate_agreement]`
   ? The delegate takes the accession page out of her copy and sends the port proposal home on its own.
3. **"Leave Vassel's application open."** `[flag: vassel_accession_decision = held]`
   ? The council keeps the candidate timetable in the file. The existing departures stay on the board.
