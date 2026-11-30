// ANG HULING JEEP: a provincial road at night in the rain. The road runs along z; the jeep drives toward +z in the lane x = -1.5 (its kerb side is -x).
// The street is endless (built in 10 m cells around the camera). Cell 0 is THE KANTO (streetlight, waiting shed, side street, sari-sari store);
// cell IB is the stop where Paolo boards (market wall, shed, JEEP STOP sign). Everything is built like the old Stickman sets, then shown in big pixels.
'use strict';
const HM = (name, s, o) => Object.assign({ mat: name, matS: s || 1 }, o || {});
let HJ_DAY = 0; const DT = c => HJ_DAY ? [c[0] * 2.2, c[1] * 2.6, c[2] * 1.8] : c; const CL = 10, ROADW = 3.2, LANE = -1.5, IB = -15, ZB = IB * CL;
const AMBER = [1, 0.62, 0.28], COOLW = [0.75, 0.95, 1.0], WARMW = [1, 0.84, 0.58], HWOOD = [0.3, 0.2, 0.13], HIRON = [0.07, 0.075, 0.08];
// the smear a lamp leaves on a wet road: a soft streak on the ground between the eye and the lamp, pointing at the eye
function hjRefl(p, col, hdr, cam, w, len) { const cy = Math.max(0.15, cam.eye[1]), t = cy / (cy + p[1]), rx = lerp(cam.eye[0], p[0], t), rz = lerp(cam.eye[2], p[2], t), dx = cam.eye[0] - rx, dz = cam.eye[2] - rz, l = Math.hypot(dx, dz) || 1, fx = dx / l, fz = dz / l;
  const Lg = Math.min(70, (len || 1) * 0.3 * l * l / cy + 0.6), ww = (w || 1) * (0.05 * l + 0.05), k = Math.min(1, l / 1.5);
  putB([-fz * ww, 0, fx * ww, 0, fx * Lg, 0, fz * Lg, 0, 0, 1, 0, 0, rx - fx * Lg * 0.12, 0.02, rz - fz * Lg * 0.12, 1], col, 1, { tex: TX.soft, add: 1, hdr: hdr * k, noFog: 1 }); }
// rain that stays put in the world while the camera travels. skip(x, z) = true where no rain falls (inside the jeep)
function hjRain(T, cam, k, flash, skip) { if (!(k > 0)) return; const n = Math.round(260 * k), ex = cam.eye[0], ez = cam.eye[2], Wd = 15, Hh = 7.5;
  for (let i = 0; i < n; i++) { const hx = psH(i, 1, 1) * Wd, hz = psH(i, 2, 2) * Wd, x = ex + ((hx - ex) % Wd + Wd) % Wd - Wd / 2, z = ez + ((hz - ez) % Wd + Wd) % Wd - Wd / 2; if ((skip && skip(x, z)) || (x - ex) * (x - ex) + (z - ez) * (z - ez) < 6.2) continue; const y = Hh - ((T * 13 + psH(i, 3, 3) * Hh) % Hh);
    put(M.mm(M.T(x + (Hh - y) * 0.15, y, z), M.RZ(-0.15), M.S(0.012, 0.6, 0.012)), [0.5, 0.6, 0.75], { em: 0.1 + 2.2 * (flash || 0), noShadow: 1 }); }
  for (let i = 0; i < 26 * k; i++) { const per = 0.5 + psH(i, 5, 5) * 0.4, ph = (T / per + psH(i, 6, 6)) % 1, c = Math.floor(T / per + psH(i, 6, 6)), hx = psH(i, c, 7) * Wd, hz = psH(i, c, 8) * Wd, x = ex + ((hx - ex) % Wd + Wd) % Wd - Wd / 2, z = ez + ((hz - ez) % Wd + Wd) % Wd - Wd / 2; if (Math.abs(x) > ROADW || (skip && skip(x, z))) continue;
    put(M.mm(M.T(x, 0.006, z), M.RX(Math.PI / 2), M.S(0.06 + ph * 0.5, 0.06 + ph * 0.5, 0.06)), [0.3, 0.36, 0.46], { mesh: 'ring', noShadow: 1, em: 0.12 * (1 - ph) }); } }
// a utility pole; with o.lamp a street light on an arm reaching over the road (sd = which way the arm points). o.k = brightness, o.col, o.wet = smear on the road
function hjPole(x, z, sd, T, L, cam, o) { o = o || {}; const k = o.k === undefined ? 1 : o.k, col = o.col || AMBER, Hp = 7.2;
  put(M.mm(M.T(x, Hp / 2, z), M.S(0.24, Hp, 0.24)), [0.4, 0.4, 0.38], { mesh: 'cyl', mat: 'concrete', matS: 0.9 }); box(x, Hp - 0.5, z, 1.8, 0.1, 0.1, [0.24, 0.18, 0.12], HM('wood')); box(x, Hp - 1.25, z, 1.3, 0.09, 0.09, [0.24, 0.18, 0.12], HM('wood'));
  for (const kx of [-0.8, -0.28, 0.28, 0.8]) put(M.mm(M.T(x + kx, Hp - 0.38, z), M.S(0.08, 0.16, 0.08)), [0.8, 0.82, 0.8], { mesh: 'cyl', spec: 1 });
  if (o.trans) { put(M.mm(M.T(x - sd * 0.36, Hp - 2.2, z), M.S(0.5, 0.82, 0.5)), [0.36, 0.38, 0.4], { mesh: 'cyl', mat: 'kalawang', spec: 0.5 }); box(x - sd * 0.16, Hp - 2.2, z, 0.3, 0.08, 0.08, HIRON, {}); }
  put(M.mm(M.T(x + sd * 0.125, 1.7, z), M.RY(sd * Math.PI / 2), M.S(0.24, 0.34, 1)), [0.9, 0.88, 0.78], { mesh: 'quad', tex: TX.hj_poster, noShadow: 1 });
  const out = { top: [x, Hp - 0.3, z] };
  if (o.lamp) { const lx = x + sd * 1.7, ly = 5.3; tube([x, 5.75, z], [lx, ly + 0.12, z], 0.03, [0.3, 0.32, 0.3], { stud: 0 }); tube([x, 4.9, z], [x + sd * 0.8, ly + 0.2, z], 0.016, [0.3, 0.32, 0.3], { stud: 0 });
    box(lx, ly + 0.06, z, 0.56, 0.1, 0.26, [0.4, 0.42, 0.4], { spec: 0.5 }); box(lx, ly - 0.01, z, 0.44, 0.05, 0.17, col, { em: 0.15 + 3 * k, noShadow: 1 });
    if (k > 0.01) { glowB([lx, ly - 0.03, z], 0.9, col, 2.0 * k, cam); glowB([lx, ly - 0.03, z], 3.8, col, 0.2 * k, cam); hazeB([lx, ly - 2.6, z], 4.4, 5.3, col, 1, cam, { add: 1, hdr: 0.045 * k, noFog: 1 });
      if (o.light !== 0) L.push({ p: [lx, ly - 0.6, z], r: 13, c: col, i: 20 * k }); if (o.wet) hjRefl([lx, ly, z], col, 0.26 * k * o.wet, cam, 0.6, 1); }
    out.lamp = [lx, ly, z]; }
  return out; }
