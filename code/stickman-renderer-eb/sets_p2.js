// ANG BABAE SA ISAWAN - PART 2 sets: her building (railing on the first floor, the stairs to the second floor) by day and by night, her street and house at night, and the kilig effects.
'use strict';
// ---------------------------------------------------------------- kilig effects
// pink hearts floating up around c (from t0 on). o: { n, spread, rise, size, rate, a }
function p2Hearts(c, T, cam, t0, o) { o = o || {}; if (T < t0) return; const n = o.n || 7, sp = o.spread || 0.45, rise = o.rise || 0.9, sz = o.size || 0.11, rate = o.rate || 0.45, k = Math.min(1, (T - t0) / 0.25);
  for (let i = 0; i < n; i++) { const age = ((T - t0) * rate + i / n) % 1, born = t0 + (i / n) / rate * 0; const a = i * 2.39 + 0.7, p = [c[0] + Math.cos(a) * sp * (0.4 + 0.6 * ((i * 37) % 10) / 10) + Math.sin(T * 1.7 + i) * 0.04, c[1] + age * rise, c[2] + Math.sin(a) * sp * 0.5];
    const s = sz * (0.6 + 0.6 * Math.sin(Math.PI * Math.min(1, age * 1.6))) * (0.8 + 0.4 * ((i * 13) % 7) / 7), al = (o.a || 0.95) * k * Math.sin(Math.PI * age);
    putB(billboard(p, s, s, cam, Math.sin(T * 2 + i) * 0.25), [1, 1, 1], al, { tex: TX.p2_heart, noFog: 1 }); } }
// twinkling sparkles in a box around c. o: { n, w, h, size }
function p2Sparkle(c, T, cam, o) { o = o || {}; const n = o.n || 12, r = rng(o.seed || 7);
  for (let i = 0; i < n; i++) { const px = c[0] + (r() - 0.5) * (o.w || 1.2), py = c[1] + (r() - 0.5) * (o.h || 1.2), pz = c[2] + (r() - 0.5) * (o.d || 0.6), ph = r() * 6.28, sp = 1.5 + r() * 2, tw = Math.max(0, Math.sin(T * sp + ph)); if (tw < 0.05) continue;
    const s = (o.size || 0.07) * (0.5 + tw); putB(billboard([px, py + Math.sin(T * 0.6 + ph) * 0.03, pz], s, s, cam, T * 0.5 + ph), [1, 0.96, 0.85], 0.9 * tw * (o.a || 1), { tex: TX.p2_star, add: 1, hdr: 1.6, noFog: 1 }); } }
