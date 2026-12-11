// ANG BABAE SA ISAWAN - PART 3 (36.0 .. 57.4 s): that night (the friend request, the notes, the first chat) and the next morning (the good mornings).
'use strict';
const HOLD = { aL: [-0.06, -0.12, 0.6], aR: [-0.06, -0.12, 0.6], eL: [1, -0.5, 0], eR: [1, -0.5, 0], hp: 0.32 }, HUG = { aL: [-0.22, -0.2, 0.32], aR: [-0.22, -0.2, 0.32], eL: [1, -0.2, 0.2], eR: [1, -0.2, 0.2], hp: -0.05 };
const IN_BED = { at: ROOM.SIT, yaw: 0, sit: { h: 0.1, fwd: 0.62 } }, ON_EDGE = { at: ROOM.EDGE, yaw: Math.PI / 2, sit: { h: 0.55, fwd: 0.3 } };
// the phone between his hands, turned to his face
function phoneInHands(J, scr, L, cam, o) { const mid = V.lerp(J.armL, J.armR, 0.5), p = [mid[0], mid[1] + 0.07, mid[2]]; return ikPhone(p, ikFace(p, J.head), scr, Object.assign({ em: 0.4, glow: 0.9, L, cam }, o || {})); }
const PH_EYE0 = [-1.34, 1.31, -0.98], PH_EYE = V.lerp(PH_EYE0, ROOM.PHONE_I, 0.34), PH_R = ikFace(ROOM.PHONE_I, PH_EYE0, 0.04);
// screen positions (in screen units) of the things he taps
const SC = { banner: [0.0, 0.39], confirm: [0.02, 0.2], friends: [0.16, 0.203], noteHis: [-0.35, 0.215], noteHer: [-0.11, 0.215] };
const PH_M = M.mm(M.T(ROOM.PHONE_I[0], ROOM.PHONE_I[1], ROOM.PHONE_I[2]), PH_R), PH_PT = (x, y) => M.pt(PH_M, [x * 0.067, y * 0.146, 0]), HOLDT = [[-0.62, -0.28, 0], [0.62, -0.3, 0]];
const thumbAt = (T, path) => { let i = 0; while (i + 1 < path.length && T >= path[i + 1][0]) i++; const a = path[i], b = path[i + 1] || a, k = b === a ? 0 : smooth((T - a[0]) / Math.max(0.01, b[0] - a[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), Math.max(0, 1 - Math.abs(T - (b[3] || -9)) / 0.08)]; };
// ---- S12a "Kinagabihan,": that night. The room is dark; Kyle sits up in bed scrolling, lit by the phone
{ const t0 = ph(21);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.6, 1.38, 0.6], [-1.38, 1.02, -1.15], 46), CAM([0.22, 1.32, 0.12], [-1.38, 1.05, -1.15], 46), smooth(u)); const st = room(T, cam, { night: 1 });
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'bored' }]] }, IN_BED)); phoneInHands(J, 'ik_feed', st.L, cam);
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [-1.38, 1.15, -1.15]), aperture: 0.06 }) }; }, { tr: 'zoom', d: 0.2, zin: 0.6, zout: -0.3 }); }
// ---- S12b "nag-friend request siya sa akin.": over his thumbs: a request drops in at the top of the feed; he taps it: her request
{ const t0 = at('nag-friend') - 0.12, tT = at('siya#3') - 0.1;
  shot(t0, (lt, u, T) => { const cam = push(CAM(PH_EYE, ROOM.PHONE_I, 38), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.12), ROOM.PHONE_I, 38), smooth(u)); const st = room(T, cam, { night: 1 });
    const th = thumbAt(T, [[t0, 0.62, -0.3], [tT - 0.25, 0.05, 0.36, tT], [tT + 0.3, 0.62, -0.3]]); ikPhone(ROOM.PHONE_I, PH_R, T < tT + 0.05 ? 'ik_feed' : 'ik_req', { em: 0.2, thumbs: [[th[0], th[1], th[2]]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.3, to: [-1.3, 1.2, -0.9] }); }
// ---- S13 "Bigla akong kinabahan.": he sits bolt upright, eyes wide, the phone pressed to his chest
{ const t0 = ph(22), tK = at('kinabahan');
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.0, 1.36, -0.55], [-1.38, 1.18, -1.15], 44, 0.06), CAM([-0.42, 1.34, -0.76], [-1.38, 1.2, -1.15], 44, 0.08), smooth(u)); const st = room(T, cam, { night: 1 });
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'neutral' }], [t0 + 0.08, 'surprised', { face: 'wide', dur: 0.15 }], [tK - 0.05, HUG, { face: 'nervous2' }]], bounce: [t0 + 0.08], bounceAmp: 0.1 }, IN_BED));
    phoneInHands(J, 'ik_req', st.L, cam, { glow: 0.8 });
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [-1.38, 1.22, -1.15]), aperture: 0.08 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: -0.35 }); }
// ---- S14 "Naalala ko 'yung araw na nakita ko siya sa isawan.": the memory. The isawan at dusk, softer and warmer; she looks up from her isaw
{ const t0 = ph(23), tS = at('siya#4');
  shot(t0, (lt, u, T) => { const cam = push(CAM([3.5, 1.22, -3.12], [2.0, 1.12, -4.48], 34), CAM([3.15, 1.18, -3.38], [2.0, 1.12, -4.5], 32), u); const st = street(T, cam, { night: 0 });
    const J = perform(CAST.her, T, cam, Object.assign({ keys: [[-9, REST, { face: 'calm', hp: 0.2 }], [t0 + 0.5, EAT, { face: 'chew' }], [t0 + 1.2, REST, { face: 'calm', hp: 0.15 }], [tS - 0.1, REST, { face: 'softsmile', hp: -0.05, dur: 0.4 }]], look: [[-9, [3.0, 0.9, -5]], [tS - 0.15, cam.eye]] }, HER_SIT, { yaw: 0.95 })); heldStick(J, 'isaw');
    perform(CAST.manong, T, cam, { at: IK.VEND, yaw: 0, keys: [[-9, 'idle', { face: 'calm', aR: [0.35, -0.05, 0.6], eR: [1, -0.4, 0], hp: 0.25 }]] }); pamaypay([4.35, 1.28, -5.12], T);
    return { cam, env: envMemory(st.L, { focus: dist(cam.eye, HER_HEAD) }) }; }, { tr: 'zoom', d: 0.3, zin: 0.5, zout: 0.5 }); }
