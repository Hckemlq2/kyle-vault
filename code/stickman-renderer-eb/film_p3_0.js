// ANG BABAE SA ISAWAN - PART 3: shared helpers. Crowds (people everywhere), in-shot slow motion, light that changes inside a shot,
// the new light presets, poses for the bouquet, the open tricycle.
'use strict';
// ---------------------------------------------------------------- time
// slow motion INSIDE a shot: speed eases from 1 to k at t1, stays k until t2, eases back to 1 (r = ramp). Characters run on warpT(T); keys after t1 use W(t)
function warpT(T, t1, t2, k, r) { r = r || 0.35; const a = t1 - r; if (T <= a) return T; const sp = t => 1 - (1 - k) * smooth((t - a) / r) * (1 - smooth((t - t2) / r)), e = Math.min(T, t2 + r), n = 48, h = (e - a) / n; let acc = a;
  for (let i = 0; i < n; i++) acc += sp(a + (i + 0.5) * h) * h; return acc + Math.max(0, T - (t2 + r)); }
// ---------------------------------------------------------------- light
// blend two env objects (numbers and colours); sunDir renormalised
function envMix(a, b, k) { const o = {}; for (const key in a) { const x = a[key], y = b[key]; if (typeof x === 'number' && typeof y === 'number') o[key] = x + (y - x) * k; else if (Array.isArray(x) && Array.isArray(y) && x.length === y.length && typeof x[0] === 'number') o[key] = x.map((v, i) => v + (y[i] - v) * k); else o[key] = k < 0.5 || y === undefined ? x : y; }
  for (const key in b) if (!(key in o)) o[key] = b[key]; if (o.sunDir) o.sunDir = V.norm(o.sunDir); return o; }
// his classroom by day: sun through the east windows, cool ceiling lights
const envClass = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: V.norm([0.85, 0.45, 0.2]), sunCol: [1.0, 0.9, 0.72].map(v => v * 3.0), ambTop: [0.34, 0.36, 0.4], ambBot: [0.22, 0.21, 0.19], fogDen: 0.002, lights: L, shadowC: [0, 0, 0], shadowR: 6, shadowSoft: 1.4,
  vol: 0.35, volDen: 0.04, volMax: 9, exposure: 1.05, bloom: 0.55, bloomThr: 1.05, vig: 0.4, ao: 0.95, aoRad: 0.4, focus: 3, aperture: 0.04 }, o || {}));
// the Christmas party: warmer, the parols and the tree glow
const envParty = (L, o) => envClass(L, Object.assign({ sunCol: [1.0, 0.82, 0.6].map(v => v * 2.6), ambTop: [0.3, 0.28, 0.3], ambBot: [0.22, 0.18, 0.15], exposure: 1.12, bloom: 0.85, bloomThr: 0.9, sat: 1.12, hiTint: [1.06, 1.0, 0.93] }, o || {}));
// the mall inside: bright, even, warm
const envMall = (L, o) => E(ENV_J.day(), Object.assign({ sunDir: V.norm([0.3, 0.9, 0.3]), sunCol: [1.0, 0.95, 0.88].map(v => v * 1.6), ambTop: [0.42, 0.41, 0.4], ambBot: [0.3, 0.27, 0.24], fogCol: [0.8, 0.76, 0.7], fogDen: 0.006, lights: L, shadowC: [0, 0, 0], shadowR: 14, shadowSoft: 2,
  vol: 0.1, exposure: 1.0, bloom: 0.8, bloomThr: 1.0, vig: 0.38, ao: 0.9, aoRad: 0.45, sat: 1.1, hiTint: [1.04, 1.0, 0.95], focus: 4, aperture: 0.04 }, o || {}));
// the mall front at dusk: orange sky, the sign and the shop windows lit
const envDusk = (L, o) => E(ENV_J.dusk(), Object.assign({ sunDir: V.norm([-0.8, 0.12, 0.45]), sunCol: [1.0, 0.55, 0.35].map(v => v * 1.6), ambTop: [0.16, 0.15, 0.27], ambBot: [0.09, 0.075, 0.1], lights: L, shadowC: [0, 0, -4], shadowR: 12,
  exposure: 1.45, bloom: 0.9, bloomThr: 0.9, vig: 0.48, focus: 5, aperture: 0.05 }, o || {}));
