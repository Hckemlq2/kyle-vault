// MAIN STREET - the first map in the upgraded "In this town" look. Metres. Everything is made of parts (boxes, cylinders, wedges, balls) with real surfaces,
// like a detailed Roblox Studio build: shops with lit windows and goods, awnings, signs, lamps, trees, benches, cars, bunting, a clock tower at the end of the road.
// Street runs along z (camera looks toward -z). Road x -3.2..3.2, kerb, pavements out to x = +-6.4, shop fronts at x = +-6.4.
'use strict';
const SUN_T = V.norm([-0.7, 0.46, 0.42]);
const ENV_T = {
  gold: () => ({ sunDir: SUN_T, sunCol: [1.0, 0.84, 0.62].map(v => v * 3.3), ambTop: [0.3, 0.4, 0.6], ambBot: [0.24, 0.21, 0.17], fogCol: [0.7, 0.72, 0.76], fogDen: 0.0032,
    skyTop: [0.07, 0.26, 0.74], skyMid: [0.3, 0.52, 0.88], skyBot: [0.86, 0.8, 0.7], moonDir: SUN_T, moonCol: [1, 0.95, 0.8], moon: 1, stars: 0, cloud: 0.8, cloudCol: [0.78, 0.74, 0.72],
    shadowC: null, shadowR: 17, shadowSoft: 1.7, exposure: 1.0, sat: 1.12, contrast: 1.06, shadowTint: [0.95, 0.98, 1.08], hiTint: [1.06, 1.0, 0.93], vol: 0.1, volDen: 0.008, volMax: 42,
    bloom: 0.36, bloomThr: 1.3, ao: 0.9, aoRad: 0.5, vig: 0.34, grain: 0.02, ca: 0.004, focus: 6, aperture: 0.22, dofR: 8, outPx: 0, lights: [] }) };
const TW = { RW: 3.2, KERB: 3.38, WALK: 6.4, Y: 0.15 };
const T_TRIM = [0.9, 0.88, 0.82], T_DARK = [0.1, 0.1, 0.11], T_IRON = [0.07, 0.075, 0.08], T_WOOD = [0.42, 0.27, 0.16], T_WOODD = [0.2, 0.13, 0.085], T_STONE = [0.56, 0.55, 0.52], T_WARM = [1, 0.74, 0.42], T_GLASS = [0.1, 0.15, 0.22], T_LEAF = [0.16, 0.36, 0.13];
const bx = Mx => (x, y, z, sx, sy, sz, col, o) => put(M.mm(Mx, M.T(x, y, z), M.S(sx, sy, sz)), col, o);
const cy = Mx => (x, y, z, d, h, col, o) => put(M.mm(Mx, M.T(x, y, z), M.S(d, h, d)), col, Object.assign({ mesh: 'cyl' }, o || {}));
function tGlow(p, s, col, a, cam) { putB(billboard(p, s, s, cam), col, a, { tex: TX.soft, add: 1, noFog: 1 }); }
// ---------------------------------------------------------------- ground
function tGround() { const P = bx(M.id());
  P(0, -0.05, -22, 6.4, 0.1, 96, [0.2, 0.2, 0.215], { mat: 'asphalt' });
  for (let z = 14; z > -66; z -= 3.2) P(0, 0.004, z, 0.13, 0.008, 1.5, [0.86, 0.8, 0.5], { noShadow: 1, mat: 'paint' });
  for (const s of [-1, 1]) { P(s * 3.29, 0.075, -22, 0.18, 0.15, 96, [0.6, 0.6, 0.58], { mat: 'concrete', matS: 1.2 }); P(s * 4.89, 0.075, -22, 3.02, 0.15, 96, [0.63, 0.6, 0.56], { mat: 'paver' });
    P(s * 2.2, 0.004, -22, 0.1, 0.008, 96, [0.82, 0.82, 0.8], { noShadow: 1, mat: 'paint' }); }
  // zebra crossing near the camera and one further down, manholes, a drain
  for (const zc of [5.2, -24]) for (let i = -4; i <= 4; i++) P(i * 0.66, 0.005, zc, 0.4, 0.01, 2.6, [0.86, 0.86, 0.84], { noShadow: 1, mat: 'paint' });
  const C = cy(M.id()); C(0.9, 0.004, 0.2, 0.74, 0.012, [0.16, 0.16, 0.17], { spec: 0.5 }); C(-1.2, 0.004, -11, 0.74, 0.012, [0.16, 0.16, 0.17], { spec: 0.5 });
  for (const s of [-1, 1]) for (const z of [2.2, -14, -31]) P(s * 3.06, 0.006, z, 0.26, 0.012, 0.6, [0.08, 0.08, 0.09], { spec: 0.4 }); }
// ---------------------------------------------------------------- street furniture
function tLamp(x, z, lit, L, cam) { const m = M.T(x, TW.Y, z), P = bx(m), C = cy(m);
  C(0, 0.14, 0, 0.3, 0.28, T_IRON, { spec: 0.4 }); C(0, 0.34, 0, 0.2, 0.14, T_IRON); C(0, 1.9, 0, 0.1, 3.1, T_IRON, { spec: 0.4 }); C(0, 3.42, 0, 0.16, 0.1, T_IRON);
  const sx = x > 0 ? -1 : 1; P(sx * 0.3, 3.5, 0, 0.6, 0.06, 0.06, T_IRON); P(sx * 0.6, 3.36, 0, 0.3, 0.06, 0.3, T_IRON); P(sx * 0.6, 3.2, 0, 0.24, 0.28, 0.24, lit > 0 ? T_WARM : [0.82, 0.8, 0.72], { em: lit * 3.2, noShadow: 1, mesh: 'rbox' }); P(sx * 0.6, 3.04, 0, 0.3, 0.04, 0.3, T_IRON);
  // a hanging flower basket on the other side
  P(-sx * 0.22, 3.0, 0, 0.44, 0.04, 0.04, T_IRON); C(-sx * 0.4, 2.62, 0, 0.36, 0.22, [0.3, 0.2, 0.12], { mat: 'wood' }); const r = rng(Math.round(x * 31 + z * 17) + 999);
  for (let i = 0; i < 7; i++) put(M.mm(m, M.T(-sx * 0.4 + (r() - 0.5) * 0.34, 2.78 + r() * 0.12, (r() - 0.5) * 0.34), M.S(0.16 + r() * 0.08)), i % 3 ? [0.9, 0.3 + r() * 0.3, 0.45] : [0.2, 0.42, 0.16], { mesh: 'ball', mat: i % 3 ? undefined : 'leaves', matS: 0.3 });
  if (lit > 0) { L.push({ p: [x + sx * 0.6, 3.3, z], r: 7, c: [1, 0.72, 0.42], i: 2.2 * lit }); if (cam) tGlow([x + sx * 0.6, 3.38, z], 1.3, [1, 0.7, 0.4], 0.5 * lit, cam); } }
