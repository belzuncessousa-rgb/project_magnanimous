---
id: term-senate-warning
title: Caio Stays Behind
kind: briefing
location: capital
token: congress
required: true
when: "(chapter == 6 || (chapter == 7 && turn <= 2)) && crisis.legitimacy >= 0.65 && !flag.legitimacy_warned && !flag.crisis_legitimacy"
portraits: [mertens]
background: vp-office
---

⚙️ The warning before the Senate's delegation (endings dossier NEW 3; merged plan draft 2, section B: a warning by a character at least one turn before every terminal event). Short. It appears when the legitimacy meter has reached its threshold: a government that has lost the street, the benches and the budget at once (never one of them alone). Mertens says, alone and before anyone else does, that the benches are talking about asking her to step aside, and that he was asked to carry the message and said not yet. It writes `legitimacy_warned`; the delegation (`term-senate-delegation`) can come at the next turn end if the count still stands, and never before. Tone: tired, loyal, uncomfortable; he collects for the coalition and this is the bill he least wants to present.
⚙️ Earlier decisions answered for, each in one line and only when true: the reduced budget of 2.2 (`budget_outcome`), the strike left open (`strike_unresolved`), the impasse on the seats (`crisis_impasse`), the benches' list left unpaid at 6.2 (`bench_debts == 'broken'`). No decision is taken here: the two answers only set the tone Mertens carries back, and nothing reads them.

## opening

The meeting ends and the others go. Caio Mertens stays in his chair, turning his pen over.

> `[flag: legitimacy_warned = true]` **Caio Mertens:** "I'd rather you heard this from me. The benches met on Tuesday without us. Yours and mine both. They talked about asking you to step aside before the campaign."

> `[if: flag.budget_outcome == 'reduced']` **Caio Mertens:** "You remember what they took out of the budget last time? They’re already asking the whips where they could cut the next one."

> `[if: flag.strike_unresolved]` **Caio Mertens:** "They keep coming back to the port. The strike file is still open. People want to know who can get both sides back to the table."

> `[if: flag.crisis_impasse]` **Caio Mertens:** "They’re still getting calls from home about how many senators they’ll have. They’d like to know what came of all those sittings."

> `[if: flag.bench_debts == 'broken']` **Caio Mertens:** "Odel brought the list of things you promised the benches. The people who put their names to it have been asking him which promises are still in the estimates."

> **Caio Mertens:** "They asked me to set a time for a delegation. I told them I'd speak to you first. If the benches still take the same view when they meet again, they'll come to put the request themselves."

1. **"Thank you for telling me, Caio."**
   ↳ > **Caio Mertens:** "Give me something I can take back when they ask what you said."
2. **"Is it my chair they want, or yours?"**
   ↳ > **Caio Mertens:** "They want a candidate who can win. I don't want your office. I've seen what it does to people."

→ END
