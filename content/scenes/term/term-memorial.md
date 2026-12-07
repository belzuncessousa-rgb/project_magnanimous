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

Later, the broadcaster reads the name of the constitutional successor and the time of the swearing-in from a separate sheet. The public-service bulletin follows. It gives the telephone numbers for the offices confirmed to be open in the morning.

⚙️ The already-public subset of the epilogue (draft 2 B): only what the country could see on the day. Works that are open, a treaty in force, Tekoku's status, what became of the files. Each line appears only when its fact exists; a term that ended with none of them has none. `record.*` is computed whenever the term ends (src/game/record.ts), so nothing here reads an empty value.

`[if: flag.project1_operating || flag.project2_operating || flag.project3_operating || flag.project4_operating || flag.project.1 == 'operating' || flag.project.2 == 'operating' || flag.project.3 == 'operating' || flag.project.4 == 'operating' || flag.project.5 == 'operating' || flag.project.6 == 'operating']` The bulletin lists the works that opened in her term and directs listeners to the offices that publish their current hours.

`[if: flag.arenza_charter_in_force]` Arenza's president sends a message under the charter in force between the two countries.

`[if: flag.tekoku_external_jurisdiction == 'independent']` Tekoku's government issues a separate statement.

`[if: flag.tekoku_external_jurisdiction == 'union']` Mondrath's statement is read out at the offices in Tekoku.

`[if: flag.files_outcome == 'opened']` The archive's public notice says the reading room will open on Thursday. It gives the number to ring about the registers available there.

`[if: flag.archive_military_registers_open && flag.files_outcome != 'opened']` The archive lists the military registers already available to the public and gives the hours of the reading room.

`[if: flag.files_outcome == 'compact']` At Sugar Bay somebody leaves flowers on the row the compact named.

`[if: flag.record.cartels == 'both' || flag.record.cartels == 'one']` Justice gives the court clerk's number for people with notices in the river cases.

`[if: flag.celia_died]` Her sister holds the programme while her father takes the flag with both hands.

`[if: flag.amanda_status == 'witness' || flag.amanda_status == 'shield']` Amanda Troes gives the archivist the reference for the office diary. The public notice goes in the archive's copy of the record.

`[if: flag.late_family_visit == true]` The family arranges a service. The usher puts a second stack of programmes beside the door when more people arrive.

`[if: flag.late_family_visit == true && !flag.celia_died]` Celia asks the usher for one more programme to take home to Ivone.

`[if: flag.late_family_visit == true && done.p3-year-end]` Amanda sits near the aisle with people she knows from the palace. She keeps the programme folded in her hands through the service.

→ END