function tTree(x, z, seed, sc) { sc = sc || 1; const r = rng(seed * 131 + 7), m = M.mm(M.T(x, TW.Y, z), M.RY(r() * 6.28), M.S(sc)), P = bx(m), C = cy(m);
  P(0, 0.02, 0, 1.3, 0.05, 1.3, [0.16, 0.12, 0.09], { mat: 'dirt' }); for (const [a, b] of [[0, 0.68], [0, -0.68]]) { P(a, 0.05, b, 1.5, 0.1, 0.14, T_STONE, { mat: 'stone', matS: 0.8 }); P(b, 0.05, a, 0.14, 0.1, 1.5, T_STONE, { mat: 'stone', matS: 0.8 }); }
  C(0, 1.3, 0, 0.3, 2.6, [0.3, 0.21, 0.14], { mat: 'bark', matS: 0.6 }); put(M.mm(m, M.T(0.02, 2.75, 0), M.RZ(0.5), M.T(0, 0.5, 0), M.S(0.17, 1.2, 0.17)), [0.3, 0.21, 0.14], { mesh: 'cyl', mat: 'bark', matS: 0.6 }); put(M.mm(m, M.T(0, 2.7, 0), M.RZ(-0.55), M.RY(1.2), M.T(0, 0.5, 0), M.S(0.15, 1.1, 0.15)), [0.3, 0.21, 0.14], { mesh: 'cyl', mat: 'bark', matS: 0.6 });
  const blobs = [[0, 4.2, 0, 2.5, 2.0], [-0.9, 3.7, 0.3, 1.7, 1.4], [0.95, 3.8, -0.2, 1.8, 1.5], [0.2, 4.95, 0.3, 1.7, 1.3], [-0.3, 4.0, -0.9, 1.6, 1.3], [0.3, 3.9, 0.95, 1.5, 1.2], [-0.6, 4.9, -0.3, 1.4, 1.1]];
  for (const [bx_, by, bz, w, h] of blobs) { const k = 0.85 + r() * 0.35; put(M.mm(m, M.T(bx_ + (r() - 0.5) * 0.2, by + (r() - 0.5) * 0.2, bz + (r() - 0.5) * 0.2), M.RY(r() * 6), M.S(w, h, w)), [T_LEAF[0] * k * 1.05, T_LEAF[1] * k, T_LEAF[2] * k], { mesh: 'ball', mat: 'leaves', matS: 0.7 }); } }
function tBench(x, z, yaw) { const m = M.mm(M.T(x, TW.Y, z), M.RY(yaw)), P = bx(m);
  for (const s of [-1, 1]) { P(s * 0.72, 0.22, 0, 0.07, 0.44, 0.46, T_IRON, { spec: 0.4 }); P(s * 0.72, 0.62, -0.2, 0.07, 0.5, 0.07, T_IRON); P(s * 0.72, 0.56, 0.02, 0.06, 0.05, 0.5, T_IRON); }
  for (let i = 0; i < 4; i++) P(0, 0.46, -0.17 + i * 0.115, 1.6, 0.04, 0.095, T_WOOD, { mat: 'wood', matS: 0.8, mesh: 'rbox' }); for (let i = 0; i < 3; i++) put(M.mm(m, M.T(0, 0.6 + i * 0.12, -0.235 - i * 0.012), M.RX(-0.1), M.S(1.6, 0.095, 0.035)), T_WOOD, { mat: 'wood', matS: 0.8, mesh: 'rbox' }); }
function tBin(x, z) { const C = cy(M.T(x, TW.Y, z)); C(0, 0.42, 0, 0.46, 0.84, [0.13, 0.26, 0.17], { mat: 'paint', spec: 0.3 }); C(0, 0.86, 0, 0.5, 0.06, [0.08, 0.16, 0.1], { spec: 0.4 }); C(0, 0.9, 0, 0.36, 0.03, [0.02, 0.02, 0.02]); for (let i = 0; i < 3; i++) C(0, 0.2 + i * 0.26, 0, 0.475, 0.03, [0.75, 0.62, 0.2], { spec: 0.6 }); }
function tHydrant(x, z) { const m = M.T(x, TW.Y, z), C = cy(m), P = bx(m), R = [0.75, 0.12, 0.09]; C(0, 0.04, 0, 0.3, 0.08, R, { spec: 0.4 }); C(0, 0.34, 0, 0.2, 0.56, R, { spec: 0.4, mat: 'paint' }); C(0, 0.64, 0, 0.26, 0.06, R, { spec: 0.4 }); put(M.mm(m, M.T(0, 0.72, 0), M.S(0.2, 0.16, 0.2)), R, { mesh: 'ball', spec: 0.4 }); C(0, 0.82, 0, 0.07, 0.06, [0.6, 0.6, 0.62], { spec: 0.7 });
  for (const s of [-1, 1]) put(M.mm(m, M.T(s * 0.13, 0.42, 0), M.RZ(Math.PI / 2), M.S(0.12, 0.1, 0.12)), [0.62, 0.62, 0.64], { mesh: 'cyl', spec: 0.7 }); put(M.mm(m, M.T(0, 0.4, 0.13), M.RX(Math.PI / 2), M.S(0.14, 0.1, 0.14)), [0.62, 0.62, 0.64], { mesh: 'cyl', spec: 0.7 }); }
function tMailbox(x, z, yaw) { const m = M.mm(M.T(x, TW.Y, z), M.RY(yaw)), P = bx(m), B = [0.1, 0.2, 0.5]; for (const s of [-1, 1]) for (const t of [-1, 1]) P(s * 0.2, 0.12, t * 0.17, 0.05, 0.24, 0.05, B); P(0, 0.62, 0, 0.5, 0.78, 0.44, B, { mesh: 'rbox', mat: 'paint', spec: 0.35 });
  put(M.mm(m, M.T(0, 1.0, 0), M.RZ(Math.PI / 2), M.S(0.44, 0.5, 0.44)), B, { mesh: 'cyl', mat: 'paint', spec: 0.35 }); P(0, 0.9, 0.225, 0.34, 0.05, 0.02, [0.02, 0.03, 0.06]); P(0, 0.6, 0.225, 0.3, 0.2, 0.01, [0.88, 0.86, 0.8], { noShadow: 1 }); }
