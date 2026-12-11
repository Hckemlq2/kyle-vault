// ANG BABAE SA ISAWAN - PART 2 (84.5 .. 111.6 s): since then: together every day, less hustle, she understood, consistent, so sweet; then quieter days, and still every night.
'use strict';
// ---- S31 "Since then, lagi na kaming magkasama.": golden afternoon at the admin building: hand in hand toward us, leaves drifting
{ const t0 = ph(41), wK = { from: [0.28, -4.0], to: [0.28, 0.4], t0: t0 - 0.5, t1: t0 + 2.9, stride: 0.44 }, wH = { from: [-0.28, -4.0], to: [-0.28, 0.4], t0: t0 - 0.5, t1: t0 + 2.9, stride: 0.4 };
  shot(t0, (lt, u, T) => { const pK = walkPath(T, T, wK), pH = walkPath(T, T, wH), mz = (pK.z + pH.z) / 2, cam = CAM([0.45, 1.3, mz + 2.7], [0, 1.08, mz], 42); const st = admin(T, cam, { leaves: 1, leafC: [0, mz - 0.5] });
    const hand = [0, 0.64, mz + 0.05];
    perform(CAST.kyleU, T, cam, { walk: wK, handR: hand, keys: [[-9, 'relaxed', { face: 'happy' }]], look: [[-9, [pH.x, 1.07, pH.z]], [t0 + 1.0, null], [t0 + 1.6, [pH.x, 1.07, pH.z]]] });
    perform(CAST.her, T, cam, { walk: wH, handL: hand, keys: [[-9, 'relaxed', { face: 'laugh' }], [t0 + 0.9, 'relaxed', { face: 'happy' }]], look: [[-9, [pK.x, 1.21, pK.z]], [t0 + 1.3, null]] });
    p2Hearts(hand, T, cam, t0, { n: 5, spread: 0.25, size: 0.06, rise: 0.7, rate: 0.55 }); p2Sparkle([0, 1.2, mz], T, cam, { n: 12, w: 1.6, h: 1.4, d: 0.6, size: 0.05, seed: 41 });
    return { cam, env: envGold(st.L, { sunDir: V.norm([-0.35, 0.3, -0.88]), shadowC: [0, 0, mz], shadowR: 6, focus: dist(cam.eye, [0, 1.1, mz]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: 0.4 }); }
// ---- S32 "Binawasan ko yung time ko sa pag-hu-hustle para sa kanya.": his desk at night, mid-edit. The phone on the desk lights up; he looks from the screen to the phone, switches the monitor off and picks the phone up
{ const t0 = ph(42), tB = at('binawasan') + 0.2, tP = at('para') - 0.1, PD = [1.5, 0.775, -0.32];
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.15, 1.52, 0.45], [1.3, 1.02, -0.9], 44), CAM([0.05, 1.48, 0.2], [1.3, 1.03, -0.9], 42), smooth(u)); const mon = 0.5 * (1 - smooth((T - tP - 0.1) / 0.3)) + 0.03; const st = room(T, cam, { night: 1, mon, noPack: 1 });
    const pick = T > tP + 0.35;
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, KEYS, { face: 'serious' }], [tB + 0.3, KEYS, { face: 'neutral' }], [tP, 'idle', { face: 'smile' }], [tP + 0.35, HOLD, { face: 'softsmile' }]], look: [[-9, [1.88, 1.08, -0.9]], [tB + 0.2, PD], [tP - 0.1, [1.88, 1.08, -0.9]], [tP + 0.3, null]] }, AT_DESK));
    if (pick) phoneInHands(J, 'p2_night', st.L, cam, { em: 0.35, glow: 0.8 });
    else ikPhone(PD, M.mm(M.RY(-0.4), M.RX(-Math.PI / 2)), 'p2_night', { em: T > tB ? 0.6 : 0.03, glow: T > tB ? 0.5 : 0, L: st.L, cam });
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [1.08, 1.15, -0.95]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: -0.35 }); }
// ---- S33 "Kinwento ko sa kanya yung hustle ko. She understood kung hindi ako laging mabilis mag-reply,": the bench again: he shows her his edits on the laptop; she listens and nods, smiling
{ const t0 = ph(43), tU = ph(44);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tU - t0, c0: CAM([3.85, 1.3, -1.4], [3.65, 0.95, -3.5], 42), c1: CAM([3.8, 1.28, -1.6], [3.65, 0.96, -3.5], 42) }, { a: tU - t0 + 0.5, b: ph(45) - t0, c0: CAM([3.45, 1.12, -2.35], [3.25, 0.98, -3.5], 38), c1: CAM([3.42, 1.12, -2.5], [3.25, 0.99, -3.5], 36) }]);
    const st = admin(T, cam, { leaves: 1, leafC: [3.8, -3.0] });
    perform(CAST.kyleU, T, cam, { at: BN_K, yaw: -0.3, sit: { h: 0.45, fwd: 0.25 }, talk: [[t0 + 0.1, tU - 0.2]], keys: [[-9, 'explain', { face: 'talk' }], [t0 + 1.0, 'explain2', { face: 'smile' }], [tU, 'relaxed', { face: 'nervous' }], [tU + 1.2, 'relaxed', { face: 'softsmile' }]], look: [[-9, [3.8, 0.75, -3.25]], [t0 + 0.6, BN_HH]] }); lapLaptop(BN_K, -0.55, 0.5);
    perform(CAST.her, T, cam, { at: BN_H, yaw: 0.55, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, 'clasp', { face: 'smile' }], [tU + 0.1, 'clasp', { face: 'softsmile', hp: 0.16, dur: 0.18 }], [tU + 0.4, 'clasp', { face: 'softsmile', hp: -0.02, dur: 0.18 }], [tU + 0.7, 'clasp', { face: 'softsmile', hp: 0.16, dur: 0.18 }], [tU + 1.0, 'clasp', { face: 'happy', hp: 0, dur: 0.2 }]], look: [[-9, [3.8, 0.75, -3.25]], [t0 + 0.9, BN_KH]] });
    return { cam, env: envGold(st.L, { shadowC: [3.6, 0, -3.3], shadowR: 6, focus: lt < tU - t0 ? dist(cam.eye, [3.65, 0.95, -3.48]) : dist(cam.eye, BN_HH), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: 0.4 }); }
