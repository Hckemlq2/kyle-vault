// Minimal WebGL2 block renderer: instanced meshes, sun shadow map, point lights, studs, toon outlines, fog, sky.
'use strict';
const W = 1080, H = 1920;
const glc = document.getElementById('gl');
const gl = glc.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true, alpha: false, powerPreference: 'high-performance' });

// ---------- math ----------
const M = {
  id() { return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]; },
  mul(a, b) { const o = new Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
      o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3];
    return o; },
  mm(...ms) { let o = ms[0]; for (let i = 1; i < ms.length; i++) o = M.mul(o, ms[i]); return o; },
  T(x, y, z) { return [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1]; },
  S(x, y, z) { if (y === undefined) { y = x; z = x; } return [x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1]; },
  RX(a) { const c = Math.cos(a), s = Math.sin(a); return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]; },
  RY(a) { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]; },
  RZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]; },
  persp(fovy, asp, n, f) { const t = 1/Math.tan(fovy/2); return [t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)/(n-f),-1, 0,0,2*f*n/(n-f),0]; },
  ortho(l, r, b, t, n, f) { return [2/(r-l),0,0,0, 0,2/(t-b),0,0, 0,0,-2/(f-n),0, -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]; },
  look(e, c, u) {
    let z = V.norm(V.sub(e, c)), x = V.norm(V.cross(u, z)), y = V.cross(z, x);
    return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -V.dot(x,e),-V.dot(y,e),-V.dot(z,e),1]; },
  inv(m) { const o = new Array(16), a = m;
    const b00=a[0]*a[5]-a[1]*a[4], b01=a[0]*a[6]-a[2]*a[4], b02=a[0]*a[7]-a[3]*a[4], b03=a[1]*a[6]-a[2]*a[5], b04=a[1]*a[7]-a[3]*a[5], b05=a[2]*a[7]-a[3]*a[6];
    const b06=a[8]*a[13]-a[9]*a[12], b07=a[8]*a[14]-a[10]*a[12], b08=a[8]*a[15]-a[11]*a[12], b09=a[9]*a[14]-a[10]*a[13], b10=a[9]*a[15]-a[11]*a[13], b11=a[10]*a[15]-a[11]*a[14];
    let d = b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06; d = 1/d;
    o[0]=(a[5]*b11-a[6]*b10+a[7]*b09)*d; o[1]=(a[2]*b10-a[1]*b11-a[3]*b09)*d; o[2]=(a[13]*b05-a[14]*b04+a[15]*b03)*d; o[3]=(a[10]*b04-a[9]*b05-a[11]*b03)*d;
    o[4]=(a[6]*b08-a[4]*b11-a[7]*b07)*d; o[5]=(a[0]*b11-a[2]*b08+a[3]*b07)*d; o[6]=(a[14]*b02-a[12]*b05-a[15]*b01)*d; o[7]=(a[8]*b05-a[10]*b02+a[11]*b01)*d;
    o[8]=(a[4]*b10-a[5]*b08+a[7]*b06)*d; o[9]=(a[1]*b08-a[0]*b10-a[3]*b06)*d; o[10]=(a[12]*b04-a[13]*b02+a[15]*b00)*d; o[11]=(a[9]*b02-a[8]*b04-a[11]*b00)*d;
    o[12]=(a[5]*b07-a[4]*b09-a[6]*b06)*d; o[13]=(a[0]*b09-a[1]*b07+a[2]*b06)*d; o[14]=(a[13]*b01-a[12]*b03-a[14]*b00)*d; o[15]=(a[8]*b03-a[9]*b01+a[10]*b00)*d;
    return o; },
  pt(m, p) { return [m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12], m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13], m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14]]; },
};
const V = {
  add: (a, b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]], sub: (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]],
  mul: (a, s) => [a[0]*s, a[1]*s, a[2]*s], dot: (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
  cross: (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; },
  lerp: (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t],
};
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sat = x => clamp(x, 0, 1);
const smooth = x => { x = sat(x); return x*x*(3-2*x); };
const easeOut = x => 1 - Math.pow(1 - sat(x), 3);
const easeIn = x => Math.pow(sat(x), 3);
const easeInOut = x => { x = sat(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x+2, 3)/2; };
const backOut = x => { x = sat(x); const c = 1.70158; return 1 + (c+1)*Math.pow(x-1, 3) + c*Math.pow(x-1, 2); };
const ramp = (t, a, b) => sat((t - a) / (b - a));
function rng(seed) { let s = seed >>> 0; return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hex(h, em = 0) { const n = parseInt(h.replace('#', ''), 16); return [(n >> 16 & 255)/255, (n >> 8 & 255)/255, (n & 255)/255, em]; }

// ---------- meshes (pos3 nor3 uv2 smooth3) ----------
function meshCube() { const v = [], idx = [];
  const F = [[[1,0,0],[0,0,-1],[0,1,0]], [[-1,0,0],[0,0,1],[0,1,0]], [[0,1,0],[1,0,0],[0,0,-1]], [[0,-1,0],[1,0,0],[0,0,1]], [[0,0,1],[1,0,0],[0,1,0]], [[0,0,-1],[-1,0,0],[0,1,0]]];
  for (const [n, u, w] of F) { const b = v.length/11;
    for (const [s, t] of [[-1,-1],[1,-1],[1,1],[-1,1]]) { const p = [(n[0]+u[0]*s+w[0]*t)/2, (n[1]+u[1]*s+w[1]*t)/2, (n[2]+u[2]*s+w[2]*t)/2]; const sm = V.norm(p);
      v.push(...p, ...n, (s+1)/2, (t+1)/2, ...sm); }
    idx.push(b, b+1, b+2, b, b+2, b+3); }
  return { v, idx }; }
function meshRBox(r, seg) { const v = [], idx = [];
  const F = [[[1,0,0],[0,0,-1],[0,1,0]], [[-1,0,0],[0,0,1],[0,1,0]], [[0,1,0],[1,0,0],[0,0,-1]], [[0,-1,0],[1,0,0],[0,0,1]], [[0,0,1],[1,0,0],[0,1,0]], [[0,0,-1],[-1,0,0],[0,1,0]]];
  const lim = 0.5 - r;
  for (const [n, u, w] of F) { const b = v.length/11;
    for (let j = 0; j <= seg; j++) for (let i = 0; i <= seg; i++) {
      // concentrate samples near edges so the bevel is smooth
      const e = x => { const k = x*2-1; return Math.sign(k)*Math.pow(Math.abs(k), 0.6); };
      const s = e(i/seg), t = e(j/seg);
      const p = [(n[0]+u[0]*s+w[0]*t)/2, (n[1]+u[1]*s+w[1]*t)/2, (n[2]+u[2]*s+w[2]*t)/2];
      const inner = p.map(c => clamp(c, -lim, lim)); let d = V.sub(p, inner); let nn = n;
      const dl = V.len(d); if (dl > 1e-6) nn = V.mul(d, 1/dl);
      const q = V.add(inner, V.mul(nn, r));
      v.push(...q, ...nn, (s+1)/2, (t+1)/2, ...V.norm(q)); }
    for (let j = 0; j < seg; j++) for (let i = 0; i < seg; i++) { const a = b + j*(seg+1) + i; idx.push(a, a+1, a+seg+2, a, a+seg+2, a+seg+1); } }
  return { v, idx }; }
function meshCyl(seg) { const v = [], idx = [];
  for (let i = 0; i <= seg; i++) { const a = i/seg*Math.PI*2, c = Math.cos(a), s = Math.sin(a);
    v.push(c/2, -.5, s/2, c, 0, s, i/seg, 0, c*.7, -.7, s*.7); v.push(c/2, .5, s/2, c, 0, s, i/seg, 1, c*.7, .7, s*.7); }
  for (let i = 0; i < seg; i++) { const a = i*2; idx.push(a, a+1, a+3, a, a+3, a+2); }
  for (const y of [-.5, .5]) { const b = v.length/11; v.push(0, y, 0, 0, Math.sign(y), 0, .5, .5, 0, Math.sign(y), 0);
    for (let i = 0; i <= seg; i++) { const a = i/seg*Math.PI*2, c = Math.cos(a), s = Math.sin(a); v.push(c/2, y, s/2, 0, Math.sign(y), 0, c/2+.5, s/2+.5, c*.7, Math.sign(y)*.7, s*.7); }
    for (let i = 0; i < seg; i++) { if (y > 0) idx.push(b, b+i+2, b+i+1); else idx.push(b, b+i+1, b+i+2); } }
  return { v, idx }; }
function meshPrism() { // gable roof: triangle cross-section in XY, extruded along Z
  const v = [], idx = [];
  const tri = [[-.5,-.5],[.5,-.5],[0,.5]];
  const quad = (a, b, c, d, n) => { const s = v.length/11; for (const [p, uv] of [[a,[0,0]],[b,[1,0]],[c,[1,1]],[d,[0,1]]]) v.push(...p, ...n, ...uv, ...V.norm(p)); idx.push(s, s+1, s+2, s, s+2, s+3); };
  const nl = V.norm([-1, .5, 0]), nr = V.norm([1, .5, 0]);
  quad([-.5,-.5,.5],[0,.5,.5],[0,.5,-.5],[-.5,-.5,-.5], nl);
  quad([.5,-.5,-.5],[0,.5,-.5],[0,.5,.5],[.5,-.5,.5], nr);
  quad([-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5], [0,-1,0]);
  for (const z of [.5, -.5]) { const s = v.length/11; const n = [0, 0, Math.sign(z)];
    for (const [x, y] of tri) v.push(x, y, z, ...n, x+.5, y+.5, ...V.norm([x, y, z]));
    if (z > 0) idx.push(s, s+1, s+2); else idx.push(s, s+2, s+1); }
  return { v, idx }; }
function meshQuad() { const v = [], n = [0,0,1];
  for (const [x, y] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]) v.push(x, y, 0, ...n, x+.5, y+.5, ...V.norm([x, y, .3]));
  return { v, idx: [0,1,2,0,2,3] }; }


