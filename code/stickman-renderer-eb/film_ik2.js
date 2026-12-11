// ANG BABAE SA ISAWAN - PART 2 (24.2 .. 36.0 s): the school fair. He sees her again with Noah; the tropa shouts; Kyle denies everything.
'use strict';
const SHOUT = { aL: [0.02, 0.5, 0.6], aR: [0.02, 0.5, 0.6], eL: [1, -0.6, 0.2], eR: [1, -0.6, 0.2], lean: -0.08, hp: -0.12 }, DENY = { aL: [0.6, 0.38, 0.3], aR: [0.6, 0.38, 0.3], eL: [0.3, -1, 0], eR: [0.3, -1, 0], wag: 1, lean: -0.05 };
// the fair around them: students at the booths and walking about (same people in every shot of the court)
function fairCrowd(T, cam, skip) { skip = skip || {};
  if (!skip.c) perform(CAST.stuC, T, cam, { at: [-7.2, -8.6], yaw: 0.3, keys: [[-9, 'laugh', { face: 'laugh' }]] });
  if (!skip.e) perform(CAST.stuE, T, cam, { at: [4.0, -8.5], yaw: -0.2, keys: [[-9, 'explain', { face: 'talk' }]] });
  if (!skip.d) perform(CAST.stuD, T, cam, { walk: { from: [6, -5.5], to: [-6, -6.2], t0: 23.5, t1: 36, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'idle', { face: 'smile' }]] });
  if (!skip.f) perform(CAST.stuF, T, cam, { at: [-1.5, -10.65], yaw: 0, keys: [[-9, 'explain2', { face: 'happy' }]] });
  if (!skip.ab) { perform(CAST.stuA, T, cam, { at: [-11.25, -0.6], yaw: 1.3, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'laugh', { face: 'laugh' }]] }); perform(CAST.stuB, T, cam, { at: [-11.25, 0.2], yaw: 1.4, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'explain', { face: 'grin' }]] }); } }
function palamigCup(J) { const h = J.armL; put(M.mm(M.T(h[0], h[1] + 0.05, h[2] + 0.02), M.S(0.07, 0.11, 0.07)), [0.95, 0.6, 0.2], { mesh: 'cyl32', spec: 1.2 }); tube([h[0] + 0.01, h[1] + 0.1, h[2] + 0.02], [h[0] + 0.03, h[1] + 0.2, h[2] + 0.02], 0.004, [0.9, 0.2, 0.3], { stud: 0 }); }
const GIRL_NOAH = { at: CRT.GIRLS[0], yaw: 0.45 }, GIRL_HER = { at: CRT.GIRLS[1], yaw: -0.35 };
// ---- S9 "Ilang araw lang, nakita ko ulit siya sa event sa school, kasama si Noah.": high over the bunting, then down behind the boys to the two girls at the palamig booth
{ const t0 = ph(13), tS = at('siya#2'), tK = at('kasama');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.9, c0: CAM([3.6, 6.4, 5.8], [-1.2, 2.4, -8.5], 50), c1: CAM([3.2, 5.9, 5.0], [-1.2, 2.2, -8.5], 50) }, { a: 2.0, b: ph(16) - t0, c0: CAM([1.1, 2.0, -1.6], [-1.45, 1.0, -8.1], 36), c1: CAM([0.95, 1.95, -1.95], [-1.45, 1.02, -8.1], 36) }]);
    const st = court(T, cam, {});
    const N = perform(CAST.noah, T, cam, Object.assign({ talk: [[t0 + 0.5, t0 + 1.6], [t0 + 2.3, t0 + 3.3]], keys: [[-9, 'explain', { face: 'talk', aL: [0.2, -0.2, 0.5] }]], look: [-9, [-1.0, 1.4, -8.05]] }, GIRL_NOAH)); palamigCup(N);
    perform(CAST.her, T, cam, Object.assign({ keys: [[-9, 'clasp', { face: 'smile' }], [t0 + 1.7, 'laugh', { face: 'laugh' }], [t0 + 2.6, 'clasp', { face: 'smile' }]], look: [-9, [-2.1, 1.4, -8.2]] }, GIRL_HER));
    perform(CAST.kyleU, T, cam, { walk: { from: [-2.4, 0.6], to: CRT.BOYS[0], t0: t0 - 0.5, t1: tS - 0.1, stride: 0.44 }, yaw: Math.PI - 0.1, cheat: 9, keys: [[-9, 'relaxed', { face: 'calm' }], [tS, 'idle', { face: 'surprised', dur: 0.3 }]], look: [-9, [-1.3, 1.4, -8.1]] });
    perform(CAST.tropa, T, cam, { walk: { from: [-0.9, 0.5], to: CRT.BOYS[1], t0: t0 - 0.4, t1: tS, stride: 0.44 }, yaw: Math.PI + 0.1, cheat: 9, keys: [[-9, 'explain', { face: 'grin' }]], look: [[-9, [-1.9, 1.5, -2.6]], [tK, [-1.6, 1.4, -8.1]]] }); fairCrowd(T, cam);
    return { cam, env: envCourt(st.L, { shadowC: [-1.5, 0, -5], shadowR: 9, focus: lt < 1.5 ? 12 : dist(cam.eye, [-1.5, 1.1, -8.1]), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.18, th: 0.6 }); }