// ---- S34 "pero I stayed consistent.": the thread, a week of it: every night a good night, every night one back
{ const t0 = ph(45);
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.1), V.add(ROOM.PHONE_I, [0, 0.02, 0]), 38), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.22), V.add(ROOM.PHONE_I, [0, -0.005, 0]), 38), smooth(u)); const st = room(T, cam, { night: 1 });
    ikPhone(ROOM.PHONE_I, PH_R, 'p2_streak', { em: 0.2, thumbs: [[0.62, -0.3, 0], [-0.62, -0.28, 0]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.3 }); }
// ---- S35 "Sobrang sweet namin noon.": the isawan at dusk, the two of them at her table now; he holds out a stick for her, she laughs
{ const t0 = ph(46);
  shot(t0, (lt, u, T) => { const cam = push(CAM([4.35, 1.35, -2.2], [2.55, 1.02, -4.25], 42), CAM([4.2, 1.33, -2.4], [2.55, 1.03, -4.25], 41), smooth(u)); const st = street(T, cam, { night: 0 }); manong(T, cam);
    const JH = perform(CAST.her, T, cam, Object.assign({ keys: [[-9, REST, { face: 'happy' }], [t0 + 0.5, REST, { face: 'laugh' }], [t0 + 1.3, EAT, { face: 'chew' }]], look: [-9, [2.85, 1.29, -4.05]] }, HER_SIT)); heldStick(JH, 'isaw');
    const JK = perform(CAST.kyleU, T, cam, Object.assign({ keys: [[-9, 'idle', { face: 'grin' }], [t0 + 0.2, OFFER, { face: 'grin' }]], look: [-9, HER_HEAD] }, KY_SIT)); heldStick(JK, 'isaw', 0.5);
    p2Hearts([2.45, 1.4, -4.3], T, cam, t0 + 0.3, { n: 7, spread: 0.4, size: 0.07, rise: 0.8, rate: 0.5 }); p2Sparkle([2.4, 1.2, -4.3], T, cam, { n: 12, w: 1.5, h: 1.0, d: 0.5, size: 0.045, seed: 43 });
    return { cam, env: envMemory(st.L, { focus: dist(cam.eye, [2.42, 1.2, -4.3]), aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.45, zout: 0.35 }); }
// ---- S36 "Hinding-hindi ko 'yon makakalimutan.": close, slow motion: her laughing, then looking right at him with that smile
{ const t0 = ph(47);
  shot(t0, (lt, u, T) => { const Ts = slowT(T, t0, 0.4), cam = push(CAM([3.25, 1.27, -3.3], [2.0, 1.22, -4.5], 34), CAM([3.12, 1.26, -3.42], [2.0, 1.23, -4.5], 32), smooth(u)); const st = street(Ts, cam, { night: 0 });
    const J = perform(CAST.her, Ts, cam, Object.assign({ keys: [[-9, REST, { face: 'laugh' }], [t0 + 0.35, REST, { face: 'softsmile', hp: -0.04, dur: 0.4 }]], look: [[-9, [2.5, 1.6, -4.0]], [t0 + 0.3, cam.eye]] }, HER_SIT, { yaw: 1.05 })); heldStick(J, 'isaw');
    p2Sparkle([2.0, 1.3, -4.45], Ts, cam, { n: 16, w: 0.9, h: 0.8, d: 0.4, size: 0.045, seed: 47 }); p2Hearts([2.25, 1.15, -4.35], Ts, cam, t0, { n: 5, spread: 0.3, size: 0.06, rate: 0.5 });
    return { cam, env: envMemory(st.L, { focus: dist(cam.eye, HER_HEAD), aperture: 0.16 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.45, zout: 0.35 }); }
// ---- S37 "Ang hirap pakawalan.": today, the corner at night: Kyle under the street light, looking at the empty stool; the camera drifts to it
{ const t0 = ph(48);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.55, c0: CAM([4.7, 1.45, -2.1], [5.28, 1.3, -3.65], 40), c1: CAM([4.72, 1.45, -2.2], [5.28, 1.3, -3.65], 40) }, { a: 0.95, b: ph(49) - t0, c0: CAM([3.3, 1.25, -2.85], [2.1, 0.62, -4.48], 44), c1: CAM([3.15, 1.2, -2.95], [2.05, 0.6, -4.48], 44) }]);
    const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    perform(CAST.kyle, T, cam, { at: KY_NOW, yaw: -0.9, keys: [[-9, 'clasp', { face: 'teary' }]], look: [-9, [2.0, 0.8, -4.5]] });
    return { cam, env: envStreetN(st.L, { focus: lt < 0.8 ? dist(cam.eye, [5.3, 1.35, -3.62]) : dist(cam.eye, [2.0, 0.6, -4.5]), aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.45 }); }
// ---- S38 "Pero after a few days, hindi na kami kasing sigla ng dati.": a grey afternoon in her yard: the same bench, the two of them at either end, each on their phone
{ const t0 = ph(49), KB = [-4.25, 0, 3.18], HBn = [-2.75, 0, 3.18];
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.75, 1.36, 1.25], [-3.3, 0.95, 3.3], 46), CAM([-0.95, 1.33, 1.45], [-3.3, 0.96, 3.3], 46), smooth(u)); const st = herBldg(T, cam, {});
    const JK = perform(CAST.kyleU, T, cam, { at: KB, yaw: Math.PI + 0.12, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, HOLD, { face: 'bored' }], [t0 + 1.6, HOLD, { face: 'sad' }]], look: [[-9, null], [t0 + 1.2, [-2.75, 0.95, 3.18]], [t0 + 2.2, null]] }); phoneInHands(JK, 'p2_night', st.L, cam, { em: 0.5, glow: 0.1 });
    const JH = perform(CAST.her, T, cam, { at: HBn, yaw: Math.PI - 0.12, sit: { h: 0.45, fwd: 0.25 }, keys: [[-9, HOLD, { face: 'bored' }]] }); phoneInHands(JH, 'p2_night', st.L, cam, { em: 0.5, glow: 0.1 });
    perform(CAST.stuC, T, cam, { walk: { from: [-12, 1.6], to: [6, 1.4], t0: t0 - 4, t1: t0 + 12, stride: 0.42 }, yaw: Math.PI / 2, keys: [[-9, 'idle', { face: 'calm' }]] });
    return { cam, env: envCool(st.L, { focus: dist(cam.eye, [-3.5, 0.95, 3.18]), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.4 }); }
