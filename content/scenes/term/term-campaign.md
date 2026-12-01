---
id: term-campaign
title: "Before the Hall Opens"
kind: briefing
location: capital
chief_of_staff: true
required: true
scheduled: true
when: "flag.candidate"
order: 1
background: president-office
portraits: []
chapter: 8
turn: 2
---

## opening

> **Campaign aide:** "The stations will take a statement when you are ready. The commission keeps the ballot as filed. Your name stays on it."

⚙️ Added in the skeleton pass: the aide opens with the claim chosen at the record review (`record_focus`, 7.1) and with who is standing with her (`coalition_offer.*`, `cv_price`, `fff_endorses`). One line each, read from a clipboard.

> `[if: flag.record_focus == 'services']` **Campaign aide:** "The first banner is the clinics and the schools. It is what you chose in February, and it is on every platform."

> `[if: flag.record_focus == 'works']` **Campaign aide:** "The first banner is the works. Minister Marne has asked to travel with you."

> `[if: flag.record_focus == 'reforms']` **Campaign aide:** "The first banner is the new rules. We have one sentence for each, as you asked."

> `[if: flag.record_focus == 'honest']` **Campaign aide:** "The first page says what was not finished. The volunteers were nervous about it."

> `[if: flag.coalition_offer.cv == 'accepted' && flag.candidate != 'cv']` **Campaign aide:** "The Vanguard's speakers will share two platforms with us."

> `[if: flag.coalition_offer.ca == 'accepted']` **Campaign aide:** "Roan Telves has sent a letter of support."

> `[if: flag.fff_endorses == 'solano']` **Campaign aide:** "Faith and Family's pastors are reading Solano's name from the pulpit in Tapira and Mognagna."

⚙️ Where a visit counts (election dossier 7.2 item 2). The aide names the two states where the race is closest (`record.closest.<region>`, engine) and, when `record.first_round_risk`, says the danger is the first round. The calendar allows three stops. No figures. Tone: practical, a list read from a clipboard.

> **Campaign aide:** "The calendar allows three stops. Two states are close enough for a visit to change something."

> `[if: flag.record.closest.ibicui]` **Campaign aide:** "Ibicuí is one of them."

> `[if: flag.record.closest.mognagna]` **Campaign aide:** "Mognagna is one of them."

> `[if: flag.record.closest.tekoku]` **Campaign aide:** "Tekoku is one of them."

> `[if: flag.record.closest.tapira]` **Campaign aide:** "Tapira is one of them."

> `[if: flag.record.closest.ibira]` **Campaign aide:** "Ibira is one of them."

> `[if: flag.record.first_round_risk]` **Campaign aide:** "The canvass has you third. The danger is this round, not the next one."

⚙️ The second round, read before it happens (election review round 2, T28): `record.runoff_read` (safe / close / at_risk) and `record.runoff_rival` (lucas / pm / solano) come from the same count the commission will make. One line, only when a second round is in sight and it is not safe. No figures. Tone: the same clipboard.

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'solano']` **Campaign aide:** "If it goes to a second count, the others' voters go to Solano. On today's canvass that count is not ours."

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'lucas']` **Campaign aide:** "If it goes to a second count, Solano's voters go to Lucas Belzens. On today's canvass that count is not ours."

> `[if: flag.record.runoff_read == 'at_risk' && flag.record.runoff_rival == 'pm']` **Campaign aide:** "If it goes to a second count, Solano's voters go to the Movement's name. On today's canvass that count is not ours."

> `[if: flag.record.runoff_read == 'close']` **Campaign aide:** "If it goes to a second count, the others' voters go to one name. That count would be close."

⚙️ No withdrawal (author's decision D3, review round 2): she decided whether to run before she filed. The two answers left are to campaign or to stop appearing; her name stays on the ballot in both.

1. **"Continue with the public appearances."** `[flag: campaign_active = true]`
2. **"End the appearances. Keep my name on the ballot."** `[flag: campaign_stopped = true]`
