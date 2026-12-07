---
id: term-election
title: "The First Count"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 1
background: president-office
portraits: []
chapter: 8
turn: 3
when: "flag.candidate && !flag.withdrawn"
---

## opening

> **Livia Harvan:** "The poll is closed. The broadcasters have their estimates. The commission will send its own return when it finishes checking the count."

⚙️ One vote per state in force (`pec_electoral_effective`): one line so the player knows what the return will count. Flat.

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "Tonight the commission counts states, not votes. Each state is one vote, and the candidate with most states is elected."

> `[if: flag.tekoku_external_jurisdiction]` **Livia Harvan:** "The certification covers the states still in Kunasai. Tekoku's federal register closed on the transfer date."

⚙️ On a Capital Party run Lucas Belzens, her running mate, waits for the return in her office (author's decision, 1 December 2026). One line, coloured by `bond.lucas`. NEUTRAL SKELETON; personal detail: author and ChatGPT.

`[if: flag.candidate == 'cp']` Lucas Belzens has come to wait for the return with you. He has brought his own copy of the state lists.

> `[if: flag.candidate == 'cp' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Whatever the commission reads out, I do not regret the second line."

> `[if: flag.candidate == 'cp' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "My people have sent their last estimates. I told the party office I'd wait here with you for the return. They'll come to us for a statement once we have it."

> `[if: flag.candidate == 'cp' && flag.lucas_breach]` **Lucas Belzens:** "Our people have two statements ready. I'll read mine downstairs."

⚙️ The commission counts while the scene is open (`[open: election-count]`: the engine resolves the first round and the return screen opens with one row per state). What follows depends on the return: a second round is announced, or the election is decided tonight and the call comes.

1. **"Wait for the return."** `[open: election-count]` `→ night`

## night | The Return

⚙️ The parties left without a chair answer (author, 2 December 2026; src/game/cabinet.ts). One line from the leader of each party whose support was withdrawn when the list closed (`cabinet_deal.<party> == 'none'`) or that was betrayed in public after it (`cabinet_betrayed.<party>`, the late faces of `term-final-address`). They move nothing here: the opinion and the withdrawn support were written when it happened.

> `[if: flag.cabinet_betrayed.cv]` **Ziara Keln:** "My conference read your new list in a newspaper, Madam President. Whatever the count says tonight, it signed one page and you are governing on another."

> `[if: flag.cabinet_deal.cv == 'none' && !flag.cabinet_betrayed.cv]` **Ziara Keln:** "My conference asked for a chair and read a list without one, Madam President. Its speakers left your platforms the same day."

> `[if: flag.cabinet_deal.opp == 'none' || flag.cabinet_betrayed.opp]` **Odel Harvan:** "You promised my party a ministry and gave it to another name. I have closed the diary, Madam President."

> `[if: flag.cabinet_deal.nf == 'none' || flag.cabinet_betrayed.nf]` **Henrick Daur:** "My benches asked for one chair and were given none. The paper I initialled no longer binds them."

> `[if: flag.cabinet_deal.fff == 'none' || flag.cabinet_betrayed.fff]` **Kerner Muul:** "The conference asked for a chair and was given none. It read another name from its pulpits. I am sorry it came to that."

> `[if: flag.cabinet_deal.ca == 'none' || flag.cabinet_betrayed.ca]` **Roan Telves:** "The Alliance stood on your platform and found itself outside your cabinet. I withdrew our letter. You were told what we read for."

> `[if: flag.cabinet_deal.cp == 'none' || flag.cabinet_betrayed.cp]` **Vando Trembolo:** "My bench campaigned for a ticket that had no chair for it. It stopped campaigning before the end."

> `[if: flag.cabinet_deal.pm == 'none' || flag.cabinet_betrayed.pm]` **Bench clerk:** "The Movement's delegates asked for one chair in their own government and were given none. They are watching the count with their arms folded."

> `[if: flag.runoff && flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round, and your name is in it."

> `[if: flag.runoff && !flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round. Your name is not in it."

⚙️ The count explained, state by state, when the election is decided tonight (draft 1, 8.3; election dossier 7.2 item 5). The same flags the second round reads: `election.leader.<region>` and `election.reason.<region>` (the largest single term in her margin there). One line per state, then one for a reason that ran through several. No figures. A second round has its own explanation in `term-runoff`.

> `[if: !flag.runoff && flag.election_winner]` **Livia Harvan:** "It is decided tonight. State by state."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí stayed with you."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí went to Lucas."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'pm']` **Livia Harvan:** "Ibicuí stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'solano']` **Livia Harvan:** "Ibicuí went to Solano."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna stayed with you."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lucas']` **Livia Harvan:** "Mognagna went to Lucas."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'pm']` **Livia Harvan:** "Mognagna stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'solano']` **Livia Harvan:** "Mognagna went to Solano."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku stayed with you."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lucas']` **Livia Harvan:** "Tekoku went to Lucas."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'pm']` **Livia Harvan:** "Tekoku stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'solano']` **Livia Harvan:** "Tekoku went to Solano."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira stayed with you."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lucas']` **Livia Harvan:** "Tapira went to Lucas."

