// The cast of "Ang Babae sa Isawan" (Part 1). Same drawing style as the other Stickman videos, a NEW cast: only KYLE is reused.
// Simple stick figures, not likenesses. SHE is drawn from what Kyle described: shoulder-length black hair parted in the middle, white school blouse, lanyard.
'use strict';
// a shoulder-length bob with a centre part: the long-hair curtain, cut at the jaw
HAIRDEF.bob = { th: 0.05, curtain: 1, cL: 1.3, cW: 1.04, partAt: 0, line: az => { const a = Math.abs(az); return a < 0.5 ? 0.6 - 0.05 * (a / 0.5) * (a / 0.5) + 0.07 * Math.exp(-az * az * 60) : a < 0.92 ? lerp(0.55, -0.4, _sm((a - 0.5) / 0.42)) : lerp(-0.4, -0.95, _sm((a - 0.92) / 0.22)); } };
// faces for this story
Object.assign(FACES, { shy: { eye: 'happy', brow: [0.35, 7], mouth: 'smile', blush: 1 }, kilig: { eye: 'happy', brow: [0.1, 12], mouth: 'grin', blush: 1 }, flustered: { eye: 'wide', brow: [0.75, 15], mouth: 'wavy', sweat: 1, blush: 1 },
  softsmile: { eye: 'dot', brow: [0.2, 4], mouth: 'smile', blush: 1 }, nervous2: { eye: 'wide', brow: [0.8, 12], mouth: 'wavy', sweat: 2 }, chew: { eye: 'dot', mouth: 'o', mw: 12, mh: 9 }, bored: { eye: 'half', brow: [0, 2], mouth: 'line' }, teary: { eye: 'dot', brow: [0.85, 6], mouth: 'smile' } });
