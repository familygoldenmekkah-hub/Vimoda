#!/usr/bin/env python3
"""TIMELINE SERI AKIOMIDA "PENGENALAN BILANGAN" (3 part <=170s) - satu
sumber kebenaran per part. Membaca durasi voice /tmp/voice_pb/p{N}/
durations.json, menghitung momen m[], kartu babak div, diagram menyala
flash, poster, kuis, endcard, burst, subtitle EN, hening pra-Bobi (MA).
Hukum keras: DUR <= 170.0 per part (aturan pemilik). Output:
timing_p{N}.json di sini + salinan ke p{N}/timing.json."""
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

# konfigurasi per part: kartu babak, diagram, poster, kuis, hening MA,
# subtitle EN (per klip + pemenggalan), burst konfeti.
PARTS = {
    1: dict(
        div_open=("07.55", "PAGI DI SEKOLAH AKIOMIDA"),
        div_before={5: ("08.12", "SAMPAI SEPULUH!")},
        flash_after={4: 0}, poster={0: "AYO BERHITUNG!"},
        quiz_after=7, ma_before=None,
        flash_kick="ANGKA AKIOMIDA",
        sub_en=[
            "Akiomida School gate opens: let's count!",
            "What are numbers? Like what do they look like?",
            "Numbers name how many things there are!",
            "One, two, three, four, five: five fingers!",
            "Two hands make ten! Count them all!",
            "Up to ten! What about more? So fun!",
            "Count toys on the shelf: six toys!",
            "Numbers are playmates, not monsters!",
        ],
        split2={2: "Count slowly: one, two, three..."},
        extra_sub=("quiz_end", "Next: Mama Duck visits Akiomida!"),
        bursts=("clip3",),
    ),
    2: dict(
        div_open=("08.15", "TAMU MENGEJUTKAN"),
        div_before={4: ("08.29", "PERTANYAAN JAGOAN")},
        flash_after={3: 0}, poster={0: "NOL JUGA ANGKA!"},
        quiz_after=6, ma_before=4,
        flash_kick="BEBEK MAWAR",
        sub_en=[
            "Mama Duck arrives: six ducks in a row!",
            "One, two, four, seven? They jumped!",
            "One number for one duck. Point and count!",
            "Again together: six ducks at Akiomida!",
            "If all ducks go home... what number?",
            "Zero! It is a number too, a kind hero!",
            "Empty shelf means zero. Zero is cool!",
        ],
        split2={3: "One, two, three, four, five, six!"},
        extra_sub=("quiz_end", "Next: Part 3, counting together!"),
        bursts=("clip5",),
    ),
    3: dict(
        div_open=("08.30", "LAGU & KUE AKIOMIDA"),
        div_before={4: ("08.43", "KUIS BU GURU")},
        flash_after={3: 0}, poster={0: "SEMUA BISA BERHITUNG!"},
        quiz_after=4, ma_before=None,
        flash_kick="ANGKA AKIOMIDA",
        sub_en=[
            "Counting song: one to five, jump along!",
            "One cake for one kid. Everyone gets a share!",
            "Three plates: everyone gets a share!",
            "I used to fear numbers. Now I love them!",
            "Final mission: count Mama Duck's row!",
            "Tomorrow: stars at Akiomida Garden!",
        ],
        split2={1: "One for Kiki, one for Lolo, one for Bobi!"},
        extra_sub=None,
        bursts=("clip0", "clip3"),
    ),
}


def build(part):
    cfg = PARTS[part]
    D = json.loads((Path("/tmp/voice_pb") / f"p{part}" / "durations.json")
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
            # kuis di antara klip (pola video 24: tantangan -> kuis ->
            # penutup)
            q0 = t0[i] + d[i] + 1.4
            nxt = q0 + QUIZ_DUR + 0.7
        t0[i + 1] = round(nxt, 2)

    if quiz_after == n - 1:
        q0 = t0[quiz_after] + d[quiz_after] + 1.4
    else:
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

    # subtitle EN: satu beat per klip + pemenggalan + beat penutup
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
    # pengaman tempo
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
          f"hang_max={max(hangs):.1f}s  "
          f"quiz={quiz[0]}-{quiz[1]}  end0={end[0]}")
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
