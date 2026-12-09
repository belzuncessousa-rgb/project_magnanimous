---
id: term-archives
title: "The Answer in the Register"
kind: briefing
location: capital
required: false
scheduled: true
when: "done.p2-files"
background: president-office
portraits: [salgado, delmar]
chapter: 5
turn: 1
---

⚙️ Rosa Delmar's answer, for every government that sat in the security cabinet at 3.3 (armed-forces-files dossier, CHANGE `term-archives`; before this pass only a president who had received Rosa in person saw it). Rosa speaks for the Families of the Disappeared. She petitioned at 1.2 for the registers of the regime's years. What she gets now is a receipt from the registry, and what the receipt is worth depends on what the cabinet decided: a legal study (`files_study`), a statement (`files_statement`), or nothing new (`files_shelved`). Renata Salgado brings it because the registry is hers and because she has a conscience about this file. Tone: small, exact, no speeches; Rosa is not grateful and not rude.
⚙️ Four openings by how the petition was received at 1.2 (`files_petition`): 1 the President received her (Rosa is in the office: the approved text), 2 Salgado received her (Salgado reports Rosa's reaction), 3 nobody did (Rosa has written), unset (no petition was heard: a registry notice). One decision in every face: whether the government asks the registry to meet the families (`archive_reply` = meeting) or leaves the answer with them (private). Who answers later: the files reckoning at 6.1 (`term-files-reckoning`: after `meeting` Rosa brings names), the families' close at 7.2, the epilogue. No compass: asking for a meeting promises nothing; the decision on the files themselves is taken at 3.3 and 6.1.

## opening

`[if: flag.files_petition == 1]` `→ rosa`

`[if: flag.files_petition == 2]` `→ reported`

`[if: flag.files_petition == 3]` `→ letter`

→ notice

## rosa

Rosa Delmar has come back to the palace. The Justice minister sets a short letter and a registry receipt in front of her. Rosa opens the bag on her lap and takes out a folded slip.

Rosa takes the receipt first and holds it beside the copy she brought from home.

1. **Move the lamp so she can read the small print.**
   ↳ "Thank you, love." For a moment she sounds as if the two of you are doing a crossword at her kitchen table. She runs her nail along the line.
2. **Wait while she checks.**
   ↳ She reads the digits to herself in pairs. The last one's on its own and she goes back and does them again.

## receipt

> **Rosa Delmar:** "Same number. I thought they might have given it another one when they sent it upstairs."

→ registry

## reported

The Justice minister brings the registry's copy of a letter. A receipt is pinned to the top.

> **Renata Salgado:** "I met the families that January. This week the registry sent Rosa Delmar a receipt. She came in to check the number against her own copy. Then she asked when she might hear from you directly."

→ registry

## letter

The Justice minister puts a registry receipt on the desk, face down. There is handwriting on the back.

> **Renata Salgado:** "Rosa Delmar sent the receipt back. She wrote, 'Thank you for answering my letter. When can the President see us?' She sent a copy to the Voice."

→ registry

## notice

The Justice minister unfolds a copy of the notice the registry sent the Families of the Disappeared.

> **Renata Salgado:** "This petition was filed before we took office. It includes Rosa Delmar's request for information about her brother. The registry has now written to say who holds the request and which number to use when she asks for it."

→ registry

## registry

> `[if: flag.files_study]` **Renata Salgado:** "We know from the study which offices to approach. This tells the families where their petition is. Someone still has to ask those offices to search their records."

> `[if: flag.files_statement]` **Renata Salgado:** "The registry cites the government's statement about the families' right to seek answers. It's given them a number for their petition. The statement left the rules for searching and releasing records as they were."

> `[if: !flag.files_study && !flag.files_statement]` **Renata Salgado:** "It's the usual letter they send when a petition comes in. It tells the families which office to call. We haven't commissioned a separate study."

1. **"The answer is yours. You decide whom to tell."** `[show if: flag.files_petition == 1]` `[flag: archive_reply = private]`
   ↳ > **Rosa Delmar:** "I’ll take it home first. I want to read it with people who know the names."
2. **"The answer belongs to the families. Leave it with them."** `[show if: flag.files_petition != 1]` `[flag: archive_reply = private]`
   ↳ > **Renata Salgado:** "I'll send our copy back and ask the registry to write directly to the families as before."
3. **"Ask the registry about a family meeting."** `[flag: archive_reply = meeting]`
   ↳ > **Renata Salgado:** "I’ll ask what they can discuss before anyone sets a date. The families can decide whom they want to bring."
