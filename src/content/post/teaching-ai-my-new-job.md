---
title: Teaching AI My New Job
description: What I learned from using AI to navigate a new role, uncover institutional knowledge, and figure out what experience alone can teach you.
publishDate: "2026-12-16"
tags: ["ai", "work"]
draft: false
---

A customer brought up a billing policy today that I'd never heard of. Normally, I'd have to ask my boss about it. Instead, I asked Claude, and it dug up a Slack conversation from a couple of months ago where we'd discussed that exact policy with the customer.

It was the kind of thing I never would have thought to ask about during onboarding. And considering I'm a software developer who only recently took on accounts receivable and a handful of other finance responsibilities, there's probably a lot more I don't know to ask about yet.

That's been one of the more interesting parts of an experiment I've been running over the last few days.

## Learning a new role

Working at a startup, I've gotten used to taking on responsibilities way outside my scope. My approach to learning a new role has always been pretty much the same. Shadow someone, ask a million questions, take as many notes as possible, and then get in there and start making mistakes. Eventually, I develop enough muscle memory that I don't need the notes anymore.

The problem is that a lot of what you need to know about a role was never formally documented in the first place. It's scattered across Google Drive, buried in Slack conversations, or living in someone's head.

And even if you take great notes during onboarding, you're only documenting the situations you know to ask about.

When I was handed the finance responsibilities, I had to get comfortable with them on short notice while still doing my job as a software developer. I'd been using Claude Code and other agentic AI tools daily for over a year, so I figured I'd try applying some of what I'd learned outside of software.

I couldn't give myself years of experience in a few days. But I could make the knowledge accumulated over those years a lot easier to access.

## Building the documentation I wish I'd been given

I pointed Claude at everything I had available: Slack, Gmail, Google Drive, the folder of scripts I'd been given, and recordings of my onboarding meetings.

The goal was to build a reference for the role. Not just how to perform each task, but when to perform it, what exceptions existed, and how we'd handled unusual situations in the past.

It took quite a bit of back and forth. Claude would occasionally tell me there wasn't enough information to answer a question and give me a list of things to ask my boss, even when I knew the answer was somewhere in the sources it had access to. I'd push it to search somewhere else, or go back through something it had already looked at.

Eventually, I had a folder in Confluence with documentation covering the different parts of the role.

What I liked about this approach was that the documentation could draw on more than just my onboarding sessions. A conversation from months ago about a particular merchant's billing arrangement could be just as useful as a formal process document.

Of course, that doesn't mean every old Slack message represents current policy. I still have to exercise judgment about what Claude finds. But having the ability to find that information in the first place is a huge improvement over trying to remember where I might have seen it.

## Figuring out what to do every morning

Knowing how to do something is only half the problem. You also have to remember to do it.

Some reports go out on specific days. Certain merchants have their own billing arrangements. There are failed payments to resolve, emails to follow up on, and invoice disputes to investigate. Trying to keep track of all of this while learning how to actually do it was making my head spin.

I realized that a lot of these responsibilities already left some sort of trace. An unanswered email, a message in the Slack billing channel without a checkmark, or a report that was scheduled to go out that day.

So I built a Claude Code skill called billing-morning. A skill is essentially a saved set of instructions that Claude can run on demand.

When I run it on a Monday morning, it looks through my emails and Slack messages, references the schedules and policies in Confluence, and puts together a list of what I need to address that day, along with instructions for how to handle each task.

Rather than keeping a separate to-do list in OneNote and constantly updating it myself, I'm using the information that already exists across these systems to reconstruct what still needs to be done.

If I haven't answered an email or marked a Slack message as resolved, it'll keep bringing it up.

## Knowing how versus knowing when

Now, is it perfect? Hell no.

Billing disputes in particular exposed a problem with my approach. Claude would often give me perfectly reasonable instructions for resolving a customer's issue in the billing console without first determining whether the customer's claim was valid.

It knew how to make the change. It hadn't established whether we should make it.

I corrected it and had it update the skill to investigate disputes first, looking at the circumstances and how we'd handled similar cases in the past. The next time a similar dispute came up, it investigated before recommending whether to accept or deny the claim.

I found this interesting because it exposed a gap in the instructions I'd given it. Documenting the steps involved in resolving a dispute isn't the same as documenting how to decide whether it should be resolved.

That's something an experienced person might do without even thinking about it, and consequently something that might never make it into a process document.

Every time I run into one of these situations, I have an opportunity to improve the instructions for the next one. I still need to verify its reasoning and make the decisions myself, but at least I'm not starting from scratch every time.

## Am I actually learning the role faster?

It's only been a few days since I fully took on these responsibilities, so it's probably too early to draw any major conclusions.

So far, though, every report I've scheduled and every email follow-up has come up when it should. When I encounter something unfamiliar, I can usually get pointed in the right direction without digging through a pile of notes or bothering my boss.

I'm also curious whether this will genuinely accelerate my learning or whether I'll just become accustomed to having Claude around. There's a difference between being good at a job and having a good set of instructions for it.

But I can already feel some of that muscle memory starting to kick in. And I think part of that is because I'm spending less time trying to remember what I'm supposed to be doing and more time actually doing it.

I still have to learn the role. That hasn't changed.

It's just become a hell of a lot less overwhelming.
