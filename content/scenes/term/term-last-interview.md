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

`[if: flag.interview_record != 'dates' && (flag.debt_second == 'zharan' || (done.power-sadrah-port && flag.zharan_port) || flag.export_agreement == 'concession' || flag.security_coop.federation == 'full')]` `→ foreign-papers`

→ END

## foreign-papers | The Agreements

The interviewer takes a folded cutting from under her notes. A reader's question is pencilled in the margin.

> `[if: flag.debt_second == 'zharan']` **Interviewer:** "A reader saw Katanaí listed in the refinancing agreement. What does a berth have to do with interest payments?"

> `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'berth']` **Interviewer:** "A reader who works at the port asks what happens when a Zharani ship and another paying customer both want the berth on Tuesday morning."

> `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'lease']` **Interviewer:** "One of the crane drivers sent us the hiring clause from the terminal lease. He wants to know who his daughter would work for if she took a job there."

> `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'refused']` **Interviewer:** "Mr. Sadrah asked for a place at Katanaí. A shipping agent has written to ask what you agreed to give him."

> `[if: flag.debt_second != 'zharan' && (!done.power-sadrah-port || !flag.zharan_port) && flag.export_agreement == 'concession']` **Interviewer:** "An exporter wants to know what happens if she offers the best price on the next ore contract. Can someone else still take it?"

> `[if: flag.debt_second != 'zharan' && (!done.power-sadrah-port || !flag.zharan_port) && flag.export_agreement != 'concession' && flag.security_coop.federation == 'full']` **Interviewer:** "A family on the upper Ibira asks where someone arrested under the river agreement might stand trial. Could the case go abroad?"

1. **"Answer the reader's question."** `→ END`
   ↳ > `[if: flag.debt_second == 'zharan']` **Lara Vento:** "The bank took over part of the Fund debt at a lower rate. It asked for security. We agreed to put a lease at Katanaí behind those payments."
   ↳ > `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'berth']` **Lara Vento:** "The port office books both ships. Either can pay for the berth. The agreement gives Zharan no place ahead of another customer."
   ↳ > `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'lease']` **Lara Vento:** "The operator hires locally and brings its own supervisors. That's on the first page. The lease runs for thirty years."
   ↳ > `[if: flag.debt_second != 'zharan' && done.power-sadrah-port && flag.zharan_port == 'refused']` **Lara Vento:** "He went home without a berth or a lease. His ships use the ordinary booking office."
   ↳ > `[if: flag.debt_second != 'zharan' && (!done.power-sadrah-port || !flag.zharan_port) && flag.export_agreement == 'concession']` **Lara Vento:** "Yes. Arennian buyers can match her price before the contract is signed. I gave them that right for the next sale."
   ↳ > `[if: flag.debt_second != 'zharan' && (!done.power-sadrah-port || !flag.zharan_port) && flag.export_agreement != 'concession' && flag.security_coop.federation == 'full']` **Lara Vento:** "Yes. The agreement covers a joint post and extradition. A case can go before a Federation court."
2. **"Have my office send the relevant clause to your reader."** `→ END`
   ↳ > **Interviewer:** "I'll give your office our address. We can forward the answer without printing the reader's name."
