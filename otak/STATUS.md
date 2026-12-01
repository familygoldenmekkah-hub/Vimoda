# 🧠 STATUS OTAK — AKIOMIDA

> Papan status live. Agent memperbarui file ini setiap ada kegiatan.
> Tanda proyek selesai ditulis di bagian **Proyek**.

- **Koneksi GitHub**: AKTIF — repo `familygoldenmekkah-hub/Vimoda` ter-sync
  (merge kesatuan 043dc6c ter-push: katalog topik 01-15 + lawbook + otak +
  pipeline RP + hasil video)
- **Sistem saraf dua lapis**: refleks GitHub Actions (ACK hitungan detik,
  hidup di repo, kuota GitHub) + sadar agent (3 giliran/hari platform batch,
  instan via pesan chat) — lihat otak/README.md
- **Kondisi saat ini**: SIAP — video 18 tayang; menunggu perintah di
  `otak/INBOX/` (cek terakhir: 2026-11-25 14:00 UTC)

## Peta ruang kerja (satu kesatuan)

| Folder | Peran |
|---|---|
| `otak/` | Kanal perintah + ingatan: INBOX → BALASAN → HISTORI, papan STATUS |
| `scripts/` | Mesin produksi: generator, timeline, QA, render, otak_push/otak_setup |
| `download/` | Rak produk jadi: MP4 9:16 & 16:9, thumbnail, naskah, caption |
| `upload/` | Bahan mentah yang dikirim pemilik |
| `work/` | Bengkel: file kerja antara |

## Proyek

| Proyek | Status | Keterangan |
|---|---|---|
| Demo koneksi otak | ✅ SELESAI | 2026-11-25 09:40 — polling deteksi, jawaban, arsip HISTORI: semua bekerja |
| Kesatuan repo-otak | ✅ SELESAI | 2026-11-25 10:00 — README root, peta ruang kerja, protokol batch + tag prioritas, otak_push.sh, otak_setup.sh, .env dilindungi dari push |
| Sinkronisasi GitHub | ✅ SELESAI | 2026-11-25 13:00 — merge unrelated-histories dengan studio Vimoda, push 1.4 GB ruang kerja ke main (043dc6c), refleks Actions ikut aktif |
| Hukum L1+L2 | ✅ SELESAI | 2026-11-25 — otak/HUKUM.md: dua orientasi wajib + zona aman portrait, rujukan lawbook studio |
| Video 18 MALAM INVENTARIS | ✅ SELESAI | 2026-11-25 14:00 — dunia baru GRUP JAGA GUDANG dari bahan blog "Bilangan"; 349.7 s, 24 pesan, 6 suara, dua orientasi 88.4/83.3 MB, QA OK, tersimpan di download/ dan push ke GitHub |

## Riwayat ringkas

- 2026-11-29 — VIDEO 24 "AYO BERHITUNG: Angka Bertemu di TK Ceria" (edisi
  anak TK, materi PENGENALAN BILANGAN). Dunia BARU: TK Ceria pagi hari -
  gerbang, kelas, taman bermain, kolam bebek, ruang makan, sore taman;
  cast baru BU GURU, KIKI, TATA, LOLO, BOBI, MOMO (jaket telinga anjing);
  tamu istimewa BEBEK MAWAR enam bersaudara. 18 momen suara (DUR 266.6s),
  3 film penuh (gerbang, bebek berbaris nomor 1-6, konser lagu 1-5),
  15 scene anime, 2 diagram (GERBONG ANGKA + PASANGAN HITUNG), 2 poster,
  4 kartu babak, kuis 2 soal + 10 kartu angka 1-10. Tone TK: kalimat
  pendek, hitung berulang, lagu, kata seru, nol kata kasar. Stempel jam
  08.00-08.45. Mesin: frag24 (BGANIME 6 latar baru, properti bebek/kue/
  tapak tangan/bintang, hukum gestur dialog L8). Perbaikan smoke: header
  frag_film terlanjur menelan helper (komentar tak tertutup), indeks
  elemen film 3 meleset 5, papan properti kepanjangan, gerbang melayang,
  kids di tepi kolam, anchor EVST poster/quiz selaras supaya nol jahitan
  pudar (disapu tiap 0.05s). QA + fontcheck OK.
