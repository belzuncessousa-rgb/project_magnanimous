---
id: party-civic-midterm
title: "The Midterm Submissions Record"
kind: briefing
location: capital
required: false
when: "done.party-civic-agenda"
background: president-office
portraits: [livia]
chapter: 5
turn: 1
---

## opening

Livia puts the council's schedule beside the registry returns.

> `[if: flag.civic_pilot_operating]` **Livia Harvan:** "The transport pilot is in operation. The clerk has a speaking list and a place to receive written evidence. These are the meetings where the procedure was used."

> `[if: flag.civic_right_in_force]` **Livia Harvan:** "The act is in force. The first commencement notice tells people which decisions must wait until the clerk has entered their written submissions."

> `[if: flag.civic_rules_published]` **Livia Harvan:** "The council put the application rules on the notice board. The chair's existing discretion still applies."

> `[if: !flag.civic_right_in_force && !flag.civic_pilot_operating && !flag.civic_rules_published]` **Livia Harvan:** "The council is still using its standing procedure. The registry has no change in force to report."

-> END