function hjBanana(x, z, s, T, wind) { tube([x, 0, z], [x + 0.05 * s, 1.9 * s, z], 0.09 * s, [0.3, 0.38, 0.18], { stud: 0, mat: 'bark' }); for (let i = 0; i < 5; i++) { const a = [2.9, 3.6, 2.2, 4.4, 1.2][i] + x, t = [0.25, 0.5, 0.7, 0.1, 0.45][i] + Math.sin(T * 2.3 + i + z) * 0.1 * (0.4 + (wind || 0));
    put(M.mm(M.T(x, 1.85 * s, z), M.RY(a), M.RZ(t), M.T(0.72 * s, 0, 0), M.S(1.45 * s, 0.03, 0.44 * s)), [0.12, 0.34, 0.11], HM('leaf', 1, { mesh: 'sphere', spec: 0.4 })); } }
function hjPalm(x, z, hgt, seed, T) { let p = [x, 0, z]; const lean = (psH(seed, 3) - 0.5) * 0.5, lz = (psH(seed, 4) - 0.5) * 0.4; for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, q = [x + lean * hgt * t * t, hgt * t, z + lz * hgt * t * t]; tube(p, q, 0.14 - i * 0.012, [0.3, 0.27, 0.22], { stud: 0, mat: 'bark' }); p = q; }
  for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + seed, dr = 0.3 + psH(seed, k) * 0.35 + Math.sin(T * 1.6 + k) * 0.05, A = M.mm(M.T(p[0], p[1], p[2]), M.RY(a), M.RZ(-dr)); put(M.mm(A, M.T(1.0, 0, 0), M.S(2.1, 0.03, 0.5)), [0.1, 0.22, 0.09], HM('leaf', 1, { mesh: 'sphere' })); put(M.mm(A, M.T(1.95, 0, 0), M.RZ(-0.7), M.T(0.7, 0, 0), M.S(1.5, 0.03, 0.4)), [0.09, 0.2, 0.08], HM('leaf', 1, { mesh: 'sphere' })); }
  for (let k = 0; k < 4; k++) put(M.mm(M.T(p[0] + Math.cos(k * 1.6) * 0.2, p[1] - 0.25, p[2] + Math.sin(k * 1.6) * 0.2), M.S(0.28, 0.3, 0.28)), [0.2, 0.26, 0.1], { mesh: 'sphere' }); }
function hjTree(x, z, s, seed) { tube([x, 0, z], [x + 0.2, 2.2 * s, z + 0.1], 0.17 * s, [0.2, 0.15, 0.1], { stud: 0, mat: 'bark' }); for (let i = 0; i < 4; i++) put(M.mm(M.T(x + (psH(seed, i, 1) - 0.5) * 2.2 * s, (2.9 + psH(seed, i, 2) * 1.5) * s, z + (psH(seed, i, 3) - 0.5) * 2.2 * s), M.S(3.2 * s, 2.4 * s, 3.2 * s)), DT([0.05, 0.11, 0.06]), HM('leaf', 1.6, { mesh: 'sphere' })); }
// a house: hollow-block or plastered box under a yero roof that slopes to the road. xf = x of its front wall, sd = -1 left of the road / +1 right
function hjHouse(xf, z, sd, w, seed, o) { o = o || {}; const d = 5.2, cx = xf + sd * d / 2, h = 2.7 + psH(seed, 1) * 0.4, pal = [[0.5, 0.52, 0.48], [0.56, 0.5, 0.42], [0.42, 0.5, 0.52], [0.55, 0.55, 0.5], [0.5, 0.42, 0.4]][seed % 5], blk = psH(seed, 2) > 0.5, xw = xf - sd * 0.03;
  box(cx, h / 2, z, d, h, w, blk ? [0.5, 0.5, 0.48] : pal, HM(blk ? 'block' : 'plaster')); put(M.mm(M.T(cx - sd * 0.35, h + 0.45, z), M.RZ(sd * 0.17), M.S(d + 1.5, 0.05, w + 0.7)), [0.42, 0.44, 0.46], HM('roof', 1, { spec: 0.3 }));
  const wz = z + w * 0.2, dz = z - w * 0.24, lit = o.lit ? 1 : 0; box(xw, 1.55, wz, 0.06, 0.95, 1.15, lit ? [1, 0.66, 0.3] : [0.03, 0.035, 0.04], { em: lit ? 0.9 : 0, spec: 0.6 }); for (let k = 0; k < 5; k++) box(xw - sd * 0.02, 1.17 + k * 0.19, wz, 0.03, 0.035, 1.15, [0.3, 0.3, 0.3], { noShadow: 1 });
  box(xw - sd * 0.01, 1.55, wz, 0.05, 1.07, 0.07, HWOOD, { noShadow: 1 }); for (const k of [-1, 1]) { box(xw - sd * 0.01, 1.55 + k * 0.5, wz, 0.07, 0.07, 1.27, HWOOD, { noShadow: 1 }); box(xw - sd * 0.01, 1.55, wz + k * 0.6, 0.07, 1.07, 0.07, HWOOD, { noShadow: 1 }); }
  box(xw, 1.0, dz, 0.06, 2.0, 0.86, [0.34, 0.24, 0.15], HM('tabla')); box(xw - sd * 0.03, 1.0, dz + 0.32, 0.04, 0.08, 0.05, [0.6, 0.55, 0.3], { spec: 0.8, noShadow: 1 });
  // low front wall and a rusty gate
  box(sd * 4.6, 0.55, z + 0.7, 0.14, 1.1, w - 2.0, [0.46, 0.46, 0.44], HM('block')); box(sd * 4.6, 0.72, z - w / 2 + 0.75, 0.05, 1.4, 1.3, [0.34, 0.22, 0.15], HM('kalawang', 0.8)); }
// one lot beside the road (10 m of frontage)
function hjLot(i, sd, T, o) { const zc = i * CL, seed = Math.abs(i * 7 + (sd > 0 ? 3 : 0)) + 1, h = psH(i, sd, 11), xs = sd * 4.6;
  if (h < 0.42) hjHouse(sd * 6.1, zc, sd, 6.2 + psH(i, sd, 12) * 2, seed, { lit: psH(i, sd, 13) > 0.86 });
  else if (h < 0.62) { for (let k = 0; k < 14; k++) { const z = zc - 4.6 + k * 0.7; tube([xs, 0, z], [xs + psH(k, i, 2) * 0.06, 1.15 + psH(k, i, 5) * 0.25, z], 0.03, [0.34, 0.28, 0.15], { stud: 0, mat: 'kawayan' }); } tube([xs, 0.85, zc - 4.7], [xs, 0.85, zc + 4.7], 0.022, [0.34, 0.28, 0.15], { stud: 0, mat: 'kawayan' });
    hjBanana(sd * 5.9, zc - 2.4, 1.1, T, 0.4); hjBanana(sd * 6.8, zc + 1.2, 0.9, T, 0.4); hjTree(sd * 9, zc + 2, 1.2, seed); }
  else if (h < 0.82) { box(xs, 0.95, zc, 0.16, 1.9, 9.6, [0.47, 0.47, 0.45], HM('plaster')); box(xs - sd * 0.02, 0.9, zc + 1.5, 0.2, 1.8, 2.4, [0.3, 0.2, 0.15], HM('kalawang', 0.9)); for (const k of [-1, 1]) box(xs, 1.05, zc + 1.5 + k * 1.3, 0.24, 2.1, 0.24, [0.5, 0.5, 0.47], HM('plaster')); hjTree(sd * 8, zc - 2, 1.4, seed); hjHouse(sd * 9.5, zc + 1, sd, 6, seed + 2, {}); }
  else { hjPalm(sd * 6.5, zc - 2, 6.5 + psH(i, sd, 14) * 2, seed, T); if (psH(i, sd, 15) > 0.4) hjPalm(sd * 9, zc + 3, 8, seed + 5, T); for (let k = 0; k < 9; k++) { const x = sd * (4.8 + psH(k, i, 16) * 3), z = zc - 4.5 + psH(k, i, 17) * 9; put(M.mm(M.T(x, 0.35, z), M.S(0.7, 0.9, 0.7)), [0.1, 0.17, 0.07], HM('grass', 1, { mesh: 'cone' })); } } }
