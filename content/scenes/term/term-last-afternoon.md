---
id: term-last-afternoon
title: A Last Afternoon
kind: briefing
location: capital
chapter: 8
turn: 3
required: true
order: 1
when: "!flag.candidate || flag.withdrawn"
chief_of_staff: true
portraits: [livia]
background: president-office
---

## opening

The press secretary sets a draft notice beside the transition schedule. The transfer date is on both. The line for the incoming President's name is still blank.

> `[if: flag.withdrawn]` **Livia Harvan:** "The commission accepted your withdrawal. The notice says when it removed your name from the list of candidates. This date here is when your term ends."

> `[if: !flag.withdrawn && flag.nomination_closed]` **Livia Harvan:** "The filing period closed before your name went on the ballot. The palace can give out the date of the transfer today."

> `[if: !flag.withdrawn && !flag.nomination_closed]` **Livia Harvan:** "The first paragraph says you chose to finish your term. The date has been set. We'll put the name in when the commission sends its certified return."

1. **"Put the transfer date in the public notice."** `[flag: handover_notice = public]` `→ archive-box`
   ↳ The press secretary takes the notice downstairs. For now, it gives only the date.
2. **"Release the notice with the certified return."** `[flag: handover_notice = certification]` `→ archive-box`
   ↳ The press secretary marks the notice to go out with the return and puts it beside the empty envelope.

## archive-box | The Archive Box

⚙️ The last image of a president who is not on the ballot (endings dossier NEW 4, folded in here): which papers go home. An archivist has left one grey box on the desk and a form. Everything written in this office belongs to the Republic; she may leave all of it, or ask for copies of her own notes. Amanda's notebooks are Amanda's (and she is here only if she still works for her: `amanda_status`). A small choice about what kind of person leaves the building; it counts toward the course she has kept (`path_hold`) and is read by one line of the epilogue (`archive_box` = records / copy). Who follows her is not known yet: the count comes tonight, and the successor is in the last image of `term-epilogue`.

The archivist has put a grey box on the desk and left the form beside it. The drawers are empty. The last folder is on the blotter, full of pages in your handwriting from four years of meetings.

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on' && flag.amanda_private_contact && loyalty.amanda >= 7]` **Amanda Troes:** "They'll be here at six. Would you like me to stay, Lara? I can sit with you while you go through that last folder."

> `[if: flag.amanda_status != 'resigned' && flag.amanda_status != 'estranged' && flag.amanda_status != 'moved_on' && !(flag.amanda_private_contact && loyalty.amanda >= 7)]` **Amanda Troes:** "The archivist comes at six, Madam President. I've listed the diary. You have until then to choose which of your notes you'd like copied."

1. **"They can have the whole folder. I won’t need a copy."** `[flag: archive_box = records]` `[flag: path_hold += 1]`
   ↳ You put the folder in the box and sign the first line of the form.
2. **"Ask for a copy of my own notes. The originals stay."** `[flag: archive_box = copy]`
   ↳ You put the folder in the box. The archivist gives you a receipt for the copy request. Each page will be stamped, and you can collect them in a week.

→ END
