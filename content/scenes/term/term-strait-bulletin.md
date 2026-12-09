---
id: term-strait-bulletin
title: The Passenger Bulletin
kind: briefing
location: capital
required: true
background: president-office
when: "flag.term_ending == 'war'"
portraits: [aroun]
openingCast: [aroun]
---

## opening

⚙️ The ending of the Strait chain (author D8): the war is the last escalation with Mondrath, and it comes only after both earlier steps were answered with force (`strait_outcome == 'standoff'`, `strait_second == 'held'`; content/crises.json `strait_war`). This block is its own epilogue: Celeste Aroun says how it came, in the order Lara decided it, and nobody says what happens next. There is no war in this term; there is the morning it began.

The radio has been on since morning. When Aroun calls she asks you to turn it down. She has the government's statement as it was read on air.

> **Celeste Aroun:** "The government has confirmed a clash in the Strait. The statement gives no account of who fired first. The passenger office is taking calls from families who have heard the broadcast."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "The Chancellery's inspection notice cited our protest about the pilotage fees."

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "The inspection notice said their letter about the pilotage fees had gone unanswered."

> `[if: flag.mondrath_note == 'rebuke']` **Celeste Aroun:** "The notice reproduced our published reply about Tekoku."

> **Celeste Aroun:** "The statement gives the dates. We announced that our ships would refuse inspection. Then the Santa Rita was held. The government's bulletin today confirms that the next convoy went with an escort."

> **Celeste Aroun:** "The Senate’s been called into session. The stations keep asking the election commission for a date. So far they’ve been told to wait."

The port superintendent comes on the radio after the statement. Behind her, someone asks whether the telephone line for passengers is still working.

> **Superintendent:** "Afternoon departures are suspended. Please keep your tickets. The information desk will take your name and a number to call when we have tomorrow's notice. If you're calling about a member of a crew, please give the name of the ship."

⚙️ A second beat, after the bulletin: the address that will not be given. Celeste Aroun has the draft Lara would have read in October.

⚙️ The already-public subset of the epilogue (draft 2 B): only what the country could see on the day. Works that are open, a treaty in force, Tekoku's status, what became of the files. Each line appears only when its fact exists; a term that ended with none of them has none. `record.*` is computed whenever the term ends (src/game/record.ts), so nothing here reads an empty value.

`[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating]` The broadcaster reads the notices for the works that opened in her term. It gives the local office where people can check current hours.

`[if: flag.arenza_charter_in_force && flag.arenza_government == 'leiva']` President Inés Leiva sends a message under the charter in force between Arenza and Kunasai.

`[if: flag.arenza_charter_in_force && flag.arenza_government == 'arguedas']` President Tomás Arguedas sends a message under the charter in force between Arenza and Kunasai.

`[if: flag.arenza_charter_in_force && flag.arenza_government != 'leiva' && flag.arenza_government != 'arguedas']` Arenza's government sends a message under the charter in force between the two countries.

`[if: flag.tekoku_external_jurisdiction == 'independent']` Tekoku's government issues its own passenger notice.

`[if: flag.tekoku_external_jurisdiction == 'union']` Mondrath's passenger office issues a separate notice for Tekoku.

`[if: flag.files_outcome == 'opened']` The archive announces that the reading room will open on Thursday as usual.

`[if: flag.files_outcome == 'compact']` The announcer says the Sugar Bay cemetery is keeping its ordinary opening hours. Families can ask for the burial rows at the municipal office.

`[if: flag.record.cartels == 'both' || flag.record.cartels == 'one']` Justice tells people with notices in the river cases to check their dates with the court clerk.

> **Celeste Aroun:** "I have the draft of your October address on my desk. The stations have taken it off the schedule. They're keeping the time for the next announcement from the port."

→ END
