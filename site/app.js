/* Kyle's Vault: an Obsidian-style workspace for the notes in this repo. */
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
  folder: '<path d="M3 6.5h6.5l2 2H21V19H3z"/>', file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  graph: '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="9" cy="18" r="2.2"/><circle cx="18" cy="17" r="1.6"/><path d="M8.2 6.4 15.8 7.6M7 8.1l1.4 7.8M11.2 17.8l5.2-.6M18 10.2v5.2"/>',
  plus: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M12 11v6M9 14h6"/>', command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>',
  brain: '<path d="M9.5 3A2.5 2.5 0 0 0 7 5.5v.3A3 3 0 0 0 4.5 11a3 3 0 0 0 1 5.3A3 3 0 0 0 9.5 21 2.5 2.5 0 0 0 12 18.5v-13A2.5 2.5 0 0 0 9.5 3zM14.5 3A2.5 2.5 0 0 1 17 5.5v.3a3 3 0 0 1 2.5 5.2 3 3 0 0 1-1 5.3 3 3 0 0 1-4 4.7 2.5 2.5 0 0 1-2.5-2.5"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  chev: '<path d="m9 6 6 6-6 6"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', back: '<path d="m15 18-6-6 6-6"/>', fwd: '<path d="m9 18 6-6-6-6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>', out: '<path d="M7 17 17 7M8 7h9v9"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>', book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>', more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', sideL: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>', square: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/>',
  collapse: '<path d="m7 20 5-5 5 5M7 4l5 5 5-5"/>', download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>', text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1"/>', alias: '<path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7"/>',
  id: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>', open: '<path d="M14 3h7v7M21 3l-9 9M19 14v6H4V5h6"/>'
};
const ic = (n, s = 18) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';
function paintIcons(root = document) { $$('[data-ic]', root).forEach(e => { if (!e.dataset.icd) { e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic)); e.dataset.icd = 1; } }); }

/* ---------------- notices ---------------- */
function notice(t, ms = 3500) { const d = document.createElement('div'); d.className = 'notice'; d.textContent = t; $('#notices').append(d); setTimeout(() => d.remove(), ms); }

/* ---------------- preferences and looks ---------------- */
const PDEF = {accent: '#8a5cf5', fs: 16, readable: true, left: true, right: true};
const P = Object.assign({}, PDEF, store.get('kv-prefs') || {});
const lighten = (h, t = .35) => { const n = parseInt(h.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.round(v + (255 - v) * t)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
function applyPrefs() {
  const r = document.documentElement.style; r.setProperty('--acc', P.accent); r.setProperty('--acc2', lighten(P.accent)); r.setProperty('--fs', P.fs + 'px'); r.setProperty('--line', P.readable ? '720px' : 'none');
  $('#app').classList.toggle('noleft', !P.left); $('#app').classList.toggle('noright', !P.right); store.set('kv-prefs', P);
}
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
  ['body', 'Human body', 'anatomy', 'radial-gradient(ellipse 14% 44% at 50% 52%,#ff6b8b 0,#ff3b5c 45%,#4d7dff 80%,#020104 100%)']
];
const COLS = [['core', 'Core'], ['arm', 'Inner'], ['arm2', 'Outer'], ['neb', 'Glow'], ['note', 'Notes'], ['link', 'Links']];
const gDef = () => Object.assign({scene: 'galaxy', theme: 'milky', arms: 3, twist: 1, stars: 1, nebula: 1, glow: 1, sky: 1, spin: 1, twinkle: true}, THEMES.milky);
const MDEF = {link: 1, size: 1, rings: true, beads: true, labels: true, folders: false, code: true, mention: true, fps: false};
const G = Object.assign(gDef(), store.get('kv-look') || {}), M = Object.assign({}, MDEF, store.get('kv-map') || {});
const saveLook = () => { store.set('kv-look', G); store.set('kv-map', M); };

/* ---------------- markdown (escaped first: note text never becomes markup) ---------------- */
let D = {nodes: [], links: [], home: null, order: []}, byId = {}, byPath = {}, LK = {};
const resolvePath = t => { t = String(t).trim().toLowerCase().replace(NOTE_EXT, ''); const id = LK[t] || LK[t.split('/').pop()]; return id ? byId[id].p : null; };
function inline(s) {
  const keep = [], hold = h => '\u0001' + (keep.push(h) - 1) + '\u0002';
  s = s.replace(/`([^`]+)`/g, (m, c) => hold('<code>' + esc(c) + '</code>'));
  s = s.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, t, a) => { const p = resolvePath(t), label = esc(a || (p ? byPath[p].t : t)); return hold(p ? '<a class="wl" href="#' + byPath[p].id + '" data-path="' + esc(p) + '">' + label + '</a>' : '<span class="dead" title="Not created yet">' + label + '</span>'); });
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => hold('<a class="ext" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t) + '</a>'));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+\.md)\)/g, (m, t, u) => { const p = resolvePath(decodeURIComponent(u)); return hold(p ? '<a class="wl" href="#' + byPath[p].id + '" data-path="' + esc(p) + '">' + esc(t) + '</a>' : esc(t)); });
  s = s.replace(/https?:\/\/[^\s<>()"']+[^\s<>()"'.,;:!?]/g, u => hold('<a class="ext" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + '</a>'));
  s = esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>').replace(/==([^=]+)==/g, '<mark>$1</mark>');
  return s.replace(/ {2,}\n/g, '<br>').replace(/\n/g, ' ').replace(/\u0001(\d+)\u0002/g, (m, i) => keep[+i]);
}
function md(src) {
  const lines = src.split('\n'), out = []; let i = 0, para = [], list = null, h = 0;
  const flushP = () => { if (para.length) { out.push('<p>' + inline(para.join('\n')) + '</p>'); para = []; } };
  const flushL = () => { if (list) { out.push('<' + list.t + '>' + list.items.join('') + '</' + list.t + '>'); list = null; } };
  while (i < lines.length) {
    const ln = lines[i]; let m;
    if (/^\s*```/.test(ln)) { flushP(); flushL(); const buf = []; i++; while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]); i++; out.push('<div class="pre"><pre><code>' + esc(buf.join('\n')) + '</code></pre></div>'); continue; }
    if ((m = ln.match(/^(#{1,6})\s+(.*)$/))) { flushP(); flushL(); const lv = Math.min(m[1].length, 5); out.push('<h' + lv + ' id="h-' + (h++) + '">' + inline(m[2]) + '</h' + lv + '>'); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(ln) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      flushP(); flushL(); const row = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()); const head = row(ln); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(row(lines[i++]));
      out.push('<div class="tbl"><table><thead><tr>' + head.map(x => '<th>' + inline(x) + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'); continue;
    }
    if ((m = ln.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/))) { flushP(); const t = /\d/.test(m[2]) ? 'ol' : 'ul'; if (!list || list.t !== t) { flushL(); list = {t, items: []}; } const ind = Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2)); list.items.push('<li' + (ind ? ' style="margin-left:' + (ind * 1.2) + 'em"' : '') + '>' + inline(m[3].replace(/^\[ \]\s/, '☐ ').replace(/^\[x\]\s/i, '☑ ')) + '</li>'); i++; continue; }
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
    const names = []; const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
async function saveOver() { if (!(await dbSet('overlay-v1', OVER))) notice("Couldn't save in this browser. Download your vault so you don't lose changes."); }
function writeNote(path, text) {
  if (MODE === 'imported') { const f = IMP.files.find(x => x.path === path); if (f) f.text = text; else IMP.files.push({path, text}); dbSet('imported-v1', IMP); }
  else { const o = REPO && REPO.files.find(x => x.path === path); if (o && o.text === text) delete OVER.changed[path]; else OVER.changed[path] = text; OVER.deleted = OVER.deleted.filter(p => p !== path); saveOver(); }
  compose(); const n = byPath[path]; if (n) n.c = text;
}
function removeNote(path) {
  if (MODE === 'imported') { IMP.files = IMP.files.filter(x => x.path !== path); dbSet('imported-v1', IMP); }
  else { delete OVER.changed[path]; if (REPO && REPO.files.some(x => x.path === path) && !OVER.deleted.includes(path)) OVER.deleted.push(path); saveOver(); }
}

/* ---------------- zip ---------------- */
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
  if (window.claude && window.claude.use) { try { const d = await window.claude.use('downloads'); if (d) { await d.save({filename: name, data: blob}); return; } } catch (e) { notice("The download didn't start. Try again from the website."); return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) {} try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; } }

/* ---------------- import a vault from this device ---------------- */
function normalize(list, name) {
  list = list.filter(f => keepPath(f.path)).map(f => ({path: f.path.replace(/\\/g, '/'), text: f.text.replace(/\r\n/g, '\n')}));
  const tops = new Set(list.map(f => f.path.split('/')[0]));
  if (tops.size === 1 && list.every(f => f.path.includes('/'))) { name = [...tops][0]; list = list.map(f => ({path: f.path.slice(name.length + 1), text: f.text})); }
  return {name: name || 'Opened vault', files: list.sort((a, b) => a.path.localeCompare(b.path)).slice(0, 5000)};
}
async function filesToVault(items, name) { const out = []; for (const {path, file} of items) { if (!keepPath(path) || !sizeOk(path, file.size)) continue; try { out.push({path, text: await file.text()}); } catch (e) {} } return normalize(out, name); }
async function takeVault(v) {
  if (!v.files.some(f => NOTE_EXT.test(f.path))) { notice('No .md notes found there.'); return; }
  if (!(await confirmBox('Open "' + v.name + '" from this device?', 'Your own vault stays as it is. Switch back any time in Settings → Vault.', 'Open'))) return;
  IMP = v; await dbSet('imported-v1', IMP); MODE = 'imported'; store.set('kv-mode', MODE); closeModal(); resetWorkspace(); refresh({resetView: true}); notice('Opened "' + v.name + '"');
}
$('#fDir').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) takeVault(await filesToVault(fs.map(f => ({path: f.webkitRelativePath || f.name, file: f})), 'Opened vault')); });
$('#fMd').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) takeVault(await filesToVault(fs.map(f => ({path: f.name, file: f})), 'Opened notes')); });
$('#fZip').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) openZip(f); });
async function openZip(f) { notice('Opening ' + f.name + '…', 2000); if (ENG) ENG.setActive(false); try { takeVault(normalize(await readZip(await f.arrayBuffer()), f.name.replace(/\.zip$/i, ''))); } catch (er) { notice(er.message || "Couldn't open that .zip."); } finally { syncEngineActive(); } }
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
  catch (er) { notice("Couldn't read that. Try Settings → Vault → Open a folder."); }
});

