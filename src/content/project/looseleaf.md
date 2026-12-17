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

If you want to put a table beside a paragraph in OneNote, you click beside the paragraph and put a table there. You can draw a circle around one of the numbers and scribble a question in the margin. It's a small thing until you try taking notes somewhere else.

Looseleaf is the notebook app I built and still use. It keeps that freeform page, along with OneNote's notebooks and sections, and I can run the whole thing on my [homelab](/projects/homelab/).

![A backup plan in Looseleaf with a checklist on the left, a table beside it and a question circled in red.](./looseleaf.png)

The minute you build yourself a new notes app you've got a problem. All your notes are in the old one.

Looseleaf can read the `.one` files in a OneNote backup. It even figures out where on the page to put things, so the table beside the paragraph stays beside it. There are still some gaps. You can draw in Looseleaf, for example, but the importer can't bring over your old handwriting.

Going the other way was important to me too. The server keeps a folder with a Markdown copy of every page and updates it a few seconds after an edit. If I decide to give up on this project in a year, I can still open that folder in any text editor and read my notes.

The copies I actually edit live on my devices. If I add a couple of lines on my phone and change something else on my laptop while they're both offline, Yjs merges the edits when they reconnect.

There's also a bit of [Corkboard](/projects/corkboard/) in here now. I can turn a to-do in the middle of a page into a card on the notebook's board. The line becomes a link to the card, right where I wrote it, with all the context for why I wanted to do it in the first place.
