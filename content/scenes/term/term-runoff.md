---
id: term-runoff
title: "Between Rounds"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
when: "flag.runoff"
order: 2
background: president-office
portraits: []
chapter: 8
turn: 3
follows: term-election   # merged by meeting (revision, December 2026): the second round follows the count without a return to the map
---

## opening

The broadcast cuts to the qualifying names. The campaign aide waits until the presenter repeats them.

> `[if: flag.runoff_lara]` **Campaign aide:** "The commission will publish the next date tonight. If you want to speak, the stations will ask before morning."

> `[if: !flag.runoff_lara]` **Livia Harvan:** "The commission will send both qualifying names to the printers. I've asked the transition staff to keep the handover ready for either result."

`[if: flag.runoff_lara && flag.candidate == 'cp']` Lucas puts his first-round return beside yours. The names printed together on the Capital Party ticket will go back to the printers on one line.

⚙️ The first round explained, state by state (election dossier 7.2 item 5). `election.leader.<region>` and `election.reason.<region>` are written by the count: the reason is the largest single term in Lara's margin there (fit, home, col, approval, project, local, growth, coalition, national, scandal, campaign, rival, foreign). One line per state: who carried it, and whether it was the record. Then one line for a reason that ran through several states. No figures. Tone: Livia reading the return aloud, quickly.

> **Livia Harvan:** "The first round, state by state."

> `[if: flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí voted for what changed there."

> `[if: flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí stayed with you."

> `[if: flag.election.leader.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí stayed with Lucas."

> `[if: flag.election.leader.ibicui == 'pm']` **Livia Harvan:** "Ibicuí stayed with the Movement."

> `[if: flag.election.leader.ibicui == 'solano']` **Livia Harvan:** "Ibicuí went to Solano."

> `[if: flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna voted for what changed there."

> `[if: flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna stayed with you."

> `[if: flag.election.leader.mognagna == 'lucas']` **Livia Harvan:** "Mognagna stayed with Lucas."

> `[if: flag.election.leader.mognagna == 'pm']` **Livia Harvan:** "Mognagna stayed with the Movement."

> `[if: flag.election.leader.mognagna == 'solano']` **Livia Harvan:** "Mognagna went to Solano."

> `[if: flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku voted for what changed there."

> `[if: flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku stayed with you."

> `[if: flag.election.leader.tekoku == 'lucas']` **Livia Harvan:** "Tekoku stayed with Lucas."

> `[if: flag.election.leader.tekoku == 'pm']` **Livia Harvan:** "Tekoku stayed with the Movement."

> `[if: flag.election.leader.tekoku == 'solano']` **Livia Harvan:** "Tekoku went to Solano."

> `[if: flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira voted for what changed there."

> `[if: flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira stayed with you."

> `[if: flag.election.leader.tapira == 'lucas']` **Livia Harvan:** "Tapira stayed with Lucas."

> `[if: flag.election.leader.tapira == 'pm']` **Livia Harvan:** "Tapira stayed with the Movement."

> `[if: flag.election.leader.tapira == 'solano']` **Livia Harvan:** "Tapira went to Solano."

> `[if: flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira voted for what changed there."

> `[if: flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira stayed with you."

> `[if: flag.election.leader.ibira == 'lucas']` **Livia Harvan:** "Ibira stayed with Lucas."

> `[if: flag.election.leader.ibira == 'pm']` **Livia Harvan:** "Ibira stayed with the Movement."

> `[if: flag.election.leader.ibira == 'solano']` **Livia Harvan:** "Ibira went to Solano."

⚙️ Why a state was lost in the first round (election review round 2, T29): the same lines as on the night of the count, one per reason that decided a state she did not carry.

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'fit') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'fit') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'fit') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'fit') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'fit'))]` **Livia Harvan:** "We lost votes over the programme, too. People read through it and couldn't find much that would help them where they lived."

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'home') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'home') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'home') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'home') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'home'))]` **Livia Harvan:** "We were a long way behind in parts of the country when you took office. We never quite made up the difference."

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'col') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'col') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'col') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'col') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'col'))]` **Livia Harvan:** "People who were worse off than they were four years ago told us that was why they voted against us."

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'approval') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'approval') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'approval') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'approval') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'approval'))]` **Livia Harvan:** "By the time the campaign started, some people had stopped believing what we told them. I don't think we won many of them back."

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cp']` **Livia Harvan:** "We thought more of the Movement's voters would follow you to the Capital Party."

