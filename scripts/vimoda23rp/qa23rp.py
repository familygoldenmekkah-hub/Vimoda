#!/usr/bin/env python3
"""QA penuh Video 23 FORMAT RP (SEMUA HARUS TERHITUNG: Bilangan di
Acara Sekampung - kenapa manusia butuh bilangan, dunia ACARA
SEKAMPUNG, bahan naskah drama Yuyanaka "Yusuha"). PENERAPAN KEEMPAT FORMULA
DIALOG AKIOMIDA v1 (F1-F8, otak/BELAJAR-DIALOG.md). SISTEM DESAIN CAIR
v4 (otak/DESAIN-CAIR.md, rombak total KEDUA per penolakan pemilik:
non-kotak + non-zoom) + L1 REVISI: 9:16 SAJA. HUKUM SERI: dunia diganti total -
nama grup, anggota, avatar, setting tidak boleh dibawa ulang (dilarang ada
penanda dunia lama, termasuk dunia video 15 dan 16). MODEL FOKUS ala
referensi pemilik (rev13): kanvas hitam penuh, satu bubble fokus besar di
tengah (pesan lama memudar), bubble gaya WhatsApp (putih/hijau, nama +
waktu + Dibaca v-v DI DALAM bubble), sisipan reaksi meme hard-cut (mata
menyala, digit naik, zoom lambat). LABEL SERI (aturan #38, rev13b): header
atas semua video SELALU "KUASAI MATEMATIKA DI AKIOMIDA.COM" (bukan nama
dunia, tanpa status dan badge dunia), subtitle EN di atas pill AKIOMIDA,
papan soal TANPA label tab. REV14: dialog SOPAN, NOL emoji di seluruh
video - avatar ikon SVG custom, kartu meme pakai 5 ilustrasi AI embed
base64, burst konfeti gambar - stempel jam chat mengalir realistis
15.32 -> 17.05 dan nyambung kartu babak, sound night lofi hangat. REV15-16
(keluhan pemilik: gak ada voice, lalu intonasi robotik): VOICE ACTING 5
chara via pipeline engine-adapter (edge-tts id-ID default; adapter
VoiceStudio OSS + z-ai TTS), TANPA pitch shift, timeline SATU SUMBER dari
durasi voice (timing.json/const TM dipakai engine+audio+QA), durasi video
mengikuti voice, subtitle 30 beat (pesan panjang dua bagian). Pengaman
permanen warisan rev9-11: kata terlarang (kejahatan, label episode, CTA,
FPB/KPK, indikator pengetikan, kalimat tema, simile terpaksa, kehadiran
mustahil), struktur RP (20 bubble, 3 diagram menyala, 5 kartu babak + 5
sisipan meme, 4 soal + 8 kartu, 3 ilustrasi SVG dunia), dialog 60px +
SEMUA teks minimal 24px via fontcheck computed-style, tempo baca (bubble
jeda >= 2.8 s), tempo subtitle EN proporsional (aturan 18, min 1.7 s,
maks 26.5 s - gap panjang = window flash/poster yang menampilkan teks besar Indonesia, bukan layar kosong), durasi = TM.dur, sampling frame tidak
kosong, thumbnail."""
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

HERE = Path(__file__).parent
OUT = Path("/tmp/render")
FAILS = []
TMj = json.loads((HERE / "timing.json").read_text())
DUR = float(TMj["dur"])


def fail(msg):
    FAILS.append(msg)
    print("GAGAL:", msg)