// ---- S39 "Every night, magka-chat pa rin kami.": his desk at night, tired, mid-edit; the phone on the desk lights up; he looks at it, the smallest smile
{ const t0 = ph(50), tL = t0 + 0.55, PD = [1.5, 0.775, -0.32];
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.92, 1.4, 0.8], [1.15, 1.08, -0.95], 44), CAM([1.88, 1.38, 0.65], [1.15, 1.09, -0.95], 43), smooth(u)); const st = room(T, cam, { night: 1, mon: 0.5, noPack: 1 });
    perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, KEYS, { face: 'bored' }], [tL + 0.3, KEYS, { face: 'smile', hp: 0.2 }]], look: [[-9, [1.88, 1.08, -0.9]], [tL + 0.15, PD]] }, AT_DESK));
    ikPhone(PD, M.mm(M.RY(-0.4), M.RX(-Math.PI / 2)), 'p2_night', { em: T > tL ? 0.6 : 0.03, glow: T > tL ? 0.6 : 0, L: st.L, cam });
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [1.08, 1.18, -0.95]), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.4 }); }
// ---- S40a "Kasi kahit pagod ako sa hustle,": her message: "pahinga ka na, good night" with a heart
{ const t0 = ph(51), P = [1.4, 0.98, -0.93], EY = [1.12, 1.23, -0.95];
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(EY, P, 0.2), P, 36), CAM(V.lerp(EY, P, 0.3), V.add(P, [0, -0.006, 0]), 36), smooth(u)); const st = room(T, cam, { night: 1, mon: 0.5, noPack: 1 });
    phoneAt(P, EY, 'p2_night', { em: 0.2, ov: [{ tex: 'p2_b_gn', x: 0, y: 0.24, w: 0.98, h: 0.108, s: pop(T, t0 + 0.3) }], thumbs: [[0.62, -0.3, 0], [-0.62, -0.28, 0]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, P) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.3 }); }
// ---- S40b "siya lang yung nakakapagtanggal ng lahat ng pagod ko.": his tired face softens into a smile; hearts float up; the camera pulls back from the desk
{ const t0 = ph(52), tN = at('nakakapagtanggal'), tL = at('lahat#2');
  shot(t0, (lt, u, T) => { const cam = glide(CAM([1.62, 1.3, -0.18], [1.1, 1.13, -0.95], 42), CAM([0.4, 1.6, 0.9], [1.15, 1.0, -0.9], 46), sat(u * 1.05)); const st = room(T, cam, { night: 1, mon: 0.4, noPack: 1 });
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'bored' }], [tN, HOLD, { face: 'softsmile' }], [tL, HUG, { face: 'kilig' }]], look: [[-9, null], [tL + 0.3, [0.4, 1.6, 0.4]]] }, AT_DESK)); phoneInHands(J, 'p2_night', st.L, cam, { em: 0.3, glow: 0.8 });
    p2Hearts([1.1, 1.4, -0.95], T, cam, tN, { n: 8, spread: 0.4, size: 0.075, rise: 1.0, rate: 0.45 });
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [1.08, 1.15, -0.95]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: -0.35 }); }