> `[if: !flag.runoff && flag.election.leader.tapira == 'pm']` **Livia Harvan:** "Tapira stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.tapira == 'solano']` **Livia Harvan:** "Tapira went to Solano."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira stayed with you."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lucas']` **Livia Harvan:** "Ibira went to Lucas."

> `[if: !flag.runoff && flag.election.leader.ibira == 'pm']` **Livia Harvan:** "Ibira stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.ibira == 'solano']` **Livia Harvan:** "Ibira went to Solano."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'scandal' || flag.election.reason.mognagna == 'scandal' || flag.election.reason.tekoku == 'scandal' || flag.election.reason.tapira == 'scandal' || flag.election.reason.ibira == 'scandal')]` **Livia Harvan:** "Where you lost ground, the hearing is what people named."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'foreign' || flag.election.reason.mognagna == 'foreign' || flag.election.reason.tekoku == 'foreign' || flag.election.reason.tapira == 'foreign' || flag.election.reason.ibira == 'foreign')]` **Livia Harvan:** "Where Solano gained, it was the foreign papers he talked about."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'rival' || flag.election.reason.mognagna == 'rival' || flag.election.reason.tekoku == 'rival' || flag.election.reason.tapira == 'rival' || flag.election.reason.ibira == 'rival')]` **Livia Harvan:** "Where the other side gained, it was their own standing, not your record."

> `[if: !flag.runoff && flag.candidate == 'cp' && (flag.election.reason.ibicui == 'movement' || flag.election.reason.mognagna == 'movement' || flag.election.reason.tekoku == 'movement' || flag.election.reason.tapira == 'movement' || flag.election.reason.ibira == 'movement')]` **Livia Harvan:** "Where the Movement held, its people named the tax law and the clauses."

⚙️ Why a state was lost (election review round 2, T29): until now only a state she carried had a sentence. One line per reason that decided a state she did NOT carry (`election.reason.<region>` where `election.leader.<region>` is not hers): the programme (`fit`), a state that was never hers (`home`), living conditions (`col`), approval, and on another party's ticket the part of the fit that the ticket changed (`ticket`). No figures. No line for arrears: there is no arrears term at the ballot (author's decision D9).

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'fit') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'fit') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'fit') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'fit') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'fit'))]` **Livia Harvan:** "Where you lost on the programme itself, the state did not see itself in it."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'home') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'home') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'home') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'home') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'home'))]` **Livia Harvan:** "Some of what you lost was never ours, and four years did not change that."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'col') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'col') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'col') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'col') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'col'))]` **Livia Harvan:** "Where living conditions fell, that is what people voted on."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'approval') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'approval') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'approval') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'approval') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'approval'))]` **Livia Harvan:** "Where people had stopped believing the government, the campaign did not reach them."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cp']` **Livia Harvan:** "Where the Movement's people left you, they did not follow you to the Capital Party."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cv']` **Livia Harvan:** "Where you lost the middle of the country, it did not follow you to the Vanguard."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'campaign' || flag.election.reason.mognagna == 'campaign' || flag.election.reason.tekoku == 'campaign' || flag.election.reason.tapira == 'campaign' || flag.election.reason.ibira == 'campaign')]` **Livia Harvan:** "And in one state the campaign visit decided it."