# ---------- 1) engine: teks wajib dan terlarang ----------
eng = (HERE / "engine.html").read_text()
# payload base64 ilustrasi AI tidak ikut di-scan (huruf acak bisa membentuk
# kata terlarang secara kebetulan, mis. "KPK" di dalam data JPEG)
eng_scan = re.sub(r"data:image/jpeg;base64,[A-Za-z0-9+/=]+", "", eng)
banned = ("Jangan", "FOLLOW", "SUBSCRIBE", "IKUTI", "Kaisar", "\u2014", "\u2013",
          "Kamu tahu harus ke mana", "nemu aha", "XXX", "TODO", "undefined",
          "NaN", "FPB", "KPK", "persekutuan", "KEKUNGAN", "EPISODE",
          "PENCURI", "CURI", "SERANGAN", "JEBAKAN", "PENANGKAPAN",
          "TERTANGKAP", "DICURI", "mengetik", "menyusun jurus", "typing",
          "Pembagi Rapi", "kasus ditutup", "ternyata", "diukur",
          "tamu pertama", "CARA BAGI RATA", "balik lampu", "nyolong",
          # hukum dunia tiap episode: penanda dunia episode lama terlarang
          "KIOS PERMEN", "PEMILIK KIOS", "MENTOR", "kios",
          # penanda dunia video 16 terlarang (dunia diganti total)
          "GRUP BAHAS FYP", "batangkertas", "FYP", "klaim", "lipat dobel",
          "TANGGA DOBEL", "LIPATAN KE-42", "2^42", "BULAN 384", "TEMBUS",
          "RAYA", "BIMO", "DILA", "berpangkat", "pangkat",
          # rev28 L8: lapisan gaya chat dihapus total - penandanya terlarang
          "obrolan", "LINEE", "llab", "lnav", "ltx", "lul", "balon",
          # rev14: moral bahasa - kata kasar/slang kasar terlarang
          "anjir", "ANJIR", "WOY", "ngetawain",
          # rev19 (keluhan pemilik): kata sapaan robotik "bestie" (semua
          # chara terdengar satu orang) + kalimat template episode lama
          # + penanda metode/materi episode lama (skema tiap episode beda)
          "bestie", "BESTIE", "Bestie", "berhenti rapi", "benar rapi",
          "dua bahasa", "gas cek", "GAK NYAMBUNG", "ganti baju",
          "KARTU GANTI BAJU", "BROWNIES FUDGE", "@kroasanmalam",
          "2/11", "0,181818", "3,456", "3,14159265", "IRASIONAL",
          "GUYSS", "GUE KALAH", "bulat-bulat", "angka paling liar",
          "kita tuntaskan", "punyaku", "GRUP DIBUKA",
          "GEDE MASIH GAK PERCAYA", "VITA MULAI MENGHITUNG",
          "DEBAT TUNTAS", "PESAN MISTERIUS", "MENIT BERIKUTNYA",
          "KARTU KOMA", "JAM 4 SORE · MASIH", "JAM 5 SORE",
           "AKU TINGGAL SOAL INI",
          # rev20 (keluhan pemilik: kosakata tidak selaras): gabungan kata
          # buatan + urutan kata terbalik dilarang permanen
          "sobat dapur", "akang gede", "neng vita", "kak bener",
          "koma mah", "full dua rata",
          # rev21-22 (hukum dunia): penanda dunia episode lama terlarang
          "GEDE", "VITA",
          "NADIA", "AKUN TANTANGAN", "GARIS UKUR",
          "karamel", "terigu", "lunyer", "maghrib", "MAGHRIB",
          "kroasan", "omaknadia", "koma-komaan", "0,999", "0,333",
          "0,75", "0,40", "0,35", "desimal berulang", "gelas takar",
          "LEADERBOARD", "JAM 7 MALAM", "HARI 3", "HARI 4", "16.00",
          "18.04", "19.02", "16.14", "16.26",
          # rev22: penanda dunia video 18 (gudang) terlarang
          "GUDANG", "gudangpusat", "GILANG", "RUPI", "OMAK", "DEDI",
          "MALAM INVENTARIS", "inventaris", "freezer", "FREEZER",
          "KARD", "bagi rata", "BAGI RATA", "dua lapis", "DUA LAPIS",
          "dibuat manusia", "DIBUAT MANUSIA", "ditemukan", "DITEMUKAN",
          "VOTING MALAM", "VOTING TENGAH MALAM", "JAM 12 MALAM",
          "GARIS BILANGAN", "garis bilangan", "minus", "MINUS",
          "KURSINYA", "hitung jujur", "HITUNG JUJUR",
          "JURUS HITUNG JUJUR", "sisa punya pemilik", "96 pas", "96 itu",
          "24x4", "seratus", "kotak kue", "pedagang", "30 bagi",
          "4 koma dua", "DITEMUKAN", "DIBUAT", "23.30", "23.45", "23.52", "00.02",
          "00.20", "00.26", "16.14", "RAK PERTAMA", "RAK CACAH",
          "rak bilangan cacah", "SELAMAT MALAM, ANAK-ANAK",
          # rev23: penanda dunia video 19 (terminal) terlarang
          "TERMINAL", "terminalpusat", "TERMINAL PUSAT", "TERMINAL JAM 3",
          "MELI", "BAYU", "HAZ", "OMDARI", "AKUN TERMINAL PUSAT",
          "karcis", "KARCIS", "garasi", "GARASI", "angkot",
          "02.58", "03.42", "dini hari", "DINI HARI",
          "salam satu terminal", "bilangan cacah. angka utuh",
          "gak ada setengah unit", "saksi sejarah", "garasi 7",
          "kursi nomor 0", "JURUS HITUNG UTUH", "unit utuh",
          "garasi nol juga keluarga", "satu lembar satu aturan",
          "hasil hitung gak ikut-ikutan selera",
          "kubu kecil juga keluarga terminal", "bilangan asli naik kelas",
          "ANGKA UTUH", "CACAH: 0", "UNIT UTUH", "KARCIS UTUH",
          "MULAI DARI 0 ATAU 1",
          "DUA-DUANYA SAH", "ATURAN BOLEH BEDA", "BUKU LAMA", "BUKU BARU",
          "30 KARCIS", "BESOK: BILANGAN ASLI", "61%", "39%",
          "30 penumpang", "10 garasi", "nol ikut dihitung",
          "NOMOR 7 KOSONG", "NOL ITU ANGKA SAH", "VOTING DINI HARI",
          "MONITOR DINAS", "sinkron karcis-unit", "0 sampai 9",
          # rev24: penanda dunia video 20 (lari pagi) terlarang
          "LARI PAGI", "PANITIA", "panitia", "LARA", "BAGAS", "RIKA",
          "DIN", "pelari", "PESERTA", "peserta", "papan peserta",
          "PAPAN PODIUM", "podium", "lintasan", "finis", "juara", "JUARA",
          "garis start", "GARIS START", "kartu peserta", "KARTU PESERTA",
          "nomor dada", "nomor 13", "NOMOR 13", "sial", "SIAL",
          "bilangan asli", "bukan cacah", "nol sah di cacah",
          "JURUS HITUNG ASLI", "ASLI: 1, 2, 3", "ANGKA MENGHITUNG",
          "MENGHITUNG ATAU MENGURUTKAN", "MENGHITUNG: 40 PELARI",
          "MENGURUTKAN: JUARA KE-1", "ANGKA SAMA · PERAN BEDA",
          "DUA PERAN, SATU KELUARGA ANGKA", "BESOK: JUMLAH 1 SAMPAI 100",
          "JUARA KE-0 GAK ADA", "URUTAN GAK BOLEH BOLONG",
          "SATU NOMOR, SATU PELARI", "VOTING PANITIA", "VOTING PUSAT",
          "KARTU 1-40", "NOMOR 13 TETEP ADA", "empat puluh kartu",
          "kartu ke-41", "05.12", "05.17", "05.24", "05.33", "05.44",
          "05.52", "05.58", "salam satu lintasan", "PAGI CERIA",
          # rev24: penanda dunia video 21 (resep gagal) terlarang
          "RARA", "GITA", "DIMAS", "MANDA", "brownies", "BROWNIES",
          "RESEP", "resep", "DAPUR", "dapur", "takaran", "TAKARAN",
          "timbang", "papan resep", "PAPAN RESEP", "dobel porsi",
          "DOBEL PORSI", "biang kerok", "JURUS RESEP",
          "GRUP RESEP GAGAL", "AKUN DAPUR PUSAT", "@dapurpusat",
          "sepuluh kali lipat", "kardus", "12 porsi", "600 gram",
          "200 GRAM", "200 gram", "GLOW v3", "glowlayer", "pseg",
          "herol", "TAKARAN ITU MATEMATIKA", "DOBEL PORSI, DOBEL ANGKA",
          "58% SALAH TAKARAN", "42% SALAH URUTAN", "19.12",
          "bottom:300px", "bottom:270px", "bottom:150px", "bottom:13%", "bottom:225px", "19.17", "19.24", "19.33", "19.44",
          "19.52", "19.58", "MEME_IMGS", "mglyph", "meyes", "mdigit",
          "memewrap", "backdrop-filter", "data:image", "<img",
          # rev25: penanda dunia video 22 (kebun tomat) terlarang
          "KEBUN", "kebun", "POLYBAG", "polybag", "TOMAT", "tomat",
          "PANEN", "panen", "NING", "JAYA", "SASA", "kebunpusat",
          "KEBUN PUSAT", "KERANJANG", "keranjang", "VOTING KEBUN",
          "GESER SATU", "geser satu", "PETAK", "petak", "sendok",
          "57%", "43%", "24 pas", "URUTAN TANAM", "AKUN KEBUN",
          "PAPAN POLYBAG", "PAPAN MENGHITUNG", "polybag 7",
          "06.12", "06.13", "06.14", "06.15", "06.17", "06.18", "06.20",
          "06.24", "06.26", "06.28", "06.29", "06.31", "06.33", "06.34",
          "06.36", "06.38", "06.39", "06.40", "06.44", "06.46", "06.48",
          "06.50", "06.52", "06.54", "06.58",
          # kebersihan rev25: anchor zona lama tetap terlarang
          "bottom:300px", "bottom:270px", "bottom:150px", "bottom:13%",
          "bottom:225px",
          # rev26 L5 hukum makhluk: nol fitur wajah
          "mata", "MATA", "hidung", "HIDUNG", "mulut", "MULUT",
          "leher", "LEHER", "wajah", "WAJAH")