function meshLathe(profile, seg) { const v = [], idx = [], n = profile.length;
  const pn = profile.map((p, i) => { const a = profile[Math.max(i-1, 0)], b = profile[Math.min(i+1, n-1)]; const dr = b[0]-a[0], dy = b[1]-a[1], l = Math.hypot(dr, dy) || 1; return [dy/l, -dr/l]; });
  for (let j = 0; j < n; j++) for (let i = 0; i <= seg; i++) { const a = i/seg*Math.PI*2, c = Math.cos(a), s = Math.sin(a), r = profile[j][0], y = profile[j][1], x = r*s, z = r*c;
    let u = x+0.5; if (z < 0.03) u = x > 0 ? 0.997 : 0.003;
    v.push(x, y, z, pn[j][0]*s, pn[j][1], pn[j][0]*c, u, y+0.5, ...V.norm([x, y, z + 1e-6])); }
  for (let j = 0; j < n-1; j++) for (let i = 0; i < seg; i++) { const p = j*(seg+1)+i; idx.push(p, p+1, p+seg+2, p, p+seg+2, p+seg+1); }
  return { v, idx }; }
function headProfile(b) { const P = [[0, -0.5]]; for (let k = 0; k <= 7; k++) { const a = k/7*Math.PI/2; P.push([0.5-b+Math.sin(a)*b, -0.5+b-Math.cos(a)*b]); }
  for (let k = 0; k <= 7; k++) { const a = k/7*Math.PI/2; P.push([0.5-b+Math.cos(a)*b, 0.5-b+Math.sin(a)*b]); } P.push([0, 0.5]); return P; }

