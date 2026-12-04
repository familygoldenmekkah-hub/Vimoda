#!/bin/bash
# RENDER SATU PART SERI AKIOMIDA: shoot frames -> mix audio part ini
# -> encode -> thumbnail (frame poster, 9:16 saja).
# Pemakaian: bash render_part_nt.sh <part>
set -e
P="$1"
AB=/home/z/my-project/scripts/akiomida_nt
cd "$AB"
python3 shoot_nt.py "$P"
python3 audio_nt.py --part "$P"
ffmpeg -y -v error -framerate 30 -i /tmp/render/portrait/frames/%05d.jpg \
  -i /tmp/render/audio.wav -c:v libx264 -preset medium -crf 21 \
  -profile:v high -level 4.1 -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 256k -shortest /tmp/render/portrait/final.mp4
python3 - "$P" <<'EOF'
import json, shutil, sys
p = sys.argv[1]
tm = json.load(open(f"/home/z/my-project/scripts/akiomida_nt/p{p}/timing.json"))
f = int((tm["posters"][0][0] + 0.9) * 30)
shutil.copy(f"/tmp/render/portrait/frames/{f:05d}.jpg",
            "/tmp/render/portrait/thumbnail.jpg")
print("thumb frame", f)
EOF
echo "PART_${P}_RENDER_DONE"
