# python3 mkqueue_hj.py <snapshot dir> : writes queue_hj.txt (128-frame pieces of Ang Huling Jeep)
import json, sys
S = '/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad'
d = sys.argv[1]; N = int(round(json.load(open(f'{S}/{d}/voice/timing_hj.json'))['dur']*30)); cuts = list(range(0, N, 128)) + [N]
if cuts[-1] - cuts[-2] < 48: cuts.pop(-2)
open(f'{S}/queue_hj.txt', 'w').write(''.join('%s hj.html w%05d %.7f %.7f\n' % (d, a, a/30, b/30) for a, b in zip(cuts, cuts[1:])))
print(N, 'frames,', len(cuts) - 1, 'pieces')
