// ANG BABAE SA ISAWAN - PART 2 (0 .. 27.2 s): the memory, the hook, Kyle, meeting her ate, the recess chat, her waiting at the railing, the tropa.
'use strict';
// ---- S0 "Akala ko, alam ko na kung gaano siya kaganda." (also the last second of the film): the isawan as a memory; she looks up from her isaw and smiles
{ const tK = at('kaganda');
  shot(0, (lt, u, T) => { const cam = camMix(CAM([3.5, 1.22, -3.12], [2.0, 1.12, -4.48], 34), CAM([3.24, 1.19, -3.32], [2.0, 1.13, -4.5], 32), smooth(sat((lt + 1.2) / (ph(1) + 1.2)))); const st = street(T, cam, { night: 0 });
    const J = perform(CAST.her, T, cam, Object.assign({ keys: [[-9, REST, { face: 'calm', hp: 0.2 }], [0.45, EAT, { face: 'chew' }], [1.1, REST, { face: 'calm', hp: 0.15 }], [tK - 0.2, REST, { face: 'softsmile', hp: -0.05, dur: 0.4 }]], look: [[-9, [3.0, 0.9, -5]], [tK - 0.25, cam.eye]] }, HER_SIT, { yaw: 0.95 })); heldStick(J, 'isaw');
    manong(T, cam); p2Sparkle([2.05, 1.3, -4.4], T, cam, { n: 12, w: 1.1, h: 0.9, d: 0.5, size: 0.045, a: smooth((T - tK + 0.2) / 0.5) });
    return { cam, env: envMemory(st.L, { focus: dist(cam.eye, HER_HEAD) }) }; }); }