// ---- S15 "Pag-accept ko,": his thumb on Confirm. Tap. Friends.
{ const t0 = ph(24), tT = at('pag-accept') + 0.38;
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.15), ROOM.PHONE_I, 36), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.22), V.add(ROOM.PHONE_I, [0, 0.02, 0]), 36), smooth(u)); const st = room(T, cam, { night: 1 });
    const th = thumbAt(T, [[t0, 0.62, -0.3], [tT - 0.03, SC.confirm[0], SC.confirm[1] - 0.02, tT], [tT + 0.35, 0.62, -0.3]]); const s = backOut(sat((T - tT) / 0.18));
    ikPhone(ROOM.PHONE_I, PH_R, 'ik_req', { em: 0.2, ov: [{ tex: 'ik_friends', x: SC.friends[0], y: SC.friends[1], w: 0.57, h: 0.062, s }], thumbs: [[th[0], th[1], th[2]]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: 0.35 }); }
// ---- S16 "nagparinigan kami sa notes sa Messenger.": the chat list; his note pops up over his picture, then hers
{ const t0 = ph(25), t1 = at('kami#2') - 0.05, t2 = at('notes');
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.12), PH_PT(0, 0.08), 36), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.24), PH_PT(-0.08, 0.16), 36), smooth(u)); const st = room(T, cam, { night: 1 });
    const s1 = backOut(sat((T - t1) / 0.2)), s2 = backOut(sat((T - t2) / 0.2));
    ikPhone(ROOM.PHONE_I, PH_R, 'ik_notes', { em: 0.2, ov: [{ tex: 'ik_note_his', x: -0.3, y: SC.noteHis[1], w: 0.36, h: 0.1, s: s1 }, { tex: 'ik_note_her', x: -0.04, y: SC.noteHer[1] + 0.035, w: 0.36, h: 0.1, s: s2 }], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.14, zin: 0.4, zout: 0.3 }); }