> `[if: flag.runoff_lara && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cv']` **Livia Harvan:** "We lost some of the centre when you went over to the Vanguard. I think that cost us a state."

> `[if: flag.runoff_lara && (flag.election.reason.ibicui == 'scandal' || flag.election.reason.mognagna == 'scandal' || flag.election.reason.tekoku == 'scandal' || flag.election.reason.tapira == 'scandal' || flag.election.reason.ibira == 'scandal')]` **Livia Harvan:** "People who'd changed their vote kept bringing up the hearing. I think that cost us ground."

> `[if: flag.runoff_lara && (flag.election.reason.ibicui == 'foreign' || flag.election.reason.mognagna == 'foreign' || flag.election.reason.tekoku == 'foreign' || flag.election.reason.tapira == 'foreign' || flag.election.reason.ibira == 'foreign')]` **Livia Harvan:** "Solano made up ground talking about those foreign agreements. I think we underestimated how much that worried people."

> `[if: flag.runoff_lara && (flag.election.reason.ibicui == 'rival' || flag.election.reason.mognagna == 'rival' || flag.election.reason.tekoku == 'rival' || flag.election.reason.tapira == 'rival' || flag.election.reason.ibira == 'rival')]` **Livia Harvan:** "Some of the people who voted against us were happy enough with your record. They just liked the other candidate better."

> `[if: flag.runoff_lara && flag.candidate == 'cp' && (flag.election.reason.ibicui == 'movement' || flag.election.reason.mognagna == 'movement' || flag.election.reason.tekoku == 'movement' || flag.election.reason.tapira == 'movement' || flag.election.reason.ibira == 'movement')]` **Livia Harvan:** "The Movement held on to people who liked the tax law and the constitutional changes. That's what its organisers are telling us."

⚙️ "Stand on the programme" now counts (it was read by nothing): the engine adds it in the two states where the first round was closest (`election.closest.<region>`; resolveRunoff in src/game/term.ts). The aide names them so the choice is informed. "Make no further appearances" gives that up. Tone: practical.

> `[if: flag.runoff_lara && flag.election.closest.ibicui]` **Campaign aide:** "Ibicuí was close. A statement on the programme is read there first."

> `[if: flag.runoff_lara && flag.election.closest.mognagna]` **Campaign aide:** "Mognagna was close. A statement on the programme is read there first."

> `[if: flag.runoff_lara && flag.election.closest.tekoku]` **Campaign aide:** "Tekoku was close. A statement on the programme is read there first."

> `[if: flag.runoff_lara && flag.election.closest.tapira]` **Campaign aide:** "Tapira was close. A statement on the programme is read there first."

> `[if: flag.runoff_lara && flag.election.closest.ibira]` **Campaign aide:** "Ibira was close. A statement on the programme is read there first."

1. **"Stand on the programme we've already published."** `[show if: flag.runoff_lara && !flag.campaign_stopped]` `[flag: runoff_statement = programme]` `→ count`
   ↳ > **Campaign aide:** "I'll send the same programme back to the closest states with your statement on the front."
2. **"Make no further appearances."** `[show if: flag.runoff_lara]` `[flag: campaign_stopped = true]` `→ count`
   ↳ > **Campaign aide:** "Your name stays on the ballot."
3. **"Ask the transition office to prepare for the result."** `[show if: !flag.runoff_lara]` `→ count`
   ↳ The transition clerk asks the commission where to collect the return. The campaign aide leaves the palace diary with the clerk.
4. **"Read the first-round return."** `[once]` `[open: election-result]` `→ opening`

## count | The Second Return

⚙️ The second round is counted while the scene is open (`[open: election-count]`), so the night can end with the call.

> **Livia Harvan:** "The polls have closed. I’ll leave the first count here so you can see where the votes moved when the new figures come in."