// slow motion: time runs at k speed after t0
const slowT = (T, t0, k) => T < t0 ? T : t0 + (T - t0) * k;
// a school bag carried in a hand (hers, after Kyle takes it)
function p2Bag(h, yaw) { put(M.mm(M.T(h[0], h[1] - 0.2, h[2]), M.RY(yaw || 0), M.S(0.3, 0.36, 0.15)), [0.23, 0.2, 0.26], { mesh: 'soft', mat: 'cloth', matS: 0.4 }); put(M.mm(M.T(h[0], h[1] - 0.26, h[2]), M.RY(yaw || 0), M.T(0, 0, 0.08), M.S(0.2, 0.14, 0.04)), [0.5, 0.45, 0.56], { mesh: 'soft', mat: 'cloth', matS: 0.3 }); tube([h[0], h[1] + 0.02, h[2]], [h[0], h[1] - 0.05, h[2]], 0.012, [0.15, 0.13, 0.17], { stud: 0 }); }
// ---------------------------------------------------------------- HER BUILDING. Two floors of classrooms behind corridors (corridor front z = -2, first-floor railing along it), the stairs at the east end (x 14.2..15.6) rising toward -z.
const HB = { WAIT: [4.0, 0.16, -2.45], STAIR_X: 14.9, BOT: [14.9, 0, 1.9], KYLE_WAIT: [13.7, 0, 2.5] };
const hbStairY = z => Math.max(0, Math.min(3.3, (1.4 - z) * 0.15 / 0.19));
function herBldg(T, cam, o) { o = o || {}; const L = [], nt = o.night ? 1 : 0, CON = [0.62, 0.61, 0.58], RG = [0.18, 0.4, 0.28];
  box(0, -0.05, 0, 160, 0.1, 160, CON, { mat: 'concrete', matS: 1.3 }); for (const [x, z, sx, sz] of [[-8, 6, 10, 6], [6.5, 6.5, 9, 5], [-20, 2, 8, 8]]) { box(x, 0.02, z, sx, 0.06, sz, [0.23, 0.39, 0.15], { mat: 'grass', matS: 1 }); box(x, 0.08, z - sz / 2, sx, 0.16, 0.12, [0.7, 0.68, 0.62], {}); }
  box(0, 0.01, 1.5, 30, 0.02, 2.2, [0.72, 0.66, 0.56], { mat: 'tile', matS: 1.2 });
  ikSchool(-14, 14, -2, { floors: 2, col: [0.9, 0.86, 0.72], trim: [0.5, 0.16, 0.18] });
  // first-floor railing with a gap at the entrance
  for (const [a, b] of [[-14, 4.65], [5.95, 14]]) { tube([a, 0.95, -2.02], [b, 0.95, -2.02], 0.025, RG, { stud: 0, spec: 0.7 }); tube([a, 0.55, -2.02], [b, 0.55, -2.02], 0.015, RG, { stud: 0 }); for (let x = a; x <= b + 0.01; x += 0.3) tube([x, 0.16, -2.02], [x, 0.95, -2.02], 0.012, RG, { stud: 0, noShadow: x % 1.2 > 0.3 }); }
  // the stairs at the east end, a landing into the second-floor corridor, railings
  for (let k = 0; k < 22; k++) { const zc = 1.4 - (k + 0.5) * 0.19; box(HB.STAIR_X, (k + 1) * 0.075, zc, 1.4, (k + 1) * 0.15, 0.19, [0.7, 0.68, 0.63], { mat: 'concrete', matS: 0.5 }); box(HB.STAIR_X, (k + 1) * 0.15 + 0.005, zc + 0.085, 1.4, 0.012, 0.025, [0.35, 0.34, 0.32], { noShadow: 1 }); }
  box(HB.STAIR_X, 3.22, -3.6, 1.4, 0.16, 1.8, [0.66, 0.65, 0.62], { mat: 'concrete', matS: 0.6 }); box(15.62, 1.9, -1.0, 0.04, 3.8, 5.0, [0.88, 0.84, 0.72], { mat: 'stucco', matS: 0.5, noShadow: 1 });
  for (let k = 0; k <= 22; k += 2) { const z = 1.4 - k * 0.19, y = k * 0.15; tube([14.22, y, z], [14.22, y + 0.95, z], 0.014, RG, { stud: 0 }); } tube([14.22, 0.95, 1.4], [14.22, 4.25, -2.78], 0.025, RG, { stud: 0, spec: 0.7 });
  // second-floor corridor lights and the first-floor ones; lit classroom windows at night
  for (let f = 0; f < 2; f++) for (let x = -11; x <= 13; x += 6) { box(x, f * 3.3 + 3.08, -3.2, 1.2, 0.04, 0.08, nt ? [1, 1, 0.96] : [0.9, 0.9, 0.9], { em: nt ? 3 : 0, noShadow: 1 }); if (nt && (x === -5 || x === 7 || x === 13)) L.push({ p: [x, f * 3.3 + 2.8, -2.8], r: 6, c: [0.92, 1, 0.96], i: 3.2 }); }
  if (nt) { for (let f = 0; f < 2; f++) for (let x = -12.5; x < 13; x += 4) if ((Math.round(x) + f * 3) % 8 !== 0) box(x + 1.2, f * 3.3 + 1.75, -4.36, 1.55, 1.05, 0.02, [1, 0.94, 0.78], { em: 0.7, noShadow: 1 }); L.push({ p: [14.9, 3.9, -3.4], r: 5, c: [1, 0.85, 0.6], i: 2.5 }); jBulb([15.5, 3.8, -3.6], T, L, cam, 1, 4, 1.2); }
  // yard: lamp posts, benches, bins, trees, plants by the corridor, a bulletin board
  for (const [x, z] of [[-6, 3.2], [9.5, 3.2]]) { tube([x, 0, z], [x, 3.4, z], 0.05, [0.15, 0.15, 0.16], { stud: 0, spec: 0.8 }); ball([x, 3.5, z], 0.18, nt ? [1, 0.92, 0.75] : [0.95, 0.95, 0.9], { stud: 0, em: nt ? 3 : 0 }); if (nt) { L.push({ p: [x, 3.3, z], r: 8, c: [1, 0.82, 0.55], i: 3.5 }); glowB([x, 3.5, z], 1.2, [1, 0.85, 0.6], 0.7, cam); } }
  jBench(-3.5, 3.4, Math.PI, 1.8); jBench(6.0, 3.6, Math.PI, 1.8); for (const [x, c] of [[-3.1, [0.2, 0.55, 0.3]], [8.6, [0.2, 0.4, 0.75]]]) put(M.mm(M.T(x, 0.45, -1.75), M.S(0.5, 0.9, 0.5)), c, { mesh: 'cyl32', mat: 'metal', matS: 0.3, spec: 0.7 });
  for (let x = -12; x <= 12; x += 3) if (Math.abs(x) > 2 && Math.abs(x - 3.5) > 1.0) jPot(x + 0.5, -1.65, 0.9, T, x + 20, (x / 3) % 2 ? [0.98, 0.8, 0.2] : 0);
  box(-8, 1.6, -4.36, 1.6, 1.0, 0.04, [0.5, 0.34, 0.2], { mat: 'planks', matS: 0.3 }); for (let i = 0; i < 5; i++) box(-8.5 + (i % 3) * 0.42, 1.7 - Math.floor(i / 3) * 0.4, -4.33, 0.3, 0.32, 0.01, [[0.97, 0.97, 0.93], [0.98, 0.88, 0.5], [0.7, 0.85, 0.98]][i % 3], { noShadow: 1 });
  ikTree(-11, 7.5, 1.3, 51); ikTree(10.5, 8.5, 1.2, 53); ikTree(19, 1, 1.4, 57); ikTree(-19, -1, 1.3, 59); ikSchool(-14, 14, 18, { floors: 2, col: [0.84, 0.82, 0.7] });
  if (o.leaves) for (let i = 0; i < 18; i++) { const age = (T * 0.1 + i * 0.173) % 1, sp = T * 2.4 + i; put(M.mm(M.T(o.leaves[0] - 2.5 + ((i * 37) % 23) / 23 * 5 - age, 4.5 - age * 4.6, o.leaves[1] - 1.5 + ((i * 17) % 19) / 19 * 3), M.RY(sp), M.RX(Math.sin(sp) * 1.2), M.S(0.06, 0.011, 0.04)), i % 3 ? [0.6, 0.62, 0.22] : [0.86, 0.66, 0.2], { mesh: 'sphere', noShadow: 1 }); }
  ikSkyline(0, 0, 21, 60);
  return { L }; }
