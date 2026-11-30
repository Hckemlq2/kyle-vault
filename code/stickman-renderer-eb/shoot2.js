// node shoot2.js <page.html[?rs=..]> stills <outdir> t1 t2 ...   |   node shoot2.js <page> render <segdir> <name> <t0> <t1>
const { chromium } = require('playwright'); const path = require('path'); const { spawn } = require('child_process'); const fs = require('fs');
(async () => {
  const [page, mode, dir, ...rest] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 }); p.setDefaultTimeout(0);
  p.on('console', m => { if (m.type() === 'error') console.log('PAGE ERR:', m.text().slice(0, 1600)); }); p.on('pageerror', e => console.log('PAGE EXC:', String(e.stack || e).slice(0, 1200)));
  await p.goto('file://' + path.join(__dirname, page)); const rd = await p.evaluate(() => window.ready); console.log('ready', JSON.stringify(rd)); fs.mkdirSync(dir, { recursive: true });
  if (mode === 'stills') { for (const ts of rest) { const t = parseFloat(ts); const st = Date.now(); const err = await p.evaluate(t => { try { renderFrame(t); return null; } catch (e) { return String(e.stack || e); } }, t); if (err) console.log('ERR at', t, err.slice(0, 900));
      await p.screenshot({ path: path.join(dir, 't_' + t.toFixed(2).padStart(6, '0') + '.jpg'), type: 'jpeg', quality: 90 }); console.log('t', t, 'ms', Date.now() - st); } }
  if (mode === 'render') { const [name, a, bEnd] = rest; const f0 = Math.round(parseFloat(a) * 30), f1 = Math.round(parseFloat(bEnd) * 30); const tmp = path.join(dir, name + '.part.mp4'), fin = path.join(dir, name + '.mp4');
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise(r => ff.on('close', r)); const st = Date.now();
    for (let f = f0; f < f1; f++) { await p.evaluate(t => renderFrame(t), (f + 0.5) / 30); const buf = await p.screenshot({ type: 'jpeg', quality: 93 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); const code = await done; if (code === 0) fs.renameSync(tmp, fin); console.log(name, 'frames', f1 - f0, 'sec', ((Date.now() - st) / 1000).toFixed(1), 'exit', code); }
  await b.close();
})();
