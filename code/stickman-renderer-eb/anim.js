// Movement toolkit for the 2D cast.  Everything here is a pure function of time: a frame can be rendered alone and in any order.
//   POSES            named poses (numbers only, so any two can be blended)
//   act(T, keys)     pose-to-pose acting: [[time, pose, opts], ...] -> pose at T, with anticipation, overshoot, settle and a squash "pop" on every change
//   alive(P, T, ..)  keeps a held pose alive: breathing, slow head drift, weight shift
//   blinkAt, talkMouth, bounceAt, walkPath, lookYaw     the small parts
//   perform(ch, T, cam, o)   does all of it for one character and draws it (3D shadow proxies + the 2D figure). This is the one shots normally call.
// Loaded after stick2d.js.
'use strict';
let ANIM_FPS = 30;                                   // SMOOTH MODE (since the Balete Drive video): poses move on every frame. 15 = the old stepped look ("on twos"), which juddered under a moving camera
const stepT = (T, fps) => Math.floor(T * (fps || ANIM_FPS) + 1e-6) / (fps || ANIM_FPS);
const _h1 = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };                      // hash -> 0..1
const _wob = (t, a) => Math.sin(t + a * 6.1) * 0.6 + Math.sin(t * 2.31 + a * 13.7) * 0.4;                                  // slow wobble -1..1
const _wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

// ------------------------------------------------------------------ poses
// lean (forward +), side (roll), twist (body yaw), hy / hp / hr (head yaw, pitch (down +), roll), dy (hip up, metres), sq (stretch of the whole figure, 1 = none),
// aL / aR: hand position from its shoulder in arm lengths [out to the side, up, forward]; eL / eR: which way the arm bows [out, up, forward]; stance: feet apart (1 = normal);
// face: face name or object; wag: the raised hand waves.   L / R = screen-left / screen-right arm when the figure faces the camera.
const POSE0 = { lean: 0, side: 0, twist: 0, hy: 0, hp: 0, hr: 0, dy: 0, sq: 1, aL: [0.2, -0.9, 0.06], aR: [0.2, -0.9, 0.06], eL: [1, 0, -0.5], eR: [1, 0, -0.5], stance: 1, wag: 0 };
const POSES = {
  idle: {},
  relaxed: { aL: [0.15, -0.92, 0.04], aR: [0.25, -0.87, 0.09], side: 0.03, hr: 0.05 },
  akimbo: { aL: [0.08, -0.62, 0.07], aR: [0.08, -0.62, 0.07], eL: [1, 0.15, -0.6], eR: [1, 0.15, -0.6] },
  hipR: { aR: [0.08, -0.62, 0.07], eR: [1, 0.15, -0.6], side: -0.04, hr: 0.06 },
  wave: { aR: [0.62, 0.64, 0.12], eR: [1, -0.7, 0], side: -0.05, hr: -0.09, wag: 1 },
  point: { aR: [0.97, 0.1, 0.18], eR: [0, -1, 0], twist: 0.18, lean: 0.05 },
  pointUp: { aR: [0.28, 0.93, 0.16], eR: [1, -0.3, 0], hr: -0.05 },
  shrug: { aL: [0.62, -0.12, 0.12], aR: [0.62, -0.12, 0.12], eL: [0.2, -1, 0], eR: [0.2, -1, 0], dy: 0.012, hr: 0.1 },
  think: { aR: [-0.22, 0.27, 0.46], eR: [0.7, -1, 0.3], aL: [-0.1, -0.5, 0.2], eL: [1, 0, 0.2], hr: 0.1, hp: 0.04 },
  explain: { aR: [0.5, -0.02, 0.4], eR: [0.6, -1, 0], aL: [0.24, -0.78, 0.14], lean: 0.04 },
  explain2: { aL: [0.5, 0.02, 0.4], aR: [0.5, 0.02, 0.4], eL: [0.6, -1, 0], eR: [0.6, -1, 0], lean: 0.05 },
  cheer: { aL: [0.45, 0.88, 0.05], aR: [0.45, 0.88, 0.05], eL: [1, 0, 0], eR: [1, 0, 0], sq: 1.05, lean: -0.05 },
  surprised: { aL: [0.8, 0.22, 0.1], aR: [0.8, 0.22, 0.1], eL: [0.2, -1, 0], eR: [0.2, -1, 0], lean: -0.14, sq: 1.07, hp: -0.08, stance: 1.5 },
  laugh: { aL: [0.0, -0.42, 0.34], aR: [0.52, -0.5, 0.1], eL: [1, 0, 0.2], eR: [1, 0.2, -0.3], lean: -0.17, hp: -0.24 },
  clasp: { aL: [-0.24, -0.5, 0.3], aR: [-0.24, -0.5, 0.3], eL: [1, 0, 0.2], eR: [1, 0, 0.2] },
  behind: { aL: [-0.06, -0.6, -0.3], aR: [-0.06, -0.6, -0.3], eL: [1, 0, -0.2], eR: [1, 0, -0.2], lean: -0.03 },
  proud: { aL: [0.08, -0.62, 0.07], eL: [1, 0.15, -0.6], aR: [0.46, 0.42, 0.06], eR: [1, -0.4, 0], lean: -0.05 },
  sad: { lean: 0.12, hp: 0.3, aL: [0.12, -0.95, 0.02], aR: [0.12, -0.95, 0.02], sq: 0.97 },
  fear: { aL: [0.1, 0.2, 0.42], aR: [0.1, 0.2, 0.42], eL: [1, -0.6, 0], eR: [1, -0.6, 0], lean: -0.1, sq: 0.95, stance: 0.7 },
  crouch: { sq: 0.86, lean: 0.12 } };