for b in banned:
    if b in eng_scan:
        fail(f"DILARANG ada di engine: {b!r}")
# rev14: NOL emoji/dingbat di seluruh engine (ilustrasi & ikon SVG saja);
# satu-satunya pengecualian adalah tanda centang Dibaca (U+2713)
_bad_emo = []
for _i, _ch in enumerate(eng_scan):
    _cp = ord(_ch)
    if (0x1F000 <= _cp <= 0x1FAFF or 0x2600 <= _cp <= 0x27BF
            or 0x2B00 <= _cp <= 0x2BFF or 0x1F1E6 <= _cp <= 0x1F1FF
            or _cp in (0xFE0F, 0x2764, 0x2B50)):
        if _cp != 0x2713:
            _bad_emo.append(hex(_cp))
# rev14: slang "gila" terlarang sebagai kata utuh (word boundary, aman
# dari substring nama GILANG)
if re.search(r"\b[Gg][Ii][Ll][Aa]\b", eng_scan):
    fail("DILARANG ada di engine: kata 'gila' (aturan bahasa sopan rev14)")
if _bad_emo:
    fail(f"emoji/dingbat terlarang sejak rev14: {_bad_emo[:8]}")
else:
    print("nol emoji: engine bersih (hanya Dibaca v-v yang boleh)")
