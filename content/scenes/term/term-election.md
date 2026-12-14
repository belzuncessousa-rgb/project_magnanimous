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
portraits: [belzens]
openingCast: []
chapter: 8
turn: 3
when: "flag.candidate && !flag.withdrawn && (!flag.campaign_petition || done.term-rival-ticket)"
---

## opening

The broadcaster has been calling the result imminent for long enough that the coffee has cooled. Someone has pencilled the stations down the edge of a newspaper. Two of them are quoting each other.

> **Lara Vento:** "Which one is the commission listening to?"

> **Livia Harvan:** "They've got people counting in rooms where they won't even let you bring in a radio. When their figure comes through they'll call us here."

> `[if: flag.double_revision]` **Caio Mertens:** "The morning papers printed your two lists side by side. Every minister who kept his job rang me to make sure."

> `[if: flag.disowned_lead == 'rios']` **Livia Harvan:** "Rios was still answering questions at the depot when they told him you'd given the job to Aral. He left his microphone on."

> `[if: flag.disowned_lead == 'vilar']` **Livia Harvan:** "The court reporters wanted Vilar's comment on her replacement. She told them to ask the woman who'd offered her the job."

> `[if: flag.nara_exit]` **Livia Harvan:** "They've asked for the name of the new Education nominee again. I told them we were a bit occupied."

> `[if: flag.cabinet.education.name == 'nara' && !flag.rival_dead]` **Livia Harvan:** "Nara's asked me for the result in one particular polling station. Apparently her aunt's standing for the school board."

1. **Turn the radio up when they go back to the polling station.**
   ↳ You can hear chairs scraping and someone asking after a missing coat. Then the studio takes over again.
2. **Ask for a minute of quiet.**
   ↳ Livia reaches over and turns the knob. For a moment all you can hear is the lift travelling between floors.

## waiting

⚙️ One vote per state in force (`pec_electoral_effective`): one line so the player knows what the return will count. Flat.

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "Remember, each state gets one vote this time. Whoever carries the most states wins."

> `[if: flag.tekoku_external_jurisdiction]` **Livia Harvan:** "The certification covers the states still in Kunasai. Tekoku's federal register closed on the transfer date."

