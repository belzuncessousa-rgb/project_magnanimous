---
id: p3-year-end
title: A Quiet Evening
location: capital
portraits: [amanda, mertens]
background: residence-night
chapter: 4
turn: 3
scheduled: true
required: false
---

<!-- Original first-year finale is now a midterm retrospective. Play at the midpoint in Chapter 4, according to the current calendar. Only summarize decisions and verified outcomes; never infer Lara's ideology, feelings, or private motives from flags. -->

## opening

Most of the offices have emptied by the time Mertens comes to see you. He has brought a list of matters that will need attention when the next legislative session begins.

> **Mertens:** I thought I would leave this with you before I go. Livia has the longer version. Hers includes dates.

1. **"Thank you. Enjoy the break."** `→ residence`
2. **"What will you be doing?"** `→ plans`
3. **"Leave the list. Let's decide what the Senate can take up when it returns."** `→ senate-return`

## plans

> **Mertens:** Visiting my family. If anyone from the party calls, I have promised my wife that I will be unavailable.

He considers this for a moment.

> **Mertens:** I imagine that promise will last until lunch.

1. **"I'll tell our office to hold the Senate papers until you're back."** `[flag: mertens_break_protected = true]` `→ residence`
2. **"Before you go, can we decide what the Senate can take up next?"** `→ senate-return`

## senate-return

> **Caio Mertens:** "Three district delegations sent the same petition. Their residents write to ministries and get sent back to the district. I can ask the Senate clerk to call an open committee session when we return, or get the delegations and ministries around one table first."

1. **"Ask for a public committee session."** `[flag: mertens_petition_route = hearing]` `→ residence`
   ? Mertens marks the petition for the committee clerk. The signatories will get the invitation if the chair agrees.
2. **"Bring the delegations and ministries together first."** `[flag: mertens_petition_route = working_meeting]` `→ residence`
   ? Mertens makes a note of which delegations can speak for the signatories. He will need the ministries to agree to the meeting.
3. **"Leave the petition with the ordinary clerk."** `→ residence`
   ? Mertens leaves the petition on the list of matters awaiting an agenda.

## residence

Amanda is in the sitting room of the residence, with several folders on the table. One contains the government's public announcements. Another is a collection of requests and letters that have not yet been answered.

> **Amanda:** I thought we could put some of these in order before the offices open again. Or I could leave them for tomorrow.

1. **"Let's review the commitments we have made."** `→ commitments`
2. **"Show me the outstanding correspondence."** `→ letters`
3. **"Leave the work for another evening."** `→ evening`

## commitments

Amanda puts the public notices next to the letters.

> `[if: flag.project1_operating]` **Amanda Troes:** "The first section is open. The second page is still an estimate. I asked them to use a different heading for it."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Amanda Troes:** "The contractor has signed. The people who wrote to us still want to know when they can use it."

> `[if: !flag.project1_awarded]` **Amanda Troes:** "Planning has left a space for the authorization. The letters we already have can go in the file with it."

> `[if: flag.pec_passed]` **Amanda Troes:** "I've marked the date on the Senate return. The offices will have to issue their own notices."

> `[if: !flag.pec_passed]` **Amanda Troes:** "I've put the papers in the order the Senate received them. The offices still use the existing rules."

1. **"Keep the announcements with the latest replies."** `[flag: midpoint_record = checked]` `→ letters`
2. **"That's enough for tonight."** `→ evening`

## letters

Amanda reads through her notes until she finds the correspondence.

> `[if: flag.budget.health == 'cut']` **Amanda Troes:** "The clinic sent its new hours. Someone has been leaving the old timetable at the bus stop."

> `[if: flag.initiative.public_health]` **Amanda Troes:** "The clinic has sent a new rota. They want us to tell the people who applied first."

> `[if: flag.budget.health != 'cut' && !flag.initiative.public_health]` **Amanda Troes:** "The clinic is keeping the same hours. A woman wrote to ask if that means she should stay on the waiting list."

1. **"Ask the district office to answer the letters directly."** `[flag: midpoint_letters = forwarded]` `→ evening`
2. **"Leave them here. I'll read the rest tomorrow."** `→ evening`

## evening

Amanda rubs the crease out of an envelope with her thumb. Outside, the guard brings the garden lights on one at a time.

> **Amanda Troes:** "Do you want me to stay a little longer?"

1. **"Yes. Tell me about your day."** `[flag: amanda_private_contact = true]`
   ↳ Amanda sets the envelope down. She tells you who stopped her on the way home, and what they talked about after they had finished talking about you.
2. **"Go home. I'll see you in the morning."**
   ↳ She gathers her things slowly enough that you could change your mind.

→ family-call

## family-call

`[if: done.p2-celia || flag.mother_visits_promised]` Your phone lights up. Celia has sent a message asking whether you can speak next time you have an afternoon free.

1. **"Tell her I'll call when the offices reopen."** `[show if: done.p2-celia || flag.mother_visits_promised]` `[flag: celia_call_status = 1]` `→ END`
   ? She writes back that she will keep the telephone nearby after lunch.
2. **"Leave the phone on the table."** `[show if: done.p2-celia || flag.mother_visits_promised]` `→ END`

→ END
