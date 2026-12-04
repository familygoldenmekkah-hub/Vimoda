# STATUS SERI AKIOMIDA - NILAI TEMPAT BILANGAN

## Aturan pemilik untuk seri ini dan seri-seri ke depan (tercatat + ditegakkan QA)

1. FILE TASK: hanya video terbaru yang ditampilkan di percakapan; seri yang sudah tergantikan tidak ditampulkan lagi.
2. TIAP JUDUL BARU = DUNIA BARU, TAMPILAN BARU, KARAKTER BARU. Seri ini: Dunia Nilai Tempat (Ladang Tongkat, Lembah Menara, Dusun Rumah Angka) dengan karakter MIKDAD, BAMA, JULIUS, dan MBAH BILANG. Pemain/dunia lama dilarang muncul dan diblokir QA (banned list permanen).
3. ENDING TIDAK SALING MEMBALAP: klip penutup tanpa stempel (satu papan sapaan + wave bersama); endcard muncul berurutan (mark -> alamat situs -> tag), tiap elemen satu napas sendiri. QA mewajibkan penanda berurutan ini di engine.
4. Label TANPA KLAIM: "Akiomida.com - Situs Matematika Kita Semua".
5. Konsep tetap: dipahami anak usia dini, nol label jenjang di layar, 9:16 SAJA, nol raster/zum/kotak, teks >= 24px, zona bawah aman.
6. Karakter tambahan: kalau pemilik minta nama baru, dibuat; kalau tidak, bebas (di seri ini ditambah MBAH BILANG sebagai pemandu).

## Struktur folder

AKIOMIDA/NILAI-TEMPAT-BILANGAN/
- AKIOMIDA_NILAI_TEMPAT_PART1_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_NILAI_TEMPAT_PART2_916.mp4 + _THUMB_916.jpg
- AKIOMIDA_NILAI_TEMPAT_PART3_916.mp4 + _THUMB_916.jpg
- naskah_nt.md (naskah + estimasi pra-produksi)
- STATUS_NT.md (dokumen ini)

## Produksi

- Pipeline: scripts/akiomida_nt/ (voice_nt, estimate_nt, timeline_nt, cfgs_nt, build_nt, audio_nt, qa_nt, shoot_nt, frag_kid.js rig karakter baru). Mesin visual warisan teruji dipakai hanya sebagai rig; semua latar dan film lama DIBUANG dari engine (tanpa FILMBUILD).
- Properti baru: pBundle (ikatan 10 tongkat), pSticks (tongkat lepas), pTower (balok puluhan + kubus satuan), pHouse (rumah nilai tempat).
- Voice: edge-tts id-ID, 21 klip; MBAH BILANG lambat bijak, MIKDAD/BAMA/JULIUS tiga nada beda.
- QA per part: durasi <= 170s, dunia/pemain lama terlarang, label klaim terlarang, nol emoji, tempo baca, subtitle proporsional, stempel jam 08.xx urut, audio = durasi, frame sampling, thumbnail, ending non-membalap.