// a waiting shed. (cx, cz) = centre, sd = -1: stands left of the road and opens to +x
function hjShed(cx, cz, sd, T, o) { o = o || {}; const hw = 0.9, hl = (o.len || 3.2) / 2, PC = o.col || [0.3, 0.46, 0.33], xb = cx + sd * hw, xr = cx - sd * hw;
  box(cx, 0.06, cz, hw * 2 + 0.3, 0.12, hl * 2 + 0.3, [0.46, 0.46, 0.44], HM('concrete', 1, { spec: 0.3 })); for (const x of [xb, xr]) for (const z of [cz - hl, cz + hl]) box(x, 1.28, z, 0.13, 2.45, 0.13, PC, HM('plaster', 1, { spec: 0.3 }));
  box(xb + sd * 0.02, 1.1, cz, 0.12, 2.1, hl * 2, [0.56, 0.56, 0.5], HM('plaster')); box(xb - sd * 0.045, 0.55, cz, 0.012, 0.86, hl * 2 - 0.14, PC, { noShadow: 1 });
  box(xb - sd * 0.32, 0.52, cz, 0.42, 0.08, hl * 2 - 0.3, [0.5, 0.5, 0.47], HM('concrete', 1, { spec: 0.35 })); for (const k of [-1, 0, 1]) box(xb - sd * 0.32, 0.3, cz + k * (hl - 0.35), 0.36, 0.36, 0.14, [0.44, 0.44, 0.42], HM('concrete'));
  const R = M.mm(M.T(cx - sd * 0.12, 2.66, cz), M.RZ(sd * 0.15)); put(M.mm(R, M.S(hw * 2 + 1.0, 0.04, hl * 2 + 0.7)), [0.45, 0.47, 0.5], HM('roof', 1, { spec: 0.35 })); for (const k of [-1, 1]) { put(M.mm(R, M.T(0, -0.07, k * hl), M.S(hw * 2 + 0.7, 0.09, 0.07)), HWOOD, HM('wood')); put(M.mm(R, M.T(k * hw, -0.07, 0), M.S(0.07, 0.09, hl * 2 + 0.4)), HWOOD, HM('wood')); }
  for (const [dz, y] of [[-0.7, 1.55], [0.55, 1.62]]) put(M.mm(M.T(xb - sd * 0.05, y, cz + dz), M.RY(-sd * Math.PI / 2), M.S(0.4, 0.55, 1)), [0.92, 0.9, 0.84], { mesh: 'quad', tex: TX.hj_poster, noShadow: 1 });
  put(M.mm(M.T(xb - sd * 0.3, 0.44, cz - hl - 0.5), M.S(0.5, 0.76, 0.5)), [0.2, 0.32, 0.5], { mesh: 'cyl', mat: 'kalawang', spec: 0.4 });
  if (o.rain) { const e = M.pt(R, [-sd * (hw + 0.5), -0.03, 0]); for (let k = 0; k < 9; k++) { const z = cz - hl - 0.2 + k * (hl * 2 + 0.4) / 8, t = (T * 1.6 + psH(k, 3, 9)) % 1, y = e[1] - t * t * 2.5; if (y > 0.05) box(e[0], y, z, 0.016, 0.09, 0.016, [0.6, 0.7, 0.85], { em: 0.5, noShadow: 1 }); } } }
// a parked tricycle (motorcycle with a roofed sidecar), nose toward ry
function hjTrike(x, z, ry, col) { const B = M.mm(M.T(x, 0, z), M.RY(ry)), P = jP(B), C = col || [0.16, 0.3, 0.6], wh = (lx, lz, r) => { put(M.mm(B, M.T(lx, r, lz), M.RZ(Math.PI / 2), M.S(r * 2, 0.1, r * 2)), [0.03, 0.03, 0.035], { mesh: 'cyl32' }); put(M.mm(B, M.T(lx, r, lz), M.RZ(Math.PI / 2), M.S(r * 1.1, 0.12, r * 1.1)), [0.5, 0.5, 0.5], { mesh: 'cyl', spec: 0.8 }); };
  wh(0.5, 0.75, 0.28); wh(0.5, -0.6, 0.28); wh(-0.62, -0.3, 0.26); P(0.5, 0.52, 0.05, 0.2, 0.26, 0.9, [0.1, 0.1, 0.11], { mesh: 'rbox', spec: 0.5 }); P(0.5, 0.72, 0.28, 0.24, 0.16, 0.4, [0.6, 0.1, 0.08], { mesh: 'rbox', spec: 0.7 }); P(0.5, 0.72, -0.25, 0.26, 0.09, 0.56, [0.08, 0.08, 0.08], { mesh: 'rbox' });
  tube(M.pt(B, [0.5, 0.3, 0.75]), M.pt(B, [0.5, 1.02, 0.5]), 0.025, [0.5, 0.5, 0.52], { stud: 0, spec: 0.8 }); tube(M.pt(B, [0.2, 1.02, 0.5]), M.pt(B, [0.8, 1.02, 0.5]), 0.02, [0.1, 0.1, 0.1], { stud: 0 }); put(M.mm(B, M.T(0.5, 0.92, 0.62), M.S(0.16, 0.16, 0.1)), [0.9, 0.9, 0.8], { mesh: 'sphere', spec: 1 });
  P(-0.42, 0.42, -0.05, 0.9, 0.5, 1.5, C, HM('kalawang', 0.8, { mesh: 'rbox', spec: 0.4 })); P(-0.42, 1.0, -0.62, 0.86, 0.72, 0.06, C, HM('kalawang', 0.8)); P(-0.86, 1.0, -0.1, 0.04, 0.72, 1.1, C, HM('kalawang', 0.8)); P(-0.1, 1.42, 0.0, 1.62, 0.05, 1.9, [0.75, 0.75, 0.7], HM('kalawang', 1, { spec: 0.3 }));
  P(-0.42, 0.7, -0.3, 0.74, 0.08, 0.5, [0.5, 0.12, 0.1], HM('vinyl')); for (const [lx, lz] of [[0.02, 0.7], [-0.86, 0.7], [0.86, -0.6], [0.86, 0.72]]) tube(M.pt(B, [lx, 0.66, lz]), M.pt(B, [lx, 1.4, lz]), 0.016, [0.5, 0.5, 0.52], { stud: 0, spec: 0.8 }); }
