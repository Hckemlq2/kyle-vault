// ANG BABAE SA ISAWAN - PART 3 (50.7 .. 68.2 s): her building, ONE long shot: up the stairs with the tropa and her ate, the second floor, her (slow motion),
// he calls her and gives the bouquet, his heart going, her ate takes their picture.
'use strict';
// a walk made of legs: [{ from, to, t0, t1 }, ...] -> the leg for time T (before the first: the first; between legs: the last one started)
function legs(T, L) { let w = L[0]; for (const l of L) if (T >= l.t0) w = l; return Object.assign({ stride: 0.42 }, w); }
// height on her building: yard 0, the stairs, the landing 3.3, the second-floor corridor 3.46
const hbY = (x, z) => z > -2.78 ? hbStairY(z) : x >= 14.05 ? 3.3 : 3.46;
function hbWalk(c, T, cam, L, o) { const w = legs(T, L), p = walkPath(T, T, w); return perform(c, T, cam, Object.assign({ walk: w, at: [0, hbY(p.x, p.z), 0] }, o)); }
{ const t0 = ph(20), tS1 = ph(22) - 0.05, tS2 = phE(24) + 0.15, W = t => warpT(t, tS1, tS2, 0.35, 0.3);
  const tNat = at('natulala'), tTaw = at('tinawag'), tIna = at('inabot'), tKin = at('kinakabahan'), tPic = at('pinicturan'), tGan = at('ganda'), tGor = at('gorgeous');
  const MEET_K = [13.2, -3.12], MEET_H = [12.45, -3.25], NOAH_P = [12.85, -2.42], PHOTO = [12.85, 4.72, -2.78];
  const wNoah = [{ from: [14.65, 0.9], to: [14.65, -2.95], t0: t0 - 0.2, t1: t0 + 3.1 }, { from: [14.65, -2.95], to: [13.7, -3.55], t0: t0 + 3.2, t1: t0 + 4.2 }, { from: [13.7, -3.55], to: NOAH_P, t0: W(tKin) + 0.4, t1: W(tKin) + 1.4 }];
  const wKyle = [{ from: [15.15, 1.75], to: [15.0, -2.9], t0: t0 + 0.2, t1: t0 + 3.6 }, { from: [15.0, -2.9], to: [13.55, -3.1], t0: t0 + 3.7, t1: t0 + 5.0 }, { from: [13.55, -3.1], to: MEET_K, t0: W(tTaw) + 0.3, t1: W(tTaw) + 0.9 }];
  const wHer = [{ from: HB2.HER.filter((v, i) => i !== 1), to: MEET_H, t0: W(tTaw) + 0.25, t1: W(tTaw) + 1.1 }];
  const wT1 = [{ from: [14.65, 2.4], to: [14.65, -2.9], t0: t0 + 0.6, t1: t0 + 4.4 }, { from: [14.65, -2.9], to: [13.85, -2.55], t0: t0 + 4.5, t1: t0 + 5.3 }];
  const wT2 = [{ from: [15.15, 2.8], to: [15.1, -2.85], t0: t0 + 0.8, t1: t0 + 4.8 }, { from: [15.1, -2.85], to: [14.25, -3.45], t0: t0 + 4.9, t1: t0 + 5.6 }];
  const L = tt => tt - t0, WAVEL = { aL: [0.62, 0.64, 0.12], eL: [1, -0.7, 0], aR: [-0.04, -0.6, -0.34], eR: [1, 0, -0.2], hp: -0.05 };
  shot(t0, (lt, u, T) => { const Tw = W(T);
    let cam = camPath(lt, [{ a: 0, b: 2.6, c0: CAM([12.0, 1.6, 3.9], [15.3, 1.3, 0.4], 44), c1: CAM([12.4, 2.9, 3.2], [15.1, 2.7, -0.9], 44) },
      { a: 3.4, b: L(tS1) - 0.6, c0: CAM([12.75, 5.75, -0.15], [13.75, 4.58, -3.0], 42), c1: CAM([12.8, 5.7, -0.3], [13.7, 4.58, -3.0], 41) },
      { a: L(tS1) + 0.1, b: L(tS2), c0: CAM([13.55, 4.8, -2.5], [11.9, 4.5, -3.3], 36), c1: CAM([13.25, 4.78, -2.6], [11.9, 4.52, -3.3], 35) },
      { a: L(tS2) + 0.6, b: L(tPic) - 0.25, c0: CAM([12.85, 6.1, -0.2], [12.75, 4.3, -3.2], 46), c1: CAM([12.85, 6.0, -0.4], [12.78, 4.32, -3.2], 45) },
      { a: L(tPic) + 0.3, b: 18.5, c0: CAM([12.4, 5.45, -0.55], [12.8, 4.55, -3.35], 40), c1: CAM([12.42, 5.4, -0.7], [12.8, 4.56, -3.35], 39) }]);
    cam = thump(cam, T > tKin - 0.1 && T < tKin + 1.4 ? hbPulse(T, tKin - 0.05, 1.9) : 0);
    const st = herBldg(Tw, cam, {}); hbXmas(Tw, cam, st.L); hbFloor2(Tw, cam, { noFriends: 1 });
    // her and her two friends at her door
    const herYaw = Tw < W(tS1) + 0.2 ? -1.75 : Tw < W(tTaw) + 0.2 ? 1.1 : Tw < W(tPic) - 0.2 ? 1.5 : 0.45;
    const JH = perform(CAST.herParty, Tw, cam, { walk: legs(Tw, wHer), at: [0, HB2.Y, 0], yaw: herYaw, keys: [[-9, 'laugh', { face: 'laugh' }], [t0 + 2.5, 'explain', { face: 'happy' }], [W(tS1) + 0.15, 'idle', { face: 'calm' }], [W(tS1) + 0.6, TUCK, { face: 'shy', dur: 0.6 }], [W(tGor), 'clasp', { face: 'softsmile' }], [W(tTaw) + 0.2, 'clasp', { face: 'happy' }], [W(tIna) + 0.3, MOUTH, { face: 'kilig' }], [W(tIna) + 0.75, BQ, { face: 'kilig' }], [W(tKin) + 0.6, BQFACE, { face: 'shy' }], [W(tPic) - 0.1, BQ, { face: 'happy' }]],
      look: [[-9, [11.2, 4.6, -2.5]], [W(tS1) + 0.1, [13.4, 4.7, -3.1]], [W(tPic) - 0.15, [12.85, 4.7, -2.42]]], talk: [[t0 + 2.4, t0 + 4.6]], bounce: [W(tIna) + 0.75] });
    crowd('frd', () => { xStand(XP(3), Tw, cam, [11.0, HB2.Y, -2.6], 2.2, { mood: 'chat', look: [11.9, 4.6, -3.3] }); xStand(XP(5), Tw, cam, [11.55, HB2.Y, -2.35], 2.6, { mood: 'chat', look: [11.9, 4.6, -3.3] }); });
    // Kyle: up the stairs with the bouquet behind his back; stops dead; calls her; gives it; his heart; the picture
    const kyYaw = Tw < W(tTaw) + 0.2 ? undefined : Tw < W(tPic) - 0.2 ? -1.55 : -0.45;
    const JK = hbWalk(CAST.kyleP, Tw, cam, wKyle, { yaw: kyYaw, keys: [[-9, HIDE, { face: 'nervous' }], [t0 + 2.0, HIDE, { face: 'nervous2' }], [W(tNat) - 0.1, HIDE, { face: 'wide' }], [W(tS1) + 0.3, HIDE, { face: 'kilig' }], [W(tTaw) - 0.05, WAVEL, { face: 'grin' }], [W(tIna) - 0.15, BQGIVE, { face: 'smile' }], [W(tIna) + 0.85, CHEEKS, { face: 'flustered' }], [W(tKin) + 0.1, 'clasp', { face: 'nervous2' }], [W(tPic) - 0.1, 'wave', { face: 'grin' }]],
      look: [[-9, null], [t0 + 3.9, [11.9, 4.6, -3.3]], [W(tPic) - 0.15, [12.85, 4.7, -2.42]]], bounce: [W(tNat), W(tKin), W(tKin) + 0.55], bounceAmp: 0.045 });
    const given = Tw > W(tIna) + 0.55; if (!given) { if (Tw < W(tTaw) - 0.05) pBouquet(V.add(V.lerp(JK.armL, JK.armR, 0.5), [0, -0.05, 0]), (JK.yaw || 0) + Math.PI, 0.62, 0.35); else if (Tw < W(tIna) - 0.1) pBouquet(V.add(JK.armR, [0, -0.04, 0]), (JK.yaw || 0) + Math.PI, 0.62, 0.35); else bqHands(JK, 0.62, 0.9); } else bqHands(JH, 0.62, Tw > W(tKin) + 0.6 && Tw < W(tPic) - 0.1 ? 0.2 : 0.45);
    // her ate: leads them up, steps aside, then the picture
    const JN = hbWalk(CAST.noahP, Tw, cam, wNoah, { yaw: Tw < W(tKin) + 1.4 ? undefined : Math.PI + 0.05, keys: [[-9, 'relaxed', { face: 'smile' }], [t0 + 4.3, 'wave', { face: 'happy' }], [t0 + 5.3, 'akimbo', { face: 'smirk' }], [W(tPic) - 0.3, SNAP, { face: 'smile' }]], look: [[-9, null], [t0 + 4.2, [11.9, 4.6, -3.3]]] });
    if (Tw > W(tPic) - 0.15) { const m = phoneAt(PHOTO, [12.4, 5.45, -0.55], 'p3_photo', { em: 0.2, glow: 0.3, L: st.L, cam }); const f = Math.exp(-(((T - tPic - 0.35) / 0.07) ** 2)); if (f > 0.02) { const p = M.pt(m, [0.02, 0.06, -0.02]); glowB(p, 0.3, [1, 1, 1], 1.0 * f, cam); st.L.push({ p, r: 3, c: [1, 1, 1], i: 3 * f }); } }
    // the tropa: up behind him, then "ayiee"
    hbWalk(CAST.tropaP, Tw, cam, wT1, { keys: [[-9, 'relaxed', { face: 'grin' }], [W(tIna), 'cheer', { face: 'laugh', dur: 0.2 }], [W(tIna) + 1.0, 'point', { face: 'laugh2' }], [W(tPic) - 0.2, 'laugh', { face: 'grin' }]], look: [[-9, null], [t0 + 5.4, [12.8, 4.6, -3.2]]], bounce: [W(tIna), W(tIna) + 0.5] });
    hbWalk(CAST.tropa2P, Tw, cam, wT2, { keys: [[-9, 'relaxed', { face: 'smile' }], [W(tIna) + 0.1, MOUTH, { face: 'kilig' }], [W(tIna) + 1.2, 'cheer', { face: 'laugh' }]], look: [[-9, null], [t0 + 5.7, [12.8, 4.6, -3.2]]], bounce: [W(tIna) + 1.2] });
    // the yard and the stairs: people coming down, groups in the yard, the first-floor corridor
    crowd('st', () => { hbWalk(XU(3), Tw, cam, [{ from: [15.25, -2.9], to: [15.25, 4.5], t0: t0 - 1.5, t1: t0 + 5.5 }], { keys: [[-9, 'idle', { face: 'smile' }]] }); hbWalk(XU(5), Tw, cam, [{ from: [14.85, -2.9], to: [14.9, 4.5], t0: t0 - 0.2, t1: t0 + 6.8 }], { keys: [[-9, 'explain', { face: 'talk' }]] }); });
    crowd('yd', () => { xStand(XU(6), Tw, cam, [12.2, 0, 2.4], 0.6, { mood: 'chat' }); xStand(XU(8), Tw, cam, [12.85, 0, 2.9], -2.2, { mood: 'chat' }); xStand(XP(20), Tw, cam, [11.0, 0, 1.2], 2.4, { mood: 'party' }); xWalk(XP(21), Tw, cam, [2, 1.6], [16, 1.9], { ph: 0.4 }); });
    crowd('c1', () => { xStand(XP(22), Tw, cam, [12.6, 0.16, -3.1], 1.2, { mood: 'chat' }); xStand(XP(23), Tw, cam, [13.2, 0.16, -3.5], -1.8, { mood: 'party' }); xStand(XU(9), Tw, cam, [10.6, 0.16, -2.7], 2.0, { mood: 'chat' }); });
    const slow = smooth((T - tS1 + 0.2) / 0.4) * (1 - smooth((T - tS2) / 0.4));
    if (slow > 0.02) { p2Sparkle([11.95, 4.65, -3.2], Tw, cam, { n: 18, w: 1.3, h: 1.2, d: 0.6, size: 0.05, a: slow }); p2Hearts([12.0, 4.6, -3.1], Tw, cam, W(tGan), { n: 5, spread: 0.45, size: 0.07, rate: 0.4, a: 0.85 * slow }); }
    if (T > tIna + 0.3 && T < tPic) p2Hearts([12.8, 4.85, -3.2], Tw, cam, W(tIna) + 0.5, { n: 7, spread: 0.5, size: 0.07, rise: 0.7, rate: 0.5 });
    const fc = lt < 2.9 ? dist(cam.eye, [14.9, 2.2, 0]) : lt < L(tS1) ? dist(cam.eye, [13.4, 4.4, -3.1]) : lt < L(tS2) + 0.3 ? dist(cam.eye, [11.9, 4.55, -3.3]) : lt < L(tPic) ? dist(cam.eye, [12.8, 4.4, -3.2]) : dist(cam.eye, [12.8, 4.5, -3.25]);
    return { cam, env: envGold(st.L, { focus: fc, aperture: 0.07 + 0.05 * slow, bloom: 0.85 + 0.35 * slow, shadowC: [13, 3, -2], shadowR: 9 }) }; }, { tr: 'tilt', dir: 1, d: 0.18, th: 0.45 }); }
