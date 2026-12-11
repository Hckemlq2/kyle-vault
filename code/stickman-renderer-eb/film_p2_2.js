// ANG BABAE SA ISAWAN - PART 2 (27.2 .. 41.8 s): he calls her, takes her hand, sends the tropa off; the recess on the bench; walking her back.
'use strict';
// ---- S10 "Pero tinawag ko siya,": her point of view through the railing: Kyle lifts a hand and calls her; the tropa grin behind him
{ const t0 = ph(13);
  shot(t0, (lt, u, T) => { const cam = push(CAM([4.05, 1.22, -2.42], [6.9, 1.12, 1.0], 40), CAM([4.25, 1.22, -2.15], [6.9, 1.13, 1.0], 38), smooth(u)); const st = herBldg(T, cam, {}); hbYard(T, cam, { tw: ph(8) - 8 });
    perform(CAST.kyleU, T, cam, { at: KS, yaw: yawTo(KS, WAIT2), keys: [[-9, 'clasp', { face: 'nervous' }], [t0 + 0.06, 'wave', { face: 'hello' }]], look: [-9, cam.eye] });
    perform(CAST.tropa, T, cam, { at: TS, yaw: yawTo(TS, KS), keys: [[-9, 'idle', { face: 'smug' }], [t0 + 0.3, 'explain2', { face: 'grin' }]], look: [[-9, KS_H], [t0 + 0.4, cam.eye]] }); perform(CAST.tropa2, T, cam, { at: T2S, yaw: yawTo(T2S, WAIT2), keys: [[-9, 'clasp', { face: 'grin' }]], look: [-9, cam.eye] });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, KS_H), aperture: 0.06 }) }; }, { tr: 'whip', dir: -1, d: 0.15, th: 0.45 }); }
