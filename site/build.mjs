// Builds the website from this repo: copies the app to dist/ and packs every note and code file into dist/vault.json.
// Vercel runs it on every push (build command: node site/build.mjs, output: dist).
import fs from 'fs';
import path from 'path';

const ROOT = process.cwd(), OUT = path.join(ROOT, 'dist');
const SKIP = new Set(['.git', '.github', '.vercel', '.obsidian', '.trash', 'node_modules', 'dist', 'site']);
const NOTE = /\.(md|markdown)$/i, CODE = /\.(js|mjs|cjs|ts|tsx|jsx|py|sh|lua|luau|css|html|json|ya?ml|toml|sql)$/i;
// nicer titles for notes whose file names are slugs
const TITLES = {"pc-upgrade-game": "$1 PC vs $1,000,000 PC","claude-ai-roblox-game": "Claude AI game","killua-godspeed-game": "Killua Godspeed game","luffy-gear-6-game": "Luffy Gear 6 game","blrapsnote": "blrapsNote","blrapsnote-roblox-game": "blrapsNote Roblox game","meta-glasses-game": "Meta glasses game","smart-glasses-game": "Smart glasses game","vyroclips-agency": "VyroClips agency","vyroclips": "VyroClips","school-ai": "School AI","vr-headset-game": "VR headset game","venom-roblox-game": "Venom Roblox game","kaneki-roblox-game": "Kaneki Roblox game","jojo-stand-game": "JoJo stand game","obsidian-vault": "Obsidian vault","clipper-ai-site": "Bloxclip AI site","clipper-ai": "Clipper AI","ai-bots-website": "AI bots website","god-of-war-game": "God of War game","aizen-game": "Aizen game","gojo-slash-game": "Gojo slash game","ippo-boxing-game": "Ippo boxing game","monkey-king-game": "Monkey King game","studbound-dino-rush": "Studbound: Dino Rush","space-planets-beam-game": "Space planets beam game"};

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.name.startsWith('.') && e.isDirectory() || SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name), rel = path.relative(ROOT, full).split(path.sep).join('/');
    if (e.isDirectory()) { walk(full); continue; }
    if (e.name.startsWith('.') || !(NOTE.test(e.name) || CODE.test(e.name))) continue;
    const size = fs.statSync(full).size;
    if (size > (NOTE.test(e.name) ? 800000 : /\.json$/i.test(e.name) ? 60000 : 300000)) continue;
    let text = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
    if (NOTE.test(e.name) && text.startsWith('---\n')) {
      const end = text.indexOf('\n---', 4);
      if (end > 0) {
        let head = text.slice(4, end); const stem = e.name.replace(NOTE, '');
        if (!/^title:/m.test(head) && TITLES[stem]) head += '\ntitle: ' + TITLES[stem];
        const niche = head.match(/^niche:\s*"?(.*?)"?$/m);
        if (!/^description:/m.test(head) && niche) head += '\ndescription: Niche: ' + niche[1];
        text = '---\n' + head + text.slice(end);
      }
    }
    files.push({path: rel, text});
  }
})(ROOT);

fs.mkdirSync(OUT, {recursive: true});
for (const f of ['index.html', 'app.js', 'scenes.js']) fs.copyFileSync(path.join(ROOT, 'site', f), path.join(OUT, f));
const commit = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
fs.writeFileSync(path.join(OUT, 'vault.json'), JSON.stringify({name: "Kyle's vault", built: new Date().toISOString(), commit, files}));
console.log('vault.json:', files.length, 'files,', files.filter(f => NOTE.test(f.path)).length, 'notes');
