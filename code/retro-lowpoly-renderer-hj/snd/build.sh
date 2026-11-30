#!/bin/bash
# joins the pieces into sfx_hj.py and writes the mix: VG=1.0 bash build.sh out.wav [sfx gain] [novoice]
cd /tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad/hj/snd
{ cat sfx_hj_head.py sfx_hj_body.py; echo "VG = ${VG:-1.0}"; cat sfx_hj_tail.py; } > sfx_hj.py
python3 sfx_hj.py "$@" 2>&1 | tail -3
