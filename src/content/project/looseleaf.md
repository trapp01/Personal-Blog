---
title: Looseleaf
description: A self-hosted notebook with freeform pages, OneNote imports and a Markdown copy of every page.
status: ongoing
repo: https://github.com/trapp01/Looseleaf
stack: ["TypeScript", "React", "Electron", "Yjs", "Tiptap"]
order: 1
publishDate: "2026-11-15"
draft: false
---

A notebook app laid out like OneNote that you host yourself. Notebooks, sections and pages, and a freeform page where you can click anywhere and start typing.

I wanted my notes on my own [homelab](/projects/homelab/), and the thing I couldn't give up from OneNote was that freeform page. If you want a table beside a paragraph in OneNote, you click beside it and put one there. Most notes apps give you one column of text.

![A backup plan in Looseleaf with a checklist on the left, a table beside it and a question circled in red.](./looseleaf.png)

A new notes app is only useful if your notes are in it, so Looseleaf imports OneNote's `.one` files. The reader is written from the file format specs Microsoft publishes and keeps things where they were on the page, so the table beside the paragraph stays beside it. Handwriting doesn't come over yet.

I also wanted to be able to leave. The server keeps a Markdown copy of every page in a folder, updated a few seconds after each edit, so the notes can be read in any text editor without Looseleaf. You can export to HTML, Markdown, plain text, JSON or PDF as well.

Each device keeps a full copy of the notes and syncs with the server through Yjs. It works offline, and edits made on 2 devices at once get merged instead of overwritten. It runs in a browser, as a desktop app and on a phone screen.

Claude Code can read and add to it over MCP. It can search notes, add pages and keep a notebook's board, which is what [Corkboard](/projects/corkboard/) turned into. It never deletes anything. A to-do line on a page can become a card on the board, and the line turns into a link to that card.

I use it every day. It's still an early release, and the repo has a list of every OneNote feature and whether it's built yet.