// a closed vendor's cart under a tarp
function hjCart(x, z, ry) { const B = M.mm(M.T(x, 0, z), M.RY(ry)), P = jP(B); P(0, 0.62, 0, 1.3, 0.5, 0.75, [0.3, 0.42, 0.5], HM('kalawang', 0.8)); P(0, 1.0, 0, 1.4, 0.34, 0.85, [0.12, 0.26, 0.6], HM('cloth', 0.6, { mesh: 'rbox' })); for (const k of [-1, 1]) { put(M.mm(B, M.T(k * 0.4, 0.22, 0.42), M.RX(Math.PI / 2), M.S(0.44, 0.05, 0.44)), [0.05, 0.05, 0.05], { mesh: 'cyl32' }); tube(M.pt(B, [k * 0.6, 0.4, -0.35]), M.pt(B, [k * 0.6, 1.9, -0.35]), 0.016, [0.4, 0.4, 0.4], { stud: 0 }); }
  P(0, 1.92, 0, 1.4, 0.03, 0.9, [0.6, 0.2, 0.16], HM('cloth', 0.6)); tube(M.pt(B, [-0.75, 0.9, 0]), M.pt(B, [-1.15, 0.95, 0]), 0.016, [0.4, 0.4, 0.4], { stud: 0 }); }
// one rubber slipper lying at p
function hjTsinelas(p, ry, col, tilt) { const B = M.mm(M.T(p[0], p[1], p[2]), M.RY(ry), M.RZ(tilt || 0)), C = col || [0.1, 0.3, 0.75], Wt = [0.86, 0.86, 0.83];
  put(M.mm(B, M.T(0, 0.009, 0.045), M.S(0.104, 0.018, 0.165)), C, { mesh: 'rbox', spec: 0.3 }); put(M.mm(B, M.T(0, 0.009, -0.068), M.S(0.082, 0.018, 0.13)), C, { mesh: 'rbox', spec: 0.3 });
  put(M.mm(B, M.T(0, 0.0195, 0.045), M.S(0.092, 0.004, 0.152)), Wt, { mesh: 'rbox', noShadow: 1 }); put(M.mm(B, M.T(0, 0.0195, -0.068), M.S(0.07, 0.004, 0.118)), Wt, { mesh: 'rbox', noShadow: 1 });
  const post = M.pt(B, [0.006, 0.042, 0.078]); tube(M.pt(B, [0.006, 0.02, 0.078]), post, 0.006, C, { stud: 0 });
  for (const k of [-1, 1]) { const m = M.pt(B, [k * 0.044, 0.034, 0.005]); tube(post, m, 0.009, C, { stud: 0 }); tube(m, M.pt(B, [k * 0.047, 0.021, -0.022]), 0.008, C, { stud: 0 }); } }
// THE KANTO (cell 0). o: { lamp: 0..1, wet, rain, day, bulb }
function hjKanto(T, L, cam, o) { const wet = o.wet || 0, near = Math.abs(cam.eye[2]) < 45;
  for (const [z0, z1] of [[-5, -4.5], [-0.9, 5]]) box(-3.85, 0.02, (z0 + z1) / 2, 1.3, 0.14, z1 - z0, [0.4, 0.4, 0.38], HM('concrete', 1, { spec: 0.3 + 0.3 * wet })); box(3.85, 0.02, 0, 1.3, 0.14, CL, [0.4, 0.4, 0.38], HM('concrete', 1, { spec: 0.3 + 0.3 * wet }));
  box(-23.2, -0.045, -2.7, 40, 0.1, 3.6, o.day ? [0.2, 0.2, 0.21] : [0.1, 0.1, 0.11], HM('asphalt', 1, { spec: 0.5 + 0.45 * wet }));
  // the corner post with the street light, the shed, and what stands behind it
  const pl = hjPole(-3.75, -0.75, 1, T, L, cam, { lamp: 1, k: o.lamp === undefined ? 1 : o.lamp, wet, trans: 1, light: near ? 1 : 0 }); hjShed(-4.6, 2.3, -1, T, { rain: o.rain });
  box(-6.4, 1.0, 2.6, 0.16, 2.0, 4.6, [0.47, 0.47, 0.45], HM('block')); hjTree(-8.5, 2.5, 1.5, 5); hjHouse(-10.5, 2.5, -1, 6, 4, {}); hjBanana(-6.0, -0.2, 1.0, T, 0.5); hjHouse(-7.2, -8.2, -1, 5.6, 9, {});
  // the sari-sari store across the road, closed for the night
  const xf = 5.0; box(xf + 2.6, 1.65, 0.4, 5.2, 3.3, 7.0, [0.56, 0.5, 0.4], HM('plaster')); put(M.mm(M.T(xf + 2.2, 3.8, 0.4), M.RZ(0.17), M.S(6.9, 0.05, 7.8)), [0.42, 0.44, 0.46], HM('roof', 1, { spec: 0.3 }));
  put(M.mm(M.T(xf - 0.55, 2.2, 1.0), M.RZ(0.3), M.S(1.5, 0.04, 3.3)), [0.5, 0.44, 0.4], HM('roof', 0.8, { spec: 0.3 })); for (const z of [-0.5, 2.5]) tube([xf - 1.15, 0.08, z], [xf - 1.15, 1.98, z], 0.035, HWOOD, { stud: 0, mat: 'wood' });
  box(xf - 0.03, 1.56, 1.0, 0.06, 1.1, 2.2, [0.36, 0.26, 0.16], HM('tabla')); for (let k = 0; k < 9; k++) box(xf - 0.08, 1.56, -0.04 + k * 0.26, 0.02, 1.1, 0.02, [0.1, 0.1, 0.1], { noShadow: 1 }); for (const y of [1.2, 1.9]) box(xf - 0.08, y, 1.0, 0.02, 0.02, 2.2, [0.1, 0.1, 0.1], { noShadow: 1 });
  box(xf - 0.2, 0.98, 1.0, 0.42, 0.06, 2.4, HWOOD, HM('wood', 1, { spec: 0.3 })); for (const z of [0.15, 1.0, 1.85]) jQuad(M.mm(M.T(xf - 0.11, 1.72, z), M.RY(-Math.PI / 2)), 0.3, 0.6, 'hj_sachet'); jQuad(M.mm(M.T(xf - 0.06, 2.84, 1.0), M.RY(-Math.PI / 2)), 1.9, 0.87, 'hj_store'); jQuad(M.mm(M.T(xf - 0.04, 1.6, -0.75), M.RY(-Math.PI / 2)), 0.36, 0.48, 'hj_card');
  box(xf - 0.03, 1.0, -1.9, 0.06, 2.0, 0.9, [0.3, 0.22, 0.14], HM('tabla')); jBench(xf - 0.62, -0.9, Math.PI / 2, 1.5, 0); jCrate(xf - 0.5, 0, 2.75, 0.2, [0.7, 0.12, 0.1], 1); jCrate(xf - 0.5, 0.31, 2.75, -0.1, [0.75, 0.6, 0.1], 0);
  { const k = o.bulb === undefined ? 0.5 : o.bulb, p = [xf - 0.45, 2.15, -1.9]; box(p[0], p[1] + 0.2, p[2], 0.01, 0.4, 0.01, [0.03, 0.03, 0.03], { noShadow: 1 }); put(M.mm(M.T(p[0], p[1], p[2]), M.S(0.07, 0.09, 0.07)), WARMW, { mesh: 'sphere', em: 0.1 + 3 * k, noShadow: 1 });
    if (k > 0.01) { glowB(p, 0.5, WARMW, 1.0 * k, cam); if (near) L.push({ p: [p[0] - 0.2, p[1] - 0.2, p[2]], r: 5.5, c: [1, 0.72, 0.4], i: 5 * k }); if (wet) hjRefl(p, [1, 0.72, 0.4], 0.14 * k * wet, cam, 0.5, 0.6); } }
  hjTrike(3.95, -3.6, 0.06); hjPalm(11, 4, 8, 3, T); hjHouse(6.4, -9.5, 1, 6, 7, {});
  return { pole: pl }; }
