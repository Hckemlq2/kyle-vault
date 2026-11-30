// Cinematic layer on top of engine.js (math, meshes, put/putB): HDR render target with 4x MSAA, normal-mapped materials, GGX highlights,
// soft shadows, screen-space ambient occlusion, light shafts through the shadow map, bloom, depth of field, grade, vignette, grain.
'use strict';
gl.getExtension('EXT_color_buffer_float'); gl.getExtension('OES_texture_float_linear');
const RS = window.RSCALE || 0.75;                                  // 3D is drawn at RS x 1080x1920 and scaled up; captions stay at full size
const RW = Math.round(W * RS / 2) * 2, RH = Math.round(H * RS / 2) * 2;
function addMesh(k, m) { MESHES[k] = m; m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao);
  m.vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.v), gl.STATIC_DRAW);
  [[0,3,0],[1,3,12],[2,2,24],[3,3,32]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 44, o); });
  m.ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.idx), gl.STATIC_DRAW); m.n = m.idx.length;
  m.inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.inst);
  for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(4+i); gl.vertexAttribPointer(4+i, 4, gl.FLOAT, false, INST*4, i*16); gl.vertexAttribDivisor(4+i, 1); }
  for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(8+i); gl.vertexAttribPointer(8+i, 4, gl.FLOAT, false, INST*4, 64+i*16); gl.vertexAttribDivisor(8+i, 1); }
  m.data = []; gl.bindVertexArray(null); return m; }
// ---- extra shapes
const arcProfile = (n) => { const P = []; for (let k = 0; k <= n; k++) { const a = -Math.PI/2 + k/n*Math.PI; P.push([Math.max(0.5*Math.cos(a), 0), 0.5*Math.sin(a)]); } return P; };
function pillProfile(ratio, n) { const r = 0.5/ratio, P = []; for (let k = 0; k <= n; k++) { const a = -Math.PI/2 + k/n*Math.PI/2; P.push([Math.max(r*Math.cos(a), 0), -0.5 + r + r*Math.sin(a)]); }
  for (let k = 0; k <= n; k++) { const a = k/n*Math.PI/2; P.push([Math.max(r*Math.cos(a), 0), 0.5 - r + r*Math.sin(a)]); } return P; }
function meshTorus(R, r, n, ns) { const pts = []; for (let i = 0; i <= n; i++) { const a = i/n*Math.PI*2; pts.push([Math.cos(a)*R, Math.sin(a)*R, 0]); } return meshTube(pts, () => r, ns || 8); }
// hair cap: a shell over the top of a sphere of radius 0.5. line(az) = hairline height (-0.5..0.5) at azimuth az (0 = front), thick(az, el) = thickness
function meshCap(line, thick) { const NU = 64, NV = 22, v = [], idx = [], P = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const az = i/NU*Math.PI*2 - Math.PI; const yl = clamp(line(az), -0.49, 0.49), elL = Math.asin(yl/0.5);
    const t = j/(NV-3); const el = j <= NV-3 ? Math.PI/2 - t*(Math.PI/2 - elL) : elL + (j-(NV-3))*0.0;
    const edge = j <= NV-3 ? Math.min(1, (NV-3-j)/2.2) : 0; let th = 0.006 + (thick(az, el) - 0.006)*Math.sqrt(edge*(2-edge)); let R = 0.5 + th;
    if (j > NV-3) R = 0.5 - (j-(NV-3))*0.03;
    P.push([Math.cos(el)*Math.sin(az)*R, Math.sin(el)*R, Math.cos(el)*Math.cos(az)*R]); }
  const at = (i, j) => P[clamp(j, 0, NV)*(NU+1) + ((i % NU) + NU) % NU];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const p0 = P[j*(NU+1)+i]; const du = V.sub(at(i+1, j), at(i-1, j)), dv = V.sub(at(i, j+1), at(i, j-1)); let n = V.norm(V.cross(du, dv)); if (V.dot(n, p0) < 0) n = V.mul(n, -1); if (j === 0) n = [0, 1, 0];
    v.push(...p0, ...n, i/NU, j/NV, ...V.norm(p0)); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j*(NU+1)+i; idx.push(a, a+NU+1, a+NU+2, a, a+NU+2, a+1); }
  return { v, idx }; }
addMesh('sphere', meshLathe(arcProfile(26), 44)); addMesh('pill', meshLathe(pillProfile(1.7, 10), 32)); addMesh('pill3', meshLathe(pillProfile(3.2, 8), 20));
addMesh('cone', meshLathe([[0.5, -0.5], [0.25, 0], [0.001, 0.5]], 28)); addMesh('torus', meshTorus(0.5, 0.012, 56, 6)); addMesh('cyl32', meshCyl(40));

