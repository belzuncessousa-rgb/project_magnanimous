---
id: term-memorial
title: The Transfer Notice
kind: briefing
location: capital
required: true
background: president-office
when: "flag.term_ending == 'fatal'"
---

## opening

> **Spokesperson:** "President Lara Vento died this afternoon. We have informed her family. The office of the constitutional successor will issue a separate statement about the transfer of authority."

Later, the broadcaster reads the name of the constitutional successor and the time of the swearing-in. The public-service bulletin follows with the offices confirmed to be open in the morning.

⚙️ The already-public subset of the epilogue (draft 2 B): only what the country could see on the day. Works that are open, a treaty in force, Tekoku's status, what became of the files. Each line appears only when its fact exists; a term that ended with none of them has none. `record.*` is computed whenever the term ends (src/game/record.ts), so nothing here reads an empty value.

`[if: flag.project1_operating || flag.project2_operating]` The bulletin lists the works that opened in her term and says they will keep their timetables.

`[if: flag.arenza_charter_in_force]` Arenza's president sends a message under the charter the two countries exchanged this year.

`[if: flag.tekoku_external_jurisdiction]` Tekoku's own authorities issue a separate statement.

`[if: flag.files_outcome == 'opened']` The archive announces that the reading room will open on Thursday as usual.

`[if: flag.files_outcome == 'compact']` At Sugar Bay somebody leaves flowers on the row the compact named.

`[if: flag.record.cartels == 'both' || flag.record.cartels == 'one']` The Justice ministry says the trials on the river cases keep their dates.

`[if: flag.celia_died]` Her father receives the flag. Her mother's place beside him is empty; she died in the third year of the term.

`[if: flag.amanda_status == 'witness' || flag.amanda_status == 'shield']` Amanda Troes gives the archive nothing that day. Her notebooks stay in her bag.

`[if: flag.late_family_visit == true]` The family arranges a service. The usher puts a second stack of programmes beside the door when more people arrive.

`[if: flag.late_family_visit == true && done.p3-year-end]` Amanda sits with the former staff, near the aisle. She keeps the programme folded in her hands through the service.

→ END