- 2026-11-29 — REV28 ANIM v7 "ANIME PENUH, NOL CHAT" (perintah pemilik:
  "rombak total, full gaya animasi Doraemon, tidak gaya chat lagi").
  Hukum L8 baru (otak/DESAIN-ANIM.md): lapisan baris melayang gaya pesan
  DIHAPUS TOTAL (LINEE + avatar + sapuan garis + CSS .ln dihapus; kata
  penandanya masuk daftar terlarang QA). SETIAP momen suara (24 momen)
  kini SCENE FILM penuh: latar anime flat ber-outline BGANIME (kampung
  pagi, toko sembako, balai dalam, bukit sore, malam bulan, lapak),
  pemeran blok beraksi (L7), properti bergerak (pop/arc/slide/rise/drop/
  diangkut mengikuti kepala), shot kamera, dan dialog sebagai CAPANIME -
  subtitel anime putih ber-outline gelap dengan nama pembicara berwarna
  cast. Hukum gestur dialog: pembicara beraksi selama suaranya berbunyi
  (wave/point/nod/up/carry/toss); lawan bicara bereaksi. 21 scene baru
  dikoreografikan (m1-m6, m8-m19, m21-m23); m0/m7/m20 tetap film penuh;
  kuis tetap. Mode rig baru: wave + nod (anggukan kepala). Anak kecil
  blok mini (s=150) muncul di m15 (momen kebagian). PAKRAH kini punya
  aksesor neraca di atas kepala. Perbaikan saat smoke: penempatan cfg
  per mi (bukan indeks array), sceneOn hilang setelah bedah, teks
  "undefined" 16px dari aksesor PAKRAH yang belum ada, ground toko
  1530 menembus zona UI (turun ke 1420), torso menutup pangkal kaki.
  Rombakan kedua: semua lapisan scene (scene, poster, transisi bab,
  diagram, kuis) kini HARD-CUT masuk ala serial film dengan fade keluar
  0.18s yang selalu bertumpuk dengan lapisan berikutnya - jahitan layar
  kosong antar lapisan dihapus (frame sampel tak pernah jatuh di kegelapan;
  diperiksa menyapu tiap 0.1s dari 10s sampai 365s). QA + fontcheck OK.
