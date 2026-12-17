---
title: NeuroPawn Firmware Updater
description: A firmware updater for NeuroPawn's Knight EEG board that can recover from an interrupted install.
status: contributed
stack: ["TypeScript", "Electron", "C++", "PlatformIO"]
order: 4
publishDate: "2026-11-12"
draft: false
---

I started a firmware update on a Knight Board, waited until it was halfway through and killed the app.

That was one of the tests.

My piece of [NeuroPawn](https://www.neuropawn.tech/) was the firmware updater for their EEG board. The idea was that you'd click _Connect_ in the desktop app and, if the board was running an older release, the app would update it before you started recording.

The catch is that you can write your own firmware for the Knight Board. Say you've done that for an experiment. The last thing you want is for the app to wipe it the first time you connect.

That little check ended up spanning 3 repos. I put a marker with the board type and version in NeuroPawn's stock firmware and taught the C++ driver to read it. That gave the desktop app enough information to decide whether to update.

The older releases didn't have a marker, so I bundled copies of them with the app. The driver can compare what's on the board to those copies byte for byte. If nothing matches, the app asks if you want to keep what you have and remembers your answer.

There's one problem with that. Half an update isn't going to match anything either.

So the driver writes the first page of flash memory last. It leaves that page blank until it's written and checked every other page. A blank first page tells the app to start the install over, even if you plug the board into a different computer.

I ran that test on my Mac with one Knight Board. The next time I clicked _Connect_, the app picked up the interrupted install and finished it.