// One smooth hair shell wrapped around the head (head space: cylinder r=0.5, h=1, rounded 0.26).
// keys: [[|azimuth| deg, hairline elevation deg], ...]; opt: {base, top, quiff:[amt, az, el], dip:[amt, az]}
function meshHair(keys, opt) { const NU = 72, J0 = 26, NV = 32, b = 0.26, v = [], idx = [], P = [];
  const sdf = (r, y) => { const ax = Math.abs(r) - (0.5 - b), ay = Math.abs(y) - (0.5 - b); return Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) - b + Math.min(Math.max(ax, ay), 0); };
  const headDist = (dr, dy) => { let lo = 0.2, hi = 1.0; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (sdf(m * dr, m * dy) < 0) lo = m; else hi = m; } return lo; };
  const line = az => { const a = Math.abs(az) * 180 / Math.PI; let e = keys[keys.length - 1][1]; for (let i = 0; i < keys.length - 1; i++) if (a >= keys[i][0] && a <= keys[i + 1][0]) { const t = (a - keys[i][0]) / (keys[i + 1][0] - keys[i][0]); e = keys[i][1] + (keys[i + 1][1] - keys[i][1]) * (t * t * (3 - 2 * t)); }
    e = e * Math.PI / 180; if (opt.dip) e -= opt.dip[0] * Math.exp(-Math.pow((az - opt.dip[1]) / 0.4, 2)); return e; };
  // rows 0..J0 run from the crown down to the hairline (so the edge follows a clean mesh row); rows beyond tuck inside the head
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const az = (i / NU) * Math.PI * 2 - Math.PI, ln = line(az);
    const el = j <= J0 ? Math.PI / 2 - (j / J0) * (Math.PI / 2 - ln) : ln - ((j - J0) / (NV - J0)) * 0.5;
    const dy = Math.sin(el), dr = Math.cos(el), dx = dr * Math.sin(az), dz = dr * Math.cos(az), hd = headDist(dr, dy);
    let th = opt.base + opt.top * Math.pow(Math.max(dy, 0), 1.4); if (opt.quiff) th += opt.quiff[0] * Math.exp(-Math.pow((az - opt.quiff[1]) / (opt.quiff[3] || 0.75), 2) - Math.pow((el - opt.quiff[2]) / 0.44, 2));
    if (opt.sides) th += opt.sides[0] * Math.exp(-Math.pow((Math.abs(az) - opt.sides[1]) / 0.5, 2) - Math.pow((el - opt.sides[2]) / 0.45, 2));
    if (opt.part) th *= 1 - opt.part * Math.exp(-Math.pow(az / 0.1, 2)) * Math.min(1, Math.max(0, (el - 0.5) / 0.3));
    let t; if (j <= J0) { const e = Math.min(1, (J0 - j) / 4); t = 0.012 + (th - 0.012) * Math.sqrt(e * (2 - e)); } else t = 0.012 - ((j - J0) / (NV - J0)) * 0.12;
    const R = hd + t; P.push([dx * R, dy * R, dz * R]); }
  const at = (i, j) => P[Math.min(Math.max(j, 0), NV) * (NU + 1) + ((i % NU) + NU) % NU];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const p0 = P[j * (NU + 1) + i]; const du = V.sub(at(i + 1, j), at(i - 1, j)), dv = V.sub(at(i, j + 1), at(i, j - 1)); let n = V.norm(V.cross(du, dv)); if (V.dot(n, p0) < 0) n = V.mul(n, -1); if (j === 0) n = [0, 1, 0];
    v.push(...p0, ...n, i / NU, j / NV, ...V.norm(p0)); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i; idx.push(a, a + NU + 1, a + NU + 2, a, a + NU + 2, a + 1); }
  return { v, idx }; }

// ---- blocky head (rounded cube) and hair sculpted around it ----
const HEAD_R = 0.16;
function boxDist(d) { const h = 0.5 - HEAD_R; let lo = 0.3, hi = 0.95; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; const qx = Math.abs(d[0] * m) - h, qy = Math.abs(d[1] * m) - h, qz = Math.abs(d[2] * m) - h;
    const sd = Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - HEAD_R; if (sd < 0) lo = m; else hi = m; } return lo; }
// opt: {line: [[|az| deg, y], ...], lineL/lineR overrides, base, blobs: [[cx,cy,cz, rx,ry,rz], ...]}  (x>0 = viewer's right when the face looks at you)
function meshHairB(opt) { const NU = 144, J0 = 40, NV = 46, v = [], idx = [], P = [], blobs = opt.blobs || [];
  const dirOf = (az, el) => [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)];
  const yLine = az => { const keys = az < 0 ? (opt.lineL || opt.line) : (opt.lineR || opt.line); const a = Math.abs(az) * 180 / Math.PI; let e = keys[keys.length - 1][1]; for (let i = 0; i < keys.length - 1; i++) if (a >= keys[i][0] && a <= keys[i + 1][0]) { const t = (a - keys[i][0]) / (keys[i + 1][0] - keys[i][0]); e = keys[i][1] + (keys[i + 1][1] - keys[i][1]) * (t * t * (3 - 2 * t)); } return e; };
  const F = p => { let f = 0; for (const b of blobs) { const x = Math.abs((p[0] - b[0]) / b[3]), y = Math.abs((p[1] - b[1]) / b[4]), z = Math.abs((p[2] - b[2]) / b[5]), e = b[6] || 2; f += Math.exp(-3.2 * (Math.pow(x, e) + Math.pow(y, e) + Math.pow(z, e) - 1)); } return f; };
  const blobDist = (d, hd) => { let prev = 1.6; for (let s = 1.6; s > hd; s -= 0.012) { if (F([d[0] * s, d[1] * s, d[2] * s]) >= 1) { let lo = s, hi = prev; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (F([d[0] * m, d[1] * m, d[2] * m]) >= 1) lo = m; else hi = m; } return lo; } prev = s; } return 0; };
  const edgeDist = (az, y) => { let m = 9; for (let k = -70; k <= 70; k++) { const a2 = az + k * 0.004, dy = y - yLine(a2 > Math.PI ? a2 - 2 * Math.PI : (a2 < -Math.PI ? a2 + 2 * Math.PI : a2)), dx = k * 0.004 * 0.62; if (dy <= 0) m = Math.min(m, Math.abs(dx)); else m = Math.min(m, Math.sqrt(dx * dx + dy * dy)); } return m; };
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const az = (i / NU) * Math.PI * 2 - Math.PI; const yl = yLine(az);
    let lo = -1.3, hi = 1.5; for (let k = 0; k < 22; k++) { const m = (lo + hi) / 2, d = dirOf(az, m); if (d[1] * boxDist(d) < yl) lo = m; else hi = m; } const ln = lo;
    const tj = j / J0, el = j <= J0 ? Math.PI / 2 - (tj * (0.55 + 0.45 * tj)) * (Math.PI / 2 - ln) : ln - ((j - J0) / (NV - J0)) * 0.45; const d = dirOf(az, el), hd = boxDist(d);
    let R; if (j < J0) { const full = Math.max(hd + opt.base, blobDist(d, hd)); const e = Math.min(1, edgeDist(az, d[1] * hd) / (opt.edge || 0.085)); R = hd + 0.014 + (full - hd - 0.014) * Math.sqrt(e * (2 - e)); } else R = hd + 0.014 - ((j - J0) / (NV - J0)) * 0.13;
    P.push([d[0] * R, d[1] * R, d[2] * R]); }
  const at = (i, j) => P[Math.min(Math.max(j, 0), NV) * (NU + 1) + ((i % NU) + NU) % NU];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const p0 = P[j * (NU + 1) + i]; const du = V.sub(at(i + 1, j), at(i - 1, j)), dv = V.sub(at(i, j + 1), at(i, j - 1)); let n = V.norm(V.cross(du, dv)); if (V.dot(n, p0) < 0) n = V.mul(n, -1); if (j === 0) n = [0, 1, 0];
    v.push(...p0, ...n, i / NU, j / NV, ...V.norm(p0)); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i; idx.push(a, a + NU + 1, a + NU + 2, a, a + NU + 2, a + 1); }
  return { v, idx }; }
