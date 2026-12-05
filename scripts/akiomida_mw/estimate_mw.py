#!/usr/bin/env python3
"""ESTIMASI DURASI SEBELUM PRODUKSI seri MEMBACA DAN MENULIS BILANGAN.
Kalibrasi dari produksi nyata sebelumnya (191.1s / 1747 chars), lalu
proyeksi timeline per part. GAGAL KERAS jika >170s (wajib part) atau
<95s (part harus tuntas, tanpa part sisa)."""
import importlib.util
import sys
from pathlib import Path

HERE = Path(__file__).parent


def load_module(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


v24 = load_module("voice24", HERE.parent / "vimoda24rp" / "voice24rp.py")
mw = load_module("voicemw", HERE / "voice_mw.py")

v24_chars = sum(len(t) for _w, t in v24.LINES)
RATE = 191.1 / v24_chars
print(f"kalibrasi: {RATE:.3f} s per karakter")

INTRO, GAP, FLASH_X, POST_X, DIV_X, QUIZ_X, END_X = \
    10.2, 1.25, 4.85, 3.15, 1.5, 9.35, 6.6
CFG = {1: (1, 1, 1), 2: (1, 1, 1), 3: (1, 1, 1)}  # flash, poster, mid_div

ok = True
for p in (1, 2, 3):
    lines = mw.PART_LINES[p]
    voice = sum(len(t) for _w, t in lines) * RATE
    fl, po, dv = CFG[p]
    est = (INTRO + voice + len(lines) * GAP + fl * FLASH_X + po * POST_X
           + dv * DIV_X + QUIZ_X + END_X)
    flag = "OK" if 95 <= est <= 170 else "DI LUAR BATAS"
    if flag != "OK":
        ok = False
    print(f"part {p}: {len(lines)} klip, voice ~{voice:.0f}s, "
          f"proyeksi timeline ~{est:.0f}s [{flag}]")

if not ok:
    print("ESTIMASI GAGAL - perbaiki naskah SEBELUM produksi")
    sys.exit(1)
print("ESTIMASI OK: semua part tuntas, <=170s, tanpa part sisa")
