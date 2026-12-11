#!/bin/bash
# joins the rendered pieces, adds the sound, writes the deliverables and checks them: [VG=1.2] bash assemble.sh [name.mp4]
S=/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad; cd $S/ik; N=$(python3 -c "import json; print(int(round(json.load(open('voice/timing_p2.json'))['dur']*30)))"); OUT=/mnt/user-data/outputs; NAME=${1:-ang_babae_sa_isawan_part2.mp4}
mkdir -p final; rm -f final/list_p2.txt; tot=0
for f in $(ls $S/segs_p2/w*.mp4 | grep -v part | sort); do n=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $f); tot=$((tot+n)); echo "file '$f'" >> final/list_p2.txt; echo "$(basename $f) $n"; done
echo "frames $tot (want $N)"; [ "$tot" = "$N" ] || { echo "FRAME COUNT WRONG"; exit 1; }
VG=${VG:-0.9} bash snd/build_p2.sh ../final/mix_p2.wav ${SFXG:-1.0}
DUR=$(python3 -c "print('%.4f' % ($N/30 - 0.0005))")
ffmpeg -v error -y -f concat -safe 0 -i final/list_p2.txt -c copy -movflags +faststart final/silent_p2.mp4
ENC="-c:v libx264 -preset slow -crf 21 -profile:v high -level 4.1 -g 60 -keyint_min 30 -bf 2 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -r 30 -fps_mode cfr -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart"
ffmpeg -v error -y -i final/silent_p2.mp4 -i final/mix_p2.wav -map 0:v -map 1:a \
  -vf "colorspace=space=bt709:ispace=bt470bg:primaries=bt709:iprimaries=bt709:trc=bt709:itrc=bt709:range=tv:irange=tv:format=yuv420p" $ENC -t $DUR final/full.part.mp4 && mv final/full.part.mp4 $OUT/$NAME
check() { echo "$1: $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 $1)"
  ffprobe -v error -show_entries stream=codec_name,profile,level,pix_fmt,color_space,avg_frame_rate,nb_frames,sample_rate -of compact=nk=0:p=0 $1
  ffmpeg -v error -xerror -i $1 -f null - && echo "decodes cleanly"
  echo "black frames: $(ffmpeg -v info -i $1 -vf "blackdetect=d=0.03:pix_th=0.06:pic_th=0.985" -an -f null - 2>&1 | grep -c black_start || true)"
  echo "dark frames (looser test): $(ffmpeg -v info -i $1 -vf "blackdetect=d=0.03:pix_th=0.12:pic_th=0.97" -an -f null - 2>&1 | grep -c black_start || true)"
  echo "white frames: $(ffmpeg -v info -i $1 -vf "negate,blackdetect=d=0.03:pix_th=0.06:pic_th=0.985" -an -f null - 2>&1 | grep -c black_start || true)"
  ffmpeg -v info -i $1 -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "I:|Peak:" | tail -2; }
check $OUT/$NAME
F=${NAME%.mp4}_1.15x.mp4
ffmpeg -v error -y -i $OUT/$NAME -filter_complex "[0:v]setpts=PTS/1.15,fps=30[v];[0:a]atempo=1.15[a]" -map "[v]" -map "[a]" $ENC final/fast.part.mp4 && mv final/fast.part.mp4 $OUT/$F
check $OUT/$F
ffmpeg -v error -y -i $OUT/$NAME -vf "fps=1/1.5,scale=216:384,tile=19x4" -frames:v 1 -q:v 4 final/final_sheet_p2.jpg
ffmpeg -v error -y -sseof -0.05 -i $OUT/$NAME -frames:v 1 -q:v 3 final/last_frame_p2.jpg; ffmpeg -v error -y -i $OUT/$NAME -frames:v 1 -q:v 3 final/first_frame_p2.jpg
echo ASSEMBLED
