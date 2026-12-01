/* Kyle's Vault: the notes in this repo as a living scene, with a glass interface. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, COARSE = matchMedia('(pointer: coarse)').matches;
const phone = () => innerWidth <= 760;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const store = {get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }};
const NOTE_EXT = /\.(md|markdown)$/i, CODE_EXT = /\.(js|mjs|cjs|ts|tsx|jsx|py|sh|lua|luau|css|html|json|ya?ml|toml|sql)$/i;

/* ---------------- icons ---------------- */
const IC = {
  spiral: '<path d="M12 12m-1.6 0a1.6 1.6 0 1 0 3.2 0a4.2 4.2 0 1 0-8.4 0a6.8 6.8 0 1 0 13.6 0a9.4 9.4 0 1 0-18.8 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', folder: '<path d="M3 6.5h6.5l2 2H21V19H3z"/>', sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  target: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>', reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/>',
  chev: '<path d="m9 6 6 6-6 6"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', back: '<path d="m15 18-6-6 6-6"/>', more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>', plus: '<path d="M12 5v14M5 12h14"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>', pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  galaxy: '<path d="M12 12m-1.5 0a1.5 1.5 0 1 0 3 0a4 4 0 1 0-8 0a6.5 6.5 0 1 0 13 0a9 9 0 1 0-18 0"/>',
  blackhole: '<circle cx="12" cy="12" r="3.6" fill="currentColor"/><ellipse cx="12" cy="12.5" rx="10" ry="3.4"/><path d="M5.2 9.6a7.2 7.2 0 0 1 13.6 0"/>',
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  brain: '<path d="M9.5 3A2.5 2.5 0 0 0 7 5.5v.3A3 3 0 0 0 4.5 11a3 3 0 0 0 1 5.3A3 3 0 0 0 9.5 21 2.5 2.5 0 0 0 12 18.5v-13A2.5 2.5 0 0 0 9.5 3zM14.5 3A2.5 2.5 0 0 1 17 5.5v.3a3 3 0 0 1 2.5 5.2 3 3 0 0 1-1 5.3 3 3 0 0 1-4 4.7 2.5 2.5 0 0 1-2.5-2.5"/>',
  body: '<circle cx="12" cy="4.3" r="2.3"/><path d="M12 6.8v7.4M7.5 9.5 12 8l4.5 1.5M9.4 21.5l2.6-7.3 2.6 7.3"/><path d="M11 11.2c.3-.6 1.7-.6 2 0 .3.6-1 1.4-1 1.4s-1.3-.8-1-1.4z" fill="currentColor"/>',
  graph: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="9" cy="18" r="2.2"/><path d="M8.2 6.4 15.8 7.6M7 8.1l1.4 7.8"/>'
};
const ic = (n, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';
function paintIcons(root = document) { $$('[data-ic]', root).forEach(e => { if (!e.dataset.icd) { e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic, e.classList.contains('mark') ? 18 : 16)); e.dataset.icd = 1; } }); }
let toastT = 0;
function toast(t, ms = 2800) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, ms); }

/* ---------------- looks ---------------- */
const THEMES = {
  milky: {name: 'Milky Way', bg: '#02030a', core: '#ffe3b3', arm: '#a8c8ff', arm2: '#5a78ff', neb: '#ff6fae', note: '#ffffff', link: '#b5ccff'},
  mono: {name: 'Mono', bg: '#000000', core: '#ffffff', arm: '#d9dce3', arm2: '#8f95a1', neb: '#a3a9b5', note: '#ffffff', link: '#ffffff'},
  nebula: {name: 'Nebula', bg: '#05020c', core: '#ffd6f3', arm: '#b98cff', arm2: '#5b2cff', neb: '#ff4fd8', note: '#fff1ff', link: '#dcb2ff'},
  aurora: {name: 'Aurora', bg: '#010608', core: '#eafff6', arm: '#63ffcf', arm2: '#0096ff', neb: '#2bff9c', note: '#efffff', link: '#94ffe4'},
  ember: {name: 'Ember', bg: '#070302', core: '#fff0c4', arm: '#ffae63', arm2: '#ff4a2b', neb: '#ff7b3a', note: '#fff5ea', link: '#ffc591'},
  ice: {name: 'Ice', bg: '#01040a', core: '#f4fbff', arm: '#c5ecff', arm2: '#6cb4ff', neb: '#7cd3ff', note: '#ffffff', link: '#cdeeff'},
  horizon: {name: 'Event horizon', bg: '#000000', core: '#fff4dc', arm: '#ffb547', arm2: '#ff4a1c', neb: '#ff7b2e', note: '#ffffff', link: '#ffd29a'},
  solar: {name: 'Solar', bg: '#030100', core: '#fff6dd', arm: '#ffb13b', arm2: '#ff5a1f', neb: '#ff2e1f', note: '#fff2e0', link: '#ffcf8f'},
  neural: {name: 'Neural', bg: '#04020a', core: '#ffe0f4', arm: '#c77dff', arm2: '#4cc9f0', neb: '#f72585', note: '#ffffff', link: '#e0aaff'},
  anatomy: {name: 'Anatomy', bg: '#020104', core: '#ff6b8b', arm: '#ff3b5c', arm2: '#4d7dff', neb: '#ff8fab', note: '#ffffff', link: '#ffb3c4'}
};
const SCENES = [
  ['galaxy', 'Galaxy', 'milky', 'radial-gradient(circle,#ffe3b3 0 8%,#a8c8ff 24%,#5a78ff 46%,#02030a 74%)'],
  ['blackhole', 'Black hole', 'horizon', 'radial-gradient(circle,#000 0 20%,#fff4dc 24%,#ffb547 31%,#ff4a1c 44%,#000 70%)'],
  ['sun', 'Sun', 'solar', 'radial-gradient(circle,#fff6dd 0 16%,#ffb13b 30%,#ff5a1f 38%,rgba(255,90,31,.25) 52%,#030100 72%)'],
  ['brain', 'Brain', 'neural', 'radial-gradient(ellipse 48% 38% at 50% 52%,#ffe0f4 0,#c77dff 45%,#4cc9f0 78%,#04020a 100%)'],
  ['body', 'Body', 'anatomy', 'radial-gradient(ellipse 14% 44% at 50% 52%,#ff6b8b 0,#ff3b5c 45%,#4d7dff 80%,#020104 100%)']
];
const COLS = [['core', 'Core'], ['arm', 'Inner'], ['arm2', 'Outer'], ['neb', 'Glow'], ['note', 'Notes'], ['link', 'Links']];
const gDef = () => Object.assign({scene: 'galaxy', theme: 'milky', arms: 3, twist: 1, stars: 1, nebula: 1, glow: 1, sky: 1, spin: 1, twinkle: true}, THEMES.milky);
const MDEF = {link: 1, size: 1, rings: true, beads: true, labels: true, folders: false, code: true, mention: true, fps: false, fs: 15.5};
const G = Object.assign(gDef(), store.get('kv-look') || {}), M = Object.assign({}, MDEF, store.get('kv-map') || {});
const saveLook = () => { store.set('kv-look', G); store.set('kv-map', M); };
function applyAccent() { const r = document.documentElement.style; r.setProperty('--acc', G.arm); r.setProperty('--fs', M.fs + 'px'); document.body.style.background = G.bg; }

