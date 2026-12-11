// ANG BABAE SA ISAWAN - PART 2 (59.5 .. 84.5 s): walking her home, the gate, the chat to her ate, his walk home, "I'm home na", the long chat.
'use strict';
// ---- S22 "Tinanong ko kung saan siya nakatira. Dun lang daw sa may kanto, tapos liliko.": out of the school gate at night; she points down the road, then shows the turn
{ const t0 = ph(30), tK = at('kanto'), tL = at('liliko'), wK = { from: [-2.65, -6.3], to: [-2.6, -4.35], t0: t0 - 0.5, t1: t0 + 1.2, stride: 0.44 }, wH = { from: [-3.3, -6.2], to: [-3.3, -4.25], t0: t0 - 0.4, t1: t0 + 1.3, stride: 0.4 };
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.5, 1.5, -1.2], [-3.0, 1.18, -4.8], 44), CAM([-1.75, 1.48, -1.6], [-3.0, 1.2, -4.75], 42), smooth(u)); const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    const JK = perform(CAST.kyleU, T, cam, { walk: wK, at: [0, SW_, 0], yaw: -1.2, talk: [[t0 + 0.2, t0 + 1.2]], keys: [[-9, BAGHOLD, { face: 'smile' }], [t0 + 1.3, BAGHOLD, { face: 'calm' }], [tK + 0.2, BAGHOLD, { face: 'happy' }]], look: [[-9, [-3.3, 1.07, -4.25]], [tK + 0.1, [-7, 1.2, -4.2]], [tL + 0.4, [-3.3, 1.07, -4.25]]] }); p2Bag(JK.armR, JK.yaw);
    perform(CAST.herNP, T, cam, { walk: wH, at: [0, SW_, 0], yaw: 0.9, talk: [[ph(31), phE(31)]], keys: [[-9, 'relaxed', { face: 'smile' }], [tK - 0.15, flipPose(POSES.point), { face: 'talk' }], [tL - 0.1, 'explain2', { face: 'happy' }], [phE(31), 'clasp', { face: 'smile' }]], look: [[-9, [-2.6, 1.21, -4.35]], [tK - 0.2, [-8, 1.0, -4.0]], [tL, [-2.6, 1.21, -4.35]]] });
    return { cam, env: envStreetN(st.L, { shadowC: [-3, 0, -4.8], shadowR: 5, focus: dist(cam.eye, [-2.95, 1.15, -4.3]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S23 "Kaya hinatid ko siya hanggang sa bahay nila.": her street: hand in hand down the sidewalk under the street lights, her bag in his other hand
{ const t0 = ph(32), wK = { from: [-3.6, -2.62], to: [0.6, -2.62], t0: t0 - 0.4, t1: t0 + 2.3, stride: 0.44 }, wH = { from: [-4.1, -3.12], to: [0.0, -3.12], t0: t0 - 0.4, t1: t0 + 2.3, stride: 0.4 };
  shot(t0, (lt, u, T) => { const pK = walkPath(T, T, wK), pH = walkPath(T, T, wH), mx = (pK.x + pH.x) / 2, cam = CAM([mx + 1.6, 1.38, 0.45], [mx - 0.25, 1.02, -2.9], 42); const st = herStreet(T, cam, {});
    const hand = T < wK.t1 - 0.05 ? [mx, 0.79, -2.87] : null;
    const JK = perform(CAST.kyleU, T, cam, { walk: wK, at: [0, SW_, 0], yaw: Math.PI, handL: hand, keys: [[-9, BAGHOLD, { face: 'softsmile' }]], look: [-9, [pH.x, 1.22, pH.z]] }); p2Bag(JK.armR, JK.yaw);
    perform(CAST.herNP, T, cam, { walk: wH, at: [0, SW_, 0], yaw: 0, handR: hand, keys: [[-9, 'relaxed', { face: 'happy' }], [t0 + 1.0, 'relaxed', { face: 'shy' }]], look: [[-9, [pK.x, 1.36, pK.z]], [t0 + 1.4, null]] });
    if (hand) p2Hearts(hand, T, cam, t0, { n: 4, spread: 0.2, size: 0.055, rise: 0.5, rate: 0.6 });
    return { cam, env: envHBN(st.L, { shadowC: [mx, 0, -2.9], shadowR: 6, focus: dist(cam.eye, [mx, 1.1, -2.87]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S24 "Pagpasok niya, ang gaan ng pakiramdam ko.": the green gate swings open; she slips in, turns and waves; he waves back, then a hand on his chest, relieved
{ const t0 = ph(33), tG = at('gaan'), wH = { from: [0.0, -3.0], to: [0.12, -4.55], t0: t0 + 0.25, t1: t0 + 1.25, stride: 0.38 };
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.25, 1.48, -6.35], [0.55, 1.2, -2.85], 44), CAM([-1.15, 1.47, -6.2], [0.55, 1.21, -2.85], 42), smooth(u)); const st = herStreet(T, cam, { gateOpen: (T - t0 - 0.05) / 0.6 });
    const pH = walkPath(T, T, wH); perform(CAST.her, T, cam, { walk: wH, at: [0, pH.z > -3.4 ? SW_ : 0.04, 0], yaw: 0.15, keys: [[-9, 'relaxed', { face: 'smile' }], [t0 + 1.35, 'wave', { face: 'shy' }], [tG + 0.6, 'clasp', { face: 'smile' }]], look: [[-9, null], [t0 + 1.3, [0.75, 1.36, -2.7]]] });
    perform(CAST.kyleU, T, cam, { at: [0.75, SW_, -2.7], yaw: yawTo([0.75, 0, -2.7], [0.12, 0, -4.55]), keys: [[-9, 'idle', { face: 'smile' }], [t0 + 1.45, 'wave', { face: 'happy' }], [tG - 0.05, RELIEF, { face: 'softsmile' }]], look: [-9, [pH.x, 1.1, pH.z]] });
    p2Hearts([0.77, 1.5, -2.65], T, cam, tG, { n: 6, spread: 0.3, size: 0.07, rise: 0.8, rate: 0.5 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [0.75, 1.3, -2.7]), aperture: 0.05 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S25 "Chinat ko pa yung ate niya, safe na siya.": his phone, outside her gate: the chat with her ate; "nakauwi na po siya, safe :)" goes out
{ const t0 = ph(34), tS = at('safe') - 0.3, P = [1.3, 1.2, -1.95], EY = [1.38, 1.46, -1.6];
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(EY, P, 0.18), P, 36), CAM(V.lerp(EY, P, 0.28), V.add(P, [0, -0.006, 0]), 36), smooth(u)); const st = herStreet(T, cam, {});
    phoneAt(P, EY, 'p2_ate', { em: 0.22, ov: [{ tex: 'p2_b_safe', x: 0, y: 0.24, w: 0.98, h: 0.108, s: pop(T, tS) }], thumbs: typeThumbs(T, T < tS), glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneO(st.L, { focus: dist(cam.eye, P) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.3 }); }
// ---- S26 "Pauwi ako, hindi mapakali.": walking home alone down her street, grinning at his phone, a little skip in his step
{ const t0 = ph(35), wK = { from: [1.2, -2.65], to: [7.6, -2.65], t0: t0 - 0.4, t1: t0 + 3.9, stride: 0.5 };
  shot(t0, (lt, u, T) => { const pK = walkPath(T, T, wK), cam = CAM([pK.x + 2.5, 1.42, -1.35], [pK.x + 0.1, 1.12, -2.65], 42); const st = herStreet(T, cam, {});
    const J = perform(CAST.kyleU, T, cam, { walk: wK, at: [0, SW_, 0], keys: [[-9, HOLD, { face: 'happy' }], [t0 + 0.9, HOLD, { face: 'kilig' }]], bounce: [t0 + 0.35, t0 + 1.15], bounceAmp: 0.09 }); phoneInHands(J, 'p2_night', st.L, cam, { em: 0.3, glow: 0.6 });
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [pK.x, 1.3, -2.65]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.35 }); }
// ---- S27a "Nagse-send ako ng pictures": he stops under a street light and holds his phone up: snap
{ const t0 = ph(36), tP = at('pictures'), KP = [7.6, SW_, -2.65];
  shot(t0, (lt, u, T) => { const cam = push(CAM([9.35, 1.42, -1.2], [7.6, 1.38, -2.65], 42), CAM([9.2, 1.41, -1.35], [7.6, 1.39, -2.65], 40), smooth(u)); const st = herStreet(T, cam, {});
    const J = perform(CAST.kyleU, T, cam, { at: KP, yaw: Math.PI / 2 + 0.25, keys: [[-9, HOLD, { face: 'happy' }], [t0 + 0.2, SNAP, { face: 'smile' }]] }); const m = phoneInHands(J, 'p2_night', st.L, cam, { em: 0.3, glow: 0.5 });
    { const f = Math.exp(-(((T - tP) / 0.06) ** 2)); if (f > 0.02) { const p = M.pt(m, [0.02, 0.06, -0.02]); glowB(p, 0.5, [1, 1, 1], 1.4 * f, cam); st.L.push({ p, r: 3, c: [1, 1, 1], i: 4 * f }); } }
    return { cam, env: envHBN(st.L, { focus: dist(cam.eye, [7.6, 1.4, -2.65]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.14, th: 0.4 }); }
// ---- S27b "para hindi siya mag-worry.": the thread: "pauwi na ako", a photo of the street, another one
{ const t0 = at('pictures') + 0.3, P = [8.1, 1.32, -2.55], EY = [7.75, 1.45, -2.6];
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(EY, P, 0.15), P, 36), CAM(V.lerp(EY, P, 0.25), V.add(P, [0, -0.008, 0]), 36), smooth(u)); const st = herStreet(T, cam, {});
    phoneAt(P, EY, 'p2_night', { em: 0.22, ov: [{ tex: 'p2_b_pauwi', x: 0, y: 0.27, w: 0.98, h: 0.108, s: pop(T, t0 + 0.05) }, { tex: 'p2_ph1', x: 0, y: 0.05, w: 0.98, h: 0.31, s: pop(T, t0 + 0.4, 0.2) }, { tex: 'p2_ph2', x: 0, y: -0.24, w: 0.98, h: 0.31, s: pop(T, t0 + 0.85, 0.2) }], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneO(st.L, { focus: dist(cam.eye, P) }) }; }, { tr: 'zoom', d: 0.14, zin: 0.45, zout: 0.3 }); }
// ---- S28 "Pagdating ko, nagbihis agad ako, then chinat ko siya.": his room: in the door in his uniform, a quick spin, poof: home shirt; then flat on the bed, typing
{ const t0 = ph(37), tA = at('agad') - 0.05, tT = at('then') - 0.1;
  shot(t0, (lt, u, T) => { let cam = camPath(lt, [{ a: 0, b: tT - t0, c0: CAM([-0.95, 1.5, 1.45], [0.55, 1.12, 0.45], 46), c1: CAM([-0.85, 1.48, 1.3], [0.55, 1.12, 0.45], 46) }, { a: tT - t0 + 0.4, b: ph(38) - t0, c0: CAM([0.25, 1.36, 0.15], [-1.38, 1.02, -1.15], 46), c1: CAM([0.05, 1.33, -0.1], [-1.38, 1.04, -1.15], 46) }]);
    const bump = Math.exp(-(((T - tA) / 0.09) ** 2)); cam = Object.assign({}, cam, { fov: cam.fov * (1 - 0.12 * bump) }); const st = room(T, cam, { night: 1 });
    if (T < tT + 0.2) { const c = T < tA ? CAST.kyleU : CAST.kyleH; perform(c, T, cam, { walk: { from: [1.0, 1.5], to: [0.55, 0.5], t0: t0 - 0.6, t1: t0 + 0.6, stride: 0.42 }, yaw: -0.4, keys: [[-9, 'relaxed', { face: 'happy' }], [tA - 0.3, 'cheer', { face: 'grin', dur: 0.15 }], [tA + 0.1, 'proud', { face: 'grin' }]], bounce: [tA] });
      if (bump > 0.05) p2Sparkle([0.55, 1.0, 0.5], T, cam, { n: 14, w: 0.9, h: 1.4, d: 0.5, size: 0.07, a: bump, seed: 37 }); }
    else { const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLDT(Math.sin(stepT(T, 15) * 31) * 0.035), { face: 'happy' }]] }, IN_BED)); phoneInHands(J, 'p2_night', st.L, cam); }
    return { cam, env: envRoomN(st.L, { focus: T < tT + 0.2 ? dist(cam.eye, [0.55, 1.1, 0.5]) : dist(cam.eye, [-1.38, 1.15, -1.15]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.5, zout: -0.3 }); }
// ---- S29 "'I'm home na.'": over his thumbs: his message, and right away her dots
{ const t0 = ph(38), tH = at("i'm"), tD = phE(38) + 0.05;
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.15), ROOM.PHONE_I, 36), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.24), V.add(ROOM.PHONE_I, [0, -0.01, 0]), 36), smooth(u)); const st = room(T, cam, { night: 1 });
    ikPhone(ROOM.PHONE_I, PH_R, 'p2_night', { em: 0.2, ov: [{ tex: 'p2_b_home', x: 0, y: 0.24, w: 0.98, h: 0.108, s: pop(T, tH) }, { tex: 'p2_typing', x: 0, y: 0.16, w: 0.98, h: 0.108, s: pop(T, tD) }], thumbs: typeThumbs(T, T < tH), glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.3, to: [-1.3, 1.2, -0.9] }); }
// ---- S30a "Then we talked about a lot of things.": the thread scrolls and scrolls
{ const t0 = ph(39);
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.2), V.add(ROOM.PHONE_I, [0, 0.01, 0]), 36), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.27), ROOM.PHONE_I, 36), smooth(u)); const st = room(T, cam, { night: 1 });
    const sc = smooth(sat((T - t0 - 0.1) / (ph(40) - t0 - 0.2))) * 0.21;
    ikPhone(ROOM.PHONE_I, PH_R, 'p2_night', { em: 0.2, ov: [{ tex: texSub(TX.p2_strip, sc, 0.79), x: 0, y: -0.025, w: 0.98, h: 0.71 }], thumbs: [[0.42, -0.25 + Math.sin(T * 9) * 0.08, 0.5], [-0.62, -0.3, 0]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.14, zin: 0.45, zout: 0.3 }); }
// ---- S30b "Life, random things, lahat.": Kyle in bed, laughing at his phone; on "lahat" he hugs it to his chest, hearts everywhere
{ const t0 = ph(40), tL = at('lahat');
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.45, 1.36, 0.25], [-1.38, 1.05, -1.15], 44), CAM([-0.15, 1.32, 0.15], [-1.38, 1.08, -1.15], 42), smooth(u)); const st = room(T, cam, { night: 1 });
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'laugh' }], [t0 + 0.8, HOLD, { face: 'grin' }], [tL - 0.1, HUG, { face: 'kilig' }]], bounce: [t0 + 0.1, t0 + 0.5] }, IN_BED)); phoneInHands(J, 'p2_night', st.L, cam, { glow: 0.8 });
    p2Hearts([-1.38, 1.3, -1.0], T, cam, tL - 0.05, { n: 9, spread: 0.45, size: 0.08, rise: 0.9, rate: 0.5 });
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [-1.38, 1.2, -1.15]), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: -0.35 }); }