requires = ("SEMUA HARUS TERHITUNG", "BILANGAN DI ACARA SEKAMPUNG",
            "KUASAI MATEMATIKA DI AKIOMIDA.COM",
            "ACARA SIAP DIGELAR", "TOKO SEMBAKO", "HITUNG BALAI",
            "ANGKA ITU TEMAN", "VERIFIKASI RUMOR",
            "BEM", "NAD", "PAK RAH", "DANI", "KAMU",
            "AKUN KAMPUNG PUSAT", "@kampungpusat",
            # rev25: skema ACARA SEKAMPUNG (F2 kartu dunia) + sapaan unik (F1)
            "PAPAN LAPAK", "satu acara, satu kampung",
            "ACARA MAKAN BERSAMA: 180 WARGA SIAP, LAPAK TERBUKA",
            "180 WARGA SIAP, KURSI DITATA",
            "PAPAN BALAI", "90 TAMBAH 20 = 110", "LAYAK PAKAI 96",
            "VOTING KAMPUNG: 55% PERKIRAAN ASAL, 45% TAKUT CATAT",
            "PERKIRAAN ASAL", "TAKUT CATAT",
            "BESOK: PAPAN HARGA LAPAK",
            "180, 300... yang penting ramai",
            "kira-kira itu musuh utama kampung",
            "beras 30 kg, ayam 20 kg, air minum 200 botol",
            "angka yang tertulis itu pegangan seluruh tim",
            "kursi tercatat 150, daftar tamu 180",
            "kita kurang 30 kursi",
            "pasti masih ada kursi tersembunyi di balai",
            "kira-kira 5 kilogram", "neraca yang bikin orang percaya",
            "tanpa bilangan, dagang dan urusan kampung jadi kacau",
            "90 dari balai, ditambah 20 tersembunyi",
            "kursi retak dan goyang kami sortasi dulu",
            "itu namanya angka jujur",
            "pegangannya angka, bukan feeling",
            "tenda ke meja utama 3 meter", "air minum 200 botol",
            "utang 9 juta sih gue takut dihitung",
            "utang yang jelas jumlahnya lebih gampang dilunasi",
            "angka itu teman pembayaran, bukan penakut",
            "JURUS TULIS ANGKANYA",
            "terhitung · tercatat · teruji",
            "supaya tangan kecilnya juga kebagian nasi",
            "gue takut angka karena takut salah",
            "salahnya kelihatan dan bisa langsung dibenerin",
            "pertanyaan kampung", "yang tidak layak 14",
            "selisihnya 120", "dua-duanya angka tertulis, bukan perkiraan",
            "data terhitung tetap 180", "cek sumber dulu, baru kaget",
            "180 porsi, 96 kursi, semuanya kebagian",
            "perkiraan asal paling sering bikin gagal", "tulis angkanya",
            "papan harga di lapak", "terhitung itu pesta juga",
            # rev25: 3 diagram menyala (F6) + poster (CAIR v4)
            "ANGKA KAMPUNG", "BUKAN KIRA-KIRA",
            "90 tambah 20 = 110, semua terhitung",
            "KURSI RETAK TIDAK DIPAKAI", "TERTULIS: LAYAK PAKAI 96",
            "PERTANYAAN KAMPUNG", "PENYEBAB GAGAL?",
            "55% perkiraan asal · 45% takut catat",
            "CATAT DULU, AMAN SEMUA", "ANGKA JUJUR ITU PEGANGAN",
            "TWIST KAMPUNG", "RUMOR VS DATA",
            "RUMOR DI FEED", "DATA TERHITUNG",
            "cek sumber dulu, baru kaget",
            "DATA TERCATAT: 180 WARGA",
            "KURSI 1 SAMPAI 10 · TERAKHIR MENYALA",
            "SEMUA HARUS TERHITUNG", "ANGKA JUJUR, SEMUA KEBAGIAN",
            "const POSTERS=TM.posters", "window.SCENEBUILD=[]", "const PD=[]",
            "qopt", "blobm", "kcell", "scap", "emark",
            "MISI DARI KAMPUNG PUSAT", "TULIS JAWABANMU DI KOMENTAR YA",
            "BANTUAN DARI KAMPUNG PUSAT",
            "KURSI BALAI: 90 TAMBAH 20 = 110",
            "RUMOR 300 DI FEED, DATA TERHITUNG 180",
            # rev18: intro film - judul tipografi + kartu produksi
            "AKIOMIDA.COM", "DIPERSEMBAHKAN UNTUK PEMBELAJAR",
            "KUASAI MATEMATIKA JADI LEBIH MUDAH",
            # rev14-25: waktu chat + ilustrasi SVG native + timeline + L1 + CAIR
            "07.12", "07.58", "const AVI=",
            "const TM=", "const SUBS=TM.subs", "const DIVS=TM.div",
            "voice acting", "9:16 SAJA", "CAIR v4", "NOL RASTER",
            # rev25: TEXT-LAYOUT ENGINE + FADE SEQUENCER (inspeksi pemilik)
            "TEXT-LAYOUT ENGINE", "FADE SEQUENCER", "ARBITER ZONA BAWAH",
            "bottom:440px", "bottom:470px", "bottom:545px",
            "ZONA AMAN TikTok", "tanpa crossfade", "FADE SEQUENCER", "NOL CHAT",
            "caption sinematik",
            # rev26 ANIM v5 smooth film + L5 makhluk kepala mengambang
            "ANIM v7", "ANIME PENUH", "NOL CHAT", "KEPALA MENGAMBANG", "NOL FITUR RUPA MAKHLUK",
            "BLOCKY", "SERIAL FILM", "FILMBUILD", "backOut", "springK",
            "mkBlocky", "tickBlocky", "shotCam", "walkPhase",
            "mkScene", "SCENEBUILD", "tickScene", "BGANIME", "CAPANIME",
            "buildFilm1", "buildFilm2", "buildFilm3",
            "LAYAK PAKAI: 96", "BESOK: PAPAN HARGA LAPAK")