1. **"Wait for the second return."** `[open: election-count]` `→ night`

## night | The Call

⚙️ The second count explained, state by state, before the telephone rings (draft 1, 8.3). The count rewrote `election.leader.<region>` and `election.reason.<region>` for the second round. When Lara was not in it there are no reasons of hers to read, only who carried each state. No figures.

> **Livia Harvan:** "The second round, state by state."

> `[if: flag.election.leader.ibicui == 'lara' && (flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí voted for what changed there."

> `[if: flag.election.leader.ibicui == 'lara' && !(flag.election.reason.ibicui == 'col' || flag.election.reason.ibicui == 'approval' || flag.election.reason.ibicui == 'project' || flag.election.reason.ibicui == 'local')]` **Livia Harvan:** "Ibicuí stayed with you."

> `[if: flag.election.leader.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí went to Lucas."

> `[if: flag.election.leader.ibicui == 'pm']` **Livia Harvan:** "Ibicuí went to the Movement."

> `[if: flag.election.leader.ibicui == 'solano']` **Livia Harvan:** "Ibicuí went to Solano."

> `[if: flag.election.leader.mognagna == 'lara' && (flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna voted for what changed there."

> `[if: flag.election.leader.mognagna == 'lara' && !(flag.election.reason.mognagna == 'col' || flag.election.reason.mognagna == 'approval' || flag.election.reason.mognagna == 'project' || flag.election.reason.mognagna == 'local')]` **Livia Harvan:** "Mognagna stayed with you."

> `[if: flag.election.leader.mognagna == 'lucas']` **Livia Harvan:** "Mognagna went to Lucas."

> `[if: flag.election.leader.mognagna == 'pm']` **Livia Harvan:** "Mognagna went to the Movement."

> `[if: flag.election.leader.mognagna == 'solano']` **Livia Harvan:** "Mognagna went to Solano."

> `[if: flag.election.leader.tekoku == 'lara' && (flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku voted for what changed there."

> `[if: flag.election.leader.tekoku == 'lara' && !(flag.election.reason.tekoku == 'col' || flag.election.reason.tekoku == 'approval' || flag.election.reason.tekoku == 'project' || flag.election.reason.tekoku == 'local')]` **Livia Harvan:** "Tekoku stayed with you."

> `[if: flag.election.leader.tekoku == 'lucas']` **Livia Harvan:** "Tekoku went to Lucas."

> `[if: flag.election.leader.tekoku == 'pm']` **Livia Harvan:** "Tekoku went to the Movement."

> `[if: flag.election.leader.tekoku == 'solano']` **Livia Harvan:** "Tekoku went to Solano."

> `[if: flag.election.leader.tapira == 'lara' && (flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira voted for what changed there."

> `[if: flag.election.leader.tapira == 'lara' && !(flag.election.reason.tapira == 'col' || flag.election.reason.tapira == 'approval' || flag.election.reason.tapira == 'project' || flag.election.reason.tapira == 'local')]` **Livia Harvan:** "Tapira stayed with you."

> `[if: flag.election.leader.tapira == 'lucas']` **Livia Harvan:** "Tapira went to Lucas."

> `[if: flag.election.leader.tapira == 'pm']` **Livia Harvan:** "Tapira went to the Movement."

> `[if: flag.election.leader.tapira == 'solano']` **Livia Harvan:** "Tapira went to Solano."

> `[if: flag.election.leader.ibira == 'lara' && (flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira voted for what changed there."

> `[if: flag.election.leader.ibira == 'lara' && !(flag.election.reason.ibira == 'col' || flag.election.reason.ibira == 'approval' || flag.election.reason.ibira == 'project' || flag.election.reason.ibira == 'local')]` **Livia Harvan:** "Ibira stayed with you."

> `[if: flag.election.leader.ibira == 'lucas']` **Livia Harvan:** "Ibira went to Lucas."

> `[if: flag.election.leader.ibira == 'pm']` **Livia Harvan:** "Ibira went to the Movement."

> `[if: flag.election.leader.ibira == 'solano']` **Livia Harvan:** "Ibira went to Solano."

> `[if: flag.runoff_lara && flag.candidate && (flag.election.reason.ibicui == 'scandal' || flag.election.reason.mognagna == 'scandal' || flag.election.reason.tekoku == 'scandal' || flag.election.reason.tapira == 'scandal' || flag.election.reason.ibira == 'scandal')]` **Livia Harvan:** "People who'd changed their vote kept bringing up the hearing. I think that cost us ground."

> `[if: flag.runoff_lara && flag.candidate && (flag.election.reason.ibicui == 'foreign' || flag.election.reason.mognagna == 'foreign' || flag.election.reason.tekoku == 'foreign' || flag.election.reason.tapira == 'foreign' || flag.election.reason.ibira == 'foreign')]` **Livia Harvan:** "Solano made up ground talking about those foreign agreements. I think we underestimated how much that worried people."

> `[if: flag.runoff_lara && flag.candidate && (flag.election.reason.ibicui == 'rival' || flag.election.reason.mognagna == 'rival' || flag.election.reason.tekoku == 'rival' || flag.election.reason.tapira == 'rival' || flag.election.reason.ibira == 'rival')]` **Livia Harvan:** "Some of the people who voted against us were happy enough with your record. They just liked the other candidate better."

> `[if: flag.runoff_lara && flag.candidate == 'cp' && (flag.election.reason.ibicui == 'movement' || flag.election.reason.mognagna == 'movement' || flag.election.reason.tekoku == 'movement' || flag.election.reason.tapira == 'movement' || flag.election.reason.ibira == 'movement')]` **Livia Harvan:** "The Movement held on to people who liked the tax law and the constitutional changes. That's what its organisers are telling us."

⚙️ Why a state was lost (election review round 2, T29): until now only a state she carried had a sentence. One line per reason that decided a state she did NOT carry (`election.reason.<region>` where `election.leader.<region>` is not hers): the programme (`fit`), a state that was never hers (`home`), living conditions (`col`), approval, and on another party's ticket the part of the fit that the ticket changed (`ticket`). No figures. No line for arrears: there is no arrears term at the ballot (author's decision D9).

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'fit') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'fit') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'fit') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'fit') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'fit'))]` **Livia Harvan:** "We lost votes over the programme, too. People read through it and couldn't find much that would help them where they lived."

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'home') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'home') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'home') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'home') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'home'))]` **Livia Harvan:** "We were a long way behind in parts of the country when you took office. We never quite made up the difference."

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'col') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'col') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'col') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'col') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'col'))]` **Livia Harvan:** "People who were worse off than they were four years ago told us that was why they voted against us."

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'approval') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'approval') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'approval') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'approval') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'approval'))]` **Livia Harvan:** "By the time the campaign started, some people had stopped believing what we told them. I don't think we won many of them back."

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cp']` **Livia Harvan:** "We thought more of the Movement's voters would follow you to the Capital Party."

