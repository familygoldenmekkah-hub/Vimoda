# STATUS SERI AKIOMIDA - ANGKA DAN LAMBANG BILANGAN

## Aturan tetap + aturan baru (dipatuhi semua part)

1. LABEL BARU TANPA KLAIM (perintah pemilik): watermark = AKIOMIDA.COM - SITUS MATEMATIKA KITA SEMUA; kartu pembuka juga bertuliskan SITUS MATEMATIKA KITA SEMUA. Klaim lama (KUASAI MATEMATIKA / UNTUK ANAK HEBAT PENGGEMAR ANGKA) dihapus total dan DILARANG oleh QA.
2. Penamaan tempat wajib Akiomida (Sekolah Akiomida); QA memblokir penanda dunia lain.
3. Format 9:16 SAJA (1080x1920, 30 fps); nol raster, nol zum, nol kotak; teks >= 24px; zona bawah aman; tanpa thumbnail mendatar.
4. Durasi dihitung sebelum produksi (estimate_ab.py); part <= 170 detik dan tuntas: pembuka + isi + kuis + endcard; tanpa part sisa.
5. Semua video disimpan langsung ke repo GitHub vimoda di folder AKIOMIDA/, tanpa perlu kirim file ke chat.

## Struktur folder

AKIOMIDA/ANGKA-LAMBANG-BILANGAN/
- AKIOMIDA_ANGKA_LAMBANG_PART1_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_ANGKA_LAMBANG_PART2_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_ANGKA_LAMBANG_PART3_916.mp4 + _THUMB_916.jpg
- naskah_ab.md (naskah + estimasi pra-produksi)
- STATUS_AB.md (dokumen ini)

## Produksi

- Pipeline: scripts/akiomida_ab/ (voice_ab, estimate_ab, timeline_ab, cfgs_ab, build_ab, audio_ab, qa_ab, shoot_ab). Mesin visual warisan teruji; diagram arc kini LAMBANG 0 SAMPAI 9; diagram pasangan BILANGAN = ANGKA.
- Voice: edge-tts id-ID, 21 klip, timeline satu sumber kebenaran.
- Cast: BU GURU, KIKI, TATA, LOLO, BOBI, MOMO + Bebek Mawar pembawa kartu angka.
- QA per part: durasi <= 170s, klaim lama terlarang, penanda dunia terlarang, nol emoji, tempo baca, subtitle proporsional, stempel jam pagi (09.xx) urut, audio = durasi, frame sampling, thumbnail.
