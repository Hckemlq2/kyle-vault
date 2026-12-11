// ANG BABAE SA ISAWAN - PART 2 (41.8 .. 59.5 s): night dismissal at her building: he waits at the stairs, she comes down, he carries her bag.
'use strict';
// students going home at night (along the yard path, and one pair on the stairs)
function hbNightCrowd(T, cam, skip) { skip = skip || {};
  if (!skip.b) perform(CAST.stuB, T, cam, { walk: { from: [11.5, 1.2], to: [-12, 1.0], t0: 38, t1: 56, stride: 0.44 }, yaw: -Math.PI / 2, keys: [[-9, 'relaxed', { face: 'smile' }]] });
  if (!skip.c) perform(CAST.stuC, T, cam, { walk: { from: [12.0, 1.7], to: [-11, 1.6], t0: 39.5, t1: 57, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'explain', { face: 'talk' }]] });
  if (!skip.d) stairWalk(CAST.stuD, T, cam, { from: [14.6, -2.4], to: [14.6, 3.5], t0: 41.0, t1: 46.2, stride: 0.3 }, { yaw: 0, keys: [[-9, 'relaxed', { face: 'calm' }]] });
  if (!skip.e) stairWalk(CAST.stuE, T, cam, { from: [15.2, -2.6], to: [15.0, 3.8], t0: 41.4, t1: 46.8, stride: 0.3 }, { yaw: 0, keys: [[-9, 'explain', { face: 'talk' }]] }); }
const KY_FACE = yawTo(HB.KYLE_WAIT, [14.5, 0, 0.6]);
// ---- S14 "Gabi na nung uwian.": night falls on her building: lit corridors, lamp posts, students heading home
{ const t0 = ph(21);
  shot(t0, (lt, u, T) => { const cam = glide(CAM([2.0, 7.2, 13.0], [6.0, 2.8, -2.5], 48), CAM([5.6, 2.2, 7.6], [10.0, 1.7, -0.6], 46), u * 0.95); const st = herBldg(T, cam, { night: 1 }); hbNightCrowd(T, cam);
    perform(CAST.kyleU, T, cam, { walk: { from: [9.5, 1.6], to: [HB.KYLE_WAIT[0], HB.KYLE_WAIT[2]], t0: t0 - 0.4, t1: t0 + 2.6, stride: 0.44 }, yaw: KY_FACE, keys: [[-9, 'relaxed', { face: 'calm' }]] });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [9, 1.5, 0]), aperture: 0.03 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: -0.35 }); }
// ---- S15 "Hinintay ko siya sa baba, kasi nasa second floor yung room niya.": Kyle waits at the foot of the stairs; the camera tilts up to the lit second floor
{ const t0 = ph(22), tS = at('second');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tS - t0 - 0.35, c0: CAM([11.0, 1.45, 5.0], [13.7, 1.15, 2.4], 40), c1: CAM([11.25, 1.45, 4.7], [13.7, 1.16, 2.4], 40) }, { a: tS - t0 + 0.45, b: ph(23) - t0, c0: CAM([11.4, 1.5, 4.8], [14.6, 4.2, -2.8], 46), c1: CAM([11.5, 1.55, 4.6], [14.6, 4.35, -2.9], 46) }]);
    const st = herBldg(T, cam, { night: 1 }); hbNightCrowd(T, cam, { b: 1 });
    perform(CAST.kyleU, T, cam, { at: HB.KYLE_WAIT, yaw: KY_FACE, keys: [[-9, 'behind', { face: 'calm' }], [t0 + 1.1, 'clasp', { face: 'nervous' }]], look: [[-9, [14.9, 1.4, 0.4]], [tS - 0.2, [14.8, 4.5, -3.4]]] });
    return { cam, env: envHBN(st.L, { focus: lt < tS - t0 ? dist(cam.eye, KW_H) : dist(cam.eye, [14.6, 4.2, -2.8]), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.45 }); }
