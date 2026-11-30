# python3 mkqueue_eb.py <snapshot dir> : writes queue_en.txt (128-frame pieces of the English film, full page ko.html)
import json, sys
S = '/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad'
d = sys.argv[1]; N = int(round(json.load(open(f'{S}/{d}/voice/timing_ko.json'))['dur']*30)); cuts = list(range(0, N, 128)) + [N]
if cuts[-1] - cuts[-2] < 48: cuts.pop(-2)
open(f'{S}/queue_eb.txt', 'w').write(''.join('%s eb.html w%05d %.7f %.7f\n' % (d, a, a/30, b/30) for a, b in zip(cuts, cuts[1:])))
print(N, 'frames,', len(cuts) - 1, 'pieces')
