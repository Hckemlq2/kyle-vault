# Renderer code

No videos, voice files or photos are kept here, only code.

- `stickman-renderer-eb/`: normal Stickman look. Last used for Ang Babae sa Isawan Part 3 (page `p3.html`, files `*_p3*`, it also loads the Part 1 and Part 2 sets); Part 2 is page `p2.html` (files `*_p2*`), Part 1 is page `ik.html` (files `*_ik*`); Einstein's brain is page `eb.html`. `evalpage.js` / `dbgshot.js` run a line of JS in a page (or render one frame after it) for debugging; `?skip=a,b` on a page hides those crowd groups. `shots_dump.js` writes the shot list the sound script reads.
- `retro-lowpoly-renderer-hj/`: retro low poly look (last used for Ang Huling Jeep). Page `hj.html`; `t.html` + `film_test.js` for test shots.
- `in-this-town-renderer-itt/`: blocky Roblox "In this town" look (new look test). Page `test.html`.
- `queue/`: split the film into 128-frame pieces and render with two workers (`mkqueue_*.py`, `rqb*.sh`, `pop.py`); `checkseg.sh` scans a finished piece for black or flash frames.

How a video is built (details in the "how to make" notes):

1. Put the voice MP3 in `voice/` and run the aligner (`voice/tight_*.py`) to get `timing_*.json/js` (words, pieces, loudness).
2. Write the film (`film_*.js`): one shot per piece of the script. Characters come from `cast_*.js`, places from `sets_*.js`.
3. Check stills: `NODE_PATH=$(npm root -g) node shoot2.js hj.html stills out 1.0 5.0` (page, out folder, times in seconds).
4. Render the pieces with the queue, build the sound (`snd/build.sh`), then `bash assemble.sh` (checks black frames, loudness, TikTok-safe H.264 export).
