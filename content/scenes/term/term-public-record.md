---
id: term-public-record
title: "The Public Record"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 2
background: president-office
portraits: [livia]
chapter: 8
turn: 1
---

## opening

> **Livia Harvan:** "People will ask which promises had an operating result and which papers still need an answer."

> `[if: flag.mertens_petition_result == 'public_register']` **Livia Harvan:** "I can give the press the reference for the Senate reply. The offices have their own list of the cases still open."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Livia Harvan:** "I put the districts' contacts with the case list. The named offices can receive those requests when the next diary opens."

1. **"Release the verified results."** `[flag: public_record = released]`
   ↳ > **Livia Harvan:** "I’ll ask each office to send its dated page."
2. **"Prepare the record for the next administration."** `[flag: public_record = handover]`
   ↳ > **Livia Harvan:** "The outstanding items will have their own list."
