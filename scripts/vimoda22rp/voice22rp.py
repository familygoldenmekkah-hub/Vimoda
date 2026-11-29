#!/usr/bin/env python3
"""VOICE ACTING rev24 VIDEO 22 - generator suara 6 chara (24 klip).
Formula Dialog AKIOMIDA v1 (F1-F8) diterapkan pada LINES. Produksi
9:16 SAJA (L1 revisi 2026-11-28).

Engine adapter (pilih via --engine):
  edge   (default) edge-tts neural lokal-jaringan: id-ID-GadisNeural (w) +
         id-ID-ArdiNeural (m), variasi rate per chara (rev16: TANPA pitch
         shift - pitch hack bikin robotik; intonasi hidup lewat tanda baca).
  voicestudio  proyek OSS debpalash/VoiceStudio (voicestudio.sh) - CLI
         resminya: `voicestudio voices list`, `speak`, `dub generate
         --output FILE`, `settings get/set`, flag --json, endpoint eksternal
         via VOICESTUDIO_URL. Aplikasi desktop Electron-nya tidak bisa jalan
         di sandbox headless ini, jadi adapter ini menunggu VOICESTUDIO_URL /
         instalasi lokal pemilik: mengikuti kontrak CLI terdokumentasi
         (`voicestudio speak <text> --voice <name> --output <file>`) lalu
         fallback POST Local API bila --json mengembalikan endpoint.
  zai    `z-ai tts -i <text> -o <file> --voice <v> --speed <s>` (cadangan).

Teks lisan dinormalisasi (1/2 -> satu per dua, 0,5 -> nol koma lima),
sopan (aturan #39), tanpa tanda aksi *...* (aksi tetap visual), jeda
dramatis dari elipsis (rev16).
Output: /tmp/voice22/mNN.mp3 + /tmp/voice22/durations.json (24 klip)
"""
import argparse
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path

OUT = Path("/tmp/voice22")

# (who, teks lisan) - rev24: skema PANEN PERTAMA (bahan bilangan:
# teknik menghitung di kebun), sapaan unik per chara (F1), arc
# tsun-dere NING (F4), cermin fakta lawan (F5), empati KAMU (F8).
# Angka dilisankan; sopan (#39).
LINES = [
    ("PUSAT", "Perhatian, anak kebun! Kebun kita resmi dibuka. Sepuluh "
              "polybag tomat, nomor satu sampai sepuluh, sudah berbaris "
              "rapi. Selamat berkebun!"),
    ("NING", "Tomat gue udah mau panen, kak! Gue hitung dua puluh tiga... "
             "eh, tadi sempet dua puluh tujuh. Yaa gapapa, yang penting "
             "banyak."),
    ("JAYA", "Dua angka beda buat kebun yang sama? Itu tandanya ada yang "
             "keliru waktu menghitung, bukan ajaib. Santai, kita cek "
             "bareng."),
    ("KAMU", "Coba hitung ulang pelan-pelan, kak Ning. Sekali lagi "
             "aja... tanpa buru-buru."),
    ("SASA", "Aku sih beli jadi di pasar. Tapi nungguin hasil hitung "
             "kak Ning seru... kayak nonton lomba."),
    ("NING", "Hmph, jelas jari gue yang kurang lincah! Tomatnya "
             "kecil-kecil, gampang kelewat satu dua. Bukan salah "
             "gue... mata gue terlalu jujur."),
    ("JAYA", "Nah, itu kuncinya: tomat kecil gampang kelewat atau "
             "kehitung dua kali. Menghitung itu bukan soal cepat... "
             "tapi soal gak ada yang bolong."),
    ("PUSAT", "Papan menghitung terkirim. Geser satu tomat... ucap satu "
              "angka. Jangan ada yang bolong, jangan ada yang dobel."),
    ("KAMU", "Kuncinya sederhana: geser satu tomat, ucap satu angka. "
             "Satu, dua, tiga... sampai keranjang habis."),
    ("JAYA", "Dan angka terakhir yang kamu ucapkan itu penentu jumlah. "
             "Terakhir dua puluh empat? Berarti isinya dua puluh "
             "empat."),
    ("PUSAT", "Nomor polybag itu alamat: polybag tujuh berdiri di "
              "posisi tujuh. Hasil hitung itu jumlah: dua puluh empat "
              "tomat di keranjang."),
    ("SASA", "Berarti kalau nggak ngitung, nggak akan tahu isinya. "
             "Jumlah itu pegangan angka terakhir... bukan feeling ya?"),
    ("KAMU", "Betul! Feeling gampang melenceng. Angka terakhir hasil "
             "hitung yang jujur... itu yang pegang jumlah."),
    ("NING", "Oke, gue ngaku. Gue asal ngitung sambil ngebut: ada yang "
             "kelewat... ada yang kehitung dua kali. Makanya angkanya "
             "gak konsisten."),
    ("PUSAT", "Buat yang baru gabung: jurus panen tepat. Geser "
              "satu... ucap satu... angka terakhir, jumlah."),
    ("JAYA", "Minggu depan hitung bareng semua petak. Kak Ning pegang "
             "keranjang, gue pegang catatan. Dua juri, satu kebun."),
    ("NING", "Hmph, oke! Gue hitung ulang pelan-pelan, satu per satu. "
             "Kalau hasilnya gak konsisten lagi... gue serahkan "
             "polybag ke Sasa!"),
    ("PUSAT", "Pertanyaan kebun. Polybag bernomor satu sampai "
              "sepuluh... yang terakhir nomor berapa? Dan angka "
              "terakhir hasil hitung menunjuk apa?"),
    ("JAYA", "Yang terakhir nomor sepuluh. Dan angka terakhir hasil "
             "hitung menunjuk jumlah... bukan urutan."),
    ("SASA", "Kedengerannya sepele, tapi ini yang bikin panen gak jadi "
             "drama. Aku catat juga: jam enam empat puluh, keranjang "
             "kak Ning isinya dua puluh empat pas."),
    ("PUSAT", "Voting kebun dibuka. Mana yang lebih sering bikin salah "
              "hitung: tomat kecil yang kelewat... atau tomat yang "
              "kehitung dua kali?"),
    ("KAMU", "Aku juga pernah gitu, kak. Sekarang tiap panen geser "
             "satu, ucap satu... hasilnya konsisten. Keranjang kak "
             "Ning kemarin dua puluh empat, pas!"),
    ("PUSAT", "Voting ditutup: pelan tapi teliti menang. Dua-duanya "
              "berbahaya... tapi kelewat paling sering."),
    ("PUSAT", "Besok: pecahan di kebun, setengah sendok pupuk. Selamat "
              "panen... jangan lupa hitung!"),

]

