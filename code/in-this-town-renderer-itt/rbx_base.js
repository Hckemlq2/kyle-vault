// Looks, palettes and hair for the blocky avatars (taken from the first story videos: vid/world.js lines 3-36).
'use strict';
const C = { skin: hex('#f0cba4'), ink: hex('#131318'), pants: hex('#1b1b22'), shoe: hex('#0e0e12'), hair: hex('#101016'), white: [1, 1, 1, 0],
  grass: hex('#47a84c'), road: hex('#3a3c45'), walk: hex('#b4b7c2'), line: hex('#f2cf5a'), wood: hex('#8a5a34'), woodD: hex('#5e3b20'), stone: hex('#8d8f9a'),
  gold: hex('#e9b63a'), steel: hex('#6d7482'), dark: [0.016, 0.016, 0.028, 0], glass: hex('#9fd0ff'), warm: hex('#ffd27a') };
const HERO = { skin: C.skin, shirt: C.white, shirtTex: 'pinstripe', frontTex: 'shirt_front', pants: C.pants, shoe: C.shoe, sole: hex('#f2f2f4'), hair: 'pomp', hairCol: C.hair, face: 'face_sleepy', sleeves: 'short', drop: 1, gloss: 0.6 };
const SKINS = ['#f1cda6', '#e6bb90', '#c98f62', '#8f5a3a', '#f6dcc0', '#a8704a'].map(h => hex(h));
const SHIRTS = ['#e04f4f', '#3d7fe0', '#f0a83a', '#3fae62', '#8c5ad6', '#ef7fb1', '#2fb3b3', '#f08a3c', '#5a6a8c', '#d9534f'].map(h => hex(h));
const PANTS = ['#2b3350', '#3a3a42', '#5a4636', '#22404a', '#4a2f4f', '#30486e'].map(h => hex(h));
const HAIRS = ['#2a1a12', '#5a3a1e', '#17171d', '#b9772f', '#d8c08a', '#7a2a1a'].map(h => hex(h));
const STYLES = ['short', 'bob', 'side', 'spiky', 'bun', 'pony', 'cap', 'bowl'];
const OVS = ['ov_hoodie', 'ov_stripes', 'ov_buttons', 'ov_zip', 'ov_star', 'ov_buttons', 'ov_hoodie'];
function npcLook(seed, kid) { const r = rng(seed * 7919 + 13); const pick = a => a[Math.floor(r() * a.length)];
  return { skin: pick(SKINS), shirt: pick(SHIRTS), pants: pick(PANTS), shoe: hex('#26262c'), sole: hex('#e9e9ee'), hair: pick(STYLES), hairCol: pick(HAIRS), capCol: pick(SHIRTS), face: kid ? 'npc_kid' : 'npc_smile', sleeves: r() > 0.5 ? 'short' : 'long', frontTex: pick(OVS), seed }; }
// classmates wear the same school uniform as the hero
function studentLook(seed) { const L = npcLook(seed, true); const girl = ['bob', 'bun', 'pony'].includes(L.hair); return Object.assign(L, { shirt: hex('#f4f5fa'), shirtTex: 'pinstripe', frontTex: girl ? 'ov_ribbon' : 'ov_tie', pants: girl ? hex('#2b3350') : C.pants, sleeves: 'short', face: 'npc_smile' }); }

// hair is modelled in head space (head = unit cylinder, +z is the face)
function hair(hm, L, out, sc) { const col = L.hairCol, style = L.hair; const sp = style === 'pomp' ? 0.95 : 0.3;
  const shell = (mesh, c2) => put(hm, c2 || col, { mesh, out, spec: sp });
  const p = (x, y, z, sx, sy, sz, rot, c2, m) => put(M.mm(hm, M.T(x, y, z), rot || M.id(), M.S(sx, sy, sz)), c2 || col, { mesh: m || 'ball', out, spec: sp });
  if (style === 'pomp') { shell('hairb_me');
    // three big swept locks, like the avatar: the top lock, the step behind it, and the front quiff
    const lock = (x, y, z, rx, ry, rz, tz, ty) => put(M.mm(hm, M.T(x, y, z), M.RY(ty || 0), M.RZ(tz || 0), M.S(rx * 2, ry * 2, rz * 2)), col, { mesh: 'sph', out, spec: sp });
    lock(0.12, 0.6, 0.0, 0.45, 0.2, 0.5, -0.27, 0.1); lock(0.39, 0.45, -0.06, 0.25, 0.16, 0.46, -0.62, 0.05); lock(-0.3, 0.355, 0.415, 0.26, 0.145, 0.2, 0.2, -0.16);
    // the forehead strand: sweeps down from under the quiff and loops into a small curl above the brow
    if (!L.noCurl) put(L.curlM ? M.mm(hm, L.curlM) : hm, col, { mesh: 'curl_me', out: out * 0.8, spec: sp }); }
  else if (style === 'bob') shell('hairb_bob');
  else if (style === 'bowl') shell('hairb_bowl');
  else if (style === 'spiky') { shell('hairb_short'); put(M.mm(hm, M.T(0.04, 0.55, 0.1), M.RZ(-0.16), M.S(0.86, 0.3, 0.82)), col, { mesh: 'sph', out, spec: sp }); }
  else if (style === 'bun') { shell('hairb_short'); p(0, 0.82, -0.26, 0.46, 0.46, 0.46); }
  else if (style === 'pony') { shell('hairb_short'); p(0, 0.3, -0.62, 0.26, 0.26, 0.3); p(0, -0.1, -0.74, 0.32, 0.86, 0.32, M.RX(0.3)); }
  else if (style === 'cap') { shell('hairb_short'); put(M.mm(hm, M.T(0, 0.42, -0.02), M.S(1.12, 0.36, 1.12)), L.capCol, { mesh: 'soft', out }); put(M.mm(hm, M.T(0, 0.3, 0.66), M.RX(0.1), M.S(0.96, 0.07, 0.5)), L.capCol, { mesh: 'soft', out }); }
  else shell('hairb_short'); }

// R6-style rig. pose angles: positive = forward. Pass c.T to get breathing, sway and blinking for free.
