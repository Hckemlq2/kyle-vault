// Shot helpers. STEADY CAMERA: no hand-held wobble, no roll changes inside a shot.
'use strict';
const DUR = TIMING.dur; const _cl = s => s.replace(/[.,?!:"]/g, '').toLowerCase();
function wf(spec) { const [w, n] = spec.split('#'); let k = 0; const nn = n ? +n : 1; for (const x of TIMING.words) if (_cl(x.w) === w && ++k === nn) return x; throw new Error('word ' + spec); }
const at = (spec, d) => wf(spec).t + (d || 0), endOf = (spec, d) => wf(spec).e + (d || 0); const LEAD = 0.06, PI = Math.PI;
const ph = i => TIMING.phrases[i].t - LEAD, phE = i => TIMING.phrases[i].e, LOUD = { fps: 30, v: TIMING.loud };
const CAM = (eye, target, fov, roll) => ({ eye, target, fov, roll: roll || 0 });
function camMix(a, b, t) { return { eye: V.lerp(a.eye, b.eye, t), target: V.lerp(a.target, b.target, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll, b.roll, t) }; }
const E = (a, b) => Object.assign(a, b); const dist = (a, b) => V.len(V.sub(a, b));
const FXQ = [];
function scr(p, cam) { const cm = camMats(cam), m = cm.VP; const x = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], y = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [(x / w * 0.5 + 0.5) * W, (1 - (y / w * 0.5 + 0.5)) * H, w, (H / 2) / Math.tan(cm.fovy / 2) / w]; }
// shot(start, f, tr): f(lt, u, T) -> { cam, env }.  tr = how the picture ARRIVES in this shot (instead of a hard cut):
//   { tr: 'whip', dir: 1 (pan right) | -1, d: 0.18 (seconds each side), th: 0.5 (radians swung) }     a fast pan that carries across the join, with motion blur
//   { tr: 'zoom', d: 0.2, zin: 0.6 (how far the old shot punches in), zout: 0.55 (the new shot starts this much tighter (+) or wider (-) and settles), to: [x, y, z] (the old shot aims here as it goes) }
const SH = []; const shot = (a, f, tr) => SH.push({ a, f, tr: tr || null });
const sstep5 = x => { x = sat(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const glide = (a, b, u) => camMix(a, b, sstep5(u)), push = (a, b, u) => camMix(a, b, sat(u));
// One camera travelling through several set-ups without a cut. segs: [{ a, b, c0, c1 }]: from local time a to b it holds set-up c0, drifting slowly to c1; between one hold and the next it glides (ease in, ease out).
function camPath(lt, segs) { const ev = (s, t) => camMix(s.c0, s.c1 || s.c0, clamp((t - s.a) / Math.max(1e-3, s.b - s.a), -0.6, 1.6)); let i = 0; while (i + 1 < segs.length && lt >= segs[i + 1].a) i++; const s = segs[i], n = segs[i + 1];
  if (!n || lt <= s.b) return ev(s, lt); return camMix(ev(s, lt), ev(n, lt), sstep5((lt - s.b) / (n.a - s.b))); }
function yawCam(c, a) { const d = V.sub(c.target, c.eye), ca = Math.cos(a), sa = Math.sin(a); return { eye: c.eye, target: [c.eye[0] + d[0] * ca + d[2] * sa, c.target[1], c.eye[2] - d[0] * sa + d[2] * ca], fov: c.fov, roll: c.roll }; }
// a lamp that dips: flick(T, [t1, t2, ...], depth) -> 0..1
function flick(T, ts, depth) { let k = 1; for (const c of ts) { const d = (T - c) / 0.09; k -= (depth || 0.9) * Math.exp(-d * d); } return clamp(k, 0.04, 1); }
