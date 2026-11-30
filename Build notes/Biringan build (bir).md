# BIR: new character style + movement toolkit (for the Biringan video)

Pictures: `out/cast_sheet.jpg` (all six, = `renderFrame(-1)`), `out/motion_test_sheet.jpg` (12 stills of the 5 s test).
Test page: `node shoot2.js test.html stills <dir> <t...>`; T 0..5 = movement test, 5..8 = turnaround of all six (every side), 8..9 = sitting + holding a prop, -1 = cast sheet.

## Script order (see test.html)
engine.js, engine2.js, mats2.js, stick.js, stick2d.js, **anim.js, cast.js**, room.js, timing, overlay2.js, film_core.js (or film_bang.js), sets.js, your shots, film_end.js.
The page must await `document.fonts.load('800 100px Inter')` (test.html and bang_b1.html do).

## Draw a character: one call per character per frame
```js
const J = perform(CAST.kyle, T, cam, {
  at: [x, z],            // feet on the ground ([x, y, z] for a raised floor)
  yaw: 0.2,              // body facing, 0 = toward +z (the camera side)
  keys: [[-9, 'idle', { face: 'smile' }], [2.1, 'wave', { face: 'happy' }], [3.0, 'explain', { face: 'hello' }]],   // pose-to-pose; or just 'idle'
  talk: [[2.15, 3.65]],  // seconds when this character speaks -> mouth shapes every 2-3 frames (+ loud: { fps, v: [0..1] } to follow the voice)
  look: [[-9, null], [1.9, [x, y, z]]],   // head turns to a world point (null = straight ahead)
  walk: { from: [x, z], to: [x, z], t0, t1 },   // replaces `at`; faces along the path, turns to `yaw` when it stops
  bounce: [1.66], bounceAmp: 0.065,       // emphasis hops (crouch, stretch, land, settle)
  sit: { h: 0.26, fwd: 0.24 },            // sit on something h high
  handR: [x, y, z] });                    // a hand reaches a world point (hold / push a prop); also handL
// J.head, J.armL / J.armR (hand positions), J.root, J.face
```
Other options: `life` (0..1 idle life), `fps` (pose stepping), `cheat` (max head angle away from the camera, default 0.66 rad; 9 = allow profile / back of head), `noBlink`, `noDraw`.
What it adds by itself: breathing, slow head drift, weight shift, blinks, anticipation before each key, overshoot + settle, a squash pop on every pose change, hat / hair lagging behind the head, 3D shadow proxies, soft shading from the light of the shot.
Poses are stepped at `ANIM_FPS` = 15 ("on twos"); camera and walk path stay smooth. Set `ANIM_FPS = 30` for smooth poses.

## Poses (POSES in anim.js)
idle, relaxed, akimbo, hipR, wave, point, pointUp, shrug, think, explain, explain2, cheer, surprised, laugh, clasp, behind, proud, sad, fear, crouch. `flipPose('hipR')` mirrors.
A key is `[time, pose, { face, dur (0.2), pop (0.06), ant (0.1), ...any pose field }]`. Pose fields: lean, side, twist, hy / hp / hr (head yaw / pitch / roll), dy, sq (stretch), stance, aL / aR (hand from the shoulder in arm lengths: [out, up, forward]), eL / eR (which way the arm bows). L / R = screen-left / right when facing the camera.
Small parts, usable alone: `act(T, keys)`, `alive`, `blinkAt`, `talkMouth(T, spans, loud)`, `bounceAt(T, t0, amp)`, `walkPath`, `lookYaw`.

## Faces (FACES in stick2d.js)
All old names still work (neutral, sleep, sleep_o, uneasy, moan1, moan2, still, worry, shout, serious, smile, smirk, sad, scared, stern, stern_o, talk, wide, sad_o, happy, think, grit).
New: calm, grin, grin2, laugh, laugh2, surprised, gasp, angry, annoyed, smug, nervous, eerie, proud, blink, explain, hmm, hello.
A face is `{ eye: dot|half|happy|closed|blink|tight|wide, brow: [tilt, raise], mouth: line|small|frown|smile|smirk|wavy|o|open|grit|grin|laugh|ta|tb|tc|td|te, sweat, blush, lx, ly }`; a name or an object is accepted everywhere. No nose.

## Define a character (cast.js)
```js
{ name, seed, s: 1 /* size */, k: { leg, arm, th, tw, hd } /* proportion multipliers */, face: 'smile', skin,
  hair: { style: 'crop'|'part'|'granny'|'long'|'under'|'m'|'short'|'lola', col: 'black'|'grey'|'white'|'brown'|'dark'|'ink',
          bun: { az, el, r, pin }, puffs: [{ az, el, r, fluff }], hat: { type: 'brim'|'cap', col, band, visor, w } },
  feat: { brows: 1, browW, browL, browUp, browCol, stache: 'thin', glasses: 'round'|'rect', stubble: '#col', wr, blush, glint, eyeS },
  outfit: { col, shape: 'capsule'|'dress'|'broad', bot, botH, belt, rib, dots, stripes, hem, neck: 'v'|'round'|'polo'|'sando'|'barong'|'high'|'coat',
            trim, buttons, pocket, patch, brooch, shawl: { col }, towel: { col, stripe } } }
```
Cast: `CAST.kyle, islaw, pacing, kargador, histo, biringan`. Hair is a region on the head sphere (HAIRDEF: hairline as a function of the angle round the head), so it turns with the head.

## What changed
- stick.js: new proportions `SK` (head 0.44 x 0.40 m, body 0.44 x 0.27, legs 0.67, arms 0.46, about 1.5 m); limbs are single curves (`noodle`); `stickman` takes `k`, `sq`, `dry`, `brim`; `standY(s, k)` = hip height.
- stick2d.js: rewritten painter. `stick2D(def, J, cam)` now only queues; figures are painted inside `renderScene` (a wrapper calls `flush2D`), when the light is known. One layer per character (`layers: 2` splits head and body).
- engine2.js: one number, the brightness of 2D layers (1.25 -> 1.45) so heads read off-white in daylight.
- overlay2.js: captions = Inter 800, 68 px, white, 10 px black outline + soft shadow, at 0.70 of the height, punctuation removed, case as spoken. Two words share a caption when their letters add up to 12 or fewer (space not counted), the pause between them is 0.1 s or less and no punctuation follows the first. Settings in `CAP`.
- film_end.js: new `castSheet()`; `renderFrame` also draws FXQ on the cast sheet (name labels). film_core.js: the shot helpers of film_bang.js for pages that do not load it.
- orig/: the files as they were before.

## Limits / not done
- Checked with stills only (single frames and runs of consecutive frames); nobody has watched it move as video yet.
- `loud` (voice-driven mouth) is written but untested: there is no Biringan voice file yet.
- The old Bangungot shots still run but their poses were tuned for the old proportions (arm targets, hip heights), so they look off.
- At most 8 2D layers per frame (`SPR_MAX` in engine2.js); more needs that number, `uSprA[8]` and the loop bound raised together.
- No lying-down helper (the old `sleeper` in film_b1.js is the pattern), no fingers, props are separate 3D objects placed at `J.armL / armR` or via `handL / handR`.
