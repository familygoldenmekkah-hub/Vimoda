#!/usr/bin/env python3
"""TIMELINE VIDEO 24 (AYO BERHITUNG, edisi TK Ceria): satu sumber
kebenaran. Membaca durasi 18 klip voice (/tmp/voice24/durations.json),
window kartu babak (4), 3 film penuh, 2 poster, 2 diagram menyala,
hening pra-pertanyaan Bobi, kuis, endcard, burst, subtitle EN. Output:
timing.json + frag_time.js (const TM). Produksi 9:16 SAJA."""
import json
from pathlib import Path

HERE = Path(__file__).parent
D = json.loads(Path("/tmp/voice24/durations.json").read_text())
d = [D[f"m{i:02d}"] for i in range(18)]

VOFF = 0.42
GAP_MIN = 3.0
GAP_PAD = 1.25
FLASH_DUR = [3.4, 3.6]
FLASH_PAD = 1.3
POST_DUR = 2.6
TRANS_DUR = 2.4
QUIZ_DUR = 7.5

INTRO1 = [0.15, 4.2]
INTRO2 = [4.5, 7.6]

t0 = [0.0] * 18
div = []   # [t, waktu, label]
flash = [[0.0, 0.0] for _ in range(2)]
posters = []
t0[0] = 10.2
div.append([7.8, "08.00", "PAGI DI TK CERIA"])

DIV_BEFORE = {7: 1, 11: 2, 16: 3}
FLASH_AFTER = {4: 0, 10: 1}
POSTER_AFTER = {0: "AYO BERHITUNG!", 1: "NOL JUGA ANGKA"}
photos = [i for i in range(18) if i in (0, 7, 13)]
PHOTO_PAD = 2.3

for i in range(17):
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
    if i == 16:
        q0 = t0[i] + d[i] + 1.4
        nxt = q0 + QUIZ_DUR + 0.7
    t0[i + 1] = round(nxt, 2)

STAMPS = ["08.00", "08.03", "08.05", "08.08", "08.10", "08.13", "08.15",
          "08.18", "08.21", "08.24", "08.26", "08.29", "08.31", "08.34",
          "08.37", "08.39", "08.42", "08.45"]
TRANS_META = {1: ("08.18", "BEBEK BERANGKAT"), 2: ("08.29", "KUE UNTUK SEMUA"),
              3: ("08.42", "KUIS BU GURU")}
for ki, (wt, lb) in TRANS_META.items():
    div[ki] = [div[ki][0], wt, lb]
div = [[round(x[0], 2), x[1], x[2]] for x in div]

quiz = [round(t0[16] + d[16] + 1.4, 2), round(t0[16] + d[16] + 1.4 + QUIZ_DUR, 2)]
ma = [round(t0[11] - 1.0, 2), t0[11]]
end = [round(t0[17] + d[17] + 1.6, 2)]
end += [round(end[0] + 0.2, 2), round(end[0] + 2.5, 2), round(end[0] + 3.5, 2)]
DUR = round(end[0] + 5.0, 2)

DIVS = [[x[0], x[1], x[2]] for x in div]

MSG_BASE = [
    "TK Ceria gate opens: let's count together!",
    "What are numbers? Like what do they look like?",
    "Numbers name how many things there are!",
    "One, two, three, four, five: five fingers!",
    "Two hands make ten! Count them all!",
    "Up to ten! What about more? So fun!",
    "Numbers are playmates, not monsters!",
    "Mama Duck arrives: six ducks in a row!",
    "One, two, four, seven? They jumped!",
    "One number for one duck. Point and count!",
    "Again together: six ducks at the yard!",
    "If all ducks go home... what number?",
    "Zero! It is a number too, a kind hero!",
    "Counting song: one, two, three, four, five!",
    "One cake for one kid. Everyone gets a share!",
    "I used to fear numbers. Now I love them!",
    "Final mission: count Mama Duck's row!",
    "Tomorrow: stars and flowers! See you!",
]
SPLIT2 = {
    2: "Count slowly: one, two, three...",
    10: "One, two, three, four, five, six!",
    14: "One for Kiki, one for Lolo, one for Bobi!",
}
subs = []
for i in range(18):
    subs.append([t0[i], MSG_BASE[i]])
    if i in SPLIT2:
        subs.append([round(t0[i] + d[i] * 0.48, 2), SPLIT2[i]])
subs = sorted([[round(s0, 2), s1] for s0, s1 in subs], key=lambda x: x[0])
assert len(subs) == 21, f"subs {len(subs)} != 21"

bursts = [
    [round(t0[13] + 0.1, 2), round(t0[13] + 2.3, 2)],
    [round(t0[15] + 0.2, 2), round(t0[15] + 3.2, 2)],
]
TM = dict(dur=DUR, wins=[3.8, TRANS_DUR, TRANS_DUR, TRANS_DUR],
          m=t0, div=DIVS, flash=flash, posters=posters, subs=subs,
          bursts=bursts, quiz=quiz, end=end, ma=ma, voff=VOFF, d=d,
          intro=[INTRO1, INTRO2], photos=photos)

for i in range(17):
    gap = t0[i + 1] - t0[i]
    assert gap >= GAP_MIN - 1e-9, f"gap {i} {gap:.2f}"
hangs = []
for k in range(len(subs) - 1):
    hang = subs[k + 1][0] - subs[k][0]
    hangs.append(hang)
    need = max(1.7, len(subs[k][1]) / 17.0)
    if hang < need - 1e-9:
        raise AssertionError(f"sub {k} pendek {hang:.2f} < {need:.2f}: {subs[k][1]!r}")
    if hang > 26.5 + 1e-9:
        raise AssertionError(f"sub {k} menggantung {hang:.2f}s: {subs[k][1]!r}")
print(f"DUR={DUR}s  sub={len(subs)} beat  hang_max={max(hangs):.1f}s  msg0={t0[0]}")
print("posters:", posters)
print("flash:", flash)
print("t0:", [round(x, 1) for x in t0])

(HERE / "timing.json").write_text(json.dumps(TM, indent=1, ensure_ascii=False))
frag = ("/* ---------- TIMING VIDEO 24 (satu sumber kebenaran): dihitung dari "
        "durasi voice 18 klip oleh timeline24rp.py ---------- */\\n"
        "const TM=" + json.dumps(TM, separators=(",", ":"), ensure_ascii=False) + ";\\n")
(HERE / "frag_time.js").write_text(frag)
_fix = (HERE / "frag_time.js").read_text().replace("\\n", chr(10))
(HERE / "frag_time.js").write_text(_fix)
print(f"timing.json + frag_time.js ok ({(HERE / 'frag_time.js').stat().st_size // 1024} KB)")
