---
name: "in-this-town-story-videos"
description: "Use when the user says /town, /true or \"In this town\", or sends voice parts for one: English narrated 9:16 story Shorts starring their blocky Roblox avatar, made by Claude, not in Roblox Studio."
---

# "In this town" story Shorts (/town and /true)

Kyle's narrated story Shorts starring his own blocky Roblox avatar. Claude writes the script and builds the video itself, NOT in Roblox Studio, and acts as his Shorts coach.
- **/town** (or "In this town"): made-up stories.
- **/true** (or "In this town true stories"): real stories (A Street Cat Named Bob, Hachiko), told to be sad.

## Ideas
- Every series opens with "In this town..." plus ONE wild fact about the town (every newborn has a stand; the first word you say is your power; at 8 PM all the monsters rise).
- Don't repeat earlier formats (no "5 rules" lists, no houses again). Keep ideas random and fresh. When asked, give a numbered list of ideas and wait for his pick.
- Every story has a plot twist.

## Script
- English, Gen Z narrator voice, short punchy sentences.
- About 1 minute; longer is fine. No Part 2 / Part 3 and no "Part N" banner.
- True stories say "This is a true story." Check the facts first (e.g. Wikipedia) and keep only documented facts.
- Kyle makes the voice in Fish Audio, which has a 500-character limit, so split the script into parts of 500 characters or fewer.
- Deliver the script piece by piece AND as the full script.
- The voice comes back already sped up to 1.3x and pitched. Only cut the dead air so the narration runs continuously; don't change speed or pitch.

## Look
- It must look like it's from Roblox Studio: blocky avatars, Roblox-style parts and materials, but with realistic lighting, shadows, maps, models, animations and camera angles.
- Main character = Kyle's blocky avatar (pompadour hair with a curl, pinstripe shirt with a tie, sleepy face). NPCs look like real Roblox avatars.
- A different map/town every video, never repeated.
- Walks with planted feet (no sliding), animated poses and faces, moving camera.
- On-screen captions are the same as the Stickman videos: one or two words at a time, Inter ExtraBold, plain white with a black outline.
- No music; realistic sound effects only.

## Delivery
- No black frames; the last frame is a full picture.
- TikTok-safe export: H.264 High yuv420p, BT.709, constant 30 fps, AAC 48 kHz, +faststart. A Bob video once went to a black screen after uploading to TikTok, so always export this way and check.
- He posts on TikTok and Facebook.

## How it's built
Same pipeline as the Stickman videos (headless WebGL renderer where every frame is a pure function of time, stills checked before rendering, 128-frame pieces with two workers, synthesized sound effects, assembly checks), but with real 3D blocky characters instead of the 2D stick cast.