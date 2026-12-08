---
id: party-livia-handoff
title: "Until the Appointment"
kind: briefing
location: capital
required: true
order: 1
when: "flag.acting_chief_of_staff && flag.livia_departure_signed"
background: president-office
portraits: []
chapter: 8
turn: 1
---

## opening

The acting Chief of Staff sets the palace diary on your desk. The appointments are just as Livia left them. The deputy has pencilled in a name and a telephone number beside each question you still need to settle.

`[if: flag.livia_ballot_status == 'elected']` The certified result from the OPP clerk is clipped to Livia's departure notice. Her name is on both sheets.

> **Acting Chief of Staff:** "I'll keep the appointments moving. The decisions that still need your signature are on the first page."

> **Lara Vento:** "Is anything due today?"

The deputy turns the diary towards you. The press office has asked when it can give out the ministries' replies.

> **Acting Chief of Staff:** "The signed replies are coming in. I can give the cleared ones to the press office once the last ministry has answered. Anything we're still disputing stays in the diary for a decision. If you'd prefer to clear the release yourself, I'll put it in your folder."

1. **"Release the signed replies once the ministries have sent them."** `[flag: livia_handoff_confirmed = true]` `[flag: livia_handoff_release = deputy]`
   ↳ The deputy puts the press office's number on the list of signed replies. Two questions with no agreed answer stay on your page of the diary.
2. **"Keep the diary moving. Bring the release to me for approval."** `[flag: livia_handoff_confirmed = true]` `[flag: livia_handoff_release = president]`
   ↳ The deputy puts the cleared replies in your folder and gives the press office a time to ring back.

-> END