const GL2_COMMON = `
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec3 toLin(vec3 c){ return pow(c, vec3(2.2)); }`;
const P2 = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP, uLightVP;
out vec3 vWorld; out vec3 vNor; out vec2 vUV; out vec4 vColor; out vec4 vParams; out vec4 vRect; out vec4 vLP; out vec4 vExtra; out vec4 vObj; out vec3 vObjN; out vec3 vAX; out vec3 vAY; out vec3 vAZ; out vec3 vCen; out vec4 vLPc;
void main(){ if (iExtra.x < -0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } vec4 wp = iModel*vec4(aPos, 1.0); vWorld = wp.xyz; mat3 m = mat3(iModel); vCen = iModel[3].xyz; vLPc = uLightVP*vec4(vCen, 1.0);
  vec3 sc = vec3(length(m[0]), length(m[1]), length(m[2])); vObj = vec4(aPos*sc, sc.y); vObjN = aNor; vAX = m[0]/sc.x; vAY = m[1]/sc.y; vAZ = m[2]/sc.z;
  vNor = normalize(cross(m[1], m[2])*aNor.x + cross(m[2], m[0])*aNor.y + cross(m[0], m[1])*aNor.z);
  vUV = aUV; vColor = iColor; vParams = iParams; vRect = iRect; vExtra = iExtra; vLP = uLightVP*wp; gl_Position = uVP*wp; }`,
`#version 300 es
precision highp float; precision highp sampler2DShadow; precision highp sampler2DArray;
in vec3 vWorld; in vec3 vNor; in vec2 vUV; in vec4 vColor; in vec4 vParams; in vec4 vRect; in vec4 vLP; in vec4 vExtra; in vec4 vObj; in vec3 vObjN; in vec3 vAX; in vec3 vAY; in vec3 vAZ; in vec3 vCen; in vec4 vLPc;
uniform sampler2D uAtlas; uniform sampler2DShadow uShadow; uniform sampler2DArray uMat; uniform sampler2DArray uMatN;
uniform vec3 uCam, uSunDir, uSunCol, uAmbTop, uAmbBot, uFogCol; uniform float uShadowSoft, uFogDen, uTime, uBump;
uniform int uNumPL; uniform vec4 uPLPos[16]; uniform vec4 uPLCol[16];
${GL2_COMMON}
out vec4 o;
float ggx(vec3 N, vec3 Vd, vec3 L, float a){ vec3 Hh = normalize(L+Vd); float nh = max(dot(N, Hh), 0.0), nv = max(dot(N, Vd), 0.001), nl = max(dot(N, L), 0.0), vh = max(dot(Vd, Hh), 0.0);
  float a2 = a*a*a*a; float d = nh*nh*(a2-1.0)+1.0; float D = a2/(3.14159*d*d); float k = (a*a+2.0*a+1.0)/8.0; float G = (nv/(nv*(1.0-k)+k))*(nl/(nl*(1.0-k)+k));
  float F = 0.04 + 0.96*pow(1.0-vh, 5.0); return D*G*F/(4.0*nv*max(nl, 0.001)+0.001)*nl; }
void main(){
  vec3 N = normalize(vNor); vec3 base = toLin(vColor.rgb); float alpha = 1.0; float rough = 0.62; float flt = clamp(vParams.x, 0.0, 1.0);
  if (vParams.w > 0.5) { vec2 uv = vRect.xy + vec2(vUV.x, 1.0-vUV.y)*vRect.zw; vec4 t = texture(uAtlas, uv);
    if (vParams.w < 1.5) { base = toLin(t.rgb)*base; alpha = t.a; } else { base = mix(base, toLin(t.rgb), t.a); } }
  if (alpha < 0.04) discard;
  if (vExtra.w > 0.5) { vec3 an = abs(vObjN); vec2 uv; vec3 Tg, Bt; float lay = vExtra.w - 1.0;
    if (an.y > max(an.x, an.z)) { uv = vObj.xz; Tg = vAX; Bt = vAZ; } else if (an.x > an.z) { uv = vObj.zy; Tg = vAZ; Bt = vAY; } else { uv = vObj.xy; Tg = vAX; Bt = vAY; }
    if (vRect.y > 0.5) { uv = uv.yx; vec3 q = Tg; Tg = Bt; Bt = q; }
    vec3 mc = vec3(uv/vRect.x + vRect.z, lay); vec4 t = texture(uMat, mc); vec3 mm = t.rgb*1.3333; base = mix(vec3(0.5, 0.48, 0.45), base, t.a)*mm*mm;
    vec4 n4 = texture(uMatN, mc); vec2 tn = (n4.xy*2.0-1.0)*uBump; N = normalize(N + Tg*tn.x + Bt*tn.y); rough = n4.a; }
  rough = clamp(rough - 0.55*min(vExtra.z, 1.0), 0.07, 1.0); float specAmt = (vExtra.z > 0.0 || vExtra.w > 0.5) ? 1.0 : 0.35;
  vec3 Vd = normalize(uCam - vWorld);
  float ndl = max(dot(N, uSunDir), 0.0); float sh = 1.0;
  vec3 p = vLP.xyz/vLP.w*0.5+0.5;
  if (p.x > 0.0 && p.x < 1.0 && p.y > 0.0 && p.y < 1.0 && p.z < 1.0) { float bias = 0.0007 + 0.002*(1.0-ndl); float s = 0.0; float ang = hash(gl_FragCoord.xy)*6.283; mat2 rot = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)); vec2 tx = vec2(uShadowSoft/2048.0);
    for (int i = 0; i < 12; i++) { float fi = float(i); float r = sqrt((fi+0.5)/12.0); float th = fi*2.39996; s += texture(uShadow, vec3(p.xy + rot*vec2(cos(th), sin(th))*r*tx*1.6, p.z-bias)); } sh = s/12.0; }
  vec3 dif; vec3 spc = vec3(0.0);
  if (flt > 0.5) { vec3 pc = vLPc.xyz/vLPc.w*0.5+0.5; float shc = 1.0;
    if (pc.x > 0.0 && pc.x < 1.0 && pc.y > 0.0 && pc.y < 1.0 && pc.z < 1.0) { float s = 0.0; for (int i = 0; i < 12; i++) { float fi = float(i); float r = sqrt((fi+0.5)/12.0); float th = fi*2.39996; s += texture(uShadow, vec3(pc.xy + vec2(cos(th), sin(th))*r*30.0/2048.0, pc.z-0.0045)); } shc = s/12.0; }
    dif = mix(uAmbBot, uAmbTop, 0.7) + uSunCol*0.5*shc;
    for (int i = 0; i < 16; i++) { if (i >= uNumPL) break; vec3 L = uPLPos[i].xyz - vCen; float d = length(L); float att = clamp(1.0 - d/uPLPos[i].w, 0.0, 1.0); att = att*att/(1.0 + d*d*0.35); dif += uPLCol[i].rgb*uPLCol[i].a*att*0.6; }
    float dl = dot(dif, vec3(0.3333)); dif *= 1.25/(1.0 + dl*1.15); }
  else { dif = mix(uAmbBot, uAmbTop, N.y*0.5+0.5) + uSunCol*ndl*sh; spc = uSunCol*ggx(N, Vd, uSunDir, rough)*sh;
    for (int i = 0; i < 16; i++) { if (i >= uNumPL) break; vec3 L = uPLPos[i].xyz - vWorld; float d = length(L); L /= max(d, 1e-3); float att = clamp(1.0 - d/uPLPos[i].w, 0.0, 1.0); att = att*att/(1.0 + d*d*0.35);
      float nl = max(dot(N, L), 0.0); vec3 lc = uPLCol[i].rgb*uPLCol[i].a*att; dif += lc*(nl*0.92+0.08); spc += lc*ggx(N, Vd, L, rough); } }
  vec3 col = base*dif + spc*specAmt*mix(vec3(1.0), base*4.0, step(1.5, vExtra.z));
  if (vParams.z > 0.5) col = base;
  col += base*vColor.a*4.0;
  float dist = length(vWorld-uCam); float fg = 1.0-exp(-pow(dist*uFogDen, 2.0));
  col = mix(col, uFogCol, fg*(1.0-vExtra.y));
  o = vec4(col, alpha);
}`);
const P2_OUT = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP; uniform vec2 uRes; uniform float uPx;
void main(){ if (iParams.y < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 cp = uVP*(iModel*vec4(aPos, 1.0)); vec3 n = normalize(mat3(iModel)*aSmooth); vec4 cn = uVP*vec4(n, 0.0);
  vec2 d = normalize(cn.xy*uRes+1e-5); float px = uPx*iParams.y*clamp(9.0/cp.w, 0.4, 2.2);
  cp.xy += d*px*2.0/uRes*cp.w; gl_Position = cp; }`,
