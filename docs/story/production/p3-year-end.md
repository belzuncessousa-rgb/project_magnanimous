---
id: p3-year-end
title: A Quiet Evening
chapter: 4
turn: 3
location: capital
portraits: [amanda, mertens]
background: residence-night
---

<!-- Original first-year finale is now a midterm retrospective. Play at the midpoint in Chapter 4, according to the current calendar. Only summarize decisions and verified outcomes; never infer Lara's ideology, feelings, or private motives from flags. -->

## opening

Most of the offices have emptied by the time Mertens comes to see you. He has brought a list of matters that will need attention when the next legislative session begins.

> **Mertens:** I thought I would leave this with you before I go. Livia has the longer version. Hers includes dates.

1. **"Thank you. Enjoy the break."** `→ residence`
2. **"What will you be doing?"** `→ plans`
3. **"Let's review the priorities when the Senate returns."** `→ residence`

## plans

> **Mertens:** Visiting my family. If anyone from the party calls, I have promised my wife that I will be unavailable.

He considers this for a moment.

> **Mertens:** I imagine that promise will last until lunch.

→ residence

## residence

Amanda is in the sitting room of the residence, with several folders on the table. One contains the government's public announcements. Another is a collection of requests and letters that have not yet been answered.

> **Amanda:** I thought we could put some of these in order before the offices open again. Or I could leave them for tomorrow.

1. **"Let's review the commitments we have made."** `→ commitments`
2. **"Show me the outstanding correspondence."** `→ letters`
3. **"Leave the work for another evening."** `→ evening`

## commitments

Amanda opens the first folder.

> **Amanda:** I put the announcement beside the latest report. We can check any of them, or leave the folder closed.

*Offer only commitments Lara actually made. Offer the operating record separately when there is a verified service or public decision she can review.*

1. **“Check the service commitment.”** `[show if: flag.promised_CoL]` `[once]` `→ services`
2. **“Check the growth figure.”** `[show if: flag.promised_GDP]` `[once]` `→ growth`
3. **“Check the citizens' voice commitment.”** `[show if: flag.promised_power]` `[once]` `→ voice`
4. **“Check the appointments commitment.”** `[show if: flag.promised_integrity]` `[once]` `→ appointments`
5. **“Check the hunger priority.”** `[show if: flag.promised_no_hunger]` `[once]` `→ hunger`
6. **“Check the Great Project timetable.”** `[show if: flag.promised_on_time]` `[once]` `→ project-time`
7. **“Check the Great Project publication promise.”** `[show if: flag.promised_transparency]` `[once]` `→ project-publication`
8. **“Check the street in Vila Tamarin.”** `[show if: flag.promised_mother_street]` `[once]` `→ street`
9. **"Let's look at what the offices actually managed to do."** `[show if: a completed service, a maintained baseline, or a recorded public decision is available]` `[once]` → routine-record
10. **“That's enough for tonight.”** `→ evening`

### routine-record

*Use the latest verified record. Include an unresolved request from the same office when available. For a delayed start, use the recorded reason and the last dated response.*

Amanda takes a sheet from behind the public notices. She has clipped the original letter to it.

> **Amanda:** "This is the answer the office sent. I thought you might want to see the two together."

*If an inherited service continued and the request is still open:*

> **Amanda:** "They kept the service open. She was asking for a place the office still can't offer. I can send her the right number to call while she waits."

*If an authorized change is still waiting to start:*

> **Amanda:** "They've told her who's handling the work. There's still a blank where the start date should go."

*If there is a verified result:*

> **Amanda:** "They've marked this part complete and written down who takes enquiries now. I'll make sure the people who wrote to us get that page."

1. **“Put their answer with the original request.”** → response
2. **“Keep it here. I'll read it again tomorrow.”** → commitments

### services

*If the programme is operating in additional places:* Amanda turns to the report. “These are the districts where the extra service is open. This second list is where the offices still say they are waiting.” Use the dated operating record and the confirmed waiting list.

*If no expansion is operating and inherited hours continue:* She shows the rota. “The hours are the same. I kept the last published notice here so we could check.”

*If hours or access were cut:* “This was the old schedule. This is the one they put on the door.” She puts the notices side by side. Use the actual date and affected service.

→ response

### growth

Amanda lays the original figure beside the latest release. “This was the result when you made the announcement. The new column is the most recent confirmed figure.” If the latest release is provisional, she shows the date of the next scheduled publication and says it has not been confirmed.

→ response

### voice

*If a procedure took effect:* Amanda opens the notice. “These are the people who can use it now. The first report records how many requests came in.” Report the actual use separately from the legal change.

*If an approved change has not taken effect:* “The notice gives the date it begins. Until then the current procedure still applies.”

*If no change took effect:* Amanda sets the proposals beside the minutes. “We said we'd seek a change. This is the last decision the offices recorded.” If no proposal was formally submitted, she says, “I haven't found a proposal from our office. The public promise is still in the record.”

→ response

### appointments

