#!/bin/sh
# Usage: scripts/shot.sh <width> <height> <out.png> [url]
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$C" --headless=new --disable-gpu --hide-scrollbars --window-size=$1,$2 --virtual-time-budget=8000 --screenshot=$3 ${4:-http://localhost:3100} 2>&1 | tail -2
