---
id: institution-archive-search
title: What the Files Can Establish
kind: briefing
location: capital
required: false
when: "done.p2-files && flag.files_study"
background: president-office
portraits: [salgado]
chapter: 5
turn: 1
follows: term-archives   # merged by meeting (revision, December 2026): the search request is filed at the archives sitting
---

## opening

The Justice minister opens the legal assessment at the page that lists the custodians. The registry's copy of the petition is beside it. Its receipt is dated. The line for a search request is still blank.

> **Renata Salgado:** "The assessment says which offices can lawfully look for records. We can authorize the registry to send those offices the names and dates in the petition. If they find a match, the custodian will have to decide what the petitioner can see."

> **Lara Vento:** "What will the families hear first?"

> **Renata Salgado:** "The registrar can confirm that the requests were sent and say which office to contact. A reply about what they find comes later."

1. **"Authorize the registry to request the search."** `[flag: archive_search_requested = true]`
   ↳ The Justice minister gives the clerk the list of eligible offices and asks for a receipt from each custodian. The clerk copies the petition number onto the requests.
2. **"Keep the petition with the current registry procedure."** `[flag: archive_search_deferred = true]`
   ↳ > **Renata Salgado:** "I'll leave the assessment with the registrar. The families will keep their petition numbers. The registry can say who holds their request under the current procedure."
