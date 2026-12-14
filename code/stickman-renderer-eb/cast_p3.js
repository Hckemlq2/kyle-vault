// ANG BABAE SA ISAWAN - PART 3 cast: party clothes for December 18, her ate's boyfriend, the classmate who sells bouquets,
// and a crowd of extras (school uniform, party clothes, mall clothes) so every scene is full of people.
'use strict';
// SHE on her birthday (from Kyle's photo of that day): a white fur hat over her bob, a maroon ruffled blouse with long puffy sleeves and a black collar,
// a black flared skirt, white over-the-knee socks, black shoes (no bag; the bouquet is in her arms)
CAST.herParty = Object.assign({}, CAST.her, { name: 'Siya (Dec 18)', hair: Object.assign({}, CAST.her.hair, { hat: { type: 'fur', col: '#f3f0eb' } }),
  outfit: { col: '#8c1f2f', shape: 'dress', flare: 1.38, neck: 'polo', placket: 0.5, trim: '#18171b', buttons: 3, btn: '#d8404e', btnY: 0.34, bot: '#1b1a1f', botH: 0.4, split: 0, hem: '#2c2a31',
    sleeve: { col: '#8c1f2f', len: 0.9, w: 3.1, cuff: '#18171b' }, socks: { col: '#f6f6f2', u0: 0.4, w: 2.15 }, shoes: '#141317' } });
// KYLE on December 18 (same photo): a white tee with short black sleeves and a small round badge, brown cargo pants, white sneakers with a blue stripe
CAST.kyleP = Object.assign({}, CAST.kyle, { name: 'Kyle (Dec 18)', outfit: { col: '#f5f5f2', neck: 'round', trim: '#1d1d21', brooch: '#2b4a80', sleeve: { col: '#1d1d21', len: 0.36, w: 2.5 }, bot: '#5a4a36', botH: 0.24, shoes: '#f4f4f0', shoeStripe: '#2d58a8' } });
CAST.kylePB = Object.assign({}, CAST.kyleP, { outfit: Object.assign({}, CAST.kyleP.outfit, { pack: '#23252c', packTrim: '#5a606e' }) });
// the tropa in party clothes, Noah (her ate) in a lilac dress, her boyfriend in a dark shirt
CAST.tropaP = Object.assign({}, CAST.tropa, { outfit: { col: '#2f6b46', neck: 'round', trim: '#3d8058', bot: '#2a2f3d', botH: 0.22, pack: '#7c2a2e', packTrim: '#e0b84a' } });
CAST.tropa2P = Object.assign({}, CAST.tropa2, { outfit: { col: '#efefe8', neck: 'v', trim: '#d9d9d0', bot: '#3a4560', botH: 0.22, pack: '#2f5f9a', packTrim: '#d9d9d9' } });
CAST.noahP = Object.assign({}, CAST.noah, { outfit: { col: '#b9a6d8', shape: 'dress', flare: 1.16, neck: 'round', trim: '#cdbde6', bot: '#2c3046', botH: 0.34, split: 0, pack: '#5b4a72', packTrim: '#cdbde6' } });
CAST.bf = { name: "Ate's boyfriend", seed: 91, s: 1.06, k: { tw: 1.05 }, face: 'smile', hair: { style: 'tufts', col: 'black' }, feat: { brows: 1, browW: 1.2 }, outfit: { col: '#2a2c33', neck: 'round', trim: '#3a3d46', bot: '#3d4b6e', botH: 0.22 } };
// the classmate who sells bouquets: hair in a bun (school day: uniform; party: green dress)
CAST.seller = Object.assign({}, CAST.stuC, { name: 'Classmate (bouquets)' });
CAST.sellerP = Object.assign({}, CAST.stuC, { name: 'Classmate (party)', outfit: { col: '#7fb069', shape: 'dress', flare: 1.18, neck: 'round', trim: '#a5cf8e', bot: '#e9e3c8', botH: 0.34, split: 0 } });
// ---- extras: deterministic variety. kind u = school uniform, p = party clothes, c = mall / street clothes (some kids and older people)
const XHAIR_M = ['short', 'crop', 'part', 'm', 'under', 'tufts'], XHAIR_F = ['long', 'lola', 'bob', 'long', 'under'];
const XCOL = ['#e8533c', '#f2c94c', '#4a7bd0', '#2f6b46', '#efefe8', '#b5323b', '#7d93ab', '#d98bb0', '#5b4a8a', '#f08a3c', '#3aa6a0', '#e0e0d6', '#2b2f3a', '#c8a2d8', '#9bc4e2'];
const XBOT = ['#2b3550', '#3d4b6e', '#2a2f3d', '#5a5248', '#6e7d96', '#1f2228'];
function xRng(seed) { let s = (seed * 2654435761) >>> 0 || 1; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
function xShade(hex, k) { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); }
function mkExtra(i, kind) { const r = xRng(i * 7 + (kind === 'u' ? 1 : kind === 'p' ? 2 : 3) * 1000), fem = i % 2 === 1, pick = a => a[Math.floor(r() * a.length)];
  const age = kind === 'c' ? (r() < 0.12 ? 'kid' : r() < 0.14 ? 'old' : 'adult') : 'teen';
  const hs = age === 'old' ? (fem ? 'lola' : 'short') : fem ? pick(XHAIR_F) : pick(XHAIR_M), hair = { style: hs, col: age === 'old' ? 'grey' : r() < 0.82 ? 'black' : r() < 0.5 ? 'dark' : 'brown' };
  if (hs === 'lola') hair.bun = { az: 3.0, el: 0.85, r: 0.25 };
  const feat = { brows: 1, browW: fem ? 0.82 + r() * 0.12 : 1.0 + r() * 0.35 }; if (fem) feat.lash = 1; if (r() < 0.16) feat.glasses = r() < 0.5 ? 'round' : 'rect'; if (age === 'old') feat.browCol = '#9a9894';
  let outfit;
  if (kind === 'u') outfit = fem ? { col: '#f6f6f2', shape: 'dress', flare: 1.14, neck: 'polo', placket: 0.36, bot: '#2a3354', botH: 0.36, split: 0, lanyard: '#b8303c' } : Object.assign({}, UNI_BOY, { lanyard: '#b8303c' });
  else { const c = pick(XCOL); outfit = fem ? { col: c, shape: 'dress', flare: 1.1 + r() * 0.2, neck: r() < 0.5 ? 'round' : 'v', trim: xShade(c, 1.12), bot: r() < 0.5 ? xShade(c, 0.85) : pick(XBOT), botH: 0.32, split: 0 }
    : { col: c, neck: pick(['round', 'v', 'polo']), trim: xShade(c, 1.12), bot: pick(XBOT), botH: 0.22 }; }
  if ((kind === 'u' || kind === 'c') && r() < 0.3) { outfit.pack = pick(['#23252c', '#7c2a2e', '#2f5f9a', '#3d6b3a', '#5b4a72']); outfit.packTrim = '#d9d9d9'; }
  return { name: 'Extra ' + kind + i, seed: 300 + i * 3 + (kind === 'u' ? 0 : kind === 'p' ? 1 : 2), s: age === 'kid' ? 0.6 + r() * 0.08 : (fem ? 0.88 : 0.96) + r() * 0.1, face: pick(['smile', 'happy', 'talk', 'calm', 'grin', 'laugh']), hair, feat, outfit }; }
for (let i = 0; i < 28; i++) { CAST['xu' + i] = mkExtra(i, 'u'); CAST['xp' + i] = mkExtra(i, 'p'); CAST['xc' + i] = mkExtra(i, 'c'); }
