// ANG BABAE SA ISAWAN - PART 3 (91.6 .. 119.6 s): outside the mall at dusk (ONE long shot: the sadness, his lock screen, his decision, the tricycle, bye),
// the walk home alone, his room: "Okay lang ba tayo?"
'use strict';
{ const t0 = ph(39), tSad = at('nalungkot'), tLk = ph(41) - 0.25, tLim = ph(43), tDec = ph(44), tTell = at('naisip') - 0.1, tHand = at('pagpapakilala') - 0.1, tOut = ph(45), tHan = at('naghanap'), tBye = at('nag-bye'), tSak = ph(46);
  const P = 0.15, HP = [-0.3, -6.0], NP0 = [0.45, -6.75], BP0 = [1.15, -6.35], KP0 = [-0.95, -7.4], KP1 = [-1.05, -6.0], PL = [-1.2, P + 0.8, -7.05], KEYE = [-0.93, P + 1.3, -7.42], E1 = [-2.0, P + 1.55, -6.8];   // the phone is held low on his right; the insert looks at it from beside him, clear of his head
  const PAIM = V.lerp(KEYE, E1, 0.6), PF = V.norm(V.sub(PAIM, PL)), PX = V.norm(V.cross([0, 1, 0], PF)), PY = V.cross(PF, PX);
  const PHAND = e => V.add(PL, V.add(V.add(V.mul(PY, -0.07), V.mul(PX, e * 0.03)), V.mul(PF, -0.04)));   // hands at the phone's lower corners, behind it, so the clock stays clear
  const tArr = tOut + 2.4, tGo = tBye + 0.45, TX0 = 2.6, TZ = -0.65;
  const trikeX = T => T < tArr ? TX0 + 12 * (1 - smooth(sat((T - (tArr - 1.7)) / 1.7))) ** 2 : T < tGo ? TX0 : TX0 + 1.4 * (T - tGo) ** 2;
  const seat = (T, k) => [trikeX(T) - 0.45, 0, TZ - 0.45 + k * 0.26];
  const wH = [{ from: [-0.3, -9.9], to: HP, t0: t0 - 0.3, t1: t0 + 3.0 }, { from: HP, to: [1.35, -1.85], t0: tOut + 0.1, t1: tOut + 2.0 }, { from: [1.35, -1.85], to: [seat(tArr, -1)[0], -1.25], t0: tArr + 0.3, t1: tArr + 0.75 }];
  const wN = [{ from: [0.45, -9.6], to: NP0, t0: t0 - 0.3, t1: t0 + 2.8 }, { from: NP0, to: [2.0, -2.0], t0: tOut + 0.2, t1: tOut + 2.0 }];
  const wB = [{ from: [1.15, -9.8], to: BP0, t0: t0 - 0.2, t1: t0 + 2.9 }, { from: BP0, to: [2.9, -1.85], t0: tOut - 0.2, t1: tHan - 0.05 }];
  const wK = [{ from: [-1.0, -9.9], to: KP0, t0: t0, t1: t0 + 3.1 }, { from: KP0, to: KP1, t0: tDec + 0.05, t1: tDec + 0.95 }, { from: KP1, to: [0.75, -2.35], t0: tOut + 0.25, t1: tOut + 2.3 }];
  const yP = z => z < -1.45 ? P : 0, L = t => t - t0;
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: -0.2, b: 2.6, c0: CAM([-0.25, 1.62, -4.6], [-0.4, 1.1, -8.2], 42), c1: CAM([-0.3, 1.58, -2.9], [-0.45, 1.05, -7.0], 42) },
      { a: L(tSad) + 0.75, b: L(tLk) - 0.1, c0: CAM([-2.6, 1.62, -8.95], [-0.3, 1.0, -6.0], 40), c1: CAM([-2.55, 1.6, -8.8], [-0.3, 1.0, -6.0], 39) },
      { a: L(tLk) + 0.55, b: L(tLim) - 0.1, c0: CAM(E1, PL, 15), c1: CAM(V.lerp(E1, PL, 0.08), V.add(PL, [0, -0.004, 0]), 14) },
      { a: L(tLim) + 0.55, b: L(tDec) + 0.2, c0: CAM([-3.2, 6.4, -1.1], [-0.9, 0.7, -7.0], 44), c1: CAM([-3.4, 6.9, -0.7], [-0.9, 0.65, -7.0], 44) },
      { a: L(tDec) + 0.95, b: L(tOut) - 0.1, c0: CAM([-0.55, 1.52, -3.45], [-0.68, 1.05, -6.0], 42), c1: CAM([-0.6, 1.5, -3.7], [-0.68, 1.06, -6.0], 41) },
      { a: L(tOut) + 0.45, b: L(tArr) + 0.1, c0: CAM([-3.6, 2.1, -7.2], [0.7, 1.0, -4.2], 44), c1: CAM([-3.4, 2.05, -6.9], [2.0, 0.98, -2.0], 44) },
      { a: L(tArr) + 0.65, b: 22, c0: CAM([-0.2, 1.65, -5.0], [1.9, 1.0, -1.1], 42), c1: CAM([-0.3, 1.63, -5.15], [2.1, 1.0, -1.0], 42) }]);
    const st = mallOut(T, cam, { noTrike: 1 }); const tk = pTrike2(trikeX(T), TZ, Math.PI / 2, [0.2, 0.55, 0.3], T, st.L, cam, 1);
    // the driver and the riders
    perform(XC(16), T, cam, { at: tk.driver, yaw: Math.PI / 2, sit: { h: 0.86, fwd: 0.38 }, keys: [[-9, 'relaxed', { face: 'calm' }]] });
    const nIn = T > tArr + 0.15, bIn = T > tArr + 0.25, hIn = T > tArr + 0.8;
    // Noah
    if (nIn) perform(CAST.noahP, T, cam, { at: seat(T, 1), yaw: Math.PI / 2, sit: { h: 0.7, fwd: 0.35 }, keys: [[-9, 'relaxed', { face: 'smile' }], [tBye, 'wave', { face: 'smile' }]], look: [-9, [0.75, 1.3, -2.35]] });
    else { const p = walkPath(T, T, legs(T, wN)); perform(CAST.noahP, T, cam, { walk: legs(T, wN), at: [0, yP(p.z), 0], yaw: T > tOut + 2.0 ? 0.3 : T < tOut ? -0.79 : undefined, keys: [[-9, 'relaxed', { face: 'smile' }], [t0 + 3.2, 'explain', { face: 'talk' }], [tLim, 'laugh', { face: 'laugh' }], [tLim + 1.2, 'explain', { face: 'talk' }]], talk: [[t0 + 3.3, tLim - 0.2], [tLim + 1.3, tOut - 0.3]], look: [[-9, null], [t0 + 3.1, [-0.3, 1.2, -6.0]], [tOut, null]] }); }
    // her boyfriend: flags the tricycle, rides behind the driver
    if (bIn) perform(CAST.bf, T, cam, { at: [trikeX(T) - 0.95, 0, TZ + 0.55], yaw: Math.PI / 2, sit: { h: 0.86, fwd: 0.38 }, keys: [[-9, 'relaxed', { face: 'smile' }], [tBye + 0.1, 'wave', { face: 'smile' }]] });
    else { const p = walkPath(T, T, legs(T, wB)); perform(CAST.bf, T, cam, { walk: legs(T, wB), at: [0, yP(p.z), 0], yaw: T > tHan - 0.1 ? 1.2 : T < tOut ? -1.4 : undefined, keys: [[-9, 'relaxed', { face: 'smile' }], [t0 + 3.6, 'laugh', { face: 'laugh' }], [t0 + 5.0, 'relaxed', { face: 'smile' }], [tHan, HANDUP, { face: 'calm' }], [tArr - 0.2, 'point', { face: 'grin' }]], look: [[-9, null], [t0 + 3.3, [-0.3, 1.2, -6.0]], [tOut - 0.1, null], [tHan, [8, 1.5, -0.6]]] }); }
    // her: the bouquet in her arms all the way; listens to him; holds his hand; rides away waving
    let JH; if (hIn) JH = perform(CAST.herParty, T, cam, { at: seat(T, -1), yaw: Math.PI / 2 + 0.25, sit: { h: 0.7, fwd: 0.35 }, keys: [[-9, BQ, { face: 'smile' }], [tBye - 0.05, 'wave', { face: 'softsmile' }], [tGo + 0.9, BQ, { face: 'sad' }]], look: [-9, [0.75, 1.3, -2.35]] });
    else { const p = walkPath(T, T, legs(T, wH)), hold = T > tHand + 0.1 && T < tOut + 0.1;
      JH = perform(CAST.herParty, T, cam, { walk: legs(T, wH), at: [0, yP(p.z), 0], yaw: T > tDec + 0.6 && T < tOut ? -1.57 : T < tOut ? 2.36 : undefined, keys: [[-9, BQ, { face: 'happy' }], [t0 + 3.2, BQ, { face: 'laugh' }], [t0 + 5.0, BQFACE, { face: 'softsmile' }], [tLk, BQ, { face: 'happy' }], [tDec + 0.8, BQ, { face: 'calm' }], [tTell + 1.2, BQ, { face: 'softsmile' }], [tHand - 0.1, BQ, { face: 'shy' }], [tOut + 0.3, BQ, { face: 'smile' }]], look: [[-9, null], [t0 + 3.1, [0.45, 1.2, -6.75]], [t0 + 5.0, null], [tLk, [0.45, 1.2, -6.75]], [tDec + 0.7, [-1.05, 1.4, -6.0]], [tOut + 0.2, null]],
        talk: [[t0 + 3.6, t0 + 4.6], [tLk + 0.5, tLk + 2.2]], handR: hold ? [-0.68, P + 0.78, -5.93] : undefined }); }
    const holdH = T > tHand + 0.1 && T < tOut + 0.1; if (holdH && !hIn) pBouquet(V.add(JH.armL, [0, -0.03, 0]), (JH.yaw || 0), 0.62, 0.35); else if (!hIn || T < tBye - 0.1 || T > tGo + 0.9) bqHands(JH, 0.62, 0.45); else pBouquet([tk.seat[0] + 0.05, 0.75, tk.seat[2] - 0.05], Math.PI / 2, 0.62, 0.4);
    // Kyle
    { const p = walkPath(T, T, legs(T, wK)), hold = T > tHand + 0.1 && T < tOut + 0.1, ph = T > tLk - 0.15 && T < tLim + 0.2;
      const JK = perform(CAST.kyleP, T, cam, { walk: legs(T, wK), at: [0, yP(p.z), 0], yaw: T < tDec ? 0.15 : T < tOut ? 1.57 : T > tOut + 2.3 ? 0.9 : undefined, keys: [[-9, 'relaxed', { face: 'happy' }], [tSad - 0.2, 'relaxed', { face: 'calm' }], [tSad + 0.2, 'sad', { face: 'sad' }], [tLk - 0.2, HOLD, { face: 'sad' }], [tLim + 0.25, 'sad', { face: 'teary' }], [tDec + 0.9, TELL, { face: 'calm' }], [tHand, 'clasp', { face: 'softsmile' }], [tOut + 0.3, 'relaxed', { face: 'smile' }], [tBye + 0.15, 'wave', { face: 'softsmile' }], [tGo + 0.8, 'wave', { face: 'sad' }], [tGo + 1.3, 'sad', { face: 'sad' }]],
        look: [[-9, null], [tSad, [-0.3, 1.2, -6.0]], [tLk - 0.1, PL], [tLim + 0.2, [-0.3, 1.2, -6.0]], [tOut + 0.2, null], [tArr + 0.3, [trikeX(tArr) - 0.45, 1.2, -1.1]]], talk: [[tTell, tHand - 0.2]], handR: hold ? [-0.68, P + 0.78, -5.93] : ph ? PHAND(-1) : undefined, handL: ph ? PHAND(1) : undefined });
      if (ph) phoneAt(PL, PAIM, 'p3_lock', { em: 0.55, glow: 0.3, L: st.L, cam }); }
    // the plaza at dusk: people in and out of the mall, on the benches, at the fishball cart, kids under the big parol, the guard; across the road
    crowd('d1', () => { xWalk(XC(1), T, cam, [-3.2, -11.2], [-14, -2.2], { y: P, ph: 0.1 }); xWalk(XC(4), T, cam, [-14.5, -2.6], [-3.6, -11.2], { y: P, ph: 0.55 }); xWalk(XC(6), T, cam, [-2.7, -11.2], [-14, -3.0], { y: P, ph: 0.8 }); });
    crowd('d2', () => { xWalk(XC(7), T, cam, [3.3, -11.2], [14, -2.4], { y: P, ph: 0.3 }); xWalk(XC(8), T, cam, [14.5, -2.9], [3.8, -11.2], { y: P, ph: 0.7 }); xStand(XC(10), T, cam, [5.0, P, -8.9], 0.2, { mood: 'calm', mute: 1 }); });
    crowd('d3', () => { xDance(XC(2), T, cam, [-1.6, P, -8.2], 0.3, { amp: 0.06 }); xDance(XC(22), T, cam, [-2.3, P, -8.5], 0.9, { amp: 0.06 }); xStand(XC(13), T, cam, [-2.0, P, -9.0], 0.2, { mood: 'calm' }); });
    crowd('d4', () => { xStand(XC(11), T, cam, [-8.6, P, -5.6], 0.1, { mood: 'chat', sit: { h: 0.45, fwd: 0.25 } }); xStand(XC(14), T, cam, [-7.8, P, -5.6], -0.2, { mood: 'chat', sit: { h: 0.45, fwd: 0.25 } }); xStand(XC(17), T, cam, [8.2, P, -5.6], 0, { mood: 'calm', sit: { h: 0.45, fwd: 0.25 } }); xStand(XC(19), T, cam, [10.8, P, -1.95], Math.PI, { mood: 'chat' }); xStand(XC(20), T, cam, [11.4, P, -2.1], -2.4, { mood: 'chat' }); });
    crowd('d5', () => { xWalk(XC(23), T, cam, [-16, 8.1], [18, 8.1], { ph: 0.35 }); xWalk(XC(24), T, cam, [18, 8.5], [-16, 8.5], { ph: 0.65 }); xWalk(XC(25), T, cam, [-16, 7.8], [18, 7.8], { ph: 0.85 }); xStand(XC(26), T, cam, [4.6, 0, 8.3], Math.PI, { mood: 'chat' }); xStand(XC(27), T, cam, [5.2, 0, 8.1], -2.4, { mood: 'chat' }); });
    const fc = lt < 2.8 ? dist(cam.eye, [-0.4, 1.1, -7.0]) : T < tLk ? dist(cam.eye, [-0.3, 1.1, -6.0]) : T < tLim ? dist(cam.eye, PL) : T < tDec + 0.5 ? dist(cam.eye, [-0.9, 0.9, -7.2]) : T < tOut ? dist(cam.eye, [-0.5, 1.1, -6.2]) : T < tArr ? dist(cam.eye, [1.4, 1.0, -1.8]) : dist(cam.eye, [2.2, 1.0, -1.1]);
    const phn = T > tLk + 0.2 && T < tLim + 0.1; return { cam, env: envDusk(st.L, phn ? { focus: fc, aperture: 0.02, bloom: 0.5, bloomThr: 1.3 } : { focus: fc, aperture: 0.06 }) }; }, { tr: 'tilt', dir: -1, d: 0.18, th: 0.45 }); }
