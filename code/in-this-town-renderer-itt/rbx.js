// UPGRADED AVATAR for the "In this town" videos: a Roblox-style R15 body (15 blocky parts) with real joints, so it can walk with knees,
// bend its elbows, sit, crouch, wave and look at things. No cartoon outline: it is lit by the scene like a part in Roblox Studio.
// Units inside the rig are studs (torso 2 x 2 x 1, legs 2 tall); c.s turns studs into metres (RB_S = 0.3 -> about 1.55 m tall).
'use strict';
const RB_S = 0.3, STRIDE = 3.12;                                    // studs covered by one full walk cycle at amp 1
const PLASTIC = 0.22;                                             // the soft sheen of Roblox plastic
const rbMix = (a, b, t) => { const o = Object.assign({}, a, b); for (const k in o) { const x = a[k] || 0, y = b[k] || 0; if (typeof x === 'number' && typeof y === 'number') o[k] = x + (y - x) * t; } return o; };
const rbAdd = (a, b, k) => { const o = Object.assign({}, a); for (const n in b) if (typeof b[n] === 'number') o[n] = (o[n] || 0) + b[n] * (k === undefined ? 1 : k); return o; };
// poses ------------------------------------------------------------------------------------------------------------
// walk: ph = distance walked / (s * STRIDE) * 2 PI keeps the feet from sliding.
// The feet are planted: while a foot is on the ground it moves back exactly as fast as the body moves forward (no sliding), the other foot lifts and swings through.
// Each leg is solved with two-bone IK (thigh 1.0, shin 0.78, ankle 0.22 above the sole), so the knees bend for real.
function rbLegIK(dz, dy) { const L1 = 1.0, L2 = 0.78; let D = Math.hypot(dz, dy); D = clamp(D, 0.5, L1 + L2 - 0.004); const k = Math.PI - Math.acos(clamp((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2), -1, 1));
  const l = Math.atan2(dz, -dy) + Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)); return [l, k]; }
function rbWalk(ph, amp) { amp = amp === undefined ? 1 : amp; const Ls = STRIDE / 2 * amp, TAU = Math.PI * 2, c = Math.cos(ph), sn = Math.sin(ph); const hipH = 1.82 + 0.06 * sn * sn + (1 - amp) * 0.12; const P = { hipY: hipH - 2, noGround: 1 };
  for (const [A, off] of [['L', 0], ['R', Math.PI]]) { const f = (((ph + off) % TAU) + TAU) % TAU; let fz, fy, toe = 0;
    if (f < Math.PI) { fz = Ls / 2 - Ls * f / Math.PI; fy = 0; } else { const u = (f - Math.PI) / Math.PI, e = u * u * (3 - 2 * u); fz = -Ls / 2 + Ls * e; fy = 0.34 * amp * Math.sin(Math.PI * u) * (1 - 0.25 * u); toe = 0.5 * amp * Math.sin(TAU * u) * (1 - 0.3 * u); }
    const [l, k] = rbLegIK(fz, fy + 0.22 - hipH); P['leg' + A] = l; P['knee' + A] = k; P['foot' + A] = k - l - toe; }
  return Object.assign(P, { armR: 0.48 * amp * c, armL: -0.48 * amp * c, elbR: 0.2 + 0.32 * amp * Math.max(0, c), elbL: 0.2 + 0.32 * amp * Math.max(0, -c), armLz: 0.02, armRz: 0.02,
    hipYaw: 0.07 * amp * c, torsoYaw: -0.08 * amp * c, torsoPitch: 0.04 * amp, lean: 0.022 * amp * sn, torsoRoll: -0.02 * amp * sn, headYaw: 0.06 * amp * c, headRoll: -0.012 * amp * sn, headPitch: -0.02 }); }
function rbRun(ph) { const sL = Math.sin(ph), cL = Math.cos(ph);
  return { legL: sL * 0.95, legR: -sL * 0.95, kneeL: 0.25 + 1.35 * Math.max(0, cL), kneeR: 0.25 + 1.35 * Math.max(0, -cL), armL: -sL * 1.0, armR: sL * 1.0, elbL: 1.35, elbR: 1.35, torsoYaw: -sL * 0.14, torsoPitch: 0.24, headPitch: 0.12, hipYaw: sL * 0.1, bob: Math.abs(cL) * 0.16 }; }