Amanda opens the register at the published requirements.

*If an appointment can be compared with the requirements that applied:*

> **Amanda:** "Here's the appointment. Here are the requirements on the day it was made. The office gave us both copies."

*If an application is registered and no appointment has been made:*

> **Amanda:** "They've put the application on the register. The space for the person appointed is still blank."

*If a relevant review is open and no finding has been recorded:*

> **Amanda:** "The review office has acknowledged the file. It hasn't given us a finding."

*If no appointment or review can be compared:*

> **Amanda:** "I have the requirements. There isn't an appointment in this file I can put beside them."

→ response

### hunger

Amanda takes out the notice from Mognagna. The corner is folded over the district heading.

*If there were verified deliveries:*

> **Amanda:** "These are the deliveries they confirmed. They've marked the places where somebody signed for them."

*If requests remain open:*

> **Amanda:** "This is what people are still asking for. The office has given me a contact. They haven't given these households a delivery date."

*If neither a delivery nor an outstanding request is confirmed:*

> **Amanda:** "The office gave me its latest update. There's no confirmed delivery I can put against the promise tonight."

→ response

### project-time

Amanda opens the public project schedule. *If the promised work is operating on schedule:* “The report confirms the completed stage and the date the site opened.” *If only part of the project is operating:* “This section is in use. The other sections are still on the schedule.” *If work is delayed or has no approved opening date:* “The report names the current obstacle. It doesn't give us an opening date yet.” Use the actual project milestone and reason from the report.

→ response

### project-publication

Amanda checks the contracts against the public file. *If the promised documents were released:* “The public file has the signed contracts and the cost schedule for this stage.” *If only some were released:* “These documents are available. The list beside them names what hasn't been published yet.” *If none were released:* “I don't have a release receipt. The promise is still open.” Name a legal restriction only if the registrar has recorded it.

→ response

### street

*Play the latest verified address-specific status.*

*If an approved construction commitment exists and work is pending:*

> **Amanda:** "Here's the commitment for her street. The office has promised another review. I haven't told Celia to expect a crew."

*If only an assessment exists:*

> **Amanda:** "Planning checked the street. They drew where the line could go. The notice says what they're waiting for before anyone can order the work."

*If construction is complete and service has yet to open:*

> **Amanda:** "The work is marked complete. The notice still sends households to the service office for an opening decision."

*If the connection is operating:*

> **Amanda:** "The service office has signed the opening notice. This is the number people on Celia's street can call if their house still has a problem."

*If the promise has no verified follow-up:*

> **Amanda:** "I can find what you told her. I can't find anyone from Planning who's written back."

→ response

### response

Amanda turns the report around so the date and responsible office are visible. “Would you like me to include this in the next public status sheet, or keep it with the working file?”

1. **"Include the dated report in the next public update."** `[show if: cleared for public release]`
   ? > **Amanda:** "I'll use the office's wording. If they send a new date before it goes out, I'll bring the copy back to you."
2. **"Keep it in the working file."**
   ? > **Amanda:** "I'll put the original back with it. Whoever opens it next should see what people were first told."
3. **"Ask the office for the next confirmed decision."** `[show if: the report identifies an unresolved decision]`
   ? > **Amanda:** "I'll ask who has it now. If they can give me a date, I'll call you before we tell anyone else."
4. **“That's enough for tonight.”** `→ evening`

→ commitments

## letters

She opens the second folder.

> **Amanda:** There are invitations, requests from associations and several letters from people who wrote to us during the campaign. I have asked the departments for answers where they can provide them.

1. **Ask her to identify the oldest unanswered requests.** `→ evening`
   ↳ Amanda looks through the receipts clipped to the letters. “I'll check which departments already have a copy before I send another one.”
2. **Ask her to select a few letters for you to read personally.** `→ evening`
   ↳ She takes two from the folder and leaves them by the lamp. “I'll leave the replies with those when they come in.”

## evening

Amanda puts the folders back in her bag.

> **Amanda:** I have something else.

She takes out an envelope containing a photograph from a gathering of former law students. She points to two people standing at the edge of the group.

> **Amanda:** Look at us. I had completely forgotten that hairstyle.

If Lara and Amanda discussed the jacket, Amanda points to it in the photograph. “That's the one I borrowed. I thought it looked better on me until I saw this picture.”

1. **Ask Amanda about the others in the photograph.** `→ photograph`
2. **"We should try to arrange another reunion sometime."** `→ close`
3. **Set the photograph on the table and continue talking.** `→ close`

## photograph

Amanda identifies several of the people, explaining which ones she has kept in touch with and which ones she has not seen for years.

> **Amanda:** I still have Clara's number somewhere. I wonder whether she's living in Katanaí.

→ close

## close

Outside, the lights in the government district are beginning to go out. Amanda collects her things and says goodnight.

1. **End the evening.** `[flag: seen_year_end = true]` `→ END`

The evening records attendance. The calendar advances after its turn's required work is resolved, independently of this optional visit.
