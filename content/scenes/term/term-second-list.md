---
id: term-second-list
title: "After the Election"
kind: briefing
location: capital
required: true
chief_of_staff: true
chapter: 7
turn: 3
when: "flag.service_renewal == 'bound' && !flag.service_closed && !flag.service_public"
background: president-office
portraits: [kesht, keln, mertens]
---

## opening

The first page is a list of appointments that expire at the end of your term. The second is headed "Continuity". Most of the names are the same.

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "The Movement's district secretaries want you on the ticket. They also want a guarantee that you'll keep every one of these people in office if you win."

> `[if: flag.political_service == 'presidency']` **Lara Vento:** "What if I lose?"

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "That's why I brought you the second page. Some of them would be willing to contest the result even if our own people say it's right."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "I have a conference in two days. Your district people have put down a motion to keep the appointments in Vanguard hands whoever wins the election."

> `[if: flag.political_service == 'vanguard']` **Lara Vento:** "They think the next president will agree to that?"

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "They think they can keep you in office on a disputed return. I told them what I thought of that. They asked me to put it to you anyway."

> `[if: flag.quay_voice != 'commission']` **Caio Mertens:** "They said the dock committee was with them. I rang the delegates. It was news to them."

> **Darian Kesht:** "When the commission publishes a count, the ministry will send you the figures we received. I won't put my name to any others."

1. **"No second list. Tell them I'll accept the count."** `[flag: return_commitment = declined]` `→ END`
   ↳ > **Caio Mertens:** "I'll take that answer back myself."
2. **"Give them the appointments. I want their backing if I challenge a defeat."** `[flag: return_commitment = agreed]` `[flag: path_harden += 1]` `[flag: corruption += 1]` `→ signed`
3. **"End the political office now. I won't make that bargain."** `[flag: return_commitment = disbanded]` `[flag: service_closed = true]` `→ END`
   ↳ > **Darian Kesht:** "I'll send the appointments back to the ministries."

## signed

`[flag: campaign_petition = true]` Mertens sets a smaller envelope on the second page.

> **Caio Mertens:** "This one's from the district officers. They want to come back to you once the parties have named their candidates."

> `[if: flag.valadares_order == 'refused']` **Darian Kesht:** "They're the people who sent you the letter about Valadares. You know my view of them."

> `[if: flag.political_service == 'vanguard']` **Ziara Keln:** "If you turn up at the conference, somebody is going to ask you to read that page aloud."

> `[if: flag.political_service == 'presidency']` **Caio Mertens:** "All right. They have your word. If you stand for somebody else, I hope you know what theirs is worth."

→ END