const RB_POSE = {
  stand: { elbL: 0.1, elbR: 0.1, armLz: 0.03, armRz: 0.03 },
  sit: { legL: 1.5, legR: 1.5, kneeL: 1.5, kneeR: 1.5, hipY: -1.0, noGround: 1, torsoPitch: 0.04, armL: 0.5, armR: 0.5, elbL: 0.7, elbR: 0.7 },
  crouch: { legL: 1.25, legR: 0.35, kneeL: 2.2, kneeR: 1.75, torsoPitch: 0.28, armL: 0.7, armR: 0.5, elbL: 0.6, elbR: 0.5, headPitch: 0.1 },
  wave: { armR: 2.75, armRz: 0.35, elbR: 0.55, armL: 0.05, elbL: 0.12, headRoll: -0.06 },
  point: { armR: 1.5, elbR: 0.05, armRz: 0.05, torsoYaw: -0.12 },
  think: { armR: 0.75, elbR: 2.25, armRz: -0.2, armL: 0.2, elbL: 1.5, armLz: -0.5, headRoll: 0.08, headPitch: 0.05 },
  shock: { armL: 0.6, armR: 0.6, armLz: 0.55, armRz: 0.55, elbL: 1.3, elbR: 1.3, torsoPitch: -0.12, headPitch: 0.1, legLz: 0.08, legRz: 0.08 },
  hips: { armL: -0.15, armR: -0.15, armLz: 0.5, armRz: 0.5, elbL: 1.5, elbR: 1.5 },
  cross: { armL: 0.55, armR: 0.6, armLz: -0.38, armRz: -0.38, elbL: 1.75, elbR: 1.7 },
  bow: { hipPitch: 0.62, legL: 0.62, legR: 0.62, headPitch: -0.2, armL: 0.5, armR: 0.5, elbL: 0.1, elbR: 0.1 },
  carry: { armR: 0.12, elbR: 0.1, armL: 0.0, elbL: 0.15 } };
// keyframes: keys = [[t, poseName | pose object, easeSeconds], ...] -> blended pose at time T
function rbKeys(T, keys) { let cur = typeof keys[0][1] === 'string' ? RB_POSE[keys[0][1]] : keys[0][1];
  for (let i = 1; i < keys.length; i++) { const [t, p, d] = keys[i]; if (T < t) break; const q = typeof p === 'string' ? RB_POSE[p] : p, x = (T - t) / (d || 0.35), e = x >= 1 ? 1 : x * x * (3 - 2 * x); cur = rbMix(cur, q, e); }
  return cur; }
