// EINSTEIN'S BRAIN - PART 3 (46.9 s .. end): the researchers, the museum, Kyle's question.
'use strict';
const SUN_RL = V.norm([-0.8, 0.5, 0.3]);
const envLab = (st, o) => envDayIn(st.L, Object.assign({ sunDir: SUN_RL, moonDir: SUN_RL, shadowC: [0, 0, -0.6], shadowR: 6, exposure: 0.98 }, o || {}));
const envMus = (st, o) => envNightIn(st.L, Object.assign({ ambTop: [0.075, 0.085, 0.1], ambBot: [0.05, 0.045, 0.04], shadowC: [0, 0, -1.2], shadowR: 6, exposure: 1.42, vol: 0, fogDen: 0.006 }, o || {}));
// ---- S19 "Scientists studied the pieces for years.": a long bench of microscopes; one looks down the tube, the other holds a slide to the light
{ const t0 = ph(29);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.7, 1.45, 2.2], [0.0, 1.1, -1.8], 56), CAM([-1.0, 1.4, 1.55], [0.0, 1.12, -1.9], 52), smooth(u)), st = rlab(T, cam, {});
    perform(CAST.sciA, T, cam, { at: RLAB.SEAT, yaw: Math.PI, sit: { h: 0.64, fwd: 0.06 }, keys: [[-9, 'idle', { face: 'think', lean: 0.22, hp: -0.3, aL: [0.2, -0.2, 0.6], aR: [0.2, -0.2, 0.6] }], [at('pieces#2') + 0.1, 'think', { face: 'hmm', lean: 0.05 }]] });
    const J = perform(CAST.sciB, T, cam, { at: [0.85, -1.3], yaw: Math.PI - 0.9, keys: [[-9, 'pointUp', { face: 'think', aR: [0.3, 0.75, 0.4] }], [at('years#2') - 0.1, 'think', { face: 'hmm' }]], look: [[-9, [1.4, 2.2, -1.8]]] });
    box(J.armR[0], J.armR[1] + 0.03, J.armR[2], 0.03, 0.08, 0.004, [0.9, 0.8, 0.86], { spec: 0.95, noShadow: 1 });
    return { cam, env: envLab(st, { focus: dist(cam.eye, [-0.9, 1.2, -1.6]), aperture: 0.07 }) }; }, { tr: 'whip', dir: -1, d: 0.16, th: 0.5 }); }
// ---- S20 "Some reported small differences.": two printed brains on the light box; a finger on the one shaded spot
{ const t0 = ph(30);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.1, 1.74, 1.05], [0.1, 1.72, -2.3], 50), CAM([0.46, 1.8, -0.9], [0.6, 1.82, -2.3], 40), smooth(u * 1.15)), st = rlab(T, cam, {});
    const Jb = perform(CAST.sciB, T, cam, { at: [1.15, -1.7], yaw: Math.PI + 0.7, keys: [[-9, 'point', { face: 'explain', aR: [-0.5, 0.5, 0.6] }], [at('small') - 0.05, 'point', { face: 'hmm', aR: [-0.56, 0.56, 0.6] }]], look: [[-9, [0.56, 1.8, -2.3]]] }); tube(Jb.armR, [0.69, 1.86, -2.25], 0.007, [0.5, 0.36, 0.2], { stud: 0 });
    perform(CAST.sciA, T, cam, { at: [-0.45, -1.5], yaw: Math.PI - 0.6, keys: [[-9, 'think', { face: 'think' }]], look: [[-9, [0.56, 1.8, -2.3]]] });
    return { cam, env: envLab(st, { focus: dist(cam.eye, [0.3, 1.75, -2.3]), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.18, zin: 0.6, zout: 0.45 }); }
// ---- S21 "Nobody has proven what made him a genius.": the formula on the board; a shrug
{ const t0 = ph(31);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.9, 1.5, -0.35], [2.86, 1.38, 0.3], 46), CAM([-1.5, 1.5, -0.35], [2.86, 1.4, 0.3], 46), smooth(u)), st = rlab(T, cam, {});
    perform(CAST.sciA, T, cam, { at: [1.55, 0.62], yaw: -Math.PI / 2 - 0.7, keys: [[-9, 'think', { face: 'hmm' }], [at('proven') - 0.05, 'shrug', { face: 'sad_o' }], [at('genius') - 0.1, 'think', { face: 'think' }]] });
    perform(CAST.sciB, T, cam, { at: [1.5, -0.3], yaw: -Math.PI / 2 + 0.7, keys: [[-9, 'akimbo', { face: 'hmm' }], [at('made') - 0.05, 'think', { face: 'think' }]], look: [[-9, [2.86, 1.7, 0.3]]] });
    return { cam, env: envLab(st, { focus: dist(cam.eye, [2.8, 1.6, 0.3]), aperture: 0.06 }) }; }, { tr: 'whip', dir: 1, d: 0.16, th: 0.5 }); }