/* ---------------- markdown (escaped first, so note text never becomes markup) ---------------- */
let D = {nodes: [], links: [], home: null, order: [], back: {}, neigh: {}}, byId = {}, byPath = {}, LK = {};
const resolvePath = t => { t = String(t).trim().toLowerCase().replace(NOTE_EXT, ''); const id = LK[t] || LK[t.split('/').pop()]; return id ? byId[id].p : null; };
function inline(s) {
  const keep = [], hold = h => '\u0001' + (keep.push(h) - 1) + '\u0002';
  s = s.replace(/`([^`]+)`/g, (m, c) => hold('<code>' + esc(c) + '</code>'));
  s = s.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, t, a) => { const p = resolvePath(t), label = esc(a || (p ? byPath[p].t : t)); return hold(p ? '<a class="wl" href="#' + byPath[p].id + '" data-path="' + esc(p) + '">' + label + '</a>' : '<span class="dead">' + label + '</span>'); });
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => hold('<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + '</a>'));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+\.md)\)/g, (m, t, u) => { const p = resolvePath(decodeURIComponent(u)); return hold(p ? '<a class="wl" href="#' + byPath[p].id + '" data-path="' + esc(p) + '">' + esc(t) + '</a>' : esc(t)); });
  s = s.replace(/https?:\/\/[^\s<>()"']+[^\s<>()"'.,;:!?]/g, u => hold('<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + '</a>'));
  s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>').replace(/==([^=]+)==/g, '<mark>$1</mark>');
  return s.replace(/ {2,}\n/g, '<br>').replace(/\n/g, ' ').replace(/\u0001(\d+)\u0002/g, (m, i) => keep[+i]);
}
function md(src) {
  const lines = src.split('\n'), out = []; let i = 0, para = [], list = null;
  const flushP = () => { if (para.length) { out.push('<p>' + inline(para.join('\n')) + '</p>'); para = []; } };
  const flushL = () => { if (list) { out.push('<' + list.t + '>' + list.items.join('') + '</' + list.t + '>'); list = null; } };
  while (i < lines.length) {
    const ln = lines[i]; let m;
    if (/^\s*```/.test(ln)) { flushP(); flushL(); const buf = []; i++; while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]); i++; out.push('<div class="pre"><pre><code>' + esc(buf.join('\n')) + '</code></pre></div>'); continue; }
    if ((m = ln.match(/^(#{1,6})\s+(.*)$/))) { flushP(); flushL(); const lv = Math.min(m[1].length + 1, 5); out.push('<h' + lv + '>' + inline(m[2]) + '</h' + lv + '>'); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(ln) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      flushP(); flushL(); const row = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()); const head = row(ln); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(row(lines[i++]));
      out.push('<div class="tbl"><table><thead><tr>' + head.map(x => '<th>' + inline(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'); continue;
    }
    if ((m = ln.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/))) { flushP(); const t = /\d/.test(m[2]) ? 'ol' : 'ul'; if (!list || list.t !== t) { flushL(); list = {t, items: []}; } const ind = Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2)); list.items.push('<li' + (ind ? ' style="margin-left:' + (ind * 1.1) + 'em"' : '') + '>' + inline(m[3].replace(/^\[ \]\s/, '☐ ').replace(/^\[x\]\s/i, '☑ ')) + '</li>'); i++; continue; }
    if (list && /^\s{2,}\S/.test(ln)) { const k = list.items.length - 1; list.items[k] = list.items[k].replace(/<\/li>$/, ' ' + inline(ln.trim()) + '</li>'); i++; continue; }
    if ((m = ln.match(/^>\s?(.*)$/))) { flushP(); flushL(); out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); i++; continue; }
    if (/^\s*(---|\*\*\*)\s*$/.test(ln)) { flushP(); flushL(); out.push('<hr>'); i++; continue; }
    if (!ln.trim()) { flushP(); flushL(); i++; continue; }
    flushL(); para.push(ln); i++;
  }
  flushP(); flushL(); return out.join('\n');
}
const stripFM = t => t.replace(/^---\n[\s\S]*?\n---\n?/, '');
function bodySrc(n) { let s = stripFM(n.c).replace(/^\s+/, ''); const h = s.match(/^#\s+(.+)\n/); if (h && h[1].trim().toLowerCase() === n.t.toLowerCase()) s = s.slice(h[0].length); return s; }
const clean = s => s.trim().replace(/^["']|["']$/g, '');
function fmEntries(t) {
  const m = t.match(/^---\n([\s\S]*?)\n---/); if (!m) return []; const out = []; let cur = null;
  for (const line of m[1].split('\n')) {
    const li = line.match(/^\s*-\s+(.*)$/); if (li && cur) { if (!Array.isArray(cur[1])) cur[1] = []; cur[1].push(clean(li[1])); continue; }
    const i = line.indexOf(':'); if (i < 1) continue; const k = line.slice(0, i).trim(); let v = line.slice(i + 1).trim();
    v = /^\[.*\]$/.test(v) ? v.slice(1, -1).split(',').map(clean).filter(Boolean) : clean(v); cur = [k, v]; out.push(cur);
  }
  return out;
}
const plainLine = s => s.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).replace(/[*`]/g, '').replace(/^\s*[-*+]\s+/, '').trim();

/* ---------------- notes -> graph ---------------- */
function buildGraph(files) {
  const nodes = [], used = new Set();
  for (const f of files) {
    const isMd = NOTE_EXT.test(f.path), parts = f.path.split('/'), fname = parts[parts.length - 1], dirs = parts.slice(0, -1);
    const stem = isMd ? fname.replace(NOTE_EXT, '') : fname, r = !dirs.length ? 'Core' : (!isMd && dirs.length >= 2 ? dirs[0] + '/' + dirs[1] : dirs[0]);
    const F = isMd ? Object.fromEntries(fmEntries(f.text)) : {}, al = Array.isArray(F.aliases) ? F.aliases : F.aliases ? [F.aliases] : [];
    let t = typeof F.title === 'string' && F.title ? F.title : stem;
    if (isMd && !F.title && /^[a-z0-9-]+$/.test(stem)) t = (al[0] && /[A-Z]/.test(al[0])) ? al[0] : stem.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase());
    let id = slug(f.path.replace(NOTE_EXT, '')) || 'note'; while (used.has(id)) id += '-x'; used.add(id);
    nodes.push({id, t, stem, r, k: isMd ? 'md' : 'code', d: isMd ? (typeof F.description === 'string' ? F.description : '') : 'Code file, ' + f.text.split('\n').length + ' lines', al, p: f.path, c: f.text, outs: []});
  }
  let home = nodes.find(n => n.r === 'Core' && n.k === 'md' && /^(home|index|readme|read me|start here)$/i.test(n.stem));
  if (!home && nodes.length) {
    const groups = {}; nodes.filter(n => n.k === 'md').forEach(n => (groups[n.r] = groups[n.r] || []).push(n));
    let c = '# Home\n\nThis page is made automatically. Add a note called Home to write your own.\n';
    for (const r of Object.keys(groups).sort()) c += '\n## ' + (r === 'Core' ? 'Notes' : r) + '\n' + groups[r].map(n => '- [[' + n.stem + ']]').join('\n') + '\n';
    let id = 'home'; while (used.has(id)) id += '-x';
    home = {id, t: 'Home', stem: 'home', r: 'Core', k: 'md', d: 'Made automatically: every note in the vault.', al: [], p: 'Home (made automatically).md', c, outs: [], virtual: true}; nodes.unshift(home);
  }
  const lk = {};
  for (const n of nodes) if (n.k === 'md') for (const k of [n.stem.toLowerCase(), n.t.toLowerCase(), n.p.replace(NOTE_EXT, '').toLowerCase(), ...n.al.map(a => a.toLowerCase())]) if (!lk[k]) lk[k] = n.id;
  const links = new Map(), back = {};
  const add = (a, b, t) => { if (a === b) return; const k = a < b ? a + '|' + b : b + '|' + a; const o = links.get(k); if (!o || (t === 'link' && o !== 'link')) links.set(k, t); };
  const res = t => { t = t.trim().toLowerCase().replace(NOTE_EXT, ''); return lk[t] || lk[t.split('/').pop()] || null; };
  for (const n of nodes) if (n.k === 'md') {
    const body = n.c.replace(/```[\s\S]*?```/g, ''), seen = new Set();
    for (const m of body.matchAll(/\[\[([^\]|#]+)/g)) { const t = res(m[1]); const key = t || m[1].trim(); if (seen.has(key)) continue; seen.add(key); n.outs.push({to: t, name: m[1].trim()}); if (t) { add(n.id, t, 'link'); (back[t] = back[t] || new Set()).add(n.id); } }
    for (const m of body.matchAll(/\]\(([^)\s]+\.md)\)/g)) { const t = res(decodeURIComponent(m[1])); if (t && !seen.has(t)) { seen.add(t); n.outs.push({to: t, name: m[1]}); add(n.id, t, 'link'); (back[t] = back[t] || new Set()).add(n.id); } }
  }
  const mdN = nodes.filter(n => n.k === 'md' && n.r !== 'Core');
  if (mdN.length <= 450) {
    const names = [], reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const n of mdN) for (const nm of new Set([n.t, ...n.al])) if (nm.length >= 8 && (/\s/.test(nm) || !/^[a-z0-9-]+$/.test(nm))) names.push([nm.toLowerCase(), new RegExp('(^|[^\\w-])' + reEsc(nm) + '(?![\\w-])', 'i'), n.id]);
    for (const n of mdN) { const low = n.c.toLowerCase(); for (const [nm, rx, id] of names) if (id !== n.id && low.includes(nm) && rx.test(n.c)) add(n.id, id, 'mention'); }
  }
  const code = nodes.filter(n => n.k === 'code');
  if (code.length && code.length <= 400) {
    const count = {}; code.forEach(c => count[c.stem] = (count[c.stem] || 0) + 1);
    const rx = c => c.rx || (c.rx = new RegExp('(^|[^\\w.])' + c.stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\w)'));
    for (const a of code) for (const b of code) if (a !== b && a.r === b.r && a.c.includes(b.stem) && rx(b).test(a.c)) add(a.id, b.id, 'code');
    for (const n of nodes) if (n.k === 'md') for (const b of code) if (count[b.stem] === 1 && n.c.includes(b.stem) && rx(b).test(n.c)) add(n.id, b.id, 'code');
    code.forEach(c => delete c.rx);
  }
  const cnt = {}; nodes.forEach(n => cnt[n.r] = (cnt[n.r] || 0) + 1);
  const isCode = r => nodes.every(n => n.r !== r || n.k === 'code');
  const order = ['Core', ...Object.keys(cnt).filter(r => r !== 'Core').sort((a, b) => (isCode(a) - isCode(b)) || cnt[a] - cnt[b] || a.localeCompare(b))];
  const L = [...links].map(([k, t]) => { const [a, b] = k.split('|'); return {a, b, t}; });
  const neigh = {}; L.forEach(l => { (neigh[l.a] = neigh[l.a] || new Map()).set(l.b, l.t); (neigh[l.b] = neigh[l.b] || new Map()).set(l.a, l.t); });
  return {nodes, links: L, home: home ? home.id : null, order: nodes.length ? order : [], lk, back, neigh};
}

/* ---------------- storage ---------------- */
function idb() { return new Promise((res, rej) => { const r = indexedDB.open('kyle-vault', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function dbGet(k) { try { const d = await idb(); return await new Promise((res, rej) => { const t = d.transaction('kv').objectStore('kv').get(k); t.onsuccess = () => res(t.result || null); t.onerror = () => rej(t.error); }); } catch (e) { return null; } }
async function dbSet(k, v) { try { const d = await idb(); await new Promise((res, rej) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); return true; } catch (e) { return false; } }
async function dbDel(k) { try { const d = await idb(); await new Promise((res, rej) => { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').delete(k); t.oncomplete = res; t.onerror = () => rej(t.error); }); return true; } catch (e) { return false; } }
let REPO = null, OVER = {changed: {}, deleted: []}, IMP = null, MODE = 'repo', VAULT = {name: "Kyle's vault", files: []};
function compose() {
  if (MODE === 'imported' && IMP) { VAULT = {name: IMP.name, files: IMP.files}; return; }
  const del = new Set(OVER.deleted), map = new Map();
  (REPO ? REPO.files : []).forEach(f => { if (!del.has(f.path)) map.set(f.path, f.text); });
  for (const [p, t] of Object.entries(OVER.changed)) map.set(p, t);
  VAULT = {name: REPO ? REPO.name : "Kyle's vault", files: [...map].map(([path, text]) => ({path, text})).sort((a, b) => a.path.localeCompare(b.path))};
}
const localCount = () => MODE === 'imported' ? 0 : Object.keys(OVER.changed).length + OVER.deleted.length;
async function saveOver() { if (!(await dbSet('overlay-v1', OVER))) toast("Couldn't save in this browser. Download your vault so you don't lose changes."); }
function writeNote(path, text) {
  if (MODE === 'imported') { const f = IMP.files.find(x => x.path === path); if (f) f.text = text; else IMP.files.push({path, text}); dbSet('imported-v1', IMP); }
  else { const o = REPO && REPO.files.find(x => x.path === path); if (o && o.text === text) delete OVER.changed[path]; else OVER.changed[path] = text; OVER.deleted = OVER.deleted.filter(p => p !== path); saveOver(); }
}
function removeNote(path) {
  if (MODE === 'imported') { IMP.files = IMP.files.filter(x => x.path !== path); dbSet('imported-v1', IMP); }
  else { delete OVER.changed[path]; if (REPO && REPO.files.some(x => x.path === path) && !OVER.deleted.includes(path)) OVER.deleted.push(path); saveOver(); }
}

/* ---------------- zip, download, copy ---------------- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u) { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files, folder) {
  const te = new TextEncoder(), parts = [], central = []; let off = 0;
  for (const f of files) {
    const name = te.encode((folder ? folder + '/' : '') + f.path), data = te.encode(f.text), crc = crc32(data), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(h, name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    central.push(c, name); off += 30 + name.length + data.length;
  }
  const size = central.reduce((s, x) => s + x.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, e], {type: 'application/zip'});
}
function keepPath(p) { const s = p.split('/'); if (s.some(x => !x || x.startsWith('.') || x === 'node_modules' || x === '__MACOSX')) return false; return NOTE_EXT.test(p) || CODE_EXT.test(p); }
function sizeOk(p, size) { return NOTE_EXT.test(p) ? size <= 800000 : /\.json$/i.test(p) ? size <= 60000 : size <= 300000; }
async function readZip(buf) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf), td = new TextDecoder(); let e = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('That file is not a .zip.');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const ents = [];
  for (let k = 0; k < n && k < 8000; k++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), usize = dv.getUint32(p + 24, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lho = dv.getUint32(p + 42, true);
    const path = td.decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
    if (path.endsWith('/') || !keepPath(path) || !sizeOk(path, usize) || (method !== 0 && method !== 8)) continue;
    const ln = dv.getUint16(lho + 26, true), lx = dv.getUint16(lho + 28, true); ents.push({path, method, data: u8.subarray(lho + 30 + ln + lx, lho + 30 + ln + lx + csize)});
  }
  if (ents.some(x => x.method === 8) && typeof DecompressionStream === 'undefined') throw new Error("This browser can't open .zip files. Unzip it and choose the folder instead.");
  const inflate = async data => { const ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter(); w.write(data).catch(() => {}); w.close().catch(() => {}); const rd = ds.readable.getReader(), ch = []; let len = 0; for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); len += value.length; } const o = new Uint8Array(len); let q = 0; for (const c of ch) { o.set(c, q); q += c.length; } return o; };
  return Promise.all(ents.map(async x => ({path: x.path, text: td.decode(x.method === 8 ? await inflate(x.data) : x.data)})));
}
async function download(blob, name) {
  if (window.claude && window.claude.use) { try { const d = await window.claude.use('downloads'); if (d) { await d.save({filename: name, data: blob}); return; } } catch (e) { toast("The download didn't start. Try again from the website."); return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) {} try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; } }

/* ---------------- open another vault from this device ---------------- */
function normalize(list, name) {
  list = list.filter(f => keepPath(f.path)).map(f => ({path: f.path.replace(/\\/g, '/'), text: f.text.replace(/\r\n/g, '\n')}));
  const tops = new Set(list.map(f => f.path.split('/')[0]));
  if (tops.size === 1 && list.every(f => f.path.includes('/'))) { name = [...tops][0]; list = list.map(f => ({path: f.path.slice(name.length + 1), text: f.text})); }
  return {name: name || 'Opened vault', files: list.sort((a, b) => a.path.localeCompare(b.path)).slice(0, 5000)};
}
async function filesToVault(items, name) { const out = []; for (const {path, file} of items) { if (!keepPath(path) || !sizeOk(path, file.size)) continue; try { out.push({path, text: await file.text()}); } catch (e) {} } return normalize(out, name); }
async function takeVault(v) {
  if (!v.files.some(f => NOTE_EXT.test(f.path))) { toast('No .md notes found there.'); return; }
  if (!(await confirmBox('Open "' + v.name + '" from this device?', 'Your own vault stays as it is. Switch back any time in Vault.', 'Open'))) return;
  IMP = v; await dbSet('imported-v1', IMP); MODE = 'imported'; store.set('kv-mode', MODE); closeNote(); drawer(null); refresh({resetView: true}); toast('Opened "' + v.name + '"');
}
$('#fDir').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) takeVault(await filesToVault(fs.map(f => ({path: f.webkitRelativePath || f.name, file: f})), 'Opened vault')); });
$('#fMd').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) takeVault(await filesToVault(fs.map(f => ({path: f.name, file: f})), 'Opened notes')); });
$('#fZip').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) openZip(f); });
async function openZip(f) { toast('Opening ' + f.name + '…'); if (ENG) ENG.setActive(false); try { takeVault(normalize(await readZip(await f.arrayBuffer()), f.name.replace(/\.zip$/i, ''))); } catch (er) { toast(er.message || "Couldn't open that .zip."); } finally { if (ENG) ENG.setActive(!document.hidden); } }
let dragN = 0;
addEventListener('dragenter', e => { if ([...(e.dataTransfer?.types || [])].includes('Files')) { dragN++; $('#drop').hidden = false; } });
addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('#drop').hidden = true; } });
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', async e => {
  e.preventDefault(); dragN = 0; $('#drop').hidden = true; const dt = e.dataTransfer; if (!dt) return;
  const entries = [...dt.items || []].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean), files = [...dt.files];
  if (files.length === 1 && /\.zip$/i.test(files[0].name)) return openZip(files[0]);
  const out = [];
  const walk = async (en, base) => { if (out.length > 6000) return; if (en.isFile) { const f = await new Promise((res, rej) => en.file(res, rej)); out.push({path: base + f.name, file: f}); } else if (en.isDirectory) { const r = en.createReader(); let b; do { b = await new Promise((res, rej) => r.readEntries(res, rej)); for (const x of b) await walk(x, base + en.name + '/'); } while (b.length); } };
  try { if (entries.length) for (const en of entries) await walk(en, ''); else files.forEach(f => out.push({path: f.name, file: f})); if (out.length) takeVault(await filesToVault(out, entries.length === 1 && entries[0].isDirectory ? entries[0].name : 'Opened vault')); }
  catch (er) { toast("Couldn't read that. Try Vault → More → Folder."); }
});

/* ---------------- the scene ---------------- */
let ENG = null; const GS = {hover: null, sel: null, focus: false, filter: null};
let pvTimer = 0;
function showPreview(n, x, y) { const el = $('#preview'); el.innerHTML = '<h2>' + esc(n.t) + '</h2>' + (n.d ? '<p class="desc">' + esc(n.d) + '</p>' : '') + (n.k === 'md' ? '<div class="md">' + md(bodySrc(n).slice(0, 1200)) + '</div>' : '<div class="pre"><pre><code>' + esc(n.c.slice(0, 700)) + '</code></pre></div>'); el.hidden = false; const h = Math.min(330, el.offsetHeight); el.style.left = Math.min(innerWidth - 390, x + 18) + 'px'; el.style.top = Math.max(10, Math.min(innerHeight - h - 10, y + 18)) + 'px'; }
function hidePreview() { clearTimeout(pvTimer); $('#preview').hidden = true; }
const rectOf = el => { if (!el || el.hidden) return null; const r = el.getBoundingClientRect(); return r.width ? [(r.left + r.right) / 2, (r.top + r.bottom) / 2, r.width / 2, r.height / 2] : null; };
function initEngine() {
  if (!window.VaultGL) return;
  ENG = window.VaultGL($('#stage'), {
    labelOf: name => name === 'Core' ? 'Home' : name.split('/').pop(),
    countOf: g => { const k = g.nodes.filter(n => !n.virtual).length; return g.name === 'Core' ? 'start here' : k + (g.code ? (k === 1 ? ' file' : ' files') : (k === 1 ? ' note' : ' notes')); },
    avoid: () => ['#tl .brand', '#tl .qwrap', '#results', '#tr', '#dock', '#reader', '#vaultPanel', '#custPanel'].map(s => rectOf($(s))).filter(Boolean),
    onHover: (id, x, y) => { clearTimeout(pvTimer); if (!id || COARSE) { $('#preview').hidden = true; return; } pvTimer = setTimeout(() => byId[id] && showPreview(byId[id], x, y), 380); },
    onClick: id => { hidePreview(); if (id) openNote(byId[id].p); else if (SEL && !EDITING) closeNote(); },
    onFps: f => { if (M.fps) { $('#fps').hidden = false; $('#fps').textContent = f + ' fps'; } }
  });
  if (!ENG.ok) { ENG = null; $('#msg').hidden = false; $('#msg').textContent = "This browser can't show the 3D scene. Search and the notes still work."; return; }
  ENG.setMap(M); ENG.setLook(G, false); $('#msg').hidden = true;
}
function clearArea() {
  const r = $('#reader');
  if (r.hidden) return {x0: 0, x1: innerWidth, y0: 0, y1: innerHeight, cx: innerWidth / 2, cy: innerHeight / 2};
  const b = r.getBoundingClientRect();
  if (b.top > innerHeight * .2) { const y1 = Math.max(150, b.top - 10); return {x0: 20, x1: innerWidth - 20, y0: 130, y1, cx: innerWidth / 2, cy: (130 + y1) / 2}; }
  const x1 = Math.max(180, b.left - 10); return {x0: 20, x1, y0: 110, y1: innerHeight - 80, cx: x1 / 2, cy: innerHeight / 2};
}
function setFocus(on) { if (!ENG) return; if (on && !GS.sel) { toast('Open a note first, then press Focus.'); return; } GS.focus = on; ENG.setState(GS); $('#focusBtn').setAttribute('aria-pressed', String(on)); if (on) { const a = clearArea(); ENG.flyToAt(GS.sel, a.cx, a.cy); } }
$('#focusBtn').addEventListener('click', () => setFocus(!GS.focus));
$('#resetBtn').addEventListener('click', () => { if (!ENG) return; GS.focus = false; ENG.setState(GS); $('#focusBtn').setAttribute('aria-pressed', 'false'); ENG.reset(); });
function stats() {
  const mdc = D.nodes.filter(n => n.k === 'md' && !n.virtual).length, cf = D.nodes.filter(n => n.k === 'code').length;
  const vis = D.links.filter(l => { const a = byId[l.a], b = byId[l.b]; return (M.code || (a.k !== 'code' && b.k !== 'code')) && (M.mention || l.t !== 'mention'); }).length;
  const lc = localCount();
  $('#bl').textContent = (MODE === 'imported' ? VAULT.name : 'Kyle\'s vault') + ' · ' + mdc + ' notes' + (cf && M.code ? ' · ' + cf + ' code files' : '') + ' · ' + vis.toLocaleString() + ' links' + (lc ? ' · ' + lc + ' local change' + (lc === 1 ? '' : 's') : '');
  $('#brandName').textContent = MODE === 'imported' ? VAULT.name : "Kyle's vault";
}
$('#br').textContent = COARSE ? '' : 'Drag to spin · right drag to move · scroll to zoom · hover to preview · click to open';

/* ---------------- scene dock ---------------- */
function renderDock() { $('#dock').innerHTML = SCENES.map(([k, name]) => '<button type="button" class="dk' + (G.scene === k ? ' on' : '') + '" data-scene="' + k + '" aria-pressed="' + (G.scene === k) + '" title="' + name + '">' + ic(k, 17) + '<span class="lbl">' + name + '</span></button>').join(''); }
function setScene(k) { const def = SCENES.find(x => x[0] === k); if (!def) return; G.scene = k; Object.assign(G, THEMES[def[2]], {theme: def[2]}); GS.focus = false; $('#focusBtn').setAttribute('aria-pressed', 'false'); lookChanged(true); renderDock(); if (!$('#custPanel').hidden) buildCust(); }
$('#dock').addEventListener('click', e => { const b = e.target.closest('[data-scene]'); if (b) setScene(b.dataset.scene); });

/* ---------------- reader ---------------- */
let SEL = null, EDITING = false, HIST = [];
const reader = $('#reader');
function crumbOf(n) { return n.k === 'code' ? 'Code · ' + n.p.split('/').slice(0, -1).join(' / ') : n.virtual ? 'Made automatically' : n.p.split('/').slice(0, -1).join(' / ') || VAULT.name; }
function openNote(path, opt = {}) {
  const n = byPath[path]; if (!n) return;
  if (SEL !== path && !opt.noHist) { HIST.push(path); if (HIST.length > 50) HIST.shift(); }
  SEL = path; EDITING = !!opt.edit; GS.sel = n.id; GS.hover = null; if (ENG) ENG.setState(GS);
  drawer(null); $('#results').hidden = true; hidePreview();
  renderReader(); reader.scrollTop = 0;
  try { history.replaceState(null, '', '#' + n.id); } catch (e) {}
  if (ENG) { const a = clearArea(); if (opt.fly || GS.focus) ENG.flyToAt(n.id, a.cx, a.cy); else ENG.reveal(n.id, a); }
  markTree();
}
function renderReader() {
  const n = byPath[SEL]; if (!n) { closeNote(); return; }
  const canEdit = n.k === 'md' && !n.virtual, p = [];
  p.push('<div class="rhead">' + (HIST.length > 1 ? '<button class="x" type="button" data-r="back" aria-label="Back">' + ic('back') + '</button>' : '') + '<div class="crumb">' + esc(crumbOf(n)) + '</div>' +
    '<button class="pill sm" type="button" data-r="copy" title="Copy this note for an AI chat">Copy for AI</button>' + (canEdit && !EDITING ? '<button class="pill sm" type="button" data-r="edit">Edit</button>' : '') +
    '<button class="x" type="button" data-r="more" aria-label="More">' + ic('more') + '</button><button class="x" type="button" data-r="close" aria-label="Close note">' + ic('x') + '</button></div>');
  p.push('<h1>' + esc(n.t) + '</h1>');
  if (n.d) p.push('<p class="desc">' + esc(n.d) + '</p>');
  const aka = n.al.filter(a => a.toLowerCase() !== n.t.toLowerCase()); if (aka.length) p.push('<p class="aka">Also called: ' + esc(aka.join(', ')) + '</p>');
  if (EDITING) p.push('<textarea id="ed" spellcheck="true" aria-label="Note text"></textarea><div class="edbar"><button class="pill primary" type="button" data-r="save">Save</button><button class="pill" type="button" data-r="cancel">Cancel</button><button class="pill danger" type="button" data-r="delete">Delete note</button></div><p class="small">Markdown. Link notes with [[Note name]]. Keep the lines between --- at the top: the description there is what an AI reads first. Ctrl/Cmd+S saves.</p>');
  else {
    if (n.k === 'md') { const ents = fmEntries(n.c).filter(([k]) => !['description', 'aliases', 'title'].includes(k)); if (ents.length) p.push('<details class="props"><summary>Properties · ' + ents.length + '</summary>' + ents.map(([k, v]) => '<div class="prop"><span class="pk">' + esc(k) + '</span><span class="pv">' + (Array.isArray(v) ? v.map(x => '<span class="chip">' + esc(x) + '</span>').join('') : esc(v)) + '</span></div>').join('') + '</details>'); }
    p.push(n.k === 'md' ? '<div class="md">' + md(bodySrc(n)) + '</div>' : '<div class="md"><div class="pre"><pre><code>' + esc(n.c) + '</code></pre></div></div>');
  }
  const back = [...(D.back[n.id] || [])].map(id => byId[id]).filter(o => o && visible(o)).sort((a, b) => a.t.localeCompare(b.t));
  const outs = n.outs.filter(o => o.to && byId[o.to] && visible(byId[o.to])).map(o => byId[o.to]), unres = n.outs.filter(o => !o.to);
  const nb = [...(D.neigh[n.id] || new Map())], ment = nb.filter(([, t]) => t === 'mention' && M.mention).map(([id]) => byId[id]).filter(o => o && visible(o)), code = nb.filter(([, t]) => t === 'code').map(([id]) => byId[id]).filter(o => o && visible(o));
  const list = (title, arr, extra = '') => arr.length || extra ? '<h4>' + title + ' (' + (arr.length + (extra ? 1 : 0) * 0) + ')</h4><div class="list">' + arr.map(o => '<button class="cn" type="button" data-path="' + esc(o.p) + '" title="' + esc(o.p) + '">' + esc(o.t) + '</button>').join('') + extra + '</div>' : '';
  const conn = list('Linked from', back) + list('Links to', outs, unres.map(o => '<span class="cn un" title="Not created yet">' + esc(o.name) + '</span>').join('')) + list('Mentions', ment) + list(n.k === 'code' ? 'Uses or is used by' : 'Code', code);
  if (conn) p.push('<div class="conn">' + conn + '</div>');
  reader.innerHTML = p.join(''); reader.hidden = false; $('#app').classList.add('reading');
  if (EDITING) { const ed = $('#ed'); ed.value = n.c; ed.focus({preventScroll: true}); ed.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveEdit(); } }); }
}
const visible = n => !!n && (n.k !== 'code' || M.code);
function closeNote() { SEL = null; EDITING = false; HIST = []; reader.hidden = true; $('#app').classList.remove('reading'); GS.sel = null; GS.focus = false; $('#focusBtn').setAttribute('aria-pressed', 'false'); if (ENG) ENG.setState(GS); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} markTree(); }
async function saveEdit() { const ed = $('#ed'); if (!ed || !SEL) return; writeNote(SEL, ed.value); EDITING = false; refresh(); toast('Saved in this browser'); }
async function deleteNote() {
  const n = byPath[SEL]; if (!n || n.virtual || n.k !== 'md') return;
  if (!(await confirmBox('Delete "' + n.t + '"?', 'It is removed from this browser\'s copy of the vault. The GitHub copy stays until the change is pushed.', 'Delete', true))) return;
  removeNote(SEL); closeNote(); refresh(); toast('Deleted "' + n.t + '"');
}
reader.addEventListener('click', async e => {
  const r = e.target.closest('[data-r]');
  if (r) {
    const a = r.dataset.r;
    if (a === 'close') { if (EDITING && !(await confirmBox('Close without saving?', 'Your changes to this note will be lost.', 'Close'))) return; closeNote(); }
    else if (a === 'edit') { EDITING = true; renderReader(); }
    else if (a === 'save') saveEdit(); else if (a === 'cancel') { EDITING = false; renderReader(); } else if (a === 'delete') deleteNote();
    else if (a === 'copy') copyNote();
    else if (a === 'back') { HIST.pop(); const p = HIST[HIST.length - 1]; if (p) openNote(p, {noHist: true}); }
    else if (a === 'more') openMore(r);
    return;
  }
  const l = e.target.closest('[data-path]'); if (l) { e.preventDefault(); openNote(l.dataset.path); }
});
reader.addEventListener('mouseover', e => { const a = e.target.closest('a.wl'); if (!a || COARSE) return; clearTimeout(pvTimer); pvTimer = setTimeout(() => { const n = byPath[a.dataset.path], b = a.getBoundingClientRect(); if (n) showPreview(n, Math.max(10, b.left - 400), b.bottom); }, 450); });
reader.addEventListener('mouseout', e => { if (e.target.closest('a.wl')) hidePreview(); });
function copyNote() { const n = byPath[SEL]; if (!n) { toast('Open a note first.'); return; } copyText('# ' + n.t + '\n(from my vault: ' + n.p + ')\n\n' + n.c).then(ok => toast(ok ? 'Copied. Paste it into your AI chat.' : "Couldn't copy here.")); }
function memoryPack() {
  const notes = D.nodes.filter(n => n.k === 'md' && !n.virtual).sort((a, b) => a.p.localeCompare(b.p)), core = notes.filter(n => /^about( me)?$/i.test(n.r) || /^(profile|preferences)$/i.test(n.stem));
  let s = '# Memory pack: ' + VAULT.name + '\nRead this first. It lists every note in my vault with a one-line description. Ask me for any note you need by its path and I will paste it. Follow my preferences.\n\n## All notes\n' + notes.map(n => '- ' + n.p + (n.d ? ': ' + n.d : '')).join('\n') + '\n';
  for (const n of core) s += '\n## ' + n.p + '\n' + stripFM(n.c).trim() + '\n'; return s;
}
const copyPack = () => copyText(memoryPack()).then(ok => toast(ok ? 'Memory pack copied. Paste it into a new AI chat.' : "Couldn't copy here."));
const downloadVault = () => download(makeZip(VAULT.files, slug(VAULT.name) || 'vault'), (slug(VAULT.name) || 'vault') + '.zip');
function downloadChanges() { const files = Object.entries(OVER.changed).map(([path, text]) => ({path, text})); if (OVER.deleted.length) files.push({path: 'DELETED NOTES.txt', text: 'Delete these notes from the repo:\n' + OVER.deleted.join('\n') + '\n'}); if (!files.length) { toast('No local changes.'); return; } download(makeZip(files, 'vault-changes'), 'vault-changes.zip'); }
const randomNote = () => { const ns = D.nodes.filter(n => n.k === 'md' && !n.virtual); if (ns.length) openNote(ns[Math.floor(Math.random() * ns.length)].p, {fly: true}); };
function openMore(btn) {
  const n = byPath[SEL]; if (!n) return;
  const items = [['target', 'Focus on it in the scene', () => setFocus(true)], ['copy', 'Copy for AI', copyNote], ['download', 'Download this note', () => download(new Blob([n.c], {type: 'text/markdown'}), n.p.split('/').pop())], ['folder', 'Show in files', () => { drawer('vaultPanel'); revealInTree(n.p); }]];
  if (n.k === 'md' && !n.virtual) items.push(null, ['trash', 'Delete note', deleteNote, 'danger']);
  menu(btn, items);
}

/* ---------------- search ---------------- */
const q = $('#q'), results = $('#results'); let hits = [], cursor = -1;
function search() {
  const s = q.value.trim().toLowerCase(); results.innerHTML = ''; hits = [];
  if (!s) {
    GS.filter = null; if (ENG) ENG.setState(GS);
    for (const r of D.order) { const list = D.nodes.filter(n => n.r === r && n.k === 'md' && !n.virtual).sort((a, b) => a.t.localeCompare(b.t)); if (!list.length) continue; const h = document.createElement('h4'); h.textContent = r === 'Core' ? 'Start here' : r; results.append(h); list.forEach(n => addHit(n, '')); }
  } else {
    const sc = n => { const t = n.t.toLowerCase(); if (t.startsWith(s)) return 0; if (t.includes(s)) return 1; if (n.al.some(a => a.toLowerCase().includes(s))) return 2; if (n.p.toLowerCase().includes(s)) return 3; if (n.c.toLowerCase().includes(s)) return 4; return 9; };
    const found = D.nodes.filter(n => visible(n) && !n.virtual).map(n => [sc(n), n]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].t.localeCompare(b[1].t));
    found.slice(0, 60).forEach(([v, n]) => addHit(n, v === 4 ? 'mentions “' + q.value.trim() + '”' : ''));
    GS.filter = new Set(found.map(x => x[1].id)); if (ENG) ENG.setState(GS);
    if (!hits.length) { const d = document.createElement('div'); d.className = 'empty'; d.textContent = 'No notes match “' + q.value.trim() + '”. Try a shorter word.'; results.append(d); }
  }
  cursor = -1; results.hidden = false; drawer(null);
}
function addHit(n, extra) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'res'; b.setAttribute('role', 'option');
  const t = document.createElement('b'); t.textContent = n.t; const m = document.createElement('span'); m.textContent = (n.k === 'code' ? 'Code · ' : '') + (n.r === 'Core' ? 'Home' : n.r.split('/').pop()) + (extra ? ' · ' + extra : '');
  b.append(t, m); b.addEventListener('click', () => { openNote(n.p, {fly: true}); results.hidden = true; q.blur(); }); results.append(b); hits.push(b);
}
q.addEventListener('focus', search); q.addEventListener('input', search);
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!hits.length) return; cursor = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length; hits.forEach((h, i) => h.classList.toggle('on', i === cursor)); hits[cursor].scrollIntoView({block: 'nearest'}); }
  else if (e.key === 'Enter') { const h = hits[Math.max(0, cursor)]; if (h) h.click(); }
  else if (e.key === 'Escape') { q.value = ''; GS.filter = null; if (ENG) ENG.setState(GS); results.hidden = true; q.blur(); }
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('#tl')) results.hidden = true; });

/* ---------------- drawers ---------------- */
function drawer(which) {
  for (const [id, btn] of [['vaultPanel', 'vaultBtn'], ['custPanel', 'custBtn']]) { const on = id === which; $('#' + id).hidden = !on; $('#' + btn).setAttribute('aria-expanded', String(on)); $('#' + btn).classList.toggle('on', on); }
  if (which === 'vaultPanel') buildVault(); if (which === 'custPanel') buildCust(); if (which) results.hidden = true;
}
$('#vaultBtn').addEventListener('click', () => drawer($('#vaultPanel').hidden ? 'vaultPanel' : null));
$('#custBtn').addEventListener('click', () => drawer($('#custPanel').hidden ? 'custPanel' : null));
document.addEventListener('click', e => { if (e.target.closest('[data-close-drawer]')) drawer(null); });
const SECS = Object.assign({more: false, scene: true, look: true, shape: false, display: false, filters: false}, store.get('kv-secs') || {});
const sec = (key, title, inner) => '<div class="sec' + (SECS[key] ? ' open' : '') + '" data-sec="' + key + '"><button type="button">' + ic('chev', 13) + title + '</button><div>' + inner + '</div></div>';
document.addEventListener('click', e => { const s = e.target.closest('.sec>button'); if (!s) return; const box = s.parentElement; box.classList.toggle('open'); SECS[box.dataset.sec] = box.classList.contains('open'); store.set('kv-secs', SECS); });

/* vault drawer: files and actions */
const OPEN = new Set(store.get('kv-open') || []);
function buildVault() {
  const lc = localCount(), mdc = D.nodes.filter(n => n.k === 'md' && !n.virtual).length, built = REPO && REPO.built ? new Date(REPO.built) : null;
  let h = '<div class="dh"><h3>' + esc(MODE === 'imported' ? VAULT.name : "Kyle's vault") + '</h3><button class="x" type="button" data-close-drawer aria-label="Close">' + ic('x') + '</button></div>';
  h += '<p class="small">' + (MODE === 'imported' ? 'Opened from this device. Your own vault is unchanged.' : mdc + ' notes from GitHub' + (REPO && REPO.commit ? ' (' + esc(REPO.commit) + ')' : '') + (built ? ', updated ' + esc(built.toLocaleDateString()) : '') + '. Edits you make here stay in this browser.') + '</p>';
  if (MODE === 'imported') h += '<div class="btns" style="margin-top:10px"><button class="pill sm primary" data-v="back">Back to my vault</button><button class="pill sm" data-v="forgetImp">Remove it</button></div>';
  if (lc) h += '<p class="small" style="color:#fff">● ' + lc + ' change' + (lc === 1 ? '' : 's') + ' saved only in this browser</p><div class="btns" style="margin-top:8px"><button class="pill sm" data-v="dlChanges">Download changes</button><button class="pill sm danger" data-v="discard">Discard</button></div>';
  h += '<div class="btns" style="margin-top:14px"><button class="pill sm primary" data-v="new">' + ic('plus', 14) + 'New note</button><button class="pill sm" data-v="pack">' + ic('copy', 14) + 'Memory pack</button><button class="pill sm" data-v="dl">' + ic('download', 14) + 'Download .zip</button></div>';
  h += '<h4>Files</h4><div id="tree" role="tree"></div>';
  h += sec('more', 'More', '<p class="small">Open another vault from this device (folder, .zip or notes). It stays in this browser.</p><div class="btns" style="margin-top:8px"><button class="pill sm" data-v="pickDir">Folder</button><button class="pill sm" data-v="pickZip">.zip</button><button class="pill sm" data-v="pickMd">Notes</button></div>' +
    '<label class="srow" for="fsR">Text size<output>' + M.fs + 'px</output><input type="range" id="fsR" min="13" max="20" step=".5" value="' + M.fs + '"></label><button class="pill sm" type="button" data-v="random">Open a random note</button>');
  $('#vaultPanel').innerHTML = h; renderTree();
}
function renderTree() {
  const box = $('#tree'); if (!box) return;
  const root = {dirs: {}, files: []};
  for (const n of D.nodes) { if (n.virtual || (n.k === 'code' && !M.code)) continue; const parts = n.p.split('/'); let c = root; for (let i = 0; i < parts.length - 1; i++) c = c.dirs[parts[i]] = c.dirs[parts[i]] || {dirs: {}, files: [], path: parts.slice(0, i + 1).join('/'), count: 0}; c.files.push(n); }
  const count = d => d.files.length + Object.values(d.dirs).reduce((s, x) => s + count(x), 0), html = [];
  const walk = (node, d) => {
    for (const name of Object.keys(node.dirs).sort((a, b) => a.localeCompare(b))) { const dn = node.dirs[name], open = OPEN.has(dn.path); html.push('<div class="tf' + (open ? ' open' : '') + '" data-folder="' + esc(dn.path) + '"><div class="tf-t" style="--d:' + d + '" role="treeitem" aria-expanded="' + open + '">' + ic('chev', 13) + '<span>' + esc(name) + '</span><span class="n">' + count(dn) + '</span></div><div class="tf-c">'); walk(dn, d + 1); html.push('</div></div>'); }
    for (const f of node.files.sort((a, b) => a.t.localeCompare(b.t))) html.push('<div class="tfile' + (f.p === SEL ? ' act' : '') + '" style="--d:' + d + '" data-path="' + esc(f.p) + '" role="treeitem" title="' + esc(f.p) + '"><span>' + esc(f.k === 'md' ? f.t : f.p.split('/').pop()) + '</span>' + (f.k === 'code' ? '<span class="ext">' + esc(f.p.split('.').pop()) + '</span>' : '') + '</div>');
  };
  walk(root, 0); box.innerHTML = html.join('') || '<p class="small">No notes yet.</p>';
}
function markTree() { $$('.tfile.act').forEach(e => e.classList.remove('act')); if (SEL) { const el = $$('.tfile').find(e => e.dataset.path === SEL); if (el) el.classList.add('act'); } }
function revealInTree(p) { const parts = p.split('/'); for (let i = 1; i < parts.length; i++) OPEN.add(parts.slice(0, i).join('/')); store.set('kv-open', [...OPEN]); renderTree(); const el = $$('.tfile').find(e => e.dataset.path === p); if (el) { el.classList.add('act'); el.scrollIntoView({block: 'center'}); } }
$('#vaultPanel').addEventListener('click', async e => {
  const f = e.target.closest('.tfile'); if (f) { openNote(f.dataset.path, {fly: true}); return; }
  const d = e.target.closest('.tf-t'); if (d) { const box = d.parentElement, p = box.dataset.folder; if (OPEN.has(p)) OPEN.delete(p); else OPEN.add(p); box.classList.toggle('open'); d.setAttribute('aria-expanded', box.classList.contains('open')); store.set('kv-open', [...OPEN]); return; }
  const b = e.target.closest('[data-v]'); if (!b) return; const a = b.dataset.v;
  if (a === 'new') newNoteDialog(); else if (a === 'pack') copyPack(); else if (a === 'dl') downloadVault(); else if (a === 'dlChanges') downloadChanges(); else if (a === 'random') randomNote();
  else if (a === 'pickDir') $('#fDir').click(); else if (a === 'pickZip') $('#fZip').click(); else if (a === 'pickMd') $('#fMd').click();
  else if (a === 'discard') { if (await confirmBox('Discard local changes?', 'Notes go back to the GitHub version. This can\'t be undone.', 'Discard', true)) { OVER = {changed: {}, deleted: []}; await saveOver(); closeNote(); refresh(); toast('Local changes discarded'); } }
  else if (a === 'back') { MODE = 'repo'; store.set('kv-mode', MODE); closeNote(); drawer(null); refresh({resetView: true}); toast('Back to your vault'); }
  else if (a === 'forgetImp') { await dbDel('imported-v1'); IMP = null; MODE = 'repo'; store.set('kv-mode', MODE); closeNote(); drawer(null); refresh({resetView: true}); }
});
$('#vaultPanel').addEventListener('input', e => { if (e.target.id === 'fsR') { M.fs = +e.target.value; e.target.previousElementSibling.textContent = M.fs + 'px'; saveLook(); applyAccent(); } });

/* customize drawer: scene, look, shape, display, filters */
let lookTimer = 0;
function lookChanged(now) { saveLook(); applyAccent(); clearTimeout(lookTimer); const go = () => { if (ENG) ENG.setLook(G); stats(); }; if (now) go(); else lookTimer = setTimeout(go, 90); }
function buildCust() {
  const slider = (obj, k, label, min, max, step) => '<label class="srow">' + label + '<output data-o="' + k + '">' + (k === 'arms' ? obj[k] : Number(obj[k]).toFixed(step < .2 ? 1 : 2) + '×') + '</output><input type="range" data-s="' + (obj === G ? 'g' : 'm') + ':' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + obj[k] + '"></label>';
  const tg = (obj, k, label) => '<label class="tg">' + label + '<input type="checkbox" data-t="' + (obj === G ? 'g' : 'm') + ':' + k + '"' + (obj[k] ? ' checked' : '') + '></label>';
  const scene = '<div class="scenes">' + SCENES.map(([k, name, , bg]) => '<button type="button" class="scn' + (G.scene === k ? ' on' : '') + '" data-scene="' + k + '"><i style="background:' + bg + '"></i>' + name + '</button>').join('') + '</div>';
  const look = '<div class="themes">' + Object.entries(THEMES).map(([k, t]) => '<button type="button" class="th' + (G.theme === k ? ' on' : '') + '" data-theme="' + k + '" title="' + t.name + '" aria-label="' + t.name + '" style="background:radial-gradient(circle,' + t.core + ' 0 12%,' + t.arm + ' 32%,' + t.arm2 + ' 58%,' + t.bg + ' 85%)"></button>').join('') + '</div>' +
    '<div class="colors">' + COLS.map(([k, l]) => '<label class="col">' + l + '<input type="color" data-c="' + k + '" value="' + G[k] + '"></label>').join('') + '</div>' +
    '<div class="btns" style="margin-top:12px"><button class="pill sm" type="button" data-g="surprise">Surprise me</button><button class="pill sm" type="button" data-g="resetlook">Reset look</button></div>';
  const shape = (G.scene === 'galaxy' ? slider(G, 'arms', 'Spiral arms', 1, 6, 1) + slider(G, 'twist', 'Arm twist', 0, 2.5, .1) : '') + slider(G, 'stars', 'Particles', .3, 2, .1) + slider(G, 'nebula', 'Glow clouds', 0, 2, .1) + slider(G, 'glow', G.scene === 'body' ? 'Heart glow' : G.scene === 'blackhole' ? 'Light ring' : 'Core glow', 0, 2, .1) + slider(G, 'sky', 'Background stars', 0, 2, .1) + slider(G, 'spin', 'Spin speed', 0, 3, .25) + tg(G, 'twinkle', 'Twinkling stars');
  const display = slider(M, 'link', 'Link brightness', 0, 2.5, .1) + slider(M, 'size', 'Note size', .5, 2, .1) + tg(M, 'labels', 'Folder labels') + tg(M, 'rings', 'Orbit rings') + tg(M, 'beads', G.scene === 'brain' || G.scene === 'body' ? 'Signals along links' : 'Moving lights') + tg(M, 'folders', 'Colour notes by folder') + tg(M, 'fps', 'Show frame rate');
  const filters = tg(M, 'code', 'Code files') + tg(M, 'mention', 'Mentions (notes that name each other)') + '<p class="small">Type in the search box to light up matching notes.</p>';
  $('#custPanel').innerHTML = '<div class="dh"><h3>Customize</h3><button class="x" type="button" data-close-drawer aria-label="Close">' + ic('x') + '</button></div>' + sec('scene', 'Scene', scene) + sec('look', 'Look', look) + sec('shape', 'Shape', shape) + sec('display', 'Display', display) + sec('filters', 'Filters', filters);
}
$('#custPanel').addEventListener('click', e => {
  const sc = e.target.closest('[data-scene]'); if (sc) { setScene(sc.dataset.scene); return; }
  const th = e.target.closest('[data-theme]'); if (th) { Object.assign(G, THEMES[th.dataset.theme], {theme: th.dataset.theme}); lookChanged(true); buildCust(); return; }
  const g = e.target.closest('[data-g]'); if (!g) return;
  if (g.dataset.g === 'resetlook') { const keep = G.scene, def = SCENES.find(x => x[0] === keep); Object.assign(G, gDef(), THEMES[def[2]], {scene: keep, theme: def[2]}); const fs = M.fs; Object.assign(M, MDEF, {fs}); ENG && ENG.setMap(M); $('#fps').hidden = true; lookChanged(true); buildCust(); }
  else { const r = Math.random, h = () => '#' + [0, 0, 0].map(() => Math.floor(80 + r() * 175).toString(16).padStart(2, '0')).join(''); Object.assign(G, {theme: 'custom', neb: h(), arm2: h(), arm: h(), arms: 2 + Math.floor(r() * 4), twist: +(0.4 + r() * 1.6).toFixed(1), nebula: +(0.6 + r() * 1.2).toFixed(1)}); lookChanged(true); buildCust(); }
});
$('#custPanel').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.s) { const [o, k] = t.dataset.s.split(':'), obj = o === 'g' ? G : M; obj[k] = +t.value; const out = $('#custPanel [data-o="' + k + '"]'); if (out) out.textContent = k === 'arms' ? obj[k] : Number(obj[k]).toFixed(+t.step < .2 ? 1 : 2) + '×'; if (o === 'g') { if (k === 'spin' || k === 'glow') { saveLook(); ENG && ENG.setLook(G, false); } else lookChanged(); } else { saveLook(); ENG && ENG.setMap(M); } }
  else if (t.dataset.c) { G[t.dataset.c] = t.value; G.theme = 'custom'; $$('#custPanel .th').forEach(x => x.classList.remove('on')); if (t.dataset.c === 'note' || t.dataset.c === 'link') { saveLook(); ENG && ENG.setLook(G, false); ENG && ENG.setMap(M); } else lookChanged(); }
});
$('#custPanel').addEventListener('change', e => { const t = e.target; if (!t.dataset.t) return; const [o, k] = t.dataset.t.split(':'), obj = o === 'g' ? G : M; obj[k] = t.checked; saveLook(); if (o === 'g') ENG && ENG.setLook(G, false); else { ENG && ENG.setMap(M); if (k === 'fps') $('#fps').hidden = !M.fps; if (k === 'code') { renderTree(); if (SEL && !visible(byPath[SEL])) closeNote(); } stats(); } });

/* ---------------- modals and menus ---------------- */
let MODAL = null, MENU = null;
function openModal(el) { closeModal(); const bg = document.createElement('div'); bg.id = 'modalBg'; bg.append(el); document.body.append(bg); bg.addEventListener('mousedown', e => { if (e.target === bg) closeModal(); }); MODAL = bg; return bg; }
function closeModal() { if (MODAL) { MODAL.remove(); MODAL = null; } }
function confirmBox(title, text, ok, danger) {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal glass'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="dlg"><h3></h3><p></p><div class="btns"><button class="pill" data-no>Cancel</button><button class="pill ' + (danger ? 'danger' : 'primary') + '" data-yes></button></div></div>';
    m.querySelector('h3').textContent = title; m.querySelector('p').textContent = text; m.querySelector('[data-yes]').textContent = ok || 'OK';
    const bg = openModal(m), done = v => { closeModal(); res(v); };
    m.querySelector('[data-yes]').onclick = () => done(true); m.querySelector('[data-no]').onclick = () => done(false); bg.addEventListener('mousedown', ev => { if (ev.target === bg) res(false); }); m.querySelector('[data-yes]').focus();
  });
}
function promptList({placeholder, items, foot}) {
  const m = document.createElement('div'); m.className = 'modal glass prompt'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<input type="text" placeholder="' + esc(placeholder) + '" autocomplete="off" spellcheck="false" aria-label="' + esc(placeholder) + '"><div class="plist" role="listbox"></div><div class="pfoot">' + foot + '</div>';
  openModal(m); const inp = m.querySelector('input'), list = m.querySelector('.plist'); let cur = 0, rows = [];
  const draw = () => { rows = items(inp.value.trim()); cur = Math.min(cur, Math.max(0, rows.length - 1)); list.innerHTML = rows.map((r, i) => '<div class="pi' + (i === cur ? ' sel' : '') + '" data-i="' + i + '" role="option"><span class="pt">' + r.title + '</span>' + (r.hint ? '<small>' + r.hint + '</small>' : '') + (r.kbd ? '<kbd>' + esc(r.kbd) + '</kbd>' : '') + '</div>').join('') || '<div class="pi"><span class="pt" style="color:var(--mute)">No matches</span></div>'; };
  const run = i => { const r = rows[i]; if (r) { closeModal(); r.run(); } };
  inp.addEventListener('input', () => { cur = 0; draw(); });
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % Math.max(1, rows.length); draw(); const s = list.querySelector('.sel'); if (s) s.scrollIntoView({block: 'nearest'}); } else if (e.key === 'Enter') { e.preventDefault(); run(cur); } else if (e.key === 'Escape') closeModal(); });
  list.addEventListener('click', e => { const r = e.target.closest('[data-i]'); if (r) run(+r.dataset.i); });
  draw(); setTimeout(() => inp.focus(), 10);
}
function quickSwitcher() {
  const notes = D.nodes.filter(n => !n.virtual && visible(n));
  promptList({placeholder: 'Find or create a note…', foot: '<span>↑↓ to move</span><span>↵ to open</span><span>esc to close</span>', items: s => {
    const ql = s.toLowerCase(); let rows = notes.map(n => { const t = n.t.toLowerCase(); return [!s ? 3 : t.startsWith(ql) ? 0 : t.includes(ql) ? 1 : n.p.toLowerCase().includes(ql) || n.al.some(a => a.toLowerCase().includes(ql)) ? 2 : 9, n]; }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].t.localeCompare(b[1].t));
    const out = rows.slice(0, 60).map(([, n]) => ({title: esc(n.t), hint: esc(n.p.split('/').slice(0, -1).join(' / ')), run: () => openNote(n.p, {fly: true})}));
    if (s && !notes.some(n => n.t.toLowerCase() === ql)) out.push({title: 'Create new note: <b>' + esc(s) + '</b>', hint: 'in the vault root', run: () => createNote('', s)});
    return out;
  }});
}
const COMMANDS = () => [
  ['Open a note…', 'Ctrl+O', quickSwitcher], ['Create new note', '', () => newNoteDialog()], ['Edit the open note', 'E', () => { if (SEL && byPath[SEL].k === 'md') { EDITING = true; renderReader(); } else toast('Open a note first.'); }],
  ...SCENES.map(([k, name]) => ['Scene: ' + name, '', () => setScene(k)]),
  ['Focus on the open note', 'F', () => setFocus(true)], ['Reset view', 'R', () => $('#resetBtn').click()], ['Copy note for AI', '', copyNote], ['Copy memory pack for AI', '', copyPack],
  ['Open a random note', '', randomNote], ['Customize the scene', '', () => drawer('custPanel')], ['Files and vault', '', () => drawer('vaultPanel')], ['Download vault (.zip)', '', downloadVault]
];
function commandPalette() { promptList({placeholder: 'Type a command…', foot: '<span>↑↓ to move</span><span>↵ to run</span><span>esc to close</span>', items: s => COMMANDS().filter(c => !s || c[0].toLowerCase().includes(s.toLowerCase())).map(([name, kbd, run]) => ({title: esc(name), kbd, run})) }); }
function newNoteDialog() {
  const def = SEL && SEL.includes('/') ? SEL.split('/').slice(0, -1).join('/') : '', folders = [...new Set(D.nodes.filter(n => n.k === 'md' && !n.virtual && n.p.includes('/')).map(n => n.p.split('/').slice(0, -1).join('/')))].sort();
  const m = document.createElement('div'); m.className = 'modal glass'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<form class="dlg" autocomplete="off"><h3>New note</h3><label class="field" for="nnT">Name<input id="nnT" placeholder="Untitled" required></label><label class="field" for="nnF">Folder<input id="nnF" list="nnL" placeholder="Vault root"></label><datalist id="nnL">' + folders.map(f => '<option value="' + esc(f) + '">').join('') + '</datalist><p class="err" id="nnE" hidden></p><div class="btns"><button type="button" class="pill" data-no>Cancel</button><button type="submit" class="pill primary">Create</button></div></form>';
  openModal(m); m.querySelector('#nnF').value = def; m.querySelector('[data-no]').onclick = closeModal; setTimeout(() => m.querySelector('#nnT').focus(), 10);
  m.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const err = createNote(m.querySelector('#nnF').value, m.querySelector('#nnT').value); if (err) { const el = m.querySelector('#nnE'); el.textContent = err; el.hidden = false; } else closeModal(); });
}
function createNote(folder, title) {
  const cl = s => s.replace(/[\\:*?"<>|#^[\]]/g, '').trim();
  folder = folder.split('/').map(cl).filter(Boolean).join('/'); title = cl(title.replace(/\//g, '-'));
  if (!title) return 'Give the note a name.';
  const path = (folder ? folder + '/' : '') + title + '.md';
  if (VAULT.files.some(f => f.path.toLowerCase() === path.toLowerCase())) return 'A note called "' + title + '" is already in that folder.';
  writeNote(path, '---\nname: ' + slug(title) + '\ndescription: \naliases: []\n---\n# ' + title + '\n\n- \n'); refresh(); openNote(path, {edit: true, fly: true}); return null;
}
function menu(anchor, items) {
  closeMenu(); const m = document.createElement('div'); m.className = 'menu glass'; m.setAttribute('role', 'menu');
  m.innerHTML = items.map((it, i) => it ? '<button type="button" role="menuitem" data-mi="' + i + '"' + (it[3] ? ' class="' + it[3] + '"' : '') + '>' + ic(it[0], 15) + esc(it[1]) + '</button>' : '<hr>').join('');
  document.body.append(m); const r = anchor.getBoundingClientRect(); m.style.top = Math.min(innerHeight - m.offsetHeight - 8, r.bottom + 6) + 'px'; m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.right - m.offsetWidth)) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('[data-mi]'); if (b) { closeMenu(); items[+b.dataset.mi][2](); } }); MENU = m;
  setTimeout(() => document.addEventListener('pointerdown', function out(e) { if (MENU && !MENU.contains(e.target)) closeMenu(); else if (MENU) document.addEventListener('pointerdown', out, {once: true}); }, {once: true}), 0);
}
function closeMenu() { if (MENU) { MENU.remove(); MENU = null; } }

/* ---------------- keys ---------------- */
document.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (e.key === 'Escape') { if (MENU) closeMenu(); else if (MODAL) closeModal(); else if (!$('#vaultPanel').hidden || !$('#custPanel').hidden) drawer(null); else if (SEL && !EDITING) closeNote(); hidePreview(); return; }
  if (MODAL) return;
  if (mod && (k === 'o' || k === 'k')) { e.preventDefault(); quickSwitcher(); return; }
  if (mod && k === 'p') { e.preventDefault(); commandPalette(); return; }
  if (e.target.closest && e.target.closest('input,textarea,select')) return;
  if (mod || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); q.focus(); }
  else if (k === 'f') setFocus(!GS.focus);
  else if (k === 'r') $('#resetBtn').click();
  else if (k === 'e' && SEL && byPath[SEL] && byPath[SEL].k === 'md' && !byPath[SEL].virtual) { EDITING = true; renderReader(); }
  else if (k >= '1' && k <= '5') setScene(SCENES[+k - 1][0]);
});
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id && byId[id] && SEL !== byId[id].p) openNote(byId[id].p, {fly: true}); });
document.addEventListener('visibilitychange', () => { if (ENG) ENG.setActive(!document.hidden); });

/* ---------------- refresh after the notes change ---------------- */
function refresh(opt = {}) {
  compose(); D = buildGraph(VAULT.files); byId = {}; byPath = {}; D.nodes.forEach(n => { byId[n.id] = n; byPath[n.p] = n; }); LK = D.lk;
  if (GS.sel && !byId[GS.sel]) { GS.sel = null; GS.focus = false; }
  if (SEL && byPath[SEL]) GS.sel = byPath[SEL].id;
  if (ENG) { ENG.setGraph({nodes: D.nodes, links: D.links, home: D.home, order: D.order}, !opt.resetView); ENG.setState(GS); ENG.setActive(!document.hidden); }
  stats(); if (!$('#vaultPanel').hidden) buildVault();
  if (SEL) { if (byPath[SEL]) { if (!EDITING) renderReader(); } else closeNote(); }
  if (q.value && !results.hidden) search();
}

/* ---------------- boot ---------------- */
async function boot() {
  paintIcons(); applyAccent(); renderDock();
  const [repo, over, imp] = await Promise.all([fetch('vault.json').then(r => r.ok ? r.json() : null).catch(() => null), dbGet('overlay-v1'), dbGet('imported-v1')]);
  REPO = repo && repo.files ? repo : null; if (over && over.changed) OVER = over; IMP = imp && imp.files ? imp : null;
  MODE = store.get('kv-mode') === 'imported' && IMP ? 'imported' : 'repo';
  initEngine(); refresh({resetView: true});
  if (!REPO && MODE === 'repo') toast('No notes are built into this page. Open a vault in Vault → More.', 6000);
  const h = location.hash.slice(1); if (h && byId[h]) openNote(byId[h].p, {fly: true});
}
boot();
})();
