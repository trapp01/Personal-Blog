---
title: Corkboard
description: An experiment in getting coding agents to keep a shared kanban board up to date as they work.
status: experiment
repo: https://github.com/trapp01/Corkboard
stack: ["TypeScript", "React", "Electron", "Yjs", "MCP"]
publishDate: "2026-11-16"
draft: false
---

A kanban board you host yourself, built so coding agents like Claude Code can keep it up to date while they work.

The problem I wanted to solve was context between sessions. If I'm halfway through a bug with Claude Code and come back to it the next day, the new session knows nothing about it. I wanted to be able to say "pick up WEB-6" and have that be enough.

So a card holds everything a session needs to start cold: a description, a checklist, links, comments and its history. The server talks to agents over MCP, and one call returns the whole card as a single Markdown document. The agent moves the card to In progress, ticks the checklist as it goes, links the pull request and leaves a comment when it stops. I can watch the cards move in the app while it works.

![Corkboard showing a web app project with a checkout bug in progress, one of three checklist items done and a link on the card.](./corkboard.png)

It runs as one container on a homelab, or as a desktop app that runs the server on your own computer. Every device keeps a full copy of the boards, so it works offline, and 2 devices can change the same card without overwriting each other.

It's an experiment because it didn't last as its own app. I built it a day after [Looseleaf](/projects/looseleaf/) on the same storage and sync code, with a way to link a card to a notebook page for the longer write-ups. Two days later it made more sense to put the board inside Looseleaf, where a card is just a page and its checklist is the page's to-do lines. Looseleaf can import a Corkboard board with its card numbers, so WEB-6 is still WEB-6.