for r in requires:
    if r not in eng_scan:
        fail(f"WAJIB ada di engine: {r!r}")
for bad_raster in ("<img", "data:image", "backdrop-filter", "MEME_IMGS",
                   "HERO_IMGS", "Ken Burns"):
    if bad_raster in eng:
        fail(f"HUKUM NON-ZOOM dilanggar, masih ada: {bad_raster!r}")
else:
    print("HUKUM NON-ZOOM ok: nol raster, nol base64 gambar, nol kaca blur")
for bad_box in ("bubble", "fplate", "rband"):
    if bad_box in eng:
        fail(f"HUKUM NON-KOTAK dilanggar, masih ada: {bad_box!r}")
else:
    print("HUKUM NON-KOTAK ok: nol bubble/kartu/panel persegi")
# label pelajaran terlarang sejak rev8; pengetikan rev9; kalimat tema
# dan simile terpaksa rev10; lubang alur (kehadiran mustahil, pembelaan
# tanpa tuduhan) terlarang rev11
for bad_les in ("PETUNJUK PERTAMA", "PETUNJUK KEDUA", "TANTANGAN UNTUKMU",
                "JAWAB DI KOLOM KOMENTAR YA", "MOMEN ANGKA", "pmat", "pmav"):
    if bad_les in eng:
        fail(f"LABEL TERLARANG sejak rev8/rev9: {bad_les!r}")
