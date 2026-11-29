---
id: party-capital-register
title: "The Updated Register"
kind: briefing
location: capital
required: false
when: "flag.cp_wing_record || flag.cp_wing_registered"
background: president-office
portraits: [mertens]
chapter: 6
turn: 1
---

## opening

`[if: flag.cp_wing_registered == 'fff']` The clerk shows the two members' signatures beside the FFF's written acceptance. Both names have moved to the FFF bench.

`[if: flag.cp_wing_registered == 'independent']` The clerk shows two signed notices of independent membership. At the next vote, the clerk will take requests from their new representative.

> `[if: flag.cp_wing_registered]` **Clerk:** "These are the members who signed. The rest are still listed with the Capital Party."

> `[if: flag.cp_wing_registered == 'independent']` **Caio Mertens:** "Has the new group confirmed its position on the text?"

`[if: flag.cp_wing_record == 'stayed']` The two senators are still on the Capital Party register. The bench clerk has kept the growers' proposal on its agenda.

> `[if: flag.cp_agriculture_response == 'signed_proposal']` **Clerk:** "Their signed proposal for a longer growers' transition is on file. It can go before the government under either affiliation."

-> END
