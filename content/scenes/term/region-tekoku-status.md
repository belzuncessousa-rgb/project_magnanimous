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

The governor brings a photograph of the port taken from the road above it. A row of trucks is waiting outside the gate.

> **Governor:** “We were going to talk about the expansion. The assembly voted last night to ask you for something else first.”

He places the resolution beside the photograph.

> **Governor:** “I'd like to be able to go home and say which part of it we're actually negotiating.”

> `[if: flag.tekoku_joint_board_suspended]` **Governor:** "The assembly withdrew its members from the joint appointments board. The port is covering the same hours from a smaller rota. The assembly has given me authority to ask what a transfer would take."

> `[if: flag.tekoku_representation_answer == 'hearing']` **Governor:** "The assembly held its members on the joint board after your office gave us a date. I can bring back terms for the committee to consider."

The last page of the resolution has two signatures. One belongs to the chair of the port committee. The other you have to ask about.

> **Governor:** "The woman who supervises the passenger desk. She asked to sign. Half her staff have family on the other side. If the assembly starts talking about a border, they're the ones people ring."

> **Lara:** "What have you told them so far?"

> **Governor:** "That the rules are the same this morning. I want to be able to tell them what we're asking you to change."

1. **"Negotiate powers and funding inside the federation."** `[flag: tekoku_status_talks = powers]`
   ↳ The governor marks the relevant provisions and asks the assembly for a negotiating mandate.
2. **"Address the port and services with the existing powers."** `[flag: tekoku_status_talks = services]`
   ↳ The governor agrees to consult on the projects. The assembly keeps its resolution on the order paper.
3. **"Reject the demand."** `[flag: tekoku_status_talks = rejected]`
   ↳ The delegation leaves with the written response.
4. **"Ask what a negotiated separation would require."** `[show if: approval@tekoku <= 20 && (stability@tekoku <= 70 || flag.tekoku_joint_board_suspended)]` `[flag: tekoku_status_talks = separation]`
   ↳ > **Governor:** "I'll ask the assembly to vote on a transition text. The port and pensions offices will have to show how they would keep working."