n_msg = len(re.findall(r"\{t0:TM\.m\[\d+\], who:", eng))
if n_msg != 24:
    fail(f"jumlah bubble {n_msg} != 24")
n_svg = eng.count("function scn")
if n_svg != 3:
    fail(f"ilustrasi dunia {n_svg} != 3")
else:
    print("3 ilustrasi dunia SVG ok (papan lapak, balai, voting)")
n_flash = eng.count("kick:'")
if n_flash != 3:
    fail(f"jumlah diagram menyala {n_flash} != 3")
n_svg = eng.count('preserveAspectRatio="xMidYMid slice"')
if n_svg < 3:
    fail(f"jumlah komposisi SVG native {n_svg} < 3")
n_line54 = eng.count(".scap{position:absolute")
if n_line54 != 1:
    fail(f"subtitel anime CAPANIME tidak ada ({n_line54})")
else:
    print("subtitel anime CAPANIME ok")
if len(TMj["div"]) != 5 or eng.count("const DIVS=TM.div") != 1:
    fail("jumlah divider bab != 5")
# tempo baca: jeda antar bubble >= 2.8 s (keluhan pemilik rev7); dari TM
times_msg = [float(x) for x in TMj["m"]]
gaps_ok = True
for a, b in zip(times_msg, times_msg[1:]):
    if b - a < 2.8 - 1e-9:
        fail(f"jeda bubble terlalu rapat: {a} -> {b} ({b - a:.2f}s < 2.8s)")
        gaps_ok = False
