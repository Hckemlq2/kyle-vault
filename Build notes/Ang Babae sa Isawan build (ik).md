---
name: Ang Babae sa Isawan build (ik)
description: Working notes from building "Ang Babae sa Isawan - Part 1" (Stickman, normal look, Filipino): files, world layout, what went wrong and how it was fixed. Read before making Part 2 or 3.
aliases: [ik build, isawan build]
---
# ANG BABAE SA ISAWAN - Part 1 (Stickman, normal look) - Dec 11 2026
Kyle's own love story told in Filipino, 3 parts; Part 1 voice = Arcel (ElevenLabs, made by Kyle). The voice matched the final script (aligner cost 2.8, 40 phrases = 40 beats).
Voice: voice/tight_ik.py -> voice/voice_ik.wav + timing_ik.js; DUR 69.567 s = 2087 frames (16 pieces of 128).
Code: code/stickman-renderer-eb/ (engine shared with Einstein's brain): ik.html loads cast_ik.js, paint_ik.js, sets_ik1.js (street corner), sets_ik2.js (court + admin), sets_ik3.js (bedroom + phone), film_ik0-4.js, film_ik_end.js.
Cast (cast_ik.js): kyle (today), kyleU (Grade 11 uniform), kyleH (home shirt), her (new 'bob' hair = long-hair curtain cut at the jaw, centre part; lanyard), noah, tropa, tropa2, manong (vendor), stuA-F extras. New faces: shy, kilig, flustered, softsmile, nervous2, chew, bored, teary.
stick2d.js additions (old videos unaffected): hair curtain length/width (cL, cW), outfit.lanyard (+ cardY), off-screen figures are skipped.

## World layout
- Street (sets_ik1.js): main road along x, school sidewalk z -3.5..-6.6 at y 0.15 (characters on it need at: [x, 0.15, z]), school wall z -6.75, gate centre x -3, isaw stall at x 3.6 z -5.25 (grill IK.GRILL), her red stool IK.STOOL [2.0, 0.15, -4.5], corner pole x 5.75, sari-sari store across the side street (x 11-17).
- Court (sets_ik2.js court()): court lines x -14..14, booths at z -10 (palamig at x -1.5), Grade 11 corridor at z -14..-16.4 with the GRADE 11 door at x -1.9, stage at the west end, bleachers south.
- Admin (sets_ik2.js admin()): front wall z -6.5, steps down to z -3.8, Kyle ADM.KYLE [0.55, -3.1], she comes from the west to ADM.HER1 [-0.55, -3.05], flag at x -6.5, narra tree at x 5.2.
- Bedroom (sets_ik3.js room()): bed along the west wall, window north, desk with the editing PC east. Kyle sitting up in bed ROOM.SIT, on the bed edge ROOM.EDGE. Phone close-ups use ikPhone(p, R, screen, { ov: pop-in bubbles, thumbs }).

## Lessons (keep for Part 2 and 3)
- Head heights standing at y 0: Kyle 1.21, her 1.07, tropa 1.27, Noah 1.11. Aim close-ups at the head, not higher.
- Only 8 drawn figures fit in one frame (SPR_MAX 8 in this engine). Extras beyond that drew as black silhouettes. Fixed by skipping off-screen figures and performing the main cast before the crowd.
- jPot's last argument is a flower COLOUR (passing 1 drew black blobs).
- The phone's glow light must not sit on the close-up camera path (volumetric fog blew up into black frames). Phone close-ups use envPhoneN (no fog volume, no AO) and screen em about 0.2 at night.
- Night isawan: keep the stall bulb low (1.7) or the school wall turns white.
- A far ring of buildings and trees (ikSkyline) stops the "sea horizon" look in outdoor shots.
- Sound: snd/sfx_ik_*.py, build_ik.sh; VG 0.95 gives about -14 LUFS.
- Render: queue/mkqueue_ik.py + rqb_ik.sh (two workers, about 1.7 s per frame each); queue/checkseg.sh scans a piece for black or flash frames. Assemble: assemble_ik.sh.
