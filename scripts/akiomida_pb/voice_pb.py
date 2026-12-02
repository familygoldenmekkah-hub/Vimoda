#!/usr/bin/env python3
"""VOICE SERI AKIOMIDA "PENGENALAN BILANGAN" - 3 PART <=170 detik.
Nama tempat WAJIB Akiomida (aturan pemilik: tanpa label sekolah lain).
Satu naskah, tiga part masing-masing tuntas: pembuka + isi + kuis +
endcard. Output: /tmp/voice_pb/p{N}/mNN.mp3 + durations.json."""
import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

BASE = Path(__file__).parent
OUT = Path("/tmp/voice_pb")

# (who, teks lisan) per part. Kalimat pendek untuk anak, angka dilisankan
# utuh, tanpa label jenjang, tempat selalu Akiomida.
PART_LINES = {
    1: [
        ("BUGU", "Pagi, anak-anak hebat! Selamat datang di Sekolah "
                 "Akiomida! Hari ini kita berkenalan dengan bilangan. "
                 "Ayo, siapa yang siap berhitung?"),
        ("LOLO", "Bu Guru, bilangan itu apa sih? Seperti apa bentuknya? "
                 "Aku penasaran banget!"),
        ("BUGU", "Bilangan itu nama untuk banyaknya barang, sayang. "
                 "Satu... dua... tiga... empat... lima. Kalau kita hitung "
                 "pelan-pelan, semua bisa!"),
        ("KIKI", "Aku bisa, Bu! Lihat jari tanganku! Satu... dua... "
                 "tiga... empat... lima! Jari tanganku ada lima!"),
        ("TATA", "Kalau dua tangan digabung, jadi sepuluh! Satu, dua, "
                 "tiga, empat, lima, enam, tujuh, delapan, sembilan, "
                 "sepuluh!"),
        ("LOLO", "Wah, sampai sepuluh! Terus kalau lebih banyak? "
                 "Puluhan? Ratusan? Seru banget!"),
        ("KIKI", "Aku hitung mainan di rak: satu, dua, tiga, empat, lima, "
                 "enam! Ada enam mainan!"),
        ("BUGU", "Mantap, anak hebat! Nanti Bebek Mawar datang menjenguk "
                 "kita, kita hitung bareng lagi. Bilangan itu teman "
                 "bermain, bukan monster!"),
    ],
    2: [
        ("MOMO", "Haf haf! Teman-teman, ini Bebek Mawar dan kawan-kawan! "
                 "Mereka datang enam bersaudara ke Sekolah Akiomida!"),
        ("LOLO", "Satu... dua... empat... tujuh! Bu, kok angkanya "
                 "loncat-loncat ya? Aku lupa urutannya!"),
        ("TATA", "Eits, pelan-pelan, Lolo! Satu angka untuk satu bebek. "
                 "Hitung sambil tunjuk: satu... dua... tiga..."),
        ("TATA", "Ayo ulang bareng-bareng! Satu, dua, tiga, empat, lima, "
                 "enam! Ada enam bebek di halaman Akiomida!"),
        ("BOBI", "Bu Guruuu... kalau bebeknya sudah pulang semua, "
                 "angkanya jadi berapa?"),
        ("BUGU", "Kalau tidak ada sama sekali, itu namanya nol! Nol itu "
                 "angka juga, dan dia jagoan yang baik hati!"),
        ("LOLO", "Nol itu keren, Bu! Kalau rak mainannya kosong semua, "
                 "angkanya juga nol dong!"),
    ],
    3: [
        ("KIKI", "Ayo nyanyi bareng! Satu, dua, tiga, empat, lima... aku "
                 "hitung bebek sambil melompat! Hore!"),
        ("TATA", "Sekarang bagi kue di nampah. Satu kue untuk satu anak: "
                 "satu untuk Kiki, satu untuk Lolo, satu untuk Bobi. "
                 "Semua kebagian!"),
        ("KIKI", "Aku hitung piringnya: satu, dua, tiga! Tiga piring, "
                 "semua kebagian!"),
        ("LOLO", "Tahu nggak, Bu? Dulu aku takut angka. Tapi sekarang aku "
                 "suka banget! Bilangan itu temanku!"),
        ("BUGU", "Tantangan terakhir, anak hebat! Bebek Mawar berbaris "
                 "lagi. Ayo hitung ada berapa jumlahnya!"),
        ("BUGU", "Besok kita berhitung di Taman Akiomida: bintang, bunga, "
                 "dan kue ulang tahun! Bilangan itu teman bermain kita. "
                 "Sampai jumpa!"),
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
    print(f"part {args.part}: total voice {total:.1f}s ({len(durs)} klip) "
          f"-> {vdir/'durations.json'}")


if __name__ == "__main__":
    main()