// ---- S22 "Today, slices of his brain sit in a museum in Philadelphia.": a dark hall, one lit case; in to the wooden tray of slides and its brass label
{ const t0 = ph(32), t1 = ph(34);
  shot(t0, (lt, u, T) => { const cam = camPath(lt, [{ a: 0, b: 0.7, c0: CAM([0.5, 2.5, 2.9], [0, 1.25, -1.5], 54), c1: CAM([0.45, 2.4, 2.6], [0, 1.25, -1.5], 54) }, { a: 2.1, b: t1 - t0, c0: CAM([0.18, 1.54, -0.2], [0, 1.14, -1.4], 38), c1: CAM([0.14, 1.5, -0.32], [0, 1.14, -1.4], 38) }]), st = museum(T, cam, {});
    perform(CAST.mom, T, cam, { walk: { from: [3.2, 0.6], to: [1.5, -0.7], t0: t0 - 0.3, t1: t0 + 2.6, stride: 0.42 }, yaw: -Math.PI / 2 - 0.5, keys: [[-9, 'idle', { face: 'smile' }]] });
    perform(CAST.kid, T, cam, { walk: { from: [3.4, 0.1], to: [1.25, -0.95], t0: t0 - 0.3, t1: t0 + 2.3, stride: 0.34 }, yaw: -Math.PI / 2 - 0.5, keys: [[-9, 'cheer', { face: 'wide' }]] });
    return { cam, env: envMus(st, { focus: lt > 1.5 ? dist(cam.eye, [0, 1.15, -1.42]) : 4.2, aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.6, zout: -0.35 }); }
// ---- S23 "Visitors whisper: "Is that really him?"": seen through the glass: a boy and his mother; he asks it behind his hand
{ const t0 = ph(34), tQ = ph(35);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-1.95, 1.22, -2.35], [-0.72, 1.12, -0.56], 50), CAM([-1.86, 1.2, -2.22], [-0.72, 1.12, -0.56], 50), u), st = museum(T, cam, {});
    perform(CAST.kid, T, cam, { at: [-0.42, -0.62], yaw: Math.PI + 0.25, talk: [[tQ + 0.03, phE(35) + 0.04]], loud: LOUD, keys: [[-9, 'idle', { face: 'wide', aR: [0.25, 0.1, 0.8] }], [tQ - 0.1, 'think', { face: 'surprised', lean: 0.05 }], [phE(35) + 0.05, 'idle', { face: 'wide' }]], look: [[-9, [0, 1.15, -1.4]], [tQ - 0.15, [-1.05, 1.5, -0.5]], [phE(35) + 0.1, [0, 1.15, -1.4]]] });
    perform(CAST.mom, T, cam, { at: [-0.98, -0.5], yaw: Math.PI - 0.35, keys: [[-9, 'clasp', { face: 'smile' }], [tQ + 0.5, 'shrug', { face: 'hmm' }]], look: [[-9, [0, 1.15, -1.4]], [tQ, [-0.42, 1.0, -0.62]]] });
    return { cam, env: envMus(st, { focus: dist(cam.eye, [-0.5, 1.1, -0.6]), aperture: 0.1 }) }; }, { tr: 'whip', dir: -1, d: 0.14, th: 0.45 }); }
// ---- S24 "So was the doctor right, or wrong? Comment below, and follow me for the next true story.": Kyle beside the case
const C_END = CAM([1.25, 1.42, 0.85], [0.75, 1.33, -0.75], 42);
{ const t0 = ph(36), tW = ph(37), tC = ph(38), tF = ph(39);
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.4, 1.44, 1.25], [0.72, 1.3, -0.75], 44), C_END, smooth(u * 1.15)), st = museum(T, cam, { spotK: flick(T, [at('story#2') + 0.12, at('story#2') + 0.27], 0.85) });
    perform(CAST.kyle, T, cam, { at: [0.95, -0.72], yaw: 0.28, talk: [[t0, phE(36) + 0.04], [tW, phE(37) + 0.04], [tC, phE(38) + 0.04], [tF, phE(39) + 0.04]], loud: LOUD,
      keys: [[-9, 'idle', { face: 'calm' }], [t0 + 0.05, 'explain', { face: 'explain' }], [tW - 0.05, 'explain2', { face: 'hmm' }], [tC - 0.04, 'point', { face: 'smug', aR: [0.3, 0.1, 0.95], eR: [0.4, -1, 0], twist: 0 }], [tF, 'wave', { face: 'grin' }], [at('next') - 0.05, 'proud', { face: 'smile' }], [at('story#2') + 0.22, 'fear', { face: 'scared', dur: 0.14, pop: 0.05 }]], look: [[-9, null], [at('story#2') + 0.25, [0, 1.2, -1.4]]] });
    perform(CAST.mom, T, cam, { walk: { from: [-0.98, -0.5], to: [-3.0, 1.4], t0: t0 + 0.2, t1: t0 + 3.6, stride: 0.4 }, yaw: Math.PI - 0.35, keys: [[-9, 'idle', { face: 'smile' }]] }); perform(CAST.kid, T, cam, { walk: { from: [-0.42, -0.62], to: [-2.6, 1.0], t0: t0 + 0.5, t1: t0 + 3.6, stride: 0.32 }, yaw: Math.PI, keys: [[-9, 'idle', { face: 'happy' }]] });
    return { cam, env: envMus(st, { focus: dist(cam.eye, [0.95, 1.36, -0.72]), aperture: 0.1 }) }; }, { tr: 'whip', dir: 1, d: 0.14, th: 0.45 }); }
