// node dbgshot.js page.html out.jpg T "<js to run before renderFrame>"
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [page, out, t, pre] = process.argv.slice(2); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('PAGE EXC:', String(e.stack || e).slice(0, 800))); p.on('console', m => console.log('PAGE:', m.text().slice(0, 400)));
  await p.goto('file://' + path.resolve(page)); await p.evaluate(() => window.ready); const r = await p.evaluate(([pre, t]) => { try { eval(pre); renderFrame(+t); return 'ok'; } catch (x) { return 'ERR ' + (x.stack || x); } }, [pre || '', t]); console.log(r);
  await p.screenshot({ path: out, type: 'jpeg', quality: 88 }); await b.close(); })();