# profil suara per chara per engine - rev16: TANPA pitch shift (pitch hack
# bikin robotik = keluhan pemilik); cukup rate lembut + volume. MYST pelan
# dan suaranya sedikit dipelanakan untuk rasa misterius.
EDGE_VOICE = {
    "NING": dict(voice="id-ID-GadisNeural", rate="+12%"),
    "SASA": dict(voice="id-ID-GadisNeural", rate="-6%"),
    "JAYA": dict(voice="id-ID-ArdiNeural", rate="+4%"),
    "KAMU": dict(voice="id-ID-ArdiNeural", rate="+12%"),
    "PUSAT": dict(voice="id-ID-ArdiNeural", rate="-16%", volume="-8%"),
}
ZAI_VOICE = {"NING": "kazi", "SASA": "xiaochen", "JAYA": "jam",
             "KAMU": "kago", "PUSAT": "senja"}
ZAI_SPEED = {"NING": 1.12, "SASA": 0.94, "JAYA": 1.08,
             "KAMU": 1.0, "PUSAT": 0.8}


def dur_of(fp):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                        "format=duration", "-of", "csv=p=0", str(fp)],
                       capture_output=True, text=True)
    return float(r.stdout.strip())


def gen_edge(who, text, fp):
    import asyncio
    import edge_tts
    p = EDGE_VOICE[who]

    async def run():
        kw = dict(p)
        pitch = kw.pop("pitch", None) or "+0Hz"
        vol = kw.pop("volume", None) or "+0%"
        c = edge_tts.Communicate(text, kw["voice"], rate=kw["rate"],
                                 pitch=pitch, volume=vol)
        await c.save(str(fp))
    asyncio.run(run())


def gen_zai(who, text, fp):
    subprocess.run(["z-ai", "tts", "-i", text, "-o", str(fp),
                    "--voice", ZAI_VOICE[who], "--speed", str(ZAI_SPEED[who])],
                   check=True, capture_output=True)


def gen_voicestudio(who, text, fp):
    """Ikuti kontrak CLI VoiceStudio terdokumentasi. Butuh instalasi lokal
    pemilik (CLI `voicestudio` di PATH) atau VOICESTUDIO_URL ke Local API."""
    import os
    import urllib.request
    url = os.environ.get("VOICESTUDIO_URL", "")
    if url:
        req = urllib.request.Request(
            url.rstrip("/") + "/tts",
            data=json.dumps({"text": text, "voice": who.lower(),
                             "output": str(fp)}).encode(),
            headers={"Content-Type": "application/json"})
        urllib.request.urlopen(req, timeout=120)
        return
    cli = shutil.which("voicestudio")
    if not cli:
        raise RuntimeError("VoiceStudio tidak tersedia di sandbox headless "
                           "(aplikasi desktop Electron + unduh model GUI); "
                           "pakai --engine edge, atau pasang VOICESTUDIO_URL")
    subprocess.run([cli, "speak", text, "--voice", who.lower(),
                    "--output", str(fp)], check=True, capture_output=True)


ENGINES = {"edge": gen_edge, "zai": gen_zai, "voicestudio": gen_voicestudio}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", default="edge", choices=list(ENGINES))
    ap.add_argument("--only", type=int, nargs="+", default=[],
                    help="regenerasi klip tertentu (indeks 0-23)")
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    durs = {}
    rng = range(len(LINES)) if not a.only else a.only
    for i in rng:
        who, text = LINES[i]
        fp = OUT / f"m{i:02d}.mp3"
        for attempt in range(3):
            try:
                ENGINES[a.engine](who, text, fp)
                d = dur_of(fp)
                if d < 0.8:
                    raise RuntimeError(f"klip terlalu pendek ({d:.2f}s)")
                durs[f"m{i:02d}"] = round(d, 3)
                print(f"m{i:02d} {who:4s} {d:5.2f}s ok")
                break
            except Exception as e:
                print(f"m{i:02d} attempt {attempt + 1} gagal: {e}",
                      file=sys.stderr)
                if attempt == 2:
                    raise
                time.sleep(2)
    # merge/refresh durations.json (jaga klip yang tidak diregenerasi)
    dj = OUT / "durations.json"
    if a.only and dj.exists():
        old = json.loads(dj.read_text())
        old.update(durs)
        durs = old
    dj.write_text(json.dumps(durs, indent=1))
    total = sum(durs.values())
    print(f"total voice: {total:.1f}s ({len(durs)} klip) -> {dj}")


if __name__ == "__main__":
    main()
