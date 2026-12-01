---
id: term-forum
title: The Question from the Other Lectern
kind: personal
location: capital
chapter: 8
turn: 2
required: false
when: "flag.campaign_active && !flag.withdrawn && !flag.campaign_stopped"
portraits: [belzens, solano]
background: president-office
---

⚙️ The forum at 8.2, with the green room before it (draft 2 D "8.2" and D3; nationalism dossier N5 `party-nf-endorsement`). Two beats for the two future presidents. Edvar Solano: the two candidates of the last runoff, alone again before the cameras, as they were four years ago; what he says about his party's benches (`nf_pact`: Daur signed a paper with her, he did not) and, if the two have come to respect each other (`bond.solano >= 2`), one act of restraint: he keeps his harder speakers off Tekoku's platforms (`solano_restraint`, read at the Tekoku stop and in the epilogue; no ballot effect). Lucas Belzens: the charge he made across the table at 4.1, now in person and in public (`rival.lucas.charge`), with one sentence first when they have come to know each other (`bond.lucas >= 2`). NEUTRAL SKELETON: nothing about either man's private life or manner is invented. Personal detail: author and ChatGPT (what the two of them remember of that other night; what Solano does with his hands while he waits). Earlier decisions answered for: every warm or cold choice of D3 (`bond.*`), the bench round (4.1), the Front's terms (6.3), the reading room (7.2). Later: the election-night call (8.3) and one epilogue line each.

## green-room | The Green Room

The studio has one waiting room for the candidates and tonight, by a mistake nobody owns up to, two of you are in it. Lucas Belzens is still in make-up. Edvar Solano is standing by the window with his notes folded in his pocket.

> **Edvar Solano:** "Madam President. The last time we waited in a room like this, they called your name second and you won."

> `[if: flag.solano_reading_room == 'kept']` **Edvar Solano:** "I have not forgotten the reading room. I will not mention it out there. I wanted you to know I had not forgotten."

> `[if: flag.nf_pact]` **Edvar Solano:** "Daur's benches signed a paper with you. They will stand where it says. I did not sign it, and I will say so tonight. Once."

> `[if: flag.fff_endorses == 'solano']` **Edvar Solano:** "The pastors have come to me. I did not ask them. I did not send them away."

1. **Shake his hand and wait for the light** `[flag: forum_green = handshake]` `→ opening`
   ↳ He shakes it. Neither of you sits down.
2. **"Tekoku stays out of tonight. For both of us."** `[show if: !flag.tekoku_external_jurisdiction]` `[flag: forum_green = truce]` `[if: flag.bond.solano >= 2]` `[flag: solano_restraint = true]` `→ opening`
   ↳ > `[if: flag.bond.solano >= 2]` **Edvar Solano:** "I can do better than tonight. Some of my speakers go further than I do. They will find they are not needed in Atiaiaba this month."
   ↳ > `[if: !(flag.bond.solano >= 2)]` **Edvar Solano:** "Tekoku is why I am standing, Madam President. Ask me for something else."
3. **"I intend to beat you on your own ground."** `[flag: forum_green = challenge]` `→ opening`
   ↳ > **Edvar Solano:** "Then we will both have an interesting evening."

## opening

The moderator has put a clock on the table between the lecterns. She asks each candidate to wait for the light before answering. From your place you can see the last row of seats filling while she explains the rules.

> `[if: flag.candidate != 'cp']` **Lucas Belzens:** "This tells an investor when a decision is expected. It doesn't tell an applicant when the office will answer. What are you prepared to publish about that?"

> **Edvar Solano:** "People in Tekoku have heard what their local officials think. They'd like to know what the President is prepared to do, and which office has the authority to do it."

⚙️ Each rival puts the charge recorded for him (`rival.lucas.charge`, `rival.solano.charge`). A scene wrote it when Lara met him during the term (the bench round at 4.1 for Lucas: taxes / seats / count / none); when no scene did, the engine derives it at 8.1 from the larger part of what the term's record gives him (Lucas: arrears / growth / taxes; Solano: sovereignty / neglect / tekoku). The player should recognise an exchange already had. One line each, a question that is also an accusation. No figures. The values `port_case`, `order` and `betrayal` are for scenes still to be written.

> `[if: flag.candidate != 'cp' && flag.bond.lucas >= 2 && flag.rival.lucas.charge && flag.rival.lucas.charge != 'none']` **Lucas Belzens:** "I am going to ask you in public what I asked you in private. You would think less of me if I did not."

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
