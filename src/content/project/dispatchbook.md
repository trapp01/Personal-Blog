---
title: Dispatchbook
description: A dispatch assistant that uses delivery history to find cover for a route and check the day's plan.
status: building
stack: ["Python", "SQLite", "MCP", "Claude"]
publishDate: "2026-10-03"
draft: false
---

A dispatch assistant for last-mile delivery. A dispatcher asks it a question in a chat window, like who should cover for a driver who called in sick, and it answers from the company's delivery history and the rules the company has written down.

I work in last-mile delivery, and I'd been using Claude Code to dig through our past deliveries whenever I wanted to know how a situation went before. Who covered a route the last time a driver was out, or how a busy Sunday got split up. It worked well, but nobody else at the company was going to set up Claude Code to do it. Dispatchbook is that same digging, built into a tool anyone there can use.

It covers the questions that come up every day: what's on, who usually takes a route, who can cover, which pickups need a driver and what to pay. You can hand it the plan for a shift and it'll flag zones nobody has and drivers given more stops than they've handled before.

Every answer says how it was worked out, which past days it looked at and which deliveries it's based on. A dispatcher can check the reasoning instead of taking it on faith.

There's a practice mode too. It picks a real day from the past, hides what you wouldn't have known the night before and takes one driver out. You split up the work, then see who actually went where.

None of the company's data lives in the repo. To build and test it, I generated a made-up city with 16 weeks of deliveries and drivers with habits I planted, so I already know the right answers to the questions I ask it. A company's own exports and rules plug in from outside.

It's still being built. It runs over MCP and through a small chat page.
