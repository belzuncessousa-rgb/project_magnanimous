---
id: term-last-interview
title: The Last Interview
kind: personal
location: capital
chapter: 8
turn: 2
required: false
when: "flag.retired || flag.withdrawn || (flag.campaign_active && !flag.campaign_stopped)"
background: president-office
follows: term-final-address   # merged by meeting (revision, December 2026): the interview is given on the way out of the hall
---

## opening

The interviewer asks whether you can hear her through the earpiece. When you tell her you can, she moves her notes out of the way of the glass of water.

> **Interviewer:** "I'd like to start with a question we sent to your office yesterday. If someone is still waiting for a decision when the term ends, how do they find out who has their file?"

1. **"Tell her about the outstanding requests."** `[flag: interview_record = requests]`
   ↳ > **Lara Vento:** "The handover has a list of the requests we still owe answers to. It gives the office that holds each request."
2. **"Give her the verified operating notice."** `[show if: flag.project1_operating || flag.project2_operating]` `[flag: interview_record = delivery]`
   ↳ > **Lara Vento:** "The local office can tell you which addresses the first phase covers. The places still waiting are on their own page."
3. **"Keep the interview to the announced dates."** `[flag: interview_record = dates]`
   ↳ The interviewer looks down at the second question, then slides that page under the first.

→ END
