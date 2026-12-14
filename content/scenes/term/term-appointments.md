---
id: term-appointments
title: "The Acting Appointments"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 6
turn: 2
when: "flag.political_service && !flag.service_closed"
background: president-office
portraits: [kesht, salgado, keln, mertens]
---

## opening

Mertens brings the Senate's questions about the Office for Political Affairs. Someone has stapled a second sheet over the first.

> **Caio Mertens:** "The OPP wanted the names of the district officers. They've amended the question. They'd like to know who can dismiss one."

> `[if: flag.quay_voice == 'commission']` **Renata Salgado:** "The answer matters to the three delegates waiting to go back to their jobs on the dock committee."

> `[if: flag.quay_voice == 'ballot' && flag.quay_ratified]` **Renata Salgado:** "The crews voted. We've had five Saturdays without a single appeal. Why do we still need this office?"

> `[if: flag.political_service == 'presidency']` **Darian Kesht:** "You've got thirty-one acting appointments. Two district works boards, one in Tapira and one in Mognagna, have stopped meeting while they wait for a signature."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "Our senators rather like coming to you for a job. The OPP used to have a say in those appointments. You can hear the difference every time I go in to count a vote."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "Our district conference wants the right to replace anyone on our list. They've brought me a motion to make that a condition of supporting your government."

> `[if: flag.political_service == 'vanguard']` **Caio Mertens:** "They'd have a say in every appointment our own senators spent two years negotiating. Several of them intend to vote accordingly."

→ answer

## answer

1. **"End the office. Restore the elected representatives and keep any pay guarantee."** `[flag: service_closed = true]` `[flag: service_renewal = dissolved]` `[flag: path_hold += 1]` `→ dissolved`
2. **"Justice can hear appeals. Keep the present officers until the election."** `[flag: service_renewal = appeals]` `→ appeal`
3. **"Every district appointment comes to me. The boards can wait."** `[show if: flag.political_service == 'presidency']` `[flag: service_renewal = bound]` `[flag: path_harden += 1]` `[+1 STRUCT]` `→ bound`
4. **"Accept the conference's terms. Give the Vanguard the appointments."** `[show if: flag.political_service == 'vanguard']` `[flag: service_renewal = bound]` `[flag: path_harden += 1]` `[+1 STRUCT]` `→ bound`

## appeal

> **Renata Salgado:** "I'll book the first sitting. Senator Irene Valadares has already asked to speak for the applicants."

→ END

## dissolved

> **Darian Kesht:** "I'll put the staff back on their ministry assignments. Justice can take the outstanding appeals."

> `[if: flag.quay_voice == 'commission']` **Caio Mertens:** "The Saturday contract will have to go back to the docks for a vote. I'll tell the operators to take it off the schedule."

→ END

## bound

> **Caio Mertens:** "Irene Valadares has asked for the floor on Monday. She's standing for chair of the independents. Six months ago I was the only one who ever stayed to hear her speak."

> **Lara Vento:** "And now?"

> **Caio Mertens:** "The OPP has given her its speaking time."

→ END