// the rig -----------------------------------------------------------------------------------------------------------
// c: { p: [x, y, z] feet, yaw, look (see rbx_base.js), pose, s, T (adds breathing, sway, blinking), face, lookAt: [x, y, z] world point for the head, talk: 0..1 mouth open, hold: fn(handMatrixR, handMatrixL) }
function rbChar(c) { const L = c.look, s = c.s || RB_S, T = c.T; let P = Object.assign({}, c.pose || RB_POSE.stand); const sd = c.p[0] * 13.7 + c.p[2] * 7.3 + (L.seed || 0);
  let face = c.face || L.face;
  if (T !== undefined) { const br = Math.sin(T * 1.9 + sd); P.torsoPitch = (P.torsoPitch || 0) + br * 0.012; P.armLz = (P.armLz || 0) + br * 0.012; P.armRz = (P.armRz || 0) + br * 0.012; P.armL = (P.armL || 0) + Math.sin(T * 1.3 + sd) * 0.025; P.armR = (P.armR || 0) - Math.sin(T * 1.3 + sd + 0.7) * 0.025;
    P.lean = (P.lean || 0) + Math.sin(T * 0.7 + sd * 1.3) * 0.012; P.headYaw = (P.headYaw || 0) + Math.sin(T * 0.83 + sd * 2) * 0.045 + Math.sin(T * 0.31 + sd) * 0.035; P.headRoll = (P.headRoll || 0) + Math.sin(T * 0.6 + sd) * 0.018; P.headPitch = (P.headPitch || 0) + Math.sin(T * 0.9 + sd * 0.5) * 0.015;
    if (/^npc_(smile|kid|stern|wow)$/.test(face)) { const per = 2.4 + (Math.abs(sd) % 1.9); if (((T + sd * 0.37) % per + per) % per < 0.11) face += '_b'; }
    if (face === 'face_sleepy' && (((T + sd * 0.21) % 3.1) + 3.1) % 3.1 < 0.12) face = 'face_sleepy2'; }
  // keep the lower foot on the ground
  const fy = (l, k) => 2 - Math.cos(l || 0) - 0.8 * Math.cos((k || 0) - (l || 0)) - 0.2; const hpch = P.hipPitch || 0, ground = P.noGround ? 0 : -Math.min(fy((P.legL || 0) - hpch, P.kneeL), fy((P.legR || 0) - hpch, P.kneeR));
  const root = M.mm(M.T(c.p[0], c.p[1], c.p[2]), M.RY(c.yaw || 0), M.RX(P.tip || 0), M.RZ(P.lean || 0), M.S(s));
  const pel = M.mm(root, M.T(0, 2 + (P.hipY || 0) + ground + (P.bob || 0), 0), M.RY(P.hipYaw || 0), M.RX(P.hipPitch || 0));
  const wst = M.mm(pel, M.T(0, 0.4, 0), M.RX(P.torsoPitch || 0), M.RZ(P.torsoRoll || 0), M.RY((P.torsoYaw || 0) - (P.hipYaw || 0)));
  const o = { mesh: 'rbox', spec: PLASTIC }, sk = L.skin, sh = L.shirtTex ? C.white : L.shirt, so = L.shirtTex ? { mesh: 'rbox', spec: PLASTIC, tex: TX[L.shirtTex], texMode: 1 } : o;
  const pants = L.pants, po = { mesh: 'rbox', spec: L.gloss || PLASTIC };
  // torso: lower (hips) + upper
  put(M.mm(pel, M.T(0, 0.2, 0), M.S(2, 0.42, 1)), L.robe ? L.shirt : pants, po); if (!L.robe) put(M.mm(pel, M.T(0, 0.37, 0), M.S(2.03, 0.12, 1.03)), L.belt || [0.05, 0.05, 0.06], o);
  put(M.mm(wst, M.T(0, 0.8, 0), M.S(2, 1.62, 1)), sh, so);
  if (L.frontTex) put(M.mm(wst, M.T(0, 0.8, 0.508), M.S(1.9, 1.56, 1)), C.white, { mesh: 'quad', tex: TX[L.frontTex], noShadow: 1 });
  if (L.pack) put(M.mm(wst, M.T(0, 0.85, -0.72), M.S(1.5, 1.4, 0.5)), L.pack, { mesh: 'soft', spec: 0.1 });
  // arms
  const hands = [];
  for (const sg of [-1, 1]) { const A = sg < 0 ? 'L' : 'R', long = L.sleeves === 'long';
    const shd = M.mm(wst, M.T(sg * 1.5, 1.55, 0), M.RZ(sg * (0.05 + (P['arm' + A + 'z'] || 0))), M.RX(-(P['arm' + A] || 0)), M.RY(sg * (P['arm' + A + 'y'] || 0)));
    put(M.mm(shd, M.T(0, -0.43, 0), M.S(1, 1.02, 1)), L.shirtTex ? sh : L.shirt, L.shirtTex ? so : o);
    const elb = M.mm(shd, M.T(0, -0.93, 0), M.RX(-(P['elb' + A] || 0)));
    put(M.mm(elb, M.RZ(Math.PI / 2), M.S(0.95, 0.95, 0.95)), long ? L.shirt : sk, { mesh: 'cyl', spec: PLASTIC });
    put(M.mm(elb, M.T(0, -0.42, 0), M.S(0.96, 0.86, 0.96)), long ? L.shirt : sk, o);
    const hand = M.mm(elb, M.T(0, -0.96, 0)); put(M.mm(hand, M.S(0.9, 0.3, 0.9)), sk, o); hands.push(hand); }
  // legs
  for (const sg of [-1, 1]) { const A = sg < 0 ? 'L' : 'R';
    const hip = M.mm(pel, M.T(sg * 0.5, 0, 0), M.RZ(sg * (P['leg' + A + 'z'] || 0)), M.RX(-(P['leg' + A] || 0)));
    put(M.mm(hip, M.T(0, -0.48, 0), M.S(1, 1.04, 1)), pants, po);
    const kn = M.mm(hip, M.T(0, -1.0, 0), M.RX(P['knee' + A] || 0));
    put(M.mm(kn, M.RZ(Math.PI / 2), M.S(0.96, 0.96, 0.96)), pants, { mesh: 'cyl', spec: L.gloss || PLASTIC });
    put(M.mm(kn, M.T(0, -0.36, 0), M.S(0.97, 0.74, 0.97)), pants, po);
    const an = M.mm(kn, M.T(0, -0.78, 0), M.RX(-(P['foot' + A] || 0)));
    put(M.mm(an, M.T(0, -0.06, 0.08), M.S(1.04, 0.24, 1.2)), L.shoe, { mesh: 'rbox', spec: 0.45 }); put(M.mm(an, M.T(0, -0.185, 0.08), M.S(1.06, 0.07, 1.22)), L.sole || L.shoe, o); }
  if (L.robe) { const sw = ((P.legL || 0) - (P.legR || 0)) * 0.12; put(M.mm(pel, M.T(0, -0.72, 0.02), M.RX(-((P.legL || 0) + (P.legR || 0)) * 0.25), M.RY(sw), M.S(2.02, 1.7, 1.08)), L.shirt, { mesh: 'rbox', spec: 0.08 }); }
  // head
  let hy = P.headYaw || 0, hp = P.headPitch || 0;
  if (c.lookAt) { const nk = M.pt(wst, [0, 2.1, 0]); const d = V.sub(c.lookAt, nk); const wy = Math.atan2(d[0], d[2]) - (c.yaw || 0) - (P.torsoYaw || 0); const w = Math.atan2(Math.sin(wy), Math.cos(wy)); const k = c.lookK === undefined ? 1 : c.lookK;
    hy += clamp(w, -1.15, 1.15) * k; hp += clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -0.6, 0.6) * k; }
  const hm = M.mm(wst, M.T(0, 1.6, 0), M.RY(hy), M.RX(-hp), M.RZ(P.headRoll || 0), M.T(0, 0.585, 0), M.S(1.3, 1.17, 1.24));
  put(M.mm(wst, M.T(0, 1.62, 0), M.S(0.62, 0.3, 0.62)), sk, { mesh: 'cyl', spec: PLASTIC });
  put(hm, sk, { mesh: 'bhead', spec: PLASTIC });
  if (face) put(M.mm(hm, M.T(0, 0, 0.503), M.S(0.94, 0.94, 1)), C.white, { mesh: 'quad', tex: TX[face], noShadow: 1 });
  if (L.hair) hair(hm, L, 0, s);
  if (L.hat) rbHat(hm, L);
  if (c.hold) c.hold(hands[1], hands[0]);
  return { root, pel, wst, hm, handR: hands[1], handL: hands[0], headPos: M.pt(hm, [0, 0, 0]) }; }
