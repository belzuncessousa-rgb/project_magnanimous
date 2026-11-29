---
id: diplomacy-financing-request
title: "The Pages the Bank Will Sign"
kind: briefing
location: capital
required: false
background: president-office
portraits: [fontes, marne, aroun]
chapter: 3
turn: 2
when: "flag.great_project >= 1 && (done.p2-pryce || done.p2-sadrah) && !flag.project1_awarded && !flag.project1_held"
---

## opening

Fontes puts the domestic estimate under a paperweight. Beside it lies the record of the discussions with the foreign delegations.

> **Alexander Fontes:** "I need a lender's name, the work they will finance, the full repayment schedule and every right they want in exchange. Marne can only give contractors dates against funded orders."

> `[if: flag.zharan_financing]` **Celeste Aroun:** "Sadrah promised a memorandum. I'll ask which orders their bank would actually finance and whether its supplier requirement can be priced separately."

1. **"Ask for a complete offer."** `[show if: done.p2-pryce || (done.p2-sadrah && (flag.zharan_financing || flag.zharan_financing_studied))]` `→ lenders`
2. **"Work from the domestic estimate."** `[flag: project_financing_instruction = domestic]` `→ END`
   ? > **Alexander Fontes:** "I'll ask Marne for the work we can support from existing authority. If the first section is too expensive, he'll bring back a smaller one."
3. **"Hold the financing decision and this round's award."** `[flag: project_financing_instruction = reserve]` `[flag: project1_held = true]` `→ END`
   ? > **Tobias Marne:** "I'll keep the estimate open for the next investment review."

## lenders

1. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 1]` `[flag: pryce_financing_project = 1]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
2. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 2]` `[flag: pryce_financing_project = 2]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
3. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 3]` `[flag: pryce_financing_project = 3]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
4. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 4]` `[flag: pryce_financing_project = 4]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
5. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 5]` `[flag: pryce_financing_project = 5]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
6. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 6]` `[flag: pryce_financing_project = 6]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
7. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 1]` `[flag: zharan_financing_project = 1]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
8. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 2]` `[flag: zharan_financing_project = 2]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
9. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 3]` `[flag: zharan_financing_project = 3]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
10. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 4]` `[flag: zharan_financing_project = 4]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
11. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 5]` `[flag: zharan_financing_project = 5]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
12. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 6]` `[flag: zharan_financing_project = 6]` `→ lenders`
   ? > **Celeste Aroun:** "I'll ask their office to name the lender and return a full schedule for this project."
13. **"Return to the financing schedule."** `→ opening`
14. **"Let Treasury follow up on the requests."** `[show if: flag.pryce_financing_project || flag.zharan_financing_project]` `[flag: project_financing_instruction = request]`