`#version 300 es
precision highp float; uniform vec3 uOutCol; out vec4 o; void main(){ o = vec4(uOutCol, 1.0); }`);
const P2_SKY = compile(`#version 300 es
precision highp float; layout(location=0) in vec3 aPos; out vec2 vP; void main(){ vP = aPos.xy*2.0; gl_Position = vec4(aPos.xy*2.0, 0.9999, 1.0); }`,
`#version 300 es
precision highp float; in vec2 vP; uniform mat4 uInvVP; uniform vec3 uSkyTop, uSkyMid, uSkyBot, uMoonDir, uMoonCol, uCloudCol; uniform float uStars, uMoon, uTime, uCloud;
${GL2_COMMON}
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a*vn(p); p = p*2.03+7.1; a *= 0.5; } return s; }
out vec4 o;
void main(){ vec4 a = uInvVP*vec4(vP, -1.0, 1.0), b = uInvVP*vec4(vP, 1.0, 1.0); vec3 d = normalize(b.xyz/b.w-a.xyz/a.w);
  float h = d.y; vec3 col = mix(uSkyMid, uSkyTop, pow(clamp(h, 0.0, 1.0), 0.55)); col = mix(col, uSkyBot, smoothstep(0.12, -0.08, h));
  vec3 md = normalize(uMoonDir); float m = dot(d, md);
  if (uStars > 0.0 && h > 0.0) { vec2 sp = d.xz/(abs(d.y)+0.35)*46.0; vec2 id = floor(sp); float r = hash(id); vec2 c = fract(sp)-0.5-(vec2(hash(id+3.1), hash(id+7.7))-0.5)*0.6;
    col += vec3(step(0.9, r)*smoothstep(0.1, 0.0, length(c))*(0.6+0.4*sin(uTime*2.0+r*40.0)))*uStars*smoothstep(0.0, 0.25, h); }
  col += uMoonCol*(smoothstep(0.99935, 0.9996, m)*14.0 + pow(max(m, 0.0), 900.0)*1.2 + pow(max(m, 0.0), 40.0)*0.10)*uMoon;
  if (uCloud > 0.0) { vec2 cp = d.xz/(abs(d.y)+0.22)*1.6 + vec2(uTime*0.012, 0.0); float c = smoothstep(0.48, 0.82, fbm(cp)); float rim = pow(max(m, 0.0), 10.0);
    col = mix(col, uCloudCol + uSkyMid*0.55 + uMoonCol*(0.05 + 0.9*rim), c*uCloud*smoothstep(-0.02, 0.2, h)); }
  o = vec4(col, 1.0); }`);
const P2_BL = compile(`#version 300 es
precision highp float;
${ATTR}
uniform mat4 uVP; out vec2 vUV; out vec4 vColor; out vec4 vParams; out vec4 vRect; out vec3 vWorld; out vec4 vExtra;
void main(){ vec4 wp = iModel*vec4(aPos, 1.0); vWorld = wp.xyz; vUV = aUV; vColor = iColor; vParams = iParams; vRect = iRect; vExtra = iExtra; gl_Position = uVP*wp; }`,
`#version 300 es
precision highp float; in vec2 vUV; in vec4 vColor; in vec4 vParams; in vec4 vRect; in vec3 vWorld; in vec4 vExtra;
uniform sampler2D uAtlas; uniform vec3 uCam, uLitCol, uFogCol; uniform float uFogDen;
${GL2_COMMON}
out vec4 o;
void main(){ vec4 c = vec4(toLin(vColor.rgb), vColor.a);
  if (vParams.w > 0.5) { vec4 t = texture(uAtlas, vRect.xy + vec2(vUV.x, 1.0-vUV.y)*vRect.zw); c.rgb *= toLin(t.rgb); c.a *= t.a; }
  if (vParams.x > 0.5) { float r = length(vUV-0.5)*2.0; c.a *= pow(clamp(1.0-r, 0.0, 1.0), vParams.y > 0.0 ? vParams.y : 1.5); }
  if (vParams.z < 0.5) c.rgb *= uLitCol; else c.rgb *= vExtra.x;
  float dist = length(vWorld-uCam); float fg = 1.0-exp(-pow(dist*uFogDen, 2.0));
  if (vExtra.z > 0.5) { c.a *= (1.0-fg*(1.0-vExtra.y)); o = vec4(c.rgb*c.a, 1.0); }
  else { c.rgb = mix(c.rgb, uFogCol, fg*(1.0-vExtra.y)); o = vec4(c.rgb, c.a); } }`);
