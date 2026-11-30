---
name: "stickman-retro-lowpoly"
description: "Use for the user's \"low poly\" Stickman style: retro PS1/PS2 Filipino horror where realistic rooms show in big jagged pixels and the drawn 2D characters are scary."
---

# Retro "low poly" Stickman (PS1/PS2 Filipino horror)

When Kyle says "low poly" he means the retro PS1/PS2 look of the TikToks he sent ("made in blender - low poly ps1 ps2 style" rooms, a Filipino house during a typhoon): realistic rooms with soft lighting, shown in big jagged pixels. Everything in the stickman-story-videos skill still applies: script rules, captions, sound, loop, export and delivery.

## What he rejected (don't repeat)
- Clean flat-colour low poly (faceted shapes, flat colours).
- Blocky pixel textures with 3D low-poly people.
- 3D characters of any kind ("the character must not be like that").

## The look that works
Render the normal Stickman pipeline small and show it with hard pixels:
- internal resolution 270x480 (a quarter of 1080x1920), canvas scaled up with `image-rendering: pixelated` so each pixel is 4x4 on screen
- no MSAA (jagged edges), nearest-neighbour texture sampling
- a light 4x4 ordered (Bayer) dither to about 5 bits per channel
- every material texture pixelated to 128x128 texels, so surfaces stay realistic but show their pixels
- no outlines on 3D objects, no depth of field
- captions stay sharp: draw them at full resolution on top
- no vertex snapping or wobble

Lighting and mood: night, rain, lightning (short strike-dip-strike flashes), lamps and flickering streetlights, reflections on wet roads, fog. Dark but readable.

Sets are Filipino places, dressed with many props:
- provincial house: yero roof on rafters, plaster walls, window with curtains and shutters, bamboo chairs, gasera, papag, banig, tsinelas, walis, CRT TV, leak basin
- kanto at 3 AM: waiting shed, closed sari-sari store with sachet strips, poles and wires, puddles
- old jeepney: facing benches, rails, coin tray, rosary on the mirror, a "GOD BLESS OUR TRIP" plaque
- small pictures and signs are painted on tiny canvases and blown up with hard pixels

Characters stay the 2D drawn stick people. The horror cast must be scary: grey skin, hollow black eyes with streaks, a black hanging-open mouth, taller and thinner. The living cast and Kyle stay normal.

## Lessons from Ang Huling Jeep
- Inside a vehicle, keep the camera in the aisle centre and never within about 0.6 m of a character: a character beside the lens draws huge and sweeps a dark bar across the frame.
- Dark scenes: a whip pan that swings toward dark sky blurs into a black frame. Use small swings (about 0.35 rad) toward the lamps, let lights dip (to about 40%) rather than go off, and avoid big punch-ins into darkness. Measure suspect frames before the full render.
- Up to 12 drawn characters per frame work.
- Mirror reveal: make the rear-view mirror an opening and put behind it the cabin reflected about the mirror's tilted plane (a half-turn about the mirror's up axis). The reflection can then show something the real cabin doesn't, like empty seats.
- Lightning should brighten the sky and add a short strong light; don't fog the whole frame white.
- Side-by-side subjects don't fit 9:16: stack them in depth.

## Process
When the look changes, build a 5-second look test first and get Kyle's OK, then the full video.