- 2026-11-29 — REV27 ANIM v6 "BLOCKY SERIAL FILM" (perintah pemilik:
  "kaya gaya roblox, banyak aksinya keliatan karakter, terasa seperti
  serial film"). Hukum L7 baru (otak/DESAIN-ANIM.md): makhluk berbadan
  blok ala Roblox ber-outline putih (torso, dua lengan, dua kaki), kepala
  blok mengambang ber-gap tengkuk (L5 tetap: nol fitur rupa, nol leher),
  AKSI KAYA wajib (siklus jalan kaki-lengan, angkut properti di atas
  kepala, set-down squat, menunjuk, membuang dengan ayunan lengan,
  celetuk stempel, lompat sorak), film dipecah SHOT wide/medium/close
  dengan CUT kamera ala serial film (min 3 shot). Implementasi: rig baru
  mkBlocky/tickBlocky/shotCam di frag_film.js + frag_film_b.js; FILM1
  LAPAK 4 shot (BEM-NAD-DANI berjalan membawa kursi di atas kepala,
  set-down squat, kursi berpop, badge 180 + sorak), FILM2 BALAI 4 shot
  (NAD menunjuk angka terbang, KAMU menyusuri dan MEMBUANG kursi retak
  satu per satu, stempel diceletukkan + sorak), FILM3 VOTING 3 shot
  (jalan ke sisi blob, angkat lengan gestur vote, sorak pemenang).
  Bug ditemukan dan diperbaiki saat smoke: offset indeks rig (properti
  scene tertukar bagian makhluk), skala rig tak tersambung (k=1 vs 1.9),
  torso menimpa kaki (pinggul), kepala menimpa torso (rumus gap), cabang
  else menangkap makhluk yang belum masuk (kursi hantu), papan VOTING
  terdorong watermark oleh kamera S2, judul PAPAN BALAI terpotong di S3
  (fade-out sebelum cut). QA + fontcheck OK.
- 2026-11-29 — REV26 ANIM v5 "SMOOTH FILM" + HUKUM MAKHLUK (dua perintah baru
  pemilik): animasi wajib smooth ala film Doraemon/Upin Ipin (gerak kontinu
  per frame, hop ber-arc + squash-stretch, anticipation, overshoot backOut,
  follow-through, kamera dolly, gerak sekunder, dilarang scene diam total
  lebih dari 0.5 detik) dan SETIAP MAKHLUK tanpa mata/hidung/mulut, tanpa
  leher: KEPALA MENGAMBANG (kepala blob ber-outline putih di atas bayangan
  tanah sendiri, identitas dari warna cast + aksesor atas kepala). Hukum
  tercatat di otak/DESAIN-ANIM.md (L5-L6) + otak/HUKUM.md + lawbook README.
  Implementasi VIDEO 23: frag_film.js baru (mkChara/tickChara/hopPose,
  backOut/springK) - 3 momen dunia jadi FILM PENUH: FILM1 LAPAK (tenda
  bernapas, bendera kibar multi-sine, 10 kursi jatuh stagger backOut, BEM/
  NAD/DANI melompat masuk ber-arc, badge 180 pop + ledakan dot), FILM2
  BALAI (90/20 terbang ber-arc, 110 overshoot + ring denyut, 4 kursi retak
  disorok keluar, stempel LAYAK 96 squash+wiggle), FILM3 VOTING (blob
  elastis, suara menghitung naik 0 ke 55/45, kepala mengambang di atas
  blob, teaser stamp). Avatar line cerita juga diberi bob hidup. QA baru:
  kata mata/hidung/mulut/leher/wajah DIBLOK di engine. QA + fontcheck OK.
- 2026-11-29 — VIDEO 23 "SEMUA HARUS TERHITUNG: Bilangan di Acara Sekampung"
  (bahan naskah drama Yuyanaka "Yusuha", tema kenapa manusia butuh bilangan):
  dunia BARU lapangan kampung menjelang makan bersama (lapak, tenda, kursi
  bernomor, papan balai); chara BEM (arc tsun-dere kira-kira vs terhitung,
  F4), NAD (daftar teliti), PAK RAH (neraca sembako), DANI (data & verifikasi
  rumor), KAMU (empati semua kebagian, F8), AKUN KAMPUNG PUSAT. Ledger fakta
  terverifikasi: 180 warga; beras 30 kg, ayam 20 kg, air 200 botol; kursi
  150 vs 180 kurang 30; 90+20=110; sortasi layak 96; jarak 3 meter; rumor
  300 vs data 180 selisih 120; voting 55/45. Kuis: 110-96=14 dan 300-180=120.
  PENERAPAN KELIMA Formula Dialog F1-F8. Engine CAIR v4 + rev25 (zona aman,
  arbiter, fade sequencer) + perbaikan baru: SVG gradient fill diganti SOLID
  dua lapis (paint server url(#id) gagal render di headless Chromium halaman
  besar - ditemukan saat smoke balai), judul flash dipatok SATU BARIS agar
  tidak menimpa subtitle EN, grid kuis diturunkan top:660px agar tak menabrak
  baris soal. QA + fontcheck OK; file: AKIOMIDA_VIDEO23_RP_916.mp4.
- 2026-11-29 — VIDEO 22 rev25 (TEXT-LAYOUT ENGINE + FADE SEQUENCER): pemilik
  menemukan 3 kesalahan fatal pada rev24 - (1) teks saling menimpa:
  scap scene (y≈1670) vs subtitle (y≈1580) tampil bersamaan, qnote/qcta
  bertumpuk saat kuis; (2) teks terlalu bawah: sub bottom:300px,
  scap bottom:13%, qcta bottom:150px - semua di dalam zona UI sosmed
  ±430px bawah; (3) fade in/out tak sinkron: sub crossfade 0.18s (dua
  teks di slot sama), line baru 0.5s vs lama 0.65s. Perbaikan:
  ZONA AMAN TikTok (semua teks berakhir < y1490; anchor baru bottom
  440/470/545px; teks internal SVG scene dinaikkan di atas y1340);
  ARBITER ZONA BAWAH (satu teks per zona: scene-cap/flash-notes/
  quiz-note mengalahkan subtitle total); FADE SEQUENCER tanpa silang
  (line lama hilang 0.24s -> baru mulai +0.3s; subtitle hand-off tepat
  di batas beat; flash keluar serentak tanpa ghost). QA + fontcheck OK;
  render ulang penuh; file: AKIOMIDA_VIDEO22_RP_916.mp4 (download/).
- 2026-11-28 — VIDEO 22 "PANEN PERTAMA: Bilangan di Kebun (Teknik Menghitung)" selesai:
  rombak total KEDUA desain per penolakan pemilik (GLOW v3 dinilai gagal:
  masih kotak-kotak + gambar di-zoom) → sistem desain CAIR v4
  (otak/DESAIN-CAIR.md): NON-KOTAK (nol bubble/kartu/panel; teks melayang
  + lingkaran + blob organik) dan NON-ZOOM (NOL raster; semua digambar
  SVG native 1080x1920; QA memblok <img>/data:image/backdrop-filter).
  Dunia baru: kebun tomat, 5 chara. Bahan: teknik menghitung (geser satu
  = ucap satu; angka terakhir = jumlah; nomor polybag = alamat). Voice
  24 klip 5 suara; 3 komposisi SVG dunia; 2 poster tipografi; 3 diagram
  lingkaran/blob; kuis 2 soal + 8 lingkaran; QA OK + fontcheck OK;
  9:16 SAJA. File: AKIOMIDA_VIDEO22_RP_916.mp4 + thumbnail (download/).
- 2026-11-25 10:50 — rev3 sistem saraf dua lapis: (1) eksperimen denyut
  15 menit memberi bukti keras batas platform ("96 daily executions exceeds
  limit 3, excess triggers will be ignored"); (2) sebagai jawabannya, layer
  refleks GitHub Actions dibangun di dalam repo (.github/workflows/
  otak-refleks.yml + scripts/otak_refleks.sh): ACK "⏳ DITERIMA" dalam
  hitungan detik setelah commit perintah, denyut cadangan 2 jam memakai
  scheduler GitHub, kuota milik GitHub bukan batas 3/hari — teruji
  end-to-end secara lokal (ACK + commit otomatis <1 detik). Refleks aktif
  otomatis begitu repo ter-push.
- 2026-11-25 10:00 — Integrasi "repo = otak = ruang kerja": README root,
  protokol batch + `[PRIORITAS: TINGGI]`, script `otak_push.sh` (publikasi
  atomik) dan `otak_setup.sh` (aktivasi satu langkah), `.env` dikeluarkan
  dari tracking agar tidak pernah ter-push.
- 2026-11-25 09:40 — Demo perintah pertama diproses end-to-end (terdeteksi
  polling → jawaban SELESAI → arsip di HISTORI). Bukti hidup: server
  2026-11-25 09:40 UTC, branch main, commit 4589092.
- 2026-11-25 — Sistem otak dibuat (rev1): INBOX/BALASAN/HISTORI/STATUS +
  cron polling.
