// ANG BABAE SA ISAWAN - sets, part 2: the covered court on the day of the school fair (with the Grade 11 corridor behind it), and the admin building.
'use strict';
// ---------------------------------------------------------------- the COVERED COURT. Court lines x -14..14, z -8..8; booths along z = -10; the classroom corridor at z -14..-16.4 (rooms behind); stage at the west end; bleachers on the south side.
const CRT = { BOOTH: [-1.5, -10.0], GIRLS: [[-2.1, -8.2], [-1.0, -8.05]], BOYS: [[-1.55, -2.65], [-0.8, -2.8]], BENCH: [-0.4, -15.75], G11: [-1.9, -16.4] };
// a string of banderitas (little triangle flags) from a to b. seed picks the colours
function ikBanderitas(a, b, n, T, seed) { const C = [[0.92, 0.2, 0.18], [0.98, 0.78, 0.12], [0.15, 0.45, 0.85], [0.2, 0.7, 0.35], [0.95, 0.45, 0.65], [0.98, 0.98, 0.95]], sag = 0.5; let p = a;
  for (let i = 1; i <= n; i++) { const t = i / n, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - sag * 4 * t * (1 - t), lerp(a[2], b[2], t)]; tube(p, q, 0.006, [0.9, 0.9, 0.88], { stud: 0, noShadow: 1 });
    if (i < n) { const d = V.norm(V.sub(q, p)), yaw = Math.atan2(d[0], d[2]) - Math.PI / 2, sw = Math.sin(T * 2.2 + i * 0.9 + seed) * 0.25; put(M.mm(M.T(q[0], q[1] - 0.14, q[2]), M.RY(yaw), M.RX(sw), M.RZ(Math.PI), M.S(0.26, 0.26, 0.012)), C[(i + seed) % C.length], { mesh: 'prism', noShadow: 1, mat: 'cloth', matS: 0.2 }); } p = q; } }
// a pop-up booth: tent, table with cloth, sign, things for sale. front toward +z
function ikBooth(x, z, canopy, sign, goods, T, cam) { const P = jP(M.T(x, 0, z)); for (const [a, b] of [[-1.2, -1], [1.2, -1], [-1.2, 1], [1.2, 1]]) tube([x + a, 0, z + b], [x + a, 2.3, z + b], 0.025, [0.82, 0.82, 0.84], { stud: 0, spec: 0.8 });
  put(M.mm(M.T(x, 2.55, z), M.S(3.4, 0.6, 2.9)), canopy, { mesh: 'cone', mat: 'cloth', matS: 0.4 }); P(0, 2.2, 1.0, 2.5, 0.28, 0.02, canopy.map(v => v * 0.85), { mat: 'cloth', matS: 0.4 }); jQuad(M.mm(M.T(x, 2.2, z + 1.02)), 1.5, 0.47, sign, [1, 1, 1], {});
  P(0, 0.76, 0.55, 2.2, 0.04, 0.7, [0.9, 0.88, 0.84], {}); P(0, 0.4, 0.89, 2.2, 0.72, 0.02, [0.96, 0.96, 0.94], { mat: 'cloth', matS: 0.3 }); P(0, 0.62, 0.9, 2.2, 0.12, 0.025, canopy, { mat: 'cloth', matS: 0.3 });
  for (const s of [-1, 1]) tube([x + s * 1.0, 0, z + 0.3], [x + s * 1.0, 0.74, z + 0.3], 0.02, [0.3, 0.3, 0.32], { stud: 0 });
  if (goods === 'palamig') { for (let i = 0; i < 3; i++) { const c = [[0.95, 0.55, 0.15], [0.55, 0.25, 0.65], [0.25, 0.65, 0.35]][i]; put(M.mm(M.T(x - 0.65 + i * 0.6, 0.98, z + 0.45), M.S(0.3, 0.42, 0.3)), c, { mesh: 'cyl32', spec: 1.3 }); put(M.mm(M.T(x - 0.65 + i * 0.6, 1.21, z + 0.45), M.S(0.22, 0.05, 0.22)), [0.9, 0.9, 0.9], { mesh: 'cyl32' }); }
    for (let i = 0; i < 8; i++) put(M.mm(M.T(x - 0.8 + i * 0.22, 0.84, z + 0.78), M.S(0.07, 0.11, 0.07)), [0.92, 0.92, 0.95], { mesh: 'cyl32', spec: 1 }); }
  if (goods === 'turon') { for (let i = 0; i < 2; i++) { put(M.mm(M.T(x - 0.45 + i * 0.9, 0.8, z + 0.55), M.S(0.7, 0.04, 0.4)), [0.8, 0.8, 0.82], { spec: 1 }); for (let j = 0; j < 7; j++) put(M.mm(M.T(x - 0.7 + i * 0.9 + j * 0.08, 0.84, z + 0.55), M.RY(0.1), M.RX(1.57), M.S(0.045, 0.2, 0.045)), [0.78, 0.5, 0.18], { mesh: 'pill', spec: 0.8 }); } }
  if (goods === 'fishball') { put(M.mm(M.T(x - 0.3, 0.86, z + 0.5), M.S(0.7, 0.14, 0.45)), [0.7, 0.72, 0.75], { mat: 'metal', matS: 0.3, spec: 1 }); for (let j = 0; j < 14; j++) ball([x - 0.55 + (j % 7) * 0.08, 0.95, z + 0.42 + Math.floor(j / 7) * 0.12], 0.03, [0.86, 0.68, 0.42], { stud: 0 }); put(M.mm(M.T(x + 0.55, 0.9, z + 0.5), M.S(0.18, 0.24, 0.18)), [0.85, 0.3, 0.15], { mesh: 'cyl32', spec: 1 }); jSteam([x - 0.3, 0.95, z + 0.5], T, cam, 0.5, 3); } }
