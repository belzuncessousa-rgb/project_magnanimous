---
id: p2-reform-vote
title: The Constitutional Vote
chapter: 4
turn: 1
location: capital
portraits: [mertens, livia, lessa]
background: congress-gallery
---

## final-text | The Final Text

*The Senate votes once on the complete PEC. The package may preserve equal state representation, weight seats by population, or weight them by GDP; it may also change specified state powers and revenue rules and enact explicit protections. It is not divided into chamber stages or separate votes. Exact formulas, thresholds, effective dates and legal requirements must come from the filed text and governing procedure; do not invent them. A proposed one-vote-per-state presidential count may be included only if the filed clause has an effective date before that election; campaign counting uses it only if the law is enacted and effective by then.*

?? Provisional integration keys: `pec_government_sponsored` distinguishes executive sponsorship from Lessa's independent motion; `pec_final_text_id` identifies the complete version; `pec_live_concession_exists` and `pec_live_concession_present_in_current_text` track promises against it; `pec_revised_text_submittable` requires time and lawful filing; `pec_amendment_offer_available` requires a named, specific amendment; `pec_vote_held_before_submission` is true only if the presiding officer accepted a hold request; `pec_senate_approved` records the sole Senate vote on the final text; `pec_ratified` records completion of any other constitutional step actually required; `pec_equal_state_vote_clause_in_text` identifies the provision in the filed version. The anticipated start date helps gate opening the option during drafting; `equal_state_presidential_vote_effective` is set only after enactment and commencement before the election; `pec_rejected` records defeat; `pec_followup_delegations_willing`, `pec_allocation_publication_available` and `pec_ordinary_law_clause_available` require actual readiness. Negotiation, whip count, filing, vote and legal effect are separate states.

Livia brings the text and the clerk's notice. Three marked copies lie open on the table: representation, state authority, and revenue. The clerk has written the version identifier on each cover.

> **Livia:** "This is the complete text scheduled for the Senate. The clerk says the filed version is the one in front of us. The senators will vote on the package as a whole."

> **Lessa:** "Some of my cosponsors still prefer equal seats. Others will accept a population formula if the states keep the safeguards written here. They have not all promised the same vote."

If the package uses GDP weighting, Livia identifies the published measure and update rule in the actual draft. If those terms are absent, they remain unresolved and the text is not presented as a complete, ready-to-vote allocation.

### Government-sponsored package

`[if: flag.pec_government_sponsored]`

> **Livia:** "The delegations who asked for protections have the same text. One says the transfer clause protects its state. Another says the formula still leaves too much to the central government."

- **"Submit this complete text to the Senate."** Show the version identifier, its representation rule, named powers and fiscal provisions, and all recorded commitments. A previous count is not a vote. The presiding officer calls one vote on the entire package.
- **"Restore the agreed clause, then recirculate the whole text."** `[show if: !flag.pec_live_concession_present_in_current_text && flag.pec_revised_text_submittable]` Livia returns the complete revised package to every affected delegation. Prior support does not transfer; the Senate votes only after filing the new version.
- **"Ask to hold the item for the named amendment."** `[show if: flag.pec_amendment_offer_available]` The request goes to the presiding officer. If accepted, the vote is deferred and the amendment returns for negotiation. If refused, Lara chooses again from the available submission choices; refusal does not itself submit the text.
- **"Withdraw government sponsorship."** Livia files the withdrawal. The PEC ends as a government measure. Lessa may carry an independent motion only if her sponsors keep it active; it inherits none of the government's promises or support.

### Lessa's independent motion

`[if: !flag.pec_government_sponsored]`

Lessa brings the sponsors' filed text and the clerk's version notice.

> **Lessa:** "This is the text my cosponsors filed. Your office can state its position, but I decide whether to keep carrying the motion. The Senate decides the vote."

- **"Tell our caucus to support this exact package."** Livia circulates the identified text and Lara's position. Members decide their own votes; no executive promise is added.
- **"Keep the government's opposition."** Lara may keep the statement private until debate or authorize its release. Lessa remains free to proceed with the motion.
- **"Leave our caucus free to decide."** Livia sends the text without an instruction. Record only members' actual positions.
- **"Ask Lessa to request a delay."** Lessa decides whether to ask the presiding officer. The Senate's schedule changes only if the request is accepted.

Lara cannot amend or withdraw Lessa's motion. If its sponsors file a material change, show the new complete text and seek fresh positions before the vote. If the sponsors do not proceed, the motion is deferred or withdrawn; no constitutional change follows.

### Before the vote

Use only objections raised by an affected delegation or senator. Identify the clause and the record supporting the objection. Track a concern separately from a red line: a red line exists only when the bloc has explicitly said it will not support this version if that clause remains. A strong objection may be negotiated or outweighed; a declared red line cannot be erased by an unrelated concession. The OPP's electoral-system red line and any National Front red line on an equal-state presidential count apply only if the party has stated them for this text. Treat CV opposition to GDP weighting as an objection unless its representatives explicitly make it a condition of their vote. A stated concern is not proof that the feared consequence will occur.

