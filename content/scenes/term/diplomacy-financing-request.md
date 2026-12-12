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

Fontes opens the domestic estimate at the page that shows how much Treasury would pay before work starts. Aroun has brought her notes from the meetings with the delegations.

> **Alexander Fontes:** "I'll bring this along when we review the bids. If we're considering a foreign loan, I'd like to know how much goes to the builder and how much the bank keeps. I'd also like to know what they'll ask you to sign besides the loan."

> `[if: flag.zharan_financing]` **Celeste Aroun:** "Sadrah's memorandum puts the proposal in writing. I can ask his bank to price the orders it would cover and tell us which suppliers it would require."

> `[if: flag.zharan_financing_studied && !flag.zharan_financing]` **Celeste Aroun:** "You told Sadrah we'd look at his proposal. I have my notes from that meeting. If you want the bank to put a price on it, I'll write to him."

Marne leaves a copy of the estimate with Aroun.

> **Tobias Marne:** "Once we have offers in writing, I can tell you which ones actually cover the work. I'll wait for a signed order before I give the site a start date."

1. **"Ask for a complete offer."** `[show if: done.p2-pryce || (done.p2-sadrah && (flag.zharan_financing || flag.zharan_financing_studied))]` `→ lenders`
2. **"Work from the domestic estimate."** `[flag: project_financing_instruction = domestic]` `→ END`
   ↳ > **Alexander Fontes:** "I'll put the domestic figures in the award folder. When you see the order, we'll go over what it covers and whether we have the money for it."
3. **"Hold the financing decision and this round's award."** `[flag: project_financing_instruction = reserve]` `[flag: project1_held = true]` `→ END`
   ↳ Marne takes his copy back.
   ↳ > **Tobias Marne:** "I'll keep the figures for the next investment review. The site can leave the dates open."

## lenders

Aroun turns to a clean page in her notes.

1. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 1]` `[flag: pryce_financing_project = 1]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
2. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 2]` `[flag: pryce_financing_project = 2]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
3. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 3]` `[flag: pryce_financing_project = 3]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
4. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 4]` `[flag: pryce_financing_project = 4]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
5. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 5]` `[flag: pryce_financing_project = 5]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
6. **"Ask Pryce for the Federation's terms."** `[show if: done.p2-pryce && !flag.pryce_financing_project && flag.great_project == 6]` `[flag: pryce_financing_project = 6]` `→ lenders`
   ↳ > **Celeste Aroun:** "Pryce can give us the name of the bank. I'll ask him for the payment dates in the same letter."
7. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 1]` `[flag: zharan_financing_project = 1]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
8. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 2]` `[flag: zharan_financing_project = 2]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
9. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 3]` `[flag: zharan_financing_project = 3]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
10. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 4]` `[flag: zharan_financing_project = 4]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
11. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 5]` `[flag: zharan_financing_project = 5]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
12. **"Ask Sadrah for Zharan's terms."** `[show if: done.p2-sadrah && !flag.zharan_financing_project && (flag.zharan_financing || flag.zharan_financing_studied) && flag.great_project == 6]` `[flag: zharan_financing_project = 6]` `→ lenders`
   ↳ > **Celeste Aroun:** "I'll ask Sadrah to mark the orders his bank would cover. Marne can check the supplier list against the estimate."
13. **"Return to the financing schedule."** `→ opening`
14. **"Let Treasury follow up on the requests."** `[show if: flag.pryce_financing_project || flag.zharan_financing_project]` `[flag: project_financing_instruction = request]`
   ↳ Fontes takes the estimate with him. Aroun keeps the page with the requests so she can send them to the embassies.
