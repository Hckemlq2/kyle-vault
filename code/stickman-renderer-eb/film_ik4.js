// ANG BABAE SA ISAWAN - PART 4 (57.4 .. 68.4 s): Monday, the admin building. He waits; she comes; she is not the girl at the isawan any more.
'use strict';
const KY_AD = { at: ADM.KYLE, yaw: -0.9 }, HER_WALK = { from: ADM.HER0, to: ADM.HER1, t0: at('nagkita') - 0.4, t1: at('building') + 0.55, stride: 0.38 };
function adminExtras(T, cam) { perform(CAST.stuD, T, cam, { walk: { from: [-9, -4.0], to: [9, -4.1], t0: 56, t1: 70, stride: 0.42 }, yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]] });
  perform(CAST.stuE, T, cam, { walk: { from: [8.5, -1.0], to: [-8.5, -0.6], t0: 57, t1: 71, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'explain', { face: 'talk' }]] }); }
// ---- S24 "Pagdating ng Lunes, nagkita kami sa admin building.": down from the flag and the sign to Kyle waiting at the steps; she comes up the walk
{ const t0 = ph(34), tK = at('kami#3');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.7, c0: CAM([3.0, 5.4, 3.8], [-3.5, 6.8, -2.5], 46), c1: CAM([2.6, 4.8, 3.4], [-3.2, 6.0, -2.6], 46) }, { a: 1.55, b: ph(36) - t0, c0: CAM([2.5, 1.5, 0.9], [-0.2, 1.05, -3.3], 44), c1: CAM([2.25, 1.48, 0.55], [-0.2, 1.05, -3.3], 44) }]);
    const st = admin(T, cam, { leaves: 1 }); adminExtras(T, cam);
    perform(CAST.kyleU, T, cam, Object.assign({ keys: [[-9, 'clasp', { face: 'nervous' }], [t0 + 1.0, 'think', { face: 'nervous' }], [tK, 'idle', { face: 'wide' }]], look: [[-9, [4, 1.5, 0]], [t0 + 1.2, [-4, 1.5, -1]], [tK - 0.1, [-2.5, 1.1, -2.6]]] }, KY_AD));
    perform(CAST.her, T, cam, { walk: HER_WALK, yaw: 1.45, keys: [[-9, 'idle', { face: 'smile' }]], look: [-9, [0.55, 1.21, -3.1]] });
    return { cam, env: envCampus(st.L, { shadowC: [0, 0, -3], shadowR: 9, focus: lt < 1.2 ? 9 : dist(cam.eye, [0.0, 1.15, -3.2]), aperture: 0.04 }) }; }, { tr: 'whip', dir: 1, d: 0.18, th: 0.6 }); }
// ---- S25 "At doon, sobra akong kinabahan.": close on Kyle; crash zoom on "sobra"
{ const t0 = ph(36), tS = at('sobra');
  shot(t0, (lt, u, T) => { let cam = push(CAM([1.3, 1.36, -1.45], [0.55, 1.15, -3.1], 40), CAM([1.15, 1.35, -1.65], [0.55, 1.16, -3.1], 40), smooth(u)); cam.fov *= 1 - 0.28 * smooth((T - tS + 0.04) / 0.14);
    const st = admin(T, cam, { leaves: 1 });
    perform(CAST.kyleU, T, cam, Object.assign({ keys: [[-9, 'clasp', { face: 'wide' }], [tS - 0.05, 'clasp', { face: 'nervous2', hp: 0.06 }]], look: [-9, [-0.55, 1.07, -3.05]] }, KY_AD, { yaw: -0.35 }));
    return { cam, env: envCampus(st.L, { shadowC: [0.5, 0, -3.2], shadowR: 4, focus: dist(cam.eye, [0.55, 1.2, -3.1]), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.4 }); }
// ---- S26 "Kasi hindi na siya 'yung babaeng hindi ko pinapansin.": what he sees: her, in front of him, the sun behind her, leaves coming down; a small wave
{ const t0 = ph(38), tB = at('babaeng#2');
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.3, 1.27, -3.3], [-0.55, 1.03, -3.05], 38), CAM([1.12, 1.26, -3.26], [-0.55, 1.04, -3.05], 35), smooth(u)); const st = admin(T, cam, { leaves: 1, leafC: [-1.4, -2.6] });
    perform(CAST.her, T, cam, { at: ADM.HER1, yaw: Math.PI / 2 + 0.15, keys: [[-9, 'clasp', { face: 'smile' }], [tB - 0.1, 'wave', { face: 'shy' }], [tB + 0.9, 'clasp', { face: 'shy' }]], look: [-9, cam.eye] });
    return { cam, env: envCampus(st.L, { shadowC: [-0.5, 0, -3], shadowR: 4, bloom: 0.75, bloomThr: 1.0, focus: dist(cam.eye, [-0.55, 1.07, -3.05]), aperture: 0.16, hiTint: [1.06, 1.0, 0.94] }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S27 "Siya na pala 'yung hindi ko makakalimutan.": the two of them face to face in front of the building; the camera rises and pulls away; leaves fall, the flag waves
{ const t0 = ph(39);
  shot(t0, (lt, u, T) => { const cam = glide(CAM([0.0, 1.3, 0.0], [0.0, 1.05, -3.1], 40), CAM([0.0, 3.4, 3.4], [0.0, 1.6, -3.6], 46), u * 0.9); const st = admin(T, cam, { leaves: 1, leafC: [0.0, -2.6] }); adminExtras(T, cam);
    perform(CAST.kyleU, T, cam, { at: ADM.KYLE, yaw: -0.95, keys: [[-9, 'clasp', { face: 'softsmile' }]], look: [-9, [-0.55, 1.07, -3.05]] });
    perform(CAST.her, T, cam, { at: ADM.HER1, yaw: 0.95, keys: [[-9, 'clasp', { face: 'shy' }]], look: [-9, [0.55, 1.21, -3.1]] });
    return { cam, env: envCampus(st.L, { shadowC: [-0.2, 0, -3], shadowR: 8, focus: dist(cam.eye, [0.0, 1.15, -3.1]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.45, zout: 0.35 }); }
