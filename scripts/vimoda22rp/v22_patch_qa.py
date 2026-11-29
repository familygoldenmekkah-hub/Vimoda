#!/usr/bin/env python3
"""Patch QA untuk VIDEO 22 (PANEN PERTAMA, CAIR v4): banned dunia video
21 + hukum NON-ZOOM (nol raster), requires kebun, stempel 06.xx, waktu
pagi (6,7), UJIVAL, embed absence."""
from pathlib import Path

HERE = Path("/home/z/my-project/scripts/vimoda22rp")
p = HERE / "qa22rp.py"
t = p.read_text()


def span(start, end, new):
    global t
    i = t.index(start)
    j = t.index(end, i)
    t = t[:i] + new + t[j + len(end):]


t = t.replace('"""QA penuh Video 21 FORMAT RP (GRUP RESEP GAGAL: Bilangan di Dapur,\ndunia GRUP RESEP GAGAL). PENERAPAN KETIGA FORMULA DIALOG AKIOMIDA v1\n(F1-F8, otak/BELAJAR-DIALOG.md). SISTEM DESAIN GLOW v3\n(otak/DESAIN-GLOW.md, rombak total per penolakan pemilik) + L1 REVISI:\n9:16 SAJA. HUKUM SERI: dunia diganti total -',
              '"""QA penuh Video 22 FORMAT RP (PANEN PERTAMA: Bilangan di Kebun -\nteknik menghitung, dunia PANEN PERTAMA). PENERAPAN KEEMPAT FORMULA\nDIALOG AKIOMIDA v1 (F1-F8, otak/BELAJAR-DIALOG.md). SISTEM DESAIN CAIR\nv4 (otak/DESAIN-CAIR.md, rombak total KEDUA per penolakan pemilik:\nnon-kotak + non-zoom) + L1 REVISI: 9:16 SAJA. HUKUM SERI: dunia diganti total -')

# banned: tambah penanda dunia video 21 + hukum raster
span('"05.52", "05.58", "salam satu lintasan", "PAGI CERIA")',
     '"PAGI CERIA")',
     ''', "05.52", "05.58", "salam satu lintasan", "PAGI CERIA",
          # rev24: penanda dunia video 21 (resep gagal) terlarang
          "RARA", "GITA", "DIMAS", "MANDA", "brownies", "BROWNIES",
          "RESEP", "resep", "DAPUR", "dapur", "takaran", "TAKARAN",
          "timbang", "papan resep", "PAPAN RESEP", "dobel porsi",
          "DOBEL PORSI", "biang kerok", "JURUS RESEP",
          "GRUP RESEP GAGAL", "AKUN DAPUR PUSAT", "@dapurpusat",
          "sepuluh kali lipat", "kardus", "12 porsi", "600 gram",
          "200 GRAM", "200 gram", "GLOW v3", "glowlayer", "pseg",
          "herol", "TAKARAN ITU MATEMATIKA", "DOBEL PORSI, DOBEL ANGKA",
          "58%", "42%", "19.12", "19.17", "19.24", "19.33", "19.44",
          "19.52", "19.58", "MEME_IMGS", "mglyph", "meyes", "mdigit",
          "memewrap", "backdrop-filter", "data:image", "<img")''')

