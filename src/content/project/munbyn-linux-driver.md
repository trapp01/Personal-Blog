---
title: Munbyn Linux Driver
description: A Linux driver for Munbyn thermal label printers, tested against the Mac driver one byte at a time.
status: shipped
repo: https://github.com/trapp01/munbyn-linux-driver
stack: ["C", "CUPS", "Linux", "TSPL"]
publishDate: "2026-11-26"
draft: false
---

A Linux driver for Munbyn's ITPP941 thermal label printers.

At work we set up a Linux machine for a warehouse manager, and I wanted to use it with our Munbyn label printer. Munbyn's driver page has nothing for Linux on that printer, so I wrote one.

Printing on Linux goes through CUPS, which does most of the work. It turns each page into a grey image at the printer's resolution and hands it to a filter. The filter turns that image into the printer's own commands, which for this printer is TSPL. Mine is about 200 lines of C.

Munbyn's Mac driver was the reference. I sent the same page through both and compared the output byte for byte, across all 4 rotations, every label type, and darkness, speed and offset changes. At 203 dpi they're identical. That's also how I found where it draws the line between black and white: a grey of 200 out of 255 prints and 201 doesn't.

It's printed 4 × 6 labels on a real ITPP941B from Linux Mint, from the command line and from Firefox. There are [packages for Intel, AMD and ARM machines](https://github.com/trapp01/munbyn-linux-driver/releases/latest) and a Makefile for other distros. The 300 dpi model has settings, but I haven't tested it.
