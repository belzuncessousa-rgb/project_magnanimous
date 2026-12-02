---
id: n62-canopy-drain-low
paper: canopy
chapter: 6
turn: 2
when: "!(crisis.brain_drain.meter >= 5.2 && !flag.crisis_brain_drain) && flag.crisis.last_ordinary_turn != turnIndex - 1"
priority: 3
# ⚙️ Low end of the brain_drain meter: research funded, a hub, or Strawberry protected.
---

# More Engineering Graduates Are Staying

Fewer of last year's engineering graduates from the Federal University of Tekoku left the country than in any year of the past ten, according to the university's survey. Asked why they stayed, most named a job. The rector hopes it lasts.