// ---- S16a "Pagbaba niya,": slow motion, from low beside the stairs: she comes down with her friend, the stair light behind her, sparkles
{ const t0 = ph(23), wH = { from: [14.55, -1.3], to: [HER_B[0], HER_B[2]], t0: t0 - 0.5, t1: t0 + 3.2, stride: 0.3 }, wA = { from: [15.15, -1.8], to: [14.95, 1.3], t0: t0 - 0.4, t1: t0 + 3.3, stride: 0.3 };
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.45), cam = push(CAM([12.95, 1.0, 1.95], [14.6, 1.95, -0.45], 42), CAM([13.1, 1.02, 1.75], [14.6, 1.85, -0.3], 40), smooth(u)); const st = herBldg(Ts, cam, { night: 1 }); st.L.push({ p: [13.6, 2.7, 0.4], r: 5, c: [1, 0.86, 0.66], i: 1.8 });
    const pH = walkPath(Ts, Ts, wH); stairWalk(CAST.her, Ts, cam, wH, { yaw: yawTo(HER_B, HB.KYLE_WAIT), keys: [[-9, 'relaxed', { face: 'smile' }]], look: [[-9, [15.2, 1.5, -1]], [t0 + 0.4, KW_H]] }); stairWalk(CAST.stuA, Ts, cam, wA, { yaw: 0, keys: [[-9, 'explain', { face: 'talk' }]], look: [-9, [pH.x, 1.5 + hbStairY(pH.z), pH.z]] });
    p2Sparkle([pH.x, hbStairY(pH.z) + 1.1, pH.z], Ts, cam, { n: 14, w: 1.1, h: 1.1, d: 0.5, size: 0.055, seed: 23 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [pH.x, hbStairY(pH.z) + 1.07, pH.z]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S16b "starstruck talaga ako.": Kyle's face, mouth open, sparkles in the air, a heart floats up
{ const t0 = at('starstruck') - 0.12;
  shot(t0, (lt, u, T) => { const cam = push(CAM([13.05, 1.4, 0.85], [13.72, 1.22, 2.5], 40), CAM([13.12, 1.38, 1.0], [13.72, 1.22, 2.5], 38), smooth(u)); const st = herBldg(T, cam, { night: 1 }); st.L.push({ p: [13.4, 2.0, 1.6], r: 3, c: [1, 0.86, 0.66], i: 1.2 });
    perform(CAST.kyleU, T, cam, { at: HB.KYLE_WAIT, yaw: KY_FACE, keys: [[-9, 'idle', { face: 'gasp' }], [t0 + 0.45, 'idle', { face: 'kilig' }]], look: [-9, [14.4, 1.9, 0.7]] });
    p2Sparkle([13.7, 1.3, 2.35], T, cam, { n: 12, w: 0.9, h: 0.8, d: 0.3, size: 0.05, seed: 29 }); p2Hearts([13.72, 1.45, 2.45], T, cam, t0 + 0.3, { n: 4, spread: 0.28, size: 0.07, rise: 0.5 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, KW_H), aperture: 0.1 }) }; }, { tr: 'whip', dir: -1, d: 0.14, th: 0.4 }); }
