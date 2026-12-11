# python3 mkqueue_ik.py : writes queue_p2.txt (128-frame pieces of the film, page p2.html)
import json
S = '/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad'
N = int(round(json.load(open(f'{S}/ik/voice/timing_p2.json'))['dur']*30)); cuts = list(range(0, N, 128)) + [N]
if cuts[-1] - cuts[-2] < 48: cuts.pop(-2)
open(f'{S}/queue_p2.txt', 'w').write(''.join('ik p2.html w%05d %.7f %.7f\n' % (a, a/30, b/30) for a, b in zip(cuts, cuts[1:])))
print(N, 'frames,', len(cuts) - 1, 'pieces')