// THE STOP where Paolo boards (cell IB): a closed market wall, a shed, the JEEP STOP sign, one cold light
function hjStop(T, L, cam, o) { const z = ZB, wet = o.wet || 0, near = Math.abs(cam.eye[2] - z) < 45, k = o.lamp === undefined ? 1 : o.lamp;
  box(-3.85, 0.02, z, 1.3, 0.14, CL, [0.4, 0.4, 0.38], HM('concrete', 1, { spec: 0.3 + 0.3 * wet })); box(-6.3, 1.8, z, 0.3, 3.6, CL + 0.4, [0.5, 0.48, 0.42], HM('plaster')); box(-6.13, 3.2, z, 0.02, 0.5, CL, [0.3, 0.36, 0.5], { noShadow: 1 });
  for (const dz of [-2.9, 2.9]) { box(-6.12, 1.35, z + dz, 0.05, 2.7, 3.0, [0.34, 0.38, 0.42], HM('roof', 0.5, { spec: 0.4, matR: 1 })); box(-6.1, 2.78, z + dz, 0.1, 0.16, 3.2, [0.2, 0.2, 0.2], {}); }
  hjShed(-4.9, z + 0.9, -1, T, { rain: o.rain, col: [0.22, 0.34, 0.56], len: 3.6 }); hjCart(-5.2, z - 3.3, Math.PI / 2 + 0.1);
  tube([-3.5, 0, z - 1.6], [-3.5, 2.75, z - 1.6], 0.03, [0.5, 0.5, 0.5], { stud: 0, spec: 0.6 }); for (const a of [0, Math.PI]) jQuad(M.mm(M.T(-3.5, 2.45, z - 1.6), M.RY(a), M.T(0, 0, 0.035)), 0.62, 0.43, 'hj_stop');
  const pl = hjPole(-4.2, z - 2.6, 1, T, L, cam, { lamp: 1, k, col: COOLW, wet, light: near ? 1 : 0 }); for (let i = 0; i < 4; i++) put(M.mm(M.T(-4.6 - psH(i, 2, 4) * 0.8, 0.1, z + 3.4 + psH(i, 3, 5) * 1.2), M.RY(i), M.S(0.3, 0.02, 0.2)), [0.6, 0.58, 0.5], { noShadow: 1 });
  return { pole: pl }; }
// the endless street around the camera. o: { wet 0..1, rain, day, lamps 0..1, kanto: {...}, stop: {...}, back, fwd (cells drawn behind / ahead), skip(x, z) for the rain, flash }
function hjStreet(T, cam, L, o) { o = o || {}; HJ_DAY = o.day ? 1 : 0; const wet = o.wet === undefined ? 1 : o.wet, day = o.day || 0, ic = Math.round(cam.eye[2] / CL), i0 = ic - (o.back || 5), i1 = ic + (o.fwd || 5), lk = o.lamps === undefined ? 1 : o.lamps, zm = ic * CL, out = {};
  box(0, -0.05, zm, ROADW * 2, 0.1, 140, day ? [0.2, 0.2, 0.21] : [0.1, 0.1, 0.11], HM('asphalt', 1, { spec: 0.5 + 0.45 * wet })); for (const sd of [-1, 1]) box(sd * 34.5, -0.07, zm, 60, 0.12, 140, day ? [0.26, 0.26, 0.18] : [0.16, 0.17, 0.11], HM('dirt', 1.5, { spec: 0.2 + 0.3 * wet }));
  let prev = null;
  for (let i = i0; i <= i1; i++) { const zc = i * CL;
    if (i === 0) out.kanto = hjKanto(T, L, cam, Object.assign({ wet, rain: o.rain, day }, o.kanto || {})); else { if (i === IB) out.stop = hjStop(T, L, cam, Object.assign({ wet, rain: o.rain }, o.stop || {})); else { box(-3.85, 0.02, zc, 1.3, 0.14, CL, [0.4, 0.4, 0.38], HM('concrete', 1, { spec: 0.3 + 0.3 * wet })); hjLot(i, -1, T, o); }
      box(3.85, 0.02, zc, 1.3, 0.14, CL, [0.4, 0.4, 0.38], HM('concrete', 1, { spec: 0.3 + 0.3 * wet })); hjLot(i, 1, T, o); }
    if (wet) for (let k = 0; k < 2; k++) put(M.mm(M.T((psH(i, k, 21) - 0.5) * 5, 0.004, zc + (psH(i, k, 22) - 0.5) * 9), M.S(0.9 + psH(i, k, 23) * 1.4, 0.004, 0.6 + psH(i, k, 24) * 1.2)), day ? [0.36, 0.4, 0.44] : [0.02, 0.03, 0.045], { mesh: 'cyl32', spec: 1, noShadow: 1 });
    // poles along the left side at the far end of every cell; every third one carries a light
    const pz = zc + 5, lamp = ((i % 3) + 3) % 3 === 1 && i !== 0 && i !== -1 && i !== IB && i !== IB - 1, d = Math.abs(pz - cam.eye[2]), p = hjPole(-4.25, pz, 1, T, L, cam, { lamp, k: lk * (0.9 + 0.1 * Math.sin(T * 3 + i)), wet, light: d < 26 ? 1 : 0, trans: i % 4 === 0 });
    if (prev) jWires(prev.top, p.top, 5, { sag: 0.35 }); prev = p; }
  hjRain(T, cam, o.rain || 0, o.flash, o.skip); return out; }

