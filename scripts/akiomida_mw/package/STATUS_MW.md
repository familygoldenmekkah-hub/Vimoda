# STATUS SERI AKIOMIDA - MEMBACA DAN MENULIS BILANGAN

## Aturan pemilik yang berlaku (tercatat + ditegakkan QA)

1. FILE TASK: hanya video terbaru yang ditampilkan; seri tergantikan tidak ditampulkan.
2. TIAP JUDUL BARU = DUNIA BARU, TAMPILAN BARU, KARAKTER BARU. Seri ini: Dunia Baca Tulis (Perpustakaan Angka, Bengkel Pena, Galeri Kartu) dengan RIA, DENI, MIRA, PAK TULIS. QA memblokir semua dunia/pemain sebelumnya.
3. ENDING TIDAK SALING MEMBALAP: penutup tanpa stempel; endcard berurutan (mark -> alamat situs -> tag).
4. TIPOGRAFI PROFESIONAL & NOL OVERFLOW (baru, permintaan pemilik):
   - CSS: clamp() untuk judul/heading, overflow-x:hidden, max-width,
     overflow-wrap/word-wrap, white-space terkendali;
   - pabrik teks SVG auto-fit: pBoard/pStamp/pNum/pSolid menghitung
     ulang ukuran font & lebar kotak (fitFS), teks tak pernah meluber;
   - AUDIT OVERFLOW OTOMATIS (overflow_mw.py) wajib lolos: semua
     elemen berteks di dalam batas kiri/kanan pada semua momen kunci
     (intro, tiap klip, flash, kuis, endcard) + tanpa scroll
     horizontal. Gagal = produksi berhenti.
5. Label TANPA KLAIM: "Akiomida.com - Situs Matematika Kita Semua".
6. Konsep tetap dipahami anak usia dini, nol label jenjang, 9:16 SAJA, nol raster/zum/kotak, teks >= 24px, zona bawah aman.

## Struktur folder

AKIOMIDA/MEMBACA-MENULIS-BILANGAN/
- AKIOMIDA_MEMBACA_MENULIS_PART1_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_MEMBACA_MENULIS_PART2_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_MEMBACA_MENULIS_PART3_916.mp4 + _THUMB_916.jpg
- naskah_mw.md, STATUS_MW.md

## Produksi

- Pipeline: scripts/akiomida_mw/ (voice_mw, estimate_mw, timeline_mw, cfgs_mw, build_mw, audio_mw, qa_mw, overflow_mw, shoot_mw, frag_kid_mw.js). Rig warisan teruji; semua latar/film/pemain lama dibuang dari engine.
- Properti baru: pBook (buku angka), pPena (pena bulu), pScroll (gulungan tulis), pCard (kartu angka+kata), pInk (tinta) + fitFS auto-fit.
- Voice: edge-tts id-ID, 21 klip; PAK TULIS lambat bijak, RIA cepat, DENI sedang, MIRA ceria.
- QA per part: durasi <= 170s, dunia lama terlarang, label klaim terlarang, nol emoji, tempo baca, subtitle proporsional, stempel jam 07.xx urut, audio = durasi, frame sampling, thumbnail, ending non-membalap, + AUDIT TIPOGRAFI/OVERFLOW.