// ---------- post ----------
const FS_VS = `#version 300 es
precision highp float; layout(location=0) in vec3 aPos; out vec2 vUV; void main(){ vUV = aPos.xy+0.5; gl_Position = vec4(aPos.xy*2.0, 0.0, 1.0); }`;
const LINZ = `uniform vec4 uProj; float linZ(float d){ return 2.0*uProj.x*uProj.y/(uProj.y+uProj.x-(2.0*d-1.0)*(uProj.y-uProj.x)); }
vec3 viewPos(vec2 uv, float d){ float z = linZ(d); return vec3((uv*2.0-1.0)*vec2(uProj.z*uProj.w, uProj.z)*z, -z); }`;
const P_AO = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uDepth; uniform float uRad; ${LINZ} ${GL2_COMMON} out vec4 o;
void main(){ float d = texture(uDepth, vUV).r; if (d >= 0.99999) { o = vec4(1.0); return; } vec3 P = viewPos(vUV, d);
  vec2 px = 1.0/vec2(textureSize(uDepth, 0));
  vec3 Pr = viewPos(vUV+vec2(px.x, 0.0), texture(uDepth, vUV+vec2(px.x, 0.0)).r), Pl = viewPos(vUV-vec2(px.x, 0.0), texture(uDepth, vUV-vec2(px.x, 0.0)).r);
  vec3 Pu = viewPos(vUV+vec2(0.0, px.y), texture(uDepth, vUV+vec2(0.0, px.y)).r), Pd = viewPos(vUV-vec2(0.0, px.y), texture(uDepth, vUV-vec2(0.0, px.y)).r);
  vec3 dx = abs(Pr.z-P.z) < abs(P.z-Pl.z) ? Pr-P : P-Pl; vec3 dy = abs(Pu.z-P.z) < abs(P.z-Pd.z) ? Pu-P : P-Pd; vec3 N = normalize(cross(dx, dy));
  float ang = hash(gl_FragCoord.xy)*6.283; float sum = 0.0; float rs = uRad/(-P.z*uProj.z)*0.5;
  for (int i = 0; i < 12; i++) { float fi = float(i)+0.5; float r = sqrt(fi/12.0)*rs; float th = ang + fi*2.39996; vec2 uv = vUV + vec2(cos(th)/uProj.w, sin(th))*r;
    vec3 Q = viewPos(uv, texture(uDepth, uv).r); vec3 v = Q-P; float vv = dot(v, v); sum += max(dot(v, N) - 0.012*(-P.z), 0.0)/(vv+0.0008)*smoothstep(uRad*uRad*1.8, uRad*uRad*0.6, vv); }
  o = vec4(vec3(clamp(1.0 - sum*uRad*0.42, 0.0, 1.0)), 1.0); }`);
const P_AOB = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uTex, uDepth; uniform vec2 uDir; ${LINZ} out vec4 o;
void main(){ float z0 = linZ(texture(uDepth, vUV).r); float s = 0.0, w = 0.0; for (int i = -3; i <= 3; i++) { vec2 uv = vUV + uDir*float(i); float z = linZ(texture(uDepth, uv).r); float k = exp(-float(i*i)/6.0)*smoothstep(0.12*z0, 0.0, abs(z-z0)); s += texture(uTex, uv).r*k; w += k; }
  o = vec4(vec3(s/max(w, 1e-4)), 1.0); }`);
