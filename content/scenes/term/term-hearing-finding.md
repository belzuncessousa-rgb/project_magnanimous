---
id: term-hearing-finding
title: The Clerk's Certified Copy
kind: crisis
location: capital
chapter: 8
turn: 2
required: true
order: -17
when: "flag.hearing_answered && turnIndex >= flag.hearing_review_due"
background: president-office
---

## opening

The clerk appears with two copies. One is addressed to the office. The other is addressed to you by name.

> `[if: flag.corruption >= 5 && opinion.pm <= -2 && opinion.opp < 0]` `[flag: term_ending = removed]` `[flag: ending_free_to_travel = true]` `[flag: ending_private_contact_available = true]` **Committee clerk:** "The Senate has certified the decision to remove you. The decision gives the hour the transfer took effect."

> `[if: !flag.term_ending]` `[flag: hearing_closed = true]` **Committee clerk:** "The Senate declined to remove you. The report will remain on file, along with the evidence you supplied."

→ END
