# GOV-120 · First-term personalization

**In progress, 14 December 2026** · [Read three routes](GOV-120-READINGS.md) · [Task board](BOARD.md)

Finish the design, writing and tuning of consequences across the first term. The game changes are in the development checkout. This checkpoint records the design and the last completed comparison. The playable changes still need final verification and publication.

## Decisions

- Prefer the existing simulation. Household income, health, schooling, infrastructure, technology and order affect growth or living conditions. Use a flag for a particular event, contract or decision. Check actual conditions again when something is due to be delivered.
- A small region can post very high percentage growth. Compare its absolute gain with other investments before changing the growth rate.
- A cartel presence can coexist with a working mine. A war suspends Tauá production, its domestic growth contribution, operating income and ore shipments. Maintenance continues. Reopening preserves the physical investment and starts contributing again from current output. Lost turns earn nothing. Check all four slots and the road-only award.
- Distinguish farm ownership, bank eligibility and actual sales. A guarantee can bridge a delay. Registration after the lending deadline protects the next season. It cannot restore this harvest. Roads can limit the effect of freight displacement. Charge that displacement once even when two contracts occupy the line.
- Test a domestic supplier only if ore, a retained firm, capacity and personnel are available. Settle the order once after the inputs and payment check. Opening the test procedure later has a separate effect on teaching.
- Keep the existing 50% premium on a simultaneous Great Project during this review. One matched comparison shows a missed voluntary payment. It cannot establish whether an imprudent government faces enough pressure. Check unpaid suppliers separately from postponed principal.
- Use short, matter-of-fact reports for routine changes. A later mention should add a decision, a correction, a result or a competing interpretation. Leave some effects entirely in the figures. Keep private moments specific to the people in them.

## What the last completed replay found

The 45 scripted calendars included 44 completed election paths and one early ending. They used seed 1 and a rotating three-state campaign itinerary. The 44 election paths are the denominator for chapter comparisons. The last successful run preceded five additional meetings and eighteen follow-ups. These figures describe that earlier snapshot only.

| Chapter | Common | Adaptive | Conditional | Editorial aim |
| --- | ---: | ---: | ---: | --- |
| 1 | 94% | 6% | 0% | 90–95% common |
| 2 | 75% | 14% | 12% | A little over 70% common |
| 3 | 56% | 21% | 23% | A little over 55% common |
| 4 | 40% | 35% | 25% | 40 / 40 / 20 |
| 5 | 33% | 48% | 19% | 30 / 45 / 25 |
| 6 | 27% | 38% | 35% | 25 / 45 / 30 |
| 7 | 14% | 64% | 22% | 15 / 50 / 35 |
| 8 | 8% | 63% | 29% | 15 / 60 / 25 |

Each visit counts once. The three shares may round to 101%. A conditional scene occurred on some election routes and was absent on others. This includes different itineraries and voluntary skips. A shared scene counted as adaptive when the affordable, unlocked choices differed after the same answers, or when the same answers produced at least six varying lines covering at least a quarter of the distinct lines. Smaller differences count as common. A route can hear a specific line in a common meeting.

These figures describe variation across the entire sample. Two particular runs can still be quite similar. The next comparison should include the average across pairs, the number of distinct passages actually heard and any content with no witness. The biggest gap was Chapter 7, where changes within shared scenes outnumbered different appointments. The added service meetings address that gap. Check the resulting workload as well as the percentages.

## Release checks

The latest local inventory contains 235 conditional passages in 37 scenes, 29 optional meetings, 15 map notices, 20 articles and their social coverage. These are authored counts. Verify reach independently. The distinction matters for rare branches and competing items in a news edition.

1. In the development checkout inspect the final logs in the directory above the repository, `govAll2.log`, `govBuild.log` and `govReplay.log`. If interrupted or failing, fix the cause and run again.
2. Run `npm test -- --maxWorkers=4 --minWorkers=1` and `npm run build`. In PowerShell use `npm.cmd` where needed. Keep the in-progress demo and interface changes separate.
3. Reproduce the full set of calendars in PowerShell with the following commands. The replay and summary script belong to the implementation work. A missing replay test on main means that checkout lacks the implementation.

```powershell
$env:GOV120 = '../gov120.json'
node node_modules/vitest/vitest.mjs run tests/routes/gov120-replay.test.ts -t 'replays the GOV'
Remove-Item Env:GOV120
node tools/gov120-summary.mjs ../gov120.json --unseen
```

4. Compare `late` with `pool`, `motor` with `base`, and `payment` with both `base` and `extra`. Verify the text in the readings against the final replay, including which social posts made it into the edition. Recheck the debt example with arrears.
5. Verify the checkout on top of current main before publishing. The project files are `content/briefings.json`, `content/scenes/term/gov-*.md`, `content/news/gov-*.md`, `content/popups.json`, `content/social.json`, the two files for briefings and schema in `src/content`, `src/core/control.ts`, the delivery, exports, growth, integrity, social, term and term-story modules in `src/game`, the two GOV-120 replay and regression tests, and the matching labels fixture. Update the task board when the verified game changes land.
