#!/usr/bin/env python3
"""VOICE SERI AKIOMIDA "MEMBACA DAN MENULIS BILANGAN" - 3 PART <=170s.
Dunia baru: Dunia Baca Tulis (Perpustakaan Angka, Bengkel Pena,
Galeri Kartu). Karakter baru: RIA (semangat), DENI (teliti),
MIRA (rajin), PAK TULIS (pustakawan pemandu). Materi: membaca angka
1-10 berurutan, menulis angka dengan garis & lekukan, membaca kata
bilangan. Output: /tmp/voice_mw/p{N}/mNN.mp3 + durations.json."""
import argparse
import json
import subprocess
import time
from pathlib import Path

OUT = Path("/tmp/voice_mw")

PART_LINES = {
    1: [
        ("PAK", "Selamat datang di Perpustakaan Angka! Hari ini kita "
                "berlatih membaca angka satu sampai sepuluh. Ayo buka "
                "bukunya!"),
        ("RIA", "Pak Tulis, buku ini penuh angka! Angka satu, angka "
                "dua, angka tiga. Aku bisa bacanya semua!"),
        ("DENI", "Aku lanjut: angka empat, angka lima, angka enam. "
                 "Bacanya pelan-pelan biar jelas!"),
        ("MIRA", "Aku juga bisa! Angka tujuh, angka delapan, angka "
                 "sembilan, angka sepuluh. Sepuluh angka selesai "
                 "kubaca!"),
        ("PAK", "Kalau berurutan, kita hafal: satu sampai sepuluh. "
                "Sekarang tebak: angka apa yang hilang di buku ini?"),
        ("RIA", "Aku tahu! Setelah angka enam langsung angka delapan. "
                "Yang hilang angka tujuh!"),
        ("DENI", "Keren, Ria! Aku bisa baca angka di mana-mana: di "
                 "buku, di pintu, dan di kartu."),
        ("PAK", "Sampai sini dulu latihan baca. Besok kita menulis "
                "angka di Bengkel Pena. Sampai jumpa, pembaca hebat!"),
    ],
    2: [
        ("PAK", "Selamat datang di Bengkel Pena! Hari ini kita "
                "menulis angka dengan benar. Pegang penamu, ayo "
                "mulai!"),
        ("RIA", "Aku menulis angka satu: satu garis lurus ke bawah. "
                "Beres, angka satu jadi!"),
        ("DENI", "Angka dua: melengkung dulu, lalu garis datar. "
                 "Kutulis pelan-pelan biar rapi!"),
        ("MIRA", "Angka tiga dua lekukan kecil seperti setengah hati! "
                 "Angka empat dan lima kutulis rapi juga!"),
        ("PAK", "Bagus sekali! Menulis angka tidak usah tergesa-gesa. "
                "Satu garis, satu lekukan, berurutan sampai sepuluh."),
        ("DENI", "Pak Tulis, kalau tulisanku miring atau terpotong, "
                 "gimana? Harus kutulis ulang ya?"),
        ("PAK", "Betul, tulis ulang pelan-pelan. Angka rapi enak "
                "dibaca. Besok kita baca kata bilangan di Galeri "
                "Kartu!"),
    ],
    3: [
        ("PAK", "Selamat datang di Galeri Kartu! Setiap kartu ada "
                "angka dan kata bilangannya. Ayo bacakan!"),
        ("MIRA", "Kartu pertama: angka satu, kata bilangannya SATU. "
                 "Angka dua, kata bilangannya DUA!"),
        ("RIA", "Kartu ini angka lima, katanya LIMA. Angka enam, "
                "katanya ENAM. Aku baca sambil menunjuk!"),
        ("DENI", "Aku terakhir: angka sembilan, kata bilangannya "
                 "SEMBILAN. Angka sepuluh, kata bilangannya SEPULUH!"),
        ("PAK", "Tantangan terakhir: sepuluh kartu kubalik semuanya. "
                "Bacakan kata bilangannya dari SATU sampai SEPULUH!"),
        ("PAK", "Kalian bisa membaca dan menulis angka sekarang. "
                "Pembaca dan penulis hebat! Sampai jumpa di Dunia "
                "Bilangan!"),
    ],
}

VOICE_OF = {
    "PAK": dict(voice="id-ID-ArdiNeural", rate="-12%", volume="-4%"),
    "RIA": dict(voice="id-ID-ArdiNeural", rate="+16%"),
    "DENI": dict(voice="id-ID-ArdiNeural", rate="+4%"),
    "MIRA": dict(voice="id-ID-GadisNeural", rate="+9%"),
}


def dur_of(fp):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "format=duration", "-of", "json", str(fp)],
                       capture_output=True, text=True)
    return float(json.loads(r.stdout)["format"]["duration"])


def gen_edge(who, text, fp):
    import asyncio
    import edge_tts
    kw = VOICE_OF[who]

    async def run():
        c = edge_tts.Communicate(text, kw["voice"], rate=kw["rate"],
                                 volume=kw.get("volume", "+0%"))
        await c.save(str(fp))
    asyncio.run(run())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    ap.add_argument("--only", default="")
    args = ap.parse_args()
    lines = PART_LINES[args.part]
    vdir = OUT / f"p{args.part}"
    vdir.mkdir(parents=True, exist_ok=True)
    pick = set(int(x) for x in args.only.split(",") if x.strip())
    for i, (who, text) in enumerate(lines):
        if pick and i not in pick:
            continue
        fp = vdir / f"m{i:02d}.mp3"
        if fp.exists() and fp.stat().st_size > 1000 and not pick:
            continue
        print(f"[{i:02d}] {who}: {text[:52]}...")
        for attempt in range(3):
            try:
                gen_edge(who, text, fp)
                break
            except Exception as e:
                print(f"   gagal ({e}), coba lagi {attempt + 1}")
                time.sleep(1.5)
        else:
            raise SystemExit(f"klip {i} gagal total")
    durs = {}
    for i in range(len(lines)):
        durs[f"m{i:02d}"] = round(dur_of(vdir / f"m{i:02d}.mp3"), 3)
    (vdir / "durations.json").write_text(json.dumps(durs))
    total = sum(durs.values())
    print(f"part {args.part}: total voice {total:.1f}s ({len(durs)} klip)")


if __name__ == "__main__":
    main()
