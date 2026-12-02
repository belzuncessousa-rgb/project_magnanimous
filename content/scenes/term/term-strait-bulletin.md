---
id: term-strait-bulletin
title: The Passenger Bulletin
kind: briefing
location: capital
required: true
background: president-office
when: "flag.term_ending == 'war'"
---

## opening

⚙️ The ending of the Strait chain (author D8): the war is the last escalation with Mondrath, and it comes only after both earlier steps were answered with force (`strait_outcome == 'standoff'`, `strait_second == 'held'`; content/crises.json `strait_war`). This block is its own epilogue: Celeste Aroun says how it came, in the order Lara decided it, and nobody says what happens next. There is no war in this term; there is the morning it began.

The telephone is the naval staff's line. It is not Voss. It is Celeste Aroun, and she is reading from a sheet.

> **Celeste Aroun:** "The convoy reached the narrows at first light. A frigate did not move aside. The escort did not stop. I have two reports of who fired first and I believe neither."

> `[if: flag.mondrath_reply == 2]` **Celeste Aroun:** "It began with a letter about pilotage fees, and a protest we sent because we expected to be consulted."

> `[if: flag.mondrath_reply == 0]` **Celeste Aroun:** "It began with a letter about pilotage fees that nobody in this building answered."

> `[if: flag.mondrath_note == 'rebuke']` **Celeste Aroun:** "Then a sentence about Tekoku, and your answer to it in the newspapers."

> **Celeste Aroun:** "Then an inspection we said no ship would submit to, and a freighter that did. Then the escort. Each time there was another paper I could have carried, and each time I was told to carry this one."

> **Celeste Aroun:** "Their chargé stopped answering at nine. The Senate has been called for noon. The election commission has asked whether there is still a date."

The port superintendent comes on the radio after the statement. Behind her, someone asks whether the telephone line for passengers is still working.

> **Superintendent:** "The afternoon departures on this route are suspended. Please keep your tickets. The information desk will stay open until we have instructions about tomorrow."

⚙️ A second beat, after the bulletin: the address that will not be given. Celeste Aroun has the draft Lara would have read in October.

⚙️ The already-public subset of the epilogue (draft 2 B): only what the country could see on the day. Works that are open, a treaty in force, Tekoku's status, what became of the files. Each line appears only when its fact exists; a term that ended with none of them has none. `record.*` is computed whenever the term ends (src/game/record.ts), so nothing here reads an empty value.

`[if: flag.project1_operating || flag.project2_operating]` The bulletin lists the works that opened in her term and says they will keep their timetables.

`[if: flag.arenza_charter_in_force]` Arenza's president sends a message under the charter the two countries exchanged this year.

`[if: flag.tekoku_external_jurisdiction]` Tekoku's own authorities issue a separate statement.

`[if: flag.files_outcome == 'opened']` The archive announces that the reading room will open on Thursday as usual.

`[if: flag.files_outcome == 'compact']` At Sugar Bay somebody leaves flowers on the row the compact named.

`[if: flag.record.cartels == 'both' || flag.record.cartels == 'one']` The Justice ministry says the trials on the river cases keep their dates.

> **Celeste Aroun:** "The last note we sent Mondrath was confirmed received at four. There has been no answer. I have the draft of your October address on my desk. Nobody will ask for it now."

→ END