// ---------------------------------------------------------------- HER STREET at night. Road along x (z -2.5..2.5). Her house on the north side at x 0: a fence and a green steel gate at z -3.3, the house front at z -6.6.
const HS = { GATE: [0, -3.3], WALK0: [-9, 0.15, -2.75], DOOR: [0.6, 0.2, -6.3] };
function herStreet(T, cam, o) { o = o || {}; const L = [], SW = 0.15, CON = [0.6, 0.59, 0.56], DY = o.day ? 1 : 0;   // o.day: daytime (no lit windows, lamps off)
  box(0, -0.05, 0, 160, 0.1, 160, [0.29, 0.29, 0.3], { mat: 'asphalt', matS: 1.5 }); box(0, SW / 2, -3.0, 60, SW, 1.0, CON, { mat: 'concrete', matS: 1 }); box(0, SW / 2, 3.0, 60, SW, 1.0, CON, { mat: 'concrete', matS: 1 });
  for (const z of [-2.48, 2.48]) box(0, 0.03, z, 60, 0.06, 0.06, [0.18, 0.18, 0.19], {});
  // her house: concrete fence, green gate, a little yard, porch light, lit windows, plants, a motorbike
  const FC = [0.82, 0.8, 0.72]; box(-3.2, 0.95, -3.55, 4.6, 1.6, 0.18, FC, { mat: 'stucco', matS: 0.5 }); box(3.2, 0.95, -3.55, 4.6, 1.6, 0.18, FC, { mat: 'stucco', matS: 0.5 });
  for (const x of [-0.95, 0.95]) box(x, 1.1, -3.55, 0.3, 2.0, 0.3, FC, { mat: 'stucco', matS: 0.5 }); const gk = o.gateOpen ? smooth(sat(o.gateOpen)) : 0;
  for (const s of [-1, 1]) { const gm = M.mm(M.T(s * 0.8, 0.15, -3.5), M.RY(o.gateFull ? s * gk * 1.5 : -s * gk * 1.2)); for (let i = 0; i <= 8; i++) put(M.mm(gm, M.T(-s * (i * 0.1), 0.9, 0), M.S(0.02, 1.7, 0.02)), [0.18, 0.4, 0.3], { mesh: 'cyl', spec: 0.8 }); for (const y of [0.1, 0.9, 1.75]) put(M.mm(gm, M.T(-s * 0.4, y, 0), M.S(0.82, 0.05, 0.03)), [0.18, 0.4, 0.3], { spec: 0.8 }); }
  box(0, 0.02, -5.0, 9, 0.04, 3.2, [0.62, 0.6, 0.56], { mat: 'tile', matS: 1 }); box(0, 1.7, -8.6, 9, 3.4, 4, [0.92, 0.86, 0.76], { mat: 'stucco', matS: 0.6 }); box(0, 4.6, -8.7, 9, 2.4, 3.8, [0.86, 0.8, 0.7], { mat: 'stucco', matS: 0.6 });
  put(M.mm(M.T(0, 6.3, -8.7), M.RY(Math.PI / 2), M.S(4.4, 1.2, 9.6)), [0.5, 0.22, 0.16], { mesh: 'prism', mat: 'roof', matS: 1 }); box(0.6, 1.05, -6.58, 0.95, 2.1, 0.05, [0.45, 0.28, 0.18], { mat: 'planks', matS: 0.5 });
  for (const [x, y] of [[-2.6, 1.7], [2.6, 1.7], [-2.2, 4.6], [2.2, 4.6]]) box(x, y, -6.58, 1.3, 1.0, 0.04, DY ? [0.35, 0.42, 0.48] : [1, 0.86, 0.6], { em: DY ? 0 : 0.75, spec: DY ? 1 : 0, noShadow: 1 }); box(0.6, 2.4, -6.5, 0.16, 0.1, 0.1, [1, 0.92, 0.7], { em: DY ? 0 : 3 }); if (!DY) { L.push({ p: [0.6, 2.3, -6.0], r: 5, c: [1, 0.82, 0.55], i: 2.6 }); glowB([0.6, 2.4, -6.4], 0.6, [1, 0.85, 0.6], 0.6, cam); }
  for (const x of [-3.5, -2.5, 2.4, 3.4]) jPot(x, -6.1, 1.0, T, x * 3 + 11, x > 0 ? [0.95, 0.35, 0.55] : 0); if (!o.noBike) jBike(2.6, -4.6, 0.3, 0.16, [0.7, 0.12, 0.14]);
  // the neighbours on both sides, across the road too
  for (const [x, w, h, s] of [[-9, 6, 3.2, 61], [9, 6, 5.4, 62], [-15.5, 6, 5.2, 63], [15.5, 6, 3.0, 64]]) ikHouse(x, -4.9, 0, w, h, s, 1 - DY);
  for (const [x, w, h, s] of [[-12, 6, 3.4, 65], [-5.5, 6, 5.0, 66], [1, 6, 3.2, 67], [7.5, 6, 5.2, 68], [14, 6, 3.0, 69]]) ikHouse(x, 4.9, Math.PI, w, h, s, 1 - DY);
  // street lights and the wires
  const p0 = jPole(-6.5, -2.95, 1, T, L, cam, { k: DY ? 0 : 0.8 }), p1 = jPole(6.5, 2.95, -1, T, L, cam, { k: DY ? 0 : 0.8, trans: 0 }), p2 = jPole(-19, 2.95, 1, T, L, cam, { k: DY ? 0 : 0.6 }); jWires(p0.top, p1.top, 8, { sag: 0.6 }); jWires(p0.top, p2.top, 8, { sag: 0.7 }); jWires(p1.top, [22, 7.3, 2.95], 8, { sag: 0.6 });
  ikTrike(-12, 1.6, Math.PI / 2, [0.2, 0.5, 0.3]); ikTree(11, -9, 1.0, 71); ikTree(-13, 9.5, 1.1, 73); ikSkyline(0, 0, 25, 55);
  return { L }; }