⚙️ On a Capital Party run Lucas Belzens, her running mate, waits for the return in her office (author's decision, 1 December 2026). One line, coloured by `bond.lucas`. NEUTRAL SKELETON; personal detail: author and ChatGPT.

`[if: flag.candidate == 'cp']` Lucas Belzens has come to wait for the return with you. He has brought his own copy of the state lists. `[room: belzens]`

> `[if: flag.candidate == 'cp' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "My people keep asking how I feel about seeing my name under yours on the ballot. Well, Lara, I'd do it again. I thought I should tell you that before we hear the result."

> `[if: flag.candidate == 'cp' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "My people have sent their last estimates. I told the party office I'd wait here with you for the return. They'll come to us for a statement once we have it."

> `[if: flag.candidate == 'cp' && flag.lucas_breach]` **Lucas Belzens:** "Our people have two statements ready. I'll read mine downstairs."

⚙️ The commission counts while the scene is open (`[open: election-count]`: the engine resolves the first round and the return screen opens with one row per state). What follows depends on the return: a second round is announced, or the election is decided tonight and the call comes.

1. **"Wait for the return."** `[open: election-count]` `→ night`

## night | The Return

⚙️ The parties left without a chair answer (author, 2 December 2026; src/game/cabinet.ts). One line from the leader of each party whose support was withdrawn when the list closed (`cabinet_deal.<party> == 'none'`) or that was betrayed in public after it (`cabinet_betrayed.<party>`, the late faces of `term-final-address`). They move nothing here: the opinion and the withdrawn support were written when it happened.

> `[if: flag.cabinet_betrayed.cv]` **Ziara Keln:** "My conference read your new list in a newspaper, Madam President. Try explaining to my delegates why the cabinet on that page is different from the one we agreed to."

> `[if: flag.cabinet_deal.cv == 'none' && !flag.cabinet_betrayed.cv]` **Ziara Keln:** "Do you know how long my delegates spent looking for our ministry on that list? We pulled our speakers off your platforms the day you published it."

> `[if: flag.cabinet_deal.opp == 'none' || flag.cabinet_betrayed.opp]` **Odel Harvan:** "You promised my party a ministry and gave it to another name on the list. I'm afraid I won't be keeping any more dates free for you, Madam President."

> `[if: flag.cabinet_deal.nf == 'none' || flag.cabinet_betrayed.nf]` **Henrick Daur:** "We asked you for one ministry. You couldn't find us a place, so I told my senators they're free to disregard the agreement I signed."

> `[if: flag.cabinet_deal.fff == 'none' || flag.cabinet_betrayed.fff]` **Kerner Muul:** "We'd asked for one place in your cabinet. When it was clear we weren't getting it, the pastors endorsed someone else. I'm sorry it came to that."

> `[if: flag.cabinet_deal.ca == 'none' || flag.cabinet_betrayed.ca]` **Roan Telves:** "I stood up at your meetings and asked people to vote for you. Then you left the Alliance out of your cabinet. You knew why I withdrew that letter."

> `[if: flag.cabinet_deal.cp == 'none' || flag.cabinet_betrayed.cp]` **Vando Trembolo:** "My people stopped campaigning for you the day they found out there was no place for us in your cabinet."

> `[if: flag.cabinet_deal.pm == 'none' || flag.cabinet_betrayed.pm]` **Bench clerk:** "The Movement asked for one ministry in its own government. I wish you could see your delegates here now. Most of them are watching the count with their arms folded."

> `[if: flag.runoff && flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round, and your name is in it."

> `[if: flag.runoff && !flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round. Your name is not in it."

⚙️ The count explained, state by state, when the election is decided tonight (draft 1, 8.3; election dossier 7.2 item 5). The same flags the second round reads: `election.leader.<region>` and `election.reason.<region>` (the largest single term in her margin there). One line per state, then one for a reason that ran through several. No figures. A second round has its own explanation in `term-runoff`.

> `[if: !flag.runoff && flag.election_winner]` **Livia Harvan:** "They've finished the count. Let's go through it state by state."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí stayed with you."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí went to Lucas."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'vando']` **Livia Harvan:** "Ibicuí went to Trembolo."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'pm']` **Livia Harvan:** "Ibicuí stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'solano']` **Livia Harvan:** "Ibicuí went to Solano."

> `[if: !flag.runoff && flag.election.leader.ibicui == 'daur']` **Livia Harvan:** "Ibicuí went to Daur."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna stayed with you."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'lucas']` **Livia Harvan:** "Mognagna went to Lucas."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'vando']` **Livia Harvan:** "Mognagna went to Trembolo."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'pm']` **Livia Harvan:** "Mognagna stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'solano']` **Livia Harvan:** "Mognagna went to Solano."

> `[if: !flag.runoff && flag.election.leader.mognagna == 'daur']` **Livia Harvan:** "Mognagna went to Daur."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku stayed with you."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'lucas']` **Livia Harvan:** "Tekoku went to Lucas."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'vando']` **Livia Harvan:** "Tekoku went to Trembolo."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'pm']` **Livia Harvan:** "Tekoku stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'solano']` **Livia Harvan:** "Tekoku went to Solano."

> `[if: !flag.runoff && flag.election.leader.tekoku == 'daur']` **Livia Harvan:** "Tekoku went to Daur."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira stayed with you."

> `[if: !flag.runoff && flag.election.leader.tapira == 'lucas']` **Livia Harvan:** "Tapira went to Lucas."

> `[if: !flag.runoff && flag.election.leader.tapira == 'vando']` **Livia Harvan:** "Tapira went to Trembolo."

> `[if: !flag.runoff && flag.election.leader.tapira == 'pm']` **Livia Harvan:** "Tapira stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.tapira == 'solano']` **Livia Harvan:** "Tapira went to Solano."

> `[if: !flag.runoff && flag.election.leader.tapira == 'daur']` **Livia Harvan:** "Tapira went to Daur."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira voted for what changed there."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira stayed with you."

> `[if: !flag.runoff && flag.election.leader.ibira == 'lucas']` **Livia Harvan:** "Ibira went to Lucas."

> `[if: !flag.runoff && flag.election.leader.ibira == 'vando']` **Livia Harvan:** "Ibira went to Trembolo."

> `[if: !flag.runoff && flag.election.leader.ibira == 'pm']` **Livia Harvan:** "Ibira stayed with the Movement."

> `[if: !flag.runoff && flag.election.leader.ibira == 'solano']` **Livia Harvan:** "Ibira went to Solano."

