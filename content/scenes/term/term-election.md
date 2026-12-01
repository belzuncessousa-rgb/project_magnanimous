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

> **Livia Harvan:** "The commission has closed the poll. It will put the official return on the desk when the count is confirmed."

⚙️ One vote per state in force (`pec_electoral_effective`): one line so the player knows what the return will count. Flat.

> `[if: flag.pec_electoral_effective]` **Livia Harvan:** "Tonight the commission counts states, not votes. Each state is one vote, and the candidate with most states is elected."

> `[if: flag.tekoku_external_jurisdiction]` **Livia Harvan:** "The certification covers the states still in Kunasai. Tekoku's federal register closed on the transfer date."

⚙️ The commission counts while the scene is open (`[open: election-count]`: the engine resolves the first round and the return screen opens with one row per state). What follows depends on the return: a second round is announced, or the election is decided tonight and the call comes.

1. **"Wait for the return."** `[open: election-count]` `→ night`

## night | The Return

> `[if: flag.runoff && flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round, and your name is in it."

> `[if: flag.runoff && !flag.runoff_lara]` **Livia Harvan:** "Nobody has a majority. The commission has called a second round. Your name is not in it."

⚙️ The election-night call (author addition D3), for an election decided in the first round (a second round has its own call in `term-runoff`). Whoever lost calls whoever won: the rival calls Lara when she is elected; Lara calls the winner when she is not. A short exchange. Its warmth is gated on `bond.lucas` / `bond.solano` >= 2 (the counters the personal beats of the term will write; absent today, so the plain version plays). NEUTRAL SKELETON: nothing about either man's private life or manner is invented here; the author and ChatGPT supply the personal detail. If he wins, he says he will come for the handover folder himself (warm version only).

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` The telephone rings before the commission has finished reading. The switchboard says it is Lucas Belzens.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && flag.bond.lucas >= 2]` **Lucas Belzens:** "Congratulations, Lara. You earned it. I wanted you to hear that from me before the statement goes out."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas' && !(flag.bond.lucas >= 2)]` **Lucas Belzens:** "Madam President. My party recognises the result. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'lucas']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'lucas']` You ask the switchboard for Lucas Belzens. He comes to the line himself.

> `[if: flag.election_winner == 'lucas']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'lucas' && flag.bond.lucas >= 2]` **Lucas Belzens:** "Thank you for calling yourself. I'll come for the folder in person, if you'll have me."

> `[if: flag.election_winner == 'lucas' && !(flag.bond.lucas >= 2)]` **Lucas Belzens:** "Thank you, Madam President. My office will write to yours about the dates."

`[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` The telephone rings before the commission has finished reading. The switchboard says it is Edvar Solano.

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && flag.bond.solano >= 2]` **Edvar Solano:** "Congratulations, Lara. You earned it. I wanted you to hear that from me before the statement goes out."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano' && !(flag.bond.solano >= 2)]` **Edvar Solano:** "Madam President. My party recognises the result. Congratulations."

> `[if: flag.election_winner == 'lara' && flag.election.runner_up == 'solano']` **Lara Vento:** "Thank you for calling."

`[if: flag.election_winner == 'solano']` You ask the switchboard for Edvar Solano. He comes to the line himself.

> `[if: flag.election_winner == 'solano']` **Lara Vento:** "The commission has certified it. Congratulations. My office will have the handover ready."

> `[if: flag.election_winner == 'solano' && flag.bond.solano >= 2]` **Edvar Solano:** "Thank you for calling yourself. I'll come for the folder in person, if you'll have me."

> `[if: flag.election_winner == 'solano' && !(flag.bond.solano >= 2)]` **Edvar Solano:** "Thank you, Madam President. My office will write to yours about the dates."

→ END
