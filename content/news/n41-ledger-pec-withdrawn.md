---
id: n41-ledger-pec-withdrawn
after_scene: term-pec-vote
paper: ledger
chapter: 4
turn: 1
when: "flag.pec_withdrawn && !(flag.vote.term_lessa == 'passed' || (flag.vote.term_pec == 'passed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_lessa == 'failed' || (flag.vote.term_pec == 'failed' && (flag.pec_representation == 'population' || flag.pec_representation == 'output'))) && !(flag.vote.term_pec == 'passed' && flag.pec_authority == 'state' && !flag.vote.term_lessa && flag.pec_representation != 'population' && flag.pec_representation != 'output') && !(flag.pec_deferred)"
priority: 1
# ⚙️ 4.1 term-pec-vote, the package withdrawn (pec_withdrawn): feeds the impasse meter.
---

# Government Withdraws Its Constitutional Text

The government has taken its constitutional package off the Senate's table. The current rules stand. Senator Augusta Lessa called the withdrawal 'an answer, though not to the question'. The Ledger expects the question back within the year.