// ---- S1 "I was wrong.": her, waiting behind the railing of her building in the golden afternoon. Slow motion: she turns, tucks her hair, smiles
{ const t0 = ph(1);
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.4), cam = push(CAM([3.05, 1.32, -0.2], [4.0, 1.18, -2.45], 34), CAM([3.35, 1.28, -0.85], [4.0, 1.2, -2.45], 32), smooth(u)); const st = herBldg(Ts, cam, { leaves: [4.0, -1.2] });
    perform(CAST.her, Ts, cam, { at: WAIT2, yaw: 0.3, keys: [[-9, LEAN, { face: 'calm' }], [t0 + 0.1, TUCK, { face: 'shy', dur: 0.5 }]], look: [[-9, [5, 1.2, 1.5]], [t0 + 0.08, cam.eye]] });
    p2Sparkle([4.0, 1.3, -2.3], Ts, cam, { n: 16, w: 1.4, h: 1.2, d: 0.6, size: 0.055 }); p2Hearts([4.25, 1.15, -2.2], Ts, cam, t0 + 0.12, { n: 5, spread: 0.5, size: 0.085, rate: 0.5 });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, HER_WH), aperture: 0.1 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S2 "Ako nga pala si Kyle, and this is Part 2 ng story namin.": Kyle today, under the street light at the corner
{ const t0 = ph(2), tN = at('namin');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: ph(3) - t0, c0: CAM([4.55, 1.5, -1.3], [5.25, 1.22, -3.65], 46), c1: CAM([4.6, 1.5, -1.45], [5.25, 1.22, -3.65], 46) }, { a: ph(3) - t0 + 0.5, b: ph(4) - t0, c0: CAM([4.75, 1.45, -2.1], [5.28, 1.3, -3.65], 40), c1: CAM([4.8, 1.45, -2.28], [5.28, 1.3, -3.65], 40) }]);
    const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    perform(CAST.kyle, T, cam, { at: KY_NOW, yaw: -0.3, talk: SAYS(2, 3), loud: LOUD, keys: [[-9, 'idle', { face: 'calm' }], [t0 + 0.05, 'wave', { face: 'smile' }], [ph(3) + 0.05, 'explain', { face: 'calm' }], [tN - 0.15, 'clasp', { face: 'softsmile' }]], look: [[-9, null], [tN - 0.15, [2.0, 0.9, -4.5]]] });
    return { cam, env: envStreetN(st.L, { focus: dist(cam.eye, [5.3, 1.35, -3.62]), aperture: 0.08 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S3 "Nung nagkita kami, kasama niya yung ate niya.": the admin building, Monday: her and Noah, her ate, in front of Kyle. Noah sizes him up, then waves with a smirk
{ const t0 = ph(4), tA = at('ate');
  shot(t0, (lt, u, T) => { const cam = push(CAM([2.75, 1.52, -0.3], [-0.15, 1.1, -3.25], 40), CAM([2.55, 1.5, -0.55], [-0.15, 1.11, -3.25], 39), smooth(u)); const st = admin(T, cam, { leaves: 1, leafC: [-0.4, -2.8] }); adminExtras(T, cam, t0 - 3);
    perform(CAST.kyleU, T, cam, { at: ADM.KYLE, yaw: -1.35, keys: [[-9, 'clasp', { face: 'nervous' }], [tA, 'clasp', { face: 'flustered' }]], look: [[-9, [-0.55, 1.07, -3.05]], [tA - 0.1, [-0.75, 1.12, -3.8]]] });
    perform(CAST.her, T, cam, { at: ADM.HER1, yaw: 1.25, keys: [[-9, 'clasp', { face: 'shy' }], [tA + 0.25, MOUTH, { face: 'kilig' }]], look: [-9, [0.55, 1.21, -3.1]] });
    perform(CAST.noah, T, cam, { at: [-0.75, -3.8], yaw: 0.75, keys: [[-9, 'akimbo', { face: 'smirk' }], [tA - 0.12, 'wave', { face: 'smug' }], [tA + 0.8, 'akimbo', { face: 'smirk' }]], look: [-9, [0.55, 1.21, -3.1]] });
    return { cam, env: envCampus(st.L, { shadowC: [0, 0, -3.2], shadowR: 6, bloom: 0.7, hiTint: [1.06, 1.0, 0.94], focus: dist(cam.eye, [-0.4, 1.1, -3.2]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S4 "Kilig at kaba, sabay.": close on Kyle: kilig (hands on his cheeks, hearts), kaba (his heart thumps), both at once
{ const t0 = ph(5), tK = at('kilig'), tB = at('kaba'), tS = at('sabay');
  shot(t0, (lt, u, T) => { let cam = push(CAM([1.25, 1.36, -1.55], [0.55, 1.2, -3.1], 38), CAM([1.1, 1.35, -1.8], [0.55, 1.21, -3.1], 36), smooth(u)); cam = thump(cam, T < tS + 0.4 ? hbPulse(T, tB - 0.03, 1.8) : 0); const st = admin(T, cam, { leaves: 1, leafC: [0.4, -2.6] });
    perform(CAST.kyleU, T, cam, { at: ADM.KYLE, yaw: -0.35, keys: [[-9, 'clasp', { face: 'wide' }], [tK - 0.05, CHEEKS, { face: 'kilig' }], [tB - 0.05, 'clasp', { face: 'nervous2', hp: 0.06 }], [tS - 0.05, CHEEKS, { face: 'flustered' }]], look: [-9, [-0.55, 1.07, -3.05]], bounce: [tB, tB + 0.55], bounceAmp: 0.05 });
    p2Hearts([0.55, 1.42, -3.0], T, cam, tK, { n: 6, spread: 0.32, size: 0.075, rise: 0.6, rate: 0.55 });
    return { cam, env: envCampus(st.L, { shadowC: [0.5, 0, -3.2], shadowR: 4, bloom: 0.7, focus: dist(cam.eye, [0.55, 1.2, -3.1]), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.4 }); }
// ---- S5a "That afternoon, recess time, chinat ko siya.": his corridor bench in the afternoon; Kyle types with both thumbs, the tropa leans over to peek
{ const t0 = ph(6), BK = [CRT.BENCH[0], CRT.BENCH[1] + 0.22], tC = at('chinat');
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.45, 1.32, -13.75], [-0.4, 0.97, -15.5], 42), CAM([1.1, 1.28, -14.15], [-0.4, 0.98, -15.5], 40), smooth(u)); const st = court(T, cam, {});
    const ty = T > tC - 0.1 ? Math.sin(stepT(T, 15) * 31) * 0.035 : 0;
    const J = perform(CAST.kyleU, T, cam, { at: BK, yaw: 0.35, sit: { h: 0.45, fwd: 0.32 }, keys: [[-9, HOLDT(0), { face: 'calm' }], [tC - 0.1, HOLDT(ty), { face: 'nervous' }]] }); phoneInHands(J, 'p2_day', st.L, cam, { em: 0.6, glow: 0.12 });
    perform(CAST.tropa, T, cam, { at: [BK[0] - 0.72, BK[1]], yaw: 0.9, sit: { h: 0.45, fwd: 0.3 }, keys: [[-9, 'relaxed', { face: 'smug', lean: 0.18 }]], look: [-9, [BK[0] + 0.12, 0.9, BK[1] + 0.32]] });
    perform(CAST.stuB, T, cam, { at: [-3.7, -15.1], yaw: -1.2, keys: [[-9, 'laugh', { face: 'laugh' }], [t0 + 1.4, 'explain', { face: 'grin' }]] }); perform(CAST.stuA, T, cam, { at: [-4.25, -15.35], yaw: 1.0, keys: [[-9, 'clasp', { face: 'shy' }], [t0 + 1.0, 'laugh', { face: 'laugh' }]] });
    return { cam, env: envCourtPM(st.L, { shadowC: [-1.5, 0, -15], shadowR: 6, focus: dist(cam.eye, [BK[0], 1.0, BK[1]]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.4 }); }
// ---- S5b "Sabay tayo mag-recess.": over his thumbs: his message goes out, and her "sige!" pops right back
{ const t0 = ph(7), tS = at('sabay#2') + 0.05, tG = phE(7) - 0.05, P5 = [-0.25, 0.95, -15.1], E5 = [-0.36, 1.24, -15.42];
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(E5, P5, 0.2), P5, 36), CAM(V.lerp(E5, P5, 0.3), V.add(P5, [0, -0.006, 0]), 36), smooth(u)); const st = court(T, cam, {});
    phoneAt(P5, E5, 'p2_day', { em: 0.45, ov: [{ tex: 'p2_b_sabay', x: 0, y: 0.105, w: 0.98, h: 0.108, s: pop(T, tS) }, { tex: 'p2_b_sige', x: 0, y: 0.03, w: 0.98, h: 0.108, s: pop(T, tG) }], thumbs: typeThumbs(T, T < tS), L: st.L, glow: 0, cam });
    return { cam, env: envCourtPM(st.L, { focus: dist(cam.eye, P5), aperture: 0.02, ao: 0, bloom: 0.3, bloomThr: 1.3 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: -0.3 }); }
// ---- S6 "Paglabas namin, nandun na siya sa first floor ng building nila, naghihintay sa railing.": the boys cross her building's yard; the camera finds her waiting at the railing
{ const t0 = ph(8), tN = at('nandun'), WK = { t0: t0 - 0.5, t1: t0 + 4.1, stride: 0.46 };
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.8, c0: CAM([7.6, 1.45, 4.0], [11.0, 1.15, 1.4], 44), c1: CAM([7.5, 1.45, 3.75], [10.3, 1.15, 1.3], 44) }, { a: tN - t0 + 0.9, b: ph(10) - t0, c0: CAM([2.85, 1.38, -0.05], [4.0, 1.15, -2.45], 38), c1: CAM([3.05, 1.35, -0.45], [4.0, 1.16, -2.45], 36) }]);
    const st = herBldg(T, cam, {}); hbYard(T, cam, { tw: t0 - 8 });
    perform(CAST.kyleU, T, cam, { walk: Object.assign({ from: [11.6, 1.5], to: [KS[0], KS[2]] }, WK), yaw: yawTo(KS, WAIT2), keys: [[-9, 'relaxed', { face: 'calm' }], [tN + 0.5, 'idle', { face: 'wide' }]], look: [[-9, null], [tN + 0.4, HER_WH]] });
    perform(CAST.tropa, T, cam, { walk: Object.assign({}, WK, { from: [12.3, 1.9], to: [TS[0], TS[2]], t1: WK.t1 + 0.2 }), yaw: yawTo(TS, KS), keys: [[-9, 'explain', { face: 'grin' }]] });
    perform(CAST.tropa2, T, cam, { walk: Object.assign({}, WK, { from: [12.0, 2.5], to: [T2S[0], T2S[2]], t1: WK.t1 + 0.3 }), yaw: yawTo(T2S, WAIT2), keys: [[-9, 'idle', { face: 'smile' }]] });
    perform(CAST.her, T, cam, { at: WAIT2, yaw: 0.25, keys: [[-9, LEAN, { face: 'calm' }]], look: [-9, [6, 1.2, 2]] });
    return { cam, env: envGold(st.L, { focus: lt < tN - t0 + 0.6 ? dist(cam.eye, [10.5, 1.2, 1.4]) : dist(cam.eye, HER_WH), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.18, zin: -0.4, zout: 0.35 }); }
// ---- S7 "Natulala ako.": slow motion: Kyle stops dead, eyes wide; behind him the tropa trade looks
{ const t0 = ph(10);
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.45), cam = push(CAM([5.9, 1.32, -0.25], [6.92, 1.22, 1.0], 40), CAM([6.05, 1.3, -0.05], [6.92, 1.23, 1.0], 38), smooth(u)); const st = herBldg(Ts, cam, {}); hbYard(Ts, cam, { tw: ph(8) - 8 });
    perform(CAST.kyleU, Ts, cam, { at: KS, yaw: yawTo(KS, WAIT2), keys: [[-9, 'idle', { face: 'wide' }]], look: [-9, HER_WH] });
    perform(CAST.tropa, Ts, cam, { at: TS, yaw: yawTo(TS, KS), keys: [[-9, 'explain', { face: 'grin' }], [t0 + 0.15, 'idle', { face: 'smug' }]], look: [-9, KS_H] });
    perform(CAST.tropa2, Ts, cam, { at: T2S, yaw: yawTo(T2S, WAIT2), keys: [[-9, 'idle', { face: 'smile' }]], look: [[-9, HER_WH], [t0 + 0.25, KS_H]] });
    p2Sparkle([6.9, 1.25, 0.85], Ts, cam, { n: 8, w: 0.9, h: 0.8, d: 0.3, size: 0.05, seed: 11 });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, KS_H), aperture: 0.1 }) }; }, { tr: 'whip', dir: -1, d: 0.15, th: 0.45 }); }
// ---- S8 "She was so pretty.": what he sees, in slow motion: her at the railing, the sun on her, a shy little wave
{ const t0 = ph(11);
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.4), cam = push(CAM([5.05, 1.27, -1.2], [4.0, 1.2, -2.45], 36), CAM([4.95, 1.26, -1.32], [4.0, 1.21, -2.45], 34), smooth(u)); const st = herBldg(Ts, cam, { leaves: [4.0, -1.6] });
    perform(CAST.her, Ts, cam, { at: WAIT2, yaw: 0.7, keys: [[-9, LEAN, { face: 'softsmile' }], [t0 + 0.05, TUCK, { face: 'shy', dur: 0.45 }], [t0 + 0.42, 'wave', { face: 'smile', dur: 0.3 }]], look: [-9, cam.eye] });
    p2Sparkle([4.0, 1.25, -2.3], Ts, cam, { n: 16, w: 1.0, h: 0.9, d: 0.4, size: 0.05, seed: 13 }); p2Hearts([4.3, 1.0, -2.2], Ts, cam, t0, { n: 6, spread: 0.45, size: 0.07, rate: 0.5 });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, HER_WH), aperture: 0.14, bloom: 1.0 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S9 "Kinakabahan pa ako, kasi nandun yung tropa ko.": Kyle wrings his hands; behind him the tropa grin and point
{ const t0 = ph(12), tT = at('tropa');
  shot(t0, (lt, u, T) => { const cam = push(CAM([5.85, 1.4, -1.05], [7.25, 1.15, 1.35], 40), CAM([6.05, 1.4, -0.75], [7.25, 1.16, 1.35], 40), smooth(u)); const st = herBldg(T, cam, {}); hbYard(T, cam, { tw: ph(8) - 8 });
    perform(CAST.kyleU, T, cam, { at: KS, yaw: yawTo(KS, WAIT2) + 0.25, keys: [[-9, 'clasp', { face: 'nervous' }], [tT - 0.1, 'clasp', { face: 'nervous2' }]], look: [[-9, HER_WH], [tT - 0.15, [7.65, 1.27, 1.45]]] });
    perform(CAST.tropa, T, cam, { at: TS, yaw: yawTo(TS, KS), keys: [[-9, 'idle', { face: 'smug' }], [tT - 0.2, 'point', { face: 'grin' }]], look: [[-9, KS_H], [tT - 0.25, HER_WH]], bounce: [tT] });
    perform(CAST.tropa2, T, cam, { at: T2S, yaw: yawTo(T2S, KS), keys: [[-9, 'idle', { face: 'smile' }], [tT, 'cheer', { face: 'laugh' }]], look: [-9, KS_H] });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, KS_H), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
