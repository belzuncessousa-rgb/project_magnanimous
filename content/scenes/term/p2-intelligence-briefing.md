---
id: p2-intelligence-briefing
title: The service Kesht can staff
location: capital
portraits: [kesht, livia, independent_intelligence]
openingCast: [kesht, livia]
chapter: 2
turn: 1
scheduled: true
order: 1
required: true
background: intelligence-office
---

## opening

Kesht sets two thin files on the desk. Livia has brought the service's staffing list, with the vacancies clipped to the back.

> **Livia Harvan:** "Before you look at the budget, Darian wanted you to see what the service can staff."

> **Darian Kesht:** "I have enough people to run one of these teams properly. If I can hire more, we could take on both jobs or go further with the one you choose. I'll still need to know which you'd like us to start with."

`[flag: met.independent_intelligence = true]` Kesht introduces Nuno Sá, the analyst who wrote the summaries. Sá pulls a loose sheet from under the staffing list and lays it between the two files. `[room: independent_intelligence]`

> **Nuno Sá:** "There's one copy of this sheet for both files, Minister. It shows which posts the teams have in common."

Kesht runs his finger down the list. The last name on both teams is the same translator, listed as full time on each.

> **Darian Kesht:** "Which team does she actually work for?"

> **Nuno Sá:** "Whichever gets to her office first."

Livia circles the name on her copy.

→ briefing

## briefing

1. **“What would the foreign team do?”** `[once]` → foreign
2. **“What would the domestic team do?”** `[once]` → domestic
3. **“What would we give up if we cut the service?”** `[once]` → reduction
4. **“Thank you. I'll consider it with the rest of the budget.”** → close

## foreign

Kesht opens the file nearest him and shows you the page Sá put on top.

> **Darian Kesht:** "When a ministry receives a report of pressure from abroad, the foreign team can check it against what other offices know. If the team can establish where it came from, we can advise the ministry how to respond. Sometimes all we'll have is enough to tell them to be careful."

→ briefing

## domestic

> **Darian Kesht:** "The domestic team would look at threats here, including threats to the people who work at the palace. Before it starts, I'd ask you to decide what it can examine and which offices it can report to."

> **Livia Harvan:** "If there's a suspected offence, Justice still has to decide whether it can bring a case. Its work would be separate from the team's report."

Kesht closes the file and leaves it on the desk.

→ briefing

## reduction

> **Darian Kesht:** "I'd have to start by telling the regional offices which requests we could still take. Even then they'd wait longer for an analyst. The work we're required to do by law comes first."

→ briefing

## close

Livia keeps the staffing list for the budget meeting. At the door, Sá asks to see which entry she circled. She shows him the translator's name, and he makes the correction on both summaries. Kesht leaves the files on the table and waits while they go.

→ END