const P_VOL = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uDepth, uShadowRaw; uniform mat4 uInvVP, uLightVP; uniform vec3 uCam, uSunDir, uSunCol; uniform float uDen, uMaxD, uTime; ${GL2_COMMON} out vec4 o;
void main(){ float d = texture(uDepth, vUV).r; vec4 w = uInvVP*vec4(vUV*2.0-1.0, d*2.0-1.0, 1.0); vec3 P = w.xyz/w.w; vec3 ray = P-uCam; float len = min(length(ray), uMaxD); vec3 dir = normalize(ray);
  float j = hash(gl_FragCoord.xy + fract(uTime)*17.0); float acc = 0.0; const int NS = 22;
  for (int i = 0; i < NS; i++) { float t = (float(i)+j)/float(NS)*len; vec3 p = uCam + dir*t; vec4 lp = uLightVP*vec4(p, 1.0); vec3 q = lp.xyz/lp.w*0.5+0.5;
    float lit = 1.0; if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) lit = step(q.z-0.0015, texture(uShadowRaw, q.xy).r); else lit = 0.0;
    acc += lit; }
  float g = 0.55; float ct = dot(dir, uSunDir); float ph = (1.0-g*g)/pow(1.0+g*g-2.0*g*ct, 1.5)*0.25 + 0.35;
  o = vec4(uSunCol*acc/float(NS)*len*uDen*ph, 1.0); }`);
const P_BLUR = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uTex; uniform vec2 uDir; out vec4 o;
void main(){ vec4 s = texture(uTex, vUV)*0.227; s += (texture(uTex, vUV+uDir*1.385)+texture(uTex, vUV-uDir*1.385))*0.316; s += (texture(uTex, vUV+uDir*3.231)+texture(uTex, vUV-uDir*3.231))*0.0703; o = s; }`);
const P_BRIGHT = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uTex; uniform float uThr; out vec4 o;
void main(){ vec3 c = texture(uTex, vUV).rgb; float l = max(c.r, max(c.g, c.b)); float k = max(l-uThr, 0.0)/max(l, 1e-4); o = vec4(min(c*k, vec3(24.0)), 1.0); }`);
const P_DOF = compile(FS_VS, `#version 300 es
precision highp float; in vec2 vUV; uniform sampler2D uTex, uDepth; uniform float uFocus, uAper, uMaxR; ${LINZ} ${GL2_COMMON} out vec4 o;
float coc(float z){ return clamp(abs(z-uFocus)/max(z, 0.05)*uAper, 0.0, 1.0); }
void main(){ float z0 = linZ(texture(uDepth, vUV).r); float c0 = coc(z0); vec2 px = 1.0/vec2(textureSize(uTex, 0)); float ang = hash(gl_FragCoord.xy)*6.283; vec3 s = texture(uTex, vUV).rgb; float w = 1.0;
  for (int i = 0; i < 20; i++) { float fi = float(i)+0.5; float r = sqrt(fi/20.0); float th = ang + fi*2.39996; vec2 uv = vUV + vec2(cos(th), sin(th))*r*px*uMaxR*max(c0, 0.25);
    float z = linZ(texture(uDepth, uv).r); float c = coc(z); float k = (z < z0 - 0.05) ? c : min(c, c0) ; k = max(k, 0.02); s += texture(uTex, uv).rgb*k; w += k; }
  o = vec4(s/w, c0); }`);
const P_COMP = compile(FS_VS, `#version 300 es
precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow; in vec2 vUV; uniform sampler2D uTex, uDof, uAO, uVol, uB0, uB1, uB2, uB3;
uniform sampler2DArray uSpr; uniform sampler2D uDepthC; uniform sampler2DShadow uShadowC; uniform int uNumSpr; uniform vec4 uSprA[12];
uniform mat4 uLightVPC; uniform vec3 uSunColC, uAmbC; uniform vec4 uProjC; uniform int uNumPLC; uniform vec4 uPLPosC[16]; uniform vec4 uPLColC[16];
uniform float uExposure, uSat, uContrast, uBloom, uVig, uGrain, uTime, uCA, uAOAmt, uVolAmt; uniform vec3 uTint, uShadowTint, uHiTint;
${GL2_COMMON} out vec4 o;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
float linZc(float d){ return 2.0*uProjC.x*uProjC.y/(uProjC.y+uProjC.x-(2.0*d-1.0)*(uProjC.y-uProjC.x)); }
vec3 sprLight(vec3 cen){ vec4 lp = uLightVPC*vec4(cen, 1.0); vec3 pc = lp.xyz/lp.w*0.5+0.5; float shc = 1.0;
  if (pc.x > 0.0 && pc.x < 1.0 && pc.y > 0.0 && pc.y < 1.0 && pc.z < 1.0) { float s = 0.0; for (int i = 0; i < 12; i++) { float fi = float(i); float r = sqrt((fi+0.5)/12.0); float th = fi*2.39996; s += texture(uShadowC, vec3(pc.xy + vec2(cos(th), sin(th))*r*30.0/2048.0, pc.z-0.0045)); } shc = s/12.0; }
  vec3 dif = uAmbC + uSunColC*0.5*shc;
  for (int i = 0; i < 16; i++) { if (i >= uNumPLC) break; vec3 L = uPLPosC[i].xyz - cen; float d = length(L); float att = clamp(1.0 - d/uPLPosC[i].w, 0.0, 1.0); att = att*att/(1.0 + d*d*0.35); vec3 pcl = uPLColC[i].rgb; pcl = mix(vec3(dot(pcl, vec3(0.3333))), pcl, 0.5); dif += pcl*uPLColC[i].a*att*0.6; }
  float dl = dot(dif, vec3(0.3333)); return dif*1.45/(1.0 + dl*1.15); }      // 2D cast: a little brighter than the 3D flat parts, so heads read off-white in daylight like the reference