// the same pose with left and right swapped
function flipPose(p) { p = poseOf(p); const q = Object.assign({}, p, { aL: p.aR, aR: p.aL, eL: p.eR, eR: p.eL, side: -p.side, twist: -p.twist, hy: -p.hy, hr: -p.hr }); return q; }
function poseOf(p, extra) { let q = typeof p === 'string' ? POSES[p] : p; if (!q) throw new Error('pose ' + p); q = Object.assign({}, POSE0, q); if (extra) for (const k in extra) if (k in POSE0 || k === 'face') q[k] = extra[k]; return q; }
function poseMix(A, B, k) { const o = {}; for (const key in POSE0) { const a = A[key], b = B[key]; o[key] = Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k; } return o; }
// 0 -> 1 like a soft spring: starts with zero speed (no jerk), passes the target by about 3 % and settles. dur 0.2 = 90 % after 0.2 s, at rest after about 0.45 s
const _SZ = 0.75, _SQ = Math.sqrt(1 - _SZ * _SZ);
const snapK = (tau, dur) => { if (tau <= 0) return 0; const wn = 2.8 / dur, wd = wn * _SQ; return 1 - Math.exp(-_SZ * wn * tau) * (Math.cos(wd * tau) + _SZ / _SQ * Math.sin(wd * tau)); };
// keys: [[t, pose, { dur, pop, ant, face, ...pose overrides }], ...] sorted by time (a pose is a name, an object, or flipPose(...)).  Returns the pose at T (+ .face, .since).
// dur: length of the change (default 0.2 s: one in-between, overshoot, settle).  pop: squash-and-stretch on the hit (default 0.06).  ant: anticipation just before the change (default 0.1).
function act(T, keys) { if (typeof keys === 'string' || !Array.isArray(keys)) keys = [[-1e9, keys || 'idle']]; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= T) i++;
  const cur = keys[i], prev = keys[Math.max(0, i - 1)], next = keys[i + 1], co = cur[2] || {}; const P1 = poseOf(cur[1], co), P0 = i > 0 ? poseOf(prev[1], prev[2]) : P1, tau = T - cur[0];
  let P = poseMix(P0, P1, i > 0 && tau >= 0 ? snapK(tau, co.dur || 0.2) : 1);
  if (next) { const no = next[2] || {}, ta = next[0] - T, ant = no.ant !== undefined ? no.ant : 0.04, AW = 0.22; if (ta > 0 && ta < AW && ant) { const sn = Math.sin(Math.PI * (1 - ta / AW)); P = poseMix(P, poseOf(next[1], no), -ant * sn * sn); } }
  const pop = i > 0 ? (co.pop !== undefined ? co.pop : 0.03) : 0; if (pop && tau >= 0 && tau < 0.5) { const x = tau / 0.5, sn = Math.sin(Math.PI * x); P.sq *= 1 + pop * 0.6 * sn * sn * (1 - x); }   // one soft stretch, no vibration
  P.face = P1.face || null; P.since = tau; P.key = i; return P; }
