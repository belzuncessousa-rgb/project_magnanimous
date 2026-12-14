---
id: gov-inquiry
title: "The contracts register"
kind: briefing
location: capital
required: false
chapter: 7
turn: 3
when: "turn == 3 && (flag.anticorruption_formed && (nation.graft >= 1 || flag.lara_benefit || flag.corruption))"
background: president-office
portraits: [salgado]
---

## opening

> **Renata Salgado:** "The department has asked for access to the original tenders. The request covers the executive office as well as the ministries."

> `[if: flag.lara_benefit]` **Renata Salgado:** "Your declaration names a company on the list of contractors. If you release it, the Senate can ask for the payment records."

> `[if: flag.constitution.immunity == 'president' || flag.constitution.immunity == 'both']` **Renata Salgado:** "The immunity clause limits proceedings while you're in office. It leaves you free to release your own papers."

1. **"Send the records required by law."** `[flag: register_reply = statutory]`
   ↳ > **Renata Salgado:** "I'll send the schedule with the files."
2. **"Include my interests and publish the register."** `[flag: register_reply = full]` `[ca opinion +1]` `[media opinion +1]`
   ↳ > **Renata Salgado:** "The department can issue its own findings. We'll publish the register separately."
3. **"Hold back the annexes for a cabinet review."** `[flag: register_reply = delay]` `[flag: corruption += 1]` `[salgado loyalty -1]`
   ↳ > **Renata Salgado:** "I'll record the delay. The request will remain open."

→ END