> `[if: !flag.runoff && flag.election.leader.ibira == 'daur']` **Livia Harvan:** "Ibira went to Daur."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'scandal' || flag.election.reason.mognagna == 'scandal' || flag.election.reason.tekoku == 'scandal' || flag.election.reason.tapira == 'scandal' || flag.election.reason.ibira == 'scandal')]` **Livia Harvan:** "People who'd changed their vote kept bringing up the hearing. I think that cost us ground."

> `[if: flag.rival_dead == 'solano' && !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'foreign' || flag.election.reason.mognagna == 'foreign' || flag.election.reason.tekoku == 'foreign' || flag.election.reason.tapira == 'foreign' || flag.election.reason.ibira == 'foreign')]` **Livia Harvan:** "Daur spent half his airtime on the foreign agreements. Look at the districts where the Front gained votes."
> `[if: flag.rival_dead != 'solano' && !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'foreign' || flag.election.reason.mognagna == 'foreign' || flag.election.reason.tekoku == 'foreign' || flag.election.reason.tapira == 'foreign' || flag.election.reason.ibira == 'foreign')]` **Livia Harvan:** "Solano made up ground talking about those foreign agreements. I think we underestimated how much that worried people."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'rival' || flag.election.reason.mognagna == 'rival' || flag.election.reason.tekoku == 'rival' || flag.election.reason.tapira == 'rival' || flag.election.reason.ibira == 'rival')]` **Livia Harvan:** "Some of the people who voted against us were happy enough with your record. They just liked the other candidate better."

> `[if: !flag.runoff && flag.candidate == 'cp' && (flag.election.reason.ibicui == 'movement' || flag.election.reason.mognagna == 'movement' || flag.election.reason.tekoku == 'movement' || flag.election.reason.tapira == 'movement' || flag.election.reason.ibira == 'movement')]` **Livia Harvan:** "The Movement held on to people who liked the tax law and the constitutional changes. That's what its organisers are telling us."

⚙️ Why a state was lost (election review round 2, T29): until now only a state she carried had a sentence. One line per reason that decided a state she did NOT carry (`election.reason.<region>` where `election.leader.<region>` is not hers): the programme (`fit`), a state that was never hers (`home`), living conditions (`col`), approval, and on another party's ticket the part of the fit that the ticket changed (`ticket`). No figures. No line for arrears: there is no arrears term at the ballot (author's decision D9).

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'fit') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'fit') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'fit') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'fit') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'fit'))]` **Livia Harvan:** "We lost votes over the programme, too. People read through it and couldn't find much that would help them where they lived."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'home') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'home') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'home') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'home') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'home'))]` **Livia Harvan:** "We were a long way behind in parts of the country when you took office. We never quite made up the difference."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'col') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'col') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'col') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'col') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'col'))]` **Livia Harvan:** "People who were worse off than they were four years ago told us that was why they voted against us."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'approval') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'approval') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'approval') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'approval') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'approval'))]` **Livia Harvan:** "By the time the campaign started, some people had stopped believing what we told them. I don't think we won many of them back."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cp']` **Livia Harvan:** "We thought more of the Movement's voters would follow you to the Capital Party."

> `[if: !flag.runoff && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cv']` **Livia Harvan:** "We lost some of the centre when you went over to the Vanguard. I think that cost us a state."

> `[if: !flag.runoff && flag.candidate && (flag.election.reason.ibicui == 'campaign' || flag.election.reason.mognagna == 'campaign' || flag.election.reason.tekoku == 'campaign' || flag.election.reason.tapira == 'campaign' || flag.election.reason.ibira == 'campaign')]` **Livia Harvan:** "There's one state where I think your visit made all the difference."

> `[if: !flag.runoff && flag.pec_electoral_effective]` **Livia Harvan:** "One vote apiece. That's the final count."

`[if: flag.return_pending]` `→ END`

> `[if: flag.election_winner == 'vando']` **Lara Vento:** "Senator Trembolo, congratulations. The transition staff are ready for you."

> `[if: flag.election_winner == 'vando']` **Vando Trembolo:** "I'll send the names this afternoon. I have to make a call to Lucas's family before the press comes in."

> `[if: flag.election_winner == 'daur']` **Henrick Daur:** "Madam President, they tell me you've been waiting. I wanted Atiaiaba to hear it from me first."

> `[if: flag.election_winner == 'daur']` **Lara Vento:** "Congratulations, Senator. The transition office will call you."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'vando']` **Vando Trembolo:** "You have the votes. My bench will see you at the inquiry."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'daur']` **Henrick Daur:** "You've won the presidency. I'll take my place at the head of the Front's bench again on Monday."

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