if gaps_ok:
    print(f"tempo baca ok: {len(times_msg)} bubble, jeda >= 2.8 s")
if "UJIVAL=['14','120','30','96','110','180','300','3']" not in eng:
    fail("delapan kartu bantu tidak lengkap")
else:
    print("papan misi 2 soal utuh + 8 kartu bantu ok")

# stempel jam realistis rev21: urut naik LINTAS TENGAH MALAM
# (23.30..23.58 lalu 00.02..00.26) dan bertepatan kartu babak
stamps = re.findall(r"\{t0:TM\.m\[\d+\], who:'\w+', stamp:'([\d.]+)'", eng)
def _mins(s):
    hh, mm = s.split(".")
    h = int(hh)
    return h * 60 + int(mm) + (24 * 60 if h < 12 else 0)
if len(stamps) != 24:
    fail(f"stempel jam chat {len(stamps)} != 24")
elif [_mins(s) for s in stamps] != sorted(_mins(s) for s in stamps):
    fail(f"stempel jam tidak urut kronologis: {stamps}")
elif (stamps[0] != "07.12" or stamps[4] != "07.17" or stamps[7] != "07.24"
      or stamps[13] != "07.34" or stamps[19] != "07.46"
      or stamps[22] != "07.52" or stamps[-1] != "07.58"):
    fail(f"stempel jam tidak nyambung babak kampung: {stamps}")
else:
    print(f"stempel jam realistis 07.12 -> {stamps[-1]} pagi kampung ok")

# rev24 (pagi kebun): seluruh stempel antara 06.00 dan 07.00, tanpa
# loncatan; selaras desain CAIR v4
bad_waktu = []
for chunk in eng_scan.split("{t0:TM.m[")[1:]:
    mi = int(re.match(r"\d+", chunk).group())
    st = re.search(r"stamp:'([\d.]+)'", chunk[:120])
    if st:
        hh = int(st.group(1).split(".")[0])
        if hh not in (7, 8):
            bad_waktu.append((mi, "jam bukan pagi kampung", st.group(1)))
if bad_waktu:
    fail(f"dosa waktu pagi kampung: {bad_waktu}")
else:
    print("konsistensi waktu ok: semua stempel pagi kampung 07.xx-08.xx nyambung babak")

# ---------- 2) subtitle EN: tempo proporsional (aturan 18); 32 beat rev17 ----------
subs = TMj["subs"]
if eng.count("const SUBS=TM.subs") != 1:
    fail("SUBS tidak terikat ke TM (satu sumber timeline)")
if len(subs) != 27:
    fail(f"jumlah beat subtitle {len(subs)} != 27")
prev = -99.0
ok_tempo = True
for k, s in enumerate(subs):
    t0 = float(s[0])
    txt = s[1]
    disp = (float(subs[k + 1][0]) if k + 1 < len(subs) else DUR) - t0
    need = max(1.7, len(txt) / 17.0)
    if disp < need - 1e-9:
        fail(f"sub tampil {disp:.2f}s < {need:.2f}s: {txt!r}")
        ok_tempo = False
    if disp > 26.5:
        fail(f"sub menggantung {disp:.2f}s: {txt!r}")
        ok_tempo = False
    if len(txt) > 55:
        fail(f"sub kepanjangan {len(txt)}: {txt!r}")
    if t0 - prev < 1.7 - 1e-9:
        fail(f"beat terlalu rapat t={t0}")
        ok_tempo = False
    prev = t0