// ---- S17 "Ganun pala siya kaganda.": her, at the foot of the stairs, warm light on her face. Slow motion: a hair tuck, a little "hi"
{ const t0 = ph(24);
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.45), cam = push(CAM([14.2, 1.2, 3.45], [14.3, 1.12, 1.9], 40), CAM([14.19, 1.19, 3.3], [14.3, 1.12, 1.9], 38), smooth(u)); const st = herBldg(Ts, cam, { night: 1 }); st.L.push({ p: [14.0, 2.0, 3.0], r: 4, c: [1, 0.86, 0.66], i: 1.4 });
    perform(CAST.her, Ts, cam, { at: HER_B, yaw: yawTo(HER_B, HB.KYLE_WAIT), keys: [[-9, 'clasp', { face: 'shy' }], [t0 + 0.08, TUCK, { face: 'shy', dur: 0.45 }], [t0 + 0.45, 'wave', { face: 'smile', dur: 0.3 }]], look: [-9, cam.eye] });
    perform(CAST.stuA, Ts, cam, { at: [14.95, hbStairY(1.3), 1.3], yaw: -0.6, keys: [[-9, 'clasp', { face: 'smug' }]], look: [-9, HER_BH] });
    p2Sparkle([14.3, 1.15, 1.9], Ts, cam, { n: 16, w: 0.9, h: 0.9, d: 0.4, size: 0.045, seed: 31 }); p2Hearts([14.5, 0.95, 1.85], Ts, cam, t0, { n: 5, spread: 0.35, size: 0.065, rate: 0.5 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, HER_BH), aperture: 0.14, bloom: 1.05 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S18 "Nahiya ako, may kasama pa siya.": the three of them: Kyle scratches the back of his head; her friend giggles and nudges her
{ const t0 = ph(25);
  shot(t0, (lt, u, T) => { const cam = push(CAM([13.3, 1.5, 4.6], [14.35, 1.0, 1.75], 42), CAM([13.38, 1.48, 4.4], [14.35, 1.01, 1.75], 41), smooth(u)); const st = herBldg(T, cam, { night: 1 }); st.L.push({ p: [13.9, 2.4, 2.9], r: 4, c: [1, 0.86, 0.66], i: 1.3 });
    perform(CAST.kyleU, T, cam, { at: HB.KYLE_WAIT, yaw: yawTo(HB.KYLE_WAIT, HER_B), keys: [[-9, 'idle', { face: 'shy' }], [t0 + 0.2, SCRATCH, { face: 'shy' }]], look: [[-9, HER_BH], [t0 + 0.9, [14.9, 1.2, 1.3]], [t0 + 1.5, HER_BH]] });
    perform(CAST.her, T, cam, { at: HER_B, yaw: yawTo(HER_B, HB.KYLE_WAIT), keys: [[-9, 'clasp', { face: 'shy' }], [t0 + 0.9, MOUTH, { face: 'kilig' }]], look: [[-9, KW_H], [t0 + 0.8, [14.9, 1.2, 1.3]], [t0 + 1.3, KW_H]] });
    perform(CAST.stuA, T, cam, { at: [14.95, hbStairY(1.3), 1.3], yaw: -1.2, keys: [[-9, 'clasp', { face: 'grin' }], [t0 + 0.6, 'laugh', { face: 'laugh' }]], look: [-9, HER_BH], bounce: [t0 + 0.65] });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, HER_BH), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S19 "Pero kinaya ko, first interaction pa lang namin.": close on Kyle: a breath, his jaw sets; then a small brave smile
{ const t0 = ph(26), tI = at('interaction');
  shot(t0, (lt, u, T) => { let cam = push(CAM([15.0, 1.32, 2.4], [13.7, 1.22, 2.5], 44), CAM([14.88, 1.3, 2.42], [13.7, 1.22, 2.5], 42), smooth(u)); cam = thump(cam, T < tI ? hbPulse(T, t0 + 0.1, 1.6) * 0.7 : 0); const st = herBldg(T, cam, { night: 1 }); st.L.push({ p: [14.6, 2.0, 2.6], r: 4, c: [1, 0.86, 0.66], i: 1.3 });
    perform(CAST.kyleU, T, cam, { at: HB.KYLE_WAIT, yaw: yawTo(HB.KYLE_WAIT, HER_B), keys: [[-9, 'clasp', { face: 'nervous2' }], [t0 + 0.6, 'idle', { face: 'serious', hp: -0.05 }], [tI - 0.1, 'idle', { face: 'softsmile' }]], look: [-9, HER_BH], bounce: [t0 + 0.6], bounceAmp: 0.06 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, KW_H), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S20 "'Akin na yung bag mo. Ako na magbubuhat.'": side on: he holds out his hand; she blinks. Then he has her bag at his side and she covers her smile
{ const t0 = ph(27), tB = ph(28) - 0.1;
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tB - t0, c0: CAM([15.55, 1.42, 1.45], [13.7, 1.12, 2.5], 42), c1: CAM([15.45, 1.41, 1.5], [13.7, 1.13, 2.5], 41) }, { a: tB - t0 + 0.3, b: ph(29) - t0, c0: CAM([13.3, 1.45, 4.5], [14.3, 1.0, 1.9], 42), c1: CAM([13.34, 1.44, 4.38], [14.3, 1.01, 1.9], 41) }]);
    const st = herBldg(T, cam, { night: 1 }); st.L.push({ p: [14.0, 2.4, 2.2], r: 5, c: [1, 0.86, 0.66], i: 1.5 }); const has = T >= tB + 0.15;
    const JK = perform(CAST.kyleU, T, cam, { at: HB.KYLE_WAIT, yaw: yawTo(HB.KYLE_WAIT, HER_B), talk: SAYS(27, 28), loud: LOUD, keys: [[-9, 'idle', { face: 'smile' }], [t0 + 0.1, OFFER, { face: 'smile' }], [tB + 0.15, BAGHOLD, { face: 'grin' }]], look: [-9, HER_BH] }); if (has) p2Bag(JK.armR, JK.yaw);
    perform(has ? CAST.herNP : CAST.her, T, cam, { at: HER_B, yaw: yawTo(HER_B, HB.KYLE_WAIT), keys: [[-9, 'clasp', { face: 'shy' }], [t0 + 0.5, 'clasp', { face: 'surprised' }], [tB + 0.15, MOUTH, { face: 'kilig' }]], look: [-9, KW_H] });
    if (has) p2Hearts([14.3, 1.3, 1.95], T, cam, tB + 0.3, { n: 5, spread: 0.3, size: 0.065, rise: 0.6 });
    return { cam, env: envHBN(st.L, { focus: lt < tB - t0 + 0.15 ? dist(cam.eye, KW_H) : dist(cam.eye, HER_BH), aperture: 0.06 }) }; }, { tr: 'whip', dir: -1, d: 0.15, th: 0.45 }); }
// ---- S21 "Lowkey, kinikilig ako.": walking her out across the yard, her bag in his hand. Whenever she looks at him he plays it cool; when she looks away he grins
{ const t0 = ph(29), wK = { from: [13.2, 1.25], to: [6.2, 1.25], t0: t0 - 0.5, t1: t0 + 5.0, stride: 0.44 }, wH = { from: [13.3, 1.8], to: [6.3, 1.8], t0: t0 - 0.5, t1: t0 + 5.0, stride: 0.4 }, tL = at('kinikilig') - 0.25;
  shot(t0, (lt, u, T) => { const pK = walkPath(T, T, wK), cam = CAM([pK.x - 2.5, 1.38, 2.35], [pK.x - 0.1, 1.1, 1.5], 42); const st = herBldg(T, cam, { night: 1 }); hbNightCrowd(T, cam, { b: 1, c: 1 });
    const JK = perform(CAST.kyleU, T, cam, { walk: wK, keys: [[-9, BAGHOLD, { face: 'kilig' }], [tL + 0.05, BAGHOLD, { face: 'calm' }], [tL + 0.75, BAGHOLD, { face: 'kilig' }]], look: [[-9, null], [tL, [pK.x - 0.2, 1.07, 1.8]], [tL + 0.7, null]] }); p2Bag(JK.armR, JK.yaw);
    perform(CAST.herNP, T, cam, { walk: wH, keys: [[-9, 'relaxed', { face: 'happy' }]], look: [[-9, null], [tL - 0.1, [pK.x, 1.21, 1.25]], [tL + 0.65, null]] });
    p2Hearts([pK.x, 1.55, 1.25], T, cam, t0, { n: 4, spread: 0.2, size: 0.06, rise: 0.4, rate: 0.6, a: T > tL && T < tL + 0.7 ? 0.0 : 0.95 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [pK.x, 1.15, 1.5]), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
