---
title: Mockup Maker
description: A desktop app I built for my dad that turns a photograph into a draft Etsy listing with room mockups and a size guide.
status: ongoing
stack: ["Python", "Pillow", "NumPy", "Flask", "Etsy API"]
order: 3
publishDate: "2026-11-25"
draft: false
---

A desktop app for my dad that turns one of his photographs into a draft Etsy listing: room mockups at true scale, a size guide, prices and a first pass at the title, description and tags.

Dad sells prints of his photography on Etsy, on paper, metal and acrylic. Each listing needs photos that show a buyer how big a print will look on a wall, and he was putting those together by hand. I wanted him to be able to pick a photo and get most of the listing done in one place.

The rooms are drawn at true scale. Each one has a scale measured off furniture of a known size, like a 90 inch couch, so a 24 × 36 print shows up at the size a 24 × 36 would actually be on that wall. Flip between sizes and you can see which one you'd want. The size guide comes from the same table, with each size outlined on a wall.

Some mockups are close-up scenes with a blank panel, like an acrylic print shot on an angle. The app bends the photo onto the panel's corners and lets the scene's lighting darken it, so the reflections and shadows stay.

The last screen builds the listing. The app picks the price table that matches the photo's proportions and sets one option per size and material. Claude writes a first pass at the title, the description of the photo and 13 tags. Everything goes to Etsy as a draft, and Dad publishes it himself.

It runs on his Windows PC and updates itself whenever I push a fix. The repo stays private because the room mockups are purchased images whose licences don't allow sharing them.
