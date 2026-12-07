## Original BAL-01 runs against fixed-seed replays

| Run | BAL-01 (random seed) | baseline-seed1 | baseline-seed4 | baseline-seed5 | First difference in choices (BAL-01 vs baseline-seed1) |
|---|---|---|---|---|---|
| G2 | +44%, won | +57.3%, won round 1 (R1 58%) | +57.3%, won round 1 (R1 58%) | +57.3%, won round 1 (R1 58%) | 6.3 term-arenza |
| G10 | +9.2%, lost to solano | +8%, lost round 1 (R1 8%) | +8%, lost round 1 (R1 8%) | +8%, lost round 1 (R1 8%) | 3.1 p2-contractor |
| G11 | +9.9%, lost to solano | +9.5%, lost runoff (R1 31%, R2 44%) | +9.9%, lost runoff (R1 32%, R2 45%) | +9.9%, lost runoff (R1 32%, R2 45%) | 5.2 party-veldra-record |

Runs not listed are identical in GDP and winner across the original and every seed.

## baseline-seed1: duplicate plays, substitutions, unmatched picks

- 71 runs, 58 distinct turn histories, 62 distinct executed choice lists.
- Identical turn histories: A-L4 = A-L3-uncorrected; B-L3 = B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L1 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1; P3 = P4; S0 = S5.
- Identical executed choices: A-L4 = A-L3-uncorrected; B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1.
- Plans the game refused or replaced (11 runs):
  - A-L3: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L4: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L5: term-final-allocation: budget not signed (fund: health=regular, education=regular, planning=high)
  - A-L3-uncorrected: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - B-L4: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular)
  - B-L3-uncorrected: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular); term-final-allocation: budget not signed (cash: health=high, education=high, planning=high, defense=regular)
  - S0: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S1: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S2: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S3: term-first-allocation: budget not signed (ceiling: planning=high, health=high, justice=regular, defense=regular, intelligence=regular, chief_of_staff=regular); term-first-allocation: signed the default totals instead; term-midterm-allocation: budget not signed (cash: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S4: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
- Requested options shown locked or unaffordable, another taken (0 runs):
- Played scenes where none of the route's requests was taken (30 runs; stale or unreachable picks):

  | Scene | Requested | Last option taken | Runs |
  |---|---|---|---|
  | term-mandate-justice | /keep the current instructions/ | ""Keep it sealed for now."" | 28 runs: A-L1, A-L2, A-L3, A-L4, A-L5, A-L3-uncorrected, ... |
- Early endings: G17 coup @7.3; N2 coup @7.1; R4 coup @7.3.
- Lara not on the ballot: none.
- Overdue peak reached only after the last turn end: none.

## baseline-seed4: duplicate plays, substitutions, unmatched picks

- 71 runs, 58 distinct turn histories, 62 distinct executed choice lists.
- Identical turn histories: A-L4 = A-L3-uncorrected; B-L3 = B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L1 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1; P3 = P4; S0 = S5.
- Identical executed choices: A-L4 = A-L3-uncorrected; B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1.
- Plans the game refused or replaced (11 runs):
  - A-L3: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L4: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L5: term-final-allocation: budget not signed (fund: health=regular, education=regular, planning=high)
  - A-L3-uncorrected: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - B-L4: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular)
  - B-L3-uncorrected: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular); term-final-allocation: budget not signed (cash: health=high, education=high, planning=high, defense=regular)
  - S0: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S1: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S2: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S3: term-first-allocation: budget not signed (ceiling: planning=high, health=high, justice=regular, defense=regular, intelligence=regular, chief_of_staff=regular); term-first-allocation: signed the default totals instead; term-midterm-allocation: budget not signed (cash: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S4: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
- Requested options shown locked or unaffordable, another taken (0 runs):
- Played scenes where none of the route's requests was taken (30 runs; stale or unreachable picks):

  | Scene | Requested | Last option taken | Runs |
  |---|---|---|---|
  | term-mandate-justice | /keep the current instructions/ | ""Keep it sealed for now."" | 28 runs: A-L1, A-L2, A-L3, A-L4, A-L5, A-L3-uncorrected, ... |
- Early endings: G17 coup @7.3; N2 coup @7.1; R4 coup @7.3.
- Lara not on the ballot: none.
- Overdue peak reached only after the last turn end: none.

## baseline-seed5: duplicate plays, substitutions, unmatched picks

- 71 runs, 58 distinct turn histories, 62 distinct executed choice lists.
- Identical turn histories: A-L4 = A-L3-uncorrected; B-L3 = B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L1 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1; P3 = P4; S0 = S5.
- Identical executed choices: A-L4 = A-L3-uncorrected; B-L4 = B-L3-uncorrected; C-L1 = C-L2; D-L2 = E-L2 = T3; D-L4 = D-L5 = D-L3-uncorrected; E-L4 = E-L3-uncorrected; G12 = T1.
- Plans the game refused or replaced (11 runs):
  - A-L3: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L4: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - A-L5: term-final-allocation: budget not signed (fund: health=regular, education=regular, planning=high)
  - A-L3-uncorrected: term-final-allocation: budget not signed (cash: health=regular, education=regular, planning=high)
  - B-L4: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular)
  - B-L3-uncorrected: term-midterm-allocation: budget not signed (cash: health=high, education=high, planning=regular); term-final-allocation: budget not signed (cash: health=high, education=high, planning=high, defense=regular)
  - S0: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S1: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S2: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S3: term-first-allocation: budget not signed (ceiling: planning=high, health=high, justice=regular, defense=regular, intelligence=regular, chief_of_staff=regular); term-first-allocation: signed the default totals instead; term-midterm-allocation: budget not signed (cash: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
  - S4: term-midterm-allocation: budget not signed (fund: planning=high, health=high, justice=regular, defense=high, intelligence=regular, chief_of_staff=regular, education=high)
- Requested options shown locked or unaffordable, another taken (0 runs):
- Played scenes where none of the route's requests was taken (30 runs; stale or unreachable picks):

  | Scene | Requested | Last option taken | Runs |
  |---|---|---|---|
  | term-mandate-justice | /keep the current instructions/ | ""Keep it sealed for now."" | 28 runs: A-L1, A-L2, A-L3, A-L4, A-L5, A-L3-uncorrected, ... |
- Early endings: G17 coup @7.3; N2 coup @7.1; R4 coup @7.3.
- Lara not on the ballot: none.
- Overdue peak reached only after the last turn end: none.

