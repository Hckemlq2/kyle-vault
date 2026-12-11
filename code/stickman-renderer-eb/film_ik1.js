// ANG BABAE SA ISAWAN - PART 1 (0 .. 24.2 s): the isawan today, Kyle, Grade 11, the first time he saw her.
'use strict';
const ST0 = IK.STOOL, HER_SIT = { at: [ST0[0], ST0[1], ST0[2]], yaw: 0.85, sit: { h: 0.6, fwd: 0.28 } }, HER_HEAD = [2.0, 1.29, -4.5];
// a woven hand fan (pamaypay) that Manong waves over the coals
function pamaypay(p, T, k) { const a = Math.sin(T * 9) * 0.5 * (k === undefined ? 1 : k); put(M.mm(M.T(p[0], p[1], p[2]), M.RZ(0.3 + a), M.T(0, 0.12, 0), M.S(0.2, 0.24, 0.012)), [0.78, 0.66, 0.42], { mesh: 'sphere', mat: 'banig', matS: 0.2, noShadow: 1 }); tube(p, [p[0], p[1] - 0.12, p[2]], 0.008, [0.6, 0.5, 0.3], { stud: 0 }); }
// Manong at his grill, fanning (every street shot)
const MANONG = T => ({ at: [IK.VEND[0], SW_, IK.VEND[1]], yaw: 0, keys: [[-9, 'idle', { face: 'calm', aR: [0.35, -0.05, 0.6], eR: [1, -0.4, 0], hp: 0.25 }]], look: [-9, IK.GRILL] });
function manong(T, cam) { perform(CAST.manong, T, cam, MANONG(T)); pamaypay([4.35, 1.28, -5.12], T); }
const C_GR0 = CAM([3.5, 1.74, -3.5], [3.84, 1.18, -5.15], 40), C_GR1 = CAM([3.56, 1.7, -3.7], [3.86, 1.19, -5.15], 40);
// ---- S0 (also the last second of the film): the grill at night. Sticks hiss over the coals, the smoke curls up, Manong fans.
shot(0, (lt, u, T) => { const cam = camMix(C_GR0, C_GR1, (lt + 1.2) / (ph(1) + 1.2)); const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
  return { cam, env: envStreetN(st.L, { shadowC: [3.7, 0, -5], shadowR: 3.5, focus: dist(cam.eye, [3.85, 1.12, -4.97]), aperture: 0.1 }) }; });
