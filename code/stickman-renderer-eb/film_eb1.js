// EINSTEIN'S BRAIN - PART 1 (0 .. 22.1 s): the jar, the hospital in 1955, Kyle, the last wish, the doctor takes it.
'use strict';
// a small wooden crate with a hinged lid (what the jar is carried in). p = centre of the base
function pCrate(p, yaw, lid) { const m = M.mm(M.T(p[0], p[1], p[2]), M.RY(yaw || 0)), P = jP(m), wd = { mat: 'planks', matS: 0.5, spec: 0.3 }, c = [0.46, 0.32, 0.2]; P(0, 0.012, 0, 0.36, 0.024, 0.32, c, wd); for (const s of [-1, 1]) { P(s * 0.17, 0.2, 0, 0.02, 0.38, 0.32, c, wd); P(0, 0.2, s * 0.15, 0.36, 0.38, 0.02, c, wd); P(s * 0.181, 0.2, 0, 0.004, 0.05, 0.3, EC.IRON, {}); }
  put(M.mm(m, M.T(0, 0.39, -0.16), M.RX(-(lid || 0)), M.T(0, 0.012, 0.16), M.S(0.38, 0.024, 0.34)), c.map(v => v * 0.92), wd); put(M.mm(m, M.T(0, 0.28, 0.165), M.S(0.05, 0.06, 0.012)), EC.BRASS, { spec: 0.9 }); }
const C_JAR0 = CAM([3.04, 1.14, -1.72], [3.0, 1.085, -2.7], 36), C_JAR1 = CAM([3.01, 1.12, -1.98], [3.0, 1.085, -2.7], 36);
// ---- S1 (also the last second of the film): the brain in its jar, alone in the dark laboratory. The lamp stutters.
shot(0, (lt, u, T) => { const cam = camMix(C_JAR0, C_JAR1, (lt + 1.2) / (ph(1) + 1.2)); const k = 0.28 * flick(lt, [0.42, 0.55, 1.05], 0.8);
  const st = hospital(T, cam, { part: 'lab', labK: k, labDoor: 0 }); pJar(HOSP.JAR, 'brain', cam, { s: 1.15, spin: 1.12 + lt * 0.07, glow: 0.22 + 0.3 * k });
  return { cam, env: envNightIn(st.L, { sunDir: MOON_N, moonDir: MOON_N, shadowC: [3, 0, -2.6], shadowR: 5, focus: dist(cam.eye, [3, 1.08, -2.7]), aperture: 0.16, exposure: 1.45 }) }; });