function court(T, cam, o) { o = o || {}; const L = [], r = rng(41), CON = [0.62, 0.61, 0.58];
  box(0, -0.05, 0, 160, 0.1, 160, CON, { mat: 'concrete', matS: 1.4 }); box(0, 0.012, 0, 30, 0.02, 18, [0.3, 0.52, 0.56], { mat: 'concrete', matS: 0.5, spec: 0.4 }); box(0, 0.016, 0, 26, 0.012, 14, [0.62, 0.34, 0.24], { mat: 'concrete', matS: 0.5, spec: 0.4 });
  const LN = [0.95, 0.95, 0.92], ln = (x, z, sx, sz) => box(x, 0.024, z, sx, 0.006, sz, LN, { noShadow: 1 }); ln(0, -7, 26, 0.08); ln(0, 7, 26, 0.08); ln(-13, 0, 0.08, 14); ln(13, 0, 0.08, 14); ln(0, 0, 0.08, 14);
  put(M.mm(M.T(0, 0.025, 0), M.RX(Math.PI / 2), M.S(3.6, 3.6, 0.006)), LN, { mesh: 'ring', noShadow: 1 }); for (const s of [-1, 1]) { ln(s * 10.2, 0, 0.08, 4.8); ln(s * 11.6, -2.4, 2.8, 0.08); ln(s * 11.6, 2.4, 2.8, 0.08); }
  // the roof: steel columns, trusses, the tin roof, banderitas everywhere
  const ST = [0.38, 0.42, 0.46], so = { stud: 0, spec: 0.8 }; for (let i = 0; i < 6; i++) { const z = -10 + i * 4; for (const s of [-1, 1]) { tube([s * 16, 0, z], [s * 16, 7.6, z], 0.13, ST, so); box(s * 16, 0.25, z, 0.5, 0.5, 0.5, [0.7, 0.7, 0.68], { mat: 'concrete', matS: 0.4 }); }
    tube([-16, 7.6, z], [0, 9.6, z], 0.07, ST, so); tube([16, 7.6, z], [0, 9.6, z], 0.07, ST, so); tube([-16, 7.0, z], [16, 7.0, z], 0.05, ST, so); for (let k = -3; k <= 3; k++) tube([k * 4.6, 7.0, z], [k * 4.6, 7.6 + (3 - Math.abs(k)) * 0.66, z], 0.03, ST, so); }
  for (const s of [-1, 1]) put(M.mm(M.T(s * 8, 8.7, 0), M.RZ(s * -0.124), M.S(16.6, 0.04, 21)), [0.48, 0.5, 0.52], { mat: 'metal', matS: 2.4, spec: 0.5 });
  for (let i = 0; i < 6; i++) ikBanderitas([-16, 5.6, -10 + i * 4], [16, 5.6, -10 + i * 4], 48, T, i); for (let i = 0; i < 4; i++) ikBanderitas([-16, 5.2, -10], [16, 5.2, 10], 60, T, i + 3), ikBanderitas([-16, 5.3, 10], [16, 5.3, -10], 60, T, i + 1);
  // the stage at the west end with the tarp, speakers, a balloon arch
  box(-16.3, 0.5, 0, 3.6, 1.0, 10, [0.42, 0.3, 0.2], { mat: 'planks', matS: 0.5, spec: 0.3 }); box(-14.45, 0.5, 0, 0.1, 1.0, 10, [0.75, 0.15, 0.15], { mat: 'cloth', matS: 0.3 }); for (let k = 0; k < 3; k++) box(-14.5 + 0.15 * (3 - k), 0.165 * (k + 1), 3.6, 0.3 * (3 - k), 0.33 * (k + 1), 1.4, [0.5, 0.38, 0.26], { mat: 'planks', matS: 0.5 });
  box(-18.2, 3.0, 0, 0.2, 4.0, 10, [0.2, 0.2, 0.24], {}); jQuad(M.mm(M.T(-18.05, 3.2, 0), M.RY(Math.PI / 2)), 7.4, 3.7, 'ik_fair', [1, 1, 1], { em: 0.05 });
  for (const s of [-1, 1]) { box(-15.0, 1.6, s * 4.3, 0.55, 1.2, 0.5, [0.06, 0.06, 0.07], { mesh: 'rbox', spec: 0.5 }); for (const y of [1.25, 1.85]) put(M.mm(M.T(-14.72, y, s * 4.3), M.RZ(1.5708), M.S(0.3, 0.02, 0.3)), [0.2, 0.2, 0.22], { mesh: 'cyl32' }); }
  for (let i = 0; i <= 22; i++) { const a = i / 22 * Math.PI, p = [-14.3, 1.0 + Math.sin(a) * 4.0, -Math.cos(a) * 4.6], c = [[0.95, 0.2, 0.2], [0.98, 0.98, 0.95], [0.2, 0.45, 0.9], [0.98, 0.8, 0.15]][i % 4]; ball(p, 0.24, c, { stud: 0, spec: 1.2 }); ball([p[0] + 0.1, p[1] + 0.14, p[2] + 0.12], 0.2, [[0.98, 0.8, 0.15], [0.95, 0.2, 0.2], [0.98, 0.98, 0.95], [0.2, 0.45, 0.9]][i % 4], { stud: 0, spec: 1.2 }); }
  // the far hoop
  tube([14.6, 0, 0], [14.6, 3.2, 0], 0.08, [0.2, 0.3, 0.6], so); box(13.9, 3.35, 0, 0.06, 1.05, 1.8, [0.95, 0.95, 0.95], { spec: 0.6 }); put(M.mm(M.T(13.55, 3.05, 0), M.S(0.46, 0.46, 0.02), M.RX(Math.PI / 2)), [0.95, 0.4, 0.1], { mesh: 'ring' });
  // the booths and the monobloc chairs
  ikBooth(-7, -10.0, [0.9, 0.25, 0.25], 'ik_bo2', 'turon', T, cam); ikBooth(CRT.BOOTH[0], CRT.BOOTH[1], [0.2, 0.5, 0.85], 'ik_bo1', 'palamig', T, cam); ikBooth(4.2, -10.0, [0.25, 0.65, 0.35], 'ik_bo3', 'fishball', T, cam);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 7; j++) { if ((i * 7 + j) % 5 === 3) continue; const x = -12 + i * 0.75, z = -3 + j * 0.8, c = [0.92, 0.92, 0.9]; box(x, 0.43, z, 0.42, 0.04, 0.42, c, { mesh: 'rbox' }); box(x - 0.2, 0.68, z, 0.04, 0.5, 0.4, c, { mesh: 'rbox' }); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tube([x + a * 0.17, 0.42, z + b * 0.17], [x + a * 0.2, 0, z + b * 0.2], 0.018, c, { stud: 0 }); }
  // bleachers on the south side
  for (let i = 0; i < 4; i++) { box(0, 0.25 + i * 0.4, 9.6 + i * 0.6, 22, 0.06, 0.45, [0.5, 0.36, 0.22], { mat: 'planks', matS: 0.6, spec: 0.3 }); for (let x = -11; x <= 11; x += 2.2) tube([x, 0, 9.6 + i * 0.6], [x, 0.25 + i * 0.4, 9.6 + i * 0.6], 0.03, ST, so); }
  // trash drums, a water jug stand, plants by the columns
  for (const [x, z, c] of [[-14.8, -9.5, [0.2, 0.55, 0.3]], [-14.0, -9.5, [0.2, 0.4, 0.75]], [15.2, 9.4, [0.2, 0.55, 0.3]], [8.5, -9.6, [0.2, 0.4, 0.75]]]) { put(M.mm(M.T(x, 0.45, z), M.S(0.56, 0.9, 0.56)), c, { mesh: 'cyl32', mat: 'metal', matS: 0.3, spec: 0.7 }); }
  for (const [x, z] of [[-16, -12], [16, -12], [-16, 12], [16, 12], [8, -12.4]]) jPot(x, z, 1.4, T, x + z, [0.95, 0.35, 0.55]);
  // the classroom corridor behind the booths (Grade 11 door), more school beyond, trees, the flag far off
  ikSchool(-22, 22, -14, { floors: 2, doors: [[CRT.G11[0], 'ik_g11']] }); { const zb = -16.4; box(1.2, 1.55, zb + 0.06, 1.3, 0.9, 0.03, [0.55, 0.38, 0.22], { mat: 'planks', matS: 0.3 }); for (let i = 0; i < 5; i++) box(0.8 + (i % 3) * 0.34, 1.68 - Math.floor(i / 3) * 0.36, zb + 0.08, 0.26, 0.3, 0.01, [[0.96, 0.96, 0.92], [0.98, 0.9, 0.5], [0.7, 0.85, 0.98]][i % 3], { noShadow: 1 }); }
  jBench(CRT.BENCH[0], CRT.BENCH[1], 0, 1.8); jPot(-3.3, -15.9, 1.0, T, 7, [0.95, 0.35, 0.55]); jPot(2.6, -15.9, 0.9, T, 8, 0);
  box(0, 4.5, 24, 50, 9, 6, [0.86, 0.82, 0.7], { mat: 'stucco', matS: 0.8 }); for (let i = 0; i < 12; i++) for (let f = 0; f < 2; f++) box(-22 + i * 4, 2 + f * 3.4, 20.96, 1.8, 1.2, 0.05, [0.2, 0.26, 0.3], { spec: 0.9 });
  for (const [x, z, s] of [[-24, -9, 1.5], [24, -8, 1.4], [-24, 9, 1.4], [25, 10, 1.6], [-10, 18, 1.3], [10, 17.5, 1.2]]) ikTree(x, z, s, Math.abs(x * 3 + z));
  ikSkyline(0, 0, 7, 62);
  tube([20, 0, -11], [20, 9, -11], 0.06, [0.85, 0.85, 0.86], so); ikFlag([20, 8.2, -11], T, 1.0);
  return { L }; }