> `[if: flag.runoff_lara && flag.candidate && ((flag.election.leader.ibicui != 'lara' && flag.election.reason.ibicui == 'ticket') || (flag.election.leader.mognagna != 'lara' && flag.election.reason.mognagna == 'ticket') || (flag.election.leader.tekoku != 'lara' && flag.election.reason.tekoku == 'ticket') || (flag.election.leader.tapira != 'lara' && flag.election.reason.tapira == 'ticket') || (flag.election.leader.ibira != 'lara' && flag.election.reason.ibira == 'ticket')) && flag.candidate == 'cv']` **Livia Harvan:** "We lost some of the centre when you went over to the Vanguard. I think that cost us a state."

> `[if: flag.runoff_lara && flag.candidate && (flag.election.reason.ibicui == 'campaign' || flag.election.reason.mognagna == 'campaign' || flag.election.reason.tekoku == 'campaign' || flag.election.reason.tapira == 'campaign' || flag.election.reason.ibira == 'campaign')]` **Livia Harvan:** "There's one state I doubt we'd have won if you hadn't gone there in person."

`[if: flag.return_pending]` `→ END`

⚙️ The election-night call (author addition D3), after the second round. Whoever lost calls whoever won: the rival calls Lara when she is elected; Lara calls the winner when she is not. A short exchange. Its warmth is gated on `bond.lucas` / `bond.solano` >= 2 (the counters the personal beats of the term will write; absent today, so the plain version plays). NEUTRAL SKELETON: nothing about either man's private life or manner is invented here; the author and ChatGPT supply the personal detail. If he wins, he comes for the handover folder himself: he says so on the telephone only in the warm version, and the visit is the last image of `term-epilogue` in both.

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` The switchboard puts Lucas Belzens through. The second return is still warm from the printer.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Congratulations, Lara. You earned it. I spent the whole week talking to people who were still making up their minds. Quite a few of them told me they’d already had a visit from you."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Madam President. My party recognises the result. I've asked our office to issue its statement from the second return. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "You won. Congratulations. My office will release the figures. Please take my home number off your list."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'lucas']` You ask the switchboard for Lucas Belzens. He comes to the line himself.

