# Lara's campaign | Final systems review

Campaign scope is one term, eight chapters and 24 turns, with early endings. Claude's delivery stopped after `52db518` and `e3beea3`. ChatGPT integrated them at `9b996c8`, completed freight and checked both the engine and the new encounters. The narrative milestones are `480b982` and `8090515`. The active checkout remains on `narrative/final-scene-pass`. See the [route review](../story/production/FIRST-TERM-ROUTE-REVIEW.md) for the player journeys and [separate device and release checks](../story/production/RELEASE-VALIDATION.md) for work outside campaign acceptance.

## What the president can change

| Area | Immediate or historical fact | Lasting effect or rule | Player evidence |
|---|---|---|---|
| Education | Training delivered at the hill schools moves the regional percentage and its target together. | Recurring paid provision moves the target. The percentage closes a quarter of the gap each turn. Positive target increments taper above 80. Both values remain in 0 to 100. | Visit at 5.2, local appointments at 40 in Mognagna in 7.2, relief and bus fallbacks. Inspect the current value even when the target has crossed 40. |
| Higher education | A research placement request identifies supervisors. A building alone creates no supervisor. | Campus delivery is 25% base, up to 25% staffed provision, 12.5% local preparation and 37.5% partner. Preparation reaches its maximum after four points of local progress excluding the campus payoff. Undelivered teaching can catch up without awarding earlier growth again. | A working campus, funded higher education, a partner, the survey and 80 in Tekoku permit evening practicals in 7.1. The ordinary reduced class remains available. |
| Tax and debt | Signing changes the rate. Debt brings money and future service. | Domestic output times tax rate times collection factor, plus trade receipts. The retained share enters regional reinvestment. The tax rate also enters national growth. Overdue bills reduce paid delivery. | Forecast before the vote, Fontes's gap, arrears settlement and the later record. The tax test holds the state fixed and checks all three channels. |
| Planning and public credit | An award and an opening are separate. The bank receives capital when selected. | Infrastructure, education, health, stability and technology already feed production. Construction, operation, ownership and delivery enter growth separately. | Mognagna uniforms reach repeat orders at infrastructure 42 and stability 60. Freight or insurance explains the missed payment. A later improvement changes testimony. |
| Health and transfers | An extra shift gives an immediate service. A reassignment displaces another appointment. | Paid provision changes health and household resources. Access depends on control. Those inputs enter living conditions. | The clinic estimate has to be requested. Reassignment needs the funded programme and an uncut total. The desk and family record what happened. |
| Justice and labour | Filing, investigation and an enforceable settlement are separate events. | The judicial target changes which region or institution benefits. Anticorruption affects discovery and graft. Compact delivery depends on an actual agreement. | Land registers, case hearings, two payrolls at the quay and the dated small-firm exemption. |
| Intelligence and diplomacy | A lead records what was known at that date. It cannot itself settle a crisis. | The domestic and foreign services observe different risks. Relations and existing commitments constrain later terms. | Impasse note before the draft, the two shipping quotes before the Strait answer, competing creditors, customs and an independent rail review. |
| Coalition and identity | A promise can be made, delivered or broken. A syllabus pact may be withdrawn. | The coalition office improves party relations and the view of the vote. Cultural reach changes international influence and enables a shared broadcast at 45. | The bench meetings, constitutional votes and school recording. The national exchange and compulsory text both move IDEN but steer the Front differently. |
| Election and continuity | Ballot access, withdrawal and an interrupted term remain distinct. | Local living conditions, political support, scandals, competition and constitutional rules reach the count. | Rival and personal encounters, nominations, regional stops, the count or early ending, handover and household epilogues. |

### Six projects

1. A survey road is insufficient for ore. A producing mine can sell under standard or priority terms. An actual priority shipment lets the president give up priority later. The buyer's earlier benefit and earlier household losses stay in history.
2. An operating campus uses the staffing and preparation formula above. In the [campus comparisons](fin-01/campus.md), the prepared routes reach 100%, the empty extra order delivers 25%, and late staffing without a partner brings that route to 50% at 7.1. Two attempted extra orders were unaffordable. They are recorded as such.
3. Water changes Mognagna health and stability. Control of access is remembered. An operating railway and the earlier diplomatic meeting can give the growers an export offer.
4. The railway changes Tapira's connections and requires a dispatched, unsuspended order for its own buyer. Releasing that buyer's slots leaves the ore contract intact.
5. The river network brings local transport and household gains. The presses require a separate booking. A missed connection, a paid bus and refusal are distinct. Any of four operating slots can reopen the meeting. A blocked port or producing region cannot report a shipment. Ore and oil share Ibira capacity and the port is credited only once. Transient shipment markers clear before each calculation.
6. Housing and sanitation change health and household resources in Ibicui. Charges and the operator affect delivery. A partial opening does not imply completion of every neighbourhood.

These links preserve history when an act itself matters. A threat, a promise, consent to a contract or a person's resignation should remain a fact even if an indicator later recovers. No general coherence score, universal second infrastructure penalty or ideological winner override was added.

## What changed under matched decisions

At seed 1 the services route G1 ends at +15.6% GDP with a household index of 53.9. The market route G2 reaches +44.1% and 52.0. The growth-maximising line reaches +120.5% but only 35.1 for households. All three elect Lara. G15 cuts every department, loses 21.1% of GDP and loses the election. G17 ends early in a coup at -10.2%. The inactive N1 control contracts by 11.7%. These outcomes persisted at seeds 4 and 5. Decisions carried more weight than the random draws in this sample.

In the ore pair, E-L3 and E-L3-uncorrected make the same initial deal. Only the first revises it. GDP growth drops from 57.5% to 53.5%, household resources rise from 46.8 to 51.0 and approval rises from 56.4 to 57.3. Both governments win. This is a trade a player could reasonably take in either direction.

A separate election check at seed 1 returned 14 wins in 17 coherent cases and 8 losses in 9 careless cases, including an early ending and a forced hearing variant. Neglecting Mognagna alone could still yield a victory. The campaign changed the winner in 7 of the 24 ordinary elections it reached. The former diagnostic counted an interrupted term as a loss and omitted it from the denominator. The corrected report uses the same cases on both sides.

In G1 at 7.1 Mognagna stands at 43.3 with a target of 45.5. The regional display should show the first percentage. A second calendar keeps the initial programme off, still requests the survey and can pay for relief after the single local pass. The paired calendar tests use seed 1 for reproducibility.

## Reproduce

Use PowerShell from the narrative checkout. The ordinary suite includes calendar walks and boundary tests. The longer studies are opt-in. Their JSONL records contain one row per scripted route.

```powershell
npm.cmd test -- --reporter=dot --maxWorkers=5 --minWorkers=1
npm.cmd run build
$env:FIN01='campus'
npm.cmd test -- tests/routes/fin01.test.ts -t 'campus paths'
$env:FIN01='education'
foreach ($seed in 1,4,5) {
  $env:FIN01_SEED="$seed"
  $env:FIN01_DIR="../finseed$seed"
  npm.cmd test -- tests/routes/fin01.test.ts -t 'reachable education'
}
Remove-Item Env:FIN01,Env:FIN01_DIR,Env:FIN01_SEED
```

See [regional checkpoints](fin-01/education.md) and [matched results](fin-01/controls.md). The main sample is intentionally strategy-heavy. Its win count is not a player win probability. A separate fresh-start campus walkthrough exercises the evening threshold outside the main sample. No claim of exhaustive coverage of arbitrary combinations or of external player usability is made.
