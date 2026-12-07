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
follows: term-nomination   # merged by meeting (revision, December 2026): Livia reads the public record as soon as the papers are filed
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

> `[if: flag.lessa_motion_due && flag.constitution.representation == 'output']` **Livia Harvan:** "Lessa's amendment is in force. The seat schedule is filed on its own. The commission still uses its existing presidential rules."

> `[if: flag.tobacco_signature == 'levy_returned' && flag.tobacco_rules_effective]` **Livia Harvan:** "Health has the advertising notice. Treasury is still collecting at the old rate."

> `[if: flag.registrar_followup == 'copies']` **Livia Harvan:** "The accountant has the reference for the certified copy you requested. The register gives the date of the request."

> `[if: flag.registrar_followup == 'file']` **Livia Harvan:** "The registrar's reply is on file. I've left the second reference on the list of outstanding records."

> `[if: flag.avros_notice_public]` **Livia Harvan:** "The press office has the registrar's statement about the stayed notice. Any further disclosure goes through the referral office."

> `[if: flag.mertens_petition_result == 'public_register']` **Livia Harvan:** "I can give the press the reference for the Senate reply. The offices have their own list of the cases still open."

> `[if: flag.mertens_petition_result == 'district_contacts']` **Livia Harvan:** "I put the districts' contacts with the case list. The named offices can receive those requests when the next diary opens."

> `[if: flag.livia_handoff_release == 'deputy']` **Livia Harvan:** "The cleared replies went out under your instruction. Today you can release the wider record or file it for the next administration."

> `[if: flag.livia_handoff_release == 'president']` **Livia Harvan:** "The cleared replies are here for your approval. We can send them with the dated results if you set aside time to read them."

⚙️ Added in the skeleton pass: three things that are public whatever the canvass says. The committee's schedule (endings dossier: it continues whatever the election brings), Strawberry's departure when the brain-drain meter stood over its threshold and its scene never came (`strawberry_status = 'leaving'`, engine at 8.1; draft 2 B), and the families' petition when it was never answered (`files_outcome = 'waiting'`, engine at 8.1).

> `[if: flag.hearing_requested && !flag.hearing_closed]` **Livia Harvan:** "The committee's hearing is in this week's diary. Its schedule does not wait for the election, and neither does its report."

> `[if: flag.strawberry_status == 'leaving']` **Livia Harvan:** "Strawberry told its staff this morning that the engineering floor is moving abroad. Nobody told us first."

> `[if: flag.files_outcome == 'waiting']` **Livia Harvan:** "The Families' petition is in its fourth year in the pending tray. Rosa Delmar has asked the press office what she should tell her members. I had no answer for her."

⚙️ Livia's read of the five states (election dossier 7.2 item 1). `record.read.<region>` (ahead / close / behind), `record.main_rival.<region>` and `record.first_round_risk` are written by the engine (src/game/election.ts electionRead), the same function she read from at the second reading, so the two never disagree. One line per state, in words, no figures. Only when Lara is standing. It must tell the player where a visit can count before the campaign turn, and name the real danger when it exists: finishing third in the first round. Tone: a staff canvass read aloud, flat.

> `[if: flag.candidate]` **Livia Harvan:** "The party's canvass came in this morning. State by state."

> `[if: flag.candidate && flag.record.read.ibicui == 'ahead']` **Livia Harvan:** "Ibicuí is with you."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'lucas']` **Livia Harvan:** "Ibicuí is Lucas's."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'solano']` **Livia Harvan:** "Ibicuí is Solano's."

> `[if: flag.candidate && flag.record.read.ibicui == 'close' && flag.record.main_rival.ibicui == 'pm']` **Livia Harvan:** "Ibicuí is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibicui == 'behind' && flag.record.main_rival.ibicui == 'pm']` **Livia Harvan:** "Ibicuí is the Movement's."

> `[if: flag.candidate && flag.record.read.mognagna == 'ahead']` **Livia Harvan:** "Mognagna is with you."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'lucas']` **Livia Harvan:** "Mognagna is Lucas's."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'solano']` **Livia Harvan:** "Mognagna is Solano's."

> `[if: flag.candidate && flag.record.read.mognagna == 'close' && flag.record.main_rival.mognagna == 'pm']` **Livia Harvan:** "Mognagna is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.mognagna == 'behind' && flag.record.main_rival.mognagna == 'pm']` **Livia Harvan:** "Mognagna is the Movement's."

> `[if: flag.candidate && flag.record.read.tekoku == 'ahead']` **Livia Harvan:** "Tekoku is with you."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'lucas']` **Livia Harvan:** "Tekoku is Lucas's."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'solano']` **Livia Harvan:** "Tekoku is Solano's."

> `[if: flag.candidate && flag.record.read.tekoku == 'close' && flag.record.main_rival.tekoku == 'pm']` **Livia Harvan:** "Tekoku is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.tekoku == 'behind' && flag.record.main_rival.tekoku == 'pm']` **Livia Harvan:** "Tekoku is the Movement's."

> `[if: flag.candidate && flag.record.read.tapira == 'ahead']` **Livia Harvan:** "Tapira is with you."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'lucas']` **Livia Harvan:** "Tapira is Lucas's."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'solano']` **Livia Harvan:** "Tapira is Solano's."

> `[if: flag.candidate && flag.record.read.tapira == 'close' && flag.record.main_rival.tapira == 'pm']` **Livia Harvan:** "Tapira is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.tapira == 'behind' && flag.record.main_rival.tapira == 'pm']` **Livia Harvan:** "Tapira is the Movement's."

> `[if: flag.candidate && flag.record.read.ibira == 'ahead']` **Livia Harvan:** "Ibira is with you."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is close. Lucas is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is close. Solano is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'lucas']` **Livia Harvan:** "Ibira is Lucas's."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'solano']` **Livia Harvan:** "Ibira is Solano's."

> `[if: flag.candidate && flag.record.read.ibira == 'close' && flag.record.main_rival.ibira == 'pm']` **Livia Harvan:** "Ibira is close. The Movement is the one to beat there."

> `[if: flag.candidate && flag.record.read.ibira == 'behind' && flag.record.main_rival.ibira == 'pm']` **Livia Harvan:** "Ibira is the Movement's."

> `[if: flag.candidate && flag.candidate != 'cp' && flag.record.first_round_risk]` **Livia Harvan:** "If Lucas and Solano both hold their states, we may not reach the second round. That is the danger. Not the runoff."

⚙️ On a Capital Party run (author's decision, 1 December 2026) the read was rewritten when she filed: Lucas Belzens is on her ticket and the third candidate is the Movement's (`record.main_rival.<region> = pm`). Livia says once whose canvass this now is.

> `[if: flag.candidate == 'cp']` **Livia Harvan:** "That is the Capital Party's canvass, with Lucas's people counting for us. The Movement's own candidate is in every one of those states."

> `[if: flag.candidate == 'cp' && flag.record.first_round_risk]` **Livia Harvan:** "If the Movement and Solano both hold their states, we may not reach the second round. That is the danger. Not the runoff."

1. **"Release the verified results."** `[show if: flag.livia_handoff_release != 'president']` `[flag: public_record = released]`
   ↳ > **Livia Harvan:** "I’ll ask each office to send its dated page."
2. **"Prepare the record for the next administration."** `[flag: public_record = handover]`
   ↳ > **Livia Harvan:** "The outstanding items will have their own list."
3. **"Read the replies and approve the public release."** `[show if: flag.livia_handoff_release == 'president']` `[cost: 1 PT]` `[flag: public_record = released]`
   ↳ The acting chief takes the approved replies and gives the press office the dated record.
