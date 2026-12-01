---
id: term-hearing-finding
title: The Clerk's Certified Copy
kind: crisis
location: capital
chapter: 8
turn: 2
required: true
order: -17
when: "flag.hearing_answered && turnIndex >= flag.hearing_review_due"
background: president-office
---

## opening

The clerk appears with two copies. One is addressed to the office. The other is addressed to you by name.

⚙️ The finding, and the removal rule (corruption dossier; draft 2 B: the competing rule of the endings dossier is dropped). The Senate removes her only when BOTH hold. (1) She is exposed: her own gain is on the table (`lara_benefit >= 2`), or the government's known arrangements are heavy and she did not answer through counsel (`corruption` at or above a bar of 4; a published Ledger story lowers the bar to 3; a story she had held raises it to 5, though the telephone call is itself an exhibit). (2) No blocking minority stands with her: the Popular Movement at opinion 3 or more together with the OPP at 2 or more blocks any removal. The coalition can therefore still save her, at the price of the bargains that built it; removal is reachable and never automatic. She was warned at 7.3 (`term-case`) and chose at 8.1 (`term-hearing`). The rule lives in this scene's two conditions and nowhere else. Tone: a clerk with two envelopes.

> `[if: (flag.lara_benefit >= 2 || (!flag.hearing_counsel && ((flag.press_story == 'published' && flag.corruption >= 3) || (flag.press_pressured && flag.corruption >= 5) || (flag.press_story != 'published' && !flag.press_pressured && flag.corruption >= 4)))) && !(opinion.pm >= 3 && opinion.opp >= 2)]` `[flag: term_ending = removed]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]` **Committee clerk:** "The Senate has certified the decision to remove you. The decision gives the hour the transfer took effect."

> `[if: flag.term_ending == 'removed' && flag.lara_benefit >= 2]` **Committee clerk:** "The finding rests on the payment made to you through a company that holds federal contracts. The other exhibits are annexed."

> `[if: !flag.term_ending && opinion.pm >= 3 && opinion.opp >= 2 && (flag.lara_benefit >= 2 || (!flag.hearing_counsel && ((flag.press_story == 'published' && flag.corruption >= 3) || (flag.press_pressured && flag.corruption >= 5) || (flag.press_story != 'published' && !flag.press_pressured && flag.corruption >= 4))))]` **Committee clerk:** "The committee found against you. The Senate did not follow it. Your own bench and the OPP's voted together, and the report says so."

> `[if: !flag.term_ending]` `[flag: hearing_closed = true]` **Committee clerk:** "The Senate declined to remove you. The report will remain on file, along with the evidence you supplied."

→ END
