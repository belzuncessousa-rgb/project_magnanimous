---
id: term-case
title: "The Committee’s Request"
kind: briefing
location: capital
chief_of_staff: true
required: false
scheduled: true
when: "flag.crisis_avros && (flag.avros_outcome == 3 || flag.corruption >= 3)"
background: president-office
portraits: [livia]
chapter: 7
turn: 3
---

## opening

> **Livia Harvan:** "The committee has sent a request for particular records. It has to decide from the record it receives."

> `[if: flag.avros_outcome == 3]` **Livia Harvan:** "After Salgado resigned, the clerk attached her written objection to the bench's change of instructions. The committee is asking for the instructions and the correspondence about Avros leaving his post."

> `[if: flag.avros_notice_status == 'authorized']` **Livia Harvan:** "The Senate's order on the Avros correspondence is held with the referral. This committee is asking for copies the government already holds."

> `[if: flag.avros_notice_status == 'refused' || flag.avros_notice_status == 'stayed']` **Livia Harvan:** "The notice for the senator's own correspondence is still in the referral file. This request covers copies already held by government offices."

1. **"Submit the authorized records."** `[flag: hearing_requested = true]`
   ↳ > **Livia Harvan:** "The clerk will receipt what we send. The rest still has its own protection."
2. **"Answer through counsel."** `[flag: hearing_requested = true]` `[flag: hearing_counsel = true]`
   ↳ > **Livia Harvan:** "I’ll give counsel the scope of the request and the current rules."
