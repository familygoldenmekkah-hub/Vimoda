#!/usr/bin/env python3
"""ESTIMASI DURASI SEBELUM PRODUKSI (aturan pemilik: tentukan dulu
habis berapa lama, pecah part <=170 detik, tanpa part sisa dikit).
Kalibrasi laju bicara dari video 24 (191.1s / total karakter naskah),
lalu proyeksikan timeline tiap part Akiomida. GAGAL KERAS jika proyeksi
>170s atau <95s (part harus tuntas, bukan sisa)."""
import importlib.util
import json
import sys
from pathlib import Path

HERE = Path(__file__).parent


def load_module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


v24 = load_module("voice24", HERE.parent / "vimoda24rp" / "voice24rp.py")
pb = load_module("voicepb", HERE / "voice_pb.py")

v24_chars = sum(len(t) for _w, t in v24.LINES)
V24_VOICE = 191.1
RATE = V24_VOICE / v24_chars
print(f"kalibrasi: video 24 {V24_VOICE}s / {v24_chars} chars "
      f"= {RATE:.2f} s per karakter")

# komponen timeline dari formula v24 (timeline24rp.py): intro 10.2s,
# gap = voice+1.25s, flash +4.85s, poster +3.15s, kartu babak tengah
# +1.5s, kuis +9.35s, endcard +6.6s.
INTRO, GAP, FLASH_X, POST_X, DIV_X, QUIZ_X, END_X = 10.2, 1.25, 4.85, 3.15, 1.5, 9.35, 6.6
CFG = {
    1: dict(flash=1, poster=1, mid_div=1, quiz=True),
    2: dict(flash=1, poster=1, mid_div=1, quiz=True),
    3: dict(flash=1, poster=1, mid_div=1, quiz=True),
}

ok = True
for p in (1, 2, 3):
    lines = pb.PART_LINES[p]
    voice = sum(len(t) for _w, t in lines) * RATE
    c = CFG[p]
    n = len(lines)
    est = (INTRO + voice + n * GAP + c["flash"] * FLASH_X
           + c["poster"] * POST_X + c["mid_div"] * DIV_X + QUIZ_X + END_X)
    flag = "OK" if 95 <= est <= 170 else "DI LUAR BATAS"
    if flag != "OK":
        ok = False
    print(f"part {p}: {n} klip, voice ~{voice:.0f}s, "
          f"proyeksi timeline ~{est:.0f}s [{flag}]")

if not ok:
    print("ESTIMASI GAGAL - perbaiki naskah SEBELUM produksi")
    sys.exit(1)
print("ESTIMASI OK: semua part tuntas, <=170s, tanpa part sisa")