function tPlanter(x, z, w, seed) { const m = M.T(x, TW.Y, z), P = bx(m), r = rng(seed * 57 + 3); P(0, 0.22, 0, w, 0.44, 0.5, T_WOODD, { mat: 'planks', matS: 0.7, mesh: 'rbox' }); P(0, 0.44, 0, w - 0.08, 0.03, 0.42, [0.12, 0.09, 0.06], { mat: 'dirt' });
  const cols = [[0.92, 0.3, 0.4], [0.96, 0.78, 0.2], [0.95, 0.95, 0.92], [0.62, 0.35, 0.8]]; for (let i = 0; i < w * 14; i++) { const fl = r() > 0.45, c = fl ? cols[Math.floor(r() * 4)] : [0.15 + r() * 0.08, 0.36 + r() * 0.12, 0.13]; put(M.mm(m, M.T((r() - 0.5) * (w - 0.16), 0.52 + r() * 0.2 + (fl ? 0.08 : 0), (r() - 0.5) * 0.36), M.S(fl ? 0.1 + r() * 0.05 : 0.17 + r() * 0.1)), c, { mesh: 'ball', mat: fl ? undefined : 'leaves', matS: 0.25 }); } }
function tBike(x, z, yaw, col) { const m = M.mm(M.T(x, TW.Y, z), M.RY(yaw), M.RZ(0.1)), P = bx(m); const tube = (a, b, d, c) => { const v = V.sub(b, a), l = V.len(v), mid = V.lerp(a, b, 0.5), ax = Math.atan2(v[2], v[1]); put(M.mm(m, M.T(mid[0], mid[1], mid[2]), M.RX(ax), M.S(d, l, d)), c || col, { mesh: 'cyl', spec: 0.5 }); };
  for (const zz of [-0.52, 0.52]) { put(M.mm(m, M.T(0, 0.33, zz), M.RZ(Math.PI / 2), M.S(0.66, 0.035, 0.66)), [0.03, 0.03, 0.03], { mesh: 'cyl' }); put(M.mm(m, M.T(0, 0.33, zz), M.RZ(Math.PI / 2), M.S(0.56, 0.04, 0.56)), [0.55, 0.56, 0.58], { mesh: 'cyl', spec: 0.8 }); put(M.mm(m, M.T(0, 0.33, zz), M.RZ(Math.PI / 2), M.S(0.52, 0.045, 0.52)), [0.03, 0.03, 0.03], { mesh: 'cyl' }); }
  tube([0, 0.33, -0.52], [0, 0.78, -0.2], 0.035); tube([0, 0.78, -0.2], [0, 0.82, 0.32], 0.04); tube([0, 0.33, 0.0], [0, 0.78, -0.2], 0.035); tube([0, 0.33, 0.0], [0, 0.82, 0.32], 0.04); tube([0, 0.33, 0.52], [0, 0.95, 0.3], 0.03, [0.6, 0.6, 0.62]); tube([0, 0.33, -0.52], [0, 0.33, 0.0], 0.03);
  P(0, 0.86, -0.22, 0.14, 0.05, 0.26, [0.12, 0.08, 0.05], { mesh: 'rbox' }); P(0, 0.97, 0.3, 0.5, 0.03, 0.03, [0.6, 0.6, 0.62], { spec: 0.8 }); P(0, 0.72, 0.5, 0.3, 0.2, 0.22, [0.5, 0.36, 0.2], { mat: 'sawali', matS: 0.3 }); }
// a parked car made of parts
function tCar(x, z, yaw, col) { const m = M.mm(M.T(x, 0, z), M.RY(yaw)), P = bx(m), o = { mesh: 'rbox', mat: 'paint', spec: 0.85 };
  P(0, 0.52, 0, 1.7, 0.52, 4.1, col, o); P(0, 0.98, -0.25, 1.52, 0.5, 2.1, col, o); P(0, 0.3, 0, 1.6, 0.16, 3.9, [0.05, 0.05, 0.055]);
  P(0, 1.0, 0.82, 1.4, 0.4, 0.04, T_GLASS, { spec: 0.95 }); P(0, 1.0, -1.31, 1.4, 0.4, 0.04, T_GLASS, { spec: 0.95 }); for (const s of [-1, 1]) { P(s * 0.765, 1.0, -0.25, 0.02, 0.38, 1.8, T_GLASS, { spec: 0.95 }); P(s * 0.77, 1.0, -0.2, 0.03, 0.42, 0.07, col, o); P(s * 0.9, 0.86, 0.72, 0.16, 0.1, 0.07, col, o); }
  for (const s of [-1, 1]) for (const zz of [-1.3, 1.3]) { put(M.mm(m, M.T(s * 0.82, 0.33, zz), M.RZ(Math.PI / 2), M.S(0.66, 0.24, 0.66)), [0.035, 0.035, 0.04], { mesh: 'cyl' }); put(M.mm(m, M.T(s * 0.94, 0.33, zz), M.RZ(Math.PI / 2), M.S(0.38, 0.03, 0.38)), [0.7, 0.71, 0.74], { mesh: 'cyl', spec: 0.9 }); }
  P(0, 0.42, 2.06, 1.72, 0.14, 0.12, [0.72, 0.73, 0.76], { mesh: 'rbox', spec: 0.9 }); P(0, 0.42, -2.06, 1.72, 0.14, 0.12, [0.72, 0.73, 0.76], { mesh: 'rbox', spec: 0.9 });
  for (const s of [-1, 1]) { P(s * 0.6, 0.62, 2.05, 0.3, 0.14, 0.04, [1, 0.96, 0.82], { em: 0.4, mesh: 'rbox' }); P(s * 0.62, 0.62, -2.05, 0.28, 0.12, 0.04, [0.7, 0.05, 0.04], { em: 0.25, mesh: 'rbox' }); } P(0, 0.44, -2.12, 0.5, 0.12, 0.01, [0.92, 0.9, 0.82], { noShadow: 1 }); }
function tBunting(z, y, seed, T) { const r = rng(seed * 91 + 5), n = 17, cols = [[0.9, 0.22, 0.2], [0.97, 0.78, 0.18], [0.2, 0.5, 0.86], [0.2, 0.66, 0.36], [0.95, 0.95, 0.9]];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(-6.3, 6.3, u), sag = 4 * u * (1 - u) * 0.7, yy = y - sag, sw = Math.sin((T || 0) * 1.6 + i * 0.7 + seed) * 0.12;
    put(M.mm(M.T(x, yy - 0.2, z), M.RX(sw), M.RZ(Math.PI), M.S(0.34, 0.4, 0.02)), cols[i % 5], { mesh: 'prism', noShadow: 1 }); if (i) { const u0 = (i - 0.5) / n, x0 = lerp(-6.3, 6.3, u0), y0 = y - 4 * u0 * (1 - u0) * 0.7; const dx = x - x0, dy = yy - y0; put(M.mm(M.T((x + x0) / 2, (yy + y0) / 2, z), M.RZ(Math.atan2(dy, dx)), M.S(Math.hypot(dx, dy) * 1.3, 0.012, 0.012)), T_DARK, { noShadow: 1 }); } } }
