---
title: Dispatchbook
description: A dispatch assistant that uses delivery history to find cover for a route and check the day's plan.
status: building
stack: ["Python", "SQLite", "MCP", "Claude"]
publishDate: "2026-10-03"
draft: false
---

It's Saturday night and Cosmo just called in sick for tomorrow. He was supposed to take the downtown core and the northeast on Sunday afternoon. Who do you call?

Cosmo is made up. So is the entire city he delivers in. To test Dispatchbook I generated 16 weeks of deliveries and gave the drivers habits. That way I knew the answers to a lot of the questions I was going to ask it.

Dispatchbook is an assistant I'm building for last-mile delivery dispatchers. You can ask it that question in a chat window and it'll look through the delivery history, check who's available and tell you who it would call and why.

Take Cosmo's route. On 4 of the last 8 Sunday afternoons, he took the whole thing. On the other 4, Dagny took the northeast. Twice, Hollis and Jasper split the core between them.

So I'd probably call Dagny. Except last Sunday she was doing the east end. If I move her up to the northeast tomorrow, who's taking the east?

I can give Dispatchbook my plan for the afternoon and it'll flag any zones I've missed or handed out twice. It'll also compare the number of stops I'm giving each driver to the most they've handled on any of those Sunday afternoons.

There's a practice mode too. It picks a day from the past, hides everything you wouldn't have known the night before and takes one of the drivers out. You get to try your hand at splitting up the work. Once you've settled on a plan, you can see who actually went where, how many stops they ended up with and what time they got their last delivery off.
