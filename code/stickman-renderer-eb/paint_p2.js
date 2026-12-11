// ANG BABAE SA ISAWAN - PART 2 textures: kilig hearts and sparkles, the new chat screens (names blurred), photo bubbles. Loaded after paint_ik.js.
'use strict';
// a soft pink heart and a four-point sparkle (transparent background, for billboards)
koTex('p2_heart', 'f_happy', [0, 0, 128, 128], (c, w, h) => { const hp = (s) => { c.beginPath(); c.moveTo(64, 104 * s + 64 * (1 - s)); c.bezierCurveTo(64 - 70 * s, 64 - 4 * s, 64 - 46 * s, 64 - 52 * s, 64, 64 - 24 * s); c.bezierCurveTo(64 + 46 * s, 64 - 52 * s, 64 + 70 * s, 64 - 4 * s, 64, 104 * s + 64 * (1 - s)); c.closePath(); };
  c.save(); c.filter = 'blur(6px)'; hp(1.0); c.fillStyle = 'rgba(255,120,160,0.55)'; c.fill(); c.restore(); hp(0.86); const g = c.createLinearGradient(0, 20, 0, 110); g.addColorStop(0, '#ff8fb5'); g.addColorStop(1, '#f0436f'); c.fillStyle = g; c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.ellipse(44, 48, 9, 6, -0.6, 0, 7); c.fill(); });
koTex('p2_star', 'f_happy', [128, 0, 128, 128], (c, w, h) => { c.save(); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(255,240,200,0.6)'; c.beginPath(); c.arc(64, 64, 16, 0, 7); c.fill(); c.restore(); c.fillStyle = '#ffffff';
  c.beginPath(); c.moveTo(64, 6); c.quadraticCurveTo(70, 58, 122, 64); c.quadraticCurveTo(70, 70, 64, 122); c.quadraticCurveTo(58, 70, 6, 64); c.quadraticCurveTo(58, 58, 64, 6); c.fill(); });
// chat bubbles that fit their text. mine = blue on the right
function p2Bubble(c, w, h, txt, mine, extra) { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); let fs = 26; c.font = IKF(500, fs); while (c.measureText(txt).width + 40 + (extra ? 26 : 0) > w - 8 && fs > 14) { fs -= 1; c.font = IKF(500, fs); }
  const tw = c.measureText(txt).width + 40 + (extra ? 26 : 0), x = mine ? w - tw - 4 : 4; ikRR(c, x, 6, tw, h - 12, (h - 12) / 2, mine ? IK_BLUE : IK_GREY); c.fillStyle = mine ? '#fff' : '#111'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(txt, x + 20, h / 2 + 1);
  if (extra === 'smile') { const sx = x + tw - 24, sy = h / 2; c.fillStyle = '#f7c948'; c.beginPath(); c.arc(sx, sy, 10, 0, 7); c.fill(); c.fillStyle = '#5a3c00'; c.beginPath(); c.arc(sx - 3.5, sy - 2, 1.6, 0, 7); c.arc(sx + 3.5, sy - 2, 1.6, 0, 7); c.fill(); c.strokeStyle = '#5a3c00'; c.lineWidth = 1.6; c.beginPath(); c.arc(sx, sy + 1, 5, 0.2, Math.PI - 0.2); c.stroke(); }
  if (extra === 'heart') { const sx = x + tw - 24, sy = h / 2 + 1; c.fillStyle = '#f0436f'; c.beginPath(); c.moveTo(sx, sy + 7); c.bezierCurveTo(sx - 12, sy - 2, sx - 6, sy - 10, sx, sy - 4); c.bezierCurveTo(sx + 6, sy - 10, sx + 12, sy - 2, sx, sy + 7); c.fill(); }
  if (extra === 'moon') { const sx = x + tw - 24, sy = h / 2; c.fillStyle = '#f7d774'; c.beginPath(); c.arc(sx, sy, 9, 0, 7); c.fill(); c.fillStyle = mine ? IK_BLUE : IK_GREY; c.beginPath(); c.arc(sx + 5, sy - 3, 8, 0, 7); c.fill(); } }
