const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('PAGE EXC:', String(e.stack || e).slice(0, 1200))); p.on('console', m => { if (m.type() === 'error') console.log('PAGE ERR:', m.text().slice(0, 600)); });
  await p.goto('file://' + path.join(__dirname, process.argv[2])); const rd = await p.evaluate(() => window.ready); console.log('ready', JSON.stringify(rd));
  const sh = await p.evaluate(() => SH.map(s => ({ a: +s.a.toFixed(3), b: +s.b.toFixed(3), tr: s.tr ? s.tr.tr : null, d: s.tr ? s.tr.d : 0 }))); fs.writeFileSync(process.argv[3], JSON.stringify(sh)); console.log(sh.length, 'shots'); await b.close(); })();
