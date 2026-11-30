// ANG HULING JEEP (made-up story, Filipino, about 65 s). Retro look. Every shot arrives by a camera move (whip / zoom), never a hard cut; the last frames loop into the first.
'use strict';
const F = JP_.F, JX = LANE;
const sg = (t, a, b) => smooth(sat((t - a) / (b - a)));
// lightning: one bright strike, a dip, a second strike, then it dies away
const flk = t => t < 0 ? 0 : t < 0.06 ? 1 : t < 0.1 ? 0.15 : t < 0.16 ? 0.8 : Math.max(0, 0.8 * (1 - (t - 0.16) / 0.24));
const FLASH = [7.48, 16.3, 35.52, 49.02, 59.78];
const flashAt = T => { let k = 0; for (const t of FLASH) k = Math.max(k, flk(T - t)); return k; };
const jbob = (T, mv) => mv ? 0.011 * Math.sin(T * 9.1) + 0.007 * Math.sin(T * 14.3 + 1) : 0.003 * Math.sin(T * 21);
const accel = t => t < 0 ? 0 : t < 2 ? t * t / 4 : t - 1;
// the ghost jeep's one trip: brakes to a stop at Paolo's stop, waits, then drives on and passes the kanto at T_KANTO without slowing
const T_STOP = 19.75, T_DEP = 21.6, T_KANTO = 39.5, Z0 = ZB + 2.6, VJ = -Z0 / accel(T_KANTO - T_DEP);
const jzGhost = T => T < T_STOP ? Z0 - 2.5 * (T_STOP - T) ** 2 : Z0 + VJ * accel(T - T_DEP);
const movingG = T => T < T_STOP - 0.05 || T > T_DEP + 0.05;
const rainSkip = (jz, front) => (x, z) => Math.abs(x - JX) < 0.95 && z > jz - 2.7 && z < jz + (front || 3.0);
// the cabin light: steady, with a few dips; it dies after the mirror
const ilAt = T => flick(T, [35.46, 35.62, 43.72, 43.86, 59.82, 59.97, 60.5], 0.88) * (T > 48.96 && T < 49.1 ? 0.45 : 1);   // a dip as the lightning strikes, never dark
const BOWK = [[-9, 'idle', { face: 'bowed', hp: 0.55, lean: 0.14 }]];
const SEATS0 = { lola: [-1, 1], manong: [-1, 2], ate: [-1, 3], binata: [-1, 4], estudyante: [1, 0], kargador: [1, 1], nanay: [1, 2], empleyado: [1, 3] };
const SEATS_END = { paoloG: [-1, 0], lola: [-1, 2], manong: [-1, 3], ate: [-1, 4], estudyante: [1, 0], kargador: [1, 1], nanay: [1, 2], empleyado: [1, 3], binata: [1, 4] };   // seat (-1, 1), right beside Paolo, is the empty one
function riders(T, cam, jz, jy, ov, seats) { seats = seats || SEATS0; for (const n in seats) { if (ov && ov[n] === null) continue; const [sd, k] = seats[n]; perform(CAST[n], T, cam, Object.assign({ keys: BOWK, life: 0.25 }, hjSeat(JX, jy, jz, sd, k), (ov && ov[n]) || {})); } }
function drv(T, cam, jz, jy, ov) { return perform(CAST.driver, T, cam, Object.assign({ at: [JX + 0.4, jy + F, jz + 0.95], yaw: 0, sit: { h: 0.45, fwd: 0.3 }, keys: [[-9, 'idle', { face: 'bowed', hp: 0.08 }]], life: 0.2, cheat: 0.3, handL: [JX + 0.24, jy + 1.5, jz + 1.13], handR: [JX + 0.56, jy + 1.5, jz + 1.13] }, ov || {})); }
const paolo = (T, cam, jz, jy, o) => perform(CAST.paolo, T, cam, Object.assign({ keys: [[-9, 'clasp', { face: 'nervous' }]] }, hjSeat(JX, jy, jz, -1, 0), o || {}));
const coins = (p, n) => { for (let k = 0; k < (n || 3); k++) put(M.mm(M.T(p[0] + (k - 1) * 0.022, p[1] + 0.012 + k * 0.004, p[2] + (k % 2) * 0.02), M.RZ(0.15 * (k - 1)), M.S(0.05, 0.008, 0.05)), [0.95, 0.74, 0.25], { mesh: 'cyl', spec: 1, em: 0.1, noShadow: 1 }); };
// street + jeep for one frame. jz = null: no jeep. o: { mv, jy, front (rain-free length ahead of the jeep), jeep: {...}, street: {...} }
function world(T, cam, L, jz, o) { o = o || {}; const mv = !!o.mv, jy = o.jy !== undefined ? o.jy : jz === null ? 0 : jbob(T, mv), fl = flashAt(T);
  const st = hjStreet(T, cam, L, Object.assign({ wet: 1, rain: 1, flash: fl, skip: jz === null ? null : rainSkip(jz, o.front) }, o.street || {}));
  if (jz !== null) hjJeep(M.T(JX, jy, jz), T, cam, L, Object.assign({ roll: jz / 0.36, wip: Math.sin(T * 3.4), il: ilAt(T) }, o.jeep || {}));
  return { jy, st, fl }; }