// ------------------------------------------------------------------ THE JEEP
// Local frame: +z = front, the driver sits on +x, the kerb side is -x. Floor at y 0.6, benches along both sides, way in at the back (z -2.55).
const JP_ = { F: 0.6, SX: 0.58, SZ: [-2.15, -1.55, -0.95, -0.35, 0.22], SITH: 0.42, DRV: [0.4, 0.95], MIR: [0, 1.91, 1.49], MW: 0.6, MH: 0.28, MT: 0.16, ROOF: 2.05 };
// o: { sc: scale (for the small copy behind the mirror), mini: cabin only, il: cabin light 0..1, hl: headlights 0..1, tl: tail lights, roll: wheel angle, wip: wiper angle (-1..1) or null,
//      portal: the mirror is an opening (the small empty cabin shows behind it), glass: the windshield is black, noRoof, body: paint }
function hjJeep(B, T, cam, L, o) { o = o || {}; const sc = o.sc || 1, mini = !!o.mini, F = JP_.F, P = (x, y, z) => M.pt(B, [x, y, z]), jb = (x, y, z, sx, sy, sz, col, q) => put(M.mm(B, M.T(x, y, z), M.S(sx, sy, sz)), col, q), jt = (a, b, r, col, q) => tube(P(a[0], a[1], a[2]), P(b[0], b[1], b[2]), r * sc, col, Object.assign({ stud: 0 }, q || {}));
  const BODY = o.body || [0.3, 0.42, 0.4], RUST = HM('kalawang', 1, { spec: 0.35 }), CHR = [0.6, 0.62, 0.64], DARK = [0.05, 0.05, 0.055], SEAT = [0.4, 0.085, 0.07], RED = [0.52, 0.1, 0.07], YEL = [0.7, 0.55, 0.12], il = o.il === undefined ? 1 : o.il, hl = o.hl === undefined ? 1 : o.hl, tl = o.tl === undefined ? 1 : o.tl;
  // ---- the cabin
  jb(0, F - 0.04, -1.0, 1.66, 0.08, 3.1, [0.2, 0.2, 0.21], HM('metal', 1, { spec: 0.4 })); for (let k = 0; k < 7; k++) jb(0, F + 0.004, -2.4 + k * 0.45, 0.62, 0.006, 0.03, [0.33, 0.33, 0.34], { noShadow: 1 });
  for (const sx of [-1, 1]) { jb(sx * 0.84, 0.97, -1.0, 0.05, 0.82, 3.1, BODY, RUST); if (!mini) { jb(sx * 0.87, 1.22, -1.0, 0.012, 0.1, 3.1, RED, { noShadow: 1 }); jb(sx * 0.87, 1.1, -1.0, 0.012, 0.05, 3.1, YEL, { noShadow: 1 }); }
    for (const z of [-2.52, -1.5, -0.5, 0.5]) jb(sx * 0.84, 1.69, z, 0.05, 0.64, 0.07, BODY, RUST); jb(sx * 0.84, 2.0, -1.0, 0.05, 0.1, 3.1, BODY, RUST); jt([sx * 0.845, 1.925, -2.4], [sx * 0.845, 1.925, 0.4], 0.04, [0.5, 0.55, 0.5], { spec: 0.5 });
    jb(sx * 0.62, F + 0.17, -1.0, 0.38, 0.34, 2.96, [0.09, 0.09, 0.1], {}); jb(sx * 0.6, F + 0.375, -1.0, 0.42, 0.07, 2.96, SEAT, HM('vinyl', 1, { spec: 0.4 })); jb(sx * 0.79, 1.2, -1.0, 0.05, 0.34, 2.96, SEAT, HM('vinyl', 1, { spec: 0.4 }));
    jt([sx * 0.34, 1.96, -2.5], [sx * 0.34, 1.96, 0.45], 0.016, CHR, { spec: 0.9 }); for (const z of [-2.3, -1.0, 0.3]) jt([sx * 0.34, 1.96, z], [sx * 0.34, 2.04, z], 0.01, CHR, { spec: 0.9 });
    jb(sx * 0.675, 1.3, -2.55, 0.35, 1.5, 0.05, BODY, RUST); jt([sx * 0.47, 0.7, -2.57], [sx * 0.47, 1.9, -2.57], 0.018, CHR, { spec: 0.9 }); }
  jb(0, 1.98, -2.55, 1.0, 0.14, 0.05, BODY, RUST); if (!o.noRoof) jb(0, 2.085, mini ? -1.0 : o.noFront ? -0.55 : -0.45, 1.78, 0.07, mini ? 3.2 : o.noFront ? 4.1 : 4.3, [0.5, 0.5, 0.46], RUST); jb(0, 2.044, -1.0, 1.62, 0.012, 3.0, [0.62, 0.6, 0.5], { noShadow: 1 });
  jb(0, 0.34, -2.78, 0.86, 0.05, 0.34, [0.25, 0.25, 0.26], HM('metal', 1, { spec: 0.4 })); for (const sx of [-1, 1]) jb(sx * 0.41, 0.46, -2.66, 0.04, 0.26, 0.04, DARK, {});
  { const f = il * (0.86 + 0.1 * Math.sin(T * 23) + 0.06 * Math.sin(T * 37 + 1)); const lc = o.ilc || [0.7, 1, 0.55]; jb(0, 2.02, -1.1, 0.07, 0.035, 0.8, [lc[0] * 0.9 + 0.1, lc[1], lc[2] * 0.9 + 0.1], { em: 0.1 + 2.4 * f, noShadow: 1 }); jb(0, 2.035, -1.1, 0.12, 0.02, 0.9, [0.3, 0.3, 0.3], { noShadow: 1 });
    if (il > 0.01) L.push({ p: P(0, 1.84, -1.1), r: 4.6 * sc, c: lc, i: 2.5 * f }); if (il > 0.01 && !mini) glowB(P(0, 2.0, -1.1), 0.5, lc, 0.5 * f, cam); }
  if (mini) { for (const sx of [-1, 1]) jb(sx * 0.84, 1.3, 0.75, 0.05, 1.5, 0.5, [0.02, 0.025, 0.03], {}); jb(0, 2.085, 0.8, 1.78, 0.07, 0.6, [0.02, 0.025, 0.03], {}); jb(0, 0.56, 0.8, 1.7, 0.08, 0.6, [0.02, 0.025, 0.03], {}); return; }
  // ---- the driver's end
  jb(0, 1.14, 0.56, 1.62, 0.62, 0.07, SEAT, HM('vinyl', 1, { spec: 0.4 })); jb(0, 0.99, 0.9, 1.6, 0.08, 0.5, SEAT, HM('vinyl', 1, { spec: 0.4 })); jb(0, 0.76, 0.9, 1.6, 0.38, 0.5, [0.09, 0.09, 0.1], {}); jb(0, F - 0.04, 1.05, 1.66, 0.08, 1.0, [0.2, 0.2, 0.21], HM('metal', 1, { spec: 0.4 }));
  jb(0, 1.24, 1.46, 1.66, 0.2, 0.22, [0.12, 0.12, 0.13], { spec: 0.3 }); jb(0, 0.9, 1.56, 1.66, 0.6, 0.05, BODY, RUST); jt([0.4, 1.2, 1.42], [0.4, 1.44, 1.12], 0.022, DARK); put(M.mm(B, M.T(0.4, 1.45, 1.1), M.RX(0.5), M.S(0.38, 0.38, 0.38)), DARK, { mesh: 'ring' }); for (const a of [0.5, 2.6, 4.7]) put(M.mm(B, M.T(0.4, 1.45, 1.1), M.RX(0.5), M.RZ(a), M.T(0.09, 0, 0), M.S(0.18, 0.03, 0.014)), DARK, {});
  jb(-0.1, 1.37, 1.44, 0.3, 0.05, 0.17, HWOOD, HM('wood')); for (let k = 0; k < 14; k++) put(M.mm(B, M.T(-0.22 + (k % 7) * 0.04 + (k > 6 ? 0.02 : 0), 1.402 + (k > 6 ? 0.007 : 0), 1.4 + (k > 6 ? 0.06 : 0) + psH(k, 3) * 0.02), M.RZ((psH(k, 4) - 0.5) * 0.3), M.S(0.042, 0.008, 0.042)), psH(k, 5) > 0.3 ? [0.8, 0.62, 0.2] : [0.7, 0.7, 0.72], { mesh: 'cyl', spec: 1, noShadow: 1 });
  put(M.mm(B, M.T(-0.5, 1.42, 1.47), M.S(0.07, 0.16, 0.07)), [0.86, 0.86, 0.8], { mesh: 'cone' }); put(M.mm(B, M.T(-0.5, 1.51, 1.47), M.S(0.05, 0.05, 0.05)), [0.86, 0.86, 0.8], { mesh: 'sphere' }); jb(-0.62, 1.37, 1.47, 0.03, 0.05, 0.03, [1, 0.2, 0.12], { em: 2.2, noShadow: 1 }); L.push({ p: P(-0.55, 1.5, 1.3), r: 1.7, c: [1, 0.25, 0.15], i: 1.1 });
  for (const sx of [-1, 1]) { jb(sx * 0.83, 1.72, 1.56, 0.07, 0.74, 0.07, BODY, RUST); jb(sx * 0.84, 0.92, 1.05, 0.05, 0.72, 1.0, BODY, RUST); jb(sx * 0.84, 2.0, 1.05, 0.05, 0.1, 1.0, BODY, RUST); }
  jb(0, o.portal ? 1.555 : 1.62, 1.57, 0.04, o.portal ? 0.41 : 0.54, 0.04, DARK, {}); jb(0, 1.3, 1.58, 1.66, 0.1, 0.06, BODY, RUST);
  // the header over the windshield, with the driver's wide mirror hung in front of it
  { const mw = JP_.MW, mh = JP_.MH, my = JP_.MIR[1], mz = JP_.MIR[2]; if (o.portal) { for (const sx of [-1, 1]) jb(sx * (0.83 + mw / 2) / 2, 1.965, 1.56, 0.83 - mw / 2, 0.23, 0.07, BODY, RUST); jb(0, 2.066, 1.56, mw, 0.028, 0.07, BODY, RUST); }
    else jb(0, 1.965, 1.56, 1.66, 0.23, 0.07, BODY, RUST);
    const MF = M.mm(B, M.T(0, my, mz), M.RX(-JP_.MT)), mf = (x, y, z, sx, sy, sz, col, q) => put(M.mm(MF, M.T(x, y, z), M.S(sx, sy, sz)), col, q);
    for (const k of [-1, 1]) { mf(0, k * (mh / 2 + 0.012), 0, mw + 0.05, 0.026, 0.03, DARK, { spec: 0.6 }); mf(k * (mw / 2 + 0.012), 0, 0, 0.026, mh + 0.05, 0.03, DARK, { spec: 0.6 }); }
    if (!o.portal) mf(0, 0, 0.005, mw, mh, 0.01, [0.06, 0.08, 0.085], { spec: 1 }); jb(0, my + mh / 2 + 0.05, mz + 0.03, 0.03, 0.08, 0.03, DARK, {});
    // a rosary hangs from the mirror and swings with the road
    const sw = Math.sin(T * 2.3) * 0.12 + Math.sin(T * 3.7) * 0.05, R0 = M.mm(B, M.T(0.36, my - mh / 2 - 0.02, mz - 0.03), M.RZ(sw), M.RX(sw * 0.5)); for (let k = 0; k < 9; k++) { const t = k / 8, x = (t - 0.5) * 0.09, y = -0.2 + Math.abs(t - 0.5) * 0.36; put(M.mm(R0, M.T(x, y, 0), M.S(0.016, 0.016, 0.016)), [0.25, 0.14, 0.08], { mesh: 'sphere', noShadow: 1 }); }
    put(M.mm(R0, M.T(0, -0.255, 0), M.S(0.01, 0.07, 0.01)), [0.7, 0.6, 0.3], { spec: 0.9, noShadow: 1 }); put(M.mm(R0, M.T(0, -0.24, 0), M.S(0.04, 0.01, 0.01)), [0.7, 0.6, 0.3], { spec: 0.9, noShadow: 1 });
    jQuad(M.mm(B, M.T(-0.55, 1.975, 1.52), M.RY(Math.PI)), 0.46, 0.09, 'hj_bless'); }
  if (o.glass) { const yb = JP_.MIR[1] - JP_.MH / 2, hw = JP_.MW / 2; jb(0, (1.34 + yb) / 2, 1.6, 1.62, yb - 1.34, 0.012, [0.012, 0.015, 0.02], { spec: 0.9 }); for (const sx of [-1, 1]) jb(sx * (0.81 + hw) / 2, (yb + 1.87) / 2, 1.6, 0.81 - hw, 1.87 - yb, 0.012, [0.012, 0.015, 0.02], { spec: 0.9 }); }
  if (o.wip !== null && o.wip !== undefined) for (const sx of [-1, 1]) { const a = o.wip * 0.95; jt([sx * 0.4, 1.36, 1.6], [sx * 0.4 + Math.sin(a) * 0.4, 1.36 + Math.cos(a) * 0.4, 1.6], 0.008, DARK); }
  if (o.noFront) return;
  // ---- outside: roof load, nose, lamps, wheels
  if (!o.noRoof) { for (const sx of [-1, 1]) jt([sx * 0.78, 2.2, -2.4], [sx * 0.78, 2.2, 1.2], 0.014, CHR, { spec: 0.8 }); for (const z of [-2.4, -1.2, 0, 1.2]) { jt([-0.78, 2.2, z], [0.78, 2.2, z], 0.012, CHR, { spec: 0.8 }); for (const sx of [-1, 1]) jt([sx * 0.78, 2.12, z], [sx * 0.78, 2.2, z], 0.012, CHR); }
    jb(0.1, 2.24, -1.2, 1.0, 0.2, 1.3, [0.14, 0.24, 0.42], HM('cloth', 0.7, { mesh: 'rbox' })); jb(0, 2.02, 1.82, 1.72, 0.04, 0.3, BODY, RUST);
    // where the route board should be: an empty frame
    for (const k of [-1, 1]) { jb(0, 2.32 + k * 0.145, 1.62, 1.08, 0.04, 0.05, CHR, { spec: 0.8 }); jb(k * 0.52, 2.32, 1.62, 0.04, 0.33, 0.05, CHR, { spec: 0.8 }); jb(k * 0.36, 2.16, 1.62, 0.03, 0.08, 0.03, DARK, {}); } jb(0, 2.32, 1.615, 1.0, 0.25, 0.012, [0.035, 0.04, 0.045], { spec: 0.4 }); }
  jb(0, 1.06, 2.2, 1.16, 0.5, 1.26, BODY, HM('kalawang', 1, { mesh: 'rbox', spec: 0.35 })); jb(0, 1.315, 2.2, 0.06, 0.02, 1.2, CHR, { spec: 1 }); for (const sx of [-1, 1]) { jb(sx * 0.72, 0.9, 2.05, 0.34, 0.3, 1.05, BODY, HM('kalawang', 1, { mesh: 'rbox', spec: 0.35 }));
    jb(sx * 0.3, 1.36, 2.6, 0.04, 0.08, 0.14, CHR, { spec: 1 }); jb(sx * 0.3, 1.42, 2.67, 0.035, 0.07, 0.05, CHR, { spec: 1 }); jt([sx * 0.52, 1.3, 2.74], [sx * 0.54, 2.0, 2.7], 0.006, CHR, { spec: 1 }); put(M.mm(B, M.T(sx * 0.54, 1.95, 2.7), M.S(0.05, 0.05, 0.02)), [0.7, 0.1, 0.08], { mesh: 'sphere', spec: 0.8 });
    jt([sx * 0.86, 1.5, 1.52], [sx * 1.04, 1.6, 1.62], 0.012, CHR); jb(sx * 1.06, 1.62, 1.63, 0.03, 0.18, 0.12, DARK, {});
    put(M.mm(B, M.T(sx * 0.58, 0.98, 2.8), M.RX(Math.PI / 2), M.S(0.26, 0.08, 0.26)), CHR, { mesh: 'cyl32', spec: 1 }); put(M.mm(B, M.T(sx * 0.58, 0.98, 2.83), M.RX(Math.PI / 2), M.S(0.2, 0.05, 0.2)), [1, 0.9, 0.62], { mesh: 'cyl32', em: 0.1 + 3.4 * hl, noShadow: 1 });
    if (hl > 0.01) { const hp = P(sx * 0.58, 0.98, 2.9); glowB(hp, 0.6, [1, 0.88, 0.6], 1.7 * hl, cam); glowB(hp, 2.2, [1, 0.88, 0.6], 0.09 * hl, cam); hjRefl(hp, [1, 0.86, 0.58], 0.22 * hl, cam, 0.7, 0.8); }
    jb(sx * 0.72, 1.0, -2.585, 0.12, 0.2, 0.02, [1, 0.08, 0.05], { em: 0.2 + 2.4 * tl, noShadow: 1 }); jb(sx * 0.72, 0.76, -2.585, 0.1, 0.07, 0.02, [1, 0.5, 0.1], { em: 0.3, noShadow: 1 }); if (tl > 0.01) { glowB(P(sx * 0.72, 1.0, -2.62), 0.32, [1, 0.1, 0.06], 0.9 * tl, cam); hjRefl(P(sx * 0.72, 1.0, -2.62), [1, 0.1, 0.06], 0.1 * tl, cam, 0.35, 0.6); }
    jb(sx * 0.66, 0.5, -2.62, 0.4, 0.12, 0.08, CHR, HM('metal', 1, { spec: 1 })); jb(sx * 0.76, 0.3, -2.05, 0.26, 0.3, 0.02, DARK, {});
    for (const z of [-1.55, 2.05]) { put(M.mm(B, M.T(sx * 0.76, 0.36, z), M.RZ(Math.PI / 2), M.S(0.72, 0.24, 0.72)), [0.03, 0.03, 0.035], { mesh: 'cyl32' }); put(M.mm(B, M.T(sx * 0.8, 0.36, z), M.RZ(Math.PI / 2), M.S(0.36, 0.2, 0.36)), [0.4, 0.4, 0.4], { mesh: 'cyl', spec: 0.8 }); put(M.mm(B, M.T(sx * 0.905, 0.36, z), M.RX(o.roll || 0), M.S(0.02, 0.3, 0.06)), [0.2, 0.2, 0.2], {}); put(M.mm(B, M.T(sx * 0.905, 0.36, z), M.RX((o.roll || 0) + Math.PI / 2), M.S(0.02, 0.3, 0.06)), [0.2, 0.2, 0.2], {}); }
    jb(sx * 0.8, 0.66, -1.55, 0.14, 0.2, 0.96, DARK, {}); }
  jb(0, 1.0, 2.83, 0.84, 0.44, 0.04, [0.06, 0.06, 0.07], {}); for (let k = 0; k < 7; k++) jb(-0.36 + k * 0.12, 1.0, 2.855, 0.035, 0.42, 0.02, CHR, { spec: 1 }); jb(0, 0.58, 2.95, 1.74, 0.14, 0.1, CHR, HM('metal', 1, { spec: 1 })); jb(-0.68, 0.78, -2.582, 0.26, 0.12, 0.012, [0.45, 0.43, 0.36], { noShadow: 1 });
  put(M.mm(B, M.T(0.93, 1.0, 0.95), M.RZ(Math.PI / 2), M.S(0.66, 0.2, 0.66)), [0.03, 0.03, 0.035], { mesh: 'cyl32' }); put(M.mm(B, M.T(0.96, 1.0, 0.95), M.RZ(Math.PI / 2), M.S(0.32, 0.2, 0.32)), [0.4, 0.4, 0.4], { mesh: 'cyl', spec: 0.8 });
  if (hl > 0.01) L.push({ p: P(0, 1.0, 5.6), r: 8.5, c: [1, 0.88, 0.62], i: 6 * hl }); if (tl > 0.01) L.push({ p: P(0, 0.9, -3.4), r: 3.6, c: [1, 0.12, 0.08], i: 1.6 * tl }); }