// her street by day (afternoon, 3 PM)
const envStreetPM = (L, o) => envCampus(L, Object.assign({ sunDir: V.norm([-0.55, 0.55, 0.62]), sunCol: [1.0, 0.86, 0.66].map(v => v * 3.1), shadowC: [-2, 0, -3.5], shadowR: 11, exposure: 0.95, bloom: 0.55, hiTint: [1.05, 1.0, 0.94] }, o || {}));
// ---------------------------------------------------------------- the bouquet in somebody's hands (J from perform)
const BQ = { aL: [-0.06, -0.3, 0.5], aR: [-0.06, -0.3, 0.5], eL: [1, -0.4, 0], eR: [1, -0.4, 0], hp: 0.1 };                // held in front, below the chin
const BQFACE = { aL: [-0.14, -0.16, 0.4], aR: [-0.14, -0.16, 0.4], eL: [1, -0.6, 0.2], eR: [1, -0.6, 0.2], hp: 0.16 };     // hugged to her chest, looking down at it
const BQGIVE = { aL: [0.0, -0.02, 0.8], aR: [0.0, -0.02, 0.8], eL: [1, -0.2, 0], eR: [1, -0.2, 0], lean: 0.08, hp: 0.06 };  // held out to her
const BQSIDE = { aR: [0.14, -0.72, 0.16], eR: [1, 0.2, 0], hp: 0.02 };                                                      // hanging at his side
const HIDE = { aL: [-0.04, -0.62, -0.32], aR: [-0.04, -0.62, -0.32], eL: [1, 0, -0.2], eR: [1, 0, -0.2], lean: -0.03, hp: 0.1 }; // hidden behind his back
const SHOWPH = { aR: [0.0, -0.12, 0.62], eR: [1, -0.4, 0], aL: [0.1, -0.6, 0.25], hp: 0.06 };                                // phone held out to show someone
const TELL = { aR: [0.42, -0.1, 0.42], eR: [0.6, -1, 0], aL: [0.1, -0.6, 0.25], hp: 0.08 };                                  // gentle explaining
const HANDUP = { aR: [0.5, 0.75, 0.1], eR: [1, -0.6, 0], hp: -0.05 };                                                        // flags down a tricycle
function bqHands(J, s, tilt) { const m = V.lerp(J.armL, J.armR, 0.5); pBouquet([m[0], m[1] - 0.05, m[2]], J.yaw || 0, s || 0.62, tilt === undefined ? 0.4 : tilt); }
function bqHandR(J, s, tilt, yo) { const h = J.armR; pBouquet([h[0], h[1] - 0.03, h[2]], (J.yaw || 0) + (yo || 0), s || 0.62, tilt === undefined ? 0.3 : tilt); }
// ---------------------------------------------------------------- crowds
// an extra's idle loop: talk / laugh / nod ... changing every ~per seconds; returns { keys, talk } (cached)
const XPOSE = { talk: ['explain', 'talk'], laugh: ['laugh', 'laugh'], nod: ['idle', 'smile'], relax: ['relaxed', 'happy'], hands: ['explain2', 'grin'], clasp: ['clasp', 'smile'], hip: ['hipR', 'calm'], cheer: ['cheer', 'laugh'], wave: ['wave', 'happy'], point: ['point', 'grin'] };
const XMOOD = { chat: ['talk', 'laugh', 'nod', 'relax', 'hands', 'hip', 'talk'], party: ['laugh', 'talk', 'cheer', 'hands', 'relax', 'laugh', 'point'], calm: ['nod', 'relax', 'clasp', 'hip', 'talk'], listen: ['nod', 'relax', 'laugh', 'clasp'] };
const _xk = {};
function xLoop(seed, mood, per) { const id = seed + mood + per; if (_xk[id]) return _xk[id]; const r = xRng(seed * 31 + 7), L = XMOOD[mood] || XMOOD.chat, keys = [], talk = []; let t = -4 - r() * 2;
  while (t < 140) { const m = XPOSE[L[Math.floor(r() * L.length)]], d = per * (0.6 + r() * 0.8); keys.push([t, m[0], { face: m[1] }]); if (m[0] === 'explain' || m[0] === 'explain2') talk.push([t + 0.1, t + d * 0.85]); t += d; }
  return (_xk[id] = { keys, talk }); }
