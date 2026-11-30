// LOOK TEST for the upgraded "In this town" style: one moving camera from above the street down to Kyle, who walks up, stops and waves.
'use strict';
const KY0 = [4.85, -4.4], KY1 = [4.85, 1.0], tW0 = 0.3, tW1 = 4.5, tWave = 4.9;
const NPCS = [ { look: npcLook(3), a: [-4.9, -30], b: [-4.9, 12], sp: 1.25, ph: 0.0 }, { look: npcLook(8), a: [5.75, 14], b: [5.75, -30], sp: 1.15, ph: 0.62 }, { look: npcLook(12, true), a: [-5.5, 8], b: [-5.5, -34], sp: 1.4, ph: 0.2 },
  { look: npcLook(21), a: [-4.4, -8], b: [-4.4, -40], sp: 1.2, ph: 0.7 }, { look: npcLook(27), a: [5.7, -44], b: [5.7, -12], sp: 1.3, ph: 0.55 }, { look: npcLook(33), a: [4.5, -44], b: [4.5, -14], sp: 1.1, ph: 0.1 } ];
function people(T) { for (const n of NPCS) { const dz = n.b[1] - n.a[1], len = Math.abs(dz), d = ((T * n.sp + n.ph * len) % len + len) % len, z = n.a[1] + Math.sign(dz) * d; rbChar({ p: [n.a[0], TW.Y, z], yaw: dz > 0 ? 0 : Math.PI, look: n.look, pose: rbWalk(d / (RB_S * STRIDE) * Math.PI * 2, 1), T }); }
  rbChar({ p: [4.32, TW.Y + 0.02, -17.5], yaw: -Math.PI / 2, look: npcLook(41), pose: RB_POSE.sit, T }); rbChar({ p: [-4.28, TW.Y + 0.02, -3.4], yaw: Math.PI / 2, look: npcLook(52), pose: rbAdd(RB_POSE.sit, { headYaw: 0.3 }), T }); }
shot(0, (lt, u, T) => { const w = rbWalkTo(T, KY0, KY1, tW0, tW1); const wv = smooth((T - tWave) / 0.4), osc = Math.sin((T - tWave) * 9) * 0.28 * wv;
  let pose = w.pose; if (!w.moving && T > tW1) pose = rbMix(RB_POSE.stand, rbAdd(RB_POSE.wave, { armRz: osc, elbR: osc * 0.5 }), wv);
  const kp = [w.p[0], TW.Y, w.p[2]], head = [kp[0], TW.Y + 1.42, kp[2]];
  let cam = camPath(lt, [{ a: 0, b: 0.5, c0: CAM([0.4, 10.5, 13.5], [0.6, 4.2, -30], 46), c1: CAM([0.5, 9.8, 12.6], [0.7, 4.0, -30], 46) },
    { a: 3.0, b: 4.4, c0: CAM([2.75, 1.05, 6.0], [4.55, 1.2, -1.0], 41), c1: CAM([2.85, 1.1, 5.5], [4.6, 1.25, 0.2], 40) }, { a: 5.3, b: 7.2, c0: CAM([3.5, 1.38, 3.3], [4.78, 1.36, 1.0], 33), c1: CAM([3.54, 1.39, 3.18], [4.78, 1.37, 1.0], 33) }]);
  if (new URLSearchParams(location.search).get('side')) { cam = CAM([kp[0] - 4.2, 0.95, kp[2] + 0.6], [kp[0], 0.82, kp[2]], 30); }
  const st = townStreet(T, cam, { lit: 0.25 }); people(T);
  rbChar({ p: kp, yaw: w.moving ? w.yaw : lerp(w.yaw, -0.45, smooth((T - tW1) / 0.5)), look: HERO, pose, T, face: T > tWave ? 'face_smirk' : undefined, lookAt: T > tW1 - 0.6 ? cam.eye : undefined, lookK: smooth((T - (tW1 - 0.6)) / 0.6) });
  const env = ENV_T.gold(); env.lights = st.L; env.shadowC = V.lerp([0, 0, -8], kp, smooth(lt / 3)); env.focus = lerp(26, dist(cam.eye, head), smooth((lt - 1.2) / 2.2)); env.aperture = lerp(0.05, 0.3, smooth((lt - 1.5) / 2.5));
  return { cam, env }; });