// the driver's mirror: an opening, and behind it the cabin turned about the mirror's plane (a true reflection), EMPTY, with one slipper under Paolo's seat
function mirrorWorld(T, cam, L, jy, jz, il) { const my = JP_.MIR[1], mz = JP_.MIR[2], Br = M.mm(M.T(JX, jy, jz), M.T(0, my, mz), M.RY(Math.PI), M.RX(2 * JP_.MT), M.T(0, -my, -mz)); hjJeep(Br, T, cam, L, { mini: 1, il });
  hjTsinelas(M.pt(Br, [-0.4, F + 0.002, -1.95]), 0.55 + Math.PI, [0.1, 0.3, 0.75], 0); }
const NIGHT = (L, cam, T, o) => hjEnv('night', L, Object.assign({ sc: cam.target, flash: flashAt(T) }, o || {}));
const jcam = (jz, jy, c) => CAM([JX + c.eye[0], c.eye[1] + jy, jz + c.eye[2]], [JX + c.target[0], c.target[1] + jy, jz + c.target[2]], c.fov);
const JW = (jz, jy) => p => [JX + p[0], p[1] + jy, jz + p[2]];

// ---------------------------------------------------------------- S1  0.0  Alas-tres... the old jeep comes down the road and through our kanto
const jzA = T => 10 * (T - 4.2);
shot(0, (lt, u, T) => { const L = [], jz = jzA(T);
  const cam = camMix(CAM([1.5, 1.35, 10.6], [-1.0, 1.8, -8], 56), CAM([1.3, 1.3, 9.0], [-1.25, 1.6, -8], 56), sstep5(sat((T + 1) / 6.2)));
  const w = world(T, cam, L, jz, { mv: 1, street: { kanto: { lamp: flick(T, [0.62, 0.74, 2.66, 2.79, 2.92], 0.85) }, back: 7, fwd: 3 } }); riders(T, cam, jz, w.jy); drv(T, cam, jz, w.jy);
  return { cam, env: NIGHT(L, cam, T) }; });
// ---------------------------------------------------------------- S2  everyone who boards pays: the driver's grey hand brings back the fare and drops it in the tray
shot(ph(2), (lt, u, T) => { const L = [], jz = 60 + 9.5 * (T - 5), jy = jbob(T, 1), J = JW(jz, jy);
  const W0 = [0.24, 1.5, 1.13], HD = [-0.12, 1.5, 0.62], BOX = [-0.1, 1.45, 1.42];
  const cam = jcam(jz, jy, push(CAM([-0.5, 1.78, 0.5], [-0.06, 1.38, 1.44], 52), CAM([-0.47, 1.76, 0.6], [-0.06, 1.38, 1.44], 50), u));
  world(T, cam, L, jz, { mv: 1, jy });
  const hd = lt < 1.25 ? V.lerp(HD, BOX, sg(lt, 0.35, 1.05)) : V.lerp(BOX, W0, sg(lt, 1.45, 1.95));
  riders(T, cam, jz, jy); drv(T, cam, jz, jy, { handL: J(hd) });
  if (lt < 1.1) coins(J(V.add(hd, [0, 0.03, 0]))); else if (lt < 1.22) coins(J([BOX[0], BOX[1] + 0.03 - 0.03 * (lt - 1.1) / 0.12, BOX[2]]));
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.55 });
// ---------------------------------------------------------------- S3  but nobody gets off: it goes on into the dark, every head down
shot(ph(3), (lt, u, T) => { const L = [], jz = 26 + 7.5 * lt, cam = CAM([-2.1 + 0.25 * u, 1.3, 17.5], [JX, 1.3, jz - 2.0], 56);
  const w = world(T, cam, L, jz, { mv: 1 }); riders(T, cam, jz, w.jy); drv(T, cam, jz, w.jy); return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: -0.35 });