const LINE_STD = [[0, 0.20], [36, 0.20], [52, 0.14], [68, -0.10], [105, -0.14], [135, -0.24], [180, -0.28]];

// smooth tapered tube along a path (head-local units): pts [[x,y,z]], rad(i/n) -> radius
function meshTube(pts, rad, NS) { NS = NS || 12; const v = [], idx = [], n = pts.length; let nrm = null;
  const tan = i => V.norm(V.sub(pts[Math.min(i + 1, n - 1)], pts[Math.max(i - 1, 0)]));
  const rings = []; for (let i = 0; i < n; i++) { const t = tan(i); if (!nrm) { nrm = V.norm(V.cross(t, [0, 0, 1])); } else { nrm = V.norm(V.sub(nrm, V.mul(t, V.dot(nrm, t)))); } const bn = V.cross(t, nrm); rings.push({ c: pts[i], t, a: nrm, b: bn, r: rad(i / (n - 1)) }); }
  // rounded caps: extra shrinking rings at both ends
  const cap = (rg, dir) => { const out = []; for (let k = 1; k <= 5; k++) { const ph = k / 5 * Math.PI / 2; out.push({ c: V.add(rg.c, V.mul(rg.t, dir * rg.r * Math.sin(ph))), t: rg.t, a: rg.a, b: rg.b, r: Math.max(rg.r * Math.cos(ph), 1e-4), capN: dir * Math.sin(ph), capC: Math.cos(ph) }); } return out; };
  const all = [...cap(rings[0], -1).reverse(), ...rings, ...cap(rings[n - 1], 1)];
  all.forEach((rg, j) => { for (let k = 0; k <= NS; k++) { const a = k / NS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); const rd = V.add(V.mul(rg.a, ca), V.mul(rg.b, sa)); const p = V.add(rg.c, V.mul(rd, rg.r));
    const nn = rg.capN !== undefined ? V.norm(V.add(V.mul(rd, rg.capC), V.mul(rg.t, rg.capN))) : rd; v.push(...p, ...nn, k / NS, j / (all.length - 1), ...nn); } });
  for (let j = 0; j < all.length - 1; j++) for (let k = 0; k < NS; k++) { const a = j * (NS + 1) + k; idx.push(a, a + NS + 2, a + NS + 1, a, a + 1, a + NS + 2); }
  return { v, idx }; }
const CURL_ME = (() => { const q = []; for (let k = 0; k <= 12; k++) { const u = k / 12; const e = Math.min(1, u / 0.45), ez = e * e * (3 - 2 * e); q.push([-0.035 - 0.123 * u - 0.014 * Math.sin(u * Math.PI), 0.35 - 0.2 * u, 0.455 + 0.105 * ez]); }
  const cx = -0.12, cy = 0.05, rx = 0.053, ry = 0.058; for (let a = 158; a <= 500; a += 7) { const k = (a - 150) / 350, rr = 1 - k * k * 0.42; q.push([cx + Math.cos(a * Math.PI / 180) * rx * rr, cy + Math.sin(a * Math.PI / 180) * ry * rr, 0.564 + k * 0.014]); } return q; })();

const MESHES = {
  bhead: meshRBox(HEAD_R, 8), curl_me: meshTube(CURL_ME, u => 0.044 - 0.009 * Math.min(1, u / 0.3) - 0.015 * Math.pow(Math.max(0, (u - 0.7) / 0.3), 2), 14),
  hairb_me: meshHairB({ base: 0.05, line: [[0, 0.2], [35, 0.2], [42, -0.02], [48, -0.22], [100, -0.25], [135, -0.29], [180, -0.31]],
    blobs: [[0.01, 0.06, -0.03, 0.615, 0.6, 0.62, 2.35]] }),
  hairb_short: meshHairB({ base: 0.07, line: LINE_STD, blobs: [[0, 0.5, -0.02, 0.5, 0.14, 0.5]] }),
  hairb_bob: meshHairB({ base: 0.1, line: [[0, 0.18], [36, 0.18], [52, 0.0], [68, -0.42], [180, -0.46]], blobs: [[0, 0.5, -0.02, 0.52, 0.16, 0.52]] }),
  hairb_bowl: meshHairB({ base: 0.1, line: [[0, 0.06], [50, 0.04], [68, -0.08], [135, -0.22], [180, -0.26]], blobs: [[0, 0.5, 0, 0.54, 0.17, 0.54]] }),
  rhead: meshLathe(headProfile(0.26), 30), cube: meshCube(), rbox: meshRBox(0.07, 6), soft: meshRBox(0.2, 7), head: meshRBox(0.3, 8), ball: meshRBox(0.5, 10), sph: meshRBox(0.5, 18), cyl: meshCyl(22), prism: meshPrism(), quad: meshQuad() };
