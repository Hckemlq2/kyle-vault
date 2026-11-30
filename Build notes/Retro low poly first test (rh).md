# RETRO Filipino horror, version 2 (THE ONE TO CONTINUE) - Nov 19 2026
History: Kyle wants a new look for the Stickman niche that he calls "low poly", by which he means the PS1 / PS2 retro look of the TikToks he sent
(ember.lite "low poly ps1 ps2 style"; aurum's Filipino house). First try (scratchpad/lp: clean flat-colour low poly, 3D stickmen) = wrong.
Second try (scratchpad/ps: blocky pixel textures, 3D low-poly people) = "Not accurate", "study it", then: "Or i think make it still 2d same as our old but low poly like that jagged", then "Again character must be low poly and scary".
WHAT WORKS (this folder, scratchpad/rh): the OLD Stickman pipeline (drawn 2D cast via perform(), realistic procedural sets, soft shadows, AO, bloom) rendered small with hard pixels:
- rh.html: window.PS1 = 1, RSCALE 0.25 -> 270 x 480, canvas shown with image-rendering: pixelated (each pixel = 4 x 4 on screen). Captions stay sharp (overlay2.js).
- engine.js / engine2.js here are patched copies: no MSAA (jagged edges), nearest texture filtering, light 4x4 ordered dither. No vertex snapping.
- mats_rh.js: 'kawayan' (bamboo) and 'kurtina' (flowered curtain) + rhPixelate: every material tile cut to 128 x 128 texels (realistic but pixelated, like the reference).
- paint_rh.js: tiny painted pictures (psTex): ps_clock (stopped at 3), ps_cal, ps_grad, ps_fruit, ps_static0-2, ps_tvoff.
- sets_rh.js: rhRoom(T, cam, { lamp, tv, flash, wind }) - provincial house, typhoon brownout: plastered wall, yero roof on rafters, window with curtains and shutters, bamboo sala chairs (rhBambooChair) and table, gasera, leak basin, papag with pillow and plaid blanket, banig, tsinelas, walis, pail and tabo, blue plastic drawers with CRT TV, water jug; outside banana plant, fence, rain. RHR = key positions.
- cast_rh.js: kyle (unchanged 2D drawn) + lady (the woman in white: tall, grey skin, long ink hair, face 'multo' = hollow black eyes with streaks + black open mouth; eye type 'hollow' and mouth 'void' were added to stick2d.js in this folder).
- film_rh.js: 5 s test: F1 1.7 far lightning; F2 3.0 lightning, she is outside the window; TVON 4.1 the TV comes on; F3 4.55 she is inside behind Kyle. snd_rh.py = rain on yero, thunder, drip, TV snow (no music).
DELIVERED 08:55: /mnt/user-data/outputs/retro_filipino_horror_test.mp4 (5.0 s, 150 frames). Waiting for his verdict on the look.