// ---------------------------------------------------------------- S4  Kyle at the waiting shed
shot(ph(4), (lt, u, T) => { const L = [], ky = [-3.72, 0.12, 2.0], cam = push(CAM([-1.3, 1.42, 5.5], [-3.66, 1.16, 2.0], 50), CAM([-1.6, 1.4, 5.0], [-3.62, 1.18, 2.0], 50), u);
  world(T, cam, L, null, { street: { kanto: { lamp: flick(T, [ph(4) + 1.9, ph(4) + 2.02], 0.6) } } });
  perform(CAST.kyle, T, cam, { at: ky, yaw: 0.62, keys: [[-9, 'idle', { face: 'calm' }], [ph(4) + 0.05, 'wave', { face: 'hello', dur: 0.22 }], [ph(5), 'explain', { face: 'explain' }], [at('huling') - 0.1, 'point', { face: 'serious', dur: 0.25 }]],
    talk: [[ph(4) + LEAD, phE(4)], [ph(5) + LEAD, phE(5)]], loud: LOUD, look: [[-9, null], [at('huling') - 0.05, [JX, 1.2, 30]], [phE(5) - 0.25, null]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.17, th: 0.35 });
// ---------------------------------------------------------------- S5  one night Paolo runs for the last trip and misses it (the last ordinary jeep pulls away)
const zReg = T => ZB + 12 + 8.5 * (T - 12.9);
shot(ph(6), (lt, u, T) => { const L = [], zr = zReg(T), cam = push(CAM([-2.3, 1.5, ZB - 12.5], [-2.95, 1.2, ZB + 5], 54), CAM([-2.35, 1.48, ZB - 11.5], [-3.0, 1.2, ZB + 5], 54), u);
  world(T, cam, L, zr, { mv: 1, jeep: { body: [0.62, 0.16, 0.12], ilc: [1, 0.85, 0.6], il: 1 } });
  perform(CAST.paolo, T, cam, { at: [0, 0.09, 0], walk: { from: [-3.45, ZB - 8.0], to: [-3.55, ZB - 0.6], t0: 13.05, t1: 15.45, stride: 0.62 }, yaw: 0, keys: [[-9, 'idle', { face: 'worry' }], [15.5, 'idle', { face: 'worry', lean: 0.12 }]], look: [[-9, null], [15.3, [JX, 1.2, ZB + 30]]] });
  return { cam, env: NIGHT(L, cam, T, { sc: [-2.5, 0, ZB] }) }; }, { tr: 'whip', dir: -1, d: 0.17, th: 0.35 });
// ---------------------------------------------------------------- S6  Umuulan: under the shed, the rain pouring off the roof
shot(ph(7), (lt, u, T) => { const L = [], cam = push(CAM([-2.2, 1.25, ZB + 2.3], [-3.75, 1.45, ZB + 0.3], 50), CAM([-2.35, 1.3, ZB + 2.0], [-3.75, 1.5, ZB + 0.3], 48), u);
  world(T, cam, L, null, {});
  perform(CAST.paolo, T, cam, { at: [-3.75, 0.09, ZB + 0.25], yaw: 0.9, keys: [[-9, 'clasp', { face: 'worry' }]], look: [[-9, [-2.4, 4.5, ZB + 0.8]]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.35 });
// ---------------------------------------------------------------- S7  then a jeep with no route board stops in front of him
shot(ph(8), (lt, u, T) => { const L = [], jz = jzGhost(T), mv = movingG(T), jy = jbob(T, mv);
  const cam = camMix(CAM([-2.95, 0.8, ZB + 7.4], [-2.2, 1.15, ZB - 12], 56), CAM([-2.9, 1.0, ZB + 8.1], [-1.45, 2.15, ZB + 4.2], 54), sg(T, 19.2, 20.15));
  world(T, cam, L, jz, { mv, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  perform(CAST.paolo, T, cam, { at: [-3.7, 0.09, ZB + 0.4], yaw: 2.2, keys: [[-9, 'clasp', { face: 'worry' }], [18.6, 'idle', { face: 'uneasy' }]], look: [[-9, [JX, 1.2, ZB - 15]], [19.3, [JX, 1.6, ZB + 1.0]]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.17, th: 0.55 });
// ---------------------------------------------------------------- S8  he gets on
shot(ph(9) - 0.12, (lt, u, T) => { const L = [], jz = jzGhost(T), mv = movingG(T), jy = jbob(T, mv);
  const cam = push(CAM([-2.15, 1.45, ZB - 3.9], [-1.5, 1.3, ZB + 1.2], 54), CAM([-2.0, 1.45, ZB - 3.5], [-1.5, 1.32, ZB + 1.2], 54), u);
  world(T, cam, L, jz, { mv, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  const A = [-3.55, ZB + 0.35], Bp = [-1.72, ZB - 0.55], Cp = [-1.78, ZB + 0.35], tA = 20.36, tB = 20.86, tC = 21.3;
  const wk = T < tB ? { from: A, to: Bp, t0: tA, t1: tB, stride: 0.5 } : { from: Bp, to: Cp, t0: tB, t1: tC, stride: 0.4 }, y0 = T < tB ? 0.09 * (1 - sg(T, tA, tA + 0.25)) : (F + jy) * sg(T, tB, tC - 0.1);
  perform(CAST.paolo, T, cam, { at: [0, y0, 0], walk: wk, yaw: 0, keys: [[-9, 'idle', { face: 'uneasy' }]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 });
// ---------------------------------------------------------------- S9  inside: full, silent, every head bowed (a slow dolly down the aisle)
shot(ph(10), (lt, u, T) => { const L = [], jz = jzGhost(T), mv = movingG(T), jy = jbob(T, mv), J = JW(jz, jy);
  const cam = jcam(jz, jy, camMix(CAM([0, 1.62, -3.45], [0, 1.4, 1.2], 62), CAM([0, 1.6, -2.85], [0, 1.38, 1.4], 56), sstep5(u)));   // stop short of the back row: nobody right beside the lens
  world(T, cam, L, jz, { mv, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  paolo(T, cam, jz, jy, { look: [[-9, J([0.58, 1.5, -1.3])], [23.4, J([0.58, 1.3, -0.5])]] });
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.3 });
// ---------------------------------------------------------------- S10  he holds out his fare: "Bayad po."
const HZ = [-1.85, -1.25, -0.65, -0.05], HP = HZ.map(z => [-0.3, F + 0.8, z]).concat([[-0.04, 1.5, 0.42]]), HT = [27.15, 27.62, 28.09, 28.56, 29.03], BOXP = [-0.1, 1.47, 1.37];
function coinAt(T) { if (T < HT[0]) return HP[0]; for (let i = 0; i < 4; i++) if (T < HT[i + 1]) { const s = sg(T, HT[i] + 0.06, HT[i + 1] - 0.06), p = V.lerp(HP[i], HP[i + 1], s); return [p[0], p[1] + 0.06 * Math.sin(Math.PI * s), p[2]]; } return V.lerp(HP[4], BOXP, sg(T, HT[4] + 0.05, HT[4] + 0.45)); }
const lap = k => [-0.36, F + 0.5, JP_.SZ[k] + 0.1];
function passHand(T, k) { const a = HT[k - 1], b = HT[k], r = lap(k); if (T < a - 0.3) return r; if (T < a) return V.lerp(r, HP[k - 1], sg(T, a - 0.3, a)); if (T < b) return coinAt(T); return V.lerp(HP[k], r, sg(T, b, b + 0.32)); }
function drvHand(T, W0) { const a = HT[4]; if (T < a - 0.4) return W0; if (T < a) return V.lerp(W0, HP[4], sg(T, a - 0.4, a)); if (T < a + 0.45) return coinAt(T); return V.lerp(BOXP, W0, sg(T, a + 0.55, a + 0.95)); }
const paoloHand = T => T < HT[0] ? V.lerp(lap(0), HP[0], sg(T, 25.0, 25.6)) : V.lerp(HP[0], lap(0), sg(T, HT[0], HT[0] + 0.35));
shot(ph(12), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, push(CAM([0.06, 1.62, -1.2], [-0.58, 1.42, -1.82], 58), CAM([0.05, 1.6, -1.3], [-0.58, 1.43, -1.84], 55), u));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  const pc = paoloHand(T); paolo(T, cam, jz, jy, { keys: [[-9, 'idle', { face: 'nervous' }]], talk: [[ph(13) + LEAD, phE(13)]], loud: LOUD, look: [[-9, J([-0.58, 1.45, -1.5])]], handL: J(pc) }); coins(J(V.add(pc, [0, 0.03, 0])));
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 });
// ---------------------------------------------------------------- S11  the fare goes forward hand to hand
shot(ph(14), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, glide(CAM([0.42, 1.58, 0.25], [-0.42, 1.28, -1.25], 56), CAM([0.4, 1.6, 0.28], [-0.45, 1.32, -0.55], 54), sg(T, 27.4, 29.4)));   // follow the coins along the row, never swing past the man beside the lens
  world(T, cam, L, jz, { mv: 1, jy });
  const ov = {}; ['lola', 'manong', 'ate', 'binata'].forEach((n, i) => { ov[n] = { handL: J(passHand(T, i + 1)), handR: J([-0.36, F + 0.5, JP_.SZ[i + 1] - 0.12]) }; });
  riders(T, cam, jz, jy, ov); drv(T, cam, jz, jy, { handL: J(drvHand(T, [0.24, 1.5, 1.13])) });
  paolo(T, cam, jz, jy, { keys: [[-9, 'idle', { face: 'nervous' }]], handL: J(paoloHand(T)), look: [[-9, J([-0.3, 1.4, -1.2])]] });
  if (T < HT[4] + 0.5) coins(J(V.add(coinAt(T), [0, 0.03, 0])));
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.15, zin: 0.35, zout: 0.25 });
// ---------------------------------------------------------------- S12  their hands are cold (his breath shows)
shot(ph(15), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, push(CAM([0.05, 1.56, -1.55], [-0.58, 1.48, -2.12], 46), CAM([0.02, 1.56, -1.65], [-0.58, 1.5, -2.12], 40), sstep5(u)));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  const pj = paolo(T, cam, jz, jy, { keys: [[-9, 'clasp', { face: 'scared' }]], look: [[-9, J([0.3, 1.4, -1.6])]] });
  for (const t0 of [30.15, 30.95]) { const a = T - t0; if (a > 0 && a < 0.75 && pj.head) { const p = V.add(pj.head, [0.17 + a * 0.22, -0.05 + a * 0.1, 0.02]); glowB(p, 0.08 + a * 0.22, [0.8, 0.86, 0.95], 0.2 * (1 - a / 0.75), cam); } }
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'whip', dir: -1, d: 0.15, th: 0.45 });
// ---------------------------------------------------------------- S13  the lola beside him whispers... and lifts her head
shot(ph(16), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, camPath(T, [{ a: 0, b: 33.3, c0: CAM([0.08, 1.58, -1.15], [-0.58, 1.45, -1.85], 52), c1: CAM([0.07, 1.57, -1.25], [-0.58, 1.45, -1.83], 50) }, { a: 34.0, b: 99, c0: CAM([0.1, 1.56, -1.2], [-0.58, 1.5, -1.62], 48), c1: CAM([0.08, 1.55, -1.28], [-0.58, 1.52, -1.6], 45) }]));
  world(T, cam, L, jz, { mv: 1, jy });
  riders(T, cam, jz, jy, { lola: { keys: [[-9, 'idle', { face: 'bowed', hp: 0.55, lean: 0.14 }], [31.9, 'idle', { face: 'bowed', hp: 0.5, lean: 0.24, hr: -0.22, dur: 0.8 }], [34.75, 'idle', { face: 'multo', hp: -0.08, lean: 0.2, hr: -0.1, dur: 0.7 }]],
    talk: [[ph(17) + LEAD, phE(17)], [ph(18) + LEAD, phE(18)]], loud: LOUD, look: [[-9, null], [34.8, cam.eye]] } }); drv(T, cam, jz, jy);
  paolo(T, cam, jz, jy, { keys: [[-9, 'clasp', { face: 'scared' }], [33.4, 'clasp', { face: 'wide' }], [35.3, 'fear', { face: 'gasp' }]], look: [[-9, J([-0.58, 1.5, -1.55])]] });
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.15, zin: 0.3, zout: 0.2 });
// ---------------------------------------------------------------- S14  he sees his own kanto ahead
shot(ph(19), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, push(CAM([-0.08, 1.5, 0.08], [-1.6, 1.45, 9], 46), CAM([-0.08, 1.5, 0.22], [-1.6, 1.45, 9], 44), u));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  paolo(T, cam, jz, jy, { keys: [[-9, 'clasp', { face: 'wide' }], [36.5, 'idle', { face: 'surprised' }]], look: [[-9, J([0.6, 1.5, -1.5])], [36.25, J([-0.2, 1.4, 8])]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'zoom', d: 0.16, zin: 0.4, zout: 0.25 });
// ---------------------------------------------------------------- S15  "Para po!" (he knocks a coin on the rail)
shot(ph(20), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, push(CAM([0.08, 1.62, -1.05], [-0.58, 1.62, -2.1], 58), CAM([0.06, 1.62, -1.15], [-0.58, 1.64, -2.1], 56), u));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  const kn = J([-0.36, 1.9 + 0.035 * Math.abs(Math.sin((T - 38.05) * 19)), -2.28]);
  paolo(T, cam, jz, jy, { keys: [[-9, 'idle', { face: 'shout', lean: 0.1 }]], talk: [[ph(20) + LEAD, phE(20)]], loud: LOUD, look: [[-9, J([0, 1.6, 2])]], handR: kn }); coins(kn, 1);
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'whip', dir: 1, d: 0.14, th: 0.5 });
// ---------------------------------------------------------------- S16  the jeep does not slow down: it blows straight through the kanto
shot(ph(21), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1);
  const cam = CAM([3.25, 1.25, -1.6 + 0.6 * u], [-2.6, 1.15, 1.2 + 1.2 * u], 54);
  world(T, cam, L, jz, { mv: 1, jy, street: { kanto: { lamp: flick(T, [39.38, 39.52, 39.66], 0.95) } } }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  paolo(T, cam, jz, jy, { keys: [[-9, 'fear', { face: 'shout' }]], look: [[-9, [-3.5, 1.2, 1.0]]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.6 });
// ---------------------------------------------------------------- S17  the driver answers without turning round
shot(ph(22), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1);
  const cam = jcam(jz, jy, camPath(T, [{ a: 0, b: 41.6, c0: CAM([0.0, 1.75, -0.62], [0.38, 1.62, 1.3], 54), c1: CAM([0.02, 1.74, -0.5], [0.38, 1.62, 1.3], 54) }, { a: 42.5, b: 99, c0: CAM([0.06, 1.72, -0.35], [0.42, 1.66, 1.3], 48), c1: CAM([0.1, 1.72, -0.15], [0.42, 1.66, 1.3], 46) }]));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy);
  drv(T, cam, jz, jy, { talk: [[ph(23) + LEAD, phE(23)]], loud: LOUD, keys: [[-9, 'idle', { face: 'bowed', hp: 0.12 }]] });
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.3 });
// ---------------------------------------------------------------- S18  Paolo looks up at the driver's mirror
shot(ph(24), (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), J = JW(jz, jy);
  const cam = jcam(jz, jy, push(CAM([0.06, 1.48, -1.4], [-0.58, 1.62, -2.15], 50), CAM([0.04, 1.5, -1.5], [-0.58, 1.64, -2.15], 46), u));
  world(T, cam, L, jz, { mv: 1, jy }); riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  paolo(T, cam, jz, jy, { keys: [[-9, 'clasp', { face: 'worry' }], [44.6, 'clasp', { face: 'wide', hp: -0.2 }]], look: [[-9, null], [44.55, J([0, 1.91, 1.49])]] });
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.15, zin: 0.35, zout: 0.25 });
// ---------------------------------------------------------------- S19  his eyes: down the aisle into the mirror. Empty. His own seat too.
shot(45.65, (lt, u, T) => { const L = [], jz = jzGhost(T), jy = jbob(T, 1), il = ilAt(T);
  const cam = jcam(jz, jy, camPath(T, [{ a: 0, b: 46.3, c0: CAM([-0.05, 1.68, -1.55], [0, 1.86, 1.49], 40), c1: CAM([-0.05, 1.69, -1.3], [0, 1.86, 1.49], 40) },
    { a: 47.2, b: 47.9, c0: CAM([-0.1, 1.82, 0.62], [0, 1.9, 1.49], 40), c1: CAM([-0.09, 1.83, 0.7], [0, 1.9, 1.49], 39) }, { a: 48.45, b: 99, c0: CAM([-0.05, 1.86, 1.0], [0.04, 1.84, 1.49], 34), c1: CAM([-0.04, 1.865, 1.06], [0.045, 1.835, 1.49], 32) }]));
  world(T, cam, L, jz, { mv: 1, jy, front: 6.0, jeep: { portal: 1, glass: 1, noFront: 1, wip: null, hl: 0, il } }); mirrorWorld(T, cam, L, jy, jz, il);
  riders(T, cam, jz, jy); drv(T, cam, jz, jy);
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'zoom', d: 0.15, zin: 0.3, zout: 0.15 });
// ---------------------------------------------------------------- S20  next morning: one slipper at the kanto
shot(ph(27), (lt, u, T) => { const L = [], sp = [-2.25, 0.012, 1.0];
  const cam = glide(CAM([-1.5, 0.48, 2.1], [-2.25, 0.04, 0.98], 46), CAM([-0.45, 1.45, 4.6], [-2.7, 0.75, 0.6], 56), sg(T, 50.0, 52.6));
  hjStreet(T, cam, L, { day: 1, rain: 0, wet: 1, lamps: 0, kanto: { lamp: 0, bulb: 0 } }); hjTsinelas(sp, 0.7, [0.1, 0.3, 0.75], 0);
  const hr = [-3.22, 1.02, -0.32]; perform(CAST.aling, T, cam, { at: [-3.45, 0.09, -0.15], yaw: 1.0, keys: [[-9, 'idle', { face: 'worry' }], [51.2, 'think', { face: 'worry' }]], look: [[-9, sp]], handR: hr });
  tube([hr[0], hr[1] + 0.32, hr[2]], [-2.98, 0.24, 0.12], 0.014, [0.6, 0.5, 0.28], { stud: 0 }); put(M.mm(M.T(-2.96, 0.13, 0.15), M.RX(-0.25), M.S(0.24, 0.26, 0.1)), [0.6, 0.5, 0.26], { mesh: 'cone', mat: 'thatch', matS: 0.2 });
  return { cam, env: hjEnv('day', L, { sc: [-2.5, 0, 1] }) }; }, { tr: 'zoom', d: 0.18, zin: 0.15, zout: 0.4 });
// ---------------------------------------------------------------- S21  and last night the jeep came by again
shot(ph(28), (lt, u, T) => { const L = [], jz = 9 * (T - 56.4), jy = jbob(T, 1);
  const cam = push(CAM([-3.05, 1.2, 5.6], [-1.6, 1.35, -14], 54), CAM([-3.0, 1.18, 5.2], [-1.7, 1.3, -14], 52), u);
  world(T, cam, L, jz, { mv: 1, jy, street: { kanto: { lamp: flick(T, [53.6, 53.72, 54.6], 0.85) } } }); riders(T, cam, jz, jy, null, SEATS_END); drv(T, cam, jz, jy);
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'zoom', d: 0.2, zin: 0.5, zout: -0.4 });
// ---------------------------------------------------------------- S22  one more empty seat (Paolo is one of them now)
shot(ph(29), (lt, u, T) => { const L = [], jz = 25 + 8.5 * (T - 55.2), jy = jbob(T, 1);
  const cam = jcam(jz, jy, camMix(CAM([0.0, 1.62, -3.35], [-0.22, 1.3, 0.5], 56), CAM([0.05, 1.6, -2.95], [-0.58, 1.05, -1.85], 52), sstep5(u)));
  world(T, cam, L, jz, { mv: 1, jy, jeep: { tl: 0.3 } }); riders(T, cam, jz, jy, null, SEATS_END); drv(T, cam, jz, jy);
  return { cam, env: NIGHT(L, cam, T, { exp: 1.5 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 });
// ---------------------------------------------------------------- S23  if a jeep stops for you at three... don't pay. (every head comes up)
const T_S23 = 58.75, jz23 = T => T >= T_S23 ? 0.05 : 0.05 - 2.65 * (T_S23 - T) ** 2;
shot(ph(30), (lt, u, T) => { const L = [], jz = jz23(T), mv = T < T_S23 - 0.03, jy = jbob(T, mv), eye1 = [-1.55, 1.58, -4.35];
  const cam = glide(CAM([-3.55, 1.5, -5.6], [-1.9, 1.35, 1.0], 54), CAM(eye1, [-1.5, 1.4, 1.5], 54), sg(T, 58.6, 59.7));
  const ov = {}; let k = 0; for (const n in SEATS_END) { const t1 = 59.5 + 0.07 * k++; ov[n] = { keys: [[-9, 'idle', { face: 'bowed', hp: 0.55, lean: 0.14 }], [t1, 'idle', { face: 'multo', hp: -0.05, lean: 0.04, dur: 0.45 }]], look: [[-9, null], [t1, eye1]], life: 0.15 }; }
  world(T, cam, L, jz, { mv, jy, jeep: { tl: 0.4 } }); riders(T, cam, jz, jy, ov, SEATS_END); drv(T, cam, jz, jy, { keys: [[-9, 'idle', { face: 'bowed', hp: 0.08 }], [60.0, 'idle', { face: 'multo', hp: 0, dur: 0.6 }]], look: [[-9, null], [60.0, eye1]] });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.17, th: 0.55 });
// ---------------------------------------------------------------- S24  Kyle: follow me instead
shot(ph(31), (lt, u, T) => { const L = [], jz = T < 63.2 ? 0.05 : 0.05 + 7 * accel(T - 63.2), mv = T > 63.25, jy = jbob(T, mv);
  const cam = push(CAM([-2.75, 1.36, 6.2], [-3.35, 1.12, 2.4], 46), CAM([-2.78, 1.35, 5.85], [-3.38, 1.12, 2.4], 46), u);
  world(T, cam, L, jz, { mv, jy }); riders(T, cam, jz, jy, null, SEATS_END); drv(T, cam, jz, jy);
  perform(CAST.kyle, T, cam, { at: [-3.32, 0.09, 2.4], yaw: 0.3, keys: [[-9, 'idle', { face: 'calm' }], [ph(31) + 0.05, 'wave', { face: 'smile', dur: 0.25 }], [ph(32), 'explain', { face: 'happy' }]],
    talk: [[ph(31) + LEAD, phE(31)], [ph(32) + LEAD, phE(32)]], loud: LOUD });
  return { cam, env: NIGHT(L, cam, T) }; }, { tr: 'whip', dir: 1, d: 0.17, th: 0.55 });
// ---------------------------------------------------------------- tail: whip back into the opening shot (the video loops)
const TAIL = 64.25;
shot(TAIL, (lt, u, T) => SH[0].f(T - DUR, 0, T - DUR), { tr: 'whip', dir: -1, d: 0.17, th: 0.55 });