/* ---------------- workspace: tabs ---------------- */
let TABS = [], ACT = 0, LPANE = 'files', RPANE = store.get('kv-rpane') || 'back';
const OPEN = new Set(store.get('kv-open') || []);
const cur = () => TABS[ACT];
const activePath = () => { const t = cur(); return t && t.type === 'note' ? t.path : null; };
const tabTitle = t => t.type === 'graph' ? 'Graph view' : byPath[t.path] ? byPath[t.path].t : (t.path || '').split('/').pop().replace(NOTE_EXT, '');
function saveTabs() { store.set('kv-tabs', {tabs: TABS.map(t => ({type: t.type, path: t.path, mode: t.mode})), act: ACT, mode: MODE}); }
function resetWorkspace() { TABS = [{type: 'graph'}]; if (D.home || true) TABS.push({type: 'note', path: null, mode: 'read', hist: [], pos: 0, homeLater: true}); ACT = 0; }
function renderTabs() {
  $('#tabbar').innerHTML = TABS.map((t, i) => '<div class="tab' + (i === ACT ? ' act' : '') + '" role="tab" aria-selected="' + (i === ACT) + '" data-tab="' + i + '" title="' + esc(t.type === 'graph' ? 'Graph view' : t.path || '') + '">' + ic(t.type === 'graph' ? 'graph' : 'file', 15) + '<span class="tt">' + esc(tabTitle(t)) + '</span><button class="ib tx" data-close-tab="' + i + '" aria-label="Close tab">' + ic('x', 14) + '</button></div>').join('') +
    '<button class="ib" id="newTab" data-cmd="switcher" title="New tab">' + ic('plus', 16).replace(IC.plus, '<path d="M12 5v14M5 12h14"/>') + '</button>';
  $('#tabsN').textContent = TABS.length;
}
$('#tabbar').addEventListener('click', e => { const c = e.target.closest('[data-close-tab]'); if (c) { e.stopPropagation(); closeTab(+c.dataset.closeTab); return; } const t = e.target.closest('[data-tab]'); if (t) activate(+t.dataset.tab); });
$('#tabbar').addEventListener('auxclick', e => { const t = e.target.closest('[data-tab]'); if (t && e.button === 1) closeTab(+t.dataset.tab); });
function activate(i) { flushEdit(); const prev = cur(); if (prev && prev.type === 'note') { const sc = $('#scroller'); if (sc) prev.scroll = sc.scrollTop; } ACT = Math.max(0, Math.min(i, TABS.length - 1)); renderTabs(); renderView(); saveTabs(); }
function openPath(path, opt = {}) {
  if (!byPath[path]) return; closeDrawers(); hidePreview();
  const t = cur(), newTab = opt.newTab || !t || t.type === 'graph';
  if (newTab) { const ex = TABS.findIndex(x => x.type === 'note' && x.path === path); if (ex >= 0 && !opt.forceNew) { if (opt.mode) TABS[ex].mode = opt.mode; activate(ex); return; } TABS.splice(ACT + 1, 0, {type: 'note', path, mode: opt.mode || 'read', hist: [path], pos: 0}); activate(ACT + 1); return; }
  flushEdit(); if (t.path !== path) { t.hist = (t.hist || []).slice(0, (t.pos || 0) + 1); t.hist.push(path); t.pos = t.hist.length - 1; t.path = path; t.scroll = 0; }
  if (opt.mode) t.mode = opt.mode; activate(ACT);
}
function openGraph() { let i = TABS.findIndex(t => t.type === 'graph'); if (i < 0) { TABS.unshift({type: 'graph'}); ACT++; i = 0; } closeDrawers(); activate(i); }
function closeTab(i) { flushEdit(); TABS.splice(i, 1); if (!TABS.length) TABS.push({type: 'graph'}); if (i < ACT || ACT >= TABS.length) ACT = Math.max(0, ACT - (i < ACT ? 1 : 0)); activate(Math.min(ACT, TABS.length - 1)); }
function navHist(d) { const t = cur(); if (!t || t.type !== 'note' || !t.hist) return; const p = t.pos + d; if (p < 0 || p >= t.hist.length || !byPath[t.hist[p]]) return; flushEdit(); t.pos = p; t.path = t.hist[p]; t.scroll = 0; activate(ACT); }

