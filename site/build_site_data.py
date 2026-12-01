import os, re, json, sys
V, OUT = sys.argv[1], sys.argv[2]
def slug(s): return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')
RING = ['Core','About me','How to make','Video niches','Videos made','Build notes','Videos and channels','Roblox games','Websites and tools','School and group work','Older projects','Stickman renderer','Retro low poly renderer','In this town renderer','Render queue']
CODEMAP = {'stickman-renderer-eb':'Stickman renderer','retro-lowpoly-renderer-hj':'Retro low poly renderer','in-this-town-renderer-itt':'In this town renderer','queue':'Render queue'}
nodes = []
TITLES = {'pc-upgrade-game':'$1 PC vs $1,000,000 PC','claude-ai-roblox-game':'Claude AI game','killua-godspeed-game':'Killua Godspeed game','luffy-gear-6-game':'Luffy Gear 6 game',
 'blrapsnote':'blrapsNote','blrapsnote-roblox-game':'blrapsNote Roblox game','meta-glasses-game':'Meta glasses game','smart-glasses-game':'Smart glasses game',
 'vyroclips-agency':'VyroClips agency','vyroclips':'VyroClips','school-ai':'School AI','vr-headset-game':'VR headset game','venom-roblox-game':'Venom Roblox game',
 'kaneki-roblox-game':'Kaneki Roblox game','jojo-stand-game':'JoJo stand game','obsidian-vault':'Obsidian vault','clipper-ai-site':'Bloxclip AI site','clipper-ai':'Clipper AI',
 'ai-bots-website':'AI bots website','god-of-war-game':'God of War game','aizen-game':'Aizen game','gojo-slash-game':'Gojo slash game','ippo-boxing-game':'Ippo boxing game',
 'monkey-king-game':'Monkey King game','studbound-dino-rush':'Studbound: Dino Rush','space-planets-beam-game':'Space planets beam game'}
def fm(t):
    m = re.match(r'---\n(.*?)\n---\n', t, re.S)
    d = {}
    if m:
        for line in m.group(1).split('\n'):
            k, _, v = line.partition(':'); d[k.strip()] = v.strip()
    return d
for r, ds, fs in os.walk(V):
    ds[:] = sorted(x for x in ds if not x.startswith('.'))
    for f in sorted(fs):
        p = os.path.join(r, f); rel = os.path.relpath(p, V)
        if f.startswith('.'): continue
        parts = rel.split(os.sep); txt = open(p, encoding='utf-8', errors='replace').read()
        if parts[0] == 'code' and len(parts) > 2:
            ring = CODEMAP[parts[1]]; kind = 'code'; title = '/'.join(parts[2:]); stem = f
        elif parts[0] == 'code' or len(parts) == 1:
            ring = 'Core'; kind = 'md'; stem = f[:-3]; title = {'code/README.md':'Code guide','README.md':'Read me','Home.md':'Home'}.get(rel, stem)
        else:
            if not f.endswith('.md'): continue
            ring = parts[0]; kind = 'md'; stem = f[:-3]; title = stem
        F = fm(txt) if kind == 'md' else {}
        al = [a.strip().strip('"\'') for a in F.get('aliases', '').strip('[]').split(',') if a.strip()]
        if kind == 'md' and re.fullmatch(r'[a-z0-9-]+', stem) and ring not in ('Core',):
            title = al[0] if al and re.search(r'[A-Z]', al[0]) else stem.replace('-', ' ').capitalize()
        title = TITLES.get(stem, title)
        desc = F.get('description', '').strip('"') or (('Niche: ' + F['niche'].strip('"')) if F.get('niche') else '')
        if kind == 'code': desc = f'Code file, {txt.count(chr(10)) + 1} lines'
        nodes.append(dict(id=slug(rel[:-3] if rel.endswith('.md') else rel), t=title, stem=stem, r=ring, k=kind, d=desc, al=al, p=rel, c=txt))
