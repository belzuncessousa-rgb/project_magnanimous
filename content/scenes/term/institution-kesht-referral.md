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

⚙️ The March list returns in February of Year 2. Earlier decision answered for: what Lara did with the three names (`informants` 1 arrested, 2 left in place and used, 3 moved quietly). The port deputy was already on the staff and is a different person from the director appointed at 2.1. If Salgado has resigned, the acting minister sits in her chair.
⚙️ Decisions: what goes to Justice (`kesht_review_action` = review / outstanding / close), whether to move the OPP director when the deputy was arrested (`port_director_moved` / `port_director_kept`), and what to do about the private note on Avros if domestic monitoring is funded and his case has not broken (`kesht_avros_file`). Compass: taking the private note +1 STRUCT; refusing it and closing that line of work -1 STRUCT; the referral choices move nothing.

## opening

The Justice minister has brought a folder for the referral. Kesht leaves a sealed records envelope beside it and turns the cover sheet towards you. The heading gives the month in which he sent you the three names.

> **Darian Kesht:** "This is the March list. The records custodian still has the originals. Justice can take the cover sheet today. The custodian has to clear any copies."

> **Darian Kesht:** "The two Ibira names are in the Red Tree file. The third man is the deputy at the Port Authority of Katanaí. We have records suggesting he was paid by the Blue Piranhas. His case has a separate cover sheet."

> `[if: flag.informants == 1]` **Renata Salgado:** "I've got the names and the dates of arrest. If a lawyer asks me what we had on one of these men that morning, which folder do I open?"

> `[if: flag.informants == 2]` **Darian Kesht:** "The assignment is still running. I can send Justice a list of the records we examined and the copies the custodian clears."

> `[if: flag.informants == 2]` **Renata Salgado:** "Wait a moment. This man is one of our clerks. When did you tell the ministry? It's the first I've heard of it."

> `[if: flag.informants == 3]` **Renata Salgado:** "I have the transfer dates. I'd like a record of what their offices had received up to that point."

> `[if: flag.anticorruption_formed && flag.initiative.domestic_monitoring]` **Renata Salgado:** "I can put one of our accountants on the port papers. If you also want the purchasing sample this month, I'll have to borrow somebody."

> `[if: flag.anticorruption_formed && !flag.initiative.domestic_monitoring]` **Renata Salgado:** "My department can compare the purchase dates with the port accounts. There isn't anyone here with a copy of both."

> `[if: !flag.anticorruption_formed && flag.initiative.domestic_monitoring]` **Darian Kesht:** "My office has indexed the returns. Justice will have to name someone to take the index. Your ordinary registry has asked for paper copies."

> `[if: !flag.anticorruption_formed && !flag.initiative.domestic_monitoring && flag.budget.justice == 'cut']` **Renata Salgado:** "We're sharing a clerk with the court. Give me the one file you want first and I can get it on this month's list."

1. **"Ask Justice to review the material it can receive."** `[flag: kesht_review_action = review]`
   ↳ > **Renata Salgado:** "I'll get a file opened. We'll log each document as it comes in and see whether there's enough for a case."
2. **"Record what's missing and keep the request open."** `[flag: kesht_review_action = outstanding]`
   ↳ Kesht opens the request list. He puts the copies still awaiting clearance on it with the offices that owe a reply.
3. **"Close the executive review."** `[flag: kesht_review_action = close]`
   ↳ > **Renata Salgado:** "I'll record that your office has closed its review. Any office that already holds evidence keeps its own file."
4. **"Second an accountant to Justice. Compare the port purchases with the files it clears."** `[show if: flag.anticorruption_formed && flag.initiative.domestic_monitoring]` `[cost: 3 FC]` `[flag: kesht_review_action = review]` `[flag: paired_register = true]` `[stability_rv +0.6 @ ibicui]`
   ↳ > **Darian Kesht:** "I'll send an index with the purchase dates."
   ↳ > **Renata Salgado:** "And I'll issue a separate receipt for the entries we can use. The committee will want to know how much of the list we actually checked."

## port-director

`[if: !(flag.port_appointed == 'opp' && flag.informants == 1)]` `→ avros-file`

⚙️ The Piranhas suspect already held the deputy post when the director's appointment came up. Mertens has asked for a transfer of the director. The referral has produced no evidence against the director.

> **Darian Kesht:** "The deputy was already at the port when I first brought you his name. He's named nobody since the arrest. The Vice President asked whether you'd move the director Odel's party put forward before a newspaper asks about the appointment."

> `[if: flag.nominee.opp_port == 'accepted']` **Renata Salgado:** "The referral carries the deputy's name. There's nothing in it against Director Neri."

> `[if: flag.port_accounts == 'joint']` **Renata Salgado:** "I've seen the two tug orders the board published. Those explain the payment. Neither one puts the director on that container manifest."

> `[if: flag.port_accounts == 'selective']` **Renata Salgado:** "The East Quay bill is already before a committee. If you transfer the director, the board will want to know which case you mean. His name hasn't come up in the deputy's referral."

1. **"The director stays. Nothing has been shown against him."** `[flag: port_director_kept = true]` `[opp opinion +1]`
   ↳ > **Darian Kesht:** "I'll tell the Vice President you've left the appointment in place. The deputy's referral stays on its own file."
2. **"Move him, quietly, to a post without containers."** `[flag: port_director_moved = true]` `[opp opinion -1]` `[mertens loyalty +1]`
   ↳ > **Darian Kesht:** "I'll give the Vice President the instruction. The board can take up the transfer on its own papers. Odel will ask him what he's getting in return."

## avros-file

`[if: !flag.initiative.domestic_monitoring || flag.crisis_avros]` `→ END`

⚙️ Only when the domestic monitoring programme was funded and the Avros case has not yet broken. Kesht stays behind and offers what his service heard on the calls of Lara's own bench leader. He offers it as protection. It is the hardening road: a president who keeps files on her allies.

The Justice minister takes the referral papers and leaves. Kesht waits until the door closes before he draws a folded page from his own folder.

> **Darian Kesht:** "I kept a private note of calls between Senator Avros and contractors. It came from the programme you funded. I haven't put the note to Justice. I thought you'd want to know what your bench leader has been saying. I'll give you the copy if you ask for it."

1. **"Leave it in your safe. I don't want to know what is in it."**
   ↳ Kesht folds the page back into his folder.
   ↳ > **Darian Kesht:** "I'll keep it under the service's rules."
2. **"Give it to me."** `[flag: kesht_avros_file = true]` `[flag: corruption += 1]` `[flag: path_harden += 1]` `[kesht loyalty +1]` `[+1 STRUCT]`
   ↳ Kesht hands you the folded page.
   ↳ > **Darian Kesht:** "If Justice opens a case, it may ask for the note and who received it. I'll have to tell them I gave it to you."
3. **"Destroy the note, and stop listening to senators."** `[flag: kesht_avros_file = false]` `[flag: path_hold += 1]` `[kesht loyalty -1]` `[-1 STRUCT]`
   ↳ > **Darian Kesht:** "I'll put the instruction in writing for you to sign. The custodian will have to say what the service is required to keep."

→ END