const UNI_BOY = { col: '#f3f4f0', neck: 'polo', trim: '#f8f9f5', placket: 0.5, buttons: 2, btnY: 0.34, btn: '#ffffff', pocket: 1, bot: '#262c3c', botH: 0.22, belt: '#1a1a1e' };
const CAST = {
  // KYLE today (the host, the client's own character, reused in every video)
  kyle: { name: 'Kyle', seed: 1, s: 1, face: 'smile', hair: { style: 'crop', col: 'black' }, feat: { brows: 1, browW: 1.3, browL: 1.22, browUp: 7, stache: 'thin' },
    outfit: { col: '#f4e9a4', neck: 'v', trim: '#e2d27c', bot: '#3d4b6e', botH: 0.2 } },
  // KYLE in Grade 11: same face and hair, school polo, dark trousers, black backpack
  kyleU: { name: 'Kyle (Grade 11)', seed: 1, s: 1, face: 'smile', hair: { style: 'crop', col: 'black' }, feat: { brows: 1, browW: 1.3, browL: 1.22, browUp: 7, stache: 'thin' },
    outfit: Object.assign({}, UNI_BOY, { pack: '#23252c', packTrim: '#5a606e' }) },
  // KYLE at home at night: the same head, a blue-grey shirt and shorts
  kyleH: { name: 'Kyle (home)', seed: 1, s: 1, face: 'smile', hair: { style: 'crop', col: 'black' }, feat: { brows: 1, browW: 1.3, browL: 1.22, browUp: 7, stache: 'thin' },
    outfit: { col: '#7d93ab', neck: 'round', trim: '#93a8bf', bot: '#2b2f3a', botH: 0.24 } },
  // SHE: bob with a centre part, white blouse, navy skirt, red lanyard, dark backpack
  her: { name: 'Siya', seed: 71, s: 0.92, k: { leg: 0.93 }, face: 'calm', hair: { style: 'bob', col: 'black' }, feat: { brows: 1, browW: 0.82, browL: 0.9, lash: 1 },
    outfit: { col: '#f6f6f2', shape: 'dress', flare: 1.12, neck: 'polo', trim: '#fbfbf8', placket: 0.36, bot: '#2a3354', botH: 0.36, split: 0, lanyard: '#b8303c', cardY: 0.46, pack: '#3a3440', packTrim: '#8a7f92' } },
  // NOAH, the classmate (her sister): long hair, round glasses, the same uniform
  noah: { name: 'Noah', seed: 72, s: 0.95, k: { leg: 0.94 }, face: 'smile', hair: { style: 'long', col: 'dark' }, feat: { brows: 1, browW: 0.9, lash: 1, glasses: 'round' },
    outfit: { col: '#f6f6f2', shape: 'dress', flare: 1.14, neck: 'polo', trim: '#fbfbf8', placket: 0.36, bot: '#2a3354', botH: 0.36, split: 0, lanyard: '#b8303c', cardY: 0.46 } },
  // THE TROPA who does the talking: messy hair, thick brows, maroon backpack
  tropa: { name: 'Tropa', seed: 73, s: 1.03, k: { tw: 1.06 }, face: 'grin', hair: { style: 'm', col: 'black' }, feat: { brows: 1, browW: 1.45, browL: 1.1 },
    outfit: Object.assign({}, UNI_BOY, { pack: '#7c2a2e', packTrim: '#e0b84a' }) },
  // the quiet friend: short hair, square glasses, blue backpack
  tropa2: { name: 'Tropa 2', seed: 74, s: 0.97, face: 'smile', hair: { style: 'short', col: 'black' }, feat: { brows: 1, browW: 1.0, glasses: 'rect' },
    outfit: Object.assign({}, UNI_BOY, { pack: '#2f5f9a', packTrim: '#d9d9d9' }) },
  // MANONG, the isaw vendor: grey hair, sando, towel on the shoulder
  manong: { name: 'Manong', seed: 75, s: 1.0, k: { tw: 1.14 }, face: 'calm', hair: { style: 'short', col: 'grey' }, feat: { brows: 1, browW: 1.2, browCol: '#9a9894', stache: 'thin', wr: 1 },
    outfit: { col: '#ece8dc', neck: 'sando', bot: '#4a4c56', botH: 0.24, towel: { col: '#f2f1ea', stripe: '#3a6ab0', side: -1 } } },
  // students in the background (event and campus)
  stuA: { name: 'Student A', seed: 81, s: 0.93, face: 'smile', hair: { style: 'long', col: 'brown' }, feat: { brows: 1, browW: 0.9, lash: 1 }, outfit: { col: '#f6f6f2', shape: 'dress', flare: 1.14, neck: 'polo', placket: 0.36, bot: '#2a3354', botH: 0.36, split: 0, lanyard: '#b8303c' } },
  stuB: { name: 'Student B', seed: 82, s: 1.0, face: 'grin', hair: { style: 'short', col: 'dark' }, feat: { brows: 1, browW: 1.1 }, outfit: Object.assign({}, UNI_BOY, { lanyard: '#b8303c' }) },
  stuC: { name: 'Student C', seed: 83, s: 0.92, face: 'laugh', hair: { style: 'lola', col: 'black', bun: { az: 3.0, el: 0.85, r: 0.25 } }, feat: { brows: 1, browW: 0.85, lash: 1 }, outfit: { col: '#f6f6f2', shape: 'dress', flare: 1.14, neck: 'polo', placket: 0.36, bot: '#2a3354', botH: 0.36, split: 0 } },
  stuD: { name: 'Student D', seed: 84, s: 1.02, face: 'smile', hair: { style: 'part', col: 'black' }, feat: { brows: 1, browW: 1.2 }, outfit: Object.assign({}, UNI_BOY, { pack: '#3d6b3a' }) },
  stuE: { name: 'Student E', seed: 85, s: 0.98, face: 'talk', hair: { style: 'under', col: 'black' }, feat: { brows: 1, browW: 1.1 }, outfit: { col: '#e8533c', neck: 'round', trim: '#f7e6d0', bot: '#2d3446', botH: 0.24 } },
  stuF: { name: 'Student F', seed: 86, s: 0.9, face: 'happy', hair: { style: 'long', col: 'black' }, feat: { brows: 1, browW: 0.85, lash: 1, blush: 1 }, outfit: { col: '#f2c94c', shape: 'dress', flare: 1.2, neck: 'round', trim: '#fff4cf', bot: '#3a3f56', botH: 0.3, split: 0 } } };