// a flag on a pole top, waving in strips. p = top of the hoist
function ikFlag(p, T, s) { const t = TX.ik_flag, n = 10, w = 1.7 * s, h = 0.85 * s; let x = 0, z = 0, a0 = 0;
  for (let i = 0; i < n; i++) { const u = i / n, a = Math.sin(T * 3.1 - u * 5.0) * 0.32 * (0.3 + u), sw = w / n; const m = M.mm(M.T(p[0] + x, p[1] - h / 2 + Math.sin(T * 2 - u * 3) * 0.02 * u, p[2] + z), M.RY(a), M.T(sw / 2, 0, 0), M.S(sw * 1.04, h, 1));
    put(m, [1, 1, 1], { mesh: 'quad', tex: [t[0] + t[2] * u, t[1], t[2] / n, t[3]], noShadow: 1, twoSide: 1 }); x += Math.cos(a) * sw; z -= Math.sin(a) * sw; } }
// ---------------------------------------------------------------- the ADMIN BUILDING. Front wall at z = -6.5, entrance portico x -2..2 with steps down to the walk at z -3.85; flagpole at x -6.5; a narra tree at x 5.5
const ADM = { KYLE: [0.55, -3.1], HER0: [-6.4, -2.3], HER1: [-0.55, -3.05], TREE: [5.2, -1.6], FLAG: [-6.5, -1.6] };
function admin(T, cam, o) { o = o || {}; const L = [], CW = [0.9, 0.86, 0.74], TR = [0.5, 0.14, 0.16], r = rng(55);
  box(0, -0.05, 0, 160, 0.1, 160, [0.62, 0.61, 0.58], { mat: 'concrete', matS: 1.3 }); for (const [x, z, sx, sz] of [[-7, 1.5, 9, 6], [7.5, 1.5, 8, 6], [-14, -2, 6, 8], [14, -2, 6, 8]]) { box(x, 0.02, z, sx, 0.06, sz, [0.24, 0.4, 0.15], { mat: 'grass', matS: 1.0 }); box(x, 0.08, z - sz / 2, sx, 0.16, 0.12, [0.7, 0.68, 0.62], { mat: 'concrete', matS: 0.4 }); }
  box(0, 0.01, 0.5, 4.4, 0.02, 9, [0.72, 0.66, 0.56], { mat: 'tile', matS: 1.2 });
  // the building: two floors, maroon trim, windows with grills, a hip roof
  box(0, 3.4, -10.5, 20, 6.8, 8, CW, { mat: 'stucco', matS: 0.9 }); for (const y of [0.0, 3.4]) box(0, y + 0.1, -6.45, 20.2, 0.2, 0.2, TR, {}); box(0, 6.85, -6.45, 20.4, 0.3, 0.4, TR, {});
  put(M.mm(M.T(0, 8.0, -10.5), M.RY(Math.PI / 2), M.S(9, 2.2, 21)), [0.55, 0.18, 0.14], { mesh: 'prism', mat: 'roof', matS: 1.4 });
  for (let f = 0; f < 2; f++) for (let i = 0; i < 8; i++) { const x = -8.6 + i * 2.45; if (f === 0 && Math.abs(x) < 2.4) continue; const y = 1.75 + f * 3.4; box(x, y, -6.48, 1.5, 1.4, 0.04, [0.2, 0.26, 0.3], { spec: 0.95 }); box(x, y - 0.75, -6.42, 1.7, 0.08, 0.14, [0.92, 0.9, 0.84], {});
    for (let k = 0; k < 5; k++) box(x - 0.6 + k * 0.3, y, -6.42, 0.025, 1.4, 0.025, [0.15, 0.15, 0.16], {}); box(x, y + 0.75, -6.42, 1.6, 0.08, 0.1, TR, {}); }
  // portico, steps, glass doors, the sign
  box(0, 0.22, -5.7, 4.6, 0.44, 1.7, [0.8, 0.78, 0.72], { mat: 'tile', matS: 0.8 }); for (let k = 0; k < 3; k++) { const h = 0.147 * (k + 1), zf = -4.85 + 0.35 * (3 - k); box(0, h / 2, (zf - 4.85) / 2, 4.6, h, zf + 4.85, [0.78, 0.76, 0.7], { mat: 'concrete', matS: 0.6 }); }
  for (const x of [-1.85, -0.75, 0.75, 1.85]) put(M.mm(M.T(x, 0.44 + 1.48, -4.95), M.S(0.34, 2.96, 0.34)), [0.94, 0.92, 0.86], { mesh: 'cyl32', mat: 'stucco', matS: 0.4 }); box(0, 3.55, -5.6, 4.8, 0.3, 2.0, CW, { mat: 'stucco', matS: 0.6 }); box(0, 3.55, -4.58, 4.8, 0.5, 0.06, [0.94, 0.9, 0.78], {});
  jQuad(M.mm(M.T(0, 3.55, -4.54)), 3.9, 0.6, 'ik_admin', [1, 1, 1], {}); box(0, 1.65, -6.46, 1.9, 2.42, 0.06, [0.86, 0.86, 0.84], {}); box(0, 1.6, -6.42, 1.74, 2.3, 0.03, [0.16, 0.22, 0.26], { spec: 0.95 }); box(0, 1.6, -6.4, 0.04, 2.3, 0.04, [0.86, 0.86, 0.84], {});
  for (const x of [-2.15, 2.15]) jPot(x, -4.2, 1.2, T, x * 10, [0.95, 0.35, 0.55]); for (const x of [-1.2, 1.2]) jPot(x, -5.1, 0.9, T, x * 7 + 3, 0);
  // hedges, a bench, a bulletin board, lamp posts
  for (let i = 0; i < 9; i++) { ball([-9.8 + i * 0.95, 0.42, -4.7], 0.55, [0.16, 0.34, 0.12], { mat: 'leaf', matS: 0.6 }); ball([3.3 + i * 0.95, 0.42, -4.7], 0.55, [0.17, 0.35, 0.12], { mat: 'leaf', matS: 0.6 }); }
  jBench(3.6, -3.7, 0, 1.6); box(-3.9, 1.3, -4.0, 1.4, 1.0, 0.06, [0.5, 0.34, 0.2], { mat: 'planks', matS: 0.4 }); for (const s of [-1, 1]) tube([-3.9 + s * 0.6, 0, -4.0], [-3.9 + s * 0.6, 1.8, -4.0], 0.03, [0.3, 0.2, 0.12], { stud: 0 }); for (let i = 0; i < 4; i++) box(-4.3 + i * 0.28, 1.35, -3.96, 0.22, 0.3, 0.01, [[0.97, 0.97, 0.93], [0.98, 0.88, 0.5], [0.7, 0.85, 0.98]][i % 3], { noShadow: 1 });
  for (const x of [-2.6, 2.6]) { tube([x, 0, -1.0], [x, 3.0, -1.0], 0.05, [0.15, 0.15, 0.16], { stud: 0, spec: 0.8 }); ball([x, 3.15, -1.0], 0.18, [0.95, 0.95, 0.9], { stud: 0 }); }
  // the flag and the narra tree with leaves drifting down
  box(ADM.FLAG[0], 0.25, ADM.FLAG[1], 1.4, 0.5, 1.4, [0.7, 0.68, 0.62], { mat: 'concrete', matS: 0.5 }); tube([ADM.FLAG[0], 0.5, ADM.FLAG[1]], [ADM.FLAG[0], 9.5, ADM.FLAG[1]], 0.06, [0.86, 0.86, 0.88], { stud: 0, spec: 1 }); ball([ADM.FLAG[0], 9.55, ADM.FLAG[1]], 0.1, EC.BRASS, { stud: 0, spec: 1 }); ikFlag([ADM.FLAG[0] + 0.06, 9.3, ADM.FLAG[1]], T, 1.0);
  ikTree(ADM.TREE[0], ADM.TREE[1], 1.25, 23); ikTree(-12, 3.5, 1.4, 29); ikTree(12.5, 4.5, 1.3, 31); ikTree(-15, -8, 1.5, 37); ikTree(16, -8, 1.4, 41);
  const LC = o.leafC || [ADM.TREE[0], ADM.TREE[1]]; if (o.leaves) for (let i = 0; i < 26; i++) { const ph = i * 0.137, age = (T * 0.11 + ph) % 1, x = LC[0] - 3.2 + ((i * 37) % 23) / 23 * 5.2 - age * 1.6, y = 5.2 - age * 5.3, z = LC[1] - 2.2 + ((i * 17) % 19) / 19 * 3.6, sp = T * 2.6 + i;
    put(M.mm(M.T(x + Math.sin(sp) * 0.25, y, z + Math.cos(sp * 0.8) * 0.2), M.RY(sp), M.RX(Math.sin(sp * 1.3) * 1.2), M.S(0.07, 0.012, 0.045)), i % 3 ? [0.58, 0.62, 0.2] : [0.85, 0.66, 0.2], { mesh: 'sphere', noShadow: 1 }); }
  // neighbours: classroom blocks to both sides, set back
  ikSchool(9, 31, -9, { floors: 2 }); ikSchool(-31, -9, -9, { floors: 2, col: [0.86, 0.82, 0.68] }); box(0, 4, 22, 60, 8, 4, [0.86, 0.82, 0.7], { mat: 'stucco', matS: 0.8 }); ikSkyline(0, -4, 11, 60);
  return { L }; }