/* ---------------- views ---------------- */
function renderView() {
  const t = cur(), gv = $('#graphView'), nv = $('#noteView');
  if (t && t.type === 'note' && t.homeLater) { t.path = D.home ? byId[D.home].p : null; t.hist = t.path ? [t.path] : []; t.pos = 0; delete t.homeLater; }
  if (!t || t.type === 'graph') { nv.hidden = true; gv.hidden = false; syncEngineActive(); if (ENG) { ENG.resize(); } }
  else { gv.hidden = true; syncEngineActive(); nv.hidden = false; renderNote(t); try { if (byPath[t.path]) history.replaceState(null, '', '#' + byPath[t.path].id); } catch (e) {} }
  $('#mtitle').textContent = t ? tabTitle(t) : VAULT.name;
  const n = t && t.type === 'note' && byPath[t.path]; $('#mMode').hidden = !(n && n.k === 'md' && !n.virtual);
  if (n) { $('#mMode').innerHTML = ic(t.mode === 'edit' ? 'book' : 'pencil'); $('#mMode').setAttribute('aria-label', t.mode === 'edit' ? 'Reading view' : 'Edit note'); }
  markTreeActive(); renderRight(); renderStatus();
}
function syncEngineActive() { if (ENG) ENG.setActive(!$('#graphView').hidden && !document.hidden); }
document.addEventListener('visibilitychange', syncEngineActive);
function crumbHTML(n) { const parts = n.p.split('/').slice(0, -1); return parts.map(p => esc(p) + ' / ').join('') + '<b>' + esc(n.t) + '</b>'; }
function propsHTML(n) {
  const ents = fmEntries(n.c); if (!ents.length) return '';
  const icon = k => ({aliases: 'alias', description: 'text', tags: 'tag', name: 'id', title: 'text'}[k] || 'list');
  const closed = store.get('kv-props-closed');
  return '<div class="props' + (closed ? ' closed' : '') + '"><div class="props-h" data-props>' + ic('chev', 14).replace('<svg', '<svg style="transform:rotate(' + (closed ? 0 : 90) + 'deg)"') + 'Properties</div>' +
    ents.map(([k, v]) => '<div class="prop"><span class="pk">' + ic(icon(k), 15) + esc(k) + '</span><span class="pv">' + (Array.isArray(v) ? v.map(x => '<span class="pill">' + esc(x) + '</span>').join('') || '<span class="muted">Empty</span>' : esc(v) || '<span class="muted">Empty</span>') + '</span></div>').join('') + '</div>';
}
let edTimer = 0, graphTimer = 0, pendingEdit = null;
function renderNote(t) {
  const n = byPath[t.path], nv = $('#noteView');
  const canEdit = n && n.k === 'md' && !n.virtual;
  const head = '<div class="vhead"><button class="ib" data-cmd="back" ' + (t.pos > 0 ? '' : 'disabled') + ' title="Navigate back">' + ic('back') + '</button><button class="ib" data-cmd="fwd" ' + (t.hist && t.pos < t.hist.length - 1 ? '' : 'disabled') + ' title="Navigate forward">' + ic('fwd') + '</button>' +
    '<div class="crumb">' + (n ? crumbHTML(n) : esc(t.path || '')) + '</div>' +
    (canEdit ? '<button class="ib" data-cmd="mode" title="' + (t.mode === 'edit' ? 'Editing. Switch to reading view (Ctrl/Cmd+E)' : 'Reading. Switch to editing view (Ctrl/Cmd+E)') + '">' + ic(t.mode === 'edit' ? 'pencil' : 'book') + '</button>' : '') +
    '<button class="ib" data-cmd="more" title="More options">' + ic('more') + '</button></div>';
  if (!n) { nv.innerHTML = head + '<div class="scroller"><div class="doc"><div class="ititle">' + esc(tabTitle(t)) + '</div><p class="muted">This note is not in the vault any more.</p></div></div>'; return; }
  let body;
  if (n.k === 'code') body = '<p class="muted">' + esc(n.d) + ' · ' + esc(n.p) + '</p><div class="md"><div class="pre"><pre><code>' + esc(n.c) + '</code></pre></div></div>';
  else if (t.mode === 'edit' && canEdit) body = '<textarea class="editor" id="ed" spellcheck="true" aria-label="Note text"></textarea>';
  else body = propsHTML(n) + '<div class="md" id="mdbody">' + md(bodySrc(n)) + '</div>';
  nv.innerHTML = head + '<div class="scroller" id="scroller"><div class="doc"><div class="ititle">' + esc(n.t) + '</div>' + body + '</div></div>';
  const sc = $('#scroller'); if (t.scroll) sc.scrollTop = t.scroll;
  const ed = $('#ed');
  if (ed) {
    ed.value = n.c; const fit = () => { ed.style.height = 'auto'; ed.style.height = Math.max(ed.scrollHeight, sc.clientHeight * .6) + 'px'; }; fit();
    ed.addEventListener('input', () => { fit(); pendingEdit = {path: n.p, text: ed.value}; clearTimeout(edTimer); edTimer = setTimeout(flushEdit, 500); });
    if (!phone()) ed.focus({preventScroll: true});
  }
}
function flushEdit() {
  clearTimeout(edTimer); if (!pendingEdit) return; const {path, text} = pendingEdit; pendingEdit = null;
  writeNote(path, text); renderStatus(); clearTimeout(graphTimer); graphTimer = setTimeout(() => refresh({keepNote: true}), 1200);
}
function toggleMode() {
  const t = cur(); if (!t || t.type !== 'note') return; const n = byPath[t.path]; if (!n || n.k !== 'md' || n.virtual) return;
  flushEdit(); const sc = $('#scroller'); if (sc) t.scroll = sc.scrollTop; t.mode = t.mode === 'edit' ? 'read' : 'edit'; saveTabs();
  if (t.mode === 'read') { clearTimeout(graphTimer); refresh(); } else renderView();
}
$('#noteView').addEventListener('click', e => {
  const a = e.target.closest('a.wl'); if (a) { e.preventDefault(); openPath(a.dataset.path, {newTab: e.ctrlKey || e.metaKey}); return; }
  const p = e.target.closest('[data-props]'); if (p) { const box = p.parentElement; box.classList.toggle('closed'); store.set('kv-props-closed', box.classList.contains('closed')); p.querySelector('svg').style.transform = 'rotate(' + (box.classList.contains('closed') ? 0 : 90) + 'deg)'; }
});
$('#noteView').addEventListener('auxclick', e => { const a = e.target.closest('a.wl'); if (a && e.button === 1) { e.preventDefault(); openPath(a.dataset.path, {newTab: true, forceNew: true}); } });

/* ---------------- file tree ---------------- */
function renderTree() {
  const root = {dirs: {}, files: []};
  for (const n of D.nodes) { if (n.virtual || (n.k === 'code' && !M.code)) continue; const parts = n.p.split('/'); let c = root; for (let i = 0; i < parts.length - 1; i++) c = c.dirs[parts[i]] = c.dirs[parts[i]] || {dirs: {}, files: [], path: parts.slice(0, i + 1).join('/')}; c.files.push(n); }
  const act = activePath(), html = [];
  const walk = (node, d) => {
    for (const name of Object.keys(node.dirs).sort((a, b) => a.localeCompare(b))) { const dn = node.dirs[name], open = OPEN.has(dn.path); html.push('<div class="tf' + (open ? ' open' : '') + '" data-folder="' + esc(dn.path) + '"><div class="tf-t" style="--d:' + d + '" role="treeitem" aria-expanded="' + open + '">' + ic('chev', 14) + '<span>' + esc(name) + '</span></div><div class="tf-c" style="--d:' + d + '">'); walk(dn, d + 1); html.push('</div></div>'); }
    for (const f of node.files.sort((a, b) => a.p.localeCompare(b.p))) html.push('<div class="tfile' + (f.p === act ? ' act' : '') + '" style="--d:' + d + '" data-path="' + esc(f.p) + '" role="treeitem" title="' + esc(f.p) + '"><span>' + esc(f.k === 'md' ? f.p.split('/').pop().replace(NOTE_EXT, '') : f.p.split('/').pop()) + '</span>' + (f.k === 'code' ? '<span class="ext">' + esc(f.p.split('.').pop()) + '</span>' : '') + '</div>');
  };
  walk(root, 0); $('#tree').innerHTML = html.join('') || '<p class="muted" style="padding:10px">No notes yet. Open a vault in Settings.</p>';
}
function markTreeActive() { const act = activePath(); $$('.tfile.act').forEach(e => e.classList.remove('act')); if (act) { const el = $$('.tfile').find(e => e.dataset.path === act); if (el) el.classList.add('act'); } }
function revealActive() { const act = activePath(); if (!act) return; const parts = act.split('/'); for (let i = 1; i < parts.length; i++) OPEN.add(parts.slice(0, i).join('/')); store.set('kv-open', [...OPEN]); renderTree(); const el = $$('.tfile').find(e => e.dataset.path === act); if (el) el.scrollIntoView({block: 'center'}); }
$('#tree').addEventListener('click', e => {
  const f = e.target.closest('.tfile'); if (f) { openPath(f.dataset.path, {newTab: e.ctrlKey || e.metaKey}); return; }
  const d = e.target.closest('.tf-t'); if (d) { const box = d.parentElement, p = box.dataset.folder; if (OPEN.has(p)) OPEN.delete(p); else OPEN.add(p); box.classList.toggle('open'); d.setAttribute('aria-expanded', box.classList.contains('open')); store.set('kv-open', [...OPEN]); }
});

/* ---------------- search pane ---------------- */
let sTimer = 0;
function runSearch() {
  const q = $('#sq').value.trim(), box = $('#sresults'); if (!q) { box.innerHTML = ''; $('#scount').textContent = ''; return; }
  const ql = q.toLowerCase(), rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'); let total = 0; const out = [];
  for (const n of D.nodes) {
    if (n.k === 'code' && !M.code) continue; const lines = n.c.split('\n'), hits = []; let cnt = (n.t.toLowerCase().includes(ql) ? 1 : 0);
    for (const ln of lines) if (ln.toLowerCase().includes(ql)) { cnt += (ln.match(rx) || []).length; if (hits.length < 3) hits.push(ln.trim()); }
    if (!cnt) continue; total += cnt;
    out.push([n.t.toLowerCase().includes(ql) ? 0 : 1, '<div class="sres"><div class="sf" data-path="' + esc(n.p) + '">' + ic(n.k === 'code' ? 'file' : 'file', 14) + '<span>' + esc(n.t) + '</span><small>' + cnt + '</small></div>' + hits.map(h => { const s = h.length > 160 ? h.slice(0, 160) + '…' : h; return '<div class="sl" data-path="' + esc(n.p) + '">' + esc(s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => '<mark>' + m + '</mark>') + '</div>'; }).join('') + '</div>']);
  }
  out.sort((a, b) => a[0] - b[0]);
  $('#scount').textContent = total ? total + ' result' + (total === 1 ? '' : 's') + ' in ' + out.length + ' note' + (out.length === 1 ? '' : 's') : 'No results. Try a shorter word.';
  box.innerHTML = out.slice(0, 120).map(x => x[1]).join('');
}
$('#sq').addEventListener('input', () => { clearTimeout(sTimer); sTimer = setTimeout(runSearch, 150); });
$('#sresults').addEventListener('click', e => { const t = e.target.closest('[data-path]'); if (t) openPath(t.dataset.path, {newTab: e.ctrlKey || e.metaKey}); });
function showLeft(pane) { LPANE = pane; $$('[data-lpane]').forEach(b => b.classList.toggle('on', b.dataset.lpane === pane)); $('#filesPane').hidden = pane !== 'files'; $('#searchPane').hidden = pane !== 'search'; if (pane === 'search') setTimeout(() => $('#sq').focus(), 30); }
$$('[data-lpane]').forEach(b => b.addEventListener('click', () => showLeft(b.dataset.lpane)));