koTex('p2_b_sabay', 'f_think', [0, 0, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'sabay tayo mag recess?', 1));
koTex('p2_b_sige', 'f_think', [0, 64, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'sige!', 0, 'smile'));
koTex('p2_b_safe', 'f_think', [0, 128, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'nakauwi na po siya, safe', 1, 'smile'));
koTex('p2_b_home', 'f_think', [0, 192, 256, 64], (c, w, h) => p2Bubble(c, w, h, "I'm home na", 1));
koTex('p2_typing', 'f_think', [0, 256, 256, 64], (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); ikRR(c, 4, 10, 84, h - 20, (h - 20) / 2, IK_GREY); c.fillStyle = '#8b9099'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(26 + i * 18, h / 2, 5.5, 0, 7); c.fill(); } });
koTex('p2_b_gn', 'f_think', [0, 320, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'pahinga ka na, good night', 0, 'heart'));
koTex('p2_b_pauwi', 'f_think', [0, 384, 256, 64], (c, w, h) => p2Bubble(c, w, h, 'pauwi na ako', 1));
// photo bubbles: what he sent on the way home (a street light at night, the road)
function p2Photo(c, w, h, k) { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const x = w - 150, y = 8, pw = 142, ph = h - 16; c.save(); c.beginPath(); c.roundRect(x, y, pw, ph, 14); c.clip();
  const g = c.createLinearGradient(0, y, 0, y + ph); g.addColorStop(0, k ? '#1b2340' : '#141a33'); g.addColorStop(1, k ? '#3a2f3a' : '#2b2530'); c.fillStyle = g; c.fillRect(x, y, pw, ph);
  if (!k) { c.fillStyle = '#3a3a40'; c.fillRect(x + 60, y + 30, 6, ph); c.fillRect(x + 60, y + 30, 40, 5); const r = c.createRadialGradient(x + 100, y + 40, 2, x + 100, y + 40, 50); r.addColorStop(0, 'rgba(255,220,150,1)'); r.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = r; c.fillRect(x, y, pw, ph); c.fillStyle = '#4a4a4f'; c.fillRect(x, y + ph - 30, pw, 30); }
  else { c.fillStyle = '#4a4a50'; c.beginPath(); c.moveTo(x + pw * 0.42, y + ph * 0.45); c.lineTo(x + pw * 0.58, y + ph * 0.45); c.lineTo(x + pw, y + ph); c.lineTo(x, y + ph); c.fill(); c.strokeStyle = '#e8e0c0'; c.lineWidth = 3; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(x + pw * 0.5, y + ph * 0.47); c.lineTo(x + pw * 0.5, y + ph); c.stroke(); c.setLineDash([]);
    for (const [px, py] of [[0.15, 0.35], [0.85, 0.3], [0.7, 0.42]]) { const r = c.createRadialGradient(x + pw * px, y + ph * py, 1, x + pw * px, y + ph * py, 22); r.addColorStop(0, 'rgba(255,210,140,1)'); r.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = r; c.fillRect(x, y, pw, ph); } }
  c.restore(); }
koTex('p2_ph1', 'f_grit', [0, 0, 256, 176], (c, w, h) => p2Photo(c, w, h, 0));
koTex('p2_ph2', 'f_grit', [0, 176, 256, 176], (c, w, h) => p2Photo(c, w, h, 1));
// a long, happy thread (scrolls past in the "we talked about a lot of things" shot)
koTex('p2_strip', 'f_still', [0, 0, 256, 512], (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); const L = [['grabe pagod ako today', 1], ['ako rin haha', 0], ['anong ginagawa mo?', 0], ['nag-eedit ng vid', 1], ['galing mo naman', 0], ['hehe salamat', 1], ['ano pangarap mo?', 1], ['maging ...', 0], ['go lang!', 1], ['HAHAHAHA', 0], ['kain ka na', 0], ['sige po', 1], ['ikaw din ha', 1]];
  let y = 6; for (const [t, mine] of L) { c.font = IKF(500, 15); const tw = c.measureText(t).width + 24, x = mine ? w - tw - 8 : 8; ikRR(c, x, y, tw, 28, 14, mine ? IK_BLUE : IK_GREY); c.fillStyle = mine ? '#fff' : '#111'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, x + 12, y + 15); y += 38; } });
