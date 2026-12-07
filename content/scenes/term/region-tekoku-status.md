---
id: region-tekoku-status
title: "A Line on the Map"
kind: briefing
location: tekoku
required: false
when: "(flag.crisis_impasse || flag.crisis_nf_mobilization) && approval@tekoku <= 30"
background: president-office
portraits: []
chapter: 6
turn: 1
---

## opening

The governor brings a photograph taken from the road above the port. A row of trucks is waiting outside the gate. He puts the assembly resolution down next to the photograph and opens it at the page with the vote.

> **Governor:** "We were going to talk about expanding the port. Last night the assembly asked me to bring you its resolution on the state's powers first."

> **Governor:** "I'd like to be able to go home and say which part of it we're actually negotiating."

> `[if: flag.tekoku_joint_board_suspended]` **Governor:** "The assembly withdrew its members from the joint appointments board. At the port the same people are covering the hours the vacancies were meant to fill. The assembly asked me to find out what it would take to transfer those powers."

> `[if: flag.tekoku_representation_answer == 'hearing']` **Governor:** "The assembly kept its members on the joint board after your office gave us a hearing date. I can take proposals to the committee. The hearing itself left the board's authority where it was."

The last page of the resolution has two signatures. One belongs to the chair of the port committee. The other you have to ask about.

> **Governor:** "The woman who supervises the passenger desk. She asked to sign. Half her staff have family in other Kunasaian states. When someone at the assembly mentions a border, people ring the passenger office to ask if they'll need new papers to visit."

> **Lara:** "What have you told them so far?"

> **Governor:** "That the rules are the same this morning. Whatever we agree to discuss, their passengers still travel under those rules."

1. **"Negotiate powers and funding inside the federation."** `[flag: tekoku_status_talks = powers]`
   ↳ The governor marks the provisions on revenue and appointments. He will ask the assembly for authority to negotiate within the federation and bring you its terms.
2. **"Address the port and services with the existing powers."** `[flag: tekoku_status_talks = services]`
   ↳ > **Governor:** "I'll ask the port and registry offices what they can do with the authority they have today. The assembly will keep its resolution on the order paper."
3. **"Reject the demand."** `[flag: tekoku_status_talks = rejected]`
   ↳ The governor puts the written response with the resolution. He asks for a second copy for the staff at the passenger office.
4. **"Ask what a negotiated separation would require."** `[show if: approval@tekoku <= 20 && (stability@tekoku <= 70 || flag.tekoku_joint_board_suspended)]` `[flag: tekoku_status_talks = separation]`
   ↳ > **Governor:** "I'll ask the assembly what terms it would consider and what it would have to vote on. The port and pensions offices will have to show how they would keep working. I'll bring you those papers before anyone is asked to agree to a transition."
