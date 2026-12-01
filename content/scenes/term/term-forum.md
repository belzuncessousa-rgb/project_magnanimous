---
id: term-forum
title: The Question from the Other Lectern
kind: personal
location: capital
chapter: 8
turn: 2
required: false
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped"
portraits: [lucas, solano]
background: president-office
---

## opening

The moderator has put a clock on the table between the lecterns. She asks each candidate to wait for the light before answering. From your place you can see the last row of seats filling while she explains the rules.

> `[if: flag.candidate != 'cp']` **Lucas Belzens:** "This tells an investor when a decision is expected. It doesn't tell an applicant when the office will answer. What are you prepared to publish about that?"

> **Edvar Solano:** "People in Tekoku have heard what their local officials think. They'd like to know what the President is prepared to do, and which office has the authority to do it."

⚙️ Each rival puts the charge recorded for him (`rival.lucas.charge`, `rival.solano.charge`). A scene wrote it when Lara met him during the term (the bench round at 4.1 for Lucas: taxes / seats / count / none); when no scene did, the engine derives it at 8.1 from the larger part of what the term's record gives him (Lucas: arrears / growth / taxes; Solano: sovereignty / neglect / tekoku). The player should recognise an exchange already had. One line each, a question that is also an accusation. No figures. The values `port_case`, `order` and `betrayal` are for scenes still to be written.

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'taxes']` **Lucas Belzens:** "At the table you told my bench the Treasury could not give up its receipts. The states are still waiting for them. Why?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'seats']` **Lucas Belzens:** "You told me you would not redraw the Senate for Ibicuí. Tell Ibicuí why its vote weighs what it weighs."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'count']` **Lucas Belzens:** "You told me the presidential count might have to change. Tell the country whose votes you meant to count for less."

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'arrears']` **Lucas Belzens:** "The Treasury owes its suppliers and has not paid them. Who is paid first, and when?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'growth']` **Lucas Belzens:** "Four years, and the economy stands about where you found it. What did the country get for them?"

> `[if: flag.candidate != 'cp' && flag.rival.lucas.charge == 'port_case']` **Lucas Belzens:** "A senator of your own party was charged over the port contracts. What did you know, and when?"

> `[if: flag.rival.solano.charge == 'sovereignty']` **Edvar Solano:** "You signed what the foreign banks and embassies put in front of you. Which of those papers would you sign again?"

> `[if: flag.rival.solano.charge == 'neglect']` **Edvar Solano:** "There are states where people live worse than four years ago. Name them, and say why."

> `[if: flag.rival.solano.charge == 'order']` **Edvar Solano:** "You sent police to stand around my party's meetings. Tell the people who came why they needed watching."

> `[if: flag.rival.solano.charge == 'betrayal']` **Edvar Solano:** "My party's benches signed a paper with you. I did not. Tell the country what they sold."

⚙️ Answers (election dossier 7.2 item 4). "Correct the error" is offered only when the record contradicts the charge (`record.charge_wrong.<rival>`, engine). The engine counts the answer in the closest state where that rival is the main rival (`forum_answer`, read by applyForumAnswer in src/game/term.ts): a correction counts for her, standing on the programme a little, conceding the point against her there. The existing answers stay as they are.

1. **"Publish how long each approval takes."** `[show if: flag.candidate != 'cp']` `[flag: forum_publication_undertaking = true]`
   ↳ > **Lara Vento:** "Applicants should be able to see when a file arrived and when the office expects to decide it."
2. **"Explain which offices have authority now."** `[flag: forum_authority = stated]`
   ↳ > **Lara Vento:** "The state office can answer questions on the services it runs. A transfer of authority would need to be set out in the measure that authorizes it."
3. **"Enter the existing programme in the record."** `[flag: forum_unchanged = true]` `[flag: forum_answer = programme]`
4. **"Read the responsible offices from the Senate register."** `[show if: flag.mertens_petition_result == 'public_register']` `[flag: forum_authority = register]`
   ↳ > **Lara Vento:** "The district petition has a public reference. I'll read the entries for transport and clinic access. Anyone who was sent elsewhere can cite the office listed here."
5. **"Correct the error in Lucas Belzens's charge."** `[show if: flag.candidate != 'cp' && flag.record.charge_wrong.lucas]` `[flag: forum_answer = correct_lucas]`
   ↳ > **Lara Vento:** "The record says otherwise, and the record is public. I'll read the page."
6. **"Correct the error in Edvar Solano's charge."** `[show if: flag.record.charge_wrong.solano]` `[flag: forum_answer = correct_solano]`
   ↳ > **Lara Vento:** "The record says otherwise, and the record is public. I'll read the page."
7. **"Concede the point and say what changes next term."** `[flag: forum_answer = concede]`
   ↳ > **Lara Vento:** "That is a fair charge. Here is what I would do differently."

The moderator reads your answer back. When the red light goes out, the audience still waits for her to tell them they can stand.

→ END