// someone standing (or sitting: o.sit) and chatting; o.look: a point they face with their head
function xStand(c, T, cam, p, yaw, o) { o = o || {}; const lp = xLoop(c.seed || 1, o.mood || 'chat', o.per || 2.4);
  return perform(c, T, cam, { at: p, yaw, keys: o.keys || lp.keys, talk: o.mute ? null : lp.talk, look: o.look ? [-9, o.look] : undefined, sit: o.sit, bounce: o.bounce, bounceAmp: o.bounceAmp, noDraw: o.noDraw }); }
// someone walking from a to b, again and again (loops; a and b should be off screen). o.ph: phase 0..1, o.v: speed m/s, o.once: no loop
function xWalk(c, T, cam, a, b, o) { o = o || {}; const D = Math.hypot(b[0] - a[0], b[1] - a[1]), dur = D / (o.v || 1.1), t0 = (o.t0 || 0) - (o.ph || 0) * dur, k = o.once ? 0 : Math.floor((T - t0) / dur);
  const w = { from: a, to: b, t0: t0 + k * dur, t1: t0 + (k + 1) * dur, stride: o.stride || 0.42 }; const lp = xLoop(c.seed || 1, o.mood || 'calm', 2.6);
  return perform(c, T, cam, { walk: w, at: [0, o.y || 0, 0], keys: o.keys || [[-9, 'idle', { face: o.face || c.face || 'calm' }]], talk: o.talk ? lp.talk : null, look: o.look ? [-9, o.look] : undefined }); }
// someone dancing at the party: a new pose on every beat, a bounce on every beat
const _dk = {};
function xDance(c, T, cam, p, yaw, o) { o = o || {}; const id = (c.seed || 1) + 'd'; if (!_dk[id]) { const r = xRng((c.seed || 1) * 17 + 3), P = ['cheer', 'wave', 'explain2', 'point', 'laugh', 'cheer', 'pointUp'], F = ['laugh', 'grin', 'happy', 'grin2', 'laugh2'], keys = [], b = [];
    for (let t = -4 + r() * 0.5; t < 140; t += 0.52) { if (r() < 0.55) keys.push([t, P[Math.floor(r() * P.length)], { face: F[Math.floor(r() * F.length)], dur: 0.22 }]); b.push(t); } if (!keys.length || keys[0][0] > -3) keys.unshift([-9, 'cheer', { face: 'laugh' }]); _dk[id] = { keys, b }; }
  const d = _dk[id], bb = d.b.filter(t => t > T - 1 && t < T + 0.1); return perform(c, T, cam, { at: p, yaw, keys: d.keys, bounce: bb, bounceAmp: o.amp || 0.05, look: o.look ? [-9, o.look] : undefined }); }
