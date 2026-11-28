---
id: region-ibira-visitors
title: "The Route Through the Forest"
kind: briefing
location: ibira
required: false
when: "(flag.project1_operating == 5 || flag.project2_operating == 5) && flag.ibira_landing == 'excluded'"
background: president-office
portraits: []
chapter: 7
turn: 2
---

## opening

At the municipal hall, the tourism officer has put two maps on the table. The first marks a cultural centre and the dates local groups have already offered to host visitors. The second marks a river landing, a fishing area and a trail to the falls. A third sheet lists the places where the route crosses territory covered by existing protections.

> **Tourism officer:** “We could start with the centre and the guides. The falls route needs a boat schedule, someone to keep the landing open, and a way to turn people back if the trail is unsafe.”

> **Guide:** “The visitors don't have to come every day. We need to know who sets the dates and who gets paid when a group arrives.”

A recognized representative points to the third map. “That crossing is not included in the visit you described to us. We have not agreed to it.” The tourism officer marks the line for removal until there is a consultation and an agreement.

The tourism officer shows you the hall's booking sheet. The groups on it have agreed to the first two dates. Staff have walked the public route from the working town landing with the guides. The hall and access road can be staffed for the agreed hours.

1. **"Fund the cultural programme and let local participants set the calendar."** `[cost: 8 FC]` `[flag: ibira_tourism = cultural]`
   ? > **Tourism officer:** "I will ask each group to confirm its dates before we publish them."
2. **"Bring me the combined plan."** `[flag: ibira_tourism = estimate]`
   ? > **Tourism officer:** "We will make it clear what each part costs on its own."
3. **"Leave the money for other priorities."** `[flag: ibira_tourism = declined]`
   ? > **Tourism officer:** "I will tell the groups there is no new programme this season."
4. **"Cost a managed route that stays outside the protected crossing."** `[flag: ibira_tourism = route_estimate]`
   ? The guide marks a turn-back point. The representative asks to see the survey before any boat is booked.
