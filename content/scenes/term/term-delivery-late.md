---
id: term-delivery-late
title: "The Copy for the Next Team"
kind: briefing
location: capital
required: true
scheduled: true
background: president-office
portraits: [marne]
chapter: 7
turn: 3
---

⚙️ Tobias Marne's handover of the works, now on every route (great-projects and pacing dossiers; draft 2 D "7.2–7.3": always required, with a face for a government that built nothing). Marne wanted to build; this is the page where he says what stands, what is half done and what never left the appraisal. One line per project by its state, then one choice about what the next office is handed. Tone: a careful man closing a ledger; in the "nothing was built" face, regret without accusation. The chapter's question, what can you stand on: here it is literal.
⚙️ Earlier decisions answered for: both selections (`great_project` at 1.3, `great_project2` at 5.3), the awards and their holds (`project1_awarded`, `project1_held`, `project2_awarded`, `project2_held`), what opened (`project1_operating`, `project2_operating`), the Zharani equipment loan, and the reserve left or not at 7.1 (`legacy.reserve`, `term-treasury-late`). Later: `project_handover` = finance / operations / appraisal / unbuilt becomes `legacy.handover` (engine) and is one epilogue line; the last address and the campaign stops read what is operating.

## opening

> `[if: flag.project1_awarded == 1 && flag.project1_operating && flag.taua_award_scope == 'road']` **Tobias Marne:** "At Tauá the local office has signed for the survey road and landing in use. The page for the yard is still a proposal."

> `[if: flag.project1_awarded == 1 && flag.project1_operating && flag.taua_award_scope != 'road']` **Tobias Marne:** "The Tauá yard is in use. I've attached its operating boundary and the record of requests that would need a separate clearance."

> `[if: flag.project1_awarded == 4 && flag.project1_operating]` **Tobias Marne:** "The first railway junction is taking freight. I've attached the operator's loading terms and the schedule for the parts of the line still awaiting service."

> `[if: flag.project1_awarded == 6 && flag.project1_operating && flag.sanitation_first_service == 'upper_lane']` **Tobias Marne:** "The upper lane's first sewer connections are in use. The utility has signed for those addresses. The other streets will need a separate order."

> `[if: flag.project1_awarded == 6 && flag.project1_operating && flag.sanitation_first_service != 'upper_lane']` **Tobias Marne:** "The utility is serving the addresses in the first lower-blocks order. The remaining connection requests are listed on the next page."

> `[if: flag.project1_operating && !(flag.project1_awarded == 1 || flag.project1_awarded == 4 || flag.project1_awarded == 6)]` **Tobias Marne:** "The local office has signed for the first phase in use. I've attached the operating notice."

> `[if: flag.project1_awarded && !flag.project1_operating]` **Tobias Marne:** "The first project has a signed order and a work schedule. The handover lists the work still due before the local office can issue an opening notice."

> `[if: flag.project1_awarded && flag.project1_schedule_revised]` **Tobias Marne:** "I've kept the revised first-project schedule with the original order, so the next office can see which dates were changed."

> `[if: flag.project1_held && !flag.project1_awarded]` **Tobias Marne:** "The first order stayed unsigned. The appraisal is here, with the work still to do before it can come back for a decision."

> `[if: flag.project2_operating]` **Tobias Marne:** "The first phase is open. The office that runs it has signed the notice."

> `[if: flag.project2_awarded && !flag.project2_operating]` **Tobias Marne:** "We have a signed order and a work schedule. The next office can give an opening date when the operator clears the first phase."

⚙️ Two lines added in the revision pass (Claude, review round 2 B46 and the extra order of each round): the weeks lost when the second works were stopped at 6.3 (`project_delayed_r2`), and a work order signed beside a round's own (`project3_awarded`, `project4_awarded`).

> `[if: flag.project_delayed_r2 && flag.project2_awarded]` **Tobias Marne:** "The second works lost weeks to the stop you ordered in the winter. I am not complaining. It is why the date on this page is later than the one I gave you."

> `[if: (flag.project3_awarded && flag.project3_operating) || (flag.project4_awarded && flag.project4_operating)]` **Tobias Marne:** "The extra order is open as well. The Treasury paid for all of it, and it shows in what the ministries did not get."

> `[if: (flag.project3_awarded && !flag.project3_operating) || (flag.project4_awarded && !flag.project4_operating)]` **Tobias Marne:** "The extra order is paid for and half built. The next office opens it."

> `[if: flag.great_project2 && !flag.project2_awarded]` **Tobias Marne:** "The appraisal is here. It still needs an award decision before the site can order any work."

> `[if: flag.taua_second_scope == 'hearing']` **Tobias Marne:** "The order stayed unsigned. The title office has the third landing's request for a hearing."

> `[if: flag.taua_second_scope == 'unreviewed']` **Tobias Marne:** "The yard's clearance is in the file. We passed the award window before the palace chose a scope. The site received no order to begin."

> `[if: flag.rail_equipment_loan_drawn]` **Tobias Marne:** "The bank has paid for the loading equipment. Treasury's debt schedule carries the loan."

⚙️ The "nothing was built" face: no project was ever awarded in either round. Marne does not blame her. He lists what the appraisals said the country needed, and leaves the list.

> `[if: !flag.project1_awarded && !flag.project2_awarded]` **Tobias Marne:** "I have no works to hand over, Madam President. I have six appraisals and four years of reasons for not acting on them."

> `[if: !flag.project1_awarded && !flag.project2_awarded]` **Tobias Marne:** "The next minister will open the same folder I opened. I would like to leave a note in it saying which reason I would not accept again."

> `[if: flag.legacy.reserve && (flag.project1_awarded || flag.project2_awarded)]` **Tobias Marne:** "Fontes left a reserve on the first page. What we still owe the contractors is covered from it. The next Treasury does not inherit the bill."

1. **"Attach the outstanding payments."** `[show if: flag.project2_awarded || (flag.project1_awarded && !flag.project1_operating)]` `[flag: project_handover = finance]`
2. **"Attach the next service decision."** `[show if: flag.project2_awarded || flag.project1_operating]` `[flag: project_handover = operations]`
3. **"Send the appraisal for the next investment review."** `[show if: !flag.project2_awarded && (flag.great_project2 || flag.great_project)]` `[flag: project_handover = appraisal]`
4. **"Write the note. File the list of what was not built, and why."** `[show if: !flag.project1_awarded && !flag.project2_awarded]` `[flag: project_handover = unbuilt]`
   ↳ > **Tobias Marne:** "Thank you. I will keep it to one page."

→ END
