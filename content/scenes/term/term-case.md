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

⚙️ The committee's request now opens from more than one paper (corruption dossier; draft 2 B). `case_source` is written by the engine at the start of 7.3 (src/game/record.ts `caseSource`): `bench` (the Avros bargain or a government known to deal: the old gate), `department` (Renata Salgado's own file on the presidency, handed over or left pending at 6.1) or `press` (the Ledger's story about Lara's own gain, published at 7.1). A fourth source, `port`, opens when Lara sent a selective towage return and the pilots submitted the full log. Livia says which, as the person who has to assemble the answer. Either reply sends the case to the hearing at 8.1 (`hearing_requested`); answering through counsel is read at the finding (`hearing_counsel`). Skipped: the hearing goes ahead without the government's records (`hearing_records = withheld`, engine): ignoring the notice does not make the case vanish. This scene is the warning, one turn before the hearing and two before a possible removal.

The chief of staff brings the committee's letter and the attached schedule. Each item has a space for the name of the office that holds it.

> **Livia Harvan:** "The clerk has asked us to identify the records we can send before the hearing. I've marked the entries that are still under seal."

> `[if: flag.case_source == 'register']` **Livia Harvan:** "The committee matched a name on your declaration to a government contractor. They want the payment records."

> `[if: flag.payment_unlinked]` **Livia Harvan:** "I checked the list twice. Your personal accounts aren't among the exhibits."

> `[if: flag.case_source == 'port']` **Livia Harvan:** "The pilots sent in both call signs. The committee has only the East Quay bill you released. The clerk wants the second bill and the instruction that kept it out of the return."

> `[if: flag.case_source == 'department']` **Livia Harvan:** "It began in the anti-corruption department. The committee cites the file Justice opened on this office. It wants the government records that go with it."

> `[if: flag.case_source == 'press']` **Livia Harvan:** "It began with the Ledger. The committee has a copy of the document they printed. It wants the pages that show how the payment was recorded."

> `[if: flag.case_source == 'bench']` **Livia Harvan:** "The bench brought this to them. They want to know how much we knew about the arrangements people were making on our behalf."

> `[if: flag.curated_release]` **Livia Harvan:** "They want the full inventory of the military files, with the pages we released marked. The registry can show what went into the public copy."

> `[if: flag.press_pressured]` **Livia Harvan:** "They also know that someone asked the Ledger's owner to hold a story. They have not said how they know."

> `[if: flag.avros_envelope == 3]` **Livia Harvan:** "The envelope from the first week is on the list. The clerk wants to know who has it now."

> `[if: flag.avros_outcome == 3]` **Livia Harvan:** "After Salgado resigned, the clerk attached her written objection to the bench's change of instructions. The committee is asking for the instructions and the correspondence about Avros leaving his post."

> `[if: flag.works_second_response == 'mine_toll']` **Livia Harvan:** "They want the mine operator's accounts for the local handling charge and the name of the office that collected it."

> `[if: flag.works_second_response == 'river_toll']` **Livia Harvan:** "They want the contractor's accounts for the river landing charges and the names on the receipts."

> `[if: flag.works_second_response == 'hub_broker']` **Livia Harvan:** "The university gave them the serial numbers. They're asking Customs for the entry papers on the equipment from Tarev."

> `[if: flag.works_second_response == 'water_estate']` **Livia Harvan:** "They've asked the engineer for the first survey of the pipeline. The plan in the ministry already has the bend in it."

> `[if: flag.avros_notice_status == 'authorized']` **Livia Harvan:** "The Senate's order covers the specified Avros correspondence. Today's request is for copies the government already holds."

> `[if: flag.avros_notice_status == 'refused' || flag.avros_notice_status == 'stayed']` **Livia Harvan:** "The notice for the senator's own correspondence is still in the referral file. This request covers copies already held by government offices."

1. **"Submit the authorized records."** `[flag: hearing_requested = true]`
   ↳ > **Livia Harvan:** "I'll send an index with the documents. That way the clerk can sign for each one and see which ones we still have under seal."
2. **"Answer through counsel."** `[flag: hearing_requested = true]` `[flag: hearing_counsel = true]`
   ↳ > **Livia Harvan:** "I'll give our lawyer the request and the inventory. They can go through it with the clerk, office by office."
