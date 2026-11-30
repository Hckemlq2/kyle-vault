# Rules for the next video (Hachiko) and every one after it
Reason: the Bob video showed a black screen and jumped back to the start on TikTok (fine in the phone gallery). Kyle asked for the fix to go into the next video, not into Bob.
1. No blank frame anywhere: never fill the screen with black. No fade to black at the end, no cut through black between shots.
2. The last frame is a full picture, so the feed's automatic replay goes straight into the opening.
3. A hard moment (like the headlights in Bob) washes toward white and reaches full white only on the last frame or two before the cut; the next shot fades in from white (`fadeCol` option in renderFrame).
4. Export: use assemble_bob_tt.sh as the template (BT.709 converted and labelled, constant 30 fps, keyframe every 2 s, AAC 48 kHz, faststart), and its checks must report zero black frames.
5. After posting, ask whether the glitch is gone. This cannot be tested on TikTok from here.
Bob status: delivered file untouched. film_bob.js has rules 1-3 applied in code, but the shots were not re-rendered (seg_bob2 holds the originals).