// life in a held pose. amt 0..1
function alive(P, T, seed, amt) { amt = amt === undefined ? 1 : amt; const b = Math.sin(T * 2.4 + seed * 1.7); P.sq *= 1 + 0.014 * b * amt; P.hr += 0.045 * _wob(T * 0.55, seed) * amt; P.hy += 0.07 * _wob(T * 0.37, seed + 0.31) * amt; P.hp += 0.03 * _wob(T * 0.47, seed + 0.67) * amt;
  P.side += 0.014 * _wob(T * 0.29, seed + 0.11) * amt; P.lean += 0.012 * _wob(T * 0.33, seed + 0.43) * amt; const s = 0.018 * amt; P.aL = [P.aL[0] + s * _wob(T * 0.6, seed + 0.5), P.aL[1] + 0.012 * b * amt, P.aL[2] + s * _wob(T * 0.5, seed + 0.9)]; P.aR = [P.aR[0] + s * _wob(T * 0.55, seed + 0.2), P.aR[1] + 0.012 * b * amt, P.aR[2] + s * _wob(T * 0.45, seed + 0.7)]; return P; }
// automatic blinks: about one every 3 s, 2-3 frames long, different for every seed
function blinkAt(T, seed) { const u = T / 0.42 + seed * 0.37, slot = Math.floor(u); return _h1(slot * 1.31 + seed * 9.7) < 0.15 && u - slot < 0.26; }
// mouth shape while talking. spans: [[t0, t1], ...] when the character speaks.  The shape changes every 2-3 frames and never repeats twice in a row.
// loud (optional): { fps, v: [0..1, ...], gate } loudness of the voice; quiet moments close the mouth, loud ones open it wide.  Returns 'ta'|'tb'|'tc'|'td'|'te' or null (not talking).
function talkMouth(T, spans, loud) { if (!spans) return null; for (const [a, b] of spans) if (T >= a && T < b) { const fr = Math.floor((T - a) * 30 + 1e-4); let i = 0, acc = 0;
    for (;;) { const len = 3 + (_h1(i * 7.3 + a * 3.1) > 0.6 ? 1 : 0); if (fr < acc + len) break; acc += len; i++; }
    const lv = loud ? (loud.v[Math.floor(T * loud.fps)] || 0) : -1; if (lv >= 0 && lv < (loud.gate || 0.08)) return 'tc';
    let k = Math.floor(_h1(i * 3.7 + a * 1.9) * 4); const kp = Math.floor(_h1((i - 1) * 3.7 + a * 1.9) * 4); if (k === kp) k = (k + 1) % 4;
    if (lv > 0.6) return i % 2 ? 'tb' : 'ta'; return (i % 3) === 2 ? 'tc' : ['tb', 'ta', 'te', 'td'][k]; }
  return null; }