> `[if: flag.election_winner == 'lucas']` **Lara Vento:** "I have the second return. Congratulations. I'll have the handover ready."

> `[if: flag.election_winner == 'lucas' && flag.bond.lucas >= 2 && !flag.lucas_breach]` **Lucas Belzens:** "Thank you, Lara. I’ll come over myself. Do you think you could spare me an hour when I do? There’s something I’ve been meaning to ask you. What was that first morning in the office like?"

> `[if: flag.election_winner == 'lucas' && !(flag.bond.lucas >= 2) && !flag.lucas_breach]` **Lucas Belzens:** "Thank you, Madam President. My office will write to yours for the dates and a list of anything due before the transfer."

> `[if: flag.election_winner == 'lucas' && flag.lucas_breach]` **Lucas Belzens:** "Thank you. Send the list to the party office. I'd like both our secretaries there for the transfer."

⚙️ The call on a Capital Party run (author's decision, 1 December 2026): the other end of the line can be the Movement's candidate (`pm`), Pelan Avros while he leads the bench, otherwise the bench's new leader. Plain and short; there is no bond counter for him.

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm']` The second return is on your desk when the switchboard calls from the Movement's campaign office.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Madam President. The Movement recognises the result. Its bench is sitting together in the morning. You have my number."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "Madam President. The Movement recognises the result. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'pm']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'pm']` You ask the switchboard for the Movement's candidate. The call is put through at once.

> `[if: flag.election_winner == 'pm']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'pm' && !flag.avros_charged && flag.avros_outcome != 3]` **Pelan Avros:** "Thank you, Madam President. I know where the office is. Tell the clerk I'll come when the diary says I should."

> `[if: flag.election_winner == 'pm' && (flag.avros_charged || flag.avros_outcome == 3)]` **Movement bench leader:** "Thank you, Madam President. My office will write to yours about the dates."

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` Edvar Solano calls after the second return. The switchboard has to try his line twice. You hear him ask someone to move a chair away from the door.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Lara, congratulations. You earned it. I’ve got a hall full of people waiting for me to come out and tell them we lost. I wanted to ring you first."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Madam President. My party recognises the result. There are people still waiting to hear it from me. I'll give it to them as the commission gave it to us."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && flag.solano_breach]` **Edvar Solano:** "You've won, Madam President. I'll tell my people myself. Please leave this conversation out of your speech."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'solano']` You ask the switchboard for Edvar Solano. A member of his staff asks you to wait while she fetches him from the hall.

> `[if: flag.election_winner == 'solano']` **Lara Vento:** "Your name is on the second return. Congratulations. I'll have the handover ready."

> `[if: flag.election_winner == 'solano' && flag.bond.solano >= 2 && !flag.solano_breach]` **Edvar Solano:** "Thank you, Lara. I'll come for the folder myself. I'd like to sit down with you before I bring the others in. Tell me when there's a room free."

> `[if: flag.election_winner == 'solano' && !(flag.bond.solano >= 2) && !flag.solano_breach]` **Edvar Solano:** "Thank you, Madam President. My office will write to yours. We'll follow the commission's timetable for the transfer."

> `[if: flag.election_winner == 'solano' && flag.solano_breach]` **Edvar Solano:** "Thank you, Madam President. We'll meet at the transfer. I have nothing to discuss in private."

→ END
