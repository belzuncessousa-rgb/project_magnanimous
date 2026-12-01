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
