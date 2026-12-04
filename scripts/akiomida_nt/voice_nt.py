#!/usr/bin/env python3
"""VOICE SERI AKIOMIDA "NILAI TEMPAT BILANGAN" - 3 PART <=170s.
Dunia baru: DUNIA NILAI TEMPAT. Karakter baru (aturan pemilik):
MIKDAD (penjelajah pemberani), BAMA (semangat), JULIUS (tenang),
MBAH BILANG (pemandu bijak). Materi: puluhan & satuan; sepuluh
satuan = satu puluhan; angka sama nilai beda; rumah nilai tempat.
Output: /tmp/voice_nt/p{N}/mNN.mp3 + durations.json."""
import argparse
import json
import subprocess
import time
from pathlib import Path

OUT = Path("/tmp/voice_nt")

PART_LINES = {
    1: [
        ("MBAH", "Selamat datang di Ladang Tongkat, Dunia Nilai Tempat! "
                 "Hari ini Mbah punya misi: mengenal puluhan dan "
                 "satuan. Ayo mulai!"),
        ("MIKDAD", "Mbah Bilang, tongkatnya banyak sekali! Ada berapa "
                   "kalau dihitung satu-satu?"),
        ("BAMA", "Aku hitung satu-satu: satu, dua, tiga sampai sepuluh! "
                 "Sepuluh tongkat lepas. Capek juga ya!"),
        ("MBAH", "Sekarang ikat sepuluh tongkat itu jadi satu ikatan. "
                 "Satu ikatan bernama satu puluhan!"),
        ("MIKDAD", "Wah, gampang! Sepuluh satuan sama dengan satu "
                   "puluhan. Aku mau ikat semuanya!"),
        ("JULIUS", "Coba hitung ikatannya, Mikdad: satu puluhan, dua "
                   "puluhan. Dua puluhan itu sepuluh plus sepuluh, ada "
                   "dua puluh tongkat!"),
        ("BAMA", "Aku tahu! Bilangan dua puluh tiga ada dua puluhan dan "
                 "tiga satuan. Dua ikatan plus tiga tongkat lepas!"),
        ("MBAH", "Tepat sekali, Bama! Puluhan dan satuan adalah nilai "
                 "tempat. Nanti kita main menara di lembah sebelah!"),
    ],
    2: [
        ("MBAH", "Selamat datang di Lembah Menara! Kita menyusun "
                 "bilangan dari balok puluhan dan kubus satuan. "
                 "Ayo susun!"),
        ("MIKDAD", "Aku susun dua puluh tiga: dua balok puluhan, tiga "
                   "kubus satuan. Dua puluhan tiga satuan, jadi dua "
                   "puluh tiga!"),
        ("BAMA", "Giliranku! Tiga puluhan, dua satuan. Eh, ini tiga "
                 "puluh dua! Baloknya sama banyak, tapi susunannya "
                 "beda!"),
        ("JULIUS", "Aku paham! Dua puluh tiga dan tiga puluh dua pakai "
                   "angka yang sama: dua dan tiga. Tapi tempatnya "
                   "ditukar, nilainya ikut beda!"),
        ("MIKDAD", "Mbah Bilang, kalau balok puluhannya ditukar ke "
                   "tempat satuan, bisa hancur menaranya dong?"),
        ("MBAH", "Betul, Mikdad! Jangan tukar tempatnya. Puluhan harus "
                 "di tempat puluhan, satuan di tempat satuan."),
        ("BAMA", "Aku jadi teliti! Angka sama belum tentu nilai sama, "
                 "tergantung tempatnya!"),
    ],
    3: [
        ("MBAH", "Selamat datang di Dusun Rumah Angka! Ada Rumah "
                 "Puluhan dan Rumah Satuan. Setiap angka punya rumah "
                 "nilai tempatnya sendiri!"),
        ("JULIUS", "Aku titip angka empat di Rumah Puluhan dan angka "
                   "dua di Rumah Satuan. Jadi empat puluh dua!"),
        ("MIKDAD", "Giliran aku: angka satu di Rumah Puluhan, angka "
                   "sembilan di Rumah Satuan. Sembilan belas!"),
        ("BAMA", "Wah seru! Kalau kedua rumah isi angka satu, jadi "
                 "sebelas. Satu puluhan satu satuan!"),
        ("MBAH", "Tantangan terakhir: sepuluh balok puluhan diatur "
                 "berbaris. Ada berapa puluhan semuanya? Hitung ya!"),
        ("MBAH", "Besok kita jelajahi ratusan di Dunia Nilai Tempat. "
                 "Puluhan dan satuan sudah kalian kenal. Sampai "
                 "jumpa!"),
    ],
}

VOICE_OF = {
    "MBAH": dict(voice="id-ID-GadisNeural", rate="-14%", volume="-6%"),
    "MIKDAD": dict(voice="id-ID-ArdiNeural", rate="+2%"),
    "BAMA": dict(voice="id-ID-ArdiNeural", rate="+18%"),
    "JULIUS": dict(voice="id-ID-GadisNeural", rate="+8%"),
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