/* ---------------- right pane ---------------- */
function plainLine(s) { return s.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a).replace(/[*`]/g, '').replace(/^\s*[-*+]\s+/, '').trim(); }
function renderRight() {
  $$('[data-rpane]').forEach(b => b.classList.toggle('on', b.dataset.rpane === RPANE));
  const t = cur(), box = $('#rpane'), n = t && t.type === 'note' && byPath[t.path];
  if (!n) { box.innerHTML = '<p class="none">Open a note to see its links and outline.</p>'; return; }
  const item = (o, snip, cls) => '<div class="bl' + (cls ? ' ' + cls : '') + '" data-path="' + esc(o.p) + '"><b>' + esc(o.t) + '</b>' + (snip ? '<p>' + snip + '</p>' : '') + '</div>';
  const names = [n.stem, n.t, ...n.al].map(x => x.toLowerCase());
  if (RPANE === 'back') {
    const from = [...(D.back[n.id] || [])].map(id => byId[id]).filter(Boolean).sort((a, b) => a.t.localeCompare(b.t));
    const un = [...(D.neigh[n.id] || new Map())].filter(([, t]) => t === 'mention').map(([id]) => byId[id]).filter(o => o && !(D.back[n.id] || new Set()).has(o.id));
    const snip = o => { const ls = o.c.split('\n').filter(l => { const ll = l.toLowerCase(); return names.some(x => ll.includes('[[' + x) || ll.includes('/' + x + ']]') || ll.includes(x)); }).slice(0, 2); return ls.map(l => { const s = plainLine(l); return esc(s.length > 150 ? s.slice(0, 150) + '…' : s); }).join('<br>'); };
    box.innerHTML = '<h5>Linked mentions<span class="n">' + from.length + '</span></h5>' + (from.map(o => item(o, snip(o))).join('') || '<p class="none">No backlinks found.</p>') +
      '<h5>Unlinked mentions<span class="n">' + un.length + '</span></h5>' + (un.map(o => item(o, snip(o), 'un')).join('') || '<p class="none">None.</p>');
  } else if (RPANE === 'out') {
    const res = n.outs.filter(o => o.to && byId[o.to]).map(o => byId[o.to]), unres = n.outs.filter(o => !o.to);
    const code = [...(D.neigh[n.id] || new Map())].filter(([, t]) => t === 'code').map(([id]) => byId[id]).filter(Boolean);
    box.innerHTML = '<h5>Links<span class="n">' + (res.length + unres.length) + '</span></h5>' + (res.map(o => item(o, esc(o.d || ''))).join('') + unres.map(o => '<div class="bl un"><b>' + esc(o.name) + '</b><p>Not created yet</p></div>').join('') || '<p class="none">No links in this note.</p>') +
      (code.length ? '<h5>Code<span class="n">' + code.length + '</span></h5>' + code.map(o => item(o, '')).join('') : '');
  } else {
    if (n.k !== 'md') { box.innerHTML = '<p class="none">Code files have no outline.</p>'; return; }
    const hs = []; let inCode = false; bodySrc(n).split('\n').forEach(l => { if (/^\s*```/.test(l)) inCode = !inCode; else if (!inCode) { const m = l.match(/^(#{1,6})\s+(.*)$/); if (m) hs.push([m[1].length, plainLine(m[2])]); } });
    box.innerHTML = hs.length ? hs.map(([lv, txt], i) => '<button class="ol" data-h="' + i + '" style="padding-left:' + (8 + (lv - 1) * 14) + 'px">' + esc(txt) + '</button>').join('') : '<p class="none">No headings in this note.</p>';
  }
}
$('#rpane').addEventListener('click', e => {
  const h = e.target.closest('[data-h]'); if (h) { const t = cur(); if (t && t.mode === 'edit') toggleMode(); const el = document.getElementById('h-' + h.dataset.h); if (el) el.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'start'}); closeDrawers(); return; }
  const b = e.target.closest('[data-path]'); if (b) openPath(b.dataset.path, {newTab: e.ctrlKey || e.metaKey});
});
$$('[data-rpane]').forEach(b => b.addEventListener('click', () => { RPANE = b.dataset.rpane; store.set('kv-rpane', RPANE); renderRight(); }));

/* ---------------- status bar ---------------- */
function renderStatus() {
  const t = cur(), n = t && t.type === 'note' && byPath[t.path], lc = localCount(), parts = [];
  if (lc) parts.push('<button data-cmd="settings" title="Changes saved only in this browser">● ' + lc + ' local change' + (lc === 1 ? '' : 's') + '</button>');
  if (MODE === 'imported') parts.push('<button data-cmd="settings">Viewing ' + esc(VAULT.name) + '</button>');
  if (n) { const txt = n.k === 'md' ? stripFM(n.c) : n.c, words = (txt.match(/\S+/g) || []).length; parts.push((D.back[n.id] ? D.back[n.id].size : 0) + ' backlinks', words.toLocaleString() + ' words', txt.length.toLocaleString() + ' characters'); }
  else { const mdc = D.nodes.filter(x => x.k === 'md' && !x.virtual).length; parts.push(mdc + ' notes', D.links.length.toLocaleString() + ' links'); }
  $('#status').innerHTML = parts.map(p => '<span>' + p + '</span>').join('');
}

