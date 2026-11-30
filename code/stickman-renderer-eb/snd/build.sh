#!/bin/bash
# joins the pieces into sfx_ko.py and writes the mix: VG=1.2 bash build.sh out.wav [sfx gain] [novoice]
cd /tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad/eb/snd
{ cat sfx_ko_head.py sfx_ko_body.py; echo "VG = ${VG:-1.25}"; cat sfx_ko_tail.py; } > sfx_ko.py
python3 sfx_ko.py "$@" 2>&1 | tail -3