- **Representation objection:** Equal-seat advocates warn that a population formula reduces smaller states' relative influence in the Senate. Population advocates answer that equal seats give residents of smaller states more Senate weight per person. GDP advocates argue that state contribution should count; opponents ask how the measure is calculated and whether volatile output would change representation. Show the actual table and formula in the filed text.
- **Powers objection:** A governor may support local authority over a named service but object to receiving responsibility without staff or revenue. Show the specific function, funding source, and which level of government decides disputes. Do not describe a general devolution promise as enacted power.
- **Finance objection:** A transfer guarantee can protect a defined allocation under its stated conditions; it cannot promise unchanged funding under every revenue scenario unless the text says so. Show the formula, exceptions and transition rule. Identify any obligation that remains federal.
- **Safeguards objection:** Identify which constitutional right, oversight, or appeal the clause protects and who can enforce it. A protection is not effective before the legal text takes effect.
- **Optional presidential vote:** `[show if: flag.pec_equal_state_vote_clause_in_text]` The law would give each state one vote in the named presidential election. Explain the consequence for voters and the effective date stated in the bill. If the filed date is on or after election day, tell Lara which later election the clause could apply to. The campaign uses an equal-state count only if the law has actually taken effect before voting begins.

Show Lara the actual package, unresolved objections, commitments that are in or absent from the text, and the consequences of passing it as a whole. She may submit only the identified version, request an allowed hold, or withdraw government sponsorship. No provision is silently severed at the vote.

### Senate decision

The clerk reads the version identifier and confirms that senators have the complete text. The presiding officer calls one vote on the PEC as a whole.

*If approved:* The clerk certifies the Senate's recorded decision. Lessa asks for the implementation calendar; Livia checks the effective-date and any further constitutional procedure written in the governing rules. Only after those requirements are satisfied does the package take legal effect. Until then, existing representation, powers and revenue rules continue.

> **Augusta Lessa:** "The Senate has approved this version. The governors will ask when each part starts."

> **Livia:** "I'll send them the dates from the certified text. If a further step is required, I'll say so plainly; approval today doesn't move that date forward."

*If defeated:* The clerk records the vote against the complete package. Existing constitutional arrangements remain in force. Livia separates provisions that may lawfully be proposed as ordinary bills; none becomes law by being included in a defeated PEC. An ordinary bill needs its own text, sponsor, authority, support and vote.

> **Lessa:** "The package failed. I'll tell the people who came here what the Senate actually rejected, and ask whether any of them still want to work on a narrower proposal."

> **Mertens:** "If we bring one part back as an ordinary bill, it needs a sponsor and a fresh count. The votes for this package don't carry over."

*If held or withdrawn:* The clerk records that no final vote occurred. No clause takes effect. The package may return only through a valid filing and fresh consideration of the complete text.

> **Livia:** "The record will show that the Senate did not decide this text. I'll notify the delegations that the current rules remain in force."

### After the decision

`[if: flag.pec_ratified]` Lessa calls after legal effect is confirmed. "The governors want to know which office administers the new rule. Can your office send them the schedule from the enacted text?"

`[if: flag.pec_rejected]` Livia puts the certified result beside the proposal. "The representation and transfer clauses both fell with the package. One provision may be eligible for an ordinary bill, but it will need its own route."

- **"Publish the certified decision and its exact stage."** The press office uses the clerk's result and, if applicable, the confirmed effective date. It does not announce legal effect before the required procedure is complete.
- **"Meet the delegations still willing to negotiate."** `[show if: flag.pec_followup_delegations_willing]` Lessa arranges only the meetings their representatives accepted. No old commitment transfers to a revised package unless they confirm it.
- **"Ask for an eligible provision as an ordinary bill."** `[show if: flag.pec_rejected && flag.pec_ordinary_law_clause_available]` Lessa identifies the sponsor and files a separate proposal under ordinary procedure. It receives its own review and vote.
- **"Review the text and outstanding commitments privately."** Livia gives Lara the final version and the dated commitment record. Public claims must distinguish enacted provisions, defeat, deferral and promises still outstanding.

Record the decision actually made. A private exchange stays private unless Lara authorizes disclosure or a lawful record requires publication. A public allegation remains an allegation until a competent finding establishes it. Calendar advancement does not depend on a PEC vote.

 END

### The new instructions

*After the PEC has legally taken effect and an implementation decision is due. Use only enacted clauses, confirmed dates and named authorities. Keep prior rules in force until each replacement rule takes effect.*

A clerk from the states' office gives Livia the notices returned by the governors. One has circled the paragraph assigning a new responsibility to the state without naming its funding source.

> **Livia:** "The new rule is effective on the date in the enacted text. This office has to tell applicants which authority now handles their cases. The funding question is not settled by this notice."

*Representation changes.* Lessa opens the certified allocation and the applicable transition schedule. Existing senators continue under the prior rule until the stated transition date. Do not invent appointments, vacancies or a new allocation before the responsible electoral office certifies it.

*Powers or transfers change.* The state clerk identifies the service, funding clause and pending applications affected. If the law leaves a matter open, refer it to the authority empowered to resolve it; do not declare a negotiated expectation to be law.

- **"Send offices the effective dates and responsible authority."** Livia circulates only the enacted text and confirmed transition schedule. For unresolved questions, she asks counsel for a written interpretation.
- **"Publish the allocation and its assumptions."** `[show if: flag.pec_allocation_publication_available]` Lessa checks the proof against the certified formula before release. Fulfil a publication promise only when the complete material is actually published.
- **"Bring me the remaining decision that needs legislation."** Livia marks which old rule remains in force and identifies the sponsor and procedure for a separate bill.

At the next meeting with an affected state, use the authority and resources it actually received. Ratification alone does not settle separate claims or prove that a service has begun.

 END
