---
id: party-capital-register
title: "The Updated Register"
kind: briefing
location: capital
required: false
when: "done.party-capital-chairs"
background: president-office
portraits: [mertens]
chapter: 6
turn: 1
---

## opening

`[if: (flag.cp_wing_record == 'fff' || !flag.cp_wing_record && flag.cp_agriculture_response == 'government_position') && flag.fff_cp_offer && seats.cp >= 2] [cp seats -2] [fff seats +2] [flag: cp_wing_registered = fff]` The legislative clerk brings the updated register. Two members signed to join the FFF.

`[if: !flag.cp_wing_registered && (flag.cp_wing_record == 'independent' || !flag.cp_wing_record && flag.cp_agriculture_response == 'government_position') && seats.cp >= 2] [cp seats -2] [independents seats +2] [flag: cp_wing_registered = independent]` The legislative clerk brings the updated register. Two members signed to sit independently. At the next vote, the clerk takes a request from their new representative.

> `[if: flag.cp_wing_registered]` **Clerk:** "These are the members who signed. The rest are still listed with the Capital Party."

> `[if: flag.cp_wing_registered == 'independent']` **Caio Mertens:** "Has the new group confirmed its position on the text?"

`[if: !flag.cp_wing_registered && (flag.cp_wing_record == 'stayed' || !flag.cp_wing_record && flag.cp_agriculture_response == 'full_bench')]` The missing senator comes to the subsequent bench meeting. She asks whether the first item is still the agricultural proposal. The clerk reads the agenda the party approved.

> `[if: !flag.cp_wing_registered && flag.cp_wing_record != 'stayed' && (flag.cp_wing_record || flag.cp_agriculture_response != 'full_bench')]` **Clerk:** "The Capital Party's register is unchanged. No new affiliation has been filed."

-> END