# requires: full replace ke dunia kebun + CAIR v4
span('requires = ("GRUP RESEP GAGAL", "KUASAI MATEMATIKA DI AKIOMIDA.COM",',
     '"voice acting", "9:16 SAJA", "GLOW v3")',
     '''requires = ("PANEN PERTAMA", "BILANGAN DI KEBUN", "KUASAI MATEMATIKA DI AKIOMIDA.COM",
            "CEK HITUNG", "JURUS MENGHITUNG", "PANEN TEPAT", "VOTING KEBUN",
            "NING", "JAYA", "SASA", "KAMU",
            "AKUN KEBUN PUSAT",
            # rev24: skema PANEN PERTAMA (F2 kartu dunia) + sapaan unik (F1)
            "PAPAN POLYBAG", "10 POLYBAG TOMAT", "NOMOR 1 SAMPAI 10",
            "URUTAN TANAM: 1 SAMPAI 10", "@kebunpusat",
            "PAPAN MENGHITUNG", "GESER SATU TOMAT", "= UCAP SATU ANGKA",
            "VOTING KEBUN: 57% TOMAT KELEWAT, 43% DOBEL HITUNG",
            "TOMAT KELEWAT", "DOBEL HITUNG",
            "BESOK: PECAHAN 1/2 SENDOK PUPUK",
            "tomat gue udah mau panen", "23... eh, tadi sempet 27",
            "bukan ajaib", "jari gue yang kurang lincah",
            "gampang kelewat satu dua", "mata gue terlalu jujur",
            "gampang kelewat atau kehitung dua kali",
            "bukan soal cepat, tapi soal gak ada yang bolong",
            "geser satu tomat, ucap satu angka",
            "angka terakhir yang kamu ucapkan itu penentu jumlah",
            "terakhir 24? berarti isinya 24",
            "nomor polybag itu alamat", "berdiri di posisi tujuh",
            "24 tomat di keranjang", "bukan feeling ya",
            "feeling gampang melenceng",
            "gue asal ngitung sambil lari", "makanya angkanya gak konsisten",
            "JURUS PANEN TEPAT",
            "geser satu · ucap satu · angka terakhir = jumlah",
            "dua juri, satu kebun", "serahkan polybag ke sasa",
            "pertanyaan kebun", "yang terakhir nomor 10",
            "menunjuk jumlah, bukan urutan",
            "keranjang kak ning isinya 24 pas",
            "keranjang kak ning kemarin 24, pas",
            "pelan tapi teliti menang", "kelewat paling sering",
            "pecahan di kebun", "1/2 sendok pupuk", "selamat panen",
            "jangan lupa hitung",
            # rev24: 3 diagram menyala (F6) + poster (CAIR v4)
            "ANGKA KEBUN", "GESER SATU, UCAP SATU",
            "terakhir 24 berarti isinya 24",
            "TOMAT KECIL GAMPANG KELEWAT", "GAK ADA YANG KEHITUNG DUA KALI",
            "PERTANYAAN KEBUN", "PENYEBAB SALAH HITUNG?",
            "57% kelewat · 43% dobel hitung",
            "PELAN TAPI TELITI MENANG", "CATAT HASIL HITUNG DI KERTAS",
            "TWIST KEBUN", "ALAMAT VS JUMLAH",
            "ALAMAT: POLYBAG 1-10", "JUMLAH: ISI KERANJANG",
            "nomor polybag = alamat · hasil hitung = jumlah",
            "KERANJANG KAK NING: 24 PAS", "BESOK: PECAHAN 1/2",
            "SATU TOMAT, SATU ANGKA", "ANGKA TERAKHIR = JUMLAH",
            "const POSTERS=TM.posters", "const LINEE=", "const PD=[]",
            "qopt", "blobm", "kcell", "scap", "emark",
            "MISI DARI KEBUN PUSAT", "TULIS JAWABANMU DI KOMENTAR YA",
            "BANTUAN DARI KEBUN PUSAT",
            "POLYBAG DIBERI NOMOR 1 SAMPAI 10",
            "HITUNG SAMPAI ANGKA TERAKHIR 24",
            # rev18: intro film - judul tipografi + kartu produksi
            "AKIOMIDA.COM", "DIPERSEMBAHKAN UNTUK PEMBELAJAR",
            "KUASAI MATEMATIKA JADI LEBIH MUDAH",
            # rev14-24: waktu chat + ilustrasi SVG native + timeline + L1 + CAIR
            "06.12", "06.58", "const AVI=",
            "const TM=", "const SUBS=TM.subs", "const DIVS=TM.div",
            "voice acting", "9:16 SAJA", "CAIR v4", "NOL RASTER",
            "caption sinematik")''')