// ---- S10b "and I held her hand.": slow motion, side on: he reaches out and takes her hand; hearts burst from their hands
{ const t0 = ph(14), tH = at('held') - 0.12, tD = at('hand'), kl = [-0.707, 0.707];
  const kRest = [K_H[0] + kl[0] * 0.16 + 0.06, 0.52, K_H[2] + kl[1] * 0.16 + 0.06], hRest = [H_H[0] + kl[0] * 0.15 - 0.06, 0.48, H_H[2] + kl[1] * 0.15 - 0.06];
  shot(t0, (lt, u, T) => { const Ts = slowT(T, tH - 0.15, 0.5), cam = push(CAM([3.3, 1.2, 0.95], [5.25, 0.95, -0.95], 44), CAM([3.55, 1.17, 0.7], [5.25, 0.94, -0.95], 42), smooth(u)); const st = herBldg(Ts, cam, {});
    perform(CAST.kyleU, Ts, cam, { at: K_H, yaw: yawTo(K_H, H_H), handL: V.lerp(kRest, HANDS, smooth((Ts - tH + 0.2) / 0.3)), keys: [[-9, 'idle', { face: 'nervous' }], [tH + 0.35, 'idle', { face: 'kilig' }]], look: [[-9, [H_H[0], 1.07, H_H[2]]], [tH + 0.05, HANDS], [tH + 0.6, [H_H[0], 1.07, H_H[2]]]] });
    perform(CAST.her, Ts, cam, { at: H_H, yaw: yawTo(H_H, K_H), handR: V.lerp(hRest, HANDS, smooth((Ts - tH + 0.1) / 0.3)), keys: [[-9, 'idle', { face: 'happy' }], [tH + 0.3, 'idle', { face: 'shy' }]], look: [[-9, [K_H[0], 1.21, K_H[2]]], [tH + 0.25, HANDS], [tH + 0.8, [K_H[0], 1.21, K_H[2]]]] });
    p2Hearts(HANDS, Ts, cam, tH - 0.02, { n: 9, spread: 0.3, size: 0.08, rise: 0.8, rate: 0.6 }); p2Sparkle([HANDS[0], 0.9, HANDS[2]], Ts, cam, { n: 12, w: 1.0, h: 1.0, d: 0.4, size: 0.05, seed: 17 });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, HANDS), aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S11 "Sabi ko sa tropa ko, 'Una na muna kayo. Sasabay ako sa kanya.'": still holding her hand he turns to the tropa and says it; she hides a smile; the tropa go "ayieee" and leave them
{ const t0 = ph(15), tU = ph(16), tC = ph(17) + 0.3;
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tU - t0, c0: CAM([8.25, 1.42, -0.95], [5.85, 1.05, -0.92], 44), c1: CAM([8.1, 1.41, -0.95], [5.85, 1.05, -0.92], 44) }, { a: tU - t0 + 0.35, b: tC - t0, c0: CAM([7.35, 1.38, -0.6], [5.65, 1.15, -0.75], 42), c1: CAM([7.25, 1.37, -0.62], [5.65, 1.16, -0.75], 42) }, { a: tC - t0 + 0.4, b: ph(18) - t0, c0: CAM([6.1, 1.42, -0.35], [7.45, 1.15, 1.65], 40), c1: CAM([6.15, 1.42, -0.25], [7.5, 1.16, 1.7], 40) }]);
    const st = herBldg(T, cam, {}); hbYard(T, cam, { tw: ph(8) - 8 });
    perform(CAST.kyleU, T, cam, { at: K_H, yaw: K_YT, handL: HANDS_T, talk: SAYS(16, 17), loud: LOUD, keys: [[-9, 'idle', { face: 'kilig' }], [tU - 0.05, 'explain', { face: 'smile' }], [ph(17), 'proud', { face: 'grin' }]], look: [[-9, [H_T[0], 1.07, H_T[2]]], [t0 + 0.3, [7.5, 1.27, 1.6]]] });
    perform(CAST.her, T, cam, { at: H_T, yaw: K_YT - 0.2, handR: HANDS_T, keys: [[-9, 'idle', { face: 'shy' }], [ph(17) + 0.2, MOUTH, { face: 'kilig' }]], look: [[-9, [K_H[0], 1.21, K_H[2]]], [tU + 0.5, [7.5, 1.27, 1.6]], [ph(17) + 0.3, [K_H[0], 1.21, K_H[2]]]] });
    const wT = { from: [TS[0], TS[2]], to: [12.0, 2.2], t0: ph(18) - 0.55, t1: ph(18) + 3.5, stride: 0.44 }, wT2 = { from: [T2S[0], T2S[2]], to: [11.5, 2.8], t0: ph(18) - 0.4, t1: ph(18) + 3.6, stride: 0.44 };
    perform(CAST.tropa, T, cam, { walk: wT, yaw: yawTo(TS, K_H), keys: [[-9, 'idle', { face: 'smug' }], [tC - 0.1, 'cheer', { face: 'laugh' }], [ph(18) - 0.6, 'wave', { face: 'grin' }]], look: [-9, [K_H[0], 1.21, K_H[2]]], bounce: [tC] });
    perform(CAST.tropa2, T, cam, { walk: wT2, yaw: yawTo(T2S, K_H), keys: [[-9, 'clasp', { face: 'grin' }], [tC, MOUTH, { face: 'laugh' }], [ph(18) - 0.5, 'point', { face: 'grin' }]], look: [-9, [K_H[0], 1.21, K_H[2]]] });
    return { cam, env: envGold(st.L, { focus: lt < tC - t0 + 0.3 ? dist(cam.eye, [5.8, 1.1, -0.9]) : dist(cam.eye, [7.45, 1.2, 1.65]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S12 "The whole recess, puro kwentuhan at tawanan. Dun na namin nakilala ang isa't isa.": the bench under the narra tree, golden light, leaves drifting; they talk and laugh, then just look at each other
{ const t0 = ph(18), tT = at('tawanan'), tD = ph(19);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tD - t0, c0: CAM([3.35, 1.32, -0.65], [3.6, 0.95, -3.5], 42), c1: CAM([3.4, 1.3, -0.95], [3.6, 0.96, -3.5], 42) }, { a: tD - t0 + 0.6, b: ph(20) - t0, c0: CAM([6.05, 1.2, -2.5], [3.4, 0.98, -3.5], 40), c1: CAM([5.9, 1.19, -2.56], [3.4, 0.99, -3.5], 39) }]);
    const st = admin(T, cam, { leaves: 1, leafC: [3.8, -3.0] });
    perform(CAST.kyleU, T, cam, { at: BN_K, yaw: -0.4, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'explain', { face: 'grin' }], [t0 + 1.1, 'explain2', { face: 'talk' }], [tT - 0.05, 'laugh', { face: 'laugh' }], [tD + 0.2, 'relaxed', { face: 'softsmile' }]], talk: [[t0 + 0.1, t0 + 1.0], [t0 + 1.2, tT - 0.1]], look: [-9, BN_HH] });
    const J = perform(CAST.her, T, cam, { at: BN_H, yaw: 0.55, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'clasp', { face: 'smile' }], [t0 + 0.9, 'laugh', { face: 'laugh2' }], [t0 + 1.7, 'clasp', { face: 'happy' }], [tT, 'laugh', { face: 'laugh' }], [tD + 0.3, 'clasp', { face: 'shy' }]], look: [[-9, BN_KH], [tD + 0.5, cam.eye], [tD + 1.0, BN_KH]] }); palamigCup(J);
    p2Hearts([3.6, 1.15, -3.4], T, cam, tD + 0.3, { n: 6, spread: 0.3, size: 0.07, rise: 0.7, rate: 0.5 }); p2Sparkle([3.6, 1.1, -3.3], T, cam, { n: 12, w: 1.6, h: 1.0, d: 0.4, size: 0.05, seed: 19 });
    return { cam, env: envGold(st.L, { shadowC: [3.6, 0, -3.3], shadowR: 6, focus: lt < tD - t0 ? dist(cam.eye, [3.6, 0.95, -3.48]) : dist(cam.eye, BN_HH), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: 0.4 }); }