// ---- S1 "pero tanda ko pa kung saan ko siya unang nakita.": off the grill to the empty red stool and her table (only a bare stick on the plate)
{ const t0 = ph(1);
  shot(t0, (lt, u, T) => { const cam = glide(CAM([3.3, 1.3, -2.8], [2.25, 0.66, -4.45], 46), CAM([3.02, 1.08, -2.98], [2.1, 0.6, -4.48], 44), u); const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    return { cam, env: envStreetN(st.L, { focus: dist(cam.eye, [2.05, 0.55, -4.5]), aperture: 0.08 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S2 "Sa isawan sa kanto ng paaralan.": crane up and back: the glowing stall, the school gate and its sign, the pole and its wires, the corner
{ const t0 = ph(2);
  shot(t0, (lt, u, T) => { const cam = glide(CAM([2.8, 1.35, -2.3], [3.2, 1.05, -5.2], 46), CAM([-0.2, 5.0, 5.4], [1.8, 1.9, -6.2], 50), u * 0.95); const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    return { cam, env: envStreetN(st.L, { shadowR: 10, focus: dist(cam.eye, [3.0, 1.2, -5.0]), aperture: 0.03 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: -0.35 }); }
// ---- S3 "Ako nga pala si Kyle, at ito ang kwento ng babaeng muntik ko nang hindi pansinin.": Kyle today, under the street light at the corner; he glances back at the stool
const KY_NOW = [5.3, SW_, -3.62];
{ const t0 = ph(3), tB = at('babaeng'), tP = at('pansinin');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: ph(4) - t0, c0: CAM([4.55, 1.5, -1.3], [5.25, 1.22, -3.65], 46), c1: CAM([4.6, 1.5, -1.45], [5.25, 1.22, -3.65], 46) }, { a: ph(4) - t0 + 0.6, b: ph(5) - t0, c0: CAM([4.75, 1.45, -2.1], [5.28, 1.3, -3.65], 40), c1: CAM([4.8, 1.45, -2.28], [5.28, 1.3, -3.65], 40) }]);
    const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    perform(CAST.kyle, T, cam, { at: KY_NOW, yaw: -0.3, talk: SAYS(3, 4), loud: LOUD, keys: [[-9, 'idle', { face: 'calm' }], [t0 + 0.05, 'wave', { face: 'smile' }], [ph(4) + 0.05, 'explain', { face: 'calm' }], [tB - 0.08, 'clasp', { face: 'teary' }], [tP - 0.05, 'shrug', { face: 'smile' }]], look: [[-9, null], [tB - 0.12, [2.0, 0.9, -4.5]], [tP - 0.1, null]] });
    return { cam, env: envStreetN(st.L, { focus: dist(cam.eye, [5.3, 1.35, -3.62]), aperture: 0.08 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S4 "Grade 11 ako noon, walang pake sa love life.": a school morning, down the Grade 11 corridor. Kyle on the bench with his laptop; a pair of classmates giggle further down; a girl waves as she passes; he doesn't look up.
{ const t0 = ph(5), tW = at('walang'), BK = [CRT.BENCH[0], CRT.BENCH[1] + 0.22];
  shot(t0, (lt, u, T) => { const cam = push(CAM([2.3, 1.36, -14.45], [-2.2, 1.0, -15.6], 48), CAM([1.85, 1.3, -14.6], [-2.1, 1.0, -15.6], 46), smooth(u)); const st = court(T, cam, {});
    perform(CAST.kyleU, T, cam, { at: BK, yaw: 0.35, sit: { h: 0.45, fwd: 0.32 }, keys: [[-9, 'idle', { face: 'bored', aL: [0.2, -0.3, 0.55], aR: [0.2, -0.3, 0.55], hp: 0.28 }], [tW, 'shrug', { face: 'bored', hp: 0.2, dur: 0.25 }], [tW + 0.55, 'idle', { face: 'bored', aL: [0.2, -0.3, 0.55], aR: [0.2, -0.3, 0.55], hp: 0.28, dur: 0.3 }]] });
    { const m = M.mm(M.T(BK[0] + 0.07, 0.68, BK[1] + 0.32), M.RY(0.35)); put(M.mm(m, M.S(0.34, 0.018, 0.24)), [0.55, 0.57, 0.6], { spec: 0.9 }); put(M.mm(m, M.T(0, 0.11, -0.115), M.RX(-0.25), M.S(0.34, 0.22, 0.012)), [0.3, 0.31, 0.33], { spec: 0.9 }); }
    perform(CAST.stuB, T, cam, { at: [-3.7, -15.1], yaw: -1.2, keys: [[-9, 'laugh', { face: 'laugh' }], [t0 + 1.4, 'explain', { face: 'grin' }]] }); perform(CAST.stuA, T, cam, { at: [-4.25, -15.35], yaw: 1.0, keys: [[-9, 'clasp', { face: 'shy' }], [t0 + 1.0, 'laugh', { face: 'laugh' }]] });
    perform(CAST.stuF, T, cam, { walk: { from: [-5.6, -14.8], to: [-1.3, -14.85], t0: t0 - 0.6, t1: t0 + 3.0, stride: 0.38 }, yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'happy' }], [t0 + 1.4, 'wave', { face: 'happy' }], [t0 + 2.5, 'idle', { face: 'smile' }]], look: [-9, [BK[0], 1.0, BK[1]]] });
    return { cam, env: envCampus(st.L, { shadowC: [-1.5, 0, -15], shadowR: 6, ambTop: [0.34, 0.38, 0.46], focus: dist(cam.eye, [-0.35, 1.0, -15.5]), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.45 }); }
// ---- S5 "Pauwi kami ng tropa ko, nakita namin siyang kumakain ng isaw.": dusk, the three come out of the gate toward us; the camera turns to her, eating isaw on the red stool
{ const t0 = ph(7), tN = at('nakita#2'), WK = { t0: t0 - 0.9, t1: t0 + 3.7, stride: 0.44 };
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tN - t0 + 0.05, c0: CAM([5.1, 1.5, -3.3], [-1.6, 1.2, -4.3], 40), c1: CAM([4.85, 1.5, -3.3], [-1.6, 1.2, -4.3], 40) }, { a: tN - t0 + 0.75, b: ph(9) - t0, c0: CAM([3.55, 1.32, -3.2], [2.0, 1.1, -4.5], 38), c1: CAM([3.35, 1.3, -3.28], [2.0, 1.12, -4.5], 38) }]);
    const st = street(T, cam, { night: 0 }); manong(T, cam);
    perform(CAST.kyleU, T, cam, { walk: Object.assign({ from: [-3.0, -3.95], to: [0.3, -3.92] }, WK), at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'bored' }]] });
    perform(CAST.tropa, T, cam, { walk: Object.assign({ from: [-3.4, -3.62], to: [-0.1, -3.65] }, WK), at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'explain', { face: 'grin' }], [tN + 0.2, 'point', { face: 'smug' }]], look: [[-9, null], [tN + 0.1, [2.0, 1.1, -4.5]]] });
    perform(CAST.tropa2, T, cam, { walk: Object.assign({ from: [-3.9, -4.25], to: [-0.6, -4.22] }, WK), at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]] });
    const J = perform(CAST.her, T, cam, Object.assign({ keys: eatKeys(t0 + 0.4, 3) }, HER_SIT)); heldStick(J, 'isaw');
    return { cam, env: envStreetD(st.L, { focus: lt < tN - t0 + 0.4 ? dist(cam.eye, [-0.5, 1.3, -3.9]) : dist(cam.eye, HER_HEAD), aperture: 0.06 }) }; }, { tr: 'whip', dir: -1, d: 0.18, th: 0.6 }); }