// ---- S13 "Tapos naglakad akong mag-isa pauwi.": the isawan street at night, December lights, everybody with somebody; Kyle alone, hands in his pockets
{ const t0 = ph(47), wK = { from: [-3.6, -4.75], to: [0.6, -4.75], t0: t0 - 0.6, t1: t0 + 3.4, stride: 0.42 };
  shot(t0, (lt, u, T) => { const pk = walkPath(T, T, wK), cam = CAM([pk.x + 2.3, 1.42, -1.85], [pk.x + 0.15, 1.06, -4.75], 42); const st = street(T, cam, { night: 1, plate: 0 }); manong(T, cam);
    pParol([3.75, 2.15, -4.55], 0.55, [1, 0.45, 0.5], T, cam, st.L); pGarland([-6, 2.35, -6.55], [-0.9, 2.35, -6.55], 40, 0.15, T, 1); pGarland([-0.4, 2.35, -6.55], [4.9, 2.35, -6.55], 40, 0.15, T, 1);
    perform(CAST.kyleP, T, cam, { walk: wK, at: [0, SW_, 0], keys: [[-9, 'behind', { face: 'sad' }]], look: [-9, [pk.x + 2, 0.4, -4.75]] });
    { const J = perform(XC(3), T, cam, Object.assign({ keys: eatKeys(t0 - 1, 2, 'happy') }, HER_SIT, { yaw: 0.9 })); heldStick(J, 'isaw'); } { const J = perform(XC(6), T, cam, Object.assign({ keys: eatKeys(t0 - 0.2, 2, 'laugh') }, KY_SIT)); heldStick(J, 'bbq'); }
    crowd('n1', () => { xWalk(XC(7), T, cam, [4, -4.3], [-8, -4.3], { y: SW_, t0: t0 - 1.0, v: 1.0, once: 1 }); xWalk(XC(8), T, cam, [4.35, -4.6], [-7.65, -4.6], { y: SW_, t0: t0 - 1.0, v: 1.0, once: 1 }); });
    crowd('n2', () => { xDance(XC(9), T, cam, [-4.2, SW_, -5.9], 0.3, { amp: 0.05 }); xDance(XC(15), T, cam, [-3.6, SW_, -6.0], -0.1, { amp: 0.05 }); xDance(XC(22), T, cam, [-3.0, SW_, -5.85], -0.4, { amp: 0.05 }); });
    crowd('n3', () => { xWalk(XC(12), T, cam, [-10, 4.5], [10, 4.5], { y: SW_, ph: 0.3 }); xWalk(XC(13), T, cam, [-10.3, 4.8], [9.7, 4.8], { y: SW_, ph: 0.3 }); xStand(XC(5), T, cam, [6.8, SW_, -4.8], -1.4, { mood: 'chat' }); xStand(XC(17), T, cam, [7.4, SW_, -4.6], 1.8, { mood: 'chat' }); });
    return { cam, env: envStreetN(st.L, { focus: dist(cam.eye, [pk.x, 1.2, -4.75]), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.4 }); }
// ---- S14 "Pagdating ko, nagbihis ako, tapos chinat ko siya. 'Okay lang ba tayo?'": his room: in the door, quiet; the camera drifts to the bed: changed, lying down, typing; into the phone: the message, Sent
{ const t0 = ph(48), tB = at('nagbihis'), tT = at('tapos#3'), tO = at('okay#2'), tSe = at('tayo') + 0.12;
  // the phone close-up is seen from above and in front of it (never through his head or the blanket); the phone turns up toward that view as the camera comes in
  const PI3 = [-1.33, 0.97, -0.74], PW = [-1.22, 1.375, -0.58], PAIM3 = T => V.lerp(PH_EYE0, PW, smooth(sat((T - tO + 0.75) / 0.45))), PHR3 = T => ikFace(PI3, PAIM3(T), 0.04);
  const PCORN = (T, e) => { const f = V.norm(V.sub(PAIM3(T), PI3)), x = V.norm(V.cross([0, 1, 0], f)), y = V.cross(f, x); return V.add(PI3, V.add(V.add(V.mul(x, e * 0.06), V.mul(y, -0.11)), V.mul(f, -0.03))); };   // his hands at the phone's lower corners
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tB - t0 - 0.1, c0: CAM([-0.95, 1.5, 1.45], [0.55, 1.12, 0.45], 46), c1: CAM([-0.85, 1.48, 1.3], [0.55, 1.12, 0.45], 46) },
      { a: tB + 0.55 - t0, b: tO - 0.75 - t0, c0: CAM([0.25, 1.36, 0.15], [-1.38, 1.02, -1.15], 46), c1: CAM([0.05, 1.33, -0.1], [-1.38, 1.04, -1.15], 45) },
      { a: tO - 0.25 - t0, b: 6, c0: CAM(PW, V.add(PI3, [0, 0.012, 0]), 30), c1: CAM(V.lerp(PW, PI3, 0.15), V.add(PI3, [0, 0.008, 0]), 30) }]);
    const st = room(T, cam, { night: 1 }); roomCal();
    if (T < tB + 0.2) perform(CAST.kyleP, T, cam, { walk: { from: [1.0, 1.5], to: [0.55, 0.5], t0: t0 - 0.6, t1: t0 + 0.7, stride: 0.42 }, yaw: -0.4, keys: [[-9, 'sad', { face: 'sad' }]], look: [-9, [-1.3, 1.0, -1.0]] });
    else { const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'sad' }], [tT, HOLDT(Math.sin(stepT(T, 15) * 31) * 0.035), { face: 'sad' }], [tO + 0.6, HOLD, { face: 'sad' }]], handR: PCORN(T, 1), handL: PCORN(T, -1) }, IN_BED)); }
    if (T >= tB + 0.2) ikPhone(PI3, PHR3(T), 'p2_night', { em: 0.2, ov: [{ tex: 'p3_b_okay', x: 0, y: 0.24, w: 0.98, h: 0.108, s: pop(T, tO + 0.05) }, { tex: 'p3_sent', x: 0, y: 0.165, w: 0.98, h: 0.06, s: pop(T, tSe, 0.12) }], thumbs: typeThumbs(T, T < tO), glow: 0.3, L: st.L, cam });
    const ph0 = T > tO - 0.1; return { cam, env: ph0 ? envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) : envRoomN(st.L, { focus: T < tB ? dist(cam.eye, [0.55, 1.1, 0.5]) : dist(cam.eye, [-1.38, 1.15, -1.15]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: 0.4 }); }
