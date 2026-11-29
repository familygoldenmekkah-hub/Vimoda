# 2026-11-29 - REV26: ANIM v5 Smooth Film + Hukum Makhluk (Kepala Mengambang)
- Keluhan pemilik: alur animasi "bikin enek", kaku, tidak seperti film
  (acuan: Doraemon, Upin & Ipin). Dua hukum permanen baru:
  1. L5 MAKHLUK: nol mata/hidung/mulut, nol leher - kepala mengambang
     (blob ber-outline, bayangan tanah sendiri, aksesor atas kepala untuk
     identitas). QA memblok kata wajah di engine.
  2. L6 ANIM SMOOTH FILM: gerak kontinu per frame, hop ber-arc + squash-
     stretch, anticipation/overshoot/follow-through, kamera dolly per
     scene, gerak sekunder (bendera multi-sine, bayangan mengecil saat
     melayang, konfeti drift), dilarang diam total lebih dari 0.5 detik.
- Implementasi: frag_film.js (ANIM v5) - 3 scene statis diganti FILM PENUH
  dengan tick per frame; probe transform membuktikan kontinuitas (kepala
  BEM x: -28, -7, 14, 55, 180, 274 antar 0.1-1.5 s, bob y mulus).
- Perbaikan layout saat smoke: lingkaran 20 mendarat menimpa caption
  (diperbaiki ke baris angka), header VOTING menimpa watermark (y170),
  teaser menimpa scap (y1230), kepala diperbesar 132-150 + outline putih,
  NAD dipindah dari tiang tenda (warna sama dengan tenda).
- Zona aman rev25 tetap terjaga (semua teks berakhir di atas y1490).
