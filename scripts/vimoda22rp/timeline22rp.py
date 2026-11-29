#!/usr/bin/env python3
"""TIMELINE rev24 VIDEO 22 (PANEN PERTAMA, desain CAIR v4): satu sumber
kebenaran untuk semua waktu. Membaca durasi 24 klip voice
(/tmp/voice22/durations.json), window transisi bab (waktu besar), 3
momen dunia vektor (foto), 2 poster sinematik, 3 diagram menyala,
henning pra-pertanyaan, kuis, endcard, burst, subtitle EN. Output:
timing.json + frag_time.js (const TM). Produksi 9:16 SAJA (L1 revisi)."""
import json
from pathlib import Path

HERE = Path(__file__).parent
D = json.loads(Path("/tmp/voice22/durations.json").read_text())
d = [D[f"m{i:02d}"] for i in range(24)]

VOFF = 0.42
GAP_MIN = 3.0
GAP_PAD = 1.25
FLASH_DUR = [3.4, 3.4, 3.6]
FLASH_PAD = 1.3
POST_DUR = 2.6
TRANS_DUR = 2.4
QUIZ_DUR = 7.5

INTRO1 = [0.15, 4.2]
INTRO2 = [4.5, 7.6]

t0 = [0.0] * 24
div = []   # [t, waktu, label]
flash = [[0.0, 0.0] for _ in range(3)]
posters = []
t0[0] = 10.2
div.append([7.8, "06.12", "PANEN PERTAMA DIMULAI"])

DIV_BEFORE = {6: 1, 7: 2, 13: 3, 19: 4}
FLASH_AFTER = {9: 0, 18: 1, 21: 2}
POSTER_AFTER = {0: ("SATU TOMAT, SATU ANGKA"),
                2: ("ANGKA TERAKHIR = JUMLAH")}
photos = [i for i in range(24) if i in (0, 7, 20)]
PHOTO_PAD = 2.3

for i in range(23):
    gap = max(GAP_MIN, d[i] + GAP_PAD)
    nxt = t0[i] + gap
    if i in FLASH_AFTER:
        fi = FLASH_AFTER[i]
        ft = t0[i] + d[i] + FLASH_PAD
        flash[fi] = [round(ft, 2), round(ft + FLASH_DUR[fi], 2)]
        nxt = flash[fi][1] + 1.4
        if fi in POSTER_AFTER:
            pt = flash[fi][1] + 0.5
            posters.append([round(pt, 2), round(pt + POST_DUR, 2), POSTER_AFTER[fi]])
            nxt = posters[-1][1] + 1.3
    if (i + 1) in photos:
        nxt = t0[i] + d[i] + PHOTO_PAD + 1.4
    if (i + 1) in DIV_BEFORE:
        ki = DIV_BEFORE[i + 1]
        ct = nxt + 0.35
        div.append([round(ct, 2), "", ""])
        nxt = ct + TRANS_DUR
    if i == 22:
        q0 = t0[i] + d[i] + 1.4
        nxt = q0 + QUIZ_DUR + 0.7
    t0[i + 1] = round(nxt, 2)

# isi waktu/label transisi dari stempel pesan berikutnya
STAMPS = ["06.12", "06.13", "06.14", "06.15", "06.17", "06.18", "06.20",
          "06.24", "06.26", "06.28", "06.29", "06.31", "06.33", "06.34",
          "06.36", "06.38", "06.39", "06.40", "06.44", "06.46", "06.48",
          "06.50", "06.52", "06.58"]
TRANS_META = {1: ("06.20", "CEK HITUNG"), 2: ("06.24", "JURUS MENGHITUNG"),
              3: ("06.33", "PANEN TEPAT"), 4: ("06.44", "VOTING KEBUN")}
for ki, (wt, lb) in TRANS_META.items():
    div[ki] = [div[ki][0], wt, lb]
div = [[round(x[0], 2), x[1], x[2]] for x in div]

quiz = [round(t0[22] + d[22] + 1.4, 2), round(t0[22] + d[22] + 1.4 + QUIZ_DUR, 2)]
ma = [round(t0[17] - 1.0, 2), t0[17]]
end = [round(t0[23] + d[23] + 1.6, 2)]
end += [round(end[0] + 0.2, 2), round(end[0] + 2.5, 2), round(end[0] + 3.5, 2)]
DUR = round(end[0] + 5.0, 2)