/* ---------------- graph view ---------------- */
let ENG = null; const GS = {hover: null, sel: null, focus: false, filter: null};
let pvTimer = 0;
function previewHTML(n) { return '<div class="doc"><div class="ititle">' + esc(n.t) + '</div>' + (n.k === 'md' ? '<div class="md">' + md(bodySrc(n).slice(0, 1400)) + '</div>' : '<div class="pre"><pre><code>' + esc(n.c.slice(0, 900)) + '</code></pre></div>') + '</div>'; }
function showPreview(n, x, y) { const el = $('#preview'); el.innerHTML = previewHTML(n); el.hidden = false; const w = 380, h = Math.min(340, el.offsetHeight); el.style.left = Math.min(innerWidth - w - 10, x + 16) + 'px'; el.style.top = Math.max(10, Math.min(innerHeight - h - 10, y + 16)) + 'px'; }
function hidePreview() { clearTimeout(pvTimer); $('#preview').hidden = true; }
function initEngine() {
  if (!window.VaultGL) return;
  ENG = window.VaultGL($('#graphView'), {
    labelOf: name => name === 'Core' ? 'Home' : name.split('/').pop(),
    countOf: g => { const k = g.nodes.filter(n => !n.virtual).length; return g.name === 'Core' ? 'start here' : k + (g.code ? (k === 1 ? ' file' : ' files') : (k === 1 ? ' note' : ' notes')); },
    avoid: () => { const host = $('#graphView').getBoundingClientRect(), r = $('#gctl').getBoundingClientRect(); return [[r.left - host.left + r.width / 2, r.top - host.top + r.height / 2, r.width / 2, r.height / 2]]; },
    onHover: (id, x, y) => { clearTimeout(pvTimer); if (!id || COARSE) { $('#preview').hidden = true; return; } pvTimer = setTimeout(() => showPreview(byId[id], x, y), 380); },
    onClick: id => {
      hidePreview();
      if (!id) { GS.sel = null; GS.focus = false; ENG.setState(GS); $('#pcard').hidden = true; $('#gFocus').classList.remove('on'); return; }
      GS.sel = id; ENG.setState(GS);
      if (COARSE || phone()) { const n = byId[id]; const pc = $('#pcard'); pc.innerHTML = '<h4>' + esc(n.t) + '</h4><p>' + esc(n.d || plainLine(bodySrc(n).split('\n').filter(l => l.trim()).slice(0, 2).join(' ')).slice(0, 220)) + '</p><div class="btns"><button class="btn" data-pc="focus">Focus</button><button class="btn" data-pc="close">Close</button><button class="btn cta" data-pc="open">Open note</button></div>'; pc.hidden = false; }
      else openPath(byId[id].p, {newTab: true});
    },
    onFps: f => { if (M.fps) $('#gstats').dataset.fps = f + ' fps'; graphStats(); }
  });
  if (!ENG.ok) { ENG = null; $('#graphView').insertAdjacentHTML('beforeend', '<div class="empty-state"><div><h2>The 3D map can\'t run here</h2><p>This browser doesn\'t support WebGL. The notes, search and editing still work.</p></div></div>'); return; }
  ENG.setMap(M); ENG.setLook(G, false);
}
$('#pcard').addEventListener('click', e => {
  const b = e.target.closest('[data-pc]'); if (!b) return; const id = GS.sel;
  if (b.dataset.pc === 'open' && id) { $('#pcard').hidden = true; openPath(byId[id].p, {newTab: true}); }
  else if (b.dataset.pc === 'focus' && id) { GS.focus = true; ENG.setState(GS); ENG.flyTo(id); $('#pcard').hidden = true; $('#gFocus').classList.add('on'); }
  else { $('#pcard').hidden = true; }
});
function graphStats() {
  const mdc = D.nodes.filter(n => n.k === 'md' && !n.virtual).length, cf = D.nodes.filter(n => n.k === 'code').length, fc = D.order.length;
  const vis = D.links.filter(l => { const a = byId[l.a], b = byId[l.b]; return (M.code || (a.k !== 'code' && b.k !== 'code')) && (M.mention || l.t !== 'mention'); }).length;
  $('#gstats').textContent = mdc + ' notes' + (cf && M.code ? ' · ' + cf + ' code files' : '') + ' · ' + fc + ' folders · ' + vis.toLocaleString() + ' links' + (M.fps && $('#gstats').dataset.fps ? ' · ' + $('#gstats').dataset.fps : '');
}
$('#ghint').textContent = COARSE ? 'Drag to spin · pinch to zoom · tap a point' : 'Drag to spin · right drag to move · scroll to zoom · click a point to open it · hover to preview';
$('#gReset').addEventListener('click', () => { if (!ENG) return; GS.focus = false; ENG.setState(GS); ENG.reset(); $('#gFocus').classList.remove('on'); });
$('#gFocus').addEventListener('click', toggleFocus);
function toggleFocus() { if (!ENG) return; if (!GS.sel) { const p = TABS.filter(t => t.type === 'note').map(t => t.path).pop(); if (p && byPath[p]) GS.sel = byPath[p].id; } if (!GS.sel) { notice('Click a point or open a note first.'); return; } GS.focus = !GS.focus; ENG.setState(GS); if (GS.focus) ENG.flyTo(GS.sel); $('#gFocus').classList.toggle('on', GS.focus); }
function showInGraph(path) { const n = byPath[path]; if (!n) return; openGraph(); GS.sel = n.id; GS.focus = true; $('#gFocus').classList.add('on'); if (ENG) { ENG.setState(GS); requestAnimationFrame(() => { ENG.resize(); ENG.flyTo(n.id); }); } }
$('#gSet').addEventListener('click', () => { const p = $('#gpanel'); p.hidden = !p.hidden; $('#gSet').classList.toggle('on', !p.hidden); if (!p.hidden) buildGraphPanel(); });
const SECS = Object.assign({scene: true, look: true, shape: false, display: false, filters: false}, store.get('kv-gsec') || {});
let lookTimer = 0;
function lookChanged(immediate) { saveLook(); document.documentElement.style.setProperty('--gacc', G.arm); clearTimeout(lookTimer); const go = () => { if (ENG) ENG.setLook(G); graphStats(); }; if (immediate) go(); else lookTimer = setTimeout(go, 90); }
function buildGraphPanel() {
  const sec = (key, title, inner) => '<div class="gsec' + (SECS[key] ? ' open' : '') + '" data-sec="' + key + '"><button type="button">' + ic('chev', 14) + title + '</button><div>' + inner + '</div></div>';
  const slider = (obj, k, label, min, max, step) => '<label class="srow">' + label + '<output data-o="' + k + '">' + (k === 'arms' ? obj[k] : Number(obj[k]).toFixed(step < .2 ? 1 : 2) + '×') + '</output><input type="range" data-s="' + (obj === G ? 'g' : 'm') + ':' + k + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + obj[k] + '"></label>';
  const tg = (obj, k, label) => '<label class="tg">' + label + '<input type="checkbox" data-t="' + (obj === G ? 'g' : 'm') + ':' + k + '"' + (obj[k] ? ' checked' : '') + '></label>';
  const scene = '<div class="scenes">' + SCENES.map(([k, name, , bg]) => '<button type="button" class="scn' + (G.scene === k ? ' on' : '') + '" data-scene="' + k + '"><i style="background:' + bg + '"></i>' + name + '</button>').join('') + '</div>';
  const look = '<div class="themes">' + Object.entries(THEMES).map(([k, t]) => '<button type="button" class="th' + (G.theme === k ? ' on' : '') + '" data-theme="' + k + '" title="' + t.name + '" style="background:radial-gradient(circle,' + t.core + ' 0 12%,' + t.arm + ' 32%,' + t.arm2 + ' 58%,' + t.bg + ' 85%)"></button>').join('') + '</div>' +
    '<div class="colors">' + COLS.map(([k, l]) => '<label class="col">' + l + '<input type="color" data-c="' + k + '" value="' + G[k] + '"></label>').join('') + '</div>' +
    '<div class="btns" style="justify-content:flex-start;margin-top:10px"><button class="btn" type="button" data-g="surprise">Surprise me</button><button class="btn" type="button" data-g="resetlook">Reset look</button></div>';
  const shape = (G.scene === 'galaxy' ? slider(G, 'arms', 'Spiral arms', 1, 6, 1) + slider(G, 'twist', 'Arm twist', 0, 2.5, .1) : '') + slider(G, 'stars', 'Particles', .3, 2, .1) + slider(G, 'nebula', 'Glow clouds', 0, 2, .1) + slider(G, 'glow', G.scene === 'body' ? 'Heart glow' : G.scene === 'blackhole' ? 'Light ring' : 'Core glow', 0, 2, .1) + slider(G, 'sky', 'Background stars', 0, 2, .1) + slider(G, 'spin', 'Spin speed', 0, 3, .25) + tg(G, 'twinkle', 'Twinkling stars');
  const display = slider(M, 'link', 'Link brightness', 0, 2.5, .1) + slider(M, 'size', 'Note size', .5, 2, .1) + tg(M, 'labels', 'Folder labels') + tg(M, 'rings', 'Orbit rings') + tg(M, 'beads', G.scene === 'brain' || G.scene === 'body' ? 'Signals along links' : 'Moving lights') + tg(M, 'folders', 'Colour notes by folder') + tg(M, 'fps', 'Show frame rate');
  const filters = '<input class="gfilter" id="gfilter" type="search" placeholder="Search files…" value="' + esc(GFILTER) + '" aria-label="Filter the graph">' + tg(M, 'code', 'Code files') + tg(M, 'mention', 'Mentions (notes that name each other)');
  $('#gpanel').innerHTML = sec('scene', 'Scene', scene) + sec('look', 'Look', look) + sec('shape', 'Shape', shape) + sec('display', 'Display', display) + sec('filters', 'Filters', filters);
}
let GFILTER = '';
$('#gpanel').addEventListener('click', e => {
  const s = e.target.closest('.gsec>button'); if (s) { const box = s.parentElement, k = box.dataset.sec; box.classList.toggle('open'); SECS[k] = box.classList.contains('open'); store.set('kv-gsec', SECS); return; }
  const sc = e.target.closest('[data-scene]'); if (sc) { const def = SCENES.find(x => x[0] === sc.dataset.scene); G.scene = def[0]; Object.assign(G, THEMES[def[2]], {theme: def[2]}); GS.focus = false; $('#gFocus').classList.remove('on'); lookChanged(true); buildGraphPanel(); return; }
  const th = e.target.closest('[data-theme]'); if (th) { Object.assign(G, THEMES[th.dataset.theme], {theme: th.dataset.theme}); lookChanged(true); buildGraphPanel(); return; }
  const g = e.target.closest('[data-g]'); if (!g) return;
  if (g.dataset.g === 'resetlook') { const sceneKeep = G.scene, def = SCENES.find(x => x[0] === sceneKeep); Object.assign(G, gDef(), THEMES[def[2]], {scene: sceneKeep, theme: def[2]}); Object.assign(M, MDEF); ENG && ENG.setMap(M); renderTree(); lookChanged(true); buildGraphPanel(); }
  else { const r = Math.random, h = () => '#' + [0, 0, 0].map(() => Math.floor(80 + r() * 175).toString(16).padStart(2, '0')).join(''); Object.assign(G, {theme: 'custom', neb: h(), arm2: h(), arm: h(), arms: 2 + Math.floor(r() * 4), twist: +(0.4 + r() * 1.6).toFixed(1), nebula: +(0.6 + r() * 1.2).toFixed(1)}); lookChanged(true); buildGraphPanel(); }
});
$('#gpanel').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.s) { const [o, k] = t.dataset.s.split(':'), obj = o === 'g' ? G : M; obj[k] = +t.value; const out = $('#gpanel [data-o="' + k + '"]'); if (out) out.textContent = k === 'arms' ? obj[k] : Number(obj[k]).toFixed(+t.step < .2 ? 1 : 2) + '×'; if (o === 'g') { if (k === 'spin' || k === 'glow') { saveLook(); ENG && ENG.setLook(G, false); } else lookChanged(); } else { saveLook(); ENG && ENG.setMap(M); } }
  else if (t.dataset.c) { G[t.dataset.c] = t.value; G.theme = 'custom'; $$('#gpanel .th').forEach(x => x.classList.remove('on')); if (t.dataset.c === 'note' || t.dataset.c === 'link') { saveLook(); ENG && ENG.setLook(G, false); ENG && ENG.setMap(M); } else lookChanged(); }
  else if (t.id === 'gfilter') { GFILTER = t.value; const q = GFILTER.trim().toLowerCase(); GS.filter = q ? new Set(D.nodes.filter(n => n.t.toLowerCase().includes(q) || n.p.toLowerCase().includes(q)).map(n => n.id)) : null; ENG && ENG.setState(GS); }
});
$('#gpanel').addEventListener('change', e => { const t = e.target; if (!t.dataset.t) return; const [o, k] = t.dataset.t.split(':'), obj = o === 'g' ? G : M; obj[k] = t.checked; saveLook(); if (o === 'g') ENG && ENG.setLook(G, false); else { ENG && ENG.setMap(M); if (k === 'code') renderTree(); graphStats(); } });

