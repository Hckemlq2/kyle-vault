// node evalpage.js page.html "<js expression>"
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [page, expr] = process.argv.slice(2); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('PAGE EXC:', String(e.stack || e).slice(0, 800))); p.on('console', m => { if (m.type() === 'error' || m.type() === 'log') console.log('PAGE:', m.text().slice(0, 800)); });
  await p.goto('file://' + path.resolve(page)); await p.evaluate(() => window.ready); const r = await p.evaluate(e => { try { return JSON.stringify(eval(e)); } catch (x) { return 'ERR ' + (x.stack || x); } }, expr); console.log(r); await b.close(); })();
