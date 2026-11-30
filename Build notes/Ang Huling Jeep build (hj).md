# ANG HULING JEEP (Stickman, retro "low poly" look) - started Nov 19 2026
Kyle sent the Arcel voice ("Here's the voice of jeep"). The MP3 is script VERSION 1 with the soft CTA (the aligner fits v1 cleanly: cost 2.6, vs 11.2 for v2).
Made-up story: do NOT claim it is true, no credit line. Caption: `Ang Huling Jeep #storytime #KwentongPinoy #jeep #reels` (+ #shorts note).
Voice: voice/tight_hj.py 1 -> voice/voice_hj.wav, timing_hj.js (TIMING.phrases = 33 beats, ph(i)), DUR 65.1667 s = 1955 frames.
Beats: 0 Alas-tres | 1 May isang lumang jeep | 2 Lahat ng sumasakay nagbabayad | 3 Pero walang bumababa | 4-5 Kyle | 6 Isang gabi hindi naabutan ni Paolo | 7 Umuulan | 8 Tapos huminto ... walang karatula
| 9 Sumakay siya | 10 Puno ang jeep | 11 Lahat nakayuko | 12 Inabot niya ang bayad | 13 "Bayad po." | 14 Pinasa ... kamay sa kamay | 15 Ang lalamig | 16 Bumulong ang lola | 17 "Hijo... | 18 sana hindi ka na nagbayad."
| 19 Nakita ni Paolo ang kanto nila | 20 "Para po!" | 21 Hindi bumagal | 22 Sumagot ang drayber | 23 "Wala nang bumababa dito." | 24 Tumingin si Paolo sa salamin | 25 Walang laman ang jeep | 26 Pati ang upuan niya
| 27 Kinabukasan isang tsinelas | 28 At kagabi dumaan ulit | 29 May isa pang bakanteng upuan | 30 Kaya kung may humintong jeep ... huwag kang magbabayad | 31 Sa akin ka na lang sumunod | 32 Marami pa akong kwento
Pipeline = copy of scratchpad/rh (see rh/NOTES_RH.md): PS1 = 1, RSCALE 0.25, pixelated materials. engine2.js here allows 12 drawn characters per frame (was 8).
Files: hj.html, mats_hj.js, paint_hj.js, sets_hj.js (street + kanto + stop + jeep), cast_hj.js, film_hj.js, snd_hj.py.
World: road along z (x -3.2..3.2). The jeep drives toward +z in the lane x = -1.5 (its right / kerb side is -x). KANTO at z = 0 (streetlight, waiting shed on the left, sari-sari store on the right).
Boarding stop (Paolo) far up the road at ZB. Jeep local frame: +z = front, driver on +x, floor y 0.6, benches along both sides, rear opening at z -2.5.
Mirror trick: the rear-view mirror is a hole; behind it sits a small copy of the EMPTY cabin (a convex mirror's image).

## Status (Nov 20, 08:50)
- film_hj.js: 24 shots + loop tail (TAIL 64.25), all framed and checked with stills (out/sheet*.jpg). Mirror = reflection about the TILTED mirror (JP_.MT 0.16): Br = B*T(c)*RY(pi)*RX(2*MT)*T(-c), drawn with hjJeep({mini}); real jeep uses {portal, glass, noFront, hl:0, wip:null}.
- SEATS_END: grey Paolo stays in his seat (-1,0); seat (-1,1) beside him is the empty one.
- Render: snapshot scratchpad/hj_r1, queue_hj.txt (15 pieces of 128 frames), workers `bash rqb_hj.sh A|B` -> segs_hj/w*.mp4, logs hlog_A/B.txt. Re-render a piece: move the old one to segs_hj_old/, add its line back to queue_hj.txt, run a worker with a new ID.
- Sound: hj/snd (sfx_hj_head/body/tail.py, build.sh). VG=0.92 gives -14.1 LUFS. Assemble: `bash hj/assemble.sh` -> outputs ang_huling_jeep_final.mp4 + _1.15x.

## DELIVERED (Nov 20, 10:50): outputs/ang_huling_jeep_final.mp4 (65.17 s, 1955 frames, -14.2 LUFS, 0 black/dark/white frames, loops) + ang_huling_jeep_final_1.15x.mp4
- Fixes made during the render: S9 dolly stops at z -2.85 (a passenger beside the lens drew a huge dark bar); S11 coin shot stays on the row; night whips S4/S5/S6 swing 0.35 toward the lamps (mid-whip frames were black);
  the cabin light only dips at 48.96-49.1 (was dark); S20 zoom-in out of the mirror zin 0.15. Old pieces kept in segs_hj_old/.
- Caption given: Ang Huling Jeep #storytime #KwentongPinoy #jeep #reels (#shorts on YouTube). Made-up story: no credit line.