// "I stayed consistent": a week of good nights
koTex('p2_streak', 'f_worry', [0, 0, 256, 512], (c, w, h) => { ikChatBase(c, w, h, '10:41', 0); const D = ['MON', 'TUE', 'WED', 'THU', 'FRI']; let y = 92;
  D.forEach((d, i) => { c.font = IKF(600, 9.5); c.fillStyle = '#9a9ea6'; c.textAlign = 'center'; c.fillText(d + '  ' + ['10:41', '11:02', '10:15', '11:30', '10:52'][i] + ' PM', w / 2, y + 6); y += 14;
    c.font = IKF(500, 13); const t1 = 'good night', tw1 = c.measureText(t1).width + 40; ikRR(c, w - tw1 - 10, y, tw1, 26, 13, IK_BLUE); c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(t1, w - tw1 + 4, y + 14); c.fillStyle = '#f7d774'; c.beginPath(); c.arc(w - 24, y + 13, 6, 0, 7); c.fill(); c.fillStyle = IK_BLUE; c.beginPath(); c.arc(w - 20, y + 11, 5.5, 0, 7); c.fill(); y += 31;
    const t2 = ['good night din', 'ingat ka', 'night night', 'sweet dreams', 'goodnight po'][i], tw2 = c.measureText(t2).width + 24; ikRR(c, 30, y, tw2, 26, 13, IK_GREY); c.fillStyle = '#111'; c.fillText(t2, 42, y + 14); ikAvatar(c, 16, y + 13, 9, 'her'); y += 38; });
  ikRR(c, 40, h - 44, w - 84, 30, 15, '#eff0f3'); c.font = IKF(500, 12); c.fillStyle = '#8b9099'; c.textAlign = 'left'; c.fillText('Aa', 54, h - 29); });
// chat with her ate (glasses avatar, name blurred)
koTex('p2_ate', 'f_worry', [256, 0, 256, 512], (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); ikStatus(c, w, '9:18'); c.fillStyle = '#fbfbfc'; c.fillRect(0, 26, w, 52); c.fillStyle = '#ececf0'; c.fillRect(0, 78, w, 1);
  c.strokeStyle = IK_BLUE; c.lineWidth = 2.6; c.beginPath(); c.moveTo(20, 44); c.lineTo(12, 52); c.lineTo(20, 60); c.stroke(); ikAvatar(c, 46, 52, 17, null, '#e7defa'); c.strokeStyle = '#333'; c.lineWidth = 1.6; for (const s of [-1, 1]) { c.beginPath(); c.arc(46 + s * 5.5, 53, 4, 0, 7); c.stroke(); }
  ikBlur(c, 70, 42, 70, 11, '#4c515b'); c.font = IKF(500, 9.5); c.fillStyle = '#8b9099'; c.textAlign = 'left'; c.fillText('Ate', 70, 64);
  ikRR(c, 40, h - 44, w - 84, 30, 15, '#eff0f3'); c.font = IKF(500, 12); c.fillStyle = '#8b9099'; c.fillText('Aa', 54, h - 29); });
// an empty night thread with her (the bubbles pop in on top)
koTex('p2_night', 'f_uneasy', [0, 0, 256, 512], (c, w, h) => { ikChatBase(c, w, h, '9:46', 0); ikRR(c, 40, h - 44, w - 84, 30, 15, '#eff0f3'); c.font = IKF(500, 12); c.fillStyle = '#8b9099'; c.textAlign = 'left'; c.fillText('Aa', 54, h - 29); });
koTex('p2_day', 'f_uneasy', [256, 0, 256, 512], (c, w, h) => { ikChatBase(c, w, h, '2:58', 1); });