// ---- S10a "Biglang sumigaw ang tropa ko, 'Noah! Reto daw si Kyle sa kapatid mo,": the tropa cups his hands and shouts across the court; crash zoom on "Reto"; Kyle's jaw drops
{ const t0 = ph(16), tN = at('noah#3'), tR = at('reto'), tK = at('kyle#2');
  shot(t0, (lt, u, T) => { let cam = push(CAM([-1.2, 1.22, -5.3], [-1.2, 1.12, -2.7], 48), CAM([-1.18, 1.2, -5.0], [-1.2, 1.14, -2.7], 48), smooth(u)); { const z = smooth((T - tR + 0.05) / 0.16); cam.fov *= 1 - 0.32 * z; cam.target = V.lerp(cam.target, [-0.8, 1.3, -2.8], z); }
    const st = court(T, cam, {});
    perform(CAST.tropa, T, cam, { at: CRT.BOYS[1], yaw: Math.PI + 0.25, talk: SAYS(17, 18), loud: LOUD, keys: [[-9, 'idle', { face: 'smug' }], [tN - 0.2, SHOUT, { face: 'shout', dur: 0.18 }], [tR - 0.08, SHOUT, { face: 'shout', hp: -0.2, lean: -0.12 }]], bounce: [tN - 0.05, tR] });
    perform(CAST.kyleU, T, cam, { at: CRT.BOYS[0], yaw: Math.PI - 0.35, keys: [[-9, 'idle', { face: 'calm' }], [tN, 'idle', { face: 'wide' }], [tR + 0.05, 'surprised', { face: 'gasp' }], [tK - 0.02, 'fear', { face: 'flustered' }]], look: [[-9, [-1.5, 1.4, -8.1]], [tN + 0.1, [-0.8, 1.3, -2.8]]] }); fairCrowd(T, cam, { f: 1, c: 1, e: 1 });
    return { cam, env: envCourt(st.L, { shadowC: [-1.2, 0, -2.5], shadowR: 6, focus: dist(cam.eye, [-0.7, 1.27, -2.8]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.4 }); }
// ---- S10b "sabi ni Kyle!'": wide from the side: he points at Kyle; across the court Noah bursts out laughing, she covers her mouth
{ const t0 = ph(18);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.55, 1.78, 0.45], [-1.38, 1.0, -6.0], 46), CAM([-0.6, 1.75, 0.15], [-1.38, 1.02, -6.0], 46), smooth(u)); const st = court(T, cam, {});
    perform(CAST.tropa, T, cam, { at: CRT.BOYS[1], yaw: -Math.PI / 2 - 0.2, talk: SAYS(18), loud: LOUD, keys: [[-9, flipPose(POSES.point), { face: 'laugh' }]], look: [-9, [-1.9, 1.5, -2.6]] });
    perform(CAST.kyleU, T, cam, { at: CRT.BOYS[0], yaw: Math.PI / 2 + 0.3, keys: [[-9, 'fear', { face: 'flustered' }]], look: [-9, [-0.7, 1.27, -2.8]] });
    const N = perform(CAST.noah, T, cam, Object.assign({ keys: [[-9, 'laugh', { face: 'laugh2' }]] }, GIRL_NOAH, { yaw: 0.25 })); palamigCup(N);
    perform(CAST.her, T, cam, Object.assign({ keys: [[-9, { aL: [-0.08, 0.5, 0.5], aR: [-0.08, 0.5, 0.5], eL: [1, -0.4, 0.3], eR: [1, -0.4, 0.3], hp: 0.1 }, { face: 'shy' }]] }, GIRL_HER, { yaw: 0.1 })); fairCrowd(T, cam, { ab: 1, c: 1, e: 1 });
    return { cam, env: envCourt(st.L, { shadowC: [-1.2, 0, -4.5], shadowR: 7, focus: dist(cam.eye, [-1.3, 1.2, -2.7]), aperture: 0.04 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.5 }); }
// ---- S11 "'Uy, hindi ah! Wala akong sinabing ganun!'": Kyle waves both hands, red-faced; behind him the tropa is laughing
{ const t0 = ph(19), tW = at('wala#2');
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.4, 1.35, -4.4], [-1.55, 1.08, -2.65], 42), CAM([-1.43, 1.33, -4.1], [-1.55, 1.08, -2.65], 42), smooth(u)); const st = court(T, cam, {});
    perform(CAST.kyleU, T, cam, { at: CRT.BOYS[0], yaw: Math.PI - 0.15, talk: SAYS(19, 20), loud: LOUD, keys: [[-9, DENY, { face: 'flustered' }], [tW - 0.05, 'explain2', { face: 'flustered', lean: 0.08 }], [tW + 0.7, DENY, { face: 'flustered' }]], bounce: [t0 + 0.05] });
    perform(CAST.tropa, T, cam, { at: [-0.95, -1.6], yaw: Math.PI - 0.3, keys: [[-9, 'laugh', { face: 'laugh2' }]] });
    return { cam, env: envCourt(st.L, { shadowC: [-1.5, 0, -2.6], shadowR: 5, focus: dist(cam.eye, [-1.55, 1.2, -2.65]), aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.4 }); }
