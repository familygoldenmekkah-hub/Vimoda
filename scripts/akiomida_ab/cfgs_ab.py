#!/usr/bin/env python3
"""KOREOGRAFI SCENE SERI AKIOMIDA "ANGKA DAN LAMBANG BILANGAN".
Memakai rig teruji cfgs_pb.py (warisan QA pemilik), teks papan/stempel
diganti materi angka-lambang, pemeran disesuaikan pembicara. Semua
waktu diskalakan ke durasi voice baru (k = d_baru/d_ref, 0.6-1.4)."""
import copy
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / "akiomida_pb"))
from cfgs_pb import (C1, C2, C3, C5, C8, C9, C10, C11, C12, C15, C16,  # noqa
                     C17, P1M7, P2M6, D24)


def retxt(cfg, prop_i, new_h):
    c = copy.deepcopy(cfg)
    c["props"][prop_i]["h"] = new_h
    return c


def reswap(cfg, cast_map):
    c = copy.deepcopy(cfg)
    for cs in c["cast"]:
        if cs["who"] in cast_map:
            cs["who"] = cast_map[cs["who"]]
    return c


# ---------- PART 1: berkenalan dengan angka ----------
AB1M2 = retxt(C2, 5, ("pBoard", "ANGKA ITU LAMBANG BILANGAN", 820,
                      "#2FBF8F", 34))
AB1M3 = retxt(C3, 0, ("pNum", "1", "#F0417C", 130, 96))
AB1M3 = retxt(AB1M3, 6, ("pStamp", "SATU GORESAN LURUS!", "#F0417C", 42))
AB1M3["props"] = [AB1M3["props"][0]] + AB1M3["props"][6:]
AB1M4 = retxt(reswap(copy.deepcopy(C3), {"KIKI": "TATA",
                                         "TATA": "BOBI"}),
              0, ("pNum", "2", "#3D8BE8", 130, 96))
AB1M4 = retxt(AB1M4, 6, ("pStamp", "BENTUKNYA SEPERTI ANGSA!",
                         "#3D8BE8", 42))
AB1M4["props"] = [AB1M4["props"][0]] + AB1M4["props"][6:]
AB1M5 = retxt(C5, 0, ("pBoard", "ANGKA TIGA", 360, "#2FBF8F"))
AB1M5 = retxt(AB1M5, 1, ("pBoard", "DUA GUNUNG KECIL!", 360, "#F0417C"))
AB1M6 = reswap(retxt(C2, 5, ("pBoard", "TULIS PELAN-PELAN, RAPI!", 820,
                             "#2FBF8F", 34)), {"BUGU": "KIKI",
                                               "KIKI": "TATA"})
AB1M7 = retxt(P1M7, 0, ("pStamp", "SEPULUH LAMBANG MENANTIMU!",
                        "#3D8BE8", 40))
AB1M7 = retxt(AB1M7, 2, ("pBoard", "ANGKA ITU LAMBANG BILANGAN", 740,
                         "#2FBF8F"))

# ---------- PART 2: sepuluh lambang 0-9 ----------
AB2M1 = retxt(C1, 1, ("pNum", "0", "#F0417C", 66, 50))
AB2M1 = retxt(AB2M1, 2, ("pNum", "1", "#3D8BE8", 66, 50))
AB2M1 = retxt(AB2M1, 3, ("pNum", "2", "#2FBF8F", 66, 50))
AB2M2 = retxt(C9, 0, ("pBoard", "1 DAN 0 JADI SEPULUH!", 470, "#2FBF8F"))
AB2M2 = retxt(AB2M2, 1, ("pBoard", "GABUNG LAMBANGNYA!", 540, "#3D8BE8"))
AB2M3 = retxt(C8, 0, ("pNum", "6", "#F0417C", 66, 50))
AB2M3 = retxt(AB2M3, 1, ("pNum", "9", "#3D8BE8", 66, 50))
AB2M3 = retxt(AB2M3, 2, ("pNum", "6", "#2FBF8F", 66, 50))
AB2M3 = retxt(AB2M3, 3, ("pNum", "9", "#9B7BF5", 66, 50))
AB2M3 = retxt(AB2M3, 4, ("pBoard", "ENAM DAN SEMBILAN", 500, "#F0417C"))
AB2M4 = retxt(C11, 0, ("pBoard", "KALAU KARTU ANGKA TERTUKAR?", 760,
                       "#9B7BF5"))
AB2M5 = retxt(C12, 0, ("pSolid", "1", "#3D8BE8", 130, 96))
AB2M5 = retxt(AB2M5, 1, ("pBoard", "TULIS PELAN, TULIS BENAR", 740,
                         "#F0417C"))
AB2M5 = retxt(AB2M5, 2, ("pStamp", "ANGKA BENAR, BILANGAN BENAR",
                         "#FFC94D", 36))
AB2M6 = retxt(P2M6, 0, ("pBoard", "SEPULUH LAMBANG AJAIB!", 470,
                        "#F0417C"))
AB2M6 = retxt(AB2M6, 1, ("pStamp", "AKU TELITI, BU!", "#FFC94D", 44))

# ---------- PART 3: angka di sekitar kita ----------
AB3M1 = reswap(retxt(C16, 0, ("pBoard", "BEBEK PAKAI NOMOR!", 700,
                              "#F0417C")), {"BUGU": "TATA"})
AB3M2 = reswap(retxt(C2, 5, ("pBoard", "BUKU PAKAI ANGKA HALAMAN!", 820,
                             "#2FBF8F", 34)),
               {"BUGU": "KIKI", "KIKI": "TATA"})
AB3M2 = retxt(AB3M2, 5, ("pBoard", "BUKU PAKAI ANGKA HALAMAN!", 820,
                         "#2FBF8F", 34))
AB3M3 = retxt(C15, 0, ("pBoard", "PAPAN NOMOR RUMAH", 780, "#F0417C", 34))
AB3M3 = retxt(AB3M3, 1, ("pBoard", "ANGKA ADA DI MANA-MANA!", 460,
                         "#FFC94D"))
AB3M4 = reswap(retxt(C10, 12, ("pStamp", "BERAPA JUMLAHNYA?", "#2FBF8F",
                               42)), {"TATA": "BUGU"})
AB3M5 = retxt(C17, 0, ("pStamp", "BESOK: MENULIS BILANGAN BESAR",
                       "#3D8BE8", 40))
AB3M5 = retxt(AB3M5, 2, ("pBoard", "ANGKA TEMAN MENULIS KITA", 740,
                         "#2FBF8F"))

# ---------- pemetaan per part: slot film + scene (d_ref v24) ----------
PART_CFGS = {
    1: [("film", 0, None),
        ("c", C1, D24[1]), ("c", AB1M2, D24[2]), ("c", AB1M3, D24[3]),
        ("c", AB1M4, D24[3]), ("c", AB1M5, D24[5]),
        ("c", AB1M6, D24[2]), ("c", AB1M7, D24[17])],
    2: [("film", 1, None),
        ("c", AB2M1, D24[1]), ("c", AB2M2, D24[9]), ("c", AB2M3, D24[8]),
        ("c", AB2M4, D24[11]), ("c", AB2M5, D24[12]),
        ("c", AB2M6, D24[15])],
    3: [("film", 2, None),
        ("c", AB3M1, D24[16]), ("c", AB3M2, D24[2]), ("c", AB3M3, D24[15]),
        ("c", AB3M4, D24[10]), ("c", AB3M5, D24[17])],
}