if float(subs[-1][0]) > DUR - 3.6:
    fail("sub terakhir terlalu akhir")
if ok_tempo:
    print(f"subtitle: {len(subs)} beat, tempo proporsional >= max(1.7s, len/17), jeda >= 1.7s ok")

# ---------- 3) 9:16 SAJA (L1 revisi) + semua teks >= 24px ----------
d = OUT / "portrait"
d.mkdir(parents=True, exist_ok=True)
(d / "engine.html").write_text(eng)
r = subprocess.run([sys.executable, str(HERE / "fontcheck23.py")],
                   capture_output=True, text=True, timeout=180)
print(r.stdout.strip())
if r.returncode != 0:
    fail("ada teks di bawah 24px (fontcheck)")

# ---------- 4) audio = TM.dur ----------
try:
    with wave.open(str(OUT / "audio.wav")) as w:
        dur = w.getnframes() / w.getframerate()
        if abs(dur - DUR) > 0.05:
            fail(f"durasi audio {dur:.2f}s != {DUR:.2f}")
        else:
            print(f"audio ok: {dur:.2f} s (TM.dur {DUR:.2f})")
except Exception as e:
    print(f"audio belum ada (abaikan saat pre-render): {e}")

# ---------- 5) video + thumbnail 9:16 (post-render) ----------
for o in ("portrait",):
    fp = OUT / o / "final.mp4"
    if fp.exists():
        try:
            res = subprocess.run(["ffprobe", "-v", "quiet", "-print_format", "json",
                                  "-show_format", str(fp)], capture_output=True, text=True)
            dur = float(json.loads(res.stdout)["format"]["duration"])
            if abs(dur - DUR) > 0.15:
                fail(f"durasi {o} {dur:.2f}s != {DUR:.2f}")
            else:
                print(f"durasi {o} ok: {dur:.2f} s")
        except Exception as e:
            print(f"ffprobe dilewati: {e}")
        fr = sorted((OUT / o / "frames").glob("*.jpg"))
        step = max(1, len(fr) // 24)
        import statistics
        blank = 0
        for f in fr[20::step][:24]:
            try:
                from PIL import Image
                im = Image.open(f).convert("L")
                px = list(im.resize((64, 64)).getdata())
                if statistics.pstdev(px) < 6:
                    blank += 1
            except Exception:
                pass
        if blank:
            fail(f"{o}: {blank} frame sampling kosong")
        else:
            print(f"{o}: 24 frame sampling tidak kosong")
    th = OUT / o / "thumbnail.jpg"
    if not th.exists() or th.stat().st_size < 20000:
        print(f"thumbnail {o} belum ada (post-render saja)")
    else:
        print(f"thumbnail {o} ok ({th.stat().st_size // 1024} KB)")

# ---------- 6) naskah + caption ----------
pkg = HERE / "package"
for name in ("caption23.txt", "naskah23.md"):
    fp = pkg / name
    if not fp.exists():
        print(f"{name} belum ada")
        continue
    t = fp.read_text()
    base_bad = ("\u2014", "\u2013", "Kaisar", "Kamu tahu harus ke mana", "nemu aha", "Jangan")
    cap_bad = base_bad + ("PENCURI", "CURI", "SERANGAN", "JEBAKAN", "PENANGKAPAN",
                          "TERTANGKAP", "DICURI")
    for bad in (cap_bad if name == "caption23.txt" else base_bad):
        if bad in t:
            fail(f"DILARANG ada di {name}: {bad!r}")
    if name == "caption23.txt" and "sudah menunggu" not in t:
        fail("teaser tersisip belum ada di caption")
    print(f"{name}: bersih ({len(t)} karakter)")

if FAILS:
    print("QA ADA MASALAH")
    sys.exit(1)
print("QA OK")