/* ---------------- modals ---------------- */
let MODAL = null;
function openModal(el) { closeModal(); const bg = document.createElement('div'); bg.id = 'modalBg'; bg.append(el); document.body.append(bg); bg.addEventListener('mousedown', e => { if (e.target === bg) closeModal(); }); MODAL = bg; return bg; }
function closeModal() { if (MODAL) { MODAL.remove(); MODAL = null; } }
function confirmBox(title, text, ok, danger) {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="dlg"><h3></h3><p></p><div class="btns"><button class="btn" data-no>Cancel</button><button class="btn ' + (danger ? 'warn' : 'cta') + '" data-yes></button></div></div>';
    m.querySelector('h3').textContent = title; m.querySelector('p').textContent = text; m.querySelector('[data-yes]').textContent = ok || 'OK';
    const bg = openModal(m); const done = v => { closeModal(); res(v); };
    m.querySelector('[data-yes]').onclick = () => done(true); m.querySelector('[data-no]').onclick = () => done(false); bg.addEventListener('mousedown', e => { if (e.target === bg) res(false); });
    m.querySelector('[data-yes]').focus();
  });
}
function promptList({placeholder, items, foot}) {
  const m = document.createElement('div'); m.className = 'modal prompt'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<input type="text" placeholder="' + esc(placeholder) + '" autocomplete="off" spellcheck="false" aria-label="' + esc(placeholder) + '"><div class="plist" role="listbox"></div><div class="pfoot">' + foot + '</div>';
  openModal(m); const inp = m.querySelector('input'), list = m.querySelector('.plist'); let cur = 0, rows = [];
  const draw = () => { rows = items(inp.value.trim()); cur = Math.min(cur, Math.max(0, rows.length - 1)); list.innerHTML = rows.map((r, i) => '<div class="pi' + (i === cur ? ' sel' : '') + '" data-i="' + i + '" role="option"><span class="pt">' + r.title + '</span>' + (r.hint ? '<small>' + r.hint + '</small>' : '') + (r.kbd ? '<kbd>' + esc(r.kbd) + '</kbd>' : '') + '</div>').join('') || '<div class="pi"><span class="pt muted">No matches</span></div>'; };
  const run = (i, ev) => { const r = rows[i]; if (r) { closeModal(); r.run(ev || {}); } };
  inp.addEventListener('input', () => { cur = 0; draw(); });
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % Math.max(1, rows.length); draw(); const s = list.querySelector('.sel'); if (s) s.scrollIntoView({block: 'nearest'}); } else if (e.key === 'Enter') { e.preventDefault(); run(cur, e); } else if (e.key === 'Escape') closeModal(); });
  list.addEventListener('click', e => { const r = e.target.closest('[data-i]'); if (r) run(+r.dataset.i, e); });
  draw(); setTimeout(() => inp.focus(), 10);
}
function quickSwitcher() {
  const notes = D.nodes.filter(n => !n.virtual && (n.k === 'md' || M.code));
  promptList({placeholder: 'Find or create a note…', foot: '<span>↑↓ to navigate</span><span>↵ to open</span><span>ctrl ↵ to open in new tab</span><span>esc to dismiss</span>', items: q => {
    const ql = q.toLowerCase(), sub = (s, p) => { let j = 0; for (const ch of s) if (ch === p[j]) j++; return j === p.length; };
    let rows = notes.map(n => { const t = n.t.toLowerCase(); const s = !q ? 3 : t.startsWith(ql) ? 0 : t.includes(ql) ? 1 : n.p.toLowerCase().includes(ql) || n.al.some(a => a.toLowerCase().includes(ql)) ? 2 : sub(t, ql) ? 3 : 9; return [s, n]; }).filter(x => x[0] < 9);
    if (!q) { const recent = TABS.filter(t => t.type === 'note' && byPath[t.path]).map(t => byPath[t.path]); rows = [...recent.map(n => [-1, n]), ...rows.filter(x => !recent.includes(x[1]))]; }
    rows.sort((a, b) => a[0] - b[0] || a[1].t.localeCompare(b[1].t));
    const out = rows.slice(0, 60).map(([, n]) => ({title: esc(n.t), hint: esc(n.p.split('/').slice(0, -1).join(' / ')), run: ev => openPath(n.p, {newTab: ev.ctrlKey || ev.metaKey})}));
    if (q && !notes.some(n => n.t.toLowerCase() === ql)) out.push({title: 'Create new note: <b>' + esc(q) + '</b>', hint: 'in the vault root', run: () => createNote('', q)});
    return out;
  }});
}
const COMMANDS = [
  ['Open graph view', '', () => openGraph()], ['Open quick switcher', 'Ctrl+O', () => quickSwitcher()], ['Search: search in all notes', 'Ctrl+Shift+F', () => { P.left = true; applyPrefs(); showLeft('search'); openDrawer('left'); }],
  ['Create new note', '', () => newNoteDialog()], ['Toggle reading view / editing view', 'Ctrl+E', () => toggleMode()], ['Show current note in graph', '', () => { const p = activePath(); if (p) showInGraph(p); else notice('Open a note first.'); }],
  ['Copy current note for AI', '', () => copyNote()], ['Copy memory pack for AI', '', () => copyPack()], ['Open random note', '', () => randomNote()],
  ['Toggle left sidebar', '', () => toggleSide('left')], ['Toggle right sidebar', '', () => toggleSide('right')], ['Close current tab', '', () => closeTab(ACT)],
  ['Graph: reset view', 'R', () => { openGraph(); ENG && ENG.reset(); }], ['Graph: next scene', '', () => { const i = SCENES.findIndex(s => s[0] === G.scene), def = SCENES[(i + 1) % SCENES.length]; G.scene = def[0]; Object.assign(G, THEMES[def[2]], {theme: def[2]}); openGraph(); lookChanged(true); if (!$('#gpanel').hidden) buildGraphPanel(); notice('Scene: ' + def[1]); }],
  ['Download vault (.zip)', '', () => downloadVault()], ['Files: reveal active note', '', () => { P.left = true; applyPrefs(); showLeft('files'); revealActive(); openDrawer('left'); }], ['Open settings', '', () => openSettings()]
];
function commandPalette() { promptList({placeholder: 'Select a command…', foot: '<span>↑↓ to navigate</span><span>↵ to use</span><span>esc to dismiss</span>', items: q => { const ql = q.toLowerCase(); return COMMANDS.filter(c => !q || c[0].toLowerCase().includes(ql)).map(([name, kbd, run]) => ({title: esc(name), kbd, run})); }}); }
function newNoteDialog(folder) {
  const t = cur(), def = folder ?? (t && t.type === 'note' && t.path && t.path.includes('/') ? t.path.split('/').slice(0, -1).join('/') : '');
  const folders = [...new Set(D.nodes.filter(n => n.k === 'md' && !n.virtual && n.p.includes('/')).map(n => n.p.split('/').slice(0, -1).join('/')))].sort();
  const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<form class="dlg" autocomplete="off"><h3>New note</h3><label for="nnT">Name</label><input type="text" id="nnT" placeholder="Untitled" required><label for="nnF">Folder</label><input type="text" id="nnF" list="nnL" placeholder="Vault root"><datalist id="nnL">' + folders.map(f => '<option value="' + esc(f) + '">').join('') + '</datalist><p class="err" id="nnE" hidden></p><div class="btns"><button type="button" class="btn" data-no>Cancel</button><button type="submit" class="btn cta">Create</button></div></form>';
  openModal(m); m.querySelector('#nnF').value = def; m.querySelector('[data-no]').onclick = closeModal; setTimeout(() => m.querySelector('#nnT').focus(), 10);
  m.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const err = createNote(m.querySelector('#nnF').value, m.querySelector('#nnT').value); if (err) { const el = m.querySelector('#nnE'); el.textContent = err; el.hidden = false; } else closeModal(); });
}
function createNote(folder, title) {
  const cleanP = s => s.replace(/[\\:*?"<>|#^[\]]/g, '').trim();
  folder = folder.split('/').map(cleanP).filter(Boolean).join('/'); title = cleanP(title.replace(/\//g, '-'));
  if (!title) return 'Give the note a name.';
  const path = (folder ? folder + '/' : '') + title + '.md';
  if (VAULT.files.some(f => f.path.toLowerCase() === path.toLowerCase())) return 'A note called "' + title + '" is already in that folder.';
  writeNote(path, '---\nname: ' + slug(title) + '\ndescription: \naliases: []\n---\n# ' + title + '\n\n- \n');
  refresh({keepNote: true}); if (folder) { const parts = folder.split('/'); for (let i = 1; i <= parts.length; i++) OPEN.add(parts.slice(0, i).join('/')); store.set('kv-open', [...OPEN]); renderTree(); }
  openPath(path, {mode: 'edit', newTab: !!(cur() && cur().type === 'graph')}); return null;
}
async function deleteActive() {
  const p = activePath(), n = p && byPath[p]; if (!n || n.virtual || n.k !== 'md') return;
  if (!(await confirmBox('Delete "' + n.t + '"?', 'It is removed from this browser\'s copy of the vault. The GitHub copy stays until the change is pushed.', 'Delete', true))) return;
  pendingEdit = null; removeNote(p); TABS = TABS.filter(t => t.path !== p); if (!TABS.length) TABS.push({type: 'graph'}); ACT = Math.min(ACT, TABS.length - 1); refresh(); notice('Deleted "' + n.t + '"');
}
function copyNote() { const p = activePath(), n = p && byPath[p]; if (!n) { notice('Open a note first.'); return; } copyText('# ' + n.t + '\n(from my vault: ' + n.p + ')\n\n' + n.c).then(ok => notice(ok ? 'Copied. Paste it into your AI chat.' : "Couldn't copy here.")); }
function memoryPack() {
  const notes = D.nodes.filter(n => n.k === 'md' && !n.virtual).sort((a, b) => a.p.localeCompare(b.p));
  const core = notes.filter(n => /^about( me)?$/i.test(n.r) || /^(profile|preferences)$/i.test(n.stem));
  let s = '# Memory pack: ' + VAULT.name + '\nRead this first. It lists every note in my vault with a one-line description. Ask me for any note you need by its path and I will paste it. Follow my preferences.\n\n## All notes\n' + notes.map(n => '- ' + n.p + (n.d ? ': ' + n.d : '')).join('\n') + '\n';
  for (const n of core) s += '\n## ' + n.p + '\n' + stripFM(n.c).trim() + '\n'; return s;
}
function copyPack() { copyText(memoryPack()).then(ok => notice(ok ? 'Memory pack copied. Paste it into a new AI chat.' : "Couldn't copy here.")); }
function randomNote() { const ns = D.nodes.filter(n => n.k === 'md' && !n.virtual); if (ns.length) openPath(ns[Math.floor(Math.random() * ns.length)].p); }
function downloadVault() { download(makeZip(VAULT.files, slug(VAULT.name) || 'vault'), (slug(VAULT.name) || 'vault') + '.zip'); }
function downloadChanges() {
  const files = Object.entries(OVER.changed).map(([path, text]) => ({path, text}));
  if (OVER.deleted.length) files.push({path: 'DELETED NOTES.txt', text: 'Delete these notes from the repo:\n' + OVER.deleted.join('\n') + '\n'});
  if (!files.length) { notice('No local changes.'); return; } download(makeZip(files, 'vault-changes'), 'vault-changes.zip');
}
function openMore(btn) {
  const p = activePath(), n = p && byPath[p]; if (!n) return;
  const items = [['graph', 'Show in graph', () => showInGraph(p)], ['copy', 'Copy for AI', copyNote], ['download', 'Download this note', () => download(new Blob([n.c], {type: 'text/markdown'}), n.p.split('/').pop())], ['folder', 'Reveal in file explorer', () => { P.left = true; applyPrefs(); showLeft('files'); revealActive(); openDrawer('left'); }]];
  if (n.k === 'md' && !n.virtual) items.push(null, ['trash', 'Delete note', deleteActive, 'danger']);
  menu(btn, items);
}
function menu(anchor, items) {
  closeMenu(); const m = document.createElement('div'); m.className = 'menu'; m.setAttribute('role', 'menu');
  m.innerHTML = items.map((it, i) => it ? '<button type="button" role="menuitem" data-mi="' + i + '"' + (it[3] ? ' class="' + it[3] + '"' : '') + '>' + ic(it[0], 16) + esc(it[1]) + '</button>' : '<hr>').join('');
  document.body.append(m); const r = anchor.getBoundingClientRect(); m.style.top = Math.min(innerHeight - m.offsetHeight - 8, r.bottom + 4) + 'px'; m.style.left = Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.right - m.offsetWidth)) + 'px';
  m.addEventListener('click', e => { const b = e.target.closest('[data-mi]'); if (b) { closeMenu(); items[+b.dataset.mi][2](); } }); MENU = m;
  setTimeout(() => document.addEventListener('mousedown', closeMenuOut, {once: true}), 0);
}
let MENU = null; function closeMenu() { if (MENU) { MENU.remove(); MENU = null; } } function closeMenuOut(e) { if (MENU && !MENU.contains(e.target)) closeMenu(); else if (MENU) setTimeout(() => document.addEventListener('mousedown', closeMenuOut, {once: true}), 0); }
function tabsSheet() {
  promptList({placeholder: 'Open tabs…', foot: '<span>↵ to switch</span><span>esc to dismiss</span>', items: q => TABS.map((t, i) => [t, i]).filter(([t]) => !q || tabTitle(t).toLowerCase().includes(q.toLowerCase())).map(([t, i]) => ({title: (i === ACT ? '● ' : '') + esc(tabTitle(t)), hint: t.type === 'graph' ? 'Graph view' : esc((t.path || '').split('/').slice(0, -1).join(' / ')), run: () => activate(i)})).concat(TABS.length > 1 ? [{title: 'Close all other tabs', run: () => { TABS = [cur()]; ACT = 0; activate(0); }}] : [])});
}

/* ---------------- settings ---------------- */
let SET = 'vault';
function openSettings(section) {
  SET = section || SET; closeDrawers();
  const m = document.createElement('div'); m.className = 'modal settings'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Settings');
  m.innerHTML = '<nav class="snav"><h6>Options</h6><button data-set="vault">Vault</button><button data-set="look">Appearance</button><button data-set="keys">Hotkeys</button><button data-set="about">About</button></nav><div class="sbody"></div>';
  openModal(m); drawSettings(m);
  m.addEventListener('click', e => { const s = e.target.closest('[data-set]'); if (s) { SET = s.dataset.set; drawSettings(m); return; } const a = e.target.closest('[data-sa]'); if (a) settingAction(a.dataset.sa, m); });
  m.addEventListener('input', e => { const t = e.target; if (t.id === 'pAcc') { P.accent = t.value; applyPrefs(); } else if (t.id === 'pFs') { P.fs = +t.value; $('#pFsO').textContent = P.fs + 'px'; applyPrefs(); } });
  m.addEventListener('change', e => { if (e.target.id === 'pRead') { P.readable = e.target.checked; applyPrefs(); } });
}
function drawSettings(m) {
  $$('[data-set]', m).forEach(b => b.classList.toggle('on', b.dataset.set === SET));
  const row = (title, sub, ctl) => '<div class="set"><div class="si"><b>' + title + '</b><span>' + sub + '</span></div><div class="sc">' + ctl + '</div></div>';
  const btn = (a, t, cls, dis) => '<button class="btn' + (cls ? ' ' + cls : '') + '" data-sa="' + a + '"' + (dis ? ' disabled' : '') + '>' + t + '</button>';
  let h = '';
  if (SET === 'vault') {
    const lc = localCount(), built = REPO && REPO.built ? new Date(REPO.built) : null;
    h = '<h2>Vault</h2>' +
      row('Your notes', MODE === 'imported' ? 'Showing "' + esc(VAULT.name) + '", opened from this device. Your own vault is not changed.' : REPO ? 'From GitHub (Hckemlq2/kyle-vault' + (REPO.commit ? ', ' + esc(REPO.commit) : '') + ')' + (built ? ', built ' + esc(built.toLocaleString()) : '') + '. When the repo changes, this site rebuilds by itself.' : 'No notes are built into this page.', MODE === 'imported' ? btn('back', 'Back to my vault', 'cta') + btn('forgetImp', 'Remove it from this browser') : '') +
      (MODE === 'repo' ? row('Local changes', lc ? lc + ' change' + (lc === 1 ? '' : 's') + ' saved only in this browser. Download them, then add them to the repo (or ask Claude to).' : 'Edits you make here are saved in this browser only, until they go to GitHub.', btn('dlChanges', 'Download changes', '', !lc) + btn('discard', 'Discard changes', 'warn', !lc)) : '') +
      row('Download vault', 'Every note as a .zip. Unzip it and choose "Open folder as vault" in Obsidian.', btn('dlAll', 'Download (.zip)')) +
      row('Memory pack for AI', 'Copies a list of every note with its description, plus your About me notes. Paste it into a new chat.', btn('pack', 'Copy')) +
      row('Open another vault', 'Look at a vault from this device: a folder, a .zip or some .md files. It stays in this browser.', btn('pickDir', 'Folder') + btn('pickZip', '.zip') + btn('pickMd', 'Notes'));
  } else if (SET === 'look') {
    h = '<h2>Appearance</h2>' + row('Accent colour', 'Links, buttons and highlights.', '<input type="color" id="pAcc" value="' + P.accent + '" aria-label="Accent colour">' + btn('accReset', 'Reset')) +
      row('Font size', 'Size of note text.', '<input type="range" id="pFs" min="13" max="22" step="1" value="' + P.fs + '" aria-label="Font size"><output id="pFsO">' + P.fs + 'px</output>') +
      row('Readable line length', 'Keep notes in a comfortable column instead of the full width.', '<label class="tg" style="margin:0"><input type="checkbox" id="pRead"' + (P.readable ? ' checked' : '') + ' aria-label="Readable line length"></label>') +
      row('Graph look', 'Scene, colours and shape are in the graph view: open it and click the gear.', btn('graphSet', 'Open graph settings'));
  } else if (SET === 'keys') {
    h = '<h2>Hotkeys</h2>' + [['Quick switcher', 'Ctrl/Cmd + O'], ['Command palette', 'Ctrl/Cmd + P'], ['Reading / editing view', 'Ctrl/Cmd + E'], ['Search in all notes', 'Ctrl/Cmd + Shift + F'], ['Graph: focus on note', 'F'], ['Graph: reset view', 'R'], ['Close menus and dialogs', 'Esc']].map(([a, k]) => row(a, '', '<span class="pill">' + k + '</span>')).join('');
  } else {
    h = '<h2>About</h2><p class="muted" style="font-size:14px;line-height:1.6">This is Kyle\'s vault: notes on every Roblox game, website, school project, video niche, every video made with its script, the recipes for each video style, build notes and code. The notes live in the private GitHub repo Hckemlq2/kyle-vault and this site is built from it. The graph can be a galaxy, a black hole, a sun, a brain or a human body.</p>';
  }
  $('.sbody', m).innerHTML = h;
}
async function settingAction(a, m) {
  if (a === 'dlChanges') downloadChanges();
  else if (a === 'discard') { if (await confirmBox('Discard local changes?', 'Notes go back to the GitHub version. This can\'t be undone.', 'Discard', true)) { OVER = {changed: {}, deleted: []}; await saveOver(); refresh(); notice('Local changes discarded'); } }
  else if (a === 'dlAll') downloadVault();
  else if (a === 'pack') copyPack();
  else if (a === 'pickDir') $('#fDir').click(); else if (a === 'pickZip') $('#fZip').click(); else if (a === 'pickMd') $('#fMd').click();
  else if (a === 'back') { MODE = 'repo'; store.set('kv-mode', MODE); closeModal(); resetWorkspace(); refresh({resetView: true}); notice('Back to ' + VAULT.name); return; }
  else if (a === 'forgetImp') { await dbDel('imported-v1'); IMP = null; MODE = 'repo'; store.set('kv-mode', MODE); closeModal(); resetWorkspace(); refresh({resetView: true}); return; }
  else if (a === 'accReset') { P.accent = PDEF.accent; applyPrefs(); }
  else if (a === 'graphSet') { closeModal(); openGraph(); $('#gpanel').hidden = false; $('#gSet').classList.add('on'); buildGraphPanel(); return; }
  if (MODAL) drawSettings($('.modal', MODAL) || m);
}

/* ---------------- sidebars (desktop toggles, phone drawers) ---------------- */
function toggleSide(side) { if (phone()) { openDrawer(side); return; } P[side] = !P[side]; applyPrefs(); setTimeout(() => ENG && ENG.resize(), 20); }
function openDrawer(side) { if (!phone()) return; $('#app').classList.toggle('mleft', side === 'left' && !$('#app').classList.contains('mleft')); $('#app').classList.toggle('mright', side === 'right' && !$('#app').classList.contains('mright')); }
function closeDrawers() { $('#app').classList.remove('mleft', 'mright'); }
$('#scrim').addEventListener('click', closeDrawers);

/* ---------------- commands and keys ---------------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-cmd]'); if (!c) return; const cmd = c.dataset.cmd;
  ({graph: openGraph, switcher: quickSwitcher, palette: commandPalette, 'new': () => newNoteDialog(), pack: copyPack, random: randomNote, settings: () => openSettings(), back: () => navHist(-1), fwd: () => navHist(1), mode: toggleMode,
    more: () => openMore(c), tabs: tabsSheet, collapse: () => { OPEN.clear(); store.set('kv-open', []); renderTree(); }, reveal: revealActive, 'toggle-left': () => toggleSide('left'), 'm-left': () => openDrawer('left'), 'm-right': () => openDrawer('right')}[cmd] || (() => {}))();
});
document.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (e.key === 'Escape') { if (MENU) closeMenu(); else if (MODAL) closeModal(); else if (!$('#gpanel').hidden) { $('#gpanel').hidden = true; $('#gSet').classList.remove('on'); } else closeDrawers(); hidePreview(); return; }
  if (MODAL) return;
  if (mod && k === 'o') { e.preventDefault(); quickSwitcher(); return; }
  if (mod && k === 'p') { e.preventDefault(); commandPalette(); return; }
  if (mod && k === 'e') { e.preventDefault(); toggleMode(); return; }
  if (mod && e.shiftKey && k === 'f') { e.preventDefault(); P.left = true; applyPrefs(); showLeft('search'); return; }
  if (e.target.closest && e.target.closest('input,textarea,select')) return;
  const t = cur();
  if (t && t.type === 'graph' && !mod) { if (k === 'f') toggleFocus(); else if (k === 'r') { GS.focus = false; ENG && (ENG.setState(GS), ENG.reset()); $('#gFocus').classList.remove('on'); } }
  if (e.altKey && e.key === 'ArrowLeft') navHist(-1); else if (e.altKey && e.key === 'ArrowRight') navHist(1);
});
$('#noteView').addEventListener('mouseover', e => { const a = e.target.closest('a.wl'); if (!a || COARSE) return; clearTimeout(pvTimer); pvTimer = setTimeout(() => { const n = byPath[a.dataset.path]; if (n) { const r = a.getBoundingClientRect(); showPreview(n, r.left, r.bottom); } }, 450); });
$('#noteView').addEventListener('mouseout', e => { if (e.target.closest('a.wl')) hidePreview(); });
addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id && byId[id] && activePath() !== byId[id].p) openPath(byId[id].p); });
addEventListener('beforeunload', () => flushEdit());

/* ---------------- refresh everything after the notes change ---------------- */
function refresh(opt = {}) {
  compose(); D = buildGraph(VAULT.files); byId = {}; byPath = {}; D.nodes.forEach(n => { byId[n.id] = n; byPath[n.p] = n; }); LK = D.lk;
  TABS.forEach(t => { if (t.homeLater) { t.path = D.home ? byId[D.home].p : null; t.hist = t.path ? [t.path] : []; t.pos = 0; delete t.homeLater; } }); TABS = TABS.filter(t => t.type === 'graph' || t.path);
  if (GS.sel && !byId[GS.sel]) { GS.sel = null; GS.focus = false; }
  if (ENG) ENG.setGraph({nodes: D.nodes, links: D.links, home: D.home, order: D.order}, !opt.resetView);
  $('#vname').textContent = VAULT.name; document.title = VAULT.name.replace(/^./, c => c.toUpperCase()) + ' · ' + (cur() ? tabTitle(cur()) : '');
  renderTree(); renderTabs();
  const t = cur(); if (opt.keepNote && t && t.type === 'note' && t.mode === 'edit' && $('#ed')) { markTreeActive(); renderRight(); renderStatus(); } else renderView();
  graphStats(); syncEngineActive(); saveTabs();
  if ($('#sq').value) runSearch();
}

/* ---------------- boot ---------------- */
async function boot() {
  paintIcons(); applyPrefs();
  const [repo, over, imp] = await Promise.all([fetch('vault.json').then(r => r.ok ? r.json() : null).catch(() => null), dbGet('overlay-v1'), dbGet('imported-v1')]);
  REPO = repo && repo.files ? repo : null; if (over && over.changed) OVER = over; IMP = imp && imp.files ? imp : null;
  MODE = store.get('kv-mode') === 'imported' && IMP ? 'imported' : 'repo';
  initEngine();
  compose(); D = buildGraph(VAULT.files); byId = {}; byPath = {}; D.nodes.forEach(n => { byId[n.id] = n; byPath[n.p] = n; }); LK = D.lk;
  const saved = store.get('kv-tabs');
  if (saved && saved.tabs && saved.mode === MODE) { TABS = saved.tabs.filter(t => t.type === 'graph' || byPath[t.path]).map(t => t.type === 'graph' ? {type: 'graph'} : {type: 'note', path: t.path, mode: t.mode === 'edit' ? 'edit' : 'read', hist: [t.path], pos: 0}); ACT = Math.min(saved.act || 0, TABS.length - 1); }
  if (!TABS.length) resetWorkspace();
  const h = location.hash.slice(1); if (h && byId[h]) { const p = byId[h].p, i = TABS.findIndex(t => t.path === p); if (i >= 0) ACT = i; else { TABS.push({type: 'note', path: p, mode: 'read', hist: [p], pos: 0}); ACT = TABS.length - 1; } }
  if (!REPO && MODE === 'repo') notice('No notes are built into this page. Open a vault in Settings → Vault.', 6000);
  showLeft('files'); refresh({resetView: true});
}
boot();
})();
