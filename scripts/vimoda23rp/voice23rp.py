#!/usr/bin/env python3
"""VOICE ACTING rev25 VIDEO 23 - generator suara 6 chara (24 klip).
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

Teks lisan dinormalisasi (angka dilisankan utuh), sopan (aturan #39),
tanpa tanda aksi *...* (aksi tetap visual), jeda dramatis dari elipsis.
Output: /tmp/voice23/mNN.mp3 + /tmp/voice23/durations.json (24 klip)
"""
import argparse
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path

OUT = Path("/tmp/voice23")

# (who, teks lisan) - rev25: skema SEMUA HARUS TERHITUNG (bahan naskah drama
# Yuyanaka "Yusuha": bilangan di acara sekampung), sapaan unik per chara (F1),
# arc tsun-dere BEM (F4), cermin fakta lawan (F5), empati KAMU (F8).
# Angka dilisankan; sopan (#39).
LINES = [
    ("PUSAT", "Perhatian, warga semua! Acara makan bersama besok siang "
              "resmi dibuka. Daftar kehadiran terhitung seratus delapan "
              "puluh orang. Lapak, tenda, dan deretan kursi mulai kami "
              "pasang sekarang."),
    ("BEM", "Seratus delapan puluh, seratus tiga ratus... yang penting "
            "ramai, kak! Kira-kira cukup semua, kok. Gak perlu ribet-ribet "
            "hitung."),
    ("NAD", "Kira-kira itu musuh utama kampung, kak Bem. Di daftar wajib "
            "tertulis: beras tiga puluh kilogram, ayam dua puluh kilogram, "
            "air minum dua ratus botol. Kalau perkiraanmu meleset... "
            "siapa yang tanggung?"),
    ("KAMU", "Aku bantu catat, kak Nad. Angka yang tertulis itu pegangan "
             "seluruh tim... bukan cuma ingatan."),
    ("DANI", "Kalau begitu kita tes lapangan. Kursi yang tercatat ada "
             "seratus lima puluh. Daftar tamunya seratus delapan puluh. "
             "Kita kurang tiga puluh kursi!"),
    ("BEM", "Hmph, santai pak Dani! Pasti masih ada kursi tersembunyi "
            "di balai... nanti juga ketemu. Yang penting niatnya tulus. "
            "Kursi gitu doang."),
    ("PAKRAH", "Di tokoku, aku nggak bisa jual kira-kira lima kilogram "
               "ke pembeli. Neraca yang bikin orang percaya. Tanpa "
               "bilangan... dagang dan urusan kampung jadi kacau."),
    ("PUSAT", "Papan balai terkirim. Kursi balai sembilan puluh... "
              "tersembunyi dua puluh. Tertulis: layak pakai sembilan "
              "puluh enam."),
    ("NAD", "Kursinya akhirnya ketemu! Sembilan puluh dari "
            "balai, ditambah dua puluh tersembunyi. Semua terhitung: "
            "seratus sepuluh."),
    ("KAMU", "Tapi jangan asal pakai! Kursi retak dan goyang kami "
             "sortasi dulu. Tertulis di papan: layak pakai sembilan "
             "puluh enam. Itu namanya angka jujur."),
    ("PAKRAH", "Jumlah yang dipakai harus sama dengan yang tercatat. "
               "Dagang dan kampung sama saja... pegangannya angka, "
               "bukan feeling."),
    ("DANI", "Makanya aku minta ukur dulu: tenda ke meja utama tiga "
             "meter, biar pengaturan jalan lancar. Air minum dua ratus "
             "botol juga sudah dipesan."),
    ("BEM", "Sampai tiga meter diukur juga? Kalau utang sembilan juta "
            "sih gue takut dihitung... hehe."),
    ("NAD", "Malah itu contoh bagus, kak Bem. Utang yang jelas "
            "jumlahnya... lebih gampang dilunasi daripada utang "
            "kira-kira. Angka itu teman pembayaran, bukan penakut."),
    ("PUSAT", "Buat yang baru gabung: jurus tulis angkanya. Terhitung, "
              "tercatat... teruji."),
    ("KAMU", "Tadi ada anak kecil ikut bawa kursi. Dia tanya, kenapa "
             "dihitung satu per satu. Aku jawab: supaya tangan kecilnya "
             "juga kebagian nasi."),
    ("BEM", "Oke... gue ngaku. Gue takut angka karena takut salah, "
            "makanya asal kira-kira. Padahal kalau ditulis... salahnya "
            "kelihatan dan bisa langsung dibenerin."),
    ("PUSAT", "Pertanyaan kampung. Kursi balai sembilan puluh tambah "
              "dua puluh, layak pakai sembilan puluh enam: berapa yang "
              "tidak layak? Dan rumor tiga ratus di feed, data seratus "
              "delapan puluh: selisihnya berapa?"),
    ("NAD", "Yang tidak layak empat belas, karena seratus sepuluh "
            "dikurangi sembilan puluh enam. Rumor tiga ratus dan data "
            "seratus delapan puluh... selisihnya seratus dua puluh. "
            "Dua-duanya angka tertulis, bukan perkiraan."),
    ("DANI", "Soal rumor di feed yang bilang lebih dari tiga ratus "
             "orang... sudah aku cek ulang: data terhitung tetap "
             "seratus delapan puluh. Cek sumber dulu... baru kaget."),
    ("PUSAT", "Voting kampung dibuka. Mana yang lebih sering bikin "
              "persiapan gagal: perkiraan asal... atau takut mencatat "
              "angka?"),
    ("KAMU", "Aku paham, kak Bem. Dulu aku juga takut salah hitung "
             "sampai tidak menulis apa-apa. Sekarang semua tercatat: "
             "seratus delapan puluh porsi, sembilan puluh enam kursi... "
             "semuanya kebagian."),
    ("PUSAT", "Voting ditutup: perkiraan asal paling sering bikin gagal. "
              "Takut catat ikut berbahaya. Jadi mulai sekarang... tulis "
              "angkanya."),
    ("PUSAT", "Besok: papan harga di lapak masuk angka besaran ratusan. "
              "Terhitung itu pesta juga! Sampai jumpa di AKIOMIDA.COM."),
]

# profil suara per chara per engine - rev16: TANPA pitch shift (pitch hack
# bikin robotik = keluhan pemilik); cukup rate lembut + volume. PAK RAH
# pelan dan sedikit dipelanakan untuk rasa bapak tua bijaksana.
EDGE_VOICE = {
    "BEM": dict(voice="id-ID-ArdiNeural", rate="+10%"),
    "NAD": dict(voice="id-ID-GadisNeural", rate="+4%"),
    "PAKRAH": dict(voice="id-ID-ArdiNeural", rate="-14%", volume="-6%"),
    "DANI": dict(voice="id-ID-ArdiNeural", rate="-4%"),
    "KAMU": dict(voice="id-ID-ArdiNeural", rate="+12%"),
    "PUSAT": dict(voice="id-ID-GadisNeural", rate="-8%"),
}
ZAI_VOICE = {"BEM": "kago", "NAD": "kazi", "PAKRAH": "jam",
             "DANI": "jam", "KAMU": "kago", "PUSAT": "senja"}
ZAI_SPEED = {"BEM": 1.1, "NAD": 1.05, "PAKRAH": 0.86,
             "DANI": 0.96, "KAMU": 1.0, "PUSAT": 0.9}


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
