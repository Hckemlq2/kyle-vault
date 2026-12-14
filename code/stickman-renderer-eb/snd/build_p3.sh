#!/bin/bash
# joins the pieces into sfx_p3.py and writes the mix: VG=0.9 bash build_p3.sh out.wav [sfx gain] [novoice]
cd /tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad/ik/snd
{ cat sfx_p3_head.py sfx_p3_body.py; echo "VG = ${VG:-1.25}"; cat sfx_p3_tail.py; } > sfx_p3.py
python3 sfx_p3.py "$@" 2>&1 | tail -3