// ---- S17 "Hanggang chinat ko na siya.": he can't take it any more: both thumbs typing, a determined little grin
{ const t0 = ph(26);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.42, 1.3, -0.12], [-1.38, 1.1, -1.15], 42), CAM([-0.58, 1.28, -0.34], [-1.38, 1.12, -1.15], 42), smooth(u)); const st = room(T, cam, { night: 1 });
    const tq = stepT(T, 15), ty = Math.sin(tq * 31) * 0.04; const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, Object.assign({}, HOLD, { aL: [-0.06, -0.12 + ty, 0.6], aR: [-0.06, -0.12 - ty, 0.6] }), { face: 'serious' }], [t0 + 0.55, Object.assign({}, HOLD, { aL: [-0.06, -0.12 + ty, 0.6], aR: [-0.06, -0.12 - ty, 0.6] }), { face: 'smug' }]] }, IN_BED));
    phoneInHands(J, 'ik_chat', st.L, cam);
    return { cam, env: envRoomN(st.L, { focus: dist(cam.eye, [-1.38, 1.15, -1.15]), aperture: 0.07 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.5, zout: -0.35 }); }
// ---- S18 "Ang swabe ng usapan.": the thread fills up, bubble after bubble
{ const t0 = ph(27), TB = [0.12, 0.42, 0.72, 1.02, 1.3, 1.58].map(d => t0 + d);
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.2), V.add(ROOM.PHONE_I, [0, 0.03, 0]), 36), CAM(V.lerp(PH_EYE, ROOM.PHONE_I, 0.28), V.add(ROOM.PHONE_I, [0, 0.0, 0]), 36), smooth(u)); const st = room(T, cam, { night: 1 });
    const ov = TB.map((tb, i) => ({ tex: 'ik_b' + (i + 1), x: 0, y: 0.31 - i * 0.07, w: 0.98, h: 0.108, s: backOut(sat((T - tb) / 0.16)) }));
    ikPhone(ROOM.PHONE_I, PH_R, 'ik_chat', { em: 0.2, ov, thumbs: [[0.24 + Math.sin(stepT(T, 15) * 23) * 0.05, -0.38, 0.3 + 0.3 * Math.sin(stepT(T, 15) * 41)], [-0.28, -0.38, 0]], glow: 0.3, L: st.L, cam });
    return { cam, env: envPhoneN(st.L, { focus: dist(cam.eye, ROOM.PHONE_I) }) }; }, { tr: 'zoom', d: 0.14, zin: 0.45, zout: 0.3 }); }
// ---- S19 "Kinaumagahan,": morning sun through the window; Kyle is a lump under the blanket; the phone on the bed lights up
{ const t0 = ph(28);
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.45, 2.4, 0.55], [-1.2, 0.6, -0.65], 52, 0.04), CAM([-0.55, 2.28, 0.32], [-1.2, 0.6, -0.68], 50, 0.06), smooth(u)); const st = room(T, cam, { blanket: 1, phoneOnBed: { scr: 'ik_lock', glow: 0.35, em: 0.5, buzz: (Math.floor(T * 1.6) % 2) } });
    return { cam, env: envRoomM(st.L, { focus: dist(cam.eye, [-1.3, 0.6, -0.6]), aperture: 0.04 }) }; }, { tr: 'zoom', d: 0.24, zin: 0.5, zout: -0.35 }); }
