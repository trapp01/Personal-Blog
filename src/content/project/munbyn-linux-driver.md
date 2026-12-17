---
title: Munbyn Linux Driver
description: A Linux driver for Munbyn thermal label printers, tested against the Mac driver one byte at a time.
status: shipped
repo: https://github.com/trapp01/munbyn-linux-driver
stack: ["C", "CUPS", "Linux", "TSPL"]
order: 5
publishDate: "2026-11-26"
draft: false
---

The test for this one was a 4 × 6 label printed from Firefox on Linux Mint.

Munbyn had a Mac driver for the ITPP941 label printer and I couldn't find a Linux one on their site. The Mac driver did give me a way to check my work, though. If I sent the same page through both drivers, I could compare what came out byte for byte.

Luckily, the printing system on Linux, CUPS, does most of the work. It hands my code a picture of the page in shades of grey. For each dot on the label the printer can either heat it up or leave it alone.

So where do you draw the line? On a scale from 0 to 255, the Mac driver prints 200 as black and leaves 201 white. Good luck telling those two shades apart by eye.

The whole filter is about 200 lines of C. I tried all 4 rotations and varied the speed, darkness and type of label. On the 203 dpi version, every byte matched.

And the 4 × 6 came out of an actual ITPP941B on Linux Mint, both from the command line and from Firefox.

There are [packages for Intel, AMD and ARM machines](https://github.com/trapp01/munbyn-linux-driver/releases/latest). I've included settings for the 300 dpi printer too, but I haven't tested that one.
