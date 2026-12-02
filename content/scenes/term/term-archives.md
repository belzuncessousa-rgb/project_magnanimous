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

Rosa takes the receipt first and holds it beside the copy she brought from home.

> **Rosa Delmar:** "Same number. I thought they might have given it another one when they sent it upstairs."

→ registry

## reported

⚙️ Salgado received the families at 1.2 and has seen Rosa again this week. She reports, and does not soften it.

> **Renata Salgado:** "I gave Rosa Delmar the registry's receipt myself. She checked the number against her own copy before she said anything. Then she asked whether you had read the petition or only heard about it from me."

→ registry

## letter

⚙️ Nobody received the families at 1.2. Rosa has written, two years later, on the back of the registry's receipt.

Renata Salgado puts a registry receipt on the desk, face down. There is handwriting on the back.

> **Renata Salgado:** "Rosa Delmar returned the receipt with this on it. 'The office has now answered. The President has not. We are still waiting to be seen.' She sent a copy to the Voice."

→ registry

## notice

⚙️ No petition was heard at 1.2 (the anteroom was not opened). The registry has answered the families through its ordinary procedure, and Salgado tells the President that it happened.

> **Renata Salgado:** "The registry has sent the Families of the Disappeared a receipt for a petition that is older than this government. Nobody here ever heard it. Their spokeswoman is Rosa Delmar. She will ask why."

→ registry

## registry

> `[if: flag.files_study]` **Renata Salgado:** "The registry is still working through the records. The person who holds the next file is named in the notice."

> `[if: flag.files_statement]` **Renata Salgado:** "The registry cites the statement the government issued. It recognises their right to ask. It commits the registry to nothing."

> `[if: !flag.files_study && !flag.files_statement]` **Renata Salgado:** "The registry has acknowledged the petition through its existing procedure. The government hasn’t commissioned a study."

1. **"The answer is yours. You decide whom to tell."** `[show if: flag.files_petition == 1]` `[flag: archive_reply = private]`
   ↳ > **Rosa Delmar:** "I’ll take it home first. I want to read it with people who know the names."
2. **"The answer belongs to the families. Leave it with them."** `[show if: flag.files_petition != 1]` `[flag: archive_reply = private]`
   ↳ > **Renata Salgado:** "Then I'll tell the registry there is nothing more from this office."
3. **"Ask the registry about a family meeting."** `[flag: archive_reply = meeting]`
   ↳ > **Renata Salgado:** "I’ll ask what they can discuss before anyone sets a date."
