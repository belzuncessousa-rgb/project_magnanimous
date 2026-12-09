---
id: region-tekoku-library
title: "The Room Above the Library"
kind: briefing
location: tekoku
required: false
when: "done.term-tekoku"
background: president-office
portraits: []
chapter: 6
turn: 2
---

## opening

In the room above the library, the director has cleared the long table. An organiser has put down a programme for a Veldran heritage festival. Beside it, a curator has a list of objects the library could preserve and lend to schools. A university student, home between terms, checks the spellings of the owners' names with her.

> **Festival organizer:** "The groups already meet here. The grant would pay for a hall, travel and a stage. The older singers in one of the choirs still know all the words in Veldran. There's no bus from their village after dark, though. I'd like to book one for them."

1. **Ask which song the choir usually starts with.**
   ↳ The organiser sings a few bars under her breath. From the stairs somebody sings the next line. She cups her hand to her mouth. "Thursday, Paulo! We've changed the rehearsal!"
2. **Look at the names with the student.**
   ↳ She has pencilled in three versions of one surname. "My aunt says it depends on which priest christened you. I'm ringing the owner before we print it."

## readers

The curator turns the list so you can see the entry the student was checking. It is a box of handwritten readers a teacher kept from the old Veldran classes.

> **Curator:** "Her family will lend them if we write down who can take them out and when they'll come back. Two schoolteachers asked whether they could bring classes in to read them. We'd need someone here on the days they can come."

> `[if: flag.crisis_nf_mobilization]` **Library director:** "Since the rally, some parents have asked whether the festival would be a party event. We'd take bookings here. The school visits would go through the library as they always have."

The director lays the hall's provisional booking beside the festival budget. The curator opens a separate ledger for the collection's staff, loan terms and school requests.

1. **"Fund the festival grant."** `[cost: 7 FC]` `[flag: tekoku_heritage = festival]`
   ↳ The organiser gives the director a copy of the grant record and takes the programme back to confirm the hall and the groups that can travel.
2. **"Fund the museum and school programme."** `[cost: 12 FC]` `[flag: tekoku_heritage = museum]`
   ↳ The curator writes the staffing and loan arrangements on the museum's file. She'll confirm when people can visit once the names on the staffing sheet and the schools' dates are settled.
3. **"Leave the proposals with the library."** `[flag: tekoku_heritage = held]`
   ↳ The director gives them each a receipt and puts both proposals in the same folder. She will tell the groups to keep their regular library meetings while they wait for an allocation.
