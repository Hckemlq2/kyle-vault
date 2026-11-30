// EINSTEIN'S BRAIN - PART 2 (22.3 .. 46.9 s): the son's condition, the lost job, 240 pieces, twenty years on a shelf, Kansas 1978.
'use strict';
// ---- S11 "Einstein's son agreed only later, on one condition: it had to be used for science.": daylight in the lab, the jar on the table between them and us
{ const t0 = ph(15), tC = ph(16), tS = ph(17), SUN = V.norm([-0.25, 0.5, -0.83]);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tC - t0 - 0.25, c0: CAM([2.9, 1.46, -0.2], [2.9, 1.2, -3.4], 54), c1: CAM([2.9, 1.46, -0.5], [2.9, 1.2, -3.4], 54) }, { a: tC - t0 + 0.3, b: tS - t0 + 0.25, c0: CAM([3.6, 1.46, -2.85], [2.35, 1.44, -3.62], 62), c1: CAM([3.54, 1.46, -2.9], [2.35, 1.44, -3.62], 62) },
      { a: tS - t0 + 0.95, b: ph(18) - t0, c0: CAM([4.25, 1.2, -1.75], [5.45, 0.98, -1.5], 38), c1: CAM([4.4, 1.18, -1.72], [5.45, 0.98, -1.5], 38) }]);
    const st = hospital(T, cam, { part: 'lab', labK: 0.45, labDoor: 0.9, jar: 1 });
    perform(CAST.son, T, cam, { at: [2.35, -3.5], yaw: Math.PI / 2 - 0.45, keys: [[-9, 'akimbo', { face: 'angry' }], [at('agreed') - 0.1, 'idle', { face: 'sad', hp: -0.16, dur: 0.5 }], [tC - 0.05, 'pointUp', { face: 'stern' }], [tS + 0.1, 'point', { face: 'serious' }]], look: [[-9, [3.65, 1.4, -3.5]], [tS + 0.3, [5.45, 1.0, -1.5]]] });
    perform(CAST.harvey, T, cam, { at: [3.45, -3.5], yaw: -Math.PI / 2 + 0.45, keys: [[-9, 'clasp', { face: 'nervous' }], [tC + 0.3, 'clasp', { face: 'worry', hp: -0.1 }], [tS + 0.2, 'explain', { face: 'calm' }], [at('science') - 0.1, 'clasp', { face: 'smile', hp: -0.14, dur: 0.3 }]], look: [[-9, [2.35, 1.45, -3.5]], [tS + 0.5, [5.45, 1.0, -1.5]]] });
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, sunCol: [1.0, 0.94, 0.82].map(v => v * 3.2), shadowC: [3.2, 0, -2.6], shadowR: 6, focus: lt > tS - t0 + 0.6 ? dist(cam.eye, [5.45, 0.98, -1.5]) : lt > tC - t0 + 0.05 ? dist(cam.eye, [2.35, 1.36, -3.5]) : dist(cam.eye, [2.9, 1.3, -3.5]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S12 "Harvey soon lost his job at the hospital.": he walks out with his crate; behind him the director points at the doors
{ const t0 = ph(18), t1 = ph(19), SUN = V.norm([0.35, 0.5, 0.8]);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-7.9, 1.4, 1.75], [-2.0, 1.3, 1.15], 46), CAM([-8.1, 1.38, 1.75], [-2.0, 1.3, 1.15], 46), u);
    const st = hospital(T, cam, { part: 'hall', lampK: () => 0.25, labK: 0.2, labDoor: 0, exitK: 1 });
    perform(CAST.boss, T, cam, { at: [-1.6, 0.85], yaw: -Math.PI / 2, keys: [[-9, 'akimbo', { face: 'stern' }], [at('lost') - 0.1, 'point', { face: 'angry' }]] });
    const J = perform(CAST.harvey, T, cam, { walk: { from: [-2.9, 1.6], to: [-6.1, 1.62], t0: t0 - 0.2, t1: t1 + 0.4, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'idle', { face: 'sad', aL: [0.16, -0.42, 0.62], aR: [0.16, -0.42, 0.62], hp: -0.12 }]], look: [[-9, null], [at('job') - 0.1, [-1.6, 1.5, 0.85]], [at('job') + 0.5, null]] });
    const hm = V.lerp(J.armL, J.armR, 0.5); pCrate([hm[0] - 0.02, hm[1] - 0.22, hm[2]], Math.PI / 2, 0);
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, shadowC: [-4.5, 0, 1.3], shadowR: 9, focus: 3.2, aperture: 0.06, exposure: 1.05 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S13 "But he kept the brain, cut into two hundred and forty pieces.": a basement, a bare bulb; then the tray fills, sixteen to a row
{ const t0 = ph(19), tC = ph(20), JB = [0.25, 0.93, -2.0];
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tC - t0 - 0.15, c0: CAM([-0.6, 1.5, -0.1], [0.55, 1.15, -2.0], 58), c1: CAM([-0.5, 1.5, -0.26], [0.55, 1.15, -2.0], 58) }, { a: tC - t0 + 0.55, b: ph(21) - t0, c0: CAM([-0.55, 1.95, -1.52], [-0.55, 0.93, -1.93], 46), c1: CAM([-0.55, 1.72, -1.54], [-0.55, 0.93, -1.93], 46) }]);
    const n = Math.round(240 * sat((T - tC - 0.35) / (phE(20) - tC - 0.5))), st = basement(T, cam, { tray: 1, trayN: n, jarsAt: 'none', bulbK: flick(T, [t0 + 0.4], 0.6), year: '1955' }); pJar(JB, 'brain', cam, { s: 1.1, spin: 1.3, glow: 0.14 });
    perform(CAST.harvey, T, cam, { walk: { from: [0.72, -1.62], to: [0.12, -1.7], t0: tC - 0.25, t1: tC + 0.45, stride: 0.3 }, yaw: -1.95, keys: [[-9, 'think', { face: 'think' }], [tC + 0.2, 'idle', { face: 'serious', aR: [0.1, -0.22, 0.9] }]], look: [[-9, JB], [tC - 0.1, BASE.TRAY]] });
    return { cam, env: envNightIn(st.L, { shadowC: [0, 0, -1.4], shadowR: 5, focus: lt > tC - t0 + 0.3 ? dist(cam.eye, BASE.TRAY) : dist(cam.eye, JB), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.45 }); }
