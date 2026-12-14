---
name: Ang Babae sa Isawan build (ik)
description: Working notes from building "Ang Babae sa Isawan" Parts 1-3 (Stickman, normal look): files, world layout, kilig effects, crowds, what went wrong and how it was fixed. Read before making Part 4.
aliases: [ik build, isawan build, p2 build, p3 build]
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

# Part 3 (Dec 14 2026)
Voice: voice/tight_p3.py -> voice/voice_p3.wav + timing_p3.js; 50 beats, voice ends 119.58 s, DUR 120.8 s = 3624 frames (28 pieces).
Page p3.html = ik.html + timing_p3.js + paint/cast/sets of Part 2 (her building, her street, hearts) + paint_p3.js, cast_p3.js, sets_p3.js, film_p3_0-5.js, film_p3_end.js.
Shape: 13 scenes, each ONE camera on a camPath (holds joined by glides), joins only between places/times: zoom, whip, tilt (new), varied.
New sets (sets_p3.js): pBouquet (pink cone, roses, ribbon), pParol, pGarland, pXTree, pBalloons, pCeilFan, pMonobloc, pArmchair, pBill; classroom(T, cam, {party}); hbXmas (parols + garlands on her building); hbBack (far side of her yard: windows, trees, milk tea kiosk, banderitas); herPorch; roomCal (December calendar); mallIn (concourse, shops, 6 m tree, arcade with hoops/claws/cabinets); mallOut (dusk facade, MALL sign, plaza, big parol, tricycles).
New helpers (film_p3_0.js): warpT (slow motion inside a shot; keys after it use W(t)), envMix (light that changes inside a shot), envClass/envParty/envMall/envDusk/envStreetPM, crowd extras xStand/xWalk/xDance, pTrike2 (tricycle with an open sidecar so a rider shows), bqHands/bqHandR, poses BQ/BQFACE/BQGIVE/HIDE/SHOWPH/TELL/HANDUP. legs() = multi-leg walks (film_p3_3.js).
Cast (cast_p3.js): herParty and kyleP match Kyle's Dec 18 photo (her: white fur hat, maroon blouse with long sleeves and black collar, black skirt, white over-knee socks, black shoes; Kyle: white tee with short black sleeves, brown pants, white sneakers). 84 extras: xu0-27 (uniform), xp0-27 (party), xc0-27 (street/mall; kids xc2, xc9, xc15, xc22; grey-haired xc12, xc18).
stick2d.js additions: hat type 'fur'; outfit.sleeve {col, len, w, cuff}, outfit.socks {col, u0, w}, outfit.shoes (+ shoeStripe); crowd(name, fn) shared layers; ?skip=a,b in the page URL hides crowd groups (debug).
film_end.js: 'tilt' join (vertical whip, vertical motion blur). anim.js: look: [t, p] now works (before it gave NaN head turns).

## Lessons from Part 3
- Crowds: SPR_MAX is 16 layers. Put extras in crowd() groups (one shared layer per group) and keep the main cast solo. A group layer must sit at the NEAREST member's depth: every figure leaves a dark proxy in the 3D depth, and a layer behind those proxies shows as black silhouettes. Keep each group compact in depth (one row of seats, one walking lane).
- Group by area and keep walkers' loop ends off screen; give long walking lanes phases so nobody passes right in front of the camera in a key hold.
- The shared-layer painter can leave canvas state behind; flush2D resets it between members.
- A camera gliding through a crowd (party dance floor) is fine for a moment; a camera holding next to someone is not. Check the glide midpoints too, not only the holds.
- Gates and fence garlands: a camera going through her gate must pass through the opening at chest height (a waypoint hold in the gate centre), never skim the fence top; gateFull swings the leaves outward onto the sidewalk.
- Holds looking over a fence look bad (the fence fills the lower half and people peek over it). Stage the scene to face a camera INSIDE the yard: the porch couple sits side by side facing +x, the camera holds at the yard's east side, then dollies back toward x 5 for the four-person wide.
- In 9:16 a hold can show only about 24 degrees across at fov 42; when three or four people must be in one hold, pull the camera back, spread them across the camera's right axis (not along its view), and widen to fov 50.
- People who look at someone away from the camera show the back of their head: give them a body yaw toward the camera and let the look turn only the head.
- herStreet takes noBike to hide the yard motorbike when it blocks a hold.
- A glide whose target sweeps across a big prop close by (the 6 m mall tree) fills whole frames with it (dark green). When the cast also has to jump to a new spot, that is a time skip: split the scene into two shots with a join instead of hiding the jump behind the prop.
- A phone insert can't be reached by gliding into his eyes: the camera passes through his head and the dark depth proxy (black frames). Hold the phone low at his side and look at it from beside him with a long lens (fov 15); put his hands at the phone's lower corners, behind it, so the clock stays readable.
- Same in bed (S14): the old Part 2 insert spot (ROOM.PHONE_I) is out of his reach, and gliding to it went through his lap and the blanket (near-black frames). Now one phone stays in his hands the whole scene (just in front of the natural hold), the close-up is taken from above and in front of it at fov 30, and the phone turns up toward the camera as it comes in.
- checkseg only flags a frame darker than 8 or a one-frame flash; also look at the darkest frames of each piece (share of pixels under 31): above about 90% is a black frame for blackdetect's looser test.
- Sound: snd/sfx_p3_*.py + build_p3.sh; VG 0.9 gives -14.1 LUFS.