function tPigeon(x, y, z, yaw, T, seed) { const pk = Math.max(0, Math.sin(T * 3.1 + seed * 2.3)) > 0.82 ? 0.5 : 0, m = M.mm(M.T(x, y, z), M.RY(yaw)), g = [0.42, 0.44, 0.5];
  put(M.mm(m, M.T(0, 0.09, 0), M.RX(0.25), M.S(0.11, 0.1, 0.2)), g, { mesh: 'ball' }); put(M.mm(m, M.T(0, 0.17 - pk * 0.1, 0.1 + pk * 0.04), M.S(0.07)), [0.3, 0.36, 0.4], { mesh: 'ball', spec: 0.3 }); put(M.mm(m, M.T(0, 0.165 - pk * 0.1, 0.145 + pk * 0.04), M.S(0.02, 0.02, 0.04)), [0.85, 0.6, 0.2]); put(M.mm(m, M.T(0, 0.08, -0.13), M.RX(-0.3), M.S(0.08, 0.02, 0.12)), [0.3, 0.32, 0.38]); }
// ---------------------------------------------------------------- shops
const SHOPS = {
  bakery: { wall: 'brick', col: [0.62, 0.3, 0.22], trim: [0.92, 0.86, 0.72], sign: 'sg_bakery', aw: [0.75, 0.2, 0.16], front: [0.3, 0.17, 0.1] },
  cafe: { wall: 'stucco', col: [0.86, 0.8, 0.66], trim: [0.2, 0.36, 0.3], sign: 'sg_cafe', aw: [0.16, 0.4, 0.32], front: [0.13, 0.25, 0.21] },
  flowers: { wall: 'siding', col: [0.82, 0.62, 0.66], trim: [0.96, 0.94, 0.9], sign: 'sg_flowers', aw: [0.8, 0.36, 0.5], front: [0.36, 0.17, 0.23] },
  books: { wall: 'brick', col: [0.42, 0.24, 0.2], trim: [0.86, 0.8, 0.62], sign: 'sg_books', aw: [0.14, 0.24, 0.42], front: [0.12, 0.19, 0.3] },
  barber: { wall: 'siding', col: [0.62, 0.72, 0.78], trim: [0.96, 0.95, 0.92], sign: 'sg_barber', aw: [0.7, 0.16, 0.16], front: [0.9, 0.88, 0.84] },
  toys: { wall: 'stucco', col: [0.9, 0.74, 0.4], trim: [0.2, 0.22, 0.5], sign: 'sg_toys', aw: [0.2, 0.3, 0.72], front: [0.16, 0.18, 0.4] },
  market: { wall: 'brick', col: [0.7, 0.42, 0.28], trim: [0.9, 0.9, 0.84], sign: 'sg_market', aw: [0.2, 0.46, 0.22], front: [0.15, 0.3, 0.16] },
  pizza: { wall: 'stucco', col: [0.84, 0.82, 0.76], trim: [0.6, 0.14, 0.1], sign: 'sg_pizza', aw: [0.72, 0.15, 0.1], front: [0.42, 0.1, 0.08] } };