const talking = (T, spans) => !!spans && spans.some(([a, b]) => T >= a && T < b);
// 0..1, fades in and out over 0.18 s around each span: drives the gentle head movement while speaking
function talkAmt(T, spans) { let a = 0; if (spans) for (const [s, e] of spans) a = Math.max(a, smooth((T - s + 0.06) / 0.18) * smooth((e + 0.1 - T) / 0.18)); return a; }
// a little hop for emphasis: crouch, stretch up, land with a squash, settle. Returns { dy, sq }.  amp about 0.06 (small) .. 0.14 (big)
function bounceAt(T, t0, amp) { const tau = T - t0; amp = amp === undefined ? 0.05 : amp; if (tau <= 0 || tau >= 0.9) return { dy: 0, sq: 1 };
  const w = Math.sin(2 * Math.PI * tau / 0.62) * Math.exp(-tau / 0.24) * smooth(tau / 0.1) * smooth((0.9 - tau) / 0.25); return { sq: 1 - amp * 1.7 * w, dy: 0 }; }   // a soft dip, a small stretch, rest (no hop off the ground)
// head yaw (relative to a body facing bodyYaw) that looks from `from` at the world point `to`, limited to what a neck can do
function lookYaw(from, bodyYaw, to, lim) { return clamp(_wrap(Math.atan2(to[0] - from[0], to[2] - from[2]) - bodyYaw), -(lim || 1.3), lim || 1.3); }
// walk between two ground points. w: { from: [x, z], to: [x, z], t0, t1 (or speed in m/s), stride (length of one step, default 0.44) }
// T moves the body (smooth), Tq steps the limbs (stepped time).  Scissor legs with planted feet, body bob, opposite arm swing.
// Returns { x, z, yaw, amt (0 standing .. 1 walking), feet: [{ off: along the path from the hip, lift }, same for R], dy, swing }
function walkPath(T, Tq, w) { const dx = w.to[0] - w.from[0], dz = w.to[1] - w.from[1], D = Math.hypot(dx, dz) || 1e-6, t1 = w.t1 !== undefined ? w.t1 : w.t0 + D / (w.speed || 1), stride = w.stride || 0.44;
  const prog = t => { const u = clamp((t - w.t0) / (t1 - w.t0), 0, 1), a = w.easeIn === undefined ? 0.12 : w.easeIn, b = 0.18, v = 1 / (1 - a / 2 - b / 2); return u < a ? v * u * u / (2 * a) : u <= 1 - b ? v * (u - a / 2) : 1 - v * (1 - u) * (1 - u) / (2 * b); };
  const d = D * prog(T), dq = D * prog(Tq), ph = dq / stride, n = Math.floor(ph), f = ph - n, A = smooth(dq / (0.5 * stride)) * smooth((D - dq) / (0.5 * stride));
  const st = { off: (0.5 - f) * stride * A, lift: 0 }, sw = { off: (f - 0.5) * stride * A, lift: 0.085 * Math.sin(Math.PI * f) * A }, even = n % 2 === 0;
  return { x: w.from[0] + dx / D * d, z: w.from[1] + dz / D * d, yaw: Math.atan2(dx, dz), amt: A, feet: even ? [st, sw] : [sw, st], dy: A * (-0.072 + 0.062 * Math.sin(Math.PI * f)), swing: (even ? 1 : -1) * (1 - 2 * f) * A, done: T >= t1 }; }