> `[if: !flag.runoff && flag.pec_electoral_effective]` **Livia Harvan:** "Each of those is one vote. That is the whole count."

⚙️ The election-night call (author addition D3), for an election decided in the first round (a second round has its own call in `term-runoff`). Whoever lost calls whoever won: the rival calls Lara when she is elected; Lara calls the winner when she is not. A short exchange. Its warmth is gated on `bond.lucas` / `bond.solano` >= 2 (the counters the personal beats of the term will write; absent today, so the plain version plays). NEUTRAL SKELETON: nothing about either man's private life or manner is invented here; the author and ChatGPT supply the personal detail. If he wins, he comes for the handover folder himself: he says so on the telephone only in the warm version, and the visit is the last image of `term-epilogue` in both.

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` The switchboard puts Lucas Belzens through as a clerk sets down the certified return.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Congratulations, Lara. You earned it. My people brought me another projection just now. I put it down and asked for your number."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Madam President. My party recognises the result. The return is clear. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "You won. Congratulations. My office will release the figures. Please take my home number off your list."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'lucas']` You ask the switchboard for Lucas Belzens. He comes to the line himself.

> `[if: flag.election_winner == 'lucas']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Thank you for calling yourself. I'll come for the folder in person, if you'll have me. Put a mark by anything that needs an answer in my first week. I'd like to hear it from you."

> `[if: flag.election_winner == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Thank you, Madam President. My office will write to yours for the handover date and the list of decisions that fall due first."

> `[if: flag.election_winner == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "Thank you. Send the list to the party office. I'd like both our secretaries there for the transfer."

⚙️ The call on a Capital Party run (author's decision, 1 December 2026): the other end of the line can be the Movement's candidate (`pm`), Pelan Avros while he leads the bench, otherwise the bench's new leader. Plain and short; there is no bond counter for him.

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm']` The commission's return names your ticket. The switchboard puts the Movement's candidate through from its campaign office.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Madam President. The Movement recognises the result. You will want its bench in the morning. Telephone me then."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "Madam President. The Movement recognises the result. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'pm']` You ask the switchboard for the Movement's candidate. The call is put through at once.

> `[if: flag.election_winner == 'pm']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Thank you, Madam President. I know where the office is."

> `[if: flag.election_winner == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "Thank you, Madam President. My office will write to yours about the dates."

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` The switchboard says Edvar Solano is on the line. A voice at his end is asking whether to open the doors. Solano asks them to wait.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Lara. You earned it. They're waiting for me in the hall. I wanted to tell you myself before I go out and tell them."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Madam President. My party recognises the result. I'll say that to the people waiting outside. Good evening."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && flag.solano_breach]` **Edvar Solano:** "You've won, Madam President. I'll tell my people myself. Please leave this conversation out of your speech."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'solano']` You ask the switchboard for Edvar Solano. Before he speaks, you hear a door shut at his end.

> `[if: flag.election_winner == 'solano']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Thank you, Lara. I'll come for the folder myself. Let me know when the hall is empty. We can talk before anyone has to stand for a photograph."

> `[if: flag.election_winner == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Thank you, Madam President. My office will write to yours. We'll keep to the published transfer date."

> `[if: flag.election_winner == 'solano' && flag.solano_breach]` **Edvar Solano:** "Thank you, Madam President. We'll meet at the transfer. I have nothing to discuss in private."

→ END