# hukum NON-ZOOM: cek absence raster + wadah kaca setelah loop requires
span('mi0 = eng.index("const MEME_IMGS=["',
     'print(f"ilustrasi AI ok: 5 meme + hero scene GLOW (total {h_imgs} embed)")',
     '''for bad_raster in ("<img", "data:image", "backdrop-filter", "MEME_IMGS",
                   "HERO_IMGS", "Ken Burns"):
    if bad_raster in eng:
        fail(f"HUKUM NON-ZOOM dilanggar, masih ada: {bad_raster!r}")
else:
    print("HUKUM NON-ZOOM ok: nol raster, nol base64 gambar, nol kaca blur")
for bad_box in ("bubble", "fplate", "rband"):
    if bad_box in eng:
        fail(f"HUKUM NON-KOTAK dilanggar, masih ada: {bad_box!r}")
else:
    print("HUKUM NON-KOTAK ok: nol bubble/kartu/panel persegi")''')

# stempel + waktu pagi kebun
t = t.replace('if (stamps[0] != "19.12" or stamps[4] != "19.17" or stamps[8] != "19.24"\n      or stamps[13] != "19.33" or stamps[19] != "19.44"\n      or stamps[22] != "19.52" or stamps[-1] != "19.58"):',
              'if (stamps[0] != "06.12" or stamps[4] != "06.17" or stamps[7] != "06.24"\n      or stamps[13] != "06.34" or stamps[19] != "06.46"\n      or stamps[22] != "06.52" or stamps[-1] != "06.58"):')
t = t.replace('fail(f"stempel jam tidak nyambung kartu babak: {stamps}")',
              'fail(f"stempel jam tidak nyambung babak kebun: {stamps}")')
t = t.replace('print(f"stempel jam realistis 19.12 -> {stamps[-1]} malam dapur ok")',
              'print(f"stempel jam realistis 06.12 -> {stamps[-1]} pagi kebun ok")')
t = t.replace('# rev24 (malam dapur): seluruh stempel antara 19.00 dan 20.00, tanpa\n# loncatan; selaras desain GLOW v3',
              '# rev24 (pagi kebun): seluruh stempel antara 06.00 dan 07.00, tanpa\n# loncatan; selaras desain CAIR v4')
t = t.replace('if hh not in (19, 20):', 'if hh not in (6, 7):')
t = t.replace('fail(f"dosa waktu rev24: {bad_waktu}")',
              'fail(f"dosa waktu pagi kebun: {bad_waktu}")')
t = t.replace('print("konsistensi waktu ok: semua stempel malam dapur 19.xx-20.xx nyambung kartu")',
              'print("konsistensi waktu ok: semua stempel pagi kebun 06.xx-07.xx nyambung babak")')

# UJIVAL + svg print + count subtitle
t = t.replace('if "UJIVAL=[\'400\',\'4\',\'8\',\'2\',\'200\',\'600\',\'12\',\'5\']" not in eng:',
              'if "UJIVAL=[\'10\',\'24\',\'9\',\'23\',\'27\',\'7\',\'12\',\'40\']" not in eng:')
t = t.replace('print("4 ilustrasi dunia SVG ok (papan resep, takaran, dobel, voting)")',
              'print("3 ilustrasi dunia SVG ok (papan polybag, menghitung, voting)")')
import re
t = re.sub(r'if len\(subs\) != \d+:\n    fail\(f"jumlah beat subtitle \{len\(subs\)\} != \d+"\)',
           'if len(subs) != 39:\\n    fail(f"jumlah beat subtitle {len(subs)} != 39")', t)
t = t.replace('for name in ("caption21.txt", "naskah21.md"):', 'for name in ("caption22.txt", "naskah22.md"):')
t = t.replace('for bad in (cap_bad if name == "caption21.txt" else base_bad):', 'for bad in (cap_bad if name == "caption22.txt" else base_bad):')
t = t.replace('if name == "caption21.txt" and "sudah menunggu" not in t:', 'if name == "caption22.txt" and "sudah menunggu" not in t:')
for _must in ('06.12', 'pagi kebun', "UJIVAL=['10','24','9','23','27','7','12','40']", 'caption22.txt', 'CAIR v4', 'HUKUM NON-ZOOM'):
    assert _must in t, f"PATCH HILANG: {_must!r}"
p.write_text(t)
print("qa22 patched")
import ast; ast.parse(t); print("qa syntax OK")