// ---- S2 "Albert Einstein died.": his room. A sheet, a night nurse with her head bowed; the bedside lamp goes out.
{ const t0 = ph(1), tD = at('died');
  shot(t0, (lt, u, T) => { const cam = push(CAM([-3.05, 1.55, -0.75], [-6.0, 0.85, -2.7], 50), CAM([-3.4, 1.48, -1.0], [-6.0, 0.85, -2.7], 50), u), rk = 1 - 0.85 * smooth((T - tD - 0.1) / 0.3);
    const st = hospital(T, cam, { part: 'room', roomK: rk, sheet: 1 });
    perform(CAST.nurse, T, cam, { at: [-4.9, -1.8], yaw: -2.3, keys: [[-9, 'clasp', { face: 'sad', hp: -0.1 }], [tD, 'clasp', { face: 'sad', hp: -0.34, lean: 0.06, dur: 0.5 }]] });
    return { cam, env: envNightIn(st.L, { sunDir: MOON_N, moonDir: MOON_N, shadowC: [-5.2, 0, -2.4], shadowR: 6, focus: dist(cam.eye, [-5.9, 0.8, -2.6]), aperture: 0.08 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S3 "Before his body was even cremated,": out along the night corridor toward the one lit door
{ const t0 = ph(2);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-3.6, 1.5, 1.55], [1.2, 1.3, 0.7], 54), CAM([-0.3, 1.42, 1.62], [2.3, 1.25, 0.15], 50), smooth(u * 1.05));
    const st = hospital(T, cam, { part: 'hall', lampK: i => i === 1 ? 0.75 * flick(T, [t0 + 0.5, t0 + 0.62, t0 + 1.4], 0.9) : i === 2 ? 0.35 : 0.2, labK: 1, labDoor: 0.5 });
    return { cam, env: envNightIn(st.L, { shadowC: [0, 0, 1.3], shadowR: 9, focus: dist(cam.eye, [2.5, 1.2, 0]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S4 "his brain was gone.": through the door: the doctor lifts the jar off the table; the door swings shut.
{ const t0 = ph(3), tG = at('gone');
  shot(t0, (lt, u, T) => { const cam = camMix(CAM([2.72, 1.42, 1.25], [2.95, 1.05, -2.7], 40), CAM([2.5, 1.42, 2.1], [2.5, 1.36, -2.7], 42), smooth((T - tG + 0.1) / 0.45)), shut = smooth((T - tG - 0.05) / 0.28), lift = smooth((T - t0 - 0.2) / 0.6);
    const st = hospital(T, cam, { part: 'all', lampK: i => i === 2 ? 0.5 : 0.2, labK: 1 - 0.85 * shut, labDoor: 1.35 * (1 - shut) });
    const J = perform(CAST.harvey, T, cam, { at: [3.0, -3.38], yaw: 0, keys: [[-9, 'idle', { face: 'serious', aL: [0.3, -0.35, 0.9], aR: [0.3, -0.35, 0.9], lean: 0.12 }], [t0 + 0.2, 'idle', { face: 'nervous', aL: [0.28, 0.0, 0.78], aR: [0.28, 0.0, 0.78], lean: 0.02, dur: 0.6 }]], look: [[-9, HOSP.JAR], [t0 + 0.75, [2.7, 1.5, 2]]] });
    const hm = V.lerp(J.armL, J.armR, 0.5); pJar(V.lerp(HOSP.JAR, [hm[0], hm[1] - 0.2, hm[2] + 0.02], lift), 'brain', cam, { s: 1.15, spin: 1.2, glow: 0.2 });
    return { cam, env: envNightIn(st.L, { shadowC: [3, 0, -1.5], shadowR: 7, focus: lerp(dist(cam.eye, HOSP.JAR), 1.0, shut), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.4 }); }
// ---- S5 "By the way, I'm Kyle, and this is the true story of Einstein's missing brain.": Kyle in the corridor; far behind him the bed is wheeled away.
{ const t0 = ph(4), tK = ph(5), tS = ph(6), tM = at('missing');
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tK - t0 + 0.2, c0: CAM([1.5, 1.5, 1.72], [-4, 1.3, 1.2], 50), c1: CAM([1.35, 1.5, 1.72], [-4, 1.3, 1.2], 50) }, { a: tS - t0 + 0.5, b: ph(7) - t0, c0: CAM([0.55, 1.46, 1.78], [-1.0, 1.36, 1.22], 42), c1: CAM([0.42, 1.46, 1.78], [-1.0, 1.36, 1.22], 42) }]);
    const st = hospital(T, cam, { part: 'hall', lampK: i => i === 1 ? flick(T, [tM + 0.15, tM + 0.3], 0.85) : i === 0 ? 0.5 : 0.3, labK: 0.3, labDoor: 0 });
    // the bed on wheels leaves for the far doors, the nurse pushing it
    const g = smooth((T - (tS + 0.2)) / 3.4), gx = lerp(-4.4, -8.0, g); pGurney(gx, 0.85, 0); box(gx + 0.05, 1.0, 0.85, 1.5, 0.2, 0.5, [0.95, 0.95, 0.93], { mesh: 'soft', mat: 'cloth', matS: 0.45 });
    perform(CAST.nurse, T, cam, { walk: { from: [-3.2, 0.85], to: [-6.8, 0.85], t0: tS + 0.2, t1: tS + 3.6, stride: 0.4 }, yaw: -Math.PI / 2, keys: [[-9, 'idle', { face: 'sad', aL: [0.2, -0.3, 0.8], aR: [0.2, -0.3, 0.8] }]] });
    perform(CAST.kyle, T, cam, { walk: { from: [-3.6, 1.28], to: [-1.0, 1.28], t0: t0 - 0.35, t1: tK + 0.3, stride: 0.46 }, yaw: Math.PI / 2, talk: [[t0, phE(4)], [tK, phE(5)], [tS, phE(6)]], loud: LOUD,
      keys: [[-9, 'idle', { face: 'smile' }], [tK, 'wave', { face: 'hello' }], [tS, 'explain', { face: 'explain' }], [at('true') - 0.05, 'explain2', { face: 'calm' }], [at("einstein's") - 0.05, 'pointUp', { face: 'hmm' }], [tM - 0.05, 'shrug', { face: 'surprised' }], [at('brain#2') + 0.25, 'think', { face: 'hmm' }]] });
    return { cam, env: envNightIn(st.L, { shadowC: [-1.5, 0, 1.3], shadowR: 9, focus: dist(cam.eye, [-1.0, 1.36, 1.28]), aperture: 0.1, exposure: 1.62 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S6 "Einstein had one last wish:": his study in the afternoon sun
{ const t0 = ph(7), SUN = V.norm([0.4, 0.55, -0.74]);
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.2, 1.36, 1.25], [-0.45, 1.1, -1.0], 48), CAM([0.95, 1.33, 0.95], [-0.42, 1.14, -1.0], 44), u), st = study(T, cam, {});
    perform(CAST.einstein, T, cam, { at: [STUDY.SEAT[0], STUDY.SEAT[1]], yaw: 0.3, sit: { h: 0.47, fwd: 0.1 }, keys: [[-9, 'think', { face: 'think' }], [at('one') - 0.05, 'pointUp', { face: 'calm' }], [at('wish') + 0.1, 'pointUp', { face: 'smile', hr: 0.06 }]], look: [[-9, [-0.4, 0.8, -0.3]], [at('one') - 0.1, null]] });
    return { cam, env: envDayIn(st.L, { sunDir: SUN, moonDir: SUN, sunCol: [1.0, 0.86, 0.62].map(v => v * 3.4), shadowC: [0, 0, -0.5], shadowR: 5, focus: dist(cam.eye, [-0.35, 1.1, -1.0]), aperture: 0.1 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.6, zout: 0.45 }); }
// ---- S7 "burn the body, and scatter the ashes in secret.": first light on a river; the urn tips, the ash drifts away over the water
{ const t0 = ph(8), tSc = at('scatter'), tSe = at('secret'), P = [0.1, 0.32, -2.8];
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tSc - t0 - 0.1, c0: CAM([-0.75, 1.3, -3.9], [0.1, 1.28, -2.8], 40), c1: CAM([-0.85, 1.3, -4.0], [0.1, 1.28, -2.8], 40) }, { a: tSc - t0 + 0.9, b: ph(10) - t0, c0: CAM([-2.9, 0.85, -6.6], [0.9, 1.25, -2.2], 50), c1: CAM([-3.1, 0.85, -6.9], [0.9, 1.25, -2.2], 50) }]);
    const st = river(T, cam, {}), tip = smooth((T - tSc + 0.1) / 0.5);
    const J = perform(CAST.son, T, cam, { at: P, yaw: Math.PI + 0.25, keys: [[-9, 'idle', { face: 'sad', aL: [0.12, -0.3, 0.7], aR: [0.12, -0.3, 0.7] }], [tSc - 0.1, 'idle', { face: 'sad', aL: [0.2, -0.1, 0.9], aR: [0.25, 0.05, 0.92], lean: 0.08, dur: 0.5 }], [tSe - 0.1, 'idle', { face: 'worry', aL: [0.2, -0.5, 0.5], aR: [0.2, -0.5, 0.5], dur: 0.5 }]], look: [[-9, null], [tSe - 0.15, [-6, 1.3, -1]], [tSe + 0.45, [6, 1.3, -1]]] });
    const hm = V.lerp(J.armL, J.armR, 0.5); pUrn([hm[0], hm[1] - 0.08, hm[2]], tip * 1.2); ashes([hm[0] + 0.08, hm[1] + 0.02, hm[2]], T, tSc + 0.15, cam, 1);
    return { cam, env: E(ENV_J.dusk(), { lights: st.L, shadowC: [0, 0, -2], shadowR: 9, focus: dist(cam.eye, [0.1, 1.2, -2.8]), aperture: 0.12, exposure: 1.3 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S8 "But the doctor who examined him, Thomas Harvey,": the laboratory, one lamp; he studies the jar, then looks up
{ const t0 = ph(10), tN = ph(11);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: tN - t0 - 0.25, c0: CAM([4.7, 1.5, -1.1], [3.1, 1.25, -3.1], 48), c1: CAM([4.55, 1.5, -1.25], [3.1, 1.25, -3.1], 48) }, { a: tN - t0 + 0.4, b: ph(12) - t0, c0: CAM([3.85, 1.42, -2.2], [3.2, 1.37, -3.38], 34), c1: CAM([3.8, 1.42, -2.3], [3.2, 1.37, -3.38], 34) }]);
    const st = hospital(T, cam, { part: 'lab', labK: flick(T, [tN + 0.5], 0.7), labDoor: 0, jar: 1 });
    perform(CAST.harvey, T, cam, { at: [3.2, -3.4], yaw: 0.5, keys: [[-9, 'think', { face: 'think' }], [tN - 0.1, 'idle', { face: 'serious', hr: -0.05 }], [tN + 0.45, 'idle', { face: 'smug' }]], look: [[-9, HOSP.JAR], [tN - 0.15, null]] });
    return { cam, env: envNightIn(st.L, { sunDir: MOON_N, moonDir: MOON_N, shadowC: [3, 0, -2.6], shadowR: 6, focus: dist(cam.eye, [3.2, 1.5, -3.4]), aperture: 0.1 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S9 "took the brain.": the jar goes down into a crate; the lid drops
{ const t0 = ph(12), CR = [3.52, 0.915, -2.68];
  shot(t0, (lt, u, T) => { const cam = push(CAM([3.0, 1.52, -1.2], [3.48, 1.12, -2.8], 44), CAM([3.08, 1.5, -1.36], [3.48, 1.12, -2.8], 44), u), a = smooth((T - t0 + 0.1) / 0.36), b = smooth((T - t0 - 0.3) / 0.3), lid = smooth((T - t0 - 0.62) / 0.2);
    const st = hospital(T, cam, { part: 'lab', labK: 1, labDoor: 0 }); pCrate(CR, 0, 1.9 * (1 - lid));
    const jp = V.lerp(V.lerp(HOSP.JAR, [CR[0], 1.36, CR[2]], a), [CR[0], CR[1] + 0.03, CR[2]], b); pJar(jp, 'brain', cam, { s: 1.0, spin: 1.2, glow: 0.15 });
    perform(CAST.harvey, T, cam, { at: [3.5, -3.36], yaw: 0, keys: [[-9, 'idle', { face: 'serious', aL: [0.25, 0.05, 0.8], aR: [0.25, 0.05, 0.8] }], [t0 + 0.3, 'idle', { face: 'nervous', aL: [0.25, -0.3, 0.85], aR: [0.25, -0.3, 0.85], lean: 0.1, dur: 0.3 }]], look: [[-9, CR]] });
    return { cam, env: envNightIn(st.L, { sunDir: MOON_N, moonDir: MOON_N, shadowC: [3.3, 0, -2.6], shadowR: 5, focus: dist(cam.eye, [CR[0], 1.1, CR[2]]), aperture: 0.12 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.6, zout: 0.5 }); }
// ---- S10 "By most accounts, nobody gave him permission.": down the dark corridor with the crate, looking over his shoulder; the EXIT sign ahead
{ const t0 = ph(13), tN = at('nobody'), t1 = ph(15);
  shot(t0, (lt, u, T) => { const hx = lerp(2.2, -3.6, (T - t0 + 0.3) / (t1 - t0 + 0.6)), cam = CAM([hx - 2.5, 1.32, 1.72], [hx, 1.3, 1.25], 46);
    const st = hospital(T, cam, { part: 'hall', lampK: i => (i === 1 || i === 2) ? 0.6 * flick(T, [t0 + 0.7, t0 + 0.82, tN + 0.5], 0.9) : 0.15, labK: 0.15, labDoor: 0, exitK: 1.4 });
    const J = perform(CAST.harvey, T, cam, { walk: { from: [2.2, 1.25], to: [-3.6, 1.25], t0: t0 - 0.3, t1: t1 + 0.3, stride: 0.42 }, yaw: -Math.PI / 2, keys: [[-9, 'idle', { face: 'nervous', aL: [0.16, -0.42, 0.62], aR: [0.16, -0.42, 0.62] }], [tN - 0.1, 'idle', { face: 'scared', aL: [0.16, -0.4, 0.62], aR: [0.16, -0.4, 0.62], lean: 0.05 }]], look: [[-9, null], [tN - 0.15, [9, 1.5, 1.2]], [tN + 0.75, null]] });
    const hm = V.lerp(J.armL, J.armR, 0.5); pCrate([hm[0] - 0.02, hm[1] - 0.22, hm[2]], Math.PI / 2, 0);
    return { cam, env: envNightIn(st.L, { shadowC: [hx - 0.5, 0, 1.3], shadowR: 8, focus: 2.5, aperture: 0.1, exposure: 1.62 }) }; }, { tr: 'whip', dir: -1, d: 0.14, th: 0.45 }); }
