---
title: NeuroPawn Firmware Updater
description: A firmware updater for NeuroPawn's Knight EEG board that can recover from an interrupted install.
status: contributed
stack: ["TypeScript", "Electron", "C++", "PlatformIO"]
order: 4
publishDate: "2026-11-12"
draft: false
---

A firmware updater for NeuroPawn's Knight Board, an EEG board, built into their desktop app. When you click Connect, the app checks what firmware the board is running and updates it if there's a newer release.

A friend of mine runs [NeuroPawn](https://www.neuropawn.tech/). Updating a Knight Board used to mean installing the Arduino IDE and uploading the firmware yourself, so most boards stayed on whatever they shipped with. They wanted updates to happen from inside the app instead.

The catch is that people can write their own firmware for the board, for an experiment for example. The app can't wipe that the first time someone connects. So the stock firmware now carries a small marker with the board type and version, and the app reads it through the board's bootloader before anything streams. Releases from before the marker are recognised by comparing the board byte for byte with copies bundled in the app. Older stock firmware updates on its own. Anything the app doesn't recognise is left alone, and it asks once whether you want to keep it.

An install also has to survive being cut off. The driver erases the first page of flash, writes and checks every other page, and writes the first page last. That page holds the marker, so a pulled cable or a killed app leaves the board with no marker, and the next connect finishes the install on any computer. I tested that by killing the app halfway through an update.

The work spans 3 of their repos: the marker in the firmware, a bootloader client in their C++ driver, and the decisions and screens in the app. New firmware can also come from their PlatformIO package, so a firmware fix doesn't need a new app release. It's run on one board on my Mac. Windows, Linux and the newer bootloader still need testing before it merges.
