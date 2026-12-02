---
id: institution-kesht-referral
title: What Can Go in the Referral
kind: briefing
location: capital
required: false
when: "done.p2-kesht && flag.informants && flag.informants != 4"
background: intelligence-office
portraits: [kesht, salgado]
chapter: 4
turn: 1
---

⚙️ The list of 2.1 a year later (cartels and corruption dossiers). Kesht has files and patience; Salgado has a department and a conscience, and learns here what was kept from her. Earlier decision answered for: what Lara did with the three names (`informants` 1 arrested, 2 left in place and used, 3 moved quietly), by the two people who had to live with it. The list had two Red Tree names (a federal police officer on the upper Ibira, a clerk at Justice in Ibira) and one contact of the Blue Piranhas (a deputy director at the Port Authority of Katanaí); Kesht names the Piranhas here, because the port man is a different organisation and a different problem. If Salgado has resigned (the Avros crisis, outcome 3) the acting minister sits in her chair.
⚙️ Decisions: what goes to Justice (`kesht_review_action` = review / outstanding / close; read by the security cabinet's reckoning at 6.1 and the case lists at 7.2). Two side items, each only on its route. The port deputy under the OPP's director (`port_appointed == 'opp'` and the arrests): Mertens has asked for a quiet transfer of the director; `port_director_moved` / `port_director_kept` are read by the Ledger's question (7.1) and by the port table. Kesht's private file on Avros's calls (`initiative.domestic_monitoring`): taking it writes `kesht_avros_file` and one count of corruption; it lets her discipline the bench after the Avros crisis (`term-bench-after-avros`) and is an exhibit if a case opens. Compass: taking a file gathered on her own bench leader +1 STRUCT; refusing it and closing that line of work -1 STRUCT; the referral choices move nothing.

## opening

Kesht places an envelope beside the Justice folder. Nobody moves it. The cover sheet is turned toward you.

> **Darian Kesht:** "That envelope is still being held under the custodian's rules. Justice can keep the cover sheet and ask for the copies the office can lawfully send."

> **Darian Kesht:** "Two of the three names were the Red Tree's, on the river. The third was never theirs. The deputy at the Port Authority of Katanaí is paid by the Blue Piranhas, for containers, not for information. It is a separate file and I have kept it separate."

> `[if: flag.informants == 1 && !flag.salgado_resigned]` **Renata Salgado:** "Justice can record what followed the arrests. Any further action goes through the receiving office."

> `[if: flag.informants == 1 && flag.salgado_resigned]` **Acting Justice Minister:** "Justice can record what followed the arrests. Any further action goes through the receiving office."

> `[if: flag.informants == 2]` **Darian Kesht:** "The assignment is still running. I can send Justice an account of the records we've been allowed to examine."

> `[if: flag.informants == 2 && !flag.salgado_resigned]` **Renata Salgado:** "One of those records is a clerk in my own ministry. I learned his name this morning, from this cover sheet."

> `[if: flag.informants == 3 && !flag.salgado_resigned]` **Renata Salgado:** "The transfer changed who can touch the files now. It didn't establish what happened before then."

> `[if: flag.informants == 3 && flag.salgado_resigned]` **Acting Justice Minister:** "The transfer changed who can touch the files now. It didn't establish what happened before then."

1. **"Ask Justice to review the material it can receive."** `[flag: kesht_review_action = review]`
   ↳ `[if: !flag.salgado_resigned]` > **Renata Salgado:** "I'll obtain a registry number. The receiving office will decide if the papers warrant a case."
   ↳ `[if: flag.salgado_resigned]` > **Acting Justice Minister:** "I'll obtain a registry number. The receiving office will decide if the papers warrant a case."
2. **"Record what's missing and keep the request open."** `[flag: kesht_review_action = outstanding]`
   ↳ Kesht marks the outstanding request on the cover sheet.
3. **"Close the executive review."** `[flag: kesht_review_action = close]`
   ↳ `[if: !flag.salgado_resigned]` > **Renata Salgado:** "I'll record your decision. Any office that already holds evidence will still have its own file."
   ↳ `[if: flag.salgado_resigned]` > **Acting Justice Minister:** "I'll record your decision. Any office that already holds evidence will still have its own file."

## port-director

`[if: !(flag.port_appointed == 'opp' && flag.informants == 1)]` `→ avros-file`

⚙️ The Piranhas' man was arrested and he was the deputy of the director the OPP nominated (the port appointment of 2.1). He has implicated nobody. Mertens, who collects for the coalition, has asked that the director be moved quietly before anyone asks. Keeping him is defending an appointment on the record; moving him is admitting the question. Read by the Ledger's call (7.1) and the port table.

> **Darian Kesht:** "The arrested deputy served under the director Odel's party nominated. He has named nobody. The Vice-President asked me to tell you he would like the director moved to another post before a newspaper asks."

1. **"The director stays. Nothing has been shown against him."** `[flag: port_director_kept = true]` `[opp opinion +1]`
   ↳ > **Darian Kesht:** "Then the question stays with him. I'll note that you were told."
2. **"Move him, quietly, to a post without containers."** `[flag: port_director_moved = true]` `[opp opinion -1]` `[mertens loyalty +1]`
   ↳ > **Darian Kesht:** "The Vice-President will be relieved. Odel will ask what he is owed for it."

## avros-file

`[if: !flag.initiative.domestic_monitoring || flag.crisis_avros]` `→ END`

⚙️ Only when the domestic monitoring programme was funded and the Avros case has not yet broken. Kesht stays behind and offers what his service heard on the calls of Lara's own bench leader. He offers it as protection. It is the hardening road: a president who keeps files on her allies.

Kesht waits until the Justice folder has left the room.

> **Darian Kesht:** "The monitoring you funded hears things it was not pointed at. Senator Avros speaks to contractors on an open line. I have kept a private note of it. It is not evidence and it is not Justice's. It is yours if you want it."

1. **"Leave it in your safe. I don't want to know what is in it."**
   ↳ > **Darian Kesht:** "Then it stays where it is. It does not stop existing."
2. **"Give it to me."** `[flag: kesht_avros_file = true]` `[flag: corruption += 1]` `[flag: path_harden += 1]` `[kesht loyalty +1]` `[+1 STRUCT]`
   ↳ > **Darian Kesht:** "One copy. If a case is ever opened, this page is an exhibit, and so is the fact that you have it."
3. **"Destroy the note, and stop listening to senators."** `[flag: kesht_avros_file = false]` `[flag: path_hold += 1]` `[kesht loyalty -1]` `[-1 STRUCT]`
   ↳ > **Darian Kesht:** "I'll write the order for you to sign. I will want it in writing."

→ END