// ---- S14 "Then, for more than twenty years, it dropped out of sight.": the same shelf while the calendar runs from 1955 to 1978: dust, webs, boxes in front
{ const t0 = ph(21), t1 = ph(24), tD = ph(23);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.16, 1.8, -0.6], [0.14, 1.82, -2.2], 46), CAM([0.22, 1.78, 0.0], [0.16, 1.82, -2.2], 46), smooth(u)), k = sat((T - t0 - 0.15) / (tD - t0 + 0.2));
    const st = basement(T, cam, { jarsAt: 'shelf', age: smooth(k * 1.15), hide: (T - tD + 0.1) / 0.75, year: k < 0.2 ? '1955' : k < 0.48 ? '1962' : k < 0.76 ? '1970' : '1978', bulbK: (1 - 0.6 * k) * (0.75 + 0.25 * Math.sin(T * 31) * Math.sin(T * 17)) });
    const dn = 0.5 + 0.5 * Math.sin(T * 9.5), env = envNightIn(st.L, { sunDir: V.norm([-0.8, 0.4, 0.3]), moonDir: V.norm([-0.8, 0.4, 0.3]), shadowC: [0, 0, -1.4], shadowR: 5, focus: dist(cam.eye, [0.25, 1.7, -2.2]), aperture: 0.08 });
    env.sunCol = V.lerp([0.3, 0.4, 0.7], [1.6, 1.3, 0.9], dn).map(v => v * 1.6); env.ambTop = V.lerp([0.04, 0.05, 0.08], [0.16, 0.16, 0.15], dn); return { cam, env }; }, { tr: 'whip', dir: 1, d: 0.14, th: 0.4 }); }
// ---- S15 "In nineteen seventy-eight, a reporter found him in Kansas and asked:": wheat, a windmill, a small white house; he walks up the path and the door opens
{ const t0 = ph(24), t1 = ph(26), SUN = V.norm([0.55, 0.6, 0.58]);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.5, c0: CAM([6.2, 5.6, 11.6], [-1.5, 2.4, -3], 54), c1: CAM([6.0, 5.4, 11.3], [-1.5, 2.4, -3], 54) }, { a: 2.0, b: t1 - t0, c0: CAM([0.9, 1.5, 6.2], [0.05, 1.3, -0.5], 44), c1: CAM([0.8, 1.48, 5.7], [0.05, 1.3, -0.5], 44) }]);
    const dk = smooth((T - (t1 - 0.75)) / 0.4), st = kansasOut(T, cam, { door: 1.25 * dk });
    perform(CAST.reporter, T, cam, { walk: { from: [0.4, 7.4], to: [-0.12, 2.2], t0: t0 - 0.2, t1: t1 - 0.9, stride: 0.48 }, yaw: Math.PI, keys: [[-9, 'idle', { face: 'smile', aL: [0.2, -0.35, 0.6] }], [t1 - 0.85, 'wave', { face: 'hello' }]] });
    if (dk > 0.05) perform(CAST.harveyOld, T, cam, { at: [0.1, 0.36, -0.42], yaw: 0, keys: [[-9, 'idle', { face: 'wide' }]] });
    return { cam, env: E(ENV_J.day(), { sunDir: SUN, moonDir: SUN, lights: st.L, shadowC: [0, 0, 3], shadowR: 15, fogDen: 0.005, focus: 9, aperture: 0.03, exposure: 0.95 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.6, zout: -0.4 }); }
