---
id: region-tekoku-office-notice
title: "The Offices on Monday"
kind: briefing
location: tekoku
required: false
when: "done.region-tekoku-status && (approval@tekoku <= 30 || flag.tekoku_status_talks == 'rejected')"
background: president-office
portraits: []
chapter: 7
turn: 1
---

## opening

The governor arrives with a municipal clerk. The clerk asks if she can have the chair nearest the door. She has been told to answer calls from the port office during the meeting.

The governor puts a list between you. At the top are pension payments, passenger traffic and citizenship.

> **Governor:** “These are from the offices that have to open on Monday.”

> **Lara:** “What are they telling people now?”

> **Clerk:** “It depends which office they called. The pension office took a woman’s application yesterday. Her son rang us from the port and asked whether he needed another document to go home.”

The governor slides the proposed papers across the table. The clerk keeps one hand on the phone.

The assembly has asked to see revised terms. The clerk puts the port notice beside the draft and waits for instructions.

1. **"Continue negotiations without accepting either text."** `[flag: tekoku_status_notice = talks]`
   ? The governor takes the draft back for revision. The clerk sends the instructions for the services currently operating.
2. **"Keep contesting the change of status."** `[flag: tekoku_status_notice = contested]`
   ? > **Governor:** "I will tell the assembly your position. The people at the counters will still need a written answer."
