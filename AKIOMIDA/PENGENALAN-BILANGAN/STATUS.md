# STATUS SERI AKIOMIDA - PENGENALAN BILANGAN

## Aturan tetap seri (dari pemilik, dipatuhi semua part)

1. Penamaan tempat WAJIB Akiomida: Sekolah Akiomida, Taman Akiomida. Tanpa nama sekolah lain; QA memblokir penanda dunia lain.
2. Format 9:16 SAJA (1080x1920, 30 fps). Tidak ada format mendatar, tidak ada thumbnail mendatar. Semua visual digambar native portrait: nol raster, nol zum, nol kotak; teks tidak pernah keluar layar (zona bawah aman 440px, teks >= 24px).
3. Durasi dihitung SEBELUM produksi (estimate_pb.py). Part wajib <= 170 detik dan tuntas: pembuka + isi + kuis + endcard. Tanpa part sisa.
4. Semua video disimpan langsung ke repo GitHub vimoda di folder AKIOMIDA/, tanpa perlu kirim file ke chat.
5. Penjelasan untuk anak kecil: kalimat pendek, angka dilisankan utuh, hitung sambil tunjuk; tanpa label jenjang di dalam video.

## Struktur folder

AKIOMIDA/PENGENALAN-BILANGAN/
- AKIOMIDA_BILANGAN_PART1_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_BILANGAN_PART2_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_BILANGAN_PART3_916.mp4 + _THUMB_916.jpg
- naskah_pb.md (naskah 3 part + estimasi durasi pra-produksi)
- STATUS.md (dokumen ini)

## Produksi

- Pipeline: scripts/akiomida_pb/ (voice_pb, estimate_pb, timeline_pb, build_pb, audio_pb, qa_pb, shoot_pb, cfgs_pb). Mesin visual warisan teruji (SISTEM DESAIN CAIR v4 + ANIM v7 ANIME PENUH), di-rebranding penuh ke Sekolah Akiomida.
- Cast: BU GURU, KIKI, TATA, LOLO, BOBI, MOMO + Bebek Mawar enam bersaudara.
- Voice: edge-tts id-ID (Gadis/Ardi), 21 klip, timeline satu sumber kebenaran dari durasi voice.
- QA per part: durasi <= 170s, penanda dunia terlarang, nol emoji, nol raster/zum/kotak, tempo baca, subtitle proporsional, stempel jam pagi urut, audio = durasi, frame sampling, thumbnail.
