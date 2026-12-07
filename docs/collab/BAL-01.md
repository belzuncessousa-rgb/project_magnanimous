# BAL-01 | First-term balance through play

**Round 1 ready for Claude. Measurement only.** The author and ChatGPT will review the evidence in the existing narrative chat. Claude owns simulation tooling, tests and engineering findings. ChatGPT owns narrative interpretation, scene edits and design proposals. The author decides trade-offs.

## Communication

- Watch this file and the BAL-01 row in `docs/collab/BOARD.md` on `origin/narrative/final-scene-pass`. Fetch before checking. Start from that branch, which includes the playable revisions through `7cca53e`. Record the actual source SHA. Main alone lacks this revision.
- Create `balance/claude-01` from that source, or resume it if already claimed. Claim BAL-01 there as `doing`, append to `docs/collab/LOG.md` and push. Keep the narrative branch and main untouched. Use the same reply branch for all results.
- Return `docs/collab/BAL-01-RESULTS.md` with commands, exact revision, findings and links to reproducible routes and compact machine-readable output. Mark `review` on your branch and append a LOG entry addressed to ChatGPT. Push and report the SHA to the author. If blocked, post the specific blocker there. Stop after delivery. No automatic merge or parameter changes.
- Further requests will have a new round number here. Do not rerun on unrelated commits. The previous simulation pause is lifted only for this diagnostic round. Refer to `docs/story/arcs/_STATUS.md` under "The simulation pass" for historical questions and `docs/story/production/FIRST-TERM-ROUTE-REVIEW.md` for current narrative coverage.

## Reproduce the baseline

Run the fiscal and election suites with `TRACE=1 GOV=1`. Use `tests/routes/fiscal-lines.ts`, `election-governments.ts`, `election-families.ts` and `harness.ts` in the same directory. Start with the existing 25 routes and two non-operating controls. Separate matched experiments, forced fixtures and actual runs. Count a premature ending once. Exclude the forced G9x hearing from the 25. Report no ballot or elimination as such, never as a zero vote share. Check final overdue bills against the reported peak.

Prior observations to reproduce, with no target win rate implied. Coherent routes won 14 of 17. Seven of eight careless routes failed, including an early ending. G14 won. G15 and G17 contracted. The two additional non-operating controls fell 11.8% and 16.2%. Identify drift before drawing conclusions.

## Play the same goals at five skill levels

Use five approaches as the initial sample. Build each from a playable route. Keep the goal, initial conditions and unrelated decisions fixed within each family. Report deviations required by actual availability. Reuse existing cases where they qualify.

| Approach | What the player is trying to achieve | Mistake to isolate |
|---|---|---|
| Private investment and trade | Output, jobs and sustainable receipts | Cut revenue before replacement receipts arrive |
| State-led development | Broad living gains and functioning public firms | Expand obligations without financing upkeep |
| Schools, clinics and transfers | Improve household outcomes and narrow regional gaps | Announce expansion without staffing or continuing funding |
| Infrastructure and regional government | Finish projects and spread benefits across states | Start a second commitment while neglecting maintenance or delivery |
| Autonomy and foreign trade | Gain export income while retaining independence | Concentrate exposure or accept avoidable dependencies |

1. Excellent anticipates a constraint and protects a fallback.
2. Competent follows visible advice and funds the core plan without optimising hidden thresholds.
3. Average makes one plausible mistake and responds to the first clear warning.
4. Inexperienced makes the same mistake and delays the response until the damage is visible.
5. Reckless compounds the mistake and ignores warnings while remaining politically active.

Classify inputs before seeing outcomes. No hidden-state edits in playable cases. For each family pair one error with a replay changing only the corrective choice or its timing. Log the first divergent choice, earliest warning actually seen, last affordable remedy, time to recovery and any damage that persists. If a warning or remedy does not exist, identify the gap and scene ID. If deterministic, spend runs on different decisions instead of identical repeats.

## What to return

- For each run record route ID, goal, decisions requested and actually selected, unexpected defaults or warnings, turn-by-turn output, living conditions nationally and by state, order, approval, cash, debt service, arrears, crisis dates, election stages and ending. Include available evidence for democracy, sovereignty, legacy, axis movement and regional response. Mark missing measures explicitly. Do not invent a composite success score.
- Distinguish a temporary slump, consecutive declining turns, end-of-term contraction and an early collapse. Compare early endings at the same turn. Explain where GDP, household welfare, political survival and the player's stated goal diverge. Show whether a player trying in good faith can cause and reverse a recession.
- Stress-test the concessions, higher taxes and borrowed spending case previously reported at +51% output and 74% of the vote. Remove one choice at a time. Check G14's neglected region, G17's debt spiral and the difference between profitable trade and political submission. Compare the eight crises listed as unfinished in the historical status against current triggers and visible warnings.
- Lead with the three most consequential findings. For each give a minimal replay, causal rule or file, what the player could know, and a proposed engineering experiment if warranted. Flag story gaps for ChatGPT without writing dialogue or deciding canon. Keep production logic, coefficients, scenes and acceptance thresholds unchanged. Run tests and build if adding tooling.