vec3 scene(vec2 uv){ vec3 c = texture(uTex, uv).rgb; vec4 dd = texture(uDof, uv); return mix(c, dd.rgb, smoothstep(0.08, 0.5, dd.a)); }
void main(){ vec2 cc = vUV-0.5; float r2 = dot(cc, cc); vec2 off = cc*uCA*r2;
  vec3 col = vec3(scene(vUV+off).r, scene(vUV).g, scene(vUV-off).b);
  float ao = texture(uAO, vUV).r; col *= mix(1.0, ao, uAOAmt);
  float volK = 1.0;
  if (uNumSpr > 0) { vec2 suv = vec2(vUV.x, 1.0-vUV.y); vec2 dpx = 0.5/vec2(textureSize(uDepthC, 0));
    float z0 = linZc(texture(uDepthC, vUV+dpx).r), z1 = linZc(texture(uDepthC, vUV+vec2(-dpx.x, dpx.y)).r), z2 = linZc(texture(uDepthC, vUV+vec2(dpx.x, -dpx.y)).r), z3 = linZc(texture(uDepthC, vUV-dpx).r);
    for (int i = 0; i < 12; i++) { if (i >= uNumSpr) break; vec4 sp = texture(uSpr, vec3(suv, float(i))); if (sp.a < 0.004) continue; float zs = uSprA[i].w;
      float vis = (step(zs, z0)+step(zs, z1)+step(zs, z2)+step(zs, z3))*0.25; if (vis <= 0.0) continue;
      vec3 c = toLin(sp.rgb/sp.a)*sprLight(uSprA[i].xyz); float a = sp.a*vis; col = mix(col, c, a); volK = mix(volK, clamp(zs/max(z0, 0.01), 0.0, 1.0), a); } }
  col += texture(uVol, vUV).rgb*uVolAmt*volK;
  vec3 bl = texture(uB0, vUV).rgb*0.34 + texture(uB1, vUV).rgb*0.28 + texture(uB2, vUV).rgb*0.22 + texture(uB3, vUV).rgb*0.16; col += bl*uBloom;
  col *= uExposure; col = aces(col); col = pow(col, vec3(1.0/2.2));
  float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, uSat); col = (col-0.5)*uContrast+0.5;
  col *= mix(uShadowTint, uHiTint, smoothstep(0.0, 0.75, l))*uTint;
  col *= 1.0 - uVig*smoothstep(0.12, 0.62, r2*1.25);
  col += (hash(gl_FragCoord.xy+fract(uTime*7.31)*61.0)-0.5)*uGrain;
  ${window.PS1 ? '{ ivec2 ip = ivec2(gl_FragCoord.xy) & 3; float bay[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.); col = floor(clamp(col, 0.0, 1.0)*31.0 + (bay[ip.x + ip.y*4] + 0.5)/16.0)/31.0; }' : ''}
  o = vec4(col, 1.0); }`);
// ---------- targets ----------
function mkTex(w, h, ifmt, fmt, type, filt) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, type, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filt); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; }
function mkTarget(w, h, hdr) { const t = mkTex(w, h, hdr ? gl.RGBA16F : gl.RGBA8, gl.RGBA, hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, gl.LINEAR); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { f, t, w, h }; }
const msFbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, msFbo);
{ const c = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, (window.PS1 ? 0 : 4), gl.RGBA16F, RW, RH); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
  const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, (window.PS1 ? 0 : 4), gl.DEPTH_COMPONENT24, RW, RH); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); }
const resFbo = gl.createFramebuffer(); const colTex = mkTex(RW, RH, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, gl.LINEAR), depTex = mkTex(RW, RH, gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST);
gl.bindFramebuffer(gl.FRAMEBUFFER, resFbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, colTex, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depTex, 0);
const HW = RW/2, HH = RH/2; const aoA = mkTarget(HW, HH, false), aoB = mkTarget(HW, HH, false), dofT = mkTarget(HW, HH, true), volA = mkTarget(RW/4|0, RH/4|0, true), volB = mkTarget(RW/4|0, RH/4|0, true);
const BM = []; for (let i = 0, w = HW, h = HH; i < 4; i++) { w = Math.max(2, w/2|0); h = Math.max(2, h/2|0); BM.push({ a: mkTarget(w, h, true), b: mkTarget(w, h, true) }); }
const brightT = mkTarget(HW, HH, true);
gl.bindFramebuffer(gl.FRAMEBUFFER, null);
const rawSampler = gl.createSampler(); gl.samplerParameteri(rawSampler, gl.TEXTURE_COMPARE_MODE, gl.NONE); gl.samplerParameteri(rawSampler, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.samplerParameteri(rawSampler, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
gl.samplerParameteri(rawSampler, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.samplerParameteri(rawSampler, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
const matNTex = gl.createTexture();
function uploadMatsN(cvs) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, matNTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); const n = cvs.length, sz = cvs[0].width;
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA, sz, sz, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); cvs.forEach((cv, i) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, sz, sz, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv)); gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, window.PS1 ? gl.NEAREST_MIPMAP_LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, window.PS1 ? gl.NEAREST : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT);
  const ext = gl.getExtension('EXT_texture_filter_anisotropic'); if (ext) gl.texParameterf(gl.TEXTURE_2D_ARRAY, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8); }
const ENV2 = { sunDir: [0.4, 0.8, 0.3], sunCol: [1, 1, 1], ambTop: [0.1, 0.12, 0.16], ambBot: [0.04, 0.04, 0.05], fogCol: [0.02, 0.03, 0.05], fogDen: 0.004,
  skyTop: [0.01, 0.02, 0.06], skyMid: [0.03, 0.06, 0.14], skyBot: [0.02, 0.03, 0.06], moonDir: [0, 1, 0], moonCol: [0.8, 0.9, 1.0], moon: 0, stars: 0, cloud: 0,
  tint: [1, 1, 1], shadowTint: [1, 1, 1], hiTint: [1, 1, 1], sat: 1, contrast: 1, exposure: 1, shadowSoft: 1.6, outPx: 2.0, outCol: [0.006, 0.006, 0.008], shadowR: 9, shadowC: null, lights: [], litCol: [1, 1, 1],
  bump: 1, ao: 0.85, aoRad: 0.45, vol: 0, volDen: 0.05, volMax: 14, bloom: 0.55, bloomThr: 1.0, focus: 4, aperture: 0, dofR: 9, vig: 0.42, grain: 0.03, ca: 0.012 };
function fsq(P, tgt) { gl.bindFramebuffer(gl.FRAMEBUFFER, tgt ? tgt.f : null); if (tgt) gl.viewport(0, 0, tgt.w, tgt.h); else gl.viewport(0, 0, W, H); gl.bindVertexArray(MESHES.quad.vao); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); }
function bindT(P, name, unit, tex, kind) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(kind || gl.TEXTURE_2D, tex); gl.uniform1i(P.u[name], unit); }
function drawAll2() { for (const k in MESHES) { const m = MESHES[k]; if (!m.count) continue; gl.bindVertexArray(m.vao); gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.count); } }
function camMats(cam) { const asp = W/H, near = cam.near || 0.08, far = cam.far || 260; const fovy = cam.fov*Math.PI/180; const proj = M.persp(fovy, asp, near, far);
  let up = [0, 1, 0]; const fwd = V.norm(V.sub(cam.target, cam.eye)); if (Math.abs(fwd[1]) > 0.985) up = [0, 0, -1];
  if (cam.roll) { const r = V.norm(V.cross(fwd, up)); up = V.add(V.mul(up, Math.cos(cam.roll)), V.mul(r, Math.sin(cam.roll))); }
  const view = M.look(cam.eye, cam.target, up); return { proj, view, VP: M.mul(proj, view), near, far, fovy, asp, fwd, right: [view[0], view[4], view[8]], up: [view[1], view[5], view[9]] }; }
// 2D character layers: full-frame drawings, each with one depth and one light value, composited over the 3D picture in the final pass
const SPR_MAX = 12; const sprTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, sprTex); gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA, W, H, SPR_MAX, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
function renderScene(cam, envIn, time) {
  const env = Object.assign({}, ENV2, envIn);
  for (const k in MESHES) { const m = MESHES[k]; m.count = m.data.length/INST; if (m.count) { gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m.data), gl.DYNAMIC_DRAW); } }
  const cmx = camMats(cam); const asp = cmx.asp, near = cmx.near, far = cmx.far, fovy = cmx.fovy, VP = cmx.VP, invVP = M.inv(VP);
  const sd = V.norm(env.sunDir); const sc = env.shadowC || cam.target; const R = env.shadowR;
  const LVP = M.mul(M.ortho(-R, R, -R, R, 1, 120), M.look(V.add(sc, V.mul(sd, 60)), sc, Math.abs(sd[1]) > 0.95 ? [0, 0, 1] : [0, 1, 0]));
  // shadow map
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFbo); gl.viewport(0, 0, SHS, SHS); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.0, 4.0);
  gl.useProgram(P_SH.p); gl.uniformMatrix4fv(P_SH.u.uLightVP, false, LVP); drawAll2(); gl.disable(gl.POLYGON_OFFSET_FILL);
  // scene, HDR + MSAA
  gl.bindFramebuffer(gl.FRAMEBUFFER, msFbo); gl.viewport(0, 0, RW, RH); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.depthFunc(gl.LEQUAL);
  gl.useProgram(P2_SKY.p); let u = P2_SKY.u; gl.uniformMatrix4fv(u.uInvVP, false, invVP); u3(u.uSkyTop, env.skyTop); u3(u.uSkyMid, env.skyMid); u3(u.uSkyBot, env.skyBot); u3(u.uMoonDir, env.moonDir); u3(u.uMoonCol, env.moonCol);
  gl.uniform1f(u.uMoon, env.moon); u3(u.uCloudCol, env.cloudCol || [0, 0, 0]); gl.uniform1f(u.uStars, env.stars); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uCloud, env.cloud);
  gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(MESHES.quad.vao); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0); gl.depthMask(true); gl.enable(gl.CULL_FACE);
  gl.useProgram(P2.p); u = P2.u; gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uLightVP, false, LVP); u3(u.uCam, cam.eye); u3(u.uSunDir, sd); u3(u.uSunCol, env.sunCol);
  u3(u.uAmbTop, env.ambTop); u3(u.uAmbBot, env.ambBot); gl.uniform1f(u.uShadowSoft, env.shadowSoft); u3(u.uFogCol, env.fogCol); gl.uniform1f(u.uFogDen, env.fogDen); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uBump, env.bump);
  const L = env.lights.slice(0, 16); const lp = new Float32Array(64), lc = new Float32Array(64);
  L.forEach((l, i) => { lp.set([l.p[0], l.p[1], l.p[2], l.r], i*4); lc.set([l.c[0], l.c[1], l.c[2], l.i], i*4); });
  gl.uniform1i(u.uNumPL, L.length); gl.uniform4fv(u.uPLPos, lp); gl.uniform4fv(u.uPLCol, lc);
  bindT(P2, 'uAtlas', 0, atlasTex); bindT(P2, 'uShadow', 1, shTex); bindT(P2, 'uMat', 2, matTex, gl.TEXTURE_2D_ARRAY); bindT(P2, 'uMatN', 3, matNTex, gl.TEXTURE_2D_ARRAY); gl.activeTexture(gl.TEXTURE0);
  gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); drawAll2(); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
  gl.useProgram(P2_OUT.p); gl.uniformMatrix4fv(P2_OUT.u.uVP, false, VP); gl.uniform2f(P2_OUT.u.uRes, RW, RH); gl.uniform1f(P2_OUT.u.uPx, env.outPx*RS); u3(P2_OUT.u.uOutCol, env.outCol);
  gl.cullFace(gl.FRONT); drawAll2(); gl.cullFace(gl.BACK);
  if (BL.length) { const m = MESHES.quad; gl.useProgram(P2_BL.p); u = P2_BL.u; gl.uniformMatrix4fv(u.uVP, false, VP); u3(u.uCam, cam.eye); u3(u.uLitCol, env.litCol); u3(u.uFogCol, env.fogCol); gl.uniform1f(u.uFogDen, env.fogDen); bindT(P2_BL, 'uAtlas', 0, atlasTex);
    BL.forEach(b => { b.d = V.len(V.sub([b.mat[12], b.mat[13], b.mat[14]], cam.eye)) + (b.o.bias || 0); }); BL.sort((a, b) => b.d - a.d);
    gl.enable(gl.BLEND); gl.depthMask(false); gl.disable(gl.CULL_FACE); gl.bindVertexArray(m.vao); gl.bindBuffer(gl.ARRAY_BUFFER, m.inst);
    let i = 0; while (i < BL.length) { const add = !!BL[i].o.add; let j = i; const arr = [];
      while (j < BL.length && !!BL[j].o.add === add) { const b = BL[j], r = b.o.tex || NOUV; arr.push(...b.mat, b.col[0], b.col[1], b.col[2], b.a, b.o.glow ? 1 : 0, b.o.glow || 0, b.o.unlit || add ? 1 : 0, b.o.tex ? 1 : 0, r[0], r[1], r[2], r[3], (b.o.hdr === undefined ? 1 : b.o.hdr), b.o.noFog ? 1 : 0, add ? 1 : 0, 0); j++; }
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.DYNAMIC_DRAW);
      if (add) gl.blendFunc(gl.ONE, gl.ONE); else gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawElementsInstanced(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0, j - i); i = j; }
    gl.disable(gl.BLEND); gl.depthMask(true); gl.enable(gl.CULL_FACE); }
  // resolve
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, resFbo); gl.blitFramebuffer(0, 0, RW, RH, 0, 0, RW, RH, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.CULL_FACE);
  const pj = [near, far, Math.tan(fovy/2), asp];
  // ambient occlusion
  gl.useProgram(P_AO.p); gl.uniform4fv(P_AO.u.uProj, pj); gl.uniform1f(P_AO.u.uRad, env.aoRad); bindT(P_AO, 'uDepth', 0, depTex); fsq(P_AO, aoA);
  gl.useProgram(P_AOB.p); gl.uniform4fv(P_AOB.u.uProj, pj); bindT(P_AOB, 'uDepth', 1, depTex); bindT(P_AOB, 'uTex', 0, aoA.t); gl.uniform2f(P_AOB.u.uDir, 1.5/HW, 0); fsq(P_AOB, aoB); bindT(P_AOB, 'uTex', 0, aoB.t); gl.uniform2f(P_AOB.u.uDir, 0, 1.5/HH); fsq(P_AOB, aoA);
  // light shafts
  if (env.vol > 0) { gl.useProgram(P_VOL.p); u = P_VOL.u; gl.uniformMatrix4fv(u.uInvVP, false, invVP); gl.uniformMatrix4fv(u.uLightVP, false, LVP); u3(u.uCam, cam.eye); u3(u.uSunDir, sd); u3(u.uSunCol, env.sunCol); gl.uniform1f(u.uDen, env.volDen); gl.uniform1f(u.uMaxD, env.volMax); gl.uniform1f(u.uTime, time);
    bindT(P_VOL, 'uDepth', 0, depTex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.bindSampler(1, rawSampler); gl.uniform1i(u.uShadowRaw, 1); fsq(P_VOL, volA); gl.bindSampler(1, null);
    gl.useProgram(P_BLUR.p); bindT(P_BLUR, 'uTex', 0, volA.t); gl.uniform2f(P_BLUR.u.uDir, 1/volA.w, 0); fsq(P_BLUR, volB); bindT(P_BLUR, 'uTex', 0, volB.t); gl.uniform2f(P_BLUR.u.uDir, 0, 1/volA.h); fsq(P_BLUR, volA); }
  else { gl.bindFramebuffer(gl.FRAMEBUFFER, volA.f); gl.viewport(0, 0, volA.w, volA.h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
  // bloom
  gl.useProgram(P_BRIGHT.p); bindT(P_BRIGHT, 'uTex', 0, colTex); gl.uniform1f(P_BRIGHT.u.uThr, env.bloomThr); fsq(P_BRIGHT, brightT);
  gl.useProgram(P_BLUR.p); let src = brightT.t; for (const lv of BM) { bindT(P_BLUR, 'uTex', 0, src); gl.uniform2f(P_BLUR.u.uDir, 1/lv.a.w, 0); fsq(P_BLUR, lv.b); bindT(P_BLUR, 'uTex', 0, lv.b.t); gl.uniform2f(P_BLUR.u.uDir, 0, 1/lv.a.h); fsq(P_BLUR, lv.a); src = lv.a.t; }
  // depth of field
  gl.useProgram(P_DOF.p); gl.uniform4fv(P_DOF.u.uProj, pj); gl.uniform1f(P_DOF.u.uFocus, env.focus); gl.uniform1f(P_DOF.u.uAper, env.aperture); gl.uniform1f(P_DOF.u.uMaxR, env.dofR); bindT(P_DOF, 'uTex', 0, colTex); bindT(P_DOF, 'uDepth', 1, depTex); fsq(P_DOF, dofT);
  // final picture
  gl.useProgram(P_COMP.p); u = P_COMP.u; bindT(P_COMP, 'uTex', 0, colTex); bindT(P_COMP, 'uDof', 1, dofT.t); bindT(P_COMP, 'uAO', 2, aoA.t); bindT(P_COMP, 'uVol', 3, volA.t); BM.forEach((lv, i) => bindT(P_COMP, 'uB' + i, 4 + i, lv.a.t));
  gl.uniform1f(u.uExposure, env.exposure); gl.uniform1f(u.uSat, env.sat); gl.uniform1f(u.uContrast, env.contrast); gl.uniform1f(u.uBloom, env.bloom); gl.uniform1f(u.uVig, env.vig); gl.uniform1f(u.uGrain, env.grain); gl.uniform1f(u.uTime, time); gl.uniform1f(u.uCA, env.ca);
  gl.uniform1f(u.uAOAmt, env.ao); gl.uniform1f(u.uVolAmt, env.vol); u3(u.uTint, env.tint); u3(u.uShadowTint, env.shadowTint); u3(u.uHiTint, env.hiTint);
  const sprs = (typeof SPR !== 'undefined') ? SPR.slice().sort((a, b) => b.z - a.z) : []; const sa = new Float32Array(48);
  if (sprs.length) { gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D_ARRAY, sprTex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    sprs.forEach((sp, i) => { gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, W, H, 1, gl.RGBA, gl.UNSIGNED_BYTE, sp.cv); sa.set([sp.cen[0], sp.cen[1], sp.cen[2], sp.z], i*4); }); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
  bindT(P_COMP, 'uSpr', 8, sprTex, gl.TEXTURE_2D_ARRAY); bindT(P_COMP, 'uDepthC', 9, depTex); bindT(P_COMP, 'uShadowC', 10, shTex);
  gl.uniform1i(u.uNumSpr, sprs.length); gl.uniform4fv(u.uSprA, sa); gl.uniformMatrix4fv(u.uLightVPC, false, LVP); u3(u.uSunColC, env.sunCol); u3(u.uAmbC, V.lerp(env.ambBot, env.ambTop, 0.7)); gl.uniform4fv(u.uProjC, pj);
  gl.uniform1i(u.uNumPLC, L.length); gl.uniform4fv(u.uPLPosC, lp); gl.uniform4fv(u.uPLColC, lc);
  fsq(P_COMP, null); gl.activeTexture(gl.TEXTURE0);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.bindVertexArray(null);
  for (const k in MESHES) MESHES[k].data.length = 0; BL.length = 0;
}
