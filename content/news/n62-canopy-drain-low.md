---
id: n62-canopy-drain-low
paper: canopy
chapter: 6
turn: 2
when: "!(crisis.brain_drain.meter >= 5.2 && !flag.crisis_brain_drain) && flag.crisis.last_ordinary_turn != turnIndex - 1"
priority: 3
# ⚙️ Low end of the brain_drain meter: research funded, a hub, or Strawberry protected.
---

# Where the Graduates Went

The engineering faculty in Tekoku is asking last year's graduates where they found their first job. The university has begun printing the names of employers willing to take another student alongside the course list.
