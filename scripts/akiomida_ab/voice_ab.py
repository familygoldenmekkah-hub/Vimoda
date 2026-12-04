#!/usr/bin/env python3
"""VOICE SERI AKIOMIDA "ANGKA DAN LAMBANG BILANGAN" - 3 PART <=170s.
Materi: bilangan = banyaknya barang; angka = lambang untuk menuliskan
bilangan; sepuluh lambang 0-9; teliti menulis; angka di sekitar kita.
Label seri baru TANPA klaim: Akiomida.com - Situs Matematika Kita Semua.
Output: /tmp/voice_ab/p{N}/mNN.mp3 + durations.json."""
import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

OUT = Path("/tmp/voice_ab")

PART_LINES = {
    1: [
        ("BUGU", "Pagi, anak hebat! Selamat datang kembali di Sekolah "
                 "Akiomida! Hari ini kita berkenalan dengan angka, "
                 "lambang untuk menuliskan bilangan. Ayo mulai!"),
        ("LOLO", "Bu Guru, angka itu apa sih? Beda nggak dengan "
                 "bilangan?"),
        ("BUGU", "Bilangan itu banyaknya barang, sayang. Angka itu "
                 "lambang untuk menuliskannya. Bilangan tiga ditulis "
                 "dengan angka tiga. Kaya gini bentuknya!"),
        ("KIKI", "Ohh, jadi angka itu tulisannya! Lihat, ini angka "
                 "satu: satu goresan lurus. Aku bisa menulisnya!"),
        ("TATA", "Aku bisa angka dua! Bentuknya seperti angsa: naik, "
                 "melengkung, turun. Bilangan dua ditulis dengan angka "
                 "dua!"),
        ("LOLO", "Keren! Angka satu, dua, tiga bentuknya beda-beda "
                 "semua. Kalau lambangnya tertukar, bilangannya ikut "
                 "salah dong?"),
        ("KIKI", "Ayo latihan menulis di papan: angka satu, dua, tiga. "
                 "Tulis pelan-pelan biar bentuknya rapi!"),
        ("BUGU", "Mantap! Angka itu lambang bilangan. Besok kita "
                 "kenalan dengan sepuluh lambang sekaligus, dari nol "
                 "sampai sembilan!"),
    ],
    2: [
        ("MOMO", "Haf haf! Teman-teman, Bebek Mawar bawa kartu angka ke "
                 "Sekolah Akiomida! Kartunya ada sepuluh: nol sampai "
                 "sembilan!"),
        ("LOLO", "Wah, kartunya banyak! Nol, satu, dua, tiga sampai "
                 "sembilan. Kok bisa cuma sepuluh untuk semua "
                 "bilangan?"),
        ("TATA", "Bisa, Lolo! Sepuluh lambang itu digabung terus. "
                 "Lambang satu dan nol digabung jadi tulisan sepuluh. "
                 "Ajaib kan?"),
        ("TATA", "Coba lihat angka enam dan sembilan. Bentuknya mirip, "
                 "tapi beda putaran. Kalau salah tulis, bilangannya "
                 "beda!"),
        ("BOBI", "Bu Guruuu, kalau kartu angkanya tertukar, tulisannya "
                 "ikut salah dong?"),
        ("BUGU", "Iya, Bobi! Makanya tulis pelan-pelan dan teliti. "
                 "Angka yang benar menuliskan bilangan yang benar."),
        ("LOLO", "Aku jadi teliti, Bu! Sepuluh lambang ajaib siap "
                 "menuliskan semua bilangan!"),
    ],
    3: [
        ("KIKI", "Ayo nyanyi lagu angka! Nol, satu, dua, tiga sampai "
                 "sembilan, lambang kita semua! Hore!"),
        ("TATA", "Sekarang kita cari angka di halaman. Lihat, bebek "
                 "kita pakai nomor: satu, dua, tiga sampai enam!"),
        ("KIKI", "Angka ada juga di buku: angka halaman! Halaman satu, "
                 "halaman dua. Angka bantu cari tempat cerita!"),
        ("LOLO", "Di depan sekolah ada papan nomor rumah! Angkanya "
                 "menunjukkan rumah. Keren, angka ada di mana-mana!"),
        ("BUGU", "Tantangan terakhir, anak hebat! Cocokkan lambang "
                 "angka dengan banyaknya bebek di halaman kita!"),
        ("BUGU", "Besok kita bermain menulis bilangan besar di Sekolah "
                 "Akiomida. Angka itu lambang bilangan, teman menulis "
                 "kita. Sampai jumpa!"),
    ],
}

VOICE_OF = {
    "BUGU": dict(voice="id-ID-GadisNeural", rate="-8%"),
    "KIKI": dict(voice="id-ID-GadisNeural", rate="+10%"),
    "TATA": dict(voice="id-ID-GadisNeural", rate="+2%"),
    "LOLO": dict(voice="id-ID-ArdiNeural", rate="+10%"),
    "BOBI": dict(voice="id-ID-ArdiNeural", rate="+18%"),
    "MOMO": dict(voice="id-ID-ArdiNeural", rate="+22%", volume="-4%"),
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