// hats sit on the head (head space: unit box, +y up, +z face)
function rbHat(hm, L) { const col = L.hatCol || [0.12, 0.12, 0.14], band = L.bandCol || [0.05, 0.05, 0.06];
  if (L.hat === 'fedora') { put(M.mm(hm, M.T(0, 0.5, 0), M.S(1.55, 0.06, 1.6)), col, { mesh: 'cyl', spec: 0.1 }); put(M.mm(hm, M.T(0, 0.72, 0), M.S(0.98, 0.42, 1.02)), col, { mesh: 'cyl', spec: 0.1 }); put(M.mm(hm, M.T(0, 0.57, 0), M.S(1.0, 0.1, 1.04)), band, { mesh: 'cyl' }); }
  if (L.hat === 'cap') { put(M.mm(hm, M.T(0, 0.52, -0.02), M.S(1.06, 0.3, 1.06)), col, { mesh: 'soft' }); put(M.mm(hm, M.T(0, 0.42, 0.62), M.RX(0.12), M.S(0.9, 0.06, 0.5)), col, { mesh: 'soft' }); }
  if (L.hat === 'beanie') { put(M.mm(hm, M.T(0, 0.44, 0), M.S(1.08, 0.5, 1.08)), col, { mesh: 'ball', spec: 0.02 }); put(M.mm(hm, M.T(0, 0.28, 0), M.S(1.12, 0.16, 1.12)), band, { mesh: 'soft', spec: 0.02 }); } }
// helper: a character walking from a to b between t0 and t1 (eased at both ends), returns { p, yaw, pose, moving }
function rbWalkTo(T, a, b, t0, t1, o) { o = o || {}; const s = o.s || RB_S, x = sat((T - t0) / (t1 - t0)), kk = o.linear ? x : smoothEnds(x);
  const dx = b[0] - a[0], dz = b[1] - a[1], dist = Math.hypot(dx, dz), p = [a[0] + dx * kk, 0, a[1] + dz * kk];
  const amp = o.linear ? 1 : sat(Math.min(x, 1 - x) / 0.14), moving = x > 0 && x < 1, ph = dist * kk / (s * STRIDE) * Math.PI * 2 + (o.ph || 0);
  return { p, yaw: Math.atan2(dx, dz), pose: moving ? rbMix(RB_POSE.stand, rbWalk(ph, 1), 0.2 + 0.8 * amp) : RB_POSE.stand, moving, ph }; }
function smoothEnds(x) { const a = 0.14; if (x <= 0) return 0; if (x >= 1) return 1; const v = 1 / (1 - a); return x < a ? v * x * x / (2 * a) : x > 1 - a ? 1 - v * (1 - x) * (1 - x) / (2 * a) : v * (x - a / 2); }
