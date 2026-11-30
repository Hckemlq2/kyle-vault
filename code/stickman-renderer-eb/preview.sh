#!/bin/bash
# bash preview.sh <seconds> <out.mp4>: joins the finished pieces from the start and cuts to the given length, with the mix
S=/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad; cd $S/eb; mkdir -p final; rm -f final/plist.txt
for f in $(ls $S/segs_eb/w*.mp4 | grep -v part | sort); do echo "file '$f'" >> final/plist.txt; done
VG=${VG:-0.93} bash snd/build.sh ../final/mix.wav 1.0
ffmpeg -v error -y -f concat -safe 0 -i final/plist.txt -i final/mix.wav -map 0:v -map 1:a -t $1 -vf "colorspace=space=bt709:ispace=bt470bg:primaries=bt709:iprimaries=bt709:trc=bt709:itrc=bt709:range=tv:irange=tv:format=yuv420p" -c:v libx264 -preset medium -crf 21 -g 60 -pix_fmt yuv420p -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -af "afade=t=out:st=$(python3 -c "print($1-0.25)"):d=0.25" $2 && echo "preview $2"