DIVS = [[x[0], x[1], x[2]] for x in div]

MSG_BASE = [
    "Garden open: polybags number 1 to 10!",
    "23 tomatoes... wait, 27 earlier?",
    "Two different numbers? Something's off!",
    "Count again slowly, one more time!",
    "I buy mine ready-made. But this is fun!",
    "Hmph! My fingers are slow, not me!",
    "Counting is about nothing skipped!",
    "Move one tomato, say one number!",
    "One, two, three... until the basket ends!",
    "The last number you say IS the amount!",
    "Polybag number = address. Count = amount!",
    "No counting, no amount. Not vibes!",
    "The honest last number holds it!",
    "Okay... I skipped some and doubled some!",
    "Sticker: move one, say one, last = total!",
    "Next week: two judges, one garden!",
    "Fine! Slowly, one by one. For real!",
    "Last polybag number? And last count shows?",
    "Number 10. Last count shows the amount!",
    "Sounds simple, but it saves the harvest!",
    "Garden vote: 57% skipped, 43% doubled!",
    "Your basket yesterday: 24, exact!",
    "Slow but careful wins. Skips lead!",
    "Tomorrow: fractions, half a spoon!",
]
SPLIT2 = {
    0: "Polybags 1 to 10, lined up neatly!",
    5: "Not my fault, my eyes are too honest!",
    19: "At 6.40: basket exactly 24!",
}
subs = []
for i in range(24):
    subs.append([t0[i], MSG_BASE[i]])
    if i in SPLIT2:
        subs.append([round(t0[i] + d[i] * 0.48, 2), SPLIT2[i]])
subs = sorted([[round(s0, 2), s1] for s0, s1 in subs], key=lambda x: x[0])
assert len(subs) == 27, f"subs {len(subs)} != 27"

bursts = [
    [round(t0[13] + 0.1, 2), round(t0[13] + 2.3, 2)],
    [round(t0[20] + 0.2, 2), round(t0[20] + 3.2, 2)],
]
TM = dict(dur=DUR, wins=[3.8, TRANS_DUR, TRANS_DUR, TRANS_DUR, TRANS_DUR],
          m=t0, div=DIVS, flash=flash, posters=posters, subs=subs,
          bursts=bursts, quiz=quiz, end=end, ma=ma, voff=VOFF, d=d,
          intro=[INTRO1, INTRO2], photos=photos)

for i in range(23):
    gap = t0[i + 1] - t0[i]
    assert gap >= GAP_MIN - 1e-9, f"gap {i} {gap:.2f}"
hangs = []
for k in range(len(subs) - 1):
    hang = subs[k + 1][0] - subs[k][0]
    hangs.append(hang)
    need = max(1.7, len(subs[k][1]) / 17.0)
    if hang < need - 1e-9:
        raise AssertionError(f"sub {k} pendek {hang:.2f} < {need:.2f}: {subs[k][1]!r}")
    if hang > 21.0 + 1e-9:
        for j in range(max(0, k - 2), min(len(subs), k + 3)):
            print(f"  sub[{j}] t={subs[j][0]:7.2f} {subs[j][1][:44]!r}")
        raise AssertionError(f"sub {k} menggantung {hang:.2f}s: {subs[k][1]!r}")
print(f"DUR={DUR}s  sub={len(subs)} beat  hang_max={max(hangs):.1f}s (gap terpanjang = window flash/poster dengan teks besar, bukan layar kosong)  msg0={t0[0]}")
print("posters:", posters)
print("flash:", flash)
print("t0:", [round(x, 1) for x in t0])

(HERE / "timing.json").write_text(json.dumps(TM, indent=1, ensure_ascii=False))
frag = ("/* ---------- TIMING rev24 (single source of truth): dihitung dari "
        "durasi voice 24 klip oleh timeline22rp.py ---------- */\\n"
        "const TM=" + json.dumps(TM, separators=(",", ":"), ensure_ascii=False) + ";\\n")
(HERE / "frag_time.js").write_text(frag)
# perbaiki literal backslash-n yang lolos dari string sumber
_fix = (HERE / "frag_time.js").read_text().replace("\\n", chr(10))
(HERE / "frag_time.js").write_text(_fix)
print(f"timing.json + frag_time.js ok ({(HERE / 'frag_time.js').stat().st_size // 1024} KB)")
