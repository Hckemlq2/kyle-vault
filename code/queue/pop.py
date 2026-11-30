import sys
p = sys.argv[1]
ls = open(p).read().splitlines()
ls = [l for l in ls if l.strip()]
if not ls: sys.exit(0)
open(p, 'w').write('\n'.join(ls[1:]) + ('\n' if len(ls) > 1 else ''))
print(ls[0])