// ---- S20 "tadtad ng chat ang phone ko.": top-down on the phone, buzzing on the blanket, message after message
{ const t0 = ph(29), PB = [-0.9, 0.565, -0.4];
  shot(t0, (lt, u, T) => { const cam = push(CAM([-0.84, 0.9, -0.27], PB, 42, 0.05), CAM([-0.86, 0.82, -0.32], PB, 42, 0.1), smooth(u)); const st = room(T, cam, { blanket: 1, phoneOnBed: { scr: 'ik_lock', glow: 0.3, em: 0.42, buzz: (Math.floor((T - t0) * 3.2) % 2) } });
    return { cam, env: envRoomM(st.L, { focus: dist(cam.eye, PB), aperture: 0.03 }) }; }, { tr: 'whip', dir: -1, d: 0.15, th: 0.45 }); }
// ---- S21 "'Good morning. Wake up.'": sitting on the edge of the bed now, the thread full of her good mornings
{ const t0 = ph(30), PP = [-0.44, 1.0, -0.52], EY = [-0.72, 1.38, -0.55];
  shot(t0, (lt, u, T) => { const cam = push(CAM(V.lerp(EY, PP, 0.36), PP, 38), CAM(V.lerp(EY, PP, 0.44), V.add(PP, [0, 0.02, 0]), 38), smooth(u)); const st = room(T, cam, {});
    ikPhone(PP, ikFace(PP, EY, -0.03), 'ik_gm', { em: 0.3 });
    return { cam, env: envRoomM(st.L, { focus: dist(cam.eye, PP), aperture: 0.02 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.45, zout: 0.3 }); }
// ---- S22 "Napangiti ako.": the smile he can't hold back
{ const t0 = ph(32);
  shot(t0, (lt, u, T) => { const cam = push(CAM([0.45, 1.3, -0.35], [-0.78, 1.06, -0.55], 40), CAM([0.3, 1.28, -0.42], [-0.78, 1.08, -0.55], 40), smooth(u)); const st = room(T, cam, {});
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HOLD, { face: 'calm' }], [t0 + 0.12, Object.assign({}, HOLD, { hp: 0.12 }), { face: 'shy', dur: 0.35 }]] }, ON_EDGE)); phoneInHands(J, 'ik_gm', st.L, cam, { em: 0.5, glow: 0 });
    return { cam, env: envRoomM(st.L, { focus: dist(cam.eye, [-0.78, 1.12, -0.55]), aperture: 0.07 }) }; }, { tr: 'whip', dir: 1, d: 0.15, th: 0.45 }); }
// ---- S23 "Hindi ko inakalang gaganunin niya ako.": he hugs the phone and bounces on the bed, kilig
{ const t0 = ph(33);
  shot(t0, (lt, u, T) => { const cam = push(CAM([1.0, 1.5, 0.75], [-0.8, 1.0, -0.6], 46), CAM([0.75, 1.75, 0.5], [-0.8, 1.0, -0.6], 46), smooth(u)); const st = room(T, cam, {});
    const J = perform(CAST.kyleH, T, cam, Object.assign({ keys: [[-9, HUG, { face: 'kilig' }], [t0 + 0.9, Object.assign({}, HUG, { side: 0.1, hr: 0.15 }), { face: 'kilig' }], [t0 + 1.5, Object.assign({}, HUG, { side: -0.08, hr: -0.12 }), { face: 'kilig' }]], bounce: [t0 + 0.25, t0 + 0.8, t0 + 1.35, t0 + 1.9], bounceAmp: 0.06 }, ON_EDGE));
    const mid = V.lerp(J.armL, J.armR, 0.5); ikPhone([mid[0] + 0.03, mid[1] + 0.02, mid[2]], M.mm(ikFace(mid, [mid[0] + 1, mid[1], mid[2]]), M.RX(0.2)), 'ik_gm', { em: 0.3 });
    return { cam, env: envRoomM(st.L, { focus: dist(cam.eye, [-0.8, 1.1, -0.6]), aperture: 0.05 }) }; }, { tr: 'zoom', d: 0.16, zin: 0.4, zout: -0.3 }); }
