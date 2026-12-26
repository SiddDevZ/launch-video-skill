---
name: launch-video
description: Makes a short launch video (about 7 seconds) for any product or brand, where the logo sits dead centre and never moves while the whole world hard-cuts around it, one dry tick per cut, ending on the name. Use it whenever someone wants a launch video, product teaser, logo film, brand video, logo reveal, intro or outro, a video for X, Instagram or a landing page hero, or says things like "make a video where my logo stays still and everything changes", "the fast cut logo video", "a hype video for my product", "animate my logo", or shares a clip of that style and wants one for their own brand. It interviews them about their brand and taste first, deals a different film every time, and renders an mp4 with sound. Not for captions, talking heads, screen recordings or long explainers.
---

# launch video

One mark, dead centre, one size, never moving. Around it, twenty-odd worlds, each cut in hard: a sky, a record, a street map, a wall of type, their own app, a thing off their own shelf. Every cut has one small dry sound. At the end the noise stops, and the name arrives.

It works because of one contrast: the eye locks onto the only thing that holds still. So the mark is sacred, and everything else is allowed to be bold.

The scripts do the drawing, timing, sound and rendering. Your job is the part they cannot do: find out who this brand is, bring in things that could only be theirs, and look hard at the result.

`FILM` below means `node <this skill's folder>/scripts/film.mjs`.

## 1. Get set up

Needs Node 20+, Google Chrome and ffmpeg. First time only, inside this skill's `scripts` folder: `npm i --no-audit --no-fund`. Then `FILM new <folder>` in the person's own project (not inside the skill).

## 2. Learn the brand, then ask

Look before you ask. Read their site, repo, app or brand folder if there is one, and pull the name exactly as they write it, the logo file, colours, typeface, real lines of copy and product screens. Then ask **once**, in one message, with your best guesses filled in so they can answer "yes, but". Read `references/interview.md` for the questions and how the answers turn into settings.

What you must come away with:
- **Facts:** name, mark, main colour, address, the line under the name, two to five sentences they really say, five to nine short words for what it does.
- **World:** eight or more physical things, places or textures their customers touch or see. Not benefits, not abstractions. A bakery has a peel and a flour sack; a payroll tool has a payslip, a Friday, a wall clock.
- **Taste:** what they love and hate the look of, and where they sit between loud and quiet, playful and serious, busy and clean, handmade and machine-made.

If they say "you decide", decide, and tell them what you assumed. Never invent customers, numbers, awards or quotes; sample content inside their own interface is fine if you say it is sample.

## 3. Fill in brand.json

`references/brand.md` explains every field. Then set the type: use their own font file, or pick a face that sounds like them and save it with `FILM font <folder> display "Family" 600`. Choose it for this brand. Do not reach for the same safe grotesk each time.

## 4. Make their world

This is the step that separates a film from a template, so spend your effort here.

1. **Five to eight things** as pictures in `art/`, listed in `world`. Their own photos and product shots are best. Otherwise draw simple SVGs of real objects, in greys, with a second level of detail. The engine prints them in the brand's inks. See `references/art.md`.
2. **Three to six scenes of your own** in `own/`, each about something only this product has. Ask: *in this scene, what job does the mark have?* It is the yolk of the egg, the stone in the ring, the lit window in the tower. `references/scenes.md` has the short API and worked examples. Stock scenes carry the rhythm; yours carry the meaning.

## 5. Deal, look, adjust

```
FILM deal <folder>        a new film: colours, prints, shape, rhythm, sound and ending are all drawn fresh
FILM sheet <folder>       one still per shot on one image. open it and look
FILM swap <folder> 7      change shot 7 only (add a scene name, or --ground dark)
FILM check <folder>       is the mark legible, does every cut land, can the words be read
```

Deal three or four times and compare the sheets. Each deal is a different hand, so they are real options: keep the seeds you like (`--seed n` brings one back). Show the person two or three sheets that differ, say in a line what each one is like, and let them pick. If they asked you to just make it, pick yourself.

Then fix it shot by shot with `swap` rather than dealing again. Every line `check` marks FIX has to go; look at each one marked LOOK. Read `references/craft.md` before judging: it is the list of things that make these films good or cheap.

## 6. Render and hand over

`FILM render <folder>` writes `out/film.mp4` at 60 fps with sound. `--format square|tall|feed` on `deal` gives other frames, and `--seconds 6` to `10` other lengths. A different format is a new deal, so check it again. `FILM play <folder>` opens it with the sound and a frame-by-frame scrubber.

Look at full-size stills of a few shots (`FILM frame <folder> 12`), including the first and the last, before you call it done. Tell the person: where the file is, which deal it was, what you made up, and that you have seen the stills but not heard it, if that is so.

When they come back with a note, change only what they named. "Too much" means take something out, not swap it for something else.
