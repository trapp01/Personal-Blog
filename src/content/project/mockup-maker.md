---
title: Mockup Maker
description: A desktop app I built for my dad that turns a photograph into a draft Etsy listing with room mockups and a size guide.
status: ongoing
stack: ["Python", "Pillow", "NumPy", "Flask", "Etsy API"]
order: 3
publishDate: "2026-11-25"
draft: false
---

My dad sells prints of his photography on Etsy. One of the problems with selling a photograph online is giving someone a sense of how big a 24 × 36 print is going to look above their couch.

So I built him an app.

The couch in one of the mockups is 90 inches wide. That gives me a ruler. A print that's 36 inches across should take up 40% of the width of the couch. Go up to a 40 × 60 and all of a sudden the same photograph takes up two thirds of it. You can get a pretty good idea of which one you'd want on your wall just flipping back and forth between the two.

The close-ups were a little trickier. Say you're looking at an acrylic print on an angle. You can actually see the photo again through the edges of the acrylic. So for some of those mockups the app draws the same photo 3 times, once across the face and once along each of the two visible edges. Each copy gets stretched to fit its own little piece of the picture.

Originally Dad could pick the rooms he liked, put the pictures in order and save them to a folder. At that point he still had to go to Etsy and put the listing together.

Now he can do most of that in the app too. It uses the proportions of the photo to pull up the right sizes and prices for paper, metal and acrylic, then draws the size guide from that same table. He can have Claude write a first pass at the title, description and tags from the photo.

Everything goes over to Etsy as a draft. Dad gets the last word on what goes up in his shop.