ids = {n['id'] for n in nodes}; assert len(ids) == len(nodes)
by_stem = {}
for n in nodes:
    if n['k'] == 'md':
        by_stem.setdefault(n['stem'].lower(), n['id'])
        for a in n['al']: by_stem.setdefault(a.lower(), n['id'])
links = {}
def add(a, b, typ):
    if a == b: return
    key = tuple(sorted((a, b)))
    if key not in links or (typ == 'link' and links[key] != 'link'): links[key] = typ
for n in nodes:
    if n['k'] != 'md': continue
    body = re.sub(r'```.*?```', '', n['c'], flags=re.S)
    for tgt in re.findall(r'\[\[([^\]|#]+)', body):
        t = by_stem.get(tgt.strip().lower())
        if t: add(n['id'], t, 'link')
# mentions: a note names another note's title or a long alias in plain text
names = []
for n in nodes:
    if n['k'] != 'md' or n['r'] == 'Core': continue
    for nm in set([n['t']] + n['al']):
        nm = nm.strip()
        if len(nm) >= 8 and not re.fullmatch(r'[a-z0-9-]+', nm) or (len(nm) >= 8 and ' ' in nm):
            names.append((re.compile(r'(?<![\w-])' + re.escape(nm) + r'(?![\w-])', re.I), n['id']))
for n in nodes:
    if n['k'] != 'md' or n['r'] == 'Core': continue
    for rx, tid in names:
        if tid != n['id'] and rx.search(n['c']): add(n['id'], tid, 'mention')
# code references: a file names another file of the same renderer; a note names a code file
code = [n for n in nodes if n['k'] == 'code']
base_count = {}
for n in code: base_count[n['stem']] = base_count.get(n['stem'], 0) + 1
for a in code:
    for b in code:
        if a is not b and a['r'] == b['r'] and re.search(r'(?<![\w.])' + re.escape(b['stem']) + r'(?![\w])', a['c']): add(a['id'], b['id'], 'code')
SUF = {'hj':'Retro low poly renderer','eb':'Stickman renderer','itt':'In this town renderer'}
for n in nodes:
    if n['k'] != 'md': continue
    for b in code:
        if re.search(r'(?<![\w.])' + re.escape(b['stem']) + r'(?![\w])', n['c']):
            if base_count[b['stem']] == 1: add(n['id'], b['id'], 'code')
            else:
                m = re.search(r'\((hj|eb|itt)\)', n['p'])
                if m and SUF[m.group(1)] == b['r']: add(n['id'], b['id'], 'code')
ring_ids = [r for r in RING if any(n['r'] == r for n in nodes)]
meta = [dict(id=n['id'], t=n['t'], r=n['r'], k=n['k'], d=n['d'], al=n['al'], p=n['p'], c=(n['c'] if n['k'] == 'md' else None)) for n in nodes]
with open(os.path.join(OUT, 'notes.json'), 'w') as f:
    f.write('[\n' + ',\n'.join(json.dumps(m, ensure_ascii=False) for m in meta) + '\n]\n')
with open(os.path.join(OUT, 'code.json'), 'w') as f:
    f.write('[\n' + ',\n'.join(json.dumps(dict(id=n['id'], c=n['c']), ensure_ascii=False) for n in code) + '\n]\n')
with open(os.path.join(OUT, 'links.json'), 'w') as f:
    f.write('[\n' + ',\n'.join(json.dumps([a, b, t]) for (a, b), t in sorted(links.items())) + '\n]\n')
from collections import Counter
print('nodes', len(nodes), Counter(n['k'] for n in nodes), 'rings', len(ring_ids)); print('links', len(links), Counter(links.values()))
print(Counter(n['r'] for n in nodes))
for n in nodes:
    if n['k'] == 'md' and n['r'] in ('Roblox games', 'Websites and tools', 'About me', 'Older projects'): print('  ', n['r'][:6], '|', n['t'])
