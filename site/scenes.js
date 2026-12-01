/* Vault scenes: the 3D map behind the Graph view.
   Plain WebGL, no libraries. Notes are stars on folder orbits (galaxy, black hole, sun)
   or points inside a brain or a human body (veins, organs, bones; no skin). */
window.VaultGL = function (host, cb) {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, COARSE = matchMedia('(pointer: coarse)').matches;
  const canvas = document.createElement('canvas'); canvas.className = 'gl';
  canvas.setAttribute('aria-label', 'Map of the notes. Drag to spin, scroll or pinch to zoom, click a point to open its note.');
  const labels = document.createElement('div'); labels.className = 'glabels';
  host.prepend(labels); host.prepend(canvas);
  const api = {ok: false};
  const gl = canvas.getContext('webgl', {antialias: true, alpha: false, premultipliedAlpha: false});
  if (!gl) return api;

  /* ---------- math ---------- */
  const hex = h => { const n = parseInt(String(h || '#000').slice(1), 16) || 0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const qAxis = (x, y, z, a) => { const l = Math.hypot(x, y, z) || 1, s = Math.sin(a / 2) / l; return [x * s, y * s, z * s, Math.cos(a / 2)]; };
  const qMul = (a, b) => [a[0] * b[3] + a[3] * b[0] + a[1] * b[2] - a[2] * b[1], a[1] * b[3] + a[3] * b[1] + a[2] * b[0] - a[0] * b[2], a[2] * b[3] + a[3] * b[2] + a[0] * b[1] - a[1] * b[0], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qNorm = q => { const l = Math.hypot(...q) || 1; return q.map(v => v / l); };
  function qSlerp(a, b, t) { let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], bb = b; if (d < 0) { d = -d; bb = b.map(v => -v); } if (d > .9995) return qNorm(a.map((v, i) => v + (bb[i] - v) * t)); const th = Math.acos(d), s = Math.sin(th); return a.map((v, i) => v * Math.sin((1 - t) * th) / s + bb[i] * Math.sin(t * th) / s); }
  function qRot(q, v) { const [x, y, z, w] = q, [vx, vy, vz] = v; const ix = w * vx + y * vz - z * vy, iy = w * vy + z * vx - x * vz, iz = w * vz + x * vy - y * vx, iw = -x * vx - y * vy - z * vz; return [ix * w + iw * -x + iy * -z - iz * -y, iy * w + iw * -y + iz * -x - ix * -z, iz * w + iw * -z + ix * -y - iy * -x]; }
  let seed = 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const sphere = () => { const z = 2 * rnd() - 1, a = rnd() * 6.2832, s = Math.sqrt(1 - z * z); return [s * Math.cos(a), s * Math.sin(a), z]; };

  /* ---------- shaders ---------- */
  const VS_PT = 'attribute vec3 aPos;attribute float aSize;attribute vec3 aCol;attribute float aAlpha;uniform mat4 uMV,uP;uniform float uScale,uMax,uDim,uSide,uCz,uTime,uBeat,uDop,uDopR;uniform vec3 uBeatC;varying vec3 vC;varying float vA;' +
    'void main(){vC=aCol;vec4 mv=uMV*vec4(aPos,1.0);vec4 cv=uMV*vec4(0.0,0.0,0.0,1.0);float dop=uDop>0.0?max(0.12,1.0+uDop*clamp((cv.x-mv.x)/uDopR,-1.0,1.0)):1.0;vC*=mix(1.0,dop,0.35);float side=uSide==0.0?1.0:(uSide*(mv.z-uCz)>0.0?1.0:0.0);' +
    'float beat=uBeat>0.0?1.0+uBeat*0.35*max(0.0,1.0-distance(aPos,uBeatC)/60.0)*pow(max(0.0,sin(uTime*7.0)),6.0):1.0;' +
    'vA=aAlpha*uDim*side*beat*dop;gl_PointSize=min(aSize*uScale*beat/max(1.0,-mv.z),uMax);gl_Position=uP*mv;}';
  const FS_STAR = 'precision mediump float;varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord*2.0-1.0;float d=dot(p,p);if(d>1.0)discard;float core=smoothstep(0.075,0.0,d);float halo=exp(-d*7.0)*0.55*(1.0-d);gl_FragColor=vec4(vC,(core+halo)*vA);}';
  const FS_DUST = 'precision mediump float;varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord*2.0-1.0;float d=dot(p,p);if(d>1.0)discard;gl_FragColor=vec4(vC,exp(-d*4.0)*(1.0-d)*vA);}';
  const FS_NEB = 'precision mediump float;varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord*2.0-1.0;float d=dot(p,p);if(d>1.0)discard;gl_FragColor=vec4(vC,exp(-d*3.0)*(1.0-d)*vA);}';
  const VS_SKY = 'attribute vec3 aPos;attribute float aSize;attribute vec3 aCol;attribute float aAlpha;uniform mat4 uR,uP;uniform float uPR,uTime,uTw;varying vec3 vC;varying float vA;' +
    'void main(){vC=aCol;float ph=fract(sin(dot(aPos,vec3(12.9898,78.233,37.719)))*43758.5453)*6.2831;vA=aAlpha*(1.0-uTw*0.5*(0.5+0.5*sin(uTime*(0.7+ph*0.4)+ph)));' +
    'vec4 v=uR*vec4(aPos,0.0);gl_Position=uP*vec4(v.xyz*9000.0,1.0);gl_PointSize=aSize*uPR;}';
  const VS_LN = 'attribute vec3 aPos;attribute vec3 aCol;uniform mat4 uMV,uP;varying vec3 vC;void main(){vC=aCol;gl_Position=uP*uMV*vec4(aPos,1.0);}';
  const FS_LN = 'precision mediump float;varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.0);}';
  const VS_Q = 'attribute vec2 aCorner;uniform mat4 uMV,uP;uniform float uSize;uniform vec3 uCenter;varying vec2 vU;void main(){vU=aCorner;vec4 c=uMV*vec4(uCenter,1.0);gl_Position=uP*(c+vec4(aCorner*uSize,0.0,0.0));}';
  const FS_GLOW = 'precision mediump float;varying vec2 vU;uniform float uAlpha;uniform vec3 uCol;void main(){float d=dot(vU,vU);if(d>1.0)discard;float v=exp(-d*30.0)+exp(-d*7.0)*0.32+exp(-d*2.4)*0.09;' +
    'vec3 c=mix(uCol,vec3(1.0),clamp(exp(-d*40.0),0.0,1.0));gl_FragColor=vec4(c,v*uAlpha*(1.0-d));}';
  const NOISE = 'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}' +
    'float fbm(vec2 p){float s=0.0,a=0.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.03;a*=0.5;}return s;}';
  const FS_SUN = 'precision mediump float;varying vec2 vU;uniform float uTime,uAlpha;uniform vec3 uCore,uEdge,uHot;' + NOISE +
    'void main(){float d=length(vU);if(d>1.0)discard;float mu=sqrt(max(0.0,1.0-d*d));vec2 sp=vU/(0.35+mu);' +
    'float g=fbm(sp*5.0+vec2(uTime*0.05,-uTime*0.04));float g2=fbm(sp*14.0-vec2(uTime*0.08,uTime*0.03));' +
    'vec3 c=mix(uEdge,uCore,pow(mu,0.55));c*=0.72+0.5*g+0.18*g2;c+=uHot*pow(max(0.0,g2-0.55),2.0)*2.5;float a=smoothstep(1.0,0.985,d);gl_FragColor=vec4(c*uAlpha,a*uAlpha);}';
  const FS_CORONA = 'precision mediump float;varying vec2 vU;uniform float uTime,uAlpha,uIn;uniform vec3 uCol;' + NOISE +
    'void main(){float d=length(vU);if(d>1.0||d<uIn*0.98)discard;float a=atan(vU.y,vU.x);float r=(d-uIn)/(1.0-uIn);' +
    'float rays=fbm(vec2(a*3.0,uTime*0.08))*0.6+fbm(vec2(a*9.0,uTime*0.05+r*2.0))*0.4;float v=pow(1.0-r,2.6)*(0.45+rays*0.9)+exp(-r*18.0)*0.8;gl_FragColor=vec4(uCol,v*uAlpha);}';
  const FS_HOLE = 'precision mediump float;varying vec2 vU;uniform vec3 uBg;void main(){float d=length(vU);if(d>1.0)discard;gl_FragColor=vec4(uBg,smoothstep(1.0,0.93,d));}';
  const FS_LENS = 'precision mediump float;varying vec2 vU;uniform float uTime,uAlpha;uniform vec3 uCore,uArm;' + NOISE +
    'void main(){float d=length(vU)*2.6;float a=atan(vU.y,vU.x);float ph=exp(-pow((d-1.03)/0.025,2.0))*1.6;' +
    'float lens=exp(-pow((d-1.32)/0.2,2.0))*(0.55+0.6*fbm(vec2(a*4.0+uTime*0.6,d*3.0)))*(0.65+0.35*sin(a));' +
    'float halo=exp(-max(0.0,d-1.0)*1.6)*0.12;vec3 c=mix(uArm,uCore,clamp(ph+0.3,0.0,1.0));float v=(ph+lens+halo)*step(1.0,d+0.02);gl_FragColor=vec4(c,v*uAlpha);}';

  function compile(vs, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const loc = {}, n = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES), u = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveAttrib(p, i).name; loc[a] = gl.getAttribLocation(p, a); }
    for (let i = 0; i < u; i++) { const a = gl.getActiveUniform(p, i).name; loc[a] = gl.getUniformLocation(p, a); }
    return {p, loc};
  }
  let PR;
  try {
    PR = {star: compile(VS_PT, FS_STAR), dust: compile(VS_PT, FS_DUST), neb: compile(VS_PT, FS_NEB), sky: compile(VS_SKY, FS_DUST), skyneb: compile(VS_SKY, FS_NEB), ln: compile(VS_LN, FS_LN),
      glow: compile(VS_Q, FS_GLOW), sun: compile(VS_Q, FS_SUN), corona: compile(VS_Q, FS_CORONA), hole: compile(VS_Q, FS_HOLE), lens: compile(VS_Q, FS_LENS)};
  } catch (e) { return api; }
  const maxPt = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1] || 256;
  function mkBuf(data, dyn) { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); return {b, data}; }
  function push(buf) { gl.bindBuffer(gl.ARRAY_BUFFER, buf.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, buf.data); }
  function free(set) { if (!set) return; for (const k in set) if (set[k] && set[k].b) gl.deleteBuffer(set[k].b); }
  const QUAD = mkBuf(new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]));
  function draw(prog, attrs, mode, count, uni) {
    if (!count) return; gl.useProgram(prog.p); const on = [];
    for (const [name, buf, size] of attrs) { const l = prog.loc[name]; if (l === undefined || l < 0) continue; gl.bindBuffer(gl.ARRAY_BUFFER, buf.b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); on.push(l); }
    for (const k in uni) { const l = prog.loc[k]; if (!l) continue; const v = uni[k]; if (v.length === 16) gl.uniformMatrix4fv(l, false, v); else if (v.length === 3) gl.uniform3fv(l, v); else gl.uniform1f(l, v); }
    gl.drawArrays(mode, 0, count); on.forEach(l => gl.disableVertexAttribArray(l));
  }
  const ptAttrs = B => [['aPos', B.pos, 3], ['aSize', B.size, 1], ['aCol', B.col, 3], ['aAlpha', B.alpha, 1]];
  const quad = (prog, uni) => draw(prog, [['aCorner', QUAD, 2]], gl.TRIANGLES, 6, uni);
  class Cloud {
    constructor() { this.P = []; this.S = []; this.C = []; this.A = []; }
    add(p, s, c, a) { this.P.push(p[0], p[1], p[2]); this.S.push(s); this.C.push(c[0], c[1], c[2]); this.A.push(a); }
    get n() { return this.S.length; }
    buf(dyn) { const n = Math.max(1, this.n); const f = (arr, k) => { const t = new Float32Array(n * k); t.set(arr); return t; }; return {n: this.n, pos: mkBuf(f(this.P, 3), dyn), size: mkBuf(f(this.S, 1), dyn), col: mkBuf(f(this.C, 3), dyn), alpha: mkBuf(f(this.A, 1), dyn)}; }
  }

  /* ---------- state ---------- */
  let LOOK = {}, MAP = {}, GR = {nodes: [], links: [], home: null, order: []}, ST = {hover: null, sel: null, focus: false, filter: null};
  let SC = null, BUF = {}, rings = [], groups = [], labelOrder = [], Rg = 300, extent = {w: 600, h: 600}, spinAxis = [0, 0, 1];
  const W = {w: 1, h: 1}, FOV = 50 * Math.PI / 180, NEAR = 1, FAR = 12000;
  const cam = {x: 0, y: 0, z: 1000}; let dist0 = 1000, fly = null, qFrom = null, Gq = [0, 0, 0, 1], Q0 = [0, 0, 0, 1], uScale = 1, PRATIO = 1, active = true, running = false;
  const byId = {}, neigh = {}, SX = [], SY = [], SZ = [];
  const hovEl = document.createElement('div'), selEl = document.createElement('div'); hovEl.className = selEl.className = 'gnl'; hovEl.hidden = selEl.hidden = true; labels.append(hovEl, selEl);

  function rotMat(tr) { const [x, y, z, w] = Gq, x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2; return new Float32Array([1 - (yy + zz), xy + wz, xz - wy, 0, xy - wz, 1 - (xx + zz), yz + wx, 0, xz + wy, yz - wx, 1 - (xx + yy), 0, tr ? -cam.x : 0, tr ? -cam.y : 0, tr ? -cam.z : 0, 1]); }
  function pMat() { const f = 1 / Math.tan(FOV / 2), a = W.w / W.h; return new Float32Array([f / a, 0, 0, 0, 0, f, 0, 0, 0, 0, (FAR + NEAR) / (NEAR - FAR), -1, 0, 0, 2 * FAR * NEAR / (NEAR - FAR), 0]); }
  function toScreen(p) { const r = qRot(Gq, p), vx = r[0] - cam.x, vy = r[1] - cam.y, vz = r[2] - cam.z; if (vz > -NEAR) return [0, 0, 2]; const f = 1 / Math.tan(FOV / 2), a = W.w / W.h; return [(f / a * vx / -vz + 1) / 2 * W.w, (1 - f * vy / -vz) / 2 * W.h, 0]; }
  const viewZ = p => qRot(Gq, p)[2] - cam.z;

  /* ---------- scenes ---------- */
  const C = () => ({core: hex(LOOK.core), arm: hex(LOOK.arm), arm2: hex(LOOK.arm2), neb: hex(LOOK.neb)});
  const K = () => (COARSE ? .6 : 1) * (LOOK.stars || 1);
  function ringRadii(n, r0, step) { return Array.from({length: n}, (_, i) => i ? r0 + i * step : 0); }

  function sceneGalaxy() {
    const c = C(), k = K(), arms = Math.max(1, Math.round(LOOK.arms || 3)), tw = LOOK.twist ?? 1;
    const dust = new Cloud(), neb = new Cloud();
    const colAt = t => t < .3 ? mix(c.core, c.arm, t / .3) : mix(c.arm, c.arm2, Math.min(1, (t - .3) / .7));
    const ang = (r, a) => a * 2 * Math.PI / arms + tw * 2.1 * Math.log(1 + r / 16);
    for (let j = 0, n = 5200 * k; j < n; j++) { const t = Math.pow(rnd(), .85), r = 12 + t * Rg, a = ang(r, j % arms) + gauss() * (.11 + .32 * (1 - t)), b = .55 + .45 * rnd(); dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * (2.5 + 9 * (1 - t))], 1.3 + rnd() * 2.8, colAt(t).map(v => v * b), .2 + .55 * rnd()); }
    for (let j = 0, n = 1500 * k; j < n; j++) { const t = Math.sqrt(rnd()), r = 12 + t * Rg * 1.08, a = rnd() * 6.283; dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * 6], 1 + rnd() * 1.8, colAt(t).map(v => v * .8), .07 + .2 * rnd()); }
    for (let j = 0, n = 1100 * k; j < n; j++) { const r = Math.abs(gauss()) * Rg * .11 + 2, s = sphere(); dust.add([s[0] * r, s[1] * r, s[2] * r * .55], 1.2 + rnd() * 2.2, mix(c.core, [1, 1, 1], rnd() * .4), .22 + .4 * rnd()); }
    for (let j = 0, n = 110 * (LOOK.nebula ?? 1) * (COARSE ? .6 : 1); j < n; j++) { const t = .22 + .7 * rnd(), r = 12 + t * Rg, a = ang(r, j % arms) + gauss() * .1; dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * 2.5], 4 + rnd() * 6, c.neb, .45 + .4 * rnd()); }
    if ((LOOK.nebula ?? 1) > 0) {
      for (let j = 0, n = 150 * (COARSE ? .6 : 1) * Math.min(1.4, .5 + LOOK.nebula * .5); j < n; j++) { const t = .08 + .88 * rnd(), r = 12 + t * Rg, a = ang(r, j % arms) + gauss() * .2; neb.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * 4], (Rg * .14 + rnd() * Rg * .26) * (1 + .5 * (1 - t)), mix(c.neb, c.arm2, rnd() * .7), (.022 + .035 * rnd()) * LOOK.nebula); }
      for (let j = 0; j < 12; j++) { const r = rnd() * Rg * .08, a = rnd() * 6.283; neb.add([Math.cos(a) * r, Math.sin(a) * r, 0], Rg * (.3 + rnd() * .35), c.core, .05 * LOOK.nebula); }
    }
    return {dust, neb, kind: 'rings', glow: [0, 0, 0], fit: [.72, 1.02], q0: tall => qNorm(qMul(qMul(qAxis(1, 0, 0, tall ? -.2 : -.5), qAxis(0, 1, 0, tall ? .5 : .08)), qAxis(0, 0, 1, .3))), spin: [0, 0, 1]};
  }
  function sceneHole() {
    const c = C(), k = K(), dust = new Cloud(), neb = new Cloud(), Rh = Rg * .15, glow = LOOK.nebula ?? 1;
    for (let j = 0, n = 9500 * k; j < n; j++) {
      const t = Math.pow(rnd(), 1.45), r = Rh * (1.32 + 2.95 * t), a = rnd() * 6.2832 + t * 1.6, heat = 1 - t, band = .72 + .28 * Math.sin(r / Rh * 9 + a * .4);
      const col = heat > .6 ? mix(c.arm, c.core, (heat - .6) / .4) : mix(c.arm2, c.arm, heat / .6);
      dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * (.45 + 2.4 * t)], 1.3 + rnd() * 2.8 * (1 - t * .4), col.map(v => v * (.6 + .4 * rnd()) * band), .3 + .6 * heat);
    }
    for (let j = 0, n = 2600 * k; j < n; j++) { const t = Math.sqrt(rnd()), r = Rh * 4.2 + t * (Rg * 1.1 - Rh * 4.2), a = (j % 2) * Math.PI + r * .011 + gauss() * .35; dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * (3 + 9 * t)], 1 + rnd() * 1.8, mix(c.arm2, c.neb, rnd()).map(v => v * .75), .06 + .2 * rnd()); }
    for (let j = 0, n = 1500 * k; j < n; j++) { const s = rnd() < .5 ? -1 : 1, t = Math.pow(rnd(), .65), w = Rh * (.05 + t * .55) * Math.abs(gauss()), a = rnd() * 6.2832; dust.add([Math.cos(a) * w, Math.sin(a) * w, s * Rh * (1.1 + t * 7.5)], 1 + rnd() * 1.9, mix(c.core, [.62, .8, 1], .35 + .5 * t), .34 * (1 - t) + .05); }
    for (let j = 0, n = 110 * glow; j < n; j++) { const r = Rh * (1.5 + rnd() * 2.6), a = rnd() * 6.2832; neb.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * 3], Rh * (1 + rnd() * 1.6), mix(c.arm, c.neb, rnd()), (.035 + .05 * rnd()) * glow); }
    for (let j = 0; j < 10 * glow; j++) { const s = j % 2 ? 1 : -1; neb.add([0, 0, s * Rh * (2 + rnd() * 4)], Rh * (1.2 + rnd()), [.6, .78, 1], .035 * glow); }
    return {dust, neb, kind: 'rings', hole: Rh, ringStart: Rh * 2.25, dop: .75, fit: [.6, .82], q0: tall => qNorm(qMul(qMul(qAxis(1, 0, 0, tall ? -1.02 : -1.12), qAxis(0, 1, 0, tall ? .12 : .06)), qAxis(0, 0, 1, .25))), spin: [0, 0, 1]};
  }
  function sceneSun() {
    const c = C(), k = K(), dust = new Cloud(), neb = new Cloud(), Rs = Rg * .16;
    for (let l = 0; l < 26; l++) {
      const p = sphere(), t0 = sphere(), tan = [p[1] * t0[2] - p[2] * t0[1], p[2] * t0[0] - p[0] * t0[2], p[0] * t0[1] - p[1] * t0[0]], tl = Math.hypot(...tan) || 1, w = .15 + rnd() * .25, hgt = .15 + rnd() * .45;
      const f1 = p.map((v, i) => v - tan[i] / tl * w), f2 = p.map((v, i) => v + tan[i] / tl * w);
      for (let s = 0, n = 70 * k; s < n; s++) { const u = s / n, m = f1.map((v, i) => v + (f2[i] - v) * u), ml = Math.hypot(...m), r = Rs * (1 + hgt * Math.sin(Math.PI * u)); dust.add(m.map(v => v / ml * r + gauss() * Rs * .015), 1.5 + rnd() * 2.5, mix(c.neb, c.arm, rnd() * .5), .35 + .4 * rnd()); }
    }
    for (let j = 0, n = 2600 * k; j < n; j++) { const s = sphere(), r = Rs * (1.05 + Math.pow(rnd(), 2) * 5.5); dust.add(s.map(v => v * r), 1 + rnd() * 1.8, mix(c.arm, c.arm2, Math.min(1, (r / Rs - 1) / 4)), .08 + .25 * rnd() * Rs / r); }
    for (let j = 0, n = 1600 * k; j < n; j++) { const t = Math.sqrt(rnd()), r = Rs * 2 + t * (Rg - Rs * 2), a = rnd() * 6.2832; dust.add([Math.cos(a) * r, Math.sin(a) * r, gauss() * 4], 1 + rnd() * 1.5, mix(c.arm2, [1, 1, 1], .3).map(v => v * .7), .05 + .15 * rnd()); }
    for (let j = 0, n = 40 * (LOOK.nebula ?? 1); j < n; j++) { const s = sphere(), r = Rs * (1.2 + rnd() * 1.5); neb.add(s.map(v => v * r), Rs * (1 + rnd()), mix(c.arm, c.neb, rnd()), (.03 + .03 * rnd()) * (LOOK.nebula ?? 1)); }
    return {dust, neb, kind: 'rings', sun: Rs, ringStart: Rs * 2.3, fit: [.64, .86], q0: tall => qNorm(qMul(qAxis(1, 0, 0, tall ? -.9 : -1.05), qAxis(0, 0, 1, .4))), spin: [0, 0, 1]};
  }
  /* brain: folded cortex, cerebellum, brain stem */
  function brainPoint(S, cx, cy, cz) {
    const side = rnd() < .5 ? -1 : 1, u = sphere();
    let x = u[0] * .43, y = u[1] * .58, z = u[2] * .94;
    const fold = 1 + .07 * Math.sin(13 * u[1] + 8 * u[2] + 3 * side) * Math.sin(11 * u[0] + 7 * u[2]) + .03 * Math.sin(29 * u[2] + 17 * u[1]);
    x *= fold; y *= fold; z *= fold; if (y < -.28) y = -.28 + (y + .28) * .45;
    x = Math.abs(x) * side + side * .035;
    return [cx + x * S, cy + y * S, cz + z * S];
  }
  function sceneBrain() {
    const c = C(), k = K(), dust = new Cloud(), neb = new Cloud(), S = Rg * .78, anchors = [];
    for (let j = 0, n = 9000 * k; j < n; j++) { const p = brainPoint(S, 0, .1 * S, 0), t = (p[2] / S + 1) / 2, inner = rnd() < .12; const q = inner ? p.map((v, i) => v * (.3 + .6 * rnd()) + (i === 1 ? .1 * S * .4 : 0)) : p; dust.add(q, inner ? 1 + rnd() * 1.5 : 1.2 + rnd() * 2.2, mix(mix(c.arm2, c.arm, t), c.core, rnd() * .25), inner ? .08 + .15 * rnd() : .2 + .45 * rnd()); }
    for (let j = 0, n = 2200 * k; j < n; j++) { const s = sphere(), y = s[1] * .22, fold = 1 + .05 * Math.sin(60 * s[1]); dust.add([s[0] * .5 * S * fold, -.38 * S + y * S, -.62 * S + s[2] * .28 * S * fold], 1 + rnd() * 1.8, mix(c.arm2, c.neb, .3), .2 + .4 * rnd()); }
    for (let j = 0, n = 800 * k; j < n; j++) { const t = rnd(), a = rnd() * 6.2832, r = .085 * S * (1 - t * .3); dust.add([Math.cos(a) * r, -.35 * S - t * .55 * S, -.28 * S - t * .12 * S + Math.sin(a) * r], 1 + rnd() * 1.6, mix(c.arm, c.core, .3), .2 + .35 * rnd()); }
    for (let j = 0, n = 60 * (LOOK.nebula ?? 1); j < n; j++) { const p = brainPoint(S * .7, 0, .1 * S, 0); neb.add(p, S * (.25 + rnd() * .35), mix(c.neb, c.arm, rnd()), (.025 + .03 * rnd()) * (LOOK.nebula ?? 1)); }
    for (let i = 0; i < 18; i++) { const y = 1 - 2 * (i + .5) / 18 * .8 - .1, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996, side = i % 2 ? 1 : -1; anchors.push([side * (.24 + Math.abs(Math.cos(a)) * .16) * S, (.1 + y * .5) * S, Math.sin(a) * r * .8 * S]); }
    return {dust, neb, kind: 'anchors', anchors, spread: S * .11, home: [0, .05 * S, 0], glow: [0, .05 * S, 0], glowSize: .5, q0: tall => qNorm(qMul(qAxis(0, 1, 0, tall ? -.9 : -1.1), qAxis(1, 0, 0, .18))), spin: [0, 1, 0], ext: {w: S * 2, h: S * 1.75}, center: [0, -.05 * S, 0]};
  }
  /* human body: arteries, veins, organs, bones, brain; no skin */
  function sceneBody() {
    const c = C(), k = K(), dust = new Cloud(), neb = new Cloud(), H = Rg * 1.05, U = v => v.map(x => x * H);
    const regions = {};
    const reg = (name, p) => (regions[name] = regions[name] || []).push(p);
    const line = (a, b, n, s, col, al, jit, name) => { for (let i = 0; i < n; i++) { const t = rnd(), p = a.map((v, j) => v + (b[j] - v) * t + gauss() * jit); dust.add(U(p), s * (.7 + rnd() * .6), col, al * (.6 + .4 * rnd())); if (name && rnd() < .3) reg(name, U(p)); } };
    const blob = (cen, r, n, col, al, name, sz = 1.6) => { for (let i = 0; i < n; i++) { const s = sphere(), q = Math.cbrt(rnd()), p = [cen[0] + s[0] * r[0] * q, cen[1] + s[1] * r[1] * q, cen[2] + s[2] * r[2] * q]; dust.add(U(p), sz * (.7 + rnd() * .8), col.map(v => v * (.7 + .3 * rnd())), al * (.6 + .4 * rnd())); if (name && rnd() < .25) reg(name, U(p)); } };
    const art = c.arm, vein = c.arm2, organ = c.neb, bone = mix([.9, .92, 1], c.core, .15);
    const vessel = (pts, col, n, name, branch) => {
      for (let i = 0; i < pts.length - 1; i++) line(pts[i], pts[i + 1], n * 2.2 * k, 2.3, col, .7, .004, name);
      for (let b = 0; b < branch; b++) {
        const i = Math.floor(rnd() * (pts.length - 1)), t = rnd(); let p = pts[i].map((v, j) => v + (pts[i + 1][j] - v) * t), d = [gauss() * .02, gauss() * .02, gauss() * .01];
        for (let s = 0; s < 14; s++) { const q = p.map((v, j) => v + d[j]); line(p, q, 10 * k, 1.6, col, .5 * (1 - s / 14), .002, name); p = q; d = d.map(v => v * .9 + gauss() * .006); }
      }
    };
    const legs = s => [[s * .045, .12, 0], [s * .085, -.05, .01], [s * .095, -.42, .02], [s * .09, -.88, -.01], [s * .1, -.96, .05]];
    const arm = s => [[s * .03, .6, .01], [s * .17, .64, 0], [s * .23, .42, -.01], [s * .28, .2, .01], [s * .3, .08, .03]];
    vessel([[.02, .5, .03], [.01, .6, .02], [0, .62, 0], [-.01, .45, -.03], [0, .3, -.03], [0, .12, -.02]], art, 40, 'core', 6);
    for (const s of [-1, 1]) {
      vessel([[s * .02, .6, .01], [s * .03, .72, .01], [s * .035, .82, 0]], art, 30, 'head', 4);
      vessel(arm(s), art, 34, s < 0 ? 'armR' : 'armL', 10); vessel(arm(s).map(p => [p[0] + s * .012, p[1], p[2] - .012]), vein, 34, s < 0 ? 'armR' : 'armL', 8);
      vessel(legs(s), art, 40, s < 0 ? 'legR' : 'legL', 12); vessel(legs(s).map(p => [p[0] + s * .012, p[1], p[2] - .012]), vein, 40, s < 0 ? 'legR' : 'legL', 10);
    }
    vessel([[-.01, .14, -.01], [-.01, .45, -.02], [-.005, .55, .01]], vein, 40, 'core', 4);
    // organs
    blob([.025, .48, .03], [.04, .045, .035], 900 * k, mix(art, c.core, .3), .75, 'heart', 1.8);
    for (const s of [-1, 1]) blob([s * .07, .5, 0], [.05, .1, .05], 1400 * k, mix(organ, vein, .35), .35, s < 0 ? 'lungR' : 'lungL');
    blob([-.05, .37, .01], [.075, .035, .045], 800 * k, mix(organ, art, .5).map(v => v * .8), .4, 'liver');
    blob([.05, .35, .02], [.035, .045, .03], 500 * k, mix(organ, c.core, .2), .4, 'stomach');
    for (const s of [-1, 1]) blob([s * .055, .28, -.035], [.018, .03, .015], 250 * k, mix(art, organ, .5), .5, 'kidney');
    for (let i = 0, n = 2600 * k; i < n; i++) { const t = rnd(), p = [.065 * Math.sin(t * 19) * (1 - .2 * Math.cos(t * 7)), .28 - t * .15 + .012 * Math.sin(t * 43), .02 + .02 * Math.cos(t * 23)]; dust.add(U(p.map(v => v + gauss() * .005)), 1.3 + rnd(), mix(organ, c.core, .25 * rnd()), .35 + .3 * rnd()); if (rnd() < .2) reg('gut', U(p)); }
    // bones: skull, spine, ribs, pelvis, limbs
    for (let i = 0, n = 1600 * k; i < n; i++) { const s = sphere(); dust.add(U([s[0] * .085, .88 + s[1] * .105, s[2] * .095]), 1.3 + rnd(), bone, .16 + .18 * rnd()); }
    for (let i = 0; i < 26; i++) blob([0, .15 + i * .026, -.05], [.012, .008, .012], 40 * k, bone, .45, 'spine', 1.4);
    for (let r = 0; r < 11; r++) for (let i = 0, n = 120 * k; i < n; i++) { const a = rnd() * Math.PI, y = .62 - r * .026 - Math.sin(a) * .015, w = .1 + .015 * Math.sin(r / 11 * Math.PI); dust.add(U([Math.cos(a) * w, y, -.05 + Math.sin(a) * .09]), 1.5, bone, .3 + .15 * rnd()); dust.add(U([-Math.cos(a) * w, y, -.05 + Math.sin(a) * .09]), 1.5, bone, .3 + .15 * rnd()); }
    for (let i = 0, n = 700 * k; i < n; i++) { const a = rnd() * Math.PI * 2, s = rnd() < .5 ? -1 : 1; dust.add(U([s * (.03 + .05 * Math.abs(Math.cos(a))), .14 + .04 * Math.sin(a), -.03 + .03 * Math.cos(a)]), 1.1, bone, .2 + .15 * rnd()); }
    for (const s of [-1, 1]) { for (const seg of [[arm(s)[1], arm(s)[2]], [arm(s)[2], arm(s)[3]], [legs(s)[1], legs(s)[2]], [legs(s)[2], legs(s)[3]], [[s * .02, .64, .02], [s * .17, .66, -.01]]]) line(seg[0].map((v, j) => v + (j === 2 ? -.02 : 0)), seg[1].map((v, j) => v + (j === 2 ? -.02 : 0)), 320 * k, 1.5, bone, .3, .003); }
    // brain inside the skull
    for (let i = 0, n = 2600 * k; i < n; i++) { const p = brainPoint(.085, 0, .895, .005), t = (p[2] / .085 + 1) / 2; dust.add(U(p), 1.1 + rnd() * 1.4, mix(mix(c.neb, c.arm, t), c.core, .3), .3 + .4 * rnd()); if (rnd() < .3) reg('head', U(p)); }
    for (let j = 0, n = 40 * (LOOK.nebula ?? 1); j < n; j++) { const pick = [[.025, .48, .03], [0, .9, 0], [-.05, .37, 0], [0, .25, 0]][j % 4]; neb.add(U(pick.map(v => v + gauss() * .03)), H * (.08 + rnd() * .12), j % 4 === 0 ? art : mix(organ, c.core, .3), (.03 + .03 * rnd()) * (LOOK.nebula ?? 1)); }
    const order = ['legL', 'legR', 'armL', 'armR', 'gut', 'lungL', 'lungR', 'head', 'liver', 'stomach', 'spine', 'kidney', 'core'];
    return {dust, neb, kind: 'anchors', regions, order, home: U([.025, .48, .03]), glow: U([.025, .48, .03]), glowSize: .22, beat: U([.025, .48, .03]),
      q0: () => qNorm(qAxis(0, 1, 0, .35)), spin: [0, 1, 0], ext: {w: H * .75, h: H * 2.42}, center: [0, .025 * H, 0]};
  }
  const SCENES = {galaxy: sceneGalaxy, blackhole: sceneHole, sun: sceneSun, brain: sceneBrain, body: sceneBody};

  /* ---------- layout ---------- */
  function layout() {
    seed = 11; rings = []; groups = [];
    const order = GR.order.filter(r => GR.nodes.some(n => n.r === r));
    if (SC.kind === 'rings') {
      const r0 = SC.ringStart || 26, step = SC.ringStart ? Math.max(20, (Rg - r0) / Math.max(1, order.length - 1)) : 26;
      order.forEach((name, i) => {
        const nodes = GR.nodes.filter(n => n.r === name).sort((a, b) => a.t.localeCompare(b.t));
        const phi = rnd() * Math.PI * 2, tilt = i ? (rnd() - .5) * .55 : 0, rg = {name, i, R: i ? r0 + (i - 1) * step : 0, nodes, q: qAxis(Math.cos(phi), Math.sin(phi), 0, tilt), code: nodes.every(n => n.k === 'code')};
        if (!i) { nodes.forEach((n, j) => { const a = j * 2.3 + .7, rr = SC.hole ? SC.hole * 1.9 : SC.sun ? SC.sun * 1.45 : 15; n.pos = n.id === GR.home ? [0, 0, 0] : [Math.cos(a) * rr, Math.sin(a) * rr, (rnd() - .5) * 4]; }); rg.anchor = [0, -(SC.hole ? SC.hole * 1.1 : SC.sun ? SC.sun * 1.15 : 18), 0]; }
        else {
          const k = nodes.length, span = Math.min(5.4, .6 + k * .085), c = i * 2.39996 + .5;
          nodes.forEach((nd, j) => { const a = c + span * ((j + .5) / k - .5) + (rnd() - .5) * span / k * .9, r = rg.R * (1 + (rnd() - .5) * .12) + (rnd() - .5) * 5; nd.pos = qRot(rg.q, [Math.cos(a) * r, Math.sin(a) * r, (rnd() - .5) * rg.R * .06]); });
          rg.anchor = qRot(rg.q, [Math.cos(c) * rg.R * 1.12, Math.sin(c) * rg.R * 1.12, 0]);
        }
        rings.push(rg); groups.push(rg);
      });
    } else {
      const slots = SC.order ? SC.order.map(n => SC.regions[n]).filter(Boolean) : SC.anchors.map(a => null);
      const nonCore = order.filter(r => r !== 'Core').sort((a, b) => GR.nodes.filter(n => n.r === b).length - GR.nodes.filter(n => n.r === a).length);
      order.forEach(name => {
        const nodes = GR.nodes.filter(n => n.r === name).sort((a, b) => a.t.localeCompare(b.t)), g = {name, nodes, code: nodes.every(n => n.k === 'code')};
        if (name === 'Core') {
          nodes.forEach((n, j) => { const a = j * 2.3 + .7, s = SC.spread || Rg * .05; n.pos = n.id === GR.home ? SC.home.slice() : SC.home.map((v, i) => v + (i === 0 ? Math.cos(a) : i === 1 ? Math.sin(a) : .3) * s * .6); });
          g.anchor = SC.home.map((v, i) => v + (i === 1 ? -(SC.spread || 20) * .9 : 0));
        } else {
          const idx = nonCore.indexOf(name);
          if (SC.order) { const pts = slots[idx % slots.length] || [SC.home]; nodes.forEach(n => { n.pos = pts[Math.floor(rnd() * pts.length)].map(v => v + gauss() * 3); }); }
          else { const a = SC.anchors[idx % SC.anchors.length]; nodes.forEach(n => { const s = sphere(); n.pos = a.map((v, i) => v + s[i] * SC.spread * Math.cbrt(rnd())); }); }
          const cen = [0, 0, 0]; nodes.forEach(n => n.pos.forEach((v, i) => cen[i] += v / nodes.length)); g.anchor = cen;
        }
        groups.push(g);
      });
    }
    labelOrder = groups.slice().sort((a, b) => (a.name === 'Core' ? 0 : 1) - (b.name === 'Core' ? 0 : 1) || b.nodes.length - a.nodes.length);
  }
  function rebuild(keepView) {
    const sc = LOOK.scene in SCENES ? LOOK.scene : 'galaxy';
    seed = 7; const ringsN = GR.order.length;
    Rg = sc === 'body' || sc === 'brain' ? 320 : Math.max(220, (26 + Math.max(1, ringsN - 1) * 26) * 1.12);
    if (sc === 'blackhole') Rg = Math.max(300, (ringsN - 2) * 18 / .64); else if (sc === 'sun') Rg = Math.max(Rg, (ringsN - 2) * 20 / .6);
    free(BUF.dust); free(BUF.neb); free(BUF.sky); free(BUF.ring); free(BUF.link); free(BUF.node); free(BUF.bead);
    SC = SCENES[sc](); BUF.dust = SC.dust.buf(); BUF.neb = SC.neb.buf();
    // background sky
    seed = 3; const sky = new Cloud(), tints = [[1, 1, 1], [.78, .86, 1], [1, .92, .8], hex(LOOK.arm)];
    for (let j = 0, n = (COARSE ? 1000 : 1700) * (LOOK.sky ?? 1); j < n; j++) { const b = Math.pow(rnd(), 2.6); sky.add(sphere(), 1 + b * 2.4, tints[j % 4], .18 + .8 * b); }
    BUF.sky = sky.buf();
    const skn = new Cloud(), palette = [hex(LOOK.neb), hex(LOOK.arm2), hex(LOOK.arm), hex(LOOK.core)];
    for (let j = 0, n = 18 * Math.min(1.5, (LOOK.nebula ?? 1) + .3); j < n; j++) { const d = sphere(); skn.add(d, 260 + rnd() * 520, palette[j % 4].map(v => v * (.6 + .4 * rnd())), (.035 + .05 * rnd()) * Math.min(1.4, (LOOK.sky ?? 1) * .8 + .2)); }
    free(BUF.skyneb); BUF.skyneb = skn.buf();
    layout();
    // rings, links, notes, beads
    const rp = []; rings.forEach(rg => { if (!rg.i) return; rg.v0 = rp.length / 3; for (let k = 0; k < 180; k++) for (const kk of [k, k + 1]) { const a = kk / 180 * Math.PI * 2; rp.push(...qRot(rg.q, [Math.cos(a) * rg.R, Math.sin(a) * rg.R, 0])); } rg.v1 = rp.length / 3; });
    BUF.ring = {n: rp.length / 3, pos: mkBuf(new Float32Array(rp.length ? rp : [0, 0, 0])), col: mkBuf(new Float32Array(Math.max(3, rp.length)), true)};
    const lp = new Float32Array(Math.max(6, GR.links.length * 6)); GR.links.forEach((l, j) => lp.set([...byId[l.a].pos, ...byId[l.b].pos], j * 6));
    BUF.link = {n: GR.links.length * 2, pos: mkBuf(lp), col: mkBuf(new Float32Array(lp.length), true)};
    const nn = GR.nodes.length, np = new Float32Array(Math.max(3, nn * 3)); GR.nodes.forEach((n, i) => np.set(n.pos, i * 3));
    BUF.node = {n: nn, pos: mkBuf(np), size: mkBuf(new Float32Array(Math.max(1, nn)), true), col: mkBuf(new Float32Array(Math.max(3, nn * 3)), true), alpha: mkBuf(new Float32Array(Math.max(1, nn)), true)};
    const nb = SC.kind === 'rings' ? rings.filter(r => r.i).length * 2 : Math.min(48, GR.links.length);
    BUF.bead = {n: nb, pos: mkBuf(new Float32Array(Math.max(3, nb * 3)), true), size: mkBuf(new Float32Array(Math.max(1, nb)).fill(SC.kind === 'rings' ? 26 : 14)), col: mkBuf(new Float32Array(Math.max(3, nb * 3)).fill(1)), alpha: mkBuf(new Float32Array(Math.max(1, nb)), true)};
    BUF.pulses = Array.from({length: nb}, (_, i) => ({l: Math.floor(rnd() * GR.links.length), t: rnd(), sp: .25 + rnd() * .5}));
    // labels
    labels.querySelectorAll('.gcl').forEach(e => e.remove());
    groups.forEach(g => {
      const d = document.createElement('div'); d.className = 'gcl'; const b = document.createElement('b'); b.textContent = cb.labelOf ? cb.labelOf(g.name) : g.name;
      const s = document.createElement('span'); s.textContent = cb.countOf ? cb.countOf(g) : g.nodes.length + ' notes'; d.append(b, s); labels.prepend(d); g.el = d;
    });
    const measure = () => groups.forEach(g => { g.lw = g.el.offsetWidth; g.lh = g.el.offsetHeight; }); measure(); if (document.fonts) document.fonts.ready.then(measure);
    extent = SC.ext || {w: Rg * 2, h: Rg * 2}; spinAxis = SC.spin;
    const tall = W.h > W.w * 1.2; Q0 = SC.q0(tall);
    resize(true);
    if (!keepView) { Gq = Q0.slice(); const c0 = SC.center || [0, 0, 0]; if (RM) Object.assign(cam, {x: c0[0], y: c0[1], z: dist0}); else { Object.assign(cam, {x: c0[0], y: c0[1], z: dist0 * 1.5}); fly = {from: {...cam}, to: {x: c0[0], y: c0[1], z: dist0}, t0: performance.now(), dur: 2000}; } }
    style();
  }
  function resize(force) {
    const r = host.getBoundingClientRect(); W.w = Math.max(1, r.width); W.h = Math.max(1, r.height);
    PRATIO = Math.min(devicePixelRatio || 1, COARSE ? 1.75 : 2);
    canvas.width = Math.round(W.w * PRATIO); canvas.height = Math.round(W.h * PRATIO); gl.viewport(0, 0, canvas.width, canvas.height);
    const t = Math.tan(FOV / 2), asp = W.w / W.h, old = dist0;
    dist0 = Math.max(extent.h / 2 / t, extent.w / 2 / (t * asp)) * 1.04;
    if (SC && SC.kind === 'rings') { const f = SC.fit || [.8, 1]; dist0 = asp < .83 ? Rg * f[0] / (t * asp) : Math.max(Rg * f[1] / (t * Math.min(1, asp)), Rg * f[1] / t * .8); }
    if (!fly && Math.abs(cam.z - old) < 1 && force !== true) cam.z = dist0;
    uScale = canvas.height / (2 * t);
  }

  /* ---------- styling ---------- */
  const visNode = n => !!n && (n.k !== 'code' || MAP.code);
  const visLink = l => visNode(byId[l.a]) && visNode(byId[l.b]) && (l.t !== 'mention' || MAP.mention);
  function folderCol(i) { const h = (i * 47 % 360) / 60, c = .55, x = c * (1 - Math.abs(h % 2 - 1)), m = .38; const [r, g, b] = h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x]; return [r + m, g + m, b + m]; }
  function style() {
    if (!BUF.node) return;
    const gi = {}; groups.forEach((g, i) => gi[g.name] = i);
    const hl = ST.focus && ST.sel ? ST.sel : (ST.hover || ST.sel), nb = hl ? neigh[hl] : null, strict = ST.focus && ST.sel, F = ST.filter;
    const B = BUF.node, sz = B.size.data, co = B.col.data, al = B.alpha.data, note = hex(LOOK.note);
    GR.nodes.forEach((n, i) => {
      const vis = visNode(n); let a = vis ? 1 : 0;
      if (vis && F && !F.has(n.id)) a = .12;
      if (vis && nb) a = (n.id === hl || nb.has(n.id)) ? 1 : (strict ? .05 : Math.min(a, .28));
      let s = vis ? ((n.k === 'code' ? 7 : 11) + Math.sqrt(n.deg || 0) * 3.2) * (MAP.size || 1) * (SC.kind === 'anchors' ? .8 : 1) : 0; if (n.id === hl) s *= 1.6;
      if (n.id === GR.home && (SC.kind === 'rings' || SC.glow)) { s = 0; a = 0; }
      sz[i] = s; al[i] = a; co.set(MAP.folders ? folderCol(gi[n.r] || 0) : n.k === 'code' ? note.map(v => v * .62) : note, i * 3);
    });
    push(B.size); push(B.col); push(B.alpha);
    const lc = BUF.link.col.data, lcol = hex(LOOK.link), base = {link: .26, mention: .13, code: .12};
    GR.links.forEach((l, j) => {
      let v = visLink(l) ? base[l.t] * (MAP.link ?? 1) * (SC.kind === 'anchors' ? .45 : SC.hole || SC.sun ? .6 : 1) : 0;
      if (v && F && !(F.has(l.a) || F.has(l.b))) v *= .2;
      if (v && nb) v = (l.a === hl || l.b === hl) ? Math.min(1, .55 + .25 * (MAP.link ?? 1)) : (strict ? 0 : v * .3);
      for (let k = 0; k < 2; k++) lc.set([lcol[0] * v, lcol[1] * v, lcol[2] * v], j * 6 + k * 3);
    });
    push(BUF.link.col);
    const rc = BUF.ring.col.data, rcol = mix(hex(LOOK.arm), [1, 1, 1], .5);
    rings.forEach(rg => { if (!rg.i) return; const v = MAP.rings && (!rg.code || MAP.code) ? (strict ? .03 : .11) : 0; for (let k = rg.v0; k < rg.v1; k++) rc.set([rcol[0] * v, rcol[1] * v, rcol[2] * v], k * 3); });
    push(BUF.ring.col);
  }

  /* ---------- camera + input ---------- */
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function flyTo(id) {
    const n = byId[id]; if (!n) return; const w = qRot(Gq, n.pos), d = Math.max(140, dist0 * .26);
    const to = {x: w[0], y: w[1], z: w[2] + d}; if (RM) Object.assign(cam, to); else fly = {from: {...cam}, to, t0: performance.now(), dur: 900};
  }
  function flyToAt(id, sx, sy) {
    const n = byId[id]; if (!n) return; const w = qRot(Gq, n.pos), d = Math.max(140, dist0 * .26), k = 2 * d * Math.tan(FOV / 2) / W.h;
    const to = {x: w[0] - ((sx ?? W.w / 2) - W.w / 2) * k, y: w[1] + ((sy ?? W.h / 2) - W.h / 2) * k, z: w[2] + d};
    if (RM) Object.assign(cam, to); else fly = {from: {...cam}, to, t0: performance.now(), dur: 900};
  }
  function reveal(id, a) {
    const n = byId[id]; if (!n) return; const s = toScreen(n.pos);
    if (s[2] || (s[0] > a.x0 && s[0] < a.x1 && s[1] > a.y0 && s[1] < a.y1)) return;
    const w = qRot(Gq, n.pos), k = 2 * (cam.z - w[2]) * Math.tan(FOV / 2) / W.h, to = {x: cam.x + (s[0] - a.cx) * k, y: cam.y - (s[1] - a.cy) * k, z: cam.z};
    if (RM) Object.assign(cam, to); else fly = {from: {...cam}, to, t0: performance.now(), dur: 650};
  }
  function reset() { const c0 = SC && SC.center || [0, 0, 0]; qFrom = Gq.slice(); fly = {from: {...cam}, to: {x: c0[0], y: c0[1], z: dist0}, t0: performance.now(), dur: RM ? 1 : 700, rot: true}; }
  const P = new Map(); let mode = null, moved = 0, pinch = null, lastPt = null;
  const per = () => 2 * cam.z * Math.tan(FOV / 2) / W.h;
  const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function rotate(dx, dy) { const ang = Math.hypot(dx, dy) * .0055; if (ang) Gq = qNorm(qMul(qAxis(dy, dx, 0, ang), Gq)); }
  function pan(dx, dy) { const k = per(); cam.x -= dx * k; cam.y += dy * k; }
  function zoomAt(f, sx, sy) { const k = per(), wx = cam.x + (sx - W.w / 2) * k, wy = cam.y - (sy - W.h / 2) * k, nz = Math.min(Math.max(cam.z * f, 30), dist0 * 4), r = nz / cam.z; cam.x = wx + (cam.x - wx) * r; cam.y = wy + (cam.y - wy) * r; cam.z = nz; }
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    fly = null; try { canvas.setPointerCapture(e.pointerId); } catch (er) {}
    P.set(e.pointerId, local(e));
    if (P.size === 1) { moved = 0; mode = (e.button === 2 || e.shiftKey) ? 'pan' : 'rot'; canvas.classList.add('drag'); } else if (P.size === 2) { mode = 'pinch'; moved = 99; pinch = pinchState(); }
  });
  function pinchState() { const [a, b] = [...P.values()]; return {d: Math.hypot(a[0] - b[0], a[1] - b[1]), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2}; }
  canvas.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId), [x, y] = local(e);
    if (!p) { if (e.pointerType === 'mouse') { const id = pick(x, y, 12); if (id !== ST.hover) { ST.hover = id; canvas.classList.toggle('hot', !!id); style(); } cb.onHover && cb.onHover(id, e.clientX, e.clientY); } return; }
    const dx = x - p[0], dy = y - p[1]; p[0] = x; p[1] = y; moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'rot' && P.size === 1) rotate(dx, dy); else if (mode === 'pan' && P.size === 1) pan(dx, dy);
    else if (mode === 'pinch' && P.size === 2) { const s = pinchState(); if (s.d > 0 && pinch.d > 0) zoomAt(pinch.d / s.d, s.x, s.y); pan(s.x - pinch.x, s.y - pinch.y); pinch = s; }
  });
  function endPtr(e) {
    if (!P.has(e.pointerId)) return; P.delete(e.pointerId);
    if (P.size === 0) { canvas.classList.remove('drag'); if (moved < 7 && mode !== 'pinch' && e.type === 'pointerup') { const [x, y] = local(e); cb.onClick && cb.onClick(pick(x, y, e.pointerType === 'mouse' ? 12 : 24), e); } mode = null; }
    else if (P.size === 1) mode = 'rot';
  }
  canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
  canvas.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !P.size && ST.hover) { ST.hover = null; canvas.classList.remove('hot'); style(); cb.onHover && cb.onHover(null); } });
  canvas.addEventListener('wheel', e => { e.preventDefault(); fly = null; const [x, y] = local(e); zoomAt(Math.exp(e.deltaY * (e.deltaMode ? .05 : .0012)), x, y); }, {passive: false});
  function pick(x, y, rad) {
    let best = null, bd = 1e9;
    GR.nodes.forEach((n, i) => { if (!visNode(n) || SZ[i] > 1) return; const hit = n.id === GR.home ? Math.max(rad, 26) : rad, d = Math.hypot(SX[i] - x, SY[i] - y); if (d < hit && d < bd) { bd = d; best = n.id; } });
    return best;
  }

  /* ---------- frame ---------- */
  let prev = performance.now(), fc = 0, ft = prev;
  function place(el, s, dx, dy) { const [x, y, z] = s; if (z > 1 || x < -200 || y < -100 || x > W.w + 200 || y > W.h + 100) { el.style.opacity = 0; return; } el.style.opacity = 1; el.style.transform = 'translate(' + (x + dx).toFixed(1) + 'px,' + (y + dy).toFixed(1) + 'px) translate(-50%,-50%)'; }
  function frame(now) {
    if (!active || !BUF.node) { running = false; return; }
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    fc++; if (now - ft > 500) { cb.onFps && cb.onFps(Math.round(fc * 1000 / (now - ft))); fc = 0; ft = now; }
    if (fly) { const t = Math.min(1, (now - fly.t0) / fly.dur), e = ease(t); for (const k of ['x', 'y', 'z']) cam[k] = fly.from[k] + (fly.to[k] - fly.from[k]) * e; if (fly.rot && qFrom) Gq = qSlerp(qFrom, Q0, e); if (t >= 1) fly = null; }
    if ((LOOK.spin ?? 1) > 0 && !RM && !P.size && !ST.sel && !fly) Gq = qNorm(qMul(Gq, qAxis(...spinAxis, .04 * LOOK.spin * dt)));
    const time = now / 1000, strict = ST.focus && ST.sel;
    // beads: lights on rings, or signals running along links
    const bp = BUF.bead.pos.data, ba = BUF.bead.alpha.data; let b = 0;
    if (SC.kind === 'rings') rings.forEach(rg => { if (!rg.i) return; const on = MAP.beads && MAP.rings && (!rg.code || MAP.code) && !strict; for (let k = 0; k < 2; k++) { const a = (RM ? 0 : time) * (.06 + 1.2 / rg.R) * (rg.i % 2 ? 1 : -1) + k * Math.PI + rg.i * 1.7; bp.set(qRot(rg.q, [Math.cos(a) * rg.R, Math.sin(a) * rg.R, 0]), b * 3); ba[b] = on ? .85 : 0; b++; } });
    else BUF.pulses.forEach(p => { const l = GR.links[p.l]; if (!l) { b++; return; } if (!RM) p.t += dt * p.sp; if (p.t > 1) { p.t = 0; p.l = Math.floor(Math.random() * GR.links.length); } const A = byId[GR.links[p.l].a].pos, Bp = byId[GR.links[p.l].b].pos; bp.set(A.map((v, i) => v + (Bp[i] - v) * p.t), b * 3); ba[b] = MAP.beads && visLink(GR.links[p.l]) && !strict ? .9 * Math.sin(Math.PI * p.t) : 0; b++; });
    if (b) { push(BUF.bead.pos); push(BUF.bead.alpha); }
    const bg = hex(LOOK.bg || '#02030a'); gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    const MV = rotMat(true), PM = pMat(), U = {uMV: MV, uP: PM, uScale, uMax: maxPt, uDim: 1, uSide: 0, uCz: 0, uTime: time, uBeat: 0, uBeatC: [0, 0, 0]};
    const dim = strict ? .35 : 1, coreC = hex(LOOK.core), armC = hex(LOOK.arm), arm2C = hex(LOOK.arm2), glowK = LOOK.glow ?? 1;
    draw(PR.skyneb, ptAttrs(BUF.skyneb), gl.POINTS, BUF.skyneb.n, {uR: rotMat(false), uP: PM, uPR: PRATIO * Math.max(.7, Math.min(1.4, W.h / 900)), uTime: time, uTw: 0});
    draw(PR.sky, ptAttrs(BUF.sky), gl.POINTS, BUF.sky.n, {uR: rotMat(false), uP: PM, uPR: PRATIO, uTime: time, uTw: LOOK.twinkle && !RM ? 1 : 0});
    const dustU = Object.assign({}, U, {uMax: 7 * PRATIO, uDim: dim, uBeat: SC.beat && !RM ? 1 : 0, uBeatC: SC.beat || [0, 0, 0], uDop: SC.dop || 0, uDopR: (SC.hole || 50) * 4});
    const links = () => { draw(PR.ln, [['aPos', BUF.ring.pos, 3], ['aCol', BUF.ring.col, 3]], gl.LINES, BUF.ring.n, U); draw(PR.ln, [['aPos', BUF.link.pos, 3], ['aCol', BUF.link.col, 3]], gl.LINES, BUF.link.n, U); };
    if (SC.hole) {
      const cz = viewZ([0, 0, 0]);
      draw(PR.neb, ptAttrs(BUF.neb), gl.POINTS, BUF.neb.n, Object.assign({}, U, {uDim: dim}));
      draw(PR.dust, ptAttrs(BUF.dust), gl.POINTS, BUF.dust.n, Object.assign({}, dustU, {uSide: -1, uCz: cz}));
      links();
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); quad(PR.hole, {uMV: MV, uP: PM, uSize: SC.hole, uCenter: [0, 0, 0], uBg: bg}); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      quad(PR.lens, {uMV: MV, uP: PM, uSize: SC.hole * 2.6, uCenter: [0, 0, 0], uTime: time, uAlpha: 1.25 * glowK, uCore: coreC, uArm: armC});
      draw(PR.dust, ptAttrs(BUF.dust), gl.POINTS, BUF.dust.n, Object.assign({}, dustU, {uSide: 1, uCz: cz}));
    } else if (SC.sun) {
      draw(PR.neb, ptAttrs(BUF.neb), gl.POINTS, BUF.neb.n, Object.assign({}, U, {uDim: dim}));
      quad(PR.corona, {uMV: MV, uP: PM, uSize: SC.sun * (2.6 + glowK), uCenter: [0, 0, 0], uTime: time, uAlpha: .55 * Math.min(1.5, glowK), uIn: 1 / (2.6 + glowK), uCol: mix(coreC, armC, .5)});
      draw(PR.dust, ptAttrs(BUF.dust), gl.POINTS, BUF.dust.n, dustU);
      links();
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); quad(PR.sun, {uMV: MV, uP: PM, uSize: SC.sun, uCenter: [0, 0, 0], uTime: time, uAlpha: 1, uCore: coreC, uEdge: arm2C, uHot: hex(LOOK.neb)}); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    } else {
      draw(PR.neb, ptAttrs(BUF.neb), gl.POINTS, BUF.neb.n, Object.assign({}, U, {uDim: dim}));
      draw(PR.dust, ptAttrs(BUF.dust), gl.POINTS, BUF.dust.n, dustU);
      links();
    }
    draw(PR.star, ptAttrs(BUF.node), gl.POINTS, BUF.node.n, U);
    if (b) draw(PR.star, ptAttrs(BUF.bead), gl.POINTS, b, U);
    if (SC.glow && glowK > 0) {
      const homeDim = strict && ST.sel !== GR.home && !(neigh[ST.sel] && neigh[ST.sel].has(GR.home)) ? .25 : 1, beat = SC.beat && !RM ? 1 + .18 * Math.pow(Math.max(0, Math.sin(time * 7)), 6) : RM ? 1 : 1 + Math.sin(time / 1.4) * .035;
      const g0 = (SC.glowSize || 1) * Rg * .32 * glowK, halo = Math.min(g0, canvas.height * .16 * Math.max(1, cam.z) / uScale);
      quad(PR.glow, {uMV: MV, uP: PM, uSize: halo * beat, uCenter: SC.glow, uAlpha: .85 * homeDim, uCol: SC.beat ? armC : coreC});
      quad(PR.glow, {uMV: MV, uP: PM, uSize: (22 + 10 * glowK) * (SC.glowSize || 1) * beat, uCenter: SC.glow, uAlpha: homeDim, uCol: SC.beat ? armC : coreC});
    }
    // screen positions, labels
    GR.nodes.forEach((n, i) => { const s = toScreen(n.pos); SX[i] = s[0]; SY[i] = s[1]; SZ[i] = s[2]; });
    const taken = (cb.avoid ? cb.avoid() : []).slice();
    for (const g of labelOrder) {
      const s = toScreen(g.anchor);
      if (!MAP.labels || (g.code && !MAP.code) || strict || s[2]) { g.el.style.opacity = 0; continue; }
      const w = (g.lw || 90) / 2 + 4, h = (g.lh || 30) / 2 + 2; s[0] = Math.min(Math.max(s[0], w + 4), W.w - w - 4);
      if (taken.some(t => Math.abs(t[0] - s[0]) < w + t[2] && Math.abs(t[1] - s[1]) < h + t[3])) { g.el.style.opacity = 0; continue; }
      taken.push([s[0], s[1], w, h]); place(g.el, s, 0, 0);
    }
    for (const [el, id] of [[hovEl, ST.hover && ST.hover !== ST.sel ? ST.hover : null], [selEl, ST.sel]]) {
      if (!id || !byId[id]) { el.hidden = true; continue; }
      const i = GR.nodes.indexOf(byId[id]); el.hidden = false; if (el.textContent !== byId[id].t) el.textContent = byId[id].t; place(el, [SX[i], SY[i], SZ[i]], 0, id === GR.home ? -30 : -20);
    }
  }

  /* ---------- api ---------- */
  api.ok = true;
  api.setGraph = (g, keepView) => {
    GR = g; for (const k in byId) delete byId[k]; for (const k in neigh) delete neigh[k];
    g.nodes.forEach(n => { byId[n.id] = n; n.deg = 0; });
    g.links.forEach(l => { (neigh[l.a] = neigh[l.a] || new Set()).add(l.b); (neigh[l.b] = neigh[l.b] || new Set()).add(l.a); byId[l.a].deg++; byId[l.b].deg++; });
    rebuild(keepView);
  };
  api.setLook = (look, regen) => { const sceneChanged = look.scene !== LOOK.scene; LOOK = Object.assign({}, look); if (GR.nodes.length && regen !== false) rebuild(!sceneChanged); };
  api.setMap = m => { MAP = Object.assign({}, m); style(); };
  api.setState = s => { Object.assign(ST, s); style(); };
  api.flyTo = flyTo; api.flyToAt = flyToAt; api.reveal = reveal; api.reset = reset; api.size = () => ({w: W.w, h: W.h});
  api.resize = () => resize();
  api.setActive = on => { active = on; if (on && !running && BUF.node) { running = true; prev = performance.now(); requestAnimationFrame(frame); } };
  api.screenOf = id => { const i = GR.nodes.indexOf(byId[id]); return i < 0 ? null : [SX[i], SY[i], SZ[i]]; };
  new ResizeObserver(() => resize()).observe(host);
  return api;
};