const INST = 32;
function compile(vs, fs) { const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { const e = gl.getShaderInfoLog(sh); window.glError = (window.glError || '') + e; console.error(e, s.split('\n').map((l, i) => (i+1)+': '+l).join('\n')); } gl.attachShader(p, sh); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { window.glError = (window.glError || '') + gl.getProgramInfoLog(p); }
  const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const nm = info.name.replace('[0]', ''); u[nm] = gl.getUniformLocation(p, nm); }
  return { p, u }; }
for (const k in MESHES) { const m = MESHES[k]; m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao);
  m.vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.v), gl.STATIC_DRAW);
  const st = 44; [[0,3,0],[1,3,12],[2,2,24],[3,3,32]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, st, o); });
  m.ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW); m.n = m.idx.length;
  m.inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.inst);
  for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(4+i); gl.vertexAttribPointer(4+i, 4, gl.FLOAT, false, INST*4, i*16); gl.vertexAttribDivisor(4+i, 1); }
  for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(8+i); gl.vertexAttribPointer(8+i, 4, gl.FLOAT, false, INST*4, 64+i*16); gl.vertexAttribDivisor(8+i, 1); }
  m.data = []; m.bdata = []; }
gl.bindVertexArray(null);

const ATTR = `layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec2 aUV; layout(location=3) in vec3 aSmooth;
layout(location=4) in mat4 iModel; layout(location=8) in vec4 iColor; layout(location=9) in vec4 iParams; layout(location=10) in vec4 iRect; layout(location=11) in vec4 iExtra;`;
const COMMON = `
uniform vec3 uTint; uniform float uSat, uContrast, uExposure, uTime; uniform vec3 uFogCol; uniform float uFogDen;
vec3 toLin(vec3 c){ return pow(c, vec3(2.2)); }
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec3 finish(vec3 col, vec2 fc){
  col *= uExposure;
  col = (col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0/2.2));
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, uSat);
  col = (col-0.5)*uContrast+0.5;
  col *= uTint;
  col += (hash(fc+uTime*61.0)-0.5)*0.022;
  return col; }`;
const P_MAIN = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP, uLightVP;
out vec3 vWorld; out vec3 vNor; out vec2 vUV; out vec4 vColor; out vec4 vParams; out vec4 vRect; out vec4 vLP; out vec4 vExtra; out vec4 vObj; out vec3 vObjN;
void main(){ vec4 wp = iModel*vec4(aPos, 1.0); vWorld = wp.xyz; mat3 m = mat3(iModel);
  vec3 sc = vec3(length(m[0]), length(m[1]), length(m[2])); vObj = vec4(aPos*sc, sc.y); vObjN = aNor;
  vNor = normalize(cross(m[1], m[2])*aNor.x + cross(m[2], m[0])*aNor.y + cross(m[0], m[1])*aNor.z);
  vUV = aUV; vColor = iColor; vParams = iParams; vRect = iRect; vExtra = iExtra; vLP = uLightVP*wp; gl_Position = uVP*wp; }`,
`#version 300 es
precision highp float; precision highp sampler2DShadow; precision highp sampler2DArray;
in vec3 vWorld; in vec3 vNor; in vec2 vUV; in vec4 vColor; in vec4 vParams; in vec4 vRect; in vec4 vLP; in vec4 vExtra; in vec4 vObj; in vec3 vObjN;
uniform sampler2D uAtlas; uniform sampler2DShadow uShadow; uniform sampler2DArray uMat; uniform float uAO;
uniform vec3 uCam, uSunDir, uSunCol, uAmbTop, uAmbBot, uKeyDir; uniform float uShadowSoft, uStudAmt;
uniform int uNumPL; uniform vec4 uPLPos[20]; uniform vec4 uPLCol[20];
${COMMON}
out vec4 o;
void main(){
  vec3 N = normalize(vNor);
  vec3 base = toLin(vColor.rgb); float alpha = 1.0;
  if (vParams.w > 0.5) { vec2 uv = vRect.xy + vec2(vUV.x, 1.0-vUV.y)*vRect.zw; vec4 t = texture(uAtlas, uv);
    if (vParams.w < 1.5) { base = toLin(t.rgb)*base; alpha = t.a; } else { base = mix(base, toLin(t.rgb), t.a); } }
  if (alpha < 0.04) discard;
  if (vExtra.w > 0.5) { vec3 an = abs(vObjN); vec2 uv; float lay = vExtra.w - 1.0;
    if (vRect.y > 1.5) { if (an.z > 0.9) { uv = vObj.xy; lay = vRect.w; } else uv = vec2(vObj.z, vObj.x); }
    else { uv = an.y > max(an.x, an.z) ? vObj.xz : (an.x > an.z ? vObj.zy : vObj.xy); if (vRect.y > 0.5) uv = uv.yx; }
    vec4 t = texture(uMat, vec3(uv/vRect.x + vRect.z, lay)); vec3 mm = t.rgb*1.3333; base = mix(vec3(0.5, 0.48, 0.45), base, t.a)*mm*mm;
    // soft grounding: walls darken a little toward the ground and under the eaves
    if (vObj.w > 3.0 && an.y < 0.5) { float hb = vObj.y + 0.5*vObj.w, ht = 0.5*vObj.w - vObj.y; base *= 1.0 - uAO*(0.24*(1.0-smoothstep(0.0, 2.8, hb)) + 0.12*(1.0-smoothstep(0.0, 1.1, ht))); } }
  if (vParams.x > 0.0 && N.y > 0.7) {
    vec2 g = vWorld.xz; vec2 f = fract(g)-0.5; float r = length(f); float aa = fwidth(g.x)*1.1+0.004;
    float fade = clamp(1.15 - aa*5.0, 0.0, 1.0);
    float disc = 1.0 - smoothstep(0.31-aa, 0.31+aa, r);
    float rim = disc*smoothstep(0.20, 0.31, r);
    float hl = rim*clamp(dot(normalize(f+1e-4), normalize(vec2(-0.55, -0.83))), 0.0, 1.0);
    float dk = rim*clamp(dot(normalize(f+1e-4), normalize(vec2(0.55, 0.83))), 0.0, 1.0);
    float drop = (1.0-disc)*(1.0-smoothstep(0.30, 0.43, length(f-vec2(0.055, 0.075))));
    base *= 1.0 + (0.07*disc + 0.30*hl - 0.20*dk - 0.26*drop)*fade*vParams.x*uStudAmt;
  }
  float ndl = max(dot(N, uSunDir), 0.0); float sh = 1.0;
  vec3 p = vLP.xyz/vLP.w*0.5+0.5;
  if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0 && p.z < 1.0) { float bias = 0.0009 + 0.0022*(1.0-ndl); float s = 0.0; vec2 tx = vec2(uShadowSoft/2048.0);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += texture(uShadow, vec3(p.xy+vec2(float(i), float(j))*tx, p.z-bias)); sh = s/9.0; }
  vec3 lit = mix(uAmbBot, uAmbTop, N.y*0.5+0.5) + uSunCol*ndl*sh;
  for (int i = 0; i < 20; i++) { if (i >= uNumPL) break; vec3 L = uPLPos[i].xyz-vWorld; float d = length(L); float att = clamp(1.0-d/uPLPos[i].w, 0.0, 1.0); att *= att;
    lit += uPLCol[i].rgb*uPLCol[i].a*att*(max(dot(N, L/max(d, 1e-3)), 0.0)*0.85+0.15); }
  vec3 col = base*lit;
  if (vExtra.z > 0.0) { vec3 Vd = normalize(uCam-vWorld); float s1 = pow(max(dot(N, normalize(uSunDir+Vd)), 0.0), 60.0)*sh; float s2 = pow(max(dot(N, normalize(uKeyDir+Vd)), 0.0), 44.0);
    col += (uSunCol*s1*0.55 + (uAmbTop*1.6+uSunCol*0.12)*s2)*vExtra.z;
    if (vExtra.z > 0.9) { float s3 = pow(max(dot(N, normalize(uKeyDir+Vd)), 0.0), 11.0); float fr = pow(1.0-max(dot(N, Vd), 0.0), 3.5); col += (uAmbTop*0.9+uSunCol*0.08)*(s3*0.2 + fr*0.045); } }
  if (vParams.z > 0.5) col = base;
  col += base*vColor.a*3.0;
  float dist = length(vWorld-uCam); float fg = 1.0-exp(-pow(dist*uFogDen, 2.0));
  col = mix(col, toLin(uFogCol), fg*(1.0-vExtra.y));
  o = vec4(finish(col, gl_FragCoord.xy), alpha);
}`);
const P_OUT = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP; uniform vec2 uRes; uniform float uPx;
void main(){ if (iParams.y < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 cp = uVP*(iModel*vec4(aPos, 1.0)); vec3 n = normalize(mat3(iModel)*aSmooth); vec4 cn = uVP*vec4(n, 0.0);
  vec2 d = normalize(cn.xy*uRes+1e-5); float px = uPx*iParams.y*clamp(14.0/cp.w, 0.35, 1.6);
  cp.xy += d*px*2.0/uRes*cp.w; gl_Position = cp; }`,
