#!/usr/bin/env python3
"""TIMELINE SERI AKIOMIDA "ANGKA DAN LAMBANG BILANGAN" (3 part <=170s).
Formula identik timeline teruji: momen dari durasi voice, kartu babak,
diagram menyala, poster, kuis, endcard, burst, subtitle EN, hening
pra-Bobi. Hukum keras: DUR <= 170.0. Output timing_p{N}.json + salinan
p{N}/timing.json."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).parent

VOFF = 0.42
GAP_MIN = 3.0
GAP_PAD = 1.25
FLASH_DUR = 3.4
FLASH_PAD = 1.3
POST_DUR = 2.6
TRANS_DUR = 2.4
QUIZ_DUR = 8.5

INTRO1 = [0.15, 4.2]
INTRO2 = [4.5, 7.6]
T0_FIRST = 10.2

PARTS = {
    1: dict(
        div_open=("09.00", "KELAS ANGKA AKIOMIDA"),
        div_before={6: ("09.14", "LATIHAN MENULIS")},
        flash_after={2: 0}, poster={0: "KENAL ANGKANYA!"},
        quiz_after=7, ma_before=None,
        sub_en=[
            "Akiomida class of numbers begins!",
            "What are digits? Different from numbers?",
            "Numbers count things; digits write them!",
            "Digit one: one straight stroke!",
            "Digit two: curved like a swan!",
            "Swapped digits mean swapped numbers!",
            "Practice writing: one, two, three!",
            "Digits are the writing of numbers!",
        ],
        split2={2: "Three is written with digit 3!"},
        extra_sub=("quiz_end", "Next: ten magic digits!"),
        bursts=("clip3",),
    ),
    2: dict(
        div_open=("09.15", "KARTU ANGKA DATANG"),
        div_before={4: ("09.29", "PERTANYAAN TELITI")},
        flash_after={3: 0}, poster={0: "SEPULUH LAMBANG!"},
        quiz_after=6, ma_before=4,
        sub_en=[
            "Mama Duck brings digit cards: 0 to 9!",
            "Only ten digits for all numbers?",
            "One and zero join to write ten!",
            "Six and nine: same shape, different turn!",
            "If cards swap, the writing is wrong!",
            "Write slowly and carefully!",
            "Ten magic digits, ready to write!",
        ],
        split2={2: "Join digits to write big numbers!"},
        extra_sub=("quiz_end", "Next: digits all around us!"),
        bursts=("clip6",),
    ),
    3: dict(
        div_open=("09.30", "LAGU ANGKA"),
        div_before={4: ("09.43", "KUIS BU GURU")},
        flash_after={3: 0}, poster={0: "ANGKA DI MANA-MANA!"},
        quiz_after=4, ma_before=None,
        sub_en=[
            "Number song: zero to nine!",
            "Ducks wear numbers: one to six!",
            "Book pages show digits!",
            "House boards show digits everywhere!",
            "Match digits with the duck count!",
            "Tomorrow: writing big numbers!",
        ],
        split2={1: "Numbers help us find things!"},
        extra_sub=None,
        bursts=("clip0", "clip3"),
    ),
}


def build(part):
    cfg = PARTS[part]
    D = json.loads((Path("/tmp/voice_ab") / f"p{part}" / "durations.json")
                   .read_text())
    n = len(D)
    d = [D[f"m{i:02d}"] for i in range(n)]
    t0 = [0.0] * n
    t0[0] = T0_FIRST
    div = [[7.8, cfg["div_open"][0], cfg["div_open"][1]]]
    flash = [[0.0, 0.0]]
    posters = []

    DIV_BEFORE = {k: ki + 1 for ki, k in enumerate(sorted(cfg["div_before"]))}
    FLASH_AFTER = cfg["flash_after"]
    POSTER_AFTER = cfg["poster"]
    quiz_after = cfg["quiz_after"]
    ma_before = cfg["ma_before"]

    for i in range(n - 1):
        nxt = t0[i] + max(GAP_MIN, d[i] + GAP_PAD)
        if i in FLASH_AFTER:
            fi = FLASH_AFTER[i]
            ft = t0[i] + d[i] + FLASH_PAD
            flash[fi] = [round(ft, 2), round(ft + FLASH_DUR, 2)]
            nxt = flash[fi][1] + 1.4
            if fi in POSTER_AFTER:
                pt = flash[fi][1] + 0.5
                posters.append([round(pt, 2), round(pt + POST_DUR, 2),
                                POSTER_AFTER[fi]])
                nxt = posters[-1][1] + 1.3
        if (i + 1) in DIV_BEFORE:
            ki = DIV_BEFORE[i + 1]
            ct = nxt + 0.35
            wt, lb = cfg["div_before"][i + 1]
            while len(div) <= ki:
                div.append([0.0, "", ""])
            div[ki] = [round(ct, 2), wt, lb]
            nxt = ct + TRANS_DUR
        if i == quiz_after - 1 and quiz_after < n:
            q0 = t0[i] + d[i] + 1.4
            nxt = q0 + QUIZ_DUR + 0.7
        t0[i + 1] = round(nxt, 2)

    q0 = t0[quiz_after] + d[quiz_after] + 1.4
    quiz = [round(q0, 2), round(q0 + QUIZ_DUR, 2)]

    if ma_before is not None:
        ma = [round(t0[ma_before] - 1.0, 2), t0[ma_before]]
    else:
        ma = [-1.0, -1.0]

    if quiz_after == n - 1:
        end0 = quiz[1] + 1.2
    else:
        end0 = t0[n - 1] + d[n - 1] + 1.6
    end = [round(end0, 2), round(end0 + 0.2, 2),
           round(end0 + 2.5, 2), round(end0 + 3.5, 2)]
    DUR = round(end[0] + 5.0, 2)
    assert DUR <= 170.0, f"part {part}: DUR {DUR} > 170 (aturan pemilik)"

    subs = []
    for i in range(n):
        subs.append([t0[i], cfg["sub_en"][i]])
        if i in cfg["split2"]:
            subs.append([round(t0[i] + d[i] * 0.48, 2), cfg["split2"][i]])
    kind, _txt = (cfg["extra_sub"] or ("none", ""))
    if kind == "quiz_end":
        subs.append([round(quiz[1] + 0.2, 2), cfg["extra_sub"][1]])
    subs = sorted([[round(s0, 2), s1] for s0, s1 in subs], key=lambda x: x[0])

    bursts = []
    for key in cfg["bursts"]:
        ci = int(key[4:])
        bursts.append([round(t0[ci] + 0.2, 2), round(t0[ci] + 2.9, 2)])

    TM = dict(dur=DUR, wins=[3.8, TRANS_DUR, TRANS_DUR, TRANS_DUR],
              m=t0, div=div, flash=flash, posters=posters, subs=subs,
              bursts=bursts, quiz=quiz, end=end, ma=ma, voff=VOFF, d=d,
              intro=[INTRO1, INTRO2], photos=[0])
    for i in range(n - 1):
        gap = t0[i + 1] - t0[i]
        assert gap >= GAP_MIN - 1e-9, f"gap {i} {gap:.2f}"
    hangs = []
    for k in range(len(subs) - 1):
        hang = subs[k + 1][0] - subs[k][0]
        hangs.append(hang)
        need = max(1.7, len(subs[k][1]) / 17.0)
        assert hang >= need - 1e-9, f"sub {k} pendek {hang:.2f} < {need:.2f}"
        assert hang <= 26.5 + 1e-9, f"sub {k} menggantung {hang:.2f}s"
    last_disp = DUR - subs[-1][0]
    assert last_disp >= 1.7, f"sub terakhir {last_disp:.2f}s"
    print(f"part {part}: DUR={DUR}s  klip={n}  sub={len(subs)} beat  "
          f"hang_max={max(hangs):.1f}s  quiz={quiz[0]}-{quiz[1]}")
    print(f"  flash={flash}  posters={posters}  ma={ma}")
    return TM


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    args = ap.parse_args()
    TM = build(args.part)
    (HERE / f"timing_p{args.part}.json").write_text(
        json.dumps(TM, indent=1, ensure_ascii=False))
    pdir = HERE / f"p{args.part}"
    pdir.mkdir(parents=True, exist_ok=True)
    (pdir / "timing.json").write_text(
        json.dumps(TM, indent=1, ensure_ascii=False))
    print(f"timing_p{args.part}.json + p{args.part}/timing.json ok")


if __name__ == "__main__":
    main()
