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

> `[if: flag.budget_outcome == 'reduced']` **Caio Mertens:** "They start from the budget. They cut it once and found that nothing happened to them."

> `[if: flag.strike_unresolved]` **Caio Mertens:** "They count the port. A year, and nobody has signed anything."

> `[if: flag.crisis_impasse]` **Caio Mertens:** "They count the seats. The Senate has been voting on procedure since the spring."

> `[if: flag.bench_debts == 'broken']` **Caio Mertens:** "And they count the list Odel read you, which nobody paid."

> **Caio Mertens:** "They asked me to bring it to you as a delegation. I said not yet. I can say that once. If the numbers look the same next month, I'll be standing here with other people."

1. **"Thank you for telling me, Caio."**
   ↳ > **Caio Mertens:** "Don't thank me. Give me something to tell them."
2. **"Is it my chair they want, or yours?"**
   ↳ > **Caio Mertens:** "They want a candidate who can win. I don't want your office. I've seen what it does to people."

→ END
