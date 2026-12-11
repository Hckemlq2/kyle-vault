---
name: Ang Babae sa Isawan build (ik)
description: Working notes from building "Ang Babae sa Isawan" Parts 1 and 2 (Stickman, normal look): files, world layout, kilig effects, what went wrong and how it was fixed. Read before making Part 3.
aliases: [ik build, isawan build, p2 build]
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

# PART 2 (Taglish, kilig version) - Dec 11 2026
Voice: Arcel again; voice/tight_p2.py (Taglish syllable map, "2" = 1 syllable) -> voice/voice_p2.wav + timing_p2.js; 53 phrases, DUR 112.833 s = 3385 frames (27 pieces of 128).
Page p2.html = ik.html with timing_p2.js plus paint_p2.js, cast_p2.js, sets_p2.js, film_ik0.js (shared presets), film_p2_0-5.js, film_p2_end.js. Shot starts are dumped to shots_p2.json for the sound script.
New sets (sets_p2.js): herBldg() = her two-storey building (railing on the first floor with the opening at x 4.65..5.95, corridor pillars every 4 m at x ..2.3, 6.3.., stairs at x 14.2-15.6 rising toward -z, hbStairY(z) gives the step height), day or night; herStreet() = her house with a green gate that swings inward (gateOpen 0..1), neighbours set back to z -4.9 so their front walls stay off the sidewalk.
Kilig helpers: p2Hearts (floating hearts), p2Sparkle (twinkles), slowT (slow motion: pass the slowed time to perform and the set), hbPulse + thump (camera pulse on heartbeats), envGold (low warm side sun), envHBN (her building at night), envCool (the grey "hindi na kasing sigla" look), envPhoneO (phone close-up outdoors at night).
Cast: herNP = her without the backpack (Kyle carries it; p2Bag draws it in his hand).
Holding hands: perform(..., { handL / handR: same world point }) with the two standing about 0.55 m apart and the hands at chest height (0.8). Further apart, the arms cannot reach and nothing shows.
Phone bubbles go in the top half of the screen so the captions never cover them. A long chat scrolls with texSub(TX.p2_strip, offset, 0.79) as an overlay.
## Lessons from Part 2
- 9:16 is narrow: two people side by side need the camera about 3 m away, or stage them in depth (one near, one far). Most first-pass framing problems were this.
- Slow motion stretches key times: a key at T in slowed time arrives much later in real time, so put kilig beats (hand reach, hearts) early enough to land inside the shot.
- Check corridor pillars before placing anyone near the railing; the first staging had a pillar between Kyle and her.
- Sound: snd/sfx_p2_*.py + build_p2.sh; VG 0.9 gives -14.0 LUFS for this voice.
