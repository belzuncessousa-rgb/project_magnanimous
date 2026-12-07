---
id: term-case
title: "The Committee’s Request"
kind: briefing
location: capital
chief_of_staff: true
required: false
scheduled: true
when: "flag.case_source"
background: president-office
portraits: [livia]
chapter: 7
turn: 3
---

## opening

⚙️ The committee's request now opens from more than one paper (corruption dossier; draft 2 B). `case_source` is written by the engine at the start of 7.3 (src/game/record.ts `caseSource`): `bench` (the Avros bargain or a government known to deal: the old gate), `department` (Renata Salgado's own file on the presidency, handed over or left pending at 6.1) or `press` (the Ledger's story about Lara's own gain, published at 7.1). Livia says which, as the person who has to assemble the answer. Either reply sends the case to the hearing at 8.1 (`hearing_requested`); answering through counsel is read at the finding (`hearing_counsel`). Skipped: the hearing goes ahead without the government's records (`hearing_records = withheld`, engine): ignoring the notice does not make the case vanish. This scene is the warning, one turn before the hearing and two before a possible removal.

> **Livia Harvan:** "The committee has sent a request for particular records. It has to decide from the record it receives."

> `[if: flag.case_source == 'department']` **Livia Harvan:** "It began in the anti-corruption department. The file Salgado told you about in the spring is on the committee's table, with her signature on the cover."

> `[if: flag.case_source == 'press']` **Livia Harvan:** "It began with the Ledger. The committee has the document the paper printed, and it is asking us for the pages around it."

> `[if: flag.case_source == 'bench']` **Livia Harvan:** "It began with the bench. The committee is asking what this office knew about the arrangements made in its name."

> `[if: flag.curated_release]` **Livia Harvan:** "The committee has also asked for the inventory of the box of military files the registry published. Somebody has told it which pages were never in it."

> `[if: flag.press_pressured]` **Livia Harvan:** "They also know that someone asked the Ledger's owner to hold a story. They have not said how they know."

> `[if: flag.avros_envelope == 3]` **Livia Harvan:** "The envelope from the first week is on their list. Sealed or not, they know it exists."

> `[if: flag.avros_outcome == 3]` **Livia Harvan:** "After Salgado resigned, the clerk attached her written objection to the bench's change of instructions. The committee is asking for the instructions and the correspondence about Avros leaving his post."

> `[if: flag.works_second_response == 'mine_toll' || flag.works_second_response == 'river_toll']` **Livia Harvan:** "They want the operator's accounts for the landing charges, including the name of whoever collected them."

> `[if: flag.works_second_response == 'hub_broker']` **Livia Harvan:** "The university gave them the serial numbers. They're asking Customs for the entry papers on the equipment from Tarev."

> `[if: flag.works_second_response == 'water_estate']` **Livia Harvan:** "They've asked the engineer for the first survey of the pipeline. The plan in the ministry already has the bend in it."

> `[if: flag.avros_notice_status == 'authorized']` **Livia Harvan:** "The Senate's order on the Avros correspondence is held with the referral. This committee is asking for copies the government already holds."

> `[if: flag.avros_notice_status == 'refused' || flag.avros_notice_status == 'stayed']` **Livia Harvan:** "The notice for the senator's own correspondence is still in the referral file. This request covers copies already held by government offices."

1. **"Submit the authorized records."** `[flag: hearing_requested = true]`
   ↳ > **Livia Harvan:** "The clerk will receipt what we send. The rest still has its own protection."
2. **"Answer through counsel."** `[flag: hearing_requested = true]` `[flag: hearing_counsel = true]`
   ↳ > **Livia Harvan:** "I’ll give counsel the scope of the request and the current rules."
