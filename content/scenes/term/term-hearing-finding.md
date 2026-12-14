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

The clerk sets down two copies of the Senate's decision. One is addressed to the presidency. The other is addressed to you by name.

⚙️ GOV-129. The Senate can also remove on the separate political office article. Counsel on the financial charges cannot answer it. The same blocking minority applies.

⚙️ The finding, and the removal rule (corruption dossier; draft 2 B: the competing rule of the endings dossier is dropped). The Senate removes her only when BOTH hold. (1) She is exposed: her own gain is in evidence (`lara_benefit >= 2`), or the government's known arrangements are heavy and she did not answer through counsel (`corruption` at or above a bar of 4; a published Ledger story lowers the bar to 3; a story she had held raises it to 5, though the telephone call is itself an exhibit). (2) No blocking minority stands with her: the Popular Movement at opinion 3 or more together with the OPP at 2 or more blocks any removal. The coalition can therefore still save her, at the price of the bargains that built it; removal is reachable and never automatic. She was warned at 7.3 (`term-case`) and chose at 8.1 (`term-hearing`). The rule lives in this scene's two conditions and nowhere else. Tone: a clerk with two envelopes.

> `[if: (flag.service_charge || (flag.lara_benefit >= 2 && !flag.payment_unlinked) || (!flag.hearing_counsel && ((flag.press_story == 'published' && nation.graft >= 3) || (flag.press_pressured && nation.graft >= 5) || (flag.press_story != 'published' && !flag.press_pressured && nation.graft >= 4)))) && !(opinion.pm >= 3 && opinion.opp >= 2)]` `[flag: term_ending = removed]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]` **Committee clerk:** "The Senate has certified your removal from office. Here, on the first page, you'll find the hour the transfer took effect."

> `[if: flag.term_ending == 'removed' && flag.service_charge]` **Committee clerk:** "A majority sustained the article on the use of the political office. The clerk will send its orders to Justice."

> `[if: flag.term_ending == 'removed' && (flag.lara_benefit >= 2 && !flag.payment_unlinked) && flag.lara_offer != 'care']` **Committee clerk:** "The finding cites the payment made to you by a company with federal contracts. The exhibits admitted at the hearing are attached."

> `[if: flag.term_ending == 'removed' && (flag.lara_benefit >= 2 && !flag.payment_unlinked) && flag.lara_offer == 'care']` **Committee clerk:** "The finding cites the company's payment to your mother's care provider. The exhibits admitted at the hearing are attached."

> `[if: !flag.term_ending && opinion.pm >= 3 && opinion.opp >= 2 && (flag.service_charge || (flag.lara_benefit >= 2 && !flag.payment_unlinked) || (!flag.hearing_counsel && ((flag.press_story == 'published' && nation.graft >= 3) || (flag.press_pressured && nation.graft >= 5) || (flag.press_story != 'published' && !flag.press_pressured && nation.graft >= 4))))]` **Committee clerk:** "The committee recommended removal. The Movement and the OPP voted together against it. Their votes are on the return."

> `[if: !flag.term_ending]` `[flag: hearing_closed = true]` **Committee clerk:** "You remain in office. The committee's report and the admitted exhibits stay on the register."

→ END
