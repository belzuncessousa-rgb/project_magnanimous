---
id: term-public-record
title: "The Public Record"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
order: 2
background: president-office
portraits: [livia]
chapter: 8
turn: 1
---

## opening

> **Livia Harvan:** "People will ask which promises had an operating result and which papers still need an answer."

> `[if: flag.project1_access_reply == 'public']` **Livia Harvan:** "The district offices have posted the exact area served by the first order, with the contact for people outside it."

> `[if: flag.fiscal_accounts_instruction == 'public_reply' && (flag.project1_operating || flag.project2_operating)]` **Livia Harvan:** "The reply gives the verified opening and the office responsible for the schedules. The other requests are still listed by their actual status."

> `[if: flag.fiscal_accounts_instruction == 'public_reply' && !flag.project1_operating && !flag.project2_operating]` **Livia Harvan:** "The reply lists the requests and their offices. It gives no opening date for a service that hasn't passed inspection."

`[if: flag.livia_ballot_status == 'elected']` The OPP clerk has filed Livia's certified election. Her notice leaving the Chief of Staff took effect this morning. The acting chief has the current diary.

`[if: flag.livia_ballot_status == 'deferred']` The OPP conference postponed its leadership ballot. Livia remains Chief of Staff while the clerk waits for a new date.

`[if: flag.livia_ballot_status == 'withdrawn']` The OPP conference withdrew its leadership ballot. Livia has kept the cabinet's appointments in her diary.

`[if: flag.livia_ballot_status == 'other_candidate']` The OPP conference elected another candidate. Livia will finish the term as Chief of Staff.

> `[if: flag.port_assessment_public]` **Livia Harvan:** "The port published how its appointments met the requirements. The press office can send that page with the record of your inaugural commitments."

> `[if: flag.veldra_address_notice && flag.veldra_name_effective]` **Livia Harvan:** "The municipal register uses Estuário. The federal mailrooms have both valid address forms."

> `[if: flag.veldra_address_notice && !flag.veldra_name_effective]` **Livia Harvan:** "The mailrooms have the council's return. They still use St. Veldra."

> `[if: flag.lessa_motion_due && flag.constitution.representation == 'population']` **Livia Harvan:** "Lessa's amendment is in force. The seat schedule is filed on its own. The commission still uses its existing presidential rules."

> `[if: flag.tobacco_signature == 'levy_returned' && flag.tobacco_rules_effective]` **Livia Harvan:** "Health has the advertising notice. Treasury is still collecting at the old rate."

> `[if: flag.avros_notice_public]` **Livia Harvan:** "The press office has the registrar's statement about the stayed notice. Any further disclosure goes through the referral office."

> `[if: flag.mertens_petition_result == 'public_register']` **Livia Harvan:** "I can give the press the reference for the Senate reply. The offices have their own list of the cases still open."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Livia Harvan:** "I put the districts' contacts with the case list. The named offices can receive those requests when the next diary opens."

> `[if: flag.livia_handoff_release == 'deputy']` **Livia Harvan:** "The cleared replies went out under your instruction. Today you can release the wider record or file it for the next administration."

> `[if: flag.livia_handoff_release == 'president']` **Livia Harvan:** "The cleared replies are here for your approval. We can send them with the dated results if you set aside time to read them."

1. **"Release the verified results."** `[show if: flag.livia_handoff_release != 'president']` `[flag: public_record = released]`
   ↳ > **Livia Harvan:** "I’ll ask each office to send its dated page."
2. **"Prepare the record for the next administration."** `[flag: public_record = handover]`
   ↳ > **Livia Harvan:** "The outstanding items will have their own list."
3. **"Read the replies and approve the public release."** `[show if: flag.livia_handoff_release == 'president']` `[cost: 1 PT]` `[flag: public_record = released]`
   ↳ The acting chief takes the approved replies and gives the press office the dated record.