// ---- S13 "Pagkatapos ng recess, hinatid ko siya pabalik sa building nila.": hand in hand across her yard toward us; at the opening she steps up into the corridor, turns and waves; he waves back
{ const t0 = ph(20), tR = t0 + 1.9;
  const wK = { from: [1.9, 0.3], to: [K_H[0], K_H[2]], t0: t0 - 0.3, t1: tR, stride: 0.44 }, wH1 = { from: [1.5, -0.25], to: [5.25, -1.3], t0: t0 - 0.3, t1: tR, stride: 0.4 }, wH2 = { from: [5.25, -1.3], to: [5.3, -2.55], t0: tR + 0.05, t1: tR + 0.75, stride: 0.36 };
  const camEnd = CAM([7.4, 1.5, 1.0], [5.35, 1.1, -1.9], 42);
  shot(t0, (lt, u, T) => { const pK = walkPath(T, T, wK), wH = T < tR + 0.05 ? wH1 : wH2, pH = walkPath(T, T, wH), mx = (pK.x + pH.x) / 2, mz = (pK.z + pH.z) / 2;
    const cam = camMix(CAM([mx + 2.6, 1.45, mz - 0.25], [mx, 1.05, mz], 44), camEnd, smooth((T - tR + 0.3) / 0.9)); const st = herBldg(T, cam, {}); hbYard(T, cam, { tw: t0 - 10 });
    const hand = T < tR - 0.1 ? [mx + 0.1, 0.64, mz] : null;
    perform(CAST.kyleU, T, cam, { walk: wK, yaw: yawTo(K_H, [5.3, 0, -2.55]), handL: hand, keys: [[-9, 'relaxed', { face: 'kilig' }], [tR + 0.85, 'wave', { face: 'smile' }]], look: [[-9, [pH.x, 1.07, pH.z]], [tR + 0.2, [5.3, 1.23, -2.55]]] });
    perform(CAST.her, T, cam, { walk: wH, at: [0, corrY(pH.z), 0], yaw: 0.2, handR: hand, keys: [[-9, 'relaxed', { face: 'happy' }], [t0 + 1.2, 'relaxed', { face: 'laugh' }], [tR + 0.8, 'wave', { face: 'shy' }]], look: [[-9, [pK.x, 1.21, pK.z]], [t0 + 0.8, null], [t0 + 1.2, [pK.x, 1.21, pK.z]], [tR + 0.7, KS_H.map((v, i) => i === 1 ? 1.21 : K_H[i])]] });
    if (hand) p2Hearts(hand, T, cam, t0, { n: 4, spread: 0.2, size: 0.06, rise: 0.6, rate: 0.6 });
    return { cam, env: envGold(st.L, { focus: dist(cam.eye, [mx, 1.1, mz]), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