// people from the extras: 'u' school uniform, 'p' party clothes, 'c' everyday clothes
const XU = i => CAST['xu' + (i % 28)], XP = i => CAST['xp' + (i % 28)], XC = i => CAST['xc' + (i % 28)];
// ---------------------------------------------------------------- a tricycle with an open sidecar (she can sit in it and wave). Faces +x at ry = PI/2; the sidecar is on its right (-z)
// SEAT(x, z, ry): where a passenger sits; the driver sits on the motorbike
function pTrike2(x, z, ry, col, T, L, cam, lit) { const m = M.mm(M.T(x, 0, z), M.RY(ry)), P = jP(m), K = [0.05, 0.05, 0.055], C = col || [0.12, 0.42, 0.66], CD = C.map(v => v * 0.75), wr = T * 9;
  const wh = (lx, lz, r) => { put(M.mm(m, M.T(lx, r, lz), M.RX(wr), M.RZ(1.5708), M.S(r * 2, 0.12, r * 2)), K, { mesh: 'cyl32' }); put(M.mm(m, M.T(lx + 0.065 * Math.sign(lx || 1), r, lz), M.RZ(1.5708), M.S(r, 0.02, r)), [0.7, 0.7, 0.72], { mesh: 'cyl32', spec: 1 }); };
  wh(-0.55, 0.75, 0.3); wh(-0.55, -0.55, 0.3); wh(0.95, -0.1, 0.27);
  P(-0.55, 0.62, 0.1, 0.24, 0.32, 1.25, [0.1, 0.1, 0.11], { mesh: 'rbox', spec: 0.8 }); P(-0.55, 0.86, -0.12, 0.3, 0.1, 0.7, [0.08, 0.08, 0.08], { mat: 'cloth', matS: 0.3 }); tube(M.pt(m, [-0.55, 0.62, 0.62]), M.pt(m, [-0.55, 1.1, 0.75]), 0.025, [0.6, 0.6, 0.62], { stud: 0 }); tube(M.pt(m, [-0.85, 1.12, 0.75]), M.pt(m, [-0.25, 1.12, 0.75]), 0.018, [0.2, 0.2, 0.2], { stud: 0 });
  // the sidecar: floor, a back wall, the nose with its windshield, the wall next to the bike, a roof on posts; the outer side is open
  P(0.45, 0.42, -0.1, 0.95, 0.08, 1.5, CD, { spec: 0.6 }); P(0.45, 0.85, -0.82, 0.95, 0.9, 0.06, C, { mesh: 'rbox', spec: 0.9 }); P(0.45, 0.72, 0.55, 0.95, 0.6, 0.3, C, { mesh: 'rbox', spec: 0.9 }); P(0.45, 1.18, 0.66, 0.85, 0.5, 0.03, [0.12, 0.17, 0.22], { spec: 0.95 });
  P(-0.04, 0.82, -0.1, 0.05, 0.8, 1.5, C, { spec: 0.9 }); P(0.45, 1.6, -0.12, 1.06, 0.05, 1.62, [0.85, 0.85, 0.84], { spec: 0.7 }); P(0.45, 1.53, -0.12, 0.98, 0.1, 1.5, C, { spec: 0.6 });
  for (const lz of [-0.8, 0.62]) tube(M.pt(m, [0.9, 0.45, lz]), M.pt(m, [0.9, 1.56, lz]), 0.02, [0.7, 0.7, 0.72], { stud: 0 }); P(0.92, 0.52, 0.2, 0.03, 0.14, 0.8, [0.95, 0.95, 0.9], {}); P(0.45, 0.66, -0.5, 0.7, 0.08, 0.5, [0.2, 0.18, 0.18], { mat: 'cloth', matS: 0.3 });
  if (lit) { const hp = M.pt(m, [-0.55, 1.0, 0.82]); ball(hp, 0.06, [1, 0.95, 0.8], { em: 3, stud: 0 }); if (L) L.push({ p: M.pt(m, [-0.55, 1.0, 1.6]), r: 5, c: [1, 0.92, 0.75], i: 1.5 }); if (cam) glowB(hp, 0.5, [1, 0.92, 0.75], 0.8, cam); ball(M.pt(m, [0.45, 0.8, -0.86]), 0.035, [1, 0.15, 0.1], { em: 2, stud: 0 }); }
  return { seat: M.pt(m, [0.45, 0, -0.45]), driver: M.pt(m, [-0.55, 0, -0.12]), m }; }
// ---------------------------------------------------------------- the pull-back: a camera on a path with holds (camPath) plus a little drift so nothing ever freezes
const drift = (c, T, a) => Object.assign({}, c, { eye: [c.eye[0] + Math.sin(T * 0.31) * (a || 0.03), c.eye[1] + Math.sin(T * 0.23 + 1) * (a || 0.03) * 0.5, c.eye[2] + Math.cos(T * 0.27) * (a || 0.03)] });
