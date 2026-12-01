#!/usr/bin/env python3
"""VOICE ACTING VIDEO 24 "AYO BERHITUNG: Angka Bertemu di TK Ceria" -
generator suara 6 chara (18 klip) edisi anak TK. Engine adapter sama
dengan video 23 (edge default; zai/voicestudio cadangan). Kalimat TK:
pendek, banyak ulangan berhitung, kata seru. Angka dilisankan utuh,
sopan, nol emoji. Output: /tmp/voice24/mNN.mp3 + durations.json (18)."""
import argparse
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path

OUT = Path("/tmp/voice24")

# (who, teks lisan) - edisi TK Ceria. Angka dilisankan; kalimat pendek;
# sapaan hangat; nol kata terlarang (banned QA).
LINES = [
    ("BUGU", "Pagi, anak-anak hebat! Selamat datang di TK Ceria! Hari ini "
             "kita bermain dengan angka. Ayo, siapa yang siap berhitung?"),
    ("LOLO", "Bu Guru, Bu Guru! Angka itu apa sih? Seperti apa bentuknya? "
             "Aku penasaran banget!"),
    ("BUGU", "Angka itu nama untuk banyaknya barang, sayang. Satu... dua... "
             "tiga... empat... lima. Kalau kita hitung pelan-pelan, "
             "semua bisa!"),
    ("KIKI", "Aku bisa, Bu! Lihat jari tanganku! Satu... dua... tiga... "
             "empat... lima! Jari tanganku ada lima!"),
    ("TATA", "Kalau dua tangan digabung, jadi sepuluh! Satu, dua, tiga, "
             "empat, lima, enam, tujuh, delapan, sembilan, sepuluh!"),
    ("LOLO", "Wah, sampai sepuluh! Terus kalau lebih banyak? Puluhan? "
             "Ratusan? Seru banget!"),
    ("BUGU", "Santai, sayang. Angka itu teman bermain, bukan monster. "
             "Coba lihat ke halaman, ada tamu baru datang!"),
    ("MOMO", "Haf haf! Teman-teman, ini Bebek Mawar dan kawan-kawan! "
             "Mereka datang enam bersaudara!"),
    ("LOLO", "Satu... dua... empat... tujuh! Bu, kok angkanya "
             "loncat-loncat ya? Aku lupa urutannya!"),
    ("TATA", "Eits, pelan-pelan, Lolo! Satu angka untuk satu bebek. "
             "Hitung sambil tunjuk: satu... dua... tiga..."),
    ("TATA", "Ayo ulang bareng-bareng! Satu, dua, tiga, empat, lima, "
             "enam! Ada enam bebek di halaman kita!"),
    ("BOBI", "Bu Guruuu... kalau bebeknya sudah pulang semua, angkanya "
             "jadi berapa?"),
    ("BUGU", "Kalau tidak ada sama sekali, itu namanya nol! Nol itu angka "
             "juga, dan dia jagoan yang baik hati!"),
    ("KIKI", "Ayo nyanyi bareng! Satu, dua, tiga, empat, lima... aku "
             "hitung bebek sambil melompat! Hore!"),
    ("TATA", "Sekarang bagi kue di nampah. Satu kue untuk satu anak: "
             "satu untuk Kiki, satu untuk Lolo, satu untuk Bobi. "
             "Semua kebagian!"),
    ("LOLO", "Tahu nggak, Bu? Dulu aku takut angka. Tapi sekarang aku "
             "suka banget! Angka itu temanku!"),
    ("BUGU", "Tantangan terakhir, anak hebat! Bebek Mawar berbaris lagi. "
             "Ayo hitung ada berapa jumlahnya!"),
    ("BUGU", "Besok kita berhitung di taman: bintang, bunga, dan kue "
             "ulang tahun! Angka itu teman bermain kita. Sampai jumpa, "
             "anak hebat!"),
]

# suara TK: ceria, rate naik untuk anak, guru pelan hangat; TANPA pitch hack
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


def gen_zai(who, text, fp):
    v = {"BUGU": "female", "KIKI": "female", "TATA": "female",
         "LOLO": "male", "BOBI": "male", "MOMO": "male"}[who]
    sp = {"BUGU": 0.9, "KIKI": 1.15, "TATA": 1.0, "LOLO": 1.15,
          "BOBI": 1.25, "MOMO": 1.3}[who]
    subprocess.run(["z-ai", "tts", "-i", text, "-o", str(fp),
                    "--voice", v, "--speed", str(sp)], check=True)


def gen_voicestudio(who, text, fp):
    raise SystemExit("voicestudio tidak tersedia di sandbox; "
                     "pakai --engine edge, atau pasang VOICESTUDIO_URL")


ENGINES = {"edge": gen_edge, "zai": gen_zai, "voicestudio": gen_voicestudio}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="edge", choices=list(ENGINES))
    ap.add_argument("--only", default="", help="indeks klip, mis. 3,7")
    args = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    pick = set(int(x) for x in args.only.split(",") if x.strip())
    for i, (who, text) in enumerate(LINES):
        if pick and i not in pick:
            continue
        fp = OUT / f"m{i:02d}.mp3"
        if fp.exists() and fp.stat().st_size > 1000 and not pick:
            continue
        print(f"[{i:02d}] {who}: {text[:52]}...")
        for attempt in range(3):
            try:
                ENGINES[args.engine](who, text, fp)
                break
            except Exception as e:
                print(f"   gagal ({e}), coba lagi {attempt + 1}")
                time.sleep(1.5)
        else:
            raise SystemExit(f"klip {i} gagal total")
    durs = {}
    for i in range(len(LINES)):
        fp = OUT / f"m{i:02d}.mp3"
        durs[f"m{i:02d}"] = round(dur_of(fp), 3)
    (OUT / "durations.json").write_text(json.dumps(durs))
    total = sum(durs.values())
    print(f"total voice: {total:.1f}s ({len(durs)} klip) -> "
          f"{OUT/'durations.json'}")


if __name__ == "__main__":
    main()
