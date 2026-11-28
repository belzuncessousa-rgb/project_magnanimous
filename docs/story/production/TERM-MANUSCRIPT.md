# First-term manuscript

Use the [eight-chapter rewrite calendar](REWRITE-CALENDAR.md) for the current 24-turn production draft. The [Production Roadmap](PRODUCTION-ROADMAP.md) records the earlier six-chapter manuscript and its review; it is retained as source material, not as the current schedule. Scene files supply the opening, prototype encounters, and later continuation beats. Conditions are author-facing dispatch directions, not player-facing text. Each scene uses the current state when played. When an earlier choice was skipped, speak only of facts that were independently established.

The [scene inventory](SCENE-INVENTORY.md) maps source scenes to the current calendar, conditional encounters, and endings.

- [Votes and obligations](TERM-VOTES.md) adds the budget and financing decisions, constitutional negotiations, and the tax vote. [What goes in the package](p4-constitutional-terms.md) turns negotiating terms into a first draft. The constitutional package reaches the single Senate in [The Constitutional Vote](p2-reform-vote.md).
- [The Answer in the Register](p2-files-followup.md) brings a verified archive reply back to Rosa or to the public record, according to the permissions in force.
- [The service Kesht can staff](p2-intelligence-briefing.md) briefs Lara on the two Intelligence options before the simulation. The existing case scene is separate.
- [First allocation](p2-post-vote-allocation.md) resolves the actual post-vote debt position, the green desk folder for signing ministry totals, and separate first-round instruction encounters.
- [The government's accounts](TERM-REVIEWS.md) covers the cabinet's midterm review, revised fiscal estimates and later debt decisions.
- [First results in the districts](p3-first-results.md) grounds one verified early service or initiative milestone in the people and places it reached.
- [Terms and signatures](TERM-DIPLOMACY.md) covers actionable foreign financing, overlapping agreements and Strait talks.
- [Parties outside the cabinet](TERM-PARTIES.md) covers the optional faith and public-service dispute and the Capital Party's possible split.
- [Governing after midterm](TERM-GOVERNING.md) develops project delivery, regional choices, institutional conflicts, relationships and diplomacy.
- [Final allocation](p6-final-allocation.md) reconciles remaining cash, outstanding commitments, late initiatives, and handover obligations.
- [The final forecast](p6-final-forecast.md) verifies receipts, project installments, upkeep and debt before that allocation.
- [Election and handover](TERM-ENDINGS.md) develops the campaign and terminal routes.
- [The last address](TERM-FINAL-ADDRESS.md) supplies the optional campaign or farewell speech with passages based on the term's record.
- [Between the meetings](TERM-FREE-ACTIONS.md) supplies the optional presidential actions introduced in the tutorial.

## Review and integration

Use the [production goal](FIRST-TERM-STORY-GOAL.md) for writer ownership and the completion criteria. Use the [scene state handoff](SCENE-STATE-HANDOFF.md) for the facts scenes establish and their downstream consumers. The [route review](FIRST-TERM-ROUTE-REVIEW.md) walks the current manuscript from inauguration through seven contrasting endings or handovers.

The playable calendar is in `content/chapters.json`. The new runtime encounters are in `content/scenes/term`, alongside opening encounters retained in their original scene directories. The engine checks candidate and retirement routes from inauguration to epilogue. It also checks the four budget outcomes, the separate ministry instructions, project delivery on the candidate route, and the state-vote runoff.

The playable version uses shorter adaptations of some manuscript scenes. The standalone Guard and Strait terminal branches, the OPP leadership ballot, several party and treaty follow-ups, and the full set of personal epilogues remain in the manuscript. Several constitutional clauses currently affect Senate support and appear in the legal record. The equal-state presidential count and the state-receipts provision also affect the simulation. The executable fiscal and election values are provisional pending the balance pass.

## Design decisions for this draft

Separate a proposal, an agreement, legal authorization and delivery. An agreement attaches to a particular version of a bill, contract or treaty. Material changes require renewed consent from the parties affected. A defeated bill does not cancel existing obligations. Use temporary authority for continuing services where permitted and defer new spending until authorized.

Policy arcs converge at meetings that can acknowledge multiple outcomes. People may know public decisions, their own negotiations, and evidence they have actually received. A local grievance can persist after national indicators improve. Conventions for identifying political support, project eligibility, foreign consent and constitutional procedure remain working design until state and parser integration.

The optional OPP leadership ballot for Livia is a new staged branch. Its party-support threshold, eligibility rules, conference timing, vote conditions, endorsement tracking, her resignation effective date, and the acting Chief of Staff authority are provisional. Lara's endorsement can be recorded as a public statement but cannot determine the party's vote.

A terminal event ends the playable term. At most one terminal ending occurs. Recognition of a Guard intervention is conditional on its contribution to the existing protection design. Electoral outcomes depend on the campaign and governing record. Final office, national outcomes and personal circumstances remain independently authored layers.
