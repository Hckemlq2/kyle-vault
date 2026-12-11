#!/bin/bash
# joins the pieces into sfx_p2.py and writes the mix: VG=1.2 bash build_ik.sh out.wav [sfx gain] [novoice]
cd /tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad/ik/snd
{ cat sfx_p2_head.py sfx_p2_body.py; echo "VG = ${VG:-1.25}"; cat sfx_p2_tail.py; } > sfx_p2.py
python3 sfx_p2.py "$@" 2>&1 | tail -3
