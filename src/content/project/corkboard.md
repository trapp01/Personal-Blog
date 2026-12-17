---
title: Corkboard
description: An experiment in getting coding agents to keep a shared kanban board up to date as they work.
status: experiment
repo: https://github.com/trapp01/Corkboard
stack: ["TypeScript", "React", "Electron", "Yjs", "MCP"]
publishDate: "2026-11-16"
draft: false
---

Say I'm halfway through fixing a bug with Claude Code and I want to pick it up in a fresh session tomorrow. How much of that conversation am I going to have to repeat?

The experiment with Corkboard was to see how close I could get to just saying "pick up WEB-6" and leaving it at that.

![Corkboard showing a web app project with a checkout bug in progress, one of three checklist items done and a link on the card.](./corkboard.png)

It's a kanban board you can run on your own computer. Take WEB-6, the checkout bug on the demo board above. The card says _In progress_. Open it up and you find out the cart disappears after 30 minutes, the bug's already been reproduced and there's a comment explaining that the session never gets refreshed while the tab is in the background.

Claude Code can read all of that in one go through MCP, the interface it uses to talk to Corkboard. It can check things off as it goes, link a pull request and leave a comment for the next session. I can follow along in the app while it's working.

I started Corkboard a day after [Looseleaf](/projects/looseleaf/) and borrowed a good chunk of the code that stores and syncs the notes. Then I added a way to link a card to a page in Looseleaf so there'd be somewhere to put the longer write-ups.

Two days in, I'd gone the other way and put a board inside Looseleaf. A card there is just a notebook page, and the checkboxes on the page are its checklist.

I've more or less shelved Corkboard as a standalone app. There's an importer in Looseleaf now that can bring a whole board over, right down to the card numbers. You can still ask for WEB-6.
