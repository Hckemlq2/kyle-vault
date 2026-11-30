#!/bin/bash
# render worker for Ang Huling Jeep: pops "dir page name t0 t1" lines from queue_hj.txt until it is empty
S=/tmp/claude-0/-home-claude/b7bd13fa-76cf-5b30-989c-083c94f8116f/scratchpad
export NODE_PATH=$(npm root -g)
W=$1; MAX=${2:-99}; n=0
while [ $n -lt $MAX ]; do n=$((n+1))
  line=$(flock $S/queue_hj.lock python3 $S/pop.py $S/queue_hj.txt)
  [ -z "$line" ] && break
  set -- $line
  if [ -f $S/segs_hj/$3.mp4 ]; then echo "skip $3" >> $S/hlog_$W.txt; continue; fi
  echo "$(date +%H:%M:%S) start $line" >> $S/hlog_$W.txt
  (cd $S/$1 && node shoot2.js $2 render $S/segs_hj $3 $4 $5) >> $S/hlog_$W.txt 2>&1
  echo "$(date +%H:%M:%S) done $3" >> $S/hlog_$W.txt
done
echo "$(date +%H:%M:%S) WORKER $W IDLE" >> $S/hlog_$W.txt
