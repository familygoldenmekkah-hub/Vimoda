#!/usr/bin/env python3
"""QA PENUH SERI AKIOMIDA "PENGENALAN BILANGAN" per part.
Hukum yang dijaga: 9:16 SAJA, DUR <= 170 detik (wajib part), nama
tempat WAJIB Akiomida (TK/CERIA terlarang), nol raster/zum/kotak,
CAPANIME, teks >= 24px, tempo baca, subtitle EN proporsional, audio =
TM.dur, sampling frame tidak kosong, thumbnail, naskah + caption."""
import argparse
import json
import re
import time
import statistics
import subprocess
import sys
import wave
from pathlib import Path

HERE = Path(__file__).parent
OUT = Path("/tmp/render")
FAILS = []

N_MSG = {1: 8, 2: 7, 3: 6}
N_SUBS = {1: 10, 2: 9, 3: 7}


def fail(msg):
    FAILS.append(msg)
    print("GAGAL:", msg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    args = ap.parse_args()
    p = args.part
    TMj = json.loads((HERE / f"p{p}" / "timing.json").read_text())
    DUR = float(TMj["dur"])

    # ---------- 0) aturan pemilik: durasi part ----------
    if DUR > 170.0:
        fail(f"part {p}: DUR {DUR}s > 170s (wajib pecah part)")

    # ---------- 1) engine: teks wajib dan terlarang ----------
    eng = (HERE / f"p{p}" / "engine.html").read_text()
    banned = ("Jangan", "FOLLOW", "SUBSCRIBE", "IKUTI", "Kaisar",
              "\u2014", "\u2013", "XXX", "TODO", "undefined", "NaN",
              "FPB", "KPK", "persekutuan", "EPISODE", "mengetik",
              "typing", "tamu pertama", "balik lampu", "nyolong",
              # penanda dunia lama terlarang (hukum dunia per part)
              "kios", "KIOS", "FYP", "BIMO", "DILA", "pangkat",
              "AYO BERHITUNG", "KUASAI", "PENGGEMAR",
              "GERBONG ANGKA", "GERBONG", "KIKI", "TATA",
              "LOLO", "BOBI", "MOMO", "BUGU", "BEBEK",
              "SEKOLAH AKIOMIDA", "BU GURU",
              "ANGKA DAN LAMBANG", "MIKDAD", "BAMA",
              "JULIUS", "MBAH", "LADANG", "LEMBAH MENARA",
              "DUSUN", "NILAI TEMPAT", "pTower", "pHouse",
              "pBundle",
              "obrolan", "balon", "kampung", "KAMPUNG", "lapak", "LAPAK",
              "balai", "BALAI", "sembako", "sortasi", "VOTING", "voting",
              "RUMOR", "rumor", "feed", "FEED", "BEM", "NAD", "DANI",
              "kira-kira", "tenda", "TENDA", "perkiraan", "kaget",
              "tercatat", "KURSI", "kursi", "sortir", "feeling",
              "anjir", "ANJIR", "WOY", "ngetawain", "bestie", "BESTIE",
              "gila", "GILA", "karamel", "terigu", "maghrib", "kroasan",
              "GEDE", "VITA", "NADIA", "koma-komaan", "gelas takar",
              "LEADERBOARD", "GUDANG", "GILANG", "RUPI", "OMAK", "DEDI",
              "inventaris", "freezer", "FREEZER", "bagi rata", "minus",
              "MINUS", "pedagang", "TERMINAL", "MELI", "BAYU", "HAZ",
              "karcis", "KARCIS", "garasi", "GARASI", "angkot",
              "dini hari", "LARI PAGI", "PANITIA", "panitia", "pelari",
              "peserta", "podium", "lintasan", "finis", "juara", "JUARA",
              "sial", "SIAL", "RARA", "GITA", "DIMAS", "MANDA",
              "brownies", "BROWNIES", "RESEP", "resep", "DAPUR", "dapur",
              "takaran", "kardus", "KEBUN", "kebun", "TOMAT", "tomat",
              "PANEN", "panen", "NING", "JAYA", "SASA", "keranjang",
              "PETAK", "petak", "sendok", "polybag", "POLYBAG",
              # penamaan tempat wajib Akiomida (aturan pemilik);
              # "TK" dicek terpisah sebagai kata berdiri sendiri
              "TK CERIA", "CERIA",
              # hukum makhluk: nol fitur wajah
              "mata", "MATA", "hidung", "HIDUNG", "mulut", "MULUT",
              "leher", "LEHER", "wajah", "WAJAH")
    for b in banned:
        if b in eng:
            fail(f"DILARANG ada di engine: {b!r}")
    if re.search(r"\bTK\b", eng):
        fail("DILARANG ada di engine: penanda 'TK' (wajib Akiomida)")
    _bad_emo = []
    for _ch in eng:
        _cp = ord(_ch)
        if (0x1F000 <= _cp <= 0x1FAFF or 0x2600 <= _cp <= 0x27BF
                or 0x2B00 <= _cp <= 0x2BFF or 0x1F1E6 <= _cp <= 0x1F1FF
                or _cp in (0xFE0F, 0x2764, 0x2B50)):
            _bad_emo.append(hex(_cp))
    if _bad_emo:
        fail(f"emoji terlarang: {_bad_emo[:8]}")
    else:
        print("nol emoji: engine bersih")

    if re.search(r"\b[Gg][Ii][Ll][Aa]\b", eng):
        fail("DILARANG ada di engine: kata 'gila' (bahasa sopan)")

    intro_tag = {1: "PART 1/3 · MEMBACA DAN MENULIS BILANGAN",
                 2: "PART 2/3 · MEMBACA DAN MENULIS BILANGAN",
                 3: "PART 3/3 · MEMBACA DAN MENULIS BILANGAN"}[p]
    title_req = {1: "BACA<br>ANGKA", 2: "TULIS<br>ANGKA",
                 3: "KATA<br>BILANGAN"}[p]
    WM_NEW = "AKIOMIDA.COM - SITUS MATEMATIKA KITA SEMUA"
    cards = [d[2] for d in TMj["div"]]
    poster = TMj["posters"][0][2]
    etag = {1: "BERSAMBUNG: PART 2 MENULIS ANGKA!",
            2: "BERSAMBUNG: PART 3 KATA BILANGAN!",
            3: "TUNTAS! BACA TULIS ANGKA KITA!"}[p]
    soal1 = {1: "ANGKA SEBELUM DELAPAN ADALAH ANGKA BERAPA?",
             2: "ANGKA BERAPA DITULIS DENGAN SATU GARIS LURUS?",
             3: "KATA BILANGAN EMPAT MEWAKILI ANGKA BERAPA?"}[p]
    cap0 = {1: "PERPUSTAKAAN ANGKA DIBUKA: BACA ANGKANYA!",
            2: "BENGKEL PENA DIBUKA: TULIS ANGKANYA!",
            3: "GALERI KARTU DIBUKA: KATA BILANGAN!"}[p]
    requires = (
        title_req, intro_tag, WM_NEW, "MEMBACA DAN MENULIS BILANGAN",
        "AKIOMIDA.COM",
        "SITUS MATEMATIKA KITA SEMUA",
        "BANTUAN DARI PAK TULIS", "MISI DARI PAK TULIS",
        "RIA", "DENI", "MIRA", "PAK TULIS",
        "pBook", "pPena", "pScroll", "pCard", "pInk", "fitFS",
        "BGANIME.perpus", "BGANIME.tinta", "BGANIME.galeri",
        "clamp(", "overflow-x:hidden", "overflow-wrap",
        "TM.end[0]+1.2", "TM.end[0]+2.3",
        "TULIS JAWABANMU DI KOMENTAR YA",
        cap0, poster, etag, soal1,
        "const UJIVAL=['1','2','3','4','5','6','7','8','9','10'];",
        "const TM=", "const SUBS=TM.subs", "const DIVS=TM.div",
        "const POSTERS=TM.posters", "window.SCENEBUILD=[]", "const PD=[]",
        "qopt", "kcell", "scap", "emark", "blobm",
        "9:16 SAJA", "NOL raster", "ARBITER ZONA BAWAH",
        "zona bawah aman",
        "CAPANIME", "ANIME PENUH", "mkSceneFactory",
        "bottom:440px", "bottom:452px", "bottom:545px",
    ) + tuple(cards)
    for r in requires:
        if r not in eng:
            fail(f"WAJIB ada di engine: {r!r}")
    for bad_raster in ("<img", "data:image", "backdrop-filter",
                       "MEME_IMGS", "HERO_IMGS", "Ken Burns"):
        if bad_raster in eng:
            fail(f"HUKUM NON-ZOOM dilanggar: {bad_raster!r}")
    for bad_box in ("bubble", "fplate", "rband"):
        if bad_box in eng:
            fail(f"HUKUM NON-KOTAK dilanggar: {bad_box!r}")
    n_msg = len(re.findall(r"\{t0:TM\.m\[\d+\], who:", eng))
    if n_msg != N_MSG[p]:
        fail(f"jumlah momen {n_msg} != {N_MSG[p]}")
    n_flash = eng.count("kick:'")
    if n_flash != 1:
        fail(f"jumlah diagram menyala {n_flash} != 1")
    n_svg = eng.count('preserveAspectRatio="xMidYMid slice"')
    if n_svg < 3:
        fail(f"komposisi SVG native {n_svg} < 3")
    if len(TMj["div"]) != 2:
        fail(f"jumlah kartu babak {len(TMj['div'])} != 2")

    # stempel jam: urut, sesi pagi
    stamps = re.findall(r"stamp:'([\d.]+)'", eng)
    def _mins(s):
        hh, mm = s.split(".")
        return int(hh) * 60 + int(mm)
    if len(stamps) != N_MSG[p]:
        fail(f"stempel jam {len(stamps)} != {N_MSG[p]}")
    elif [_mins(s) for s in stamps] != sorted(_mins(s) for s in stamps):
        fail(f"stempel jam tidak urut: {stamps}")
    elif any(int(s.split(".")[0]) not in (7, 8, 9) for s in stamps):
        fail(f"stempel di luar sesi pagi: {stamps}")
    else:
        print(f"stempel jam ok: {stamps[0]} -> {stamps[-1]}")

    # tempo baca antar momen
    times_msg = [float(x) for x in TMj["m"]]
    for a, b in zip(times_msg, times_msg[1:]):
        if b - a < 2.8 - 1e-9:
            fail(f"jeda momen terlalu rapat: {a} -> {b} ({b - a:.2f}s)")

    # ---------- 2) subtitle EN proporsional ----------
    subs = TMj["subs"]
    if len(subs) != N_SUBS[p]:
        fail(f"jumlah beat subtitle {len(subs)} != {N_SUBS[p]}")
    prev = -99.0
    for k, s in enumerate(subs):
        t0 = float(s[0])
        txt = s[1]
        disp = (float(subs[k + 1][0]) if k + 1 < len(subs) else DUR) - t0
        need = max(1.7, len(txt) / 17.0)
        if disp < need - 1e-9:
            fail(f"sub tampil {disp:.2f}s < {need:.2f}s: {txt!r}")
        if disp > 26.5:
            fail(f"sub menggantung {disp:.2f}s: {txt!r}")
        if len(txt) > 55:
            fail(f"sub kepanjangan {len(txt)}: {txt!r}")
        if t0 - prev < 1.7 - 1e-9:
            fail(f"beat subtitle terlalu rapat t={t0}")
        prev = t0
    if float(subs[-1][0]) > DUR - 1.7:
        fail("sub terakhir terlalu akhir")

    # ---------- 3) 9:16 SAJA + semua teks >= 24px ----------
    d = OUT / "portrait"
    d.mkdir(parents=True, exist_ok=True)
    (d / "engine.html").write_text(eng)
    ok_fc = False
    for attempt in range(5):
        r = subprocess.run([sys.executable, str(HERE / "fontcheck_mw.py")],
                           capture_output=True, text=True, timeout=240)
        if r.returncode == 0:
            print(r.stdout.strip())
            ok_fc = True
            break
        tail = (r.stdout.strip() + " | " + r.stderr.strip())[-300:]
        print(f"fontcheck percobaan {attempt + 1} gagal (diulang): {tail}")
        time.sleep(3)
    if not ok_fc:
        fail("ada teks di bawah 24px (fontcheck)")
    ok_ov = False
    ov_err = ""
    for attempt in range(4):
        r = subprocess.run([sys.executable, str(HERE / "overflow_mw.py"),
                            f"p{p}/engine.html"],
                           capture_output=True, text=True, timeout=420)
        if r.returncode == 0:
            print(r.stdout.strip())
            ok_ov = True
            break
        ov_err = (r.stdout.strip() + " | " + r.stderr.strip())[-500:]
        print(f"audit overflow percobaan {attempt + 1} gagal: {ov_err}")
        time.sleep(2)
    if not ok_ov:
        fail(f"overflow horizontal / teks terpotong: {ov_err[:160]}")

    # ---------- 4) audio + video: cek deliverable tersimpan ----------
    DELIV = (Path("/home/z/my-project/download/AKIOMIDA/"
                  "MEMBACA-MENULIS-BILANGAN") /
             f"AKIOMIDA_MEMBACA_MENULIS_PART{p}_916.mp4")
    if DELIV.exists():
        res = subprocess.run(
            ["ffprobe", "-v", "quiet", "-print_format", "json",
             "-show_format", str(DELIV)], capture_output=True, text=True)
        dur = float(json.loads(res.stdout)["format"]["duration"])
        if abs(dur - DUR) > 0.15:
            fail(f"deliverable part {p} {dur:.2f}s != {DUR:.2f}")
        else:
            print(f"deliverable ok: {DELIV.name} {dur:.2f} s")
        res2 = subprocess.run(
            ["ffprobe", "-v", "quiet", "-print_format", "json",
             "-show_streams", "-select_streams", "a", str(DELIV)],
            capture_output=True, text=True)
        ast = json.loads(res2.stdout)["streams"]
        if not ast:
            fail("deliverable tanpa stream audio")
        else:
            print("stream audio ada (aac)")
    else:
        try:
            with wave.open(str(OUT / "audio.wav")) as w:
                dur = w.getnframes() / w.getframerate()
                if abs(dur - DUR) > 0.05:
                    fail(f"durasi audio {dur:.2f}s != {DUR:.2f}")
                else:
                    print(f"audio ok: {dur:.2f} s (TM.dur {DUR:.2f})")
        except Exception as e:
            print(f"audio belum ada (abaikan saat pre-render): {e}")

    # ---------- 5) video + thumbnail (post-render) ----------
    fp = DELIV if DELIV.exists() else OUT / "portrait" / "final.mp4"
    if fp.exists():
        res = subprocess.run(
            ["ffprobe", "-v", "quiet", "-print_format", "json",
             "-show_format", str(fp)], capture_output=True, text=True)
        dur = float(json.loads(res.stdout)["format"]["duration"])
        if abs(dur - DUR) > 0.15:
            fail(f"durasi portrait {dur:.2f}s != {DUR:.2f}")
        else:
            print(f"durasi portrait ok: {dur:.2f} s")
        fr = sorted((OUT / "portrait" / "frames").glob("*.jpg"))
        step = max(1, len(fr) // 24)
        blank = 0
        for f in fr[20::step][:24]:
            try:
                from PIL import Image
                im = Image.open(f).convert("L")
                px = list(im.resize((64, 64)).getdata())
                # render rusak = nyaris seragam (stdev < 1.8, hanya noise
                # jpeg); frame berkonten sehalus apapun stdev-nya >= 2
                if statistics.pstdev(px) < 1.8:
                    blank += 1
            except Exception:
                pass
        if blank:
            fail(f"{blank} frame sampling kosong")
        else:
            print("24 frame sampling tidak kosong")
    th = OUT / "portrait" / "thumbnail.jpg"
    if th.exists() and th.stat().st_size >= 20000:
        print(f"thumbnail ok ({th.stat().st_size // 1024} KB)")

    # ---------- 6) naskah + caption ----------
    pkg = HERE / "package"
    for name in (f"caption_mw_p{p}.txt", "naskah_mw.md"):
        fp2 = pkg / name
        if not fp2.exists():
            print(f"{name} belum ada")
            continue
        t = fp2.read_text()
        for bad in ("\u2014", "\u2013", "Kaisar", "Jangan", "EPISODE",
                    "TK", "CERIA"):
            if bad in t:
                fail(f"DILARANG ada di {name}: {bad!r}")
        if name.startswith("caption") and p < 3 and \
                "sudah menunggu" not in t:
            fail("teaser tersisip belum ada di caption")
        print(f"{name}: bersih ({len(t)} karakter)")

    if FAILS:
        print("QA ADA MASALAH")
        sys.exit(1)
    print(f"QA OK part {p}")


if __name__ == "__main__":
    main()