// where a passenger sits: side -1 = kerb bench (faces +x), +1 = driver-side bench (faces -x); k = seat number from the back. Returns the perform() placement
const hjSeat = (jx, jy, jz, side, k) => ({ at: [jx + side * JP_.SX, jy + JP_.F, jz + JP_.SZ[k]], yaw: -side * Math.PI / 2, sit: { h: JP_.SITH, fwd: 0.27 } });
// sky and light. kind: 'night' | 'day'. o: { flash, sc: shadow centre, sr, exp, fog }
const LDIR = V.norm([0.22, 0.56, -1]);
function hjEnv(kind, L, o) { o = o || {}; const fl = o.flash || 0, k = 1 + 16 * fl;
  if (kind === 'day') return E(ENV_J.day(), { sunDir: V.norm([0.5, 0.42, 0.75]), sunCol: [1, 0.9, 0.74].map(v => v * 1.5), ambTop: [0.42, 0.46, 0.52], ambBot: [0.24, 0.24, 0.22], fogCol: [0.62, 0.66, 0.68], fogDen: 0.024, skyTop: [0.5, 0.56, 0.64], skyMid: [0.66, 0.7, 0.74], skyBot: [0.82, 0.8, 0.74], cloud: 0.9, cloudCol: [0.8, 0.8, 0.8], moon: 0, stars: 0,
    exposure: 0.95, sat: 0.9, contrast: 1.05, shadowC: o.sc || [0, 0, 0], shadowR: o.sr || 14, shadowSoft: 2, vol: 0.12, bloom: 0.4, bloomThr: 1.2, ao: 0.9, aoRad: 0.45, vig: 0.4, grain: 0.03, ca: 0, focus: 5, aperture: 0, dofR: 1, outPx: 0, lights: L });
  return E(ENV_J.night(), { sunDir: LDIR, sunCol: [0.72, 0.84, 1.0].map(v => v * (0.05 + 7 * fl)), ambTop: [0.04 + 0.07 * fl, 0.052 + 0.085 * fl, 0.09 + 0.12 * fl], ambBot: [0.022, 0.026, 0.036], fogCol: [0.01 * (1 + 4 * fl), 0.014 * (1 + 4 * fl), 0.03 * (1 + 4 * fl)], fogDen: o.fog || 0.028, skyTop: [0.004 * k, 0.006 * k, 0.016 * k], skyMid: [0.008 * k, 0.012 * k, 0.03 * k], skyBot: [0.014 * k, 0.02 * k, 0.042 * k],
    moonDir: [0, 1, 0], moon: 0, stars: 0, cloud: 0, shadowC: o.sc || [0, 0, 0], shadowR: o.sr || 12, shadowSoft: 1.4, exposure: o.exp || 1.45, sat: 0.96, contrast: 1.07, vol: 0.3, volDen: 0.03, volMax: 12, bloom: 0.6, bloomThr: 1.0, ao: 0.95, aoRad: 0.42, vig: 0.5, grain: 0.03, ca: 0, focus: 5, aperture: 0, dofR: 1, outPx: 0, lights: L }); }