`#version 300 es
precision highp float; uniform vec3 uOutCol; out vec4 o; void main(){ o = vec4(uOutCol, 1.0); }`);
const P_SH = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uLightVP;
void main(){ if (iExtra.x > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } gl_Position = uLightVP*(iModel*vec4(aPos, 1.0)); }`,
`#version 300 es
precision highp float; out vec4 o; void main(){ o = vec4(1.0); }`);
const P_SKY = compile(`#version 300 es
precision highp float; layout(location=0) in vec3 aPos; out vec2 vP; void main(){ vP = aPos.xy*2.0; gl_Position = vec4(aPos.xy*2.0, 0.9999, 1.0); }`,
`#version 300 es
precision highp float; in vec2 vP; uniform mat4 uInvVP; uniform vec3 uSkyTop, uSkyMid, uSkyBot, uGlowDir, uGlowCol, uMoonDir; uniform float uStars, uMoon;
${COMMON}
out vec4 o;
void main(){ vec4 a = uInvVP*vec4(vP, -1.0, 1.0), b = uInvVP*vec4(vP, 1.0, 1.0); vec3 d = normalize(b.xyz/b.w-a.xyz/a.w);
  float h = d.y; vec3 col = mix(toLin(uSkyMid), toLin(uSkyTop), pow(clamp(h, 0.0, 1.0), 0.55));
  col = mix(col, toLin(uSkyBot), smoothstep(0.12, -0.08, h));
  float g = max(dot(d, normalize(uGlowDir)), 0.0); col += toLin(uGlowCol)*(pow(g, 6.0)*0.55+pow(g, 60.0)*0.9);
  if (uStars > 0.0 && h > 0.0) { vec2 sp = d.xz/(abs(d.y)+0.35)*38.0; vec2 id = floor(sp); float r = hash(id); vec2 c = fract(sp)-0.5-(vec2(hash(id+3.1), hash(id+7.7))-0.5)*0.6;
    float st = step(0.86, r)*smoothstep(0.11, 0.0, length(c))*(0.5+0.5*sin(uTime*3.0+r*40.0)); col += vec3(st)*uStars*smoothstep(0.0, 0.25, h); }
  if (uMoon > 0.0) { float m = dot(d, normalize(uMoonDir)); col += vec3(1.0, 0.97, 0.86)*smoothstep(0.9988, 0.9992, m)*uMoon*1.6 + vec3(0.5, 0.6, 0.9)*pow(max(m, 0.0), 220.0)*0.35*uMoon; }
  o = vec4(finish(col, gl_FragCoord.xy), 1.0); }`);
const P_BL = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP; out vec2 vUV; out vec4 vColor; out vec4 vParams; out vec4 vRect; out vec3 vWorld; out vec4 vExtra;
void main(){ vec4 wp = iModel*vec4(aPos, 1.0); vWorld = wp.xyz; vUV = aUV; vColor = iColor; vParams = iParams; vRect = iRect; vExtra = iExtra; gl_Position = uVP*wp; }`,
`#version 300 es
precision highp float; in vec2 vUV; in vec4 vColor; in vec4 vParams; in vec4 vRect; in vec3 vWorld; in vec4 vExtra;
uniform sampler2D uAtlas; uniform vec3 uCam, uLitCol;
${COMMON}
out vec4 o;
void main(){ vec4 c = vec4(toLin(vColor.rgb), vColor.a);
  if (vParams.w > 0.5) { vec4 t = texture(uAtlas, vRect.xy + vec2(vUV.x, 1.0-vUV.y)*vRect.zw); c.rgb *= toLin(t.rgb); c.a *= t.a; }
  if (vParams.x > 0.5) { float r = length(vUV-0.5)*2.0; c.a *= pow(clamp(1.0-r, 0.0, 1.0), vParams.y > 0.0 ? vParams.y : 1.5); }
  if (vParams.z < 0.5) c.rgb *= uLitCol;
  float dist = length(vWorld-uCam); float fg = 1.0-exp(-pow(dist*uFogDen, 2.0));
  if (vExtra.z > 0.5) { c.a *= (1.0-fg); o = vec4(finish(c.rgb, gl_FragCoord.xy)*c.a, 1.0); }
  else { c.rgb = mix(c.rgb, toLin(uFogCol), fg*(1.0-vExtra.y)); o = vec4(finish(c.rgb, gl_FragCoord.xy), c.a); } }`);