// ---- S16 "Do you still have Einstein's brain?": over the doctor's shoulder: the reporter in the doorway asks it straight out
{ const t0 = ph(26), SUN = V.norm([0.25, 0.55, -0.8]);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.42, 1.46, 0.75], [0.12, 1.34, -3.2], 40), CAM([0.4, 1.45, 0.4], [0.12, 1.34, -3.2], 40), u), st = kansasIn(T, cam, { door: 1.45 });
    const J = perform(CAST.reporter, T, cam, { at: [0.14, -3.15], yaw: 0, talk: [[t0 + 0.05, phE(26) + 0.04]], loud: LOUD, keys: [[-9, 'idle', { face: 'smile', aL: [0.2, -0.3, 0.6] }], [t0 + 0.05, 'explain', { face: 'explain', aL: [0.2, -0.3, 0.6] }], [at("einstein's#3") - 0.05, 'pointUp', { face: 'hmm', aL: [0.2, -0.3, 0.6] }], [phE(26) + 0.05, 'idle', { face: 'smile', aL: [0.2, -0.3, 0.6] }]] });
    koSprite([J.armL[0], J.armL[1] - 0.1, J.armL[2] + 0.02], 0.15, 0.19, 'eb_pad', cam, {});
    perform(CAST.harveyOld, T, cam, { at: [-0.06, -1.15], yaw: Math.PI + 0.1, keys: [[-9, 'idle', { face: 'calm' }], [at('brain#5') - 0.05, 'think', { face: 'hmm' }]] });
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, shadowC: [0, 0, -2], shadowR: 6, focus: dist(cam.eye, [0.12, 1.36, -3.2]), aperture: 0.1, vol: 0.4 }) }; }, { tr: 'whip', dir: -1, d: 0.14, th: 0.45 }); }
// ---- S17 "He pulled a cider box from under a beer cooler.": the corner of the room: the red cooler on its bench, the box sliding out toward us
{ const t0 = ph(27), tP = at('pulled'), SUN = V.norm([0.75, 0.5, -0.43]);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.2, 1.0, 2.9], [1.62, 0.36, 0.9], 54), CAM([0.3, 0.95, 2.75], [1.5, 0.36, 0.92], 54), u), bk = (T - tP - 0.1) / 1.0, st = kansasIn(T, cam, { door: 0.3, box: bk });
    perform(CAST.harveyOld, T, cam, { at: [st.boxP[0] + 0.1, 0.36], yaw: 0.1, keys: [[-9, 'crouch', { face: 'calm', aL: [0.2, -0.45, 0.8], aR: [0.2, -0.45, 0.8] }], [at('cider') + 0.2, 'crouch', { face: 'smile', aL: [0.2, -0.45, 0.8], aR: [0.2, -0.45, 0.8] }]], look: [[-9, [st.boxP[0], 0.2, 1.0]]] });
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, shadowC: [1.4, 0, 0.9], shadowR: 5, focus: dist(cam.eye, [1.7, 0.3, 0.95]), aperture: 0.08 }) }; }, { tr: 'whip', dir: 1, d: 0.14, th: 0.45 }); }
// ---- S18 "Inside were two glass jars.": the flaps fall open and two jars come up into the light; the reporter stares
{ const t0 = ph(28), SUN = V.norm([0.75, 0.5, -0.43]), B = KIN.BOX1;
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.4, 1.05, 2.3], [1.25, 0.72, 1.0], 56), CAM([0.55, 1.0, 2.12], [1.25, 0.74, 1.0], 56), smooth(u)), st = kansasIn(T, cam, { door: 0.3, box: 1, flaps: (T - t0 - 0.05) / 0.45, jars: 1, lift: 0.36 * smooth((T - t0 - 0.4) / 0.8) });
    perform(CAST.reporter, T, cam, { at: [1.75, 0.15], yaw: -0.5, keys: [[-9, 'think', { face: 'hmm' }], [at('two#2') - 0.05, 'surprised', { face: 'surprised' }]], look: [[-9, [B[0], 0.5, B[2]]]] });
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, shadowC: [1.2, 0, 0.9], shadowR: 4, focus: dist(cam.eye, [B[0], 0.6, B[2]]), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.45 }); }
