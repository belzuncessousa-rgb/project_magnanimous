---
id: party-tabernacle-visit
title: "The Promised Visit"
kind: briefing
location: capital
required: false
when: "turn == 2 && flag.promised_tabernacle_visit && !flag.tabernacle_visit_status"
background: president-office
portraits: []
chapter: 4
turn: 2
---

## opening

Pastor Ezequiel has confirmed this Sunday's service time in a note to your office. The service is due to begin in a few minutes. A volunteer near the entrance is carrying a tray of cups to the hall. She moves aside to let you through. Pastor Ezequiel meets you at the end of the aisle.

> **Pastor Ezequiel:** "I'm glad you could come. We haven't put anything on the programme. You can sit wherever you'd like."

He takes a seat near the back. People continue talking while the last chairs are moved into place.

1. **"I'll stay for the service."** `-> service`
2. **"I can't stay today. I'll come another Sunday."** `[flag: tabernacle_visit_status = 1]` `-> reschedule`
3. **"I've changed my mind. Please tell my mother I won't attend."** `[flag: tabernacle_visit_status = 3]` `[flag: promised_tabernacle_visit = false]` `-> withdraw`

## service

The service begins when the volunteer returns from the hall and closes the door. Afterward, Ezequiel thanks Lara for coming. He asks whether she would like to stay for tea in the hall.

1. **"I'll stay for tea."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `-> end`
   ? The volunteer pours a cup and asks whether you take sugar. Ezequiel introduces you to two people who helped organize the service. They speak about the community meals and the price of cooking gas.
2. **"Thank you for having me. I should get back to the office."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `-> end`
   ? > **Pastor Ezequiel:** "Of course. You can come back another Sunday if you like."

## reschedule

> **Pastor Ezequiel:** "Of course. I'll check which Sunday is convenient."

-> end

## withdraw

> **Pastor Ezequiel:** "I'll let her know. You can explain it yourself when you speak."

## end

-> END
