---
title: Oboeru
description: The flashcards and drills I use to study Japanese, with example sentences you can take apart word by word.
status: ongoing
repo: https://github.com/trapp01/Oboeru
link: https://trapp01.github.io/Oboeru/
stack: ["JavaScript", "VOICEVOX", "Cloudflare Workers"]
order: 2
publishDate: "2026-11-14"
draft: false
---

Flashcards and drills for studying Japanese. Every card can explain itself with a spoken clip, an example sentence you can take apart word by word and a mnemonic for how the word sounds.

I built it to get through _Genki_, the textbook I'm learning from. A textbook gives you a word list and a page of drills per chapter, and both are easy to put off. I wanted to tick the chapters I've covered, run through 20 words on my phone and have each card explain itself at the moment I miss it.

![The weekend flashcard in Oboeru. Tapping 行きます in the example sentence brings up 行く, the dictionary form of the verb to go.](./oboeru.png)

The card asks first and explains after. Under the answer is an example sentence where you can tap any word or particle to see what it means there, and a conjugated verb shows its dictionary form. The mnemonics use the keyword method. 週末 (_shūmatsu_, weekend) sounds like "shoe mats", so you picture beating the dust out of your shoe mats every weekend. The research behind that method says a hint shown before you try to remember hurts, so the mnemonic sits one tab over instead of on the front.

There's no schedule. Nothing is due tomorrow and there's no streak to keep up. A word you miss comes back a few cards later, and one you get right sits out until everything else has come up.

The Practice tab drills one grammar pattern at a time. A sentence starts as tiles to put in order, comes back with the particles missing, and ends as a blank box you type or say the answer into.

My own copy has the textbook's word lists and exercises, which aren't mine to share. The [public version](https://trapp01.github.io/Oboeru/) is the same app with its own deck of 632 words across 12 topics. Claude wrote that deck's sentences, mnemonics and drills, and VOICEVOX does the audio. I've spot-checked it, but no native speaker has gone through it yet.
