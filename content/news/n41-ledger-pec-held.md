---
id: n41-ledger-pec-held
after_scene: term-pec-vote
paper: ledger
chapter: 4
turn: 1
when: "flag.pec_deferred && !(flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_lessa == 'failed' || (flag.vote.term_pec == 'failed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_pec == 'passed' && flag.pec_authority == 'state' && !flag.vote.term_lessa && flag.pec_representation != 'population' && flag.pec_representation != 'output')"
priority: 1
# ⚙️ 4.1 term-pec-vote, 'hold for the next sitting' (pec_deferred). Lessa has a date; the second reading (5.2) answers.
---

# Constitutional Package Held for the Next Sitting

The government did not call the vote on its constitutional package. The text stays on the clerk's table until the next sitting. Senator Augusta Lessa said she has waited two years and can read a calendar. Her own motion on Senate seats stays ready.
