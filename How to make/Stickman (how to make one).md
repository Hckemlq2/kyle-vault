---
name: "stickman-story-videos"
description: "Use when the user says /stick or \"Stickman\", or sends a voice MP3 for a Stickman Short: narrated 9:16 story videos with a hand-drawn 2D stick cast in a realistic 3D world."
---

# Stickman story videos (/stick)

Kyle's Stickman niche: narrated vertical Shorts/Reels for TikTok, his Facebook page and YouTube Shorts. Claude writes the script, Kyle makes the voice himself and sends the MP3, and Claude builds the whole video. It is NOT built in Roblox. For the retro PS1/PS2 pixel look ("low poly"), also follow the stickman-retro-lowpoly skill.

## Content lanes
- **Filipino real horror** (bangungot, Biringan, White Lady ng Balete Drive): script in pure Filipino.
- **Famous people / random true stories** (e.g. Einstein's brain): English, narrated with the ElevenLabs "Mark" voice.
- **Made-up stories** ("randoms", e.g. Ang Huling Jeep): allowed, but never present them as true.
- Pick topics viewers already know (famous names, events, legends) so they don't scroll past.

## Script rules
- About 40-65 s of speech. Hook in the very first line.
- Right after the hook: "Ako nga pala si Kyle, at ito ang kwento ng ..." (English: "I'm Kyle, and this is the story of ..."). Kyle's character appears exactly on that line.
- Character lines: the narrator sets them up ("Sabi nga ni Mang Islaw..."), then the shot cuts to that character, who says the line on screen with his mouth moving.
- Make it scary or tense, never boring; put a twist near the end.
- End with a soft CTA that doesn't sound forced, e.g. "Sa akin ka na lang sumunod. Marami pa akong kwento."
- True stories: check facts on real sources first and keep only what is documented. No invented quotes for real named people (dramatized ordinary characters are fine; say "Isinadula ang mga tauhan." in the description). No invented dates or names on props. Add a credit line in the description. Don't name private people.
- Always deliver the script **piece by piece AND as the full script**.
- Kyle generates the voices himself. Never spend his ElevenLabs credits.
- If his MP3 doesn't match the latest script version, align against each version and build the one that matches; tell him which.

## Look
- 1080x1920, 30 fps.
- Realistic, lived-in 3D sets: real textures, soft shadows, ambient occlusion, bloom, cinematic lighting, and MANY realistic props. The map must never look empty or boring.
- Every scene is full of people, not only the main cast: students walking past, groups sitting and talking, vendors, passers-by, people on stairs and in windows. (Kyle, Dec 2026: the Ang Babae sa Isawan videos felt empty because there were too few people.)
- Characters: hand-drawn 2D stick people composited into the 3D world with depth and real shadows, in the style of his reference videos: head about 1.0 wide x 0.9 tall, narrow capsule body, long noodle limbs that bend in curves, small solid black ball hands, face = eyes + brows + mouth (no nose), thick outline, the costume is the body. Our own designs only; never copy a film, brand or other channel's characters.
- Motion: pose-to-pose with overshoot and settle, breathing, blinks, head turns, mouths changing every 2-3 frames while talking. It must be smooth and stable: no shaky bounces, no head nod on every mouth shape, no camera wobble.
- Every video gets a NEW cast, except Kyle's own character: short black crop with a spiky fringe, thick dark brows, thin moustache, pale yellow V-neck, dark blue trousers. Don't focus the video on Kyle.
- Camera always moving (push, crane, slow orbit, tracking alongside people, low angle, dutch tilt). Keep scenes long: one continuous camera move carries a scene across several lines (about 4-8 s), instead of a new shot on every line. (Kyle, Dec 2026: the scenes were too short.)
- Transitions (whip pan, zoom) only where the place or time changes, a few per video and not always the same one; inside a scene the moving camera does the work, no transition. (Kyle, Dec 2026: the same transition on every cut looked repetitive.)
- No pop-up words or titles on screen; text only on physical props. Captions: one or two words at a time, Inter ExtraBold, plain white with a black outline, about 70% down the frame.
- No music. Sound effects only (ambience, foley, thunder, hits), ducked under the voice. Voice mix around -14 LUFS.

## Delivery
- The last frame loops into the first: render the opening shot again at negative time as a short tail.
- No black, blank or white frames, including mid-whip frames in dark scenes.
- TikTok-safe export: H.264 High yuv420p, BT.709, constant 30 fps, AAC 48 kHz, +faststart.
- Deliver the final MP4 and a 1.15x copy.
- Caption: `<title> #storytime #KwentongPinoy #<topic word> #reels` (use #shorts instead of #reels on YouTube).

## How the videos are built
1. **Voice timing** without speech recognition: cut dead air, then align the known script to the audio by syllable counts (dynamic programming over speech segments). Output word and phrase times, voice end and a loudness curve. Make each script beat a phrase so shots can start on beats.
2. **Renderer**: a headless Chromium (Playwright) page drawing a WebGL world (HDR, soft shadows, SSAO, bloom) with the 2D characters painted on canvas layers and depth-composited in. Everything is a pure function of time T, so any frame renders on its own.
3. **Shots**: each shot is a start time plus a function of T that returns the camera and environment. Cover several lines of a scene with one continuous camera path; transitions (whip or zoom with motion blur) only between places or times.
4. **Check before rendering**: stills at the busiest moment of every shot, viewed as contact sheets. Watch for a character right beside the camera (it draws huge and sweeps across the frame), heads blocking the subject, props hiding characters, and 9:16 framing (the horizontal view is narrow, so stage subjects in depth).
Crowds: engine2.js draws at most SPR_MAX characters per frame (8 so far); raise it or paint far-off extras into a shared layer before staging a crowd.
5. **Render** in 128-frame pieces with two workers at most. Check each piece (frame strip + single-frame flash scan) and re-render only the bad ones.
6. **Sound**: synthesize the effects in numpy/scipy, keyed to the same scene times.
7. **Assemble and check**: frame count, clean decode, blackdetect (strict and loose), loudness, first vs last frame.

If earlier project folders with the renderer exist in the workspace, reuse them; otherwise rebuild following this design.