// sd: +1 right side of the road (front faces -x), -1 left. z: centre. w: width along the street. o: { kind, floors, roof: 'flat' | 'gable', lit: 0..1 (windows glow), seed }
function tShop(sd, z, w, o, L, cam, T) { const K = SHOPS[o.kind], r = rng((o.seed || 1) * 977 + Math.round(z * 13)), D = 9, h1 = 3.3, fl = o.floors || 1, hU = 2.9, H = h1 + fl * hU, lit = o.lit || 0;
  const m = M.mm(M.T(sd * TW.WALK, TW.Y, z), M.RY(sd > 0 ? -Math.PI / 2 : Math.PI / 2)), P = bx(m), C = cy(m), wall = { mat: K.wall, matS: K.wall === 'brick' ? 1.1 : K.wall === 'siding' ? 1.3 : 2 }, tr = { mesh: 'rbox', mat: 'paint', spec: 0.25 };
  P(0, H / 2, -D / 2, w, H, D, K.col, wall); P(0, 0.2, 0.04, w + 0.06, 0.4, 0.14, T_STONE, { mat: 'stone', matS: 1.0 });
  // shop front: dark painted frame, a deep display window that glows, door on one side
  const dS = (o.seed || 1) % 2 ? 1 : -1, dx = dS * (w / 2 - 1.05), wx = -dS * 0.62, ww = w - 2.9;
  P(dS * (w / 2 - 1.095), 1.72, 0.03, 1.95, 2.9, 0.1, K.front, tr); P(-dS * (w / 2 - 0.475), 1.72, 0.03, 0.71, 2.9, 0.1, K.front, tr); P(wx, 2.98, 0.03, ww + 0.2, 0.4, 0.1, K.front, tr); for (const s of [-1, 1]) P(s * (w / 2 - 0.12), 1.72, 0.1, 0.22, 2.95, 0.2, K.front, tr);
  // bay window: glowing back wall, two shelves of goods, a light strip under the top, slim frame in front
  P(wx, 1.75, 0.02, ww, 1.9, 0.03, [0.95, 0.74, 0.5], { em: 0.3 + lit * 0.7, noShadow: 1 }); P(wx, 0.76, 0.18, ww, 0.05, 0.3, [0.5, 0.36, 0.22], { mat: 'wood', matS: 0.6 }); P(wx, 1.46, 0.14, ww, 0.04, 0.22, [0.5, 0.36, 0.22], { mat: 'wood', matS: 0.6 });
  P(wx, 0.56, 0.18, ww + 0.2, 0.52, 0.36, K.front, tr); P(wx, 2.76, 0.18, ww + 0.2, 0.12, 0.36, K.front, tr); P(wx, 2.68, 0.16, ww - 0.1, 0.03, 0.2, [1, 0.93, 0.8], { em: 0.9 + lit, noShadow: 1 }); for (const s of [-1, 1]) P(wx + s * (ww / 2 + 0.05), 1.72, 0.18, 0.1, 2.0, 0.36, K.front, tr);
  for (let i = 1; i <= 1; i++) P(wx - ww / 2 + i * ww / 2, 1.75, 0.33, 0.06, 1.95, 0.05, K.front, tr);
  tGoods(M.mm(m, M.T(0, 0.03, 0.3)), o.kind, wx, ww, r);
  P(dx, 1.36, 0.06, 1.08, 2.36, 0.1, K.trim, tr); P(dx, 1.3, 0.1, 0.9, 2.2, 0.07, K.front, { mesh: 'rbox', mat: 'planks', matS: 1.4, spec: 0.3 }); P(dx, 1.72, 0.14, 0.66, 1.0, 0.02, [1, 0.82, 0.56], { em: 0.4 + lit * 1.2, noShadow: 1 }); P(dx, 0.62, 0.14, 0.66, 0.6, 0.02, K.trim, tr);
  P(dx - dS * 0.34, 1.2, 0.17, 0.05, 0.3, 0.05, [0.78, 0.66, 0.3], { spec: 0.9 }); P(dx, 0.06, 0.34, 1.3, 0.12, 0.5, T_STONE, { mat: 'stone', matS: 0.8 }); put(M.mm(m, M.T(dx, 2.06, 0.16), M.S(0.42, 0.21, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.sg_open, noShadow: 1, em: 0.15 });
  // sign board, awning
  P(0, 3.02, 0.14, w - 0.5, 0.56, 0.1, K.front, tr); put(M.mm(m, M.T(0, 3.02, 0.2), M.S(Math.min(w - 1.2, 2.9), Math.min(w - 1.2, 2.9) / 5, 1)), [1, 1, 1], { mesh: 'quad', tex: TX[K.sign], noShadow: 1, em: 0.1 + lit * 0.5 });
  put(M.mm(m, M.T(wx, 2.52, 0.78), M.RX(0.42), M.S(ww + 0.5, 0.05, 1.5)), K.aw, { mat: 'awning', matS: (ww + 0.5) / 2 }); P(wx, 2.14, 1.42, ww + 0.5, 0.2, 0.03, K.aw, { mat: 'awning', matS: (ww + 0.5) / 2 }); for (const s of [-1, 1]) put(M.mm(m, M.T(wx + s * (ww / 2 + 0.2), 2.5, 0.74), M.RX(0.42), M.S(0.03, 0.03, 1.5)), T_IRON);
  // wall lantern by the door, hanging sign, drain pipe, house number
  P(dx + dS * 0.78, 2.3, 0.2, 0.06, 0.06, 0.3, T_IRON); P(dx + dS * 0.78, 2.14, 0.32, 0.18, 0.26, 0.18, lit > 0 ? T_WARM : [0.85, 0.82, 0.74], { em: lit * 3, mesh: 'rbox', noShadow: 1 }); P(dx + dS * 0.78, 2.3, 0.32, 0.24, 0.04, 0.24, T_IRON);
  if (lit > 0) { const wp = M.pt(m, [dx + dS * 0.78, 2.1, 0.5]); L.push({ p: wp, r: 4.5, c: [1, 0.72, 0.42], i: 1.5 * lit }); if (cam) tGlow(wp, 0.9, [1, 0.7, 0.4], 0.45 * lit, cam); const gp = M.pt(m, [wx, 1.6, 0.9]); L.push({ p: gp, r: 4.2, c: [1, 0.8, 0.55], i: 1.1 * lit }); }
  C(dS * (-w / 2 + 0.14), H / 2 + 0.2, 0.12, 0.1, H - 0.4, [0.3, 0.32, 0.34], { spec: 0.5 });
  // upper floors: windows with frames, sills, shutters or flower boxes
  const nW = Math.max(2, Math.round(w / 2.3));
  for (let f = 0; f < fl; f++) { const y0 = h1 + f * hU; P(0, y0 + 0.08, 0.06, w + 0.12, 0.16, 0.18, K.trim, tr);
    for (let i = 0; i < nW; i++) { const x = (i + 0.5) / nW * w - w / 2, on = r() < 0.3 + lit * 0.45, wy = y0 + 1.5;
      P(x, wy, 0.04, 1.14, 1.64, 0.1, K.trim, tr); P(x, wy, 0.07, 0.94, 1.44, 0.06, on ? [1, 0.82, 0.55] : T_GLASS, { em: on ? 0.5 + lit * 1.3 : 0, spec: on ? 0 : 0.95, noShadow: 1 }); P(x, wy, 0.11, 0.05, 1.44, 0.03, K.trim, tr); P(x, wy + 0.1, 0.11, 0.94, 0.05, 0.03, K.trim, tr); P(x, wy - 0.86, 0.14, 1.3, 0.08, 0.26, K.trim, tr);
      const kind = (i + f + (o.seed || 0)) % 3; if (kind === 0) for (const s of [-1, 1]) P(x + s * 0.76, wy, 0.07, 0.34, 1.5, 0.05, K.aw, { mat: 'siding', matS: 0.5 });
      if (kind === 1) { P(x, wy - 0.74, 0.3, 1.1, 0.2, 0.22, T_WOODD, { mat: 'planks', matS: 0.5 }); for (let j = 0; j < 9; j++) put(M.mm(m, M.T(x - 0.46 + j * 0.115, wy - 0.58 + r() * 0.08, 0.3 + (r() - 0.5) * 0.1), M.S(0.13 + r() * 0.06)), j % 2 ? [0.92, 0.32 + r() * 0.4, 0.38] : [0.17, 0.4, 0.15], { mesh: 'ball', mat: j % 2 ? undefined : 'leaves', matS: 0.25 }); } } }
  // top: cornice + roof
  P(0, H - 0.12, 0.1, w + 0.2, 0.26, 0.3, K.trim, tr); P(0, H + 0.06, 0.16, w + 0.3, 0.12, 0.42, K.trim, tr);
  if (o.roof === 'gable') { put(M.mm(m, M.T(0, H + 1.25, -D / 2), M.RY(Math.PI / 2), M.S(D + 0.7, 2.5, w + 0.5)), [0.3, 0.2, 0.18], { mesh: 'prism', mat: 'shingle', matS: 1.4 }); P(-w * 0.28, H + 1.9, -D * 0.3, 0.62, 2.0, 0.62, [0.52, 0.28, 0.22], { mat: 'brick', matS: 0.8 }); P(-w * 0.28, H + 2.94, -D * 0.3, 0.76, 0.1, 0.76, T_STONE); }
  else { P(0, H + 0.24, -0.1, w, 0.48, 0.24, K.col, wall); P(0, H + 0.5, -0.1, w + 0.08, 0.07, 0.32, T_STONE); P(w * 0.2, H + 0.5, -2.2, 0.9, 1.0, 0.9, [0.56, 0.58, 0.6], { mat: 'metal', matS: 0.8 }); C(-w * 0.22, H + 0.7, -3.0, 0.2, 1.4, [0.3, 0.3, 0.32]); C(-w * 0.22, H + 1.44, -3.0, 0.32, 0.1, [0.3, 0.3, 0.32]); }
  return m; }
// what is in the window and out on the pavement
function tGoods(m, kind, wx, ww, r) { const P = bx(m), C = cy(m), n = Math.floor(ww / 0.3);
  const ball = (x, y, z, s, col, o) => put(M.mm(m, M.T(x, y, z), M.S(s)), col, Object.assign({ mesh: 'ball' }, o || {}));
  if (kind === 'bakery') { for (let i = 0; i < n; i++) { const x = wx - ww / 2 + 0.2 + i * 0.3; put(M.mm(m, M.T(x, 0.84, -0.12), M.RY(r() * 0.6), M.S(0.24, 0.15, 0.13)), [0.72, 0.46, 0.2], { mesh: 'ball' }); if (i % 2) put(M.mm(m, M.T(x, 1.56, -0.2), M.RZ(1.3 + r() * 0.3), M.S(0.09, 0.52, 0.09)), [0.78, 0.55, 0.26], { mesh: 'ball' }); else C(x, 1.5, -0.2, 0.2, 0.12, [0.93, 0.86, 0.78]); }
    P(wx - ww / 2 + 0.3, 0.3, 1.0, 0.5, 0.34, 0.36, T_WOOD, { mat: 'planks', matS: 0.5 }); for (let i = 0; i < 5; i++) put(M.mm(m, M.T(wx - ww / 2 + 0.16 + i * 0.07, 0.62, 1.0), M.RZ(0.12 * (i - 2)), M.S(0.07, 0.62, 0.07)), [0.8, 0.56, 0.26], { mesh: 'ball' }); }
  if (kind === 'cafe') { for (let i = 0; i < n; i += 2) { const x = wx - ww / 2 + 0.25 + i * 0.3; C(x, 0.84, -0.12, 0.12, 0.16, [0.95, 0.95, 0.93], { spec: 0.6 }); C(x + 0.24, 0.8, -0.1, 0.2, 0.06, [0.9, 0.86, 0.8]); }
    for (const tx of [wx - 0.9, wx + 0.9]) { C(tx, 0.36, 1.25, 0.06, 0.72, T_IRON); C(tx, 0.73, 1.25, 0.72, 0.04, [0.9, 0.9, 0.88], { spec: 0.5 }); C(tx, 0.02, 1.25, 0.4, 0.04, T_IRON); C(tx - 0.12, 0.8, 1.2, 0.08, 0.1, [0.95, 0.95, 0.93]);
      for (const s of [-1, 1]) { const cx = tx + s * 0.62; P(cx, 0.44, 1.25, 0.38, 0.04, 0.38, T_WOOD, { mat: 'wood', matS: 0.4, mesh: 'rbox' }); P(cx + s * 0.18, 0.7, 1.25, 0.03, 0.5, 0.36, T_WOOD, { mat: 'wood', matS: 0.4 }); for (const a of [-1, 1]) for (const b of [-1, 1]) P(cx + a * 0.16, 0.21, 1.25 + b * 0.16, 0.03, 0.42, 0.03, T_IRON); } }
    C(wx, 1.2, 1.3, 0.05, 2.4, [0.82, 0.8, 0.76]); put(M.mm(m, M.T(wx, 2.36, 1.3), M.S(2.5, 0.5, 2.5)), [0.9, 0.86, 0.74], { mesh: 'cone', mat: 'cloth', matS: 0.6 }); }
  if (kind === 'flowers') { const cols = [[0.95, 0.3, 0.42], [0.98, 0.8, 0.22], [0.96, 0.96, 0.94], [0.65, 0.38, 0.85], [0.98, 0.55, 0.2], [0.9, 0.2, 0.2]];
    for (let t = 0; t < 3; t++) { P(wx, 0.2 + t * 0.26, 0.5 + (2 - t) * 0.3, ww * 0.9, 0.04, 0.3, T_WOOD, { mat: 'wood', matS: 0.6 }); for (let i = 0; i < Math.floor(ww * 0.9 / 0.36); i++) { const x = wx - ww * 0.42 + 0.14 + i * 0.36, z = 0.5 + (2 - t) * 0.3, y = 0.22 + t * 0.26; C(x, y + 0.13, z, 0.22, 0.26, [0.3, 0.34, 0.38], { spec: 0.6 }); const c = cols[Math.floor(r() * 6)];
        for (let k = 0; k < 6; k++) ball(x + (r() - 0.5) * 0.2, y + 0.36 + r() * 0.16, z + (r() - 0.5) * 0.2, 0.09 + r() * 0.05, k % 3 === 2 ? [0.17, 0.4, 0.15] : c); } }
    for (let i = 0; i < n; i++) { const x = wx - ww / 2 + 0.2 + i * 0.3, c = cols[Math.floor(r() * 6)]; C(x, 0.84, -0.12, 0.16, 0.18, [0.55, 0.32, 0.2]); for (let k = 0; k < 4; k++) ball(x + (r() - 0.5) * 0.14, 1.0 + r() * 0.12, -0.12 + (r() - 0.5) * 0.1, 0.09, k === 3 ? [0.17, 0.4, 0.15] : c); } }
  if (kind === 'books' || kind === 'toys') { const cols = [[0.7, 0.2, 0.18], [0.2, 0.36, 0.62], [0.9, 0.74, 0.24], [0.2, 0.5, 0.3], [0.5, 0.28, 0.56], [0.9, 0.9, 0.86]];
    for (const [y, z] of [[0.76, -0.14], [1.45, -0.2]]) { let x = wx - ww / 2 + 0.1; while (x < wx + ww / 2 - 0.12) { const bw = kind === 'books' ? 0.035 + r() * 0.04 : 0.16 + r() * 0.1, bh = kind === 'books' ? 0.26 + r() * 0.1 : bw; P(x + bw / 2, y + bh / 2, z, bw, bh, kind === 'books' ? 0.2 : bw, cols[Math.floor(r() * 6)], { mesh: kind === 'toys' ? 'rbox' : 'cube', spec: 0.3 }); x += bw + (kind === 'books' ? 0.004 : 0.07); } }
    if (kind === 'books') { P(wx, 0.5, 1.0, 1.3, 0.06, 0.5, T_WOOD, { mat: 'wood', matS: 0.5 }); for (const s of [-1, 1]) { P(wx + s * 0.6, 0.25, 1.0, 0.05, 0.5, 0.46, T_WOOD, { mat: 'wood', matS: 0.5 }); put(M.mm(m, M.T(wx + s * 0.6, 0.12, 0.74), M.RZ(Math.PI / 2), M.S(0.24, 0.05, 0.24)), T_DARK, { mesh: 'cyl' }); } let x = wx - 0.58; while (x < wx + 0.56) { const bw = 0.04 + r() * 0.04; P(x + bw / 2, 0.68, 1.0, bw, 0.28 + r() * 0.06, 0.36, cols[Math.floor(r() * 6)], { spec: 0.3 }); x += bw + 0.004; } }
    else { for (let i = 0; i < 5; i++) { ball(wx + ww / 2 - 0.2 + (r() - 0.5) * 0.3, 2.0 + r() * 0.4, 1.0 + (r() - 0.5) * 0.3, 0.3, cols[i], { spec: 0.7 }); } P(wx + ww / 2 - 0.2, 1.0, 1.0, 0.012, 1.9, 0.012, [0.9, 0.9, 0.9], { noShadow: 1 }); C(wx + ww / 2 - 0.2, 0.06, 1.0, 0.3, 0.12, T_IRON); } }
  if (kind === 'market' || kind === 'pizza') { const fr = [[0.82, 0.14, 0.12], [0.96, 0.56, 0.12], [0.5, 0.72, 0.2], [0.95, 0.84, 0.25], [0.5, 0.2, 0.5]];
    if (kind === 'market') { for (let i = 0; i < Math.floor(ww / 0.66); i++) { const x = wx - ww / 2 + 0.36 + i * 0.66, c = fr[i % 5]; put(M.mm(m, M.T(x, 0.52, 0.72), M.RX(0.3), M.S(0.6, 0.26, 0.5)), T_WOOD, { mat: 'planks', matS: 0.45 }); P(x, 0.2, 0.74, 0.56, 0.4, 0.44, T_WOODD, { mat: 'planks', matS: 0.5 });
        for (let k = 0; k < 14; k++) ball(x + (r() - 0.5) * 0.44, 0.66 + r() * 0.07 - (k % 4) * 0.02, 0.72 + ((k % 4) - 1.5) * 0.1, 0.11, [c[0] * (0.9 + r() * 0.2), c[1] * (0.9 + r() * 0.2), c[2]], { spec: 0.5 }); }
      for (let i = 0; i < n; i++) C(wx - ww / 2 + 0.2 + i * 0.3, 0.84, -0.12, 0.14, 0.2, [[0.75, 0.2, 0.15], [0.9, 0.8, 0.5], [0.3, 0.5, 0.3]][i % 3], { spec: 0.6 }); }
    else { for (let i = 0; i < n; i += 2) { const x = wx - ww / 2 + 0.3 + i * 0.3; C(x, 0.78, -0.12, 0.34, 0.03, [0.86, 0.7, 0.4]); C(x, 0.8, -0.12, 0.29, 0.02, [0.8, 0.22, 0.14]); } for (let i = 0; i < 4; i++) P(wx + ww / 2 - 0.3, 0.05 + i * 0.07, 1.0, 0.5, 0.06, 0.5, [0.8, 0.72, 0.56], { mesh: 'rbox' }); } }
  if (kind === 'barber') { const px = wx - ww / 2 - 0.1; C(px, 1.6, 0.26, 0.2, 0.9, [0.95, 0.95, 0.93], { spec: 0.6 }); for (let i = 0; i < 7; i++) put(M.mm(m, M.T(px, 1.22 + i * 0.125, 0.26), M.RY(i * 0.9), M.RZ(0.5), M.S(0.215, 0.05, 0.215)), i % 2 ? [0.8, 0.14, 0.12] : [0.14, 0.26, 0.7], { mesh: 'cyl' }); C(px, 2.1, 0.26, 0.24, 0.1, [0.75, 0.75, 0.78], { spec: 0.9 }); C(px, 1.1, 0.26, 0.24, 0.1, [0.75, 0.75, 0.78], { spec: 0.9 });
    for (let i = 0; i < n; i += 2) C(wx - ww / 2 + 0.25 + i * 0.3, 0.86, -0.12, 0.09, 0.24, [[0.2, 0.5, 0.7], [0.8, 0.7, 0.3], [0.3, 0.6, 0.4]][i % 3], { spec: 0.8 }); } }
// a board that stands on the pavement
function tBoard(x, z, yaw) { const m = M.mm(M.T(x, TW.Y, z), M.RY(yaw)); for (const s of [-1, 1]) { put(M.mm(m, M.T(0, 0.48, s * 0.17), M.RX(s * 0.3), M.S(0.56, 1.0, 0.03)), T_WOODD, { mat: 'wood', matS: 0.5 }); put(M.mm(m, M.T(0, 0.48, s * 0.17), M.RX(s * 0.3), M.T(0, 0.02, s * 0.02), M.RY(s > 0 ? 0 : Math.PI), M.S(0.46, 0.7, 1)), [1, 1, 1], { mesh: 'quad', tex: TX.sg_menu, noShadow: 1 }); } }
// ---------------------------------------------------------------- clock tower closing the street, hills beyond
function tTower(z, T) { const m = M.T(0, 0, z), P = bx(m), C = cy(m), st = { mat: 'stone', matS: 1.6 }, B = [0.74, 0.7, 0.62];
  P(0, 0.3, 0, 30, 0.6, 12, T_STONE, st); for (let i = 0; i < 4; i++) P(0, 0.08 + i * 0.16, 6.3 + (3 - i) * 0.34, 9, 0.16, 0.36, T_STONE, st);
  P(0, 5.6, -1, 24, 10, 8, B, st); P(0, 10.9, -1, 24.6, 0.6, 8.6, [0.84, 0.82, 0.76], st); for (let i = -4; i <= 4; i++) { if (i === 0) continue; P(i * 2.6, 6.6, 3.06, 1.3, 3.2, 0.1, T_GLASS, { spec: 0.95, noShadow: 1 }); P(i * 2.6, 6.6, 3.03, 1.6, 3.5, 0.1, [0.86, 0.84, 0.78]); P(i * 2.6, 2.6, 3.06, 1.3, 2.4, 0.1, T_GLASS, { spec: 0.95, noShadow: 1 }); }
  for (const s of [-1, 1]) for (const k of [1.6, 4.2]) C(s * k, 3.6, 4.0, 0.7, 6.0, [0.86, 0.84, 0.78], st); P(0, 6.9, 4.0, 10.4, 0.7, 1.2, [0.86, 0.84, 0.78], st); put(M.mm(m, M.T(0, 8.2, 4.0), M.S(10.8, 1.9, 1.2)), [0.86, 0.84, 0.78], Object.assign({ mesh: 'prism' }, st)); P(0, 2.2, 3.06, 2.4, 4.0, 0.14, [0.26, 0.16, 0.1], { mat: 'planks', matS: 1.4 });
  P(0, 16, -1, 5.6, 11, 5.6, B, st); P(0, 21.7, -1, 6.3, 0.5, 6.3, [0.84, 0.82, 0.76], st); put(M.mm(m, M.T(0, 24.2, -1), M.RY(Math.PI / 4), M.S(6.2, 4.6, 6.2)), [0.2, 0.3, 0.32], { mesh: 'cone', mat: 'shingle', matS: 1.2 }); C(0, 27, -1, 0.12, 1.6, [0.8, 0.68, 0.3], { spec: 0.9 });
  C(0, 18.4, 1.82, 4.0, 0.1, [0.95, 0.93, 0.86]); put(M.mm(m, M.T(0, 18.4, 1.86), M.RX(Math.PI / 2), M.S(4.0, 0.1, 4.0)), [0.95, 0.93, 0.86], { mesh: 'cyl', noShadow: 1 }); put(M.mm(m, M.T(0, 18.4, 1.9), M.RX(Math.PI / 2), M.S(4.3, 0.06, 4.3)), [0.2, 0.2, 0.22], { mesh: 'cyl' }); put(M.mm(m, M.T(0, 18.4, 1.93), M.RX(Math.PI / 2), M.S(3.9, 0.06, 3.9)), [0.96, 0.94, 0.88], { mesh: 'cyl', noShadow: 1, em: 0.25 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; put(M.mm(m, M.T(Math.sin(a) * 1.68, 18.4 + Math.cos(a) * 1.68, 1.97), M.RZ(-a), M.S(i % 3 ? 0.06 : 0.12, 0.3, 0.02)), [0.1, 0.1, 0.12], { noShadow: 1 }); }
  const hA = -((T || 0) / 3600 + 4.9) / 12 * 6.283, mA = -((T || 0) / 60 + 0.42) * 6.283 / 1; put(M.mm(m, M.T(0, 18.4, 2.0), M.RZ(hA), M.T(0, 0.5, 0), M.S(0.13, 1.0, 0.02)), [0.08, 0.08, 0.1], { noShadow: 1 }); put(M.mm(m, M.T(0, 18.4, 2.02), M.RZ(mA), M.T(0, 0.72, 0), M.S(0.08, 1.44, 0.02)), [0.08, 0.08, 0.1], { noShadow: 1 }); }
function tFar(zEnd) { const r = rng(4242); for (let i = 0; i < 9; i++) { const x = -70 + i * 17 + r() * 6, h = 9 + r() * 12; put(M.mm(M.T(x, h * 0.3, zEnd - 30 - r() * 20), M.S(40 + r() * 20, h * 2, 26)), [0.2 + r() * 0.04, 0.36 + r() * 0.08, 0.2], { mesh: 'ball', mat: 'leaves', matS: 6, noShadow: 1 }); }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const k = 0.8 + r() * 0.3; put(M.mm(M.T(s * (11 + r() * 3), 7 + r() * 2, zEnd + 4 + i * 2.2 - r()), M.S(5, 6, 5)), [T_LEAF[0] * k, T_LEAF[1] * k, T_LEAF[2] * k], { mesh: 'ball', mat: 'leaves', matS: 1.2 }); } }
// ---------------------------------------------------------------- the whole street
const TOWN_PLAN = { R: [['flowers', 5.6, 1, 'gable'], ['market', 6.4, 2, 'flat'], ['bakery', 6.6, 2, 'flat'], ['toys', 6.0, 1, 'gable'], ['books', 7.0, 2, 'flat'], ['cafe', 6.2, 2, 'gable'], ['barber', 5.6, 1, 'flat'], ['pizza', 6.4, 2, 'flat']],
  L: [['cafe', 6.8, 2, 'gable'], ['market', 6.2, 2, 'flat'], ['barber', 5.4, 1, 'gable'], ['pizza', 6.4, 2, 'flat'], ['bakery', 6.0, 1, 'gable'], ['books', 6.8, 2, 'flat'], ['flowers', 5.8, 2, 'gable'], ['toys', 6.2, 1, 'flat']] };
// o: { lit: 0..1 lamps + windows, zr: [zmin, zmax] only build this stretch (speed), noCars }
function townStreet(T, cam, o) { o = o || {}; const lit = o.lit || 0, L = [], zr = o.zr || [-70, 30]; const inR = (z, pad) => z > zr[0] - (pad || 0) && z < zr[1] + (pad || 0);
  tGround();
  for (const sd of [1, -1]) { let z = 15; const plan = sd > 0 ? TOWN_PLAN.R : TOWN_PLAN.L; plan.forEach((s, i) => { const w = s[1], zc = z - w / 2; if (inR(zc, w)) tShop(sd, zc, w, { kind: s[0], floors: s[2], roof: s[3], lit, seed: i + (sd > 0 ? 1 : 11) }, L, cam, T); z -= w + (i % 3 === 2 ? 1.6 : 0.02); }); }
  for (let i = 0; i < 6; i++) { const z = 9 - i * 11; if (!inR(z, 4)) continue; for (const sd of [-1, 1]) { tTree(sd * 3.95, z + (sd > 0 ? 0 : -5.5), i * 2 + (sd > 0 ? 0 : 1), 0.92 + ((i * 7 + sd) % 3) * 0.06); tLamp(sd * 3.75, z + (sd > 0 ? -3.0 : 0.2), lit, L, cam); } }
  tBench(4.2, -4.6, -Math.PI / 2); tBin(3.9, -6.3); tHydrant(3.72, -2.6); tMailbox(-3.95, 2.0, Math.PI / 2); tBench(-4.15, -3.4, Math.PI / 2); tBin(-3.9, -7.6); tPlanter(5.9, -7.2, 1.6, 3); tPlanter(-5.95, 6.2, 1.4, 5); tBoard(5.55, 1.9, -1.9); tBoard(-4.7, 9.0, 1.3);
  tBike(4.1, -6.0, 0.25, [0.75, 0.16, 0.14]); tBike(-3.85, -12.5, 2.9, [0.14, 0.4, 0.62]); tBench(4.2, -17.5, -Math.PI / 2); tHydrant(-3.72, -20.5); tBin(3.9, -26);
  if (!o.noCars) { tCar(2.25, -8.2, 0, [0.72, 0.13, 0.11]); tCar(-2.25, -16.5, Math.PI, [0.16, 0.3, 0.52]); tCar(2.25, -21.5, 0, [0.9, 0.88, 0.82]); tCar(-2.25, 9.5, Math.PI, [0.2, 0.42, 0.3]); }
  tBunting(-3.5, 6.4, 1, T); tBunting(-13, 6.6, 2, T); tBunting(-23, 6.4, 3, T);
  for (const [x, z, a, s] of [[1.2, 3.4, 0.6, 1], [1.5, 3.1, 2.4, 2], [0.8, 2.8, 4.0, 3], [-4.6, -1.0, 1.0, 4], [4.9, 5.6, 5.0, 5]]) tPigeon(x, Math.abs(x) > 3.3 ? TW.Y : 0, z, a, T, s);
  tTower(-64, T); tFar(-64);
  return { L }; }
