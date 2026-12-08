---
id: party-tabernacle-rescheduled
title: "Another Sunday"
kind: briefing
location: vila-tamarin
required: false
when: "flag.promised_tabernacle_visit && flag.tabernacle_visit_status == 1"
background: president-office
portraits: []
chapter: 5
turn: 1
---

## opening

Pastor Ezequiel sent a new service time after you asked for another Sunday. On the stairs above the furniture warehouse, a volunteer is carrying a tray of empty cups into the hall. She sees you waiting and calls Ezequiel over.

> **Pastor Ezequiel:** "Your mother asked me to leave you a chair near the back. The service is about to start. If you'd like to sit with us, I'll show you where."

A man at the back moves his coat to make room. Ezequiel waits with you in the aisle.

1. **"I'll stay for the service."** `-> service`
2. **"I can't stay today. I'll come another Sunday."** `[flag: tabernacle_visit_status = 3]` `[flag: promised_tabernacle_visit = false]` `[celia loyalty -1]` `-> reschedule`
3. **"I've changed my mind. Please tell my mother I won't attend."** `[flag: tabernacle_visit_status = 3]` `[flag: promised_tabernacle_visit = false]` `-> withdraw`

## service

You take the chair by the aisle. When the first hymn starts, the man beside you holds the book between you and turns the page at the end of each verse. After the service he stays to stack the chairs. Ezequiel comes to ask if you have time for tea.

1. **"I'll stay for tea."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `-> end`
   ↳ The volunteer asks whether you take sugar. While she pours, Ezequiel introduces you to two people who helped organise the service. One asks if you can hold her cup while she checks her bag for the keys to the kitchen.
2. **"Thank you for having me. I should get back to the office."** `[flag: tabernacle_visit_status = 2]` `[flag: promised_tabernacle_visit = false]` `-> end`
   ↳ > **Pastor Ezequiel:** "Of course. I'll tell your mother you made it."

## reschedule

> **Pastor Ezequiel:** "I'll tell your mother you had to go. Next time just ring me on the morning, will you? We can always find another chair."

He lifts the spare chair and takes it to the end of the row for someone standing by the door.

-> end

## withdraw

> **Pastor Ezequiel:** "I'll tell her. She'll want to hear from you herself when you have time."

## end

-> END