// ---------- shadow target ----------
const SHS = 2048;
const shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shTex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SHS, SHS, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
const shFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
const atlasTex = gl.createTexture();
const matTex = gl.createTexture();
function uploadMats(cvs) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, matTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); const n = cvs.length, sz = cvs[0].width;
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA, sz, sz, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); cvs.forEach((cv, i) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, sz, sz, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv)); gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, window.PS1 ? gl.NEAREST_MIPMAP_LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, window.PS1 ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);
  const ext = gl.getExtension('EXT_texture_filter_anisotropic'); if (ext) gl.texParameterf(gl.TEXTURE_2D_ARRAY, ext.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
function uploadAtlas(cv) { gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const ext = gl.getExtension('EXT_texture_filter_anisotropic'); if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8); }

// ---------- draw list ----------
const NOUV = [0, 0, 1, 1];
// o: {mesh, em, stud, out, unlit, tex:[x,y,w,h], texMode:1|2, noShadow, noFog}
// o.mat: material name (see materials.js); matS: studs per tile; matR: 1 = turn 90 deg, 2 = roof (gable ends use matG); matO: offset
function put(mat, col, o) { o = o || {}; const d = MESHES[o.mesh || 'cube'].data; const mt = (o.mat && !o.tex) ? MATS[o.mat] : null; const r = mt ? [o.matS || mt.s, o.matR || 0, o.matO || 0, o.matR === 2 ? MATS[o.matG || 'siding'].i : 0] : (o.tex || NOUV);
  d.push(mat[0],mat[1],mat[2],mat[3],mat[4],mat[5],mat[6],mat[7],mat[8],mat[9],mat[10],mat[11],mat[12],mat[13],mat[14],mat[15],
    col[0], col[1], col[2], o.em !== undefined ? o.em : (col[3] || 0), mt ? 0 : (o.stud || 0), o.out || 0, o.unlit ? 1 : 0, o.tex ? (o.texMode || 1) : 0, r[0], r[1], r[2], r[3], o.noShadow ? 1 : 0, o.noFog ? 1 : 0, o.spec || 0, mt ? mt.i + 1 : 0); }
// alpha-blended quad/billboard. o: {tex, glow:power, unlit, add, noFog, mesh}
const BL = [];
function putB(mat, col, a, o) { o = o || {}; BL.push({ mat, col, a, o }); }
const box = (x, y, z, sx, sy, sz, col, o) => put(M.mul(M.T(x, y, z), M.S(sx, sy, sz)), col, o);
function billboard(pos, w, h, cam, roll) { const f = V.norm(V.sub(cam.eye, pos)); let r = V.norm(V.cross([0,1,0], f)); let u = V.cross(f, r);
  if (roll) { const c = Math.cos(roll), s = Math.sin(roll); const r2 = V.add(V.mul(r, c), V.mul(u, s)); u = V.add(V.mul(u, c), V.mul(r, -s)); r = r2; }
  return [r[0]*w, r[1]*w, r[2]*w, 0, u[0]*h, u[1]*h, u[2]*h, 0, f[0], f[1], f[2], 0, pos[0], pos[1], pos[2], 1]; }

const ENV0 = { sunDir: [0.4, 0.8, 0.3], sunCol: [1, 1, 1], ambTop: [0.4, 0.45, 0.55], ambBot: [0.2, 0.2, 0.22], fogCol: [0.7, 0.8, 0.9], fogDen: 0.004,
  skyTop: [0.2, 0.4, 0.8], skyMid: [0.5, 0.7, 0.95], skyBot: [0.8, 0.85, 0.9], glowDir: [0, 0.2, 1], glowCol: [0, 0, 0], moonDir: [0, 1, 0], moon: 0, stars: 0,
  tint: [1, 1, 1], sat: 1, contrast: 1, exposure: 1, shadowSoft: 1.4, studAmt: 1, outPx: 2.6, outCol: [0.02, 0.02, 0.03], shadowR: 60, shadowC: null, lights: [], litCol: [1, 1, 1] };
const u3 = (loc, a) => gl.uniform3f(loc, a[0], a[1], a[2]);
function setCommon(P, env, time) { const u = P.u; u3(u.uTint, env.tint); gl.uniform1f(u.uSat, env.sat); gl.uniform1f(u.uContrast, env.contrast); gl.uniform1f(u.uExposure, env.exposure);
  gl.uniform1f(u.uTime, time); u3(u.uFogCol, env.fogCol); gl.uniform1f(u.uFogDen, env.fogDen); }