// ------------------------------------------------------------------ one call per character per frame
// ch: a character from CAST (cast.js).  o: {
//   at: [x, z] or [x, y, z]   where the feet are          yaw: which way the body faces (0 = toward +z; the camera usually sits at +z)
//   keys: pose name, or [[t, pose, opts], ...]            (see act)
//   face: base face when the pose gives none (default the character's own)
//   talk: [[t0, t1], ...], loud                           (see talkMouth)  - mouth shapes, small head nods and brow lifts while speaking
//   look: [x, y, z] or [[t, point or null], ...]          head turns to look at a world point (null = straight ahead); the turn leads with a quick snap
//   walk: { from, to, t0, t1 | speed, stride }            replaces `at`; the body faces along the path while walking and turns to `yaw` when it stops
//   bounce: [t, ...], bounceAmp                           emphasis hops
//   sit: { h, fwd }                                       sits with the hips h above the ground and the feet fwd in front (default 0.28); short legs dangle
//   handL / handR: [x, y, z]                              world point a hand must reach (to hold, push or pull a prop); overrides the pose for that arm
//   life: 0..1 idle life (default 1)    fps: pose stepping (default ANIM_FPS)    cheat: max angle of the head away from the camera (default 0.66; 9 = off, for true profiles and back views)
//   noBlink, noDraw (joints only)  }
// Returns the joints (J.head, J.armL / armR = hands, J.face = the face drawn, J.root = [x, y, z]).
function solveChar(ch, Tq, T, cam, o) { const seed = ch.seed || 1, s = ch.s || 1, K = ch.k || {}; let P = act(Tq, o.keys || 'idle'); const face0 = P.face || o.face || ch.face || 'neutral';
  let x, z, yaw = o.yaw || 0, y0 = 0; if (o.at) { x = o.at[0]; if (o.at.length > 2) { y0 = o.at[1]; z = o.at[2]; } else z = o.at[1]; }
  let wk = null; if (o.walk) { wk = walkPath(T, Tq, o.walk); x = wk.x; z = wk.z; const rest = o.yaw !== undefined ? o.yaw : wk.yaw; yaw = wk.yaw + _wrap(rest - wk.yaw) * (1 - smooth(wk.amt * 1.6)); }
  const wa = wk ? wk.amt : 0; alive(P, Tq, seed, (o.life === undefined ? 1 : o.life) * (1 - 0.6 * wa));
  if (P.wag) { const g = Math.sin(Tq * 10.5) * 0.12 * P.wag; P.aR = [P.aR[0] + g, P.aR[1] - Math.abs(g) * 0.25, P.aR[2]]; P.hr += g * 0.12; }
  let dy = P.dy, sq = P.sq; for (const t of (o.bounce || [])) { const b = bounceAt(Tq, t, o.bounceAmp); dy += b.dy; sq *= b.sq; }
  // talking: mouth shape + a nod on every new shape
  let face = Object.assign({}, faceOf(face0)); const m = talkMouth(T, o.talk, o.loud); if (m) face.mouth = m; { const ta = talkAmt(T, o.talk); if (ta > 0) { const g = Math.sin(T * 5.3 + seed * 2.1) * 0.6 + Math.sin(T * 8.7 + seed * 4.3) * 0.4; P.hp += 0.024 * g * ta; P.hr += 0.014 * Math.sin(T * 3.9 + seed) * ta; if (face.brow) face.brow = [face.brow[0], face.brow[1] + (2.5 + 2 * g) * ta]; } }
  if (!o.noBlink && blinkAt(Tq, seed) && (face.eye === undefined || face.eye === 'dot' || face.eye === 'half' || face.eye === 'wide')) face.eye = 'blink';
  // looking at something
  const camYaw = Math.atan2(cam.eye[0] - x, cam.eye[2] - z); let lk = 0;
  if (o.look) { const keys = Array.isArray(o.look[0]) || o.look[0] === null ? o.look : (o.look.length === 2 && (Array.isArray(o.look[1]) || o.look[1] === null)) ? [o.look] : [[-1e9, o.look]]; let i = 0; while (i + 1 < keys.length && keys[i + 1][0] <= Tq) i++; const ya = p => p ? lookYaw([x, 0, z], yaw + P.twist, p) : 0;
    const a1 = ya(keys[i][1]), a0 = i > 0 ? ya(keys[i - 1][1]) : a1; lk = a0 + (a1 - a0) * (i > 0 ? snapK(Tq - keys[i][0], 0.24) : 1); P.hy += lk; P.twist += lk * 0.22; P.hy -= lk * 0.22; if (keys[i][1]) face.lx = clamp((face.lx || 0) + lk * 40, -60, 60); }
  if (wk) { P.lean += 0.07 * wa; P.twist += clamp(_wrap(camYaw - yaw), -0.45, 0.45) * wa; P.aL = [P.aL[0], P.aL[1] + 0.06 * wa, P.aL[2] - 0.36 * wk.swing]; P.aR = [P.aR[0], P.aR[1] + 0.06 * wa, P.aR[2] + 0.36 * wk.swing]; dy += wk.dy; P.hr += 0.03 * wk.swing; }
  // cheat: never let the face turn fully into profile unless the figure really looks away from the camera
  const cheat = o.cheat === undefined ? 0.66 : o.cheat; { const off = _wrap(yaw + P.twist + P.hy - camYaw); if (Math.abs(off) > cheat && Math.abs(off) < 2.3) P.hy = clamp(P.hy + Math.sign(off) * cheat - off, -1.4, 1.4); }
  // skeleton pose
  const AR = SK.ARM * (K.arm || 1), TH = SK.TH * (K.th || 1), TW = SK.TW * (K.tw || 1), shY = TH * 0.76, legL = SK.LEG * (K.leg || 1) * s, hipJ = 0.035 * s, sit = o.sit || null, hipY = sit ? sit.h + dy * s : (legL * 0.985 - hipJ) * sq + dy * s, reach = legL * Math.max(1, sq) * 0.985;
  const arm = (sd, a, e) => ({ t: [sd * (TW * 0.46 + a[0] * AR), shY + a[1] * AR, a[2] * AR], h: [sd * e[0], e[1], e[2]] });
  const cy = Math.cos(yaw), sy = Math.sin(yaw), fwd = [sy, 0, cy], rt = [cy, 0, -sy], lift = sit ? 0 : Math.max(0, hipY + hipJ * sq - reach);
  const foot = (sd, i) => { const st = SK.STANCE * P.stance * s * (K.tw || 1), f = wk ? wk.feet[i] : { off: 0, lift: 0 }; if (sit) { const fw = sit.fwd === undefined ? 0.28 : sit.fwd; return { t: [x + rt[0] * sd * st + fwd[0] * fw, y0, z + rt[2] * sd * st + fwd[2] * fw], w: 1, h: [sd * 0.15, 0.8, 1], f: [sd * 0.12, 0, 1] }; } return { t: [x + rt[0] * sd * st + fwd[0] * f.off, y0 + lift + f.lift * s, z + rt[2] * sd * st + fwd[2] * f.off], w: 1, h: [sd * (0.3 + clamp((1 - sq) * 8, 0, 0.7)), 0, 1], f: wa > 0.3 ? [0, 0, 1] : [sd * 0.18, 0, 1] }; };
  const pose = { twist: P.twist, lean: P.lean, side: P.side, headYaw: P.hy, headPitch: P.hp, headRoll: P.hr, armL: arm(-1, P.aL, P.eL), armR: arm(1, P.aR, P.eR), legL: foot(-1, 0), legR: foot(1, 1) };
  if (o.handL) pose.armL = { t: o.handL, w: 1, h: pose.armL.h }; if (o.handR) pose.armR = { t: o.handR, w: 1, h: pose.armR.h };
  return { M: M.mm(M.T(x, y0 + hipY, z), M.RY(yaw)), pose, sq, face, s, k: K, root: [x, y0, z], yaw }; }
function perform(ch, T, cam, o) { o = o || {}; const fps = o.fps || ANIM_FPS, Tq = stepT(T, fps), S = solveChar(ch, Tq, T, cam, o); const hat = ch.hair && ch.hair.hat;
  const J = stickman({ M: S.M, pose: S.pose, s: S.s, k: S.k, sq: S.sq, flat2d: 1, dry: o.noDraw, brim: hat && hat.type === 'brim' ? (hat.w || 1.58) * 0.5 : 0 });
  // secondary motion: where was the head two frames ago? hair and hat trail toward that
  const S0 = solveChar(ch, Tq - 2 / 30, T - 2 / 30, cam, o), J0 = stickman({ M: S0.M, pose: S0.pose, s: S0.s, k: S0.k, sq: S0.sq, dry: 1 }); const lag = V.mul(V.sub(J0.head, J.head), 0.8);
  J.face = S.face; J.root = S.root; J.yaw = S.yaw; if (!o.noDraw) stick2D(Object.assign({}, ch, { face: S.face, lag }), J, cam); return J; }