// the three, stopped on the sidewalk west of the stall
const BOYS_ST = { kyle: [0.3, SW_, -3.92], tropa: [-0.12, SW_, -3.64], tropa2: [-0.62, SW_, -4.24] }, KY_HEAD = [0.3, 1.36, -3.92], TR_HEAD = [-0.12, 1.42, -3.64];
// ---- S6 "Sabi ng kaibigan ko, 'Pre, kapatid 'yan ni Noah, classmate natin.'": the tropa nudges Kyle and nods back at her
{ const t0 = ph(9), tK = at('kapatid'), tN = at('noah');
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.4, 1.45, -1.2], [0.8, 1.15, -4.25], 48), CAM([-1.15, 1.43, -1.45], [0.8, 1.15, -4.25], 46), smooth(u)); const st = street(T, cam, { night: 0 }); manong(T, cam);
    perform(CAST.kyleU, T, cam, { at: BOYS_ST.kyle, yaw: -0.3, keys: [[-9, 'idle', { face: 'bored' }], [tK, 'idle', { face: 'neutral', dur: 0.3 }]], look: [[-9, TR_HEAD], [tK + 0.15, [2.0, 1.0, -4.5]], [tN + 0.4, TR_HEAD]] });
    perform(CAST.tropa, T, cam, { at: BOYS_ST.tropa, yaw: 0.25, talk: SAYS(10), loud: LOUD, keys: [[-9, 'idle', { face: 'grin' }], [ph(10), 'explain', { face: 'smug', lean: 0.1, side: 0.08 }], [tK - 0.05, 'point', { face: 'grin' }], [tN + 0.3, 'explain2', { face: 'smug' }]], look: [[-9, KY_HEAD], [tK - 0.1, [2.0, 1.0, -4.5]], [tN + 0.25, KY_HEAD]] });
    const J = perform(CAST.her, T, cam, Object.assign({ keys: eatKeys(t0 + 0.6, 3) }, HER_SIT)); heldStick(J, 'isaw');
    return { cam, env: envStreetD(st.L, { focus: dist(cam.eye, KY_HEAD), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.35 }); }
// ---- S7 "'Ah, 'yun pala.'": closer on Kyle, not impressed
{ const t0 = ph(11);
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.15, 1.48, -2.6], [0.3, 1.3, -3.92], 38), CAM([1.05, 1.47, -2.76], [0.3, 1.3, -3.92], 38), u); const st = street(T, cam, { night: 0 });
    perform(CAST.kyleU, T, cam, { at: BOYS_ST.kyle, yaw: 0.55, talk: SAYS(11), loud: LOUD, keys: [[-9, 'idle', { face: 'bored' }], [t0 + 0.1, 'shrug', { face: 'bored', hp: 0.08, dur: 0.3 }], [phE(11) - 0.1, 'relaxed', { face: 'calm' }]], look: [[-9, [2.0, 1.0, -4.5]], [t0 + 0.6, null]] });
    perform(CAST.tropa, T, cam, { at: BOYS_ST.tropa, yaw: 0.6, keys: [[-9, 'explain2', { face: 'smug' }]], look: [-9, KY_HEAD] });
    return { cam, env: envStreetD(st.L, { focus: dist(cam.eye, KY_HEAD), aperture: 0.1 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S8 "Wala lang sa akin.": seen from the road: he walks on past her without a look; she keeps eating; the friends look back at her
{ const t0 = ph(12);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.6, 1.3, -1.25], [1.1, 1.0, -4.3], 52), CAM([0.8, 1.28, -1.45], [1.15, 1.0, -4.3], 52), smooth(u)); const st = street(T, cam, { night: 0 }); manong(T, cam);
    perform(CAST.kyleU, T, cam, { walk: { from: [-0.3, -3.85], to: [1.25, -3.75], t0: t0 - 0.05, t1: t0 + 1.4, stride: 0.46 }, at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'relaxed', { face: 'bored' }]] });
    perform(CAST.tropa, T, cam, { walk: { from: [-0.8, -3.6], to: [0.55, -3.55], t0: t0 + 0.1, t1: t0 + 1.5, stride: 0.44 }, at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smug' }]], look: [-9, [2.0, 1.0, -4.5]] });
    perform(CAST.tropa2, T, cam, { walk: { from: [-1.3, -4.15], to: [-0.2, -4.05], t0: t0 + 0.2, t1: t0 + 1.6, stride: 0.42 }, at: [0, SW_, 0], yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]], look: [-9, [2.0, 1.0, -4.5]] });
    const J = perform(CAST.her, T, cam, Object.assign({ keys: eatKeys(t0 + 0.2, 2) }, HER_SIT)); heldStick(J, 'isaw');
    return { cam, env: envStreetD(st.L, { focus: dist(cam.eye, [1.5, 1.3, -3.85]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.3 }); }