function drawAll(P) { for (const k in MESHES) { const m = MESHES[k]; if (!m.count) continue; gl.bindVertexArray(m.vao); gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.count); } }
function renderScene(cam, envIn, time) {
  const env = Object.assign({}, ENV0, envIn);
  for (const k in MESHES) { const m = MESHES[k]; m.count = m.data.length/INST; if (m.count) { gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.data), gl.DYNAMIC_DRAW); } }
  const asp = W/H; const proj = M.persp(cam.fov*Math.PI/180, asp, cam.near || 0.25, cam.far || 700);
  let up = [0, 1, 0]; if (cam.roll) { const f = V.norm(V.sub(cam.target, cam.eye)); const r = V.norm(V.cross(f, up)); up = V.add(V.mul(up, Math.cos(cam.roll)), V.mul(r, Math.sin(cam.roll))); }
  const view = M.look(cam.eye, cam.target, up); const VP = M.mul(proj, view);
  const sd = V.norm(env.sunDir); const sc = env.shadowC || cam.target; const R = env.shadowR;
  // snap the shadow frustum to texels so shadows do not shimmer when the camera moves
  const lview0 = M.look(V.add(sc, V.mul(sd, 200)), sc, Math.abs(sd[1]) > 0.95 ? [0, 0, 1] : [0, 1, 0]);
  const lproj = M.ortho(-R, R, -R, R, 1, 420); const LVP = M.mul(lproj, lview0);
  // shadow pass
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo); gl.viewport(0, 0, SHS, SHS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.0, 4.0);
  gl.useProgram(P_SH.p); gl.uniformMatrix4fv(P_SH.u.uLightVP, false, LVP); drawAll(P_SH); gl.disable(gl.POLYGON_OFFSET_FILL);
  // main
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.depthFunc(gl.LEQUAL);
  gl.useProgram(P_SKY.p); setCommon(P_SKY, env, time); gl.uniformMatrix4fv(P_SKY.u.uInvVP, false, M.inv(VP));
  u3(P_SKY.u.uSkyTop, env.skyTop); u3(P_SKY.u.uSkyMid, env.skyMid); u3(P_SKY.u.uSkyBot, env.skyBot); u3(P_SKY.u.uGlowDir, env.glowDir); u3(P_SKY.u.uGlowCol, env.glowCol);
  u3(P_SKY.u.uMoonDir, env.moonDir); gl.uniform1f(P_SKY.u.uMoon, env.moon); gl.uniform1f(P_SKY.u.uStars, env.stars);
  gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(MESHES.quad.vao); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.depthMask(true); gl.enable(gl.CULL_FACE);
  gl.useProgram(P_MAIN.p); const u = P_MAIN.u; setCommon(P_MAIN, env, time);
  gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uLightVP, false, LVP); u3(u.uCam, cam.eye); u3(u.uSunDir, sd); u3(u.uSunCol, env.sunCol);
  u3(u.uAmbTop, env.ambTop); u3(u.uAmbBot, env.ambBot); gl.uniform1f(u.uShadowSoft, env.shadowSoft); gl.uniform1f(u.uStudAmt, env.studAmt);
  { const f = V.norm(V.sub(cam.target, cam.eye)), r = V.norm(V.cross(f, [0, 1, 0])), up2 = V.cross(r, f); const kd = V.norm(V.add(V.add(V.mul(r, -0.55), V.mul(up2, 0.75)), V.mul(f, -0.35))); gl.uniform3f(u.uKeyDir, kd[0], kd[1], kd[2]); }
  const L = env.lights.slice(0, 20); const lp = new Float32Array(80), lc = new Float32Array(80);
  L.forEach((l, i) => { lp.set([l.p[0], l.p[1], l.p[2], l.r], i*4); lc.set([l.c[0], l.c[1], l.c[2], l.i], i*4); });
  gl.uniform1i(u.uNumPL, L.length); gl.uniform4fv(u.uPLPos, lp); gl.uniform4fv(u.uPLCol, lc);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.uniform1i(u.uAtlas, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u.uShadow, 1);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D_ARRAY, matTex); gl.uniform1i(u.uMat, 2); gl.uniform1f(u.uAO, env.ao === undefined ? 1 : env.ao); gl.activeTexture(gl.TEXTURE0);
  gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); drawAll(P_MAIN); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  // outlines (inverted hull)
  gl.useProgram(P_OUT.p); gl.uniformMatrix4fv(P_OUT.u.uVP, false, VP); gl.uniform2f(P_OUT.u.uRes, W, H); gl.uniform1f(P_OUT.u.uPx, env.outPx); u3(P_OUT.u.uOutCol, env.outCol);
  gl.cullFace(gl.FRONT); drawAll(P_OUT); gl.cullFace(gl.BACK);
  // blended quads, back to front
  if (BL.length) { const m = MESHES.quad; gl.useProgram(P_BL.p); setCommon(P_BL, env, time); gl.uniformMatrix4fv(P_BL.u.uVP, false, VP); u3(P_BL.u.uCam, cam.eye); u3(P_BL.u.uLitCol, env.litCol);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.uniform1i(P_BL.u.uAtlas, 0);
    BL.forEach(b => { b.d = V.len(V.sub([b.mat[12], b.mat[13], b.mat[14]], cam.eye)) + (b.o.bias || 0); }); BL.sort((a, b) => b.d - a.d);
    gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.inst);
    let i = 0; while (i < BL.length) { const add = !!BL[i].o.add; let j = i; const arr = [];
      while (j < BL.length && !!BL[j].o.add === add) { const b = BL[j], r = b.o.tex || NOUV; arr.push(...b.mat, b.col[0], b.col[1], b.col[2], b.a, b.o.glow ? 1 : 0, b.o.glow || 0, b.o.unlit || add ? 1 : 0, b.o.tex ? 1 : 0, r[0], r[1], r[2], r[3], 0, b.o.noFog ? 1 : 0, add ? 1 : 0, 0); j++; }
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.DYNAMIC_DRAW);
      if (add) gl.blendFunc(gl.ONE, gl.ONE); else gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, j - i); i = j; }
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE); }
  gl.bindVertexArray(null);
  for (const k in MESHES) MESHES[k].data.length = 0; BL.length = 0;
}
