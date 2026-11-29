# 2026-11-29 — Video 22 rev25: TEXT-LAYOUT ENGINE + FADE SEQUENCER
- Inspeksi pemilik menemukan 3 kesalahan: teks menimpa teks; teks terlalu bawah (ketutup deskripsi sosmed); fade in/out kecepatan tak sinkron.
- Penyebab teraudit di kode: scap bottom:13% (y≈1670) + sub bottom:300px (y≈1580) tampil bersamaan saat window foto; qnote bottom:270px + qcta bottom:150px di zona UI; sub memakai crossfade 0.18s di slot sama; line baru fade-in 0.5s sementara lama 0.65s+tail 0.7s; flash stagger meninggalkan ghost.
- Hukum baru (masuk QA): ZONA AMAN TikTok — semua teks berakhir di atas y=1490 (bottom 430px dikosongkan); anchor: sub 440px, scap 470px, fnotes 470px, qnote 440px, qcta 545px; teks internal SVG scene (URUTAN TANAM, keranjang, teaser) dinaikkan di atas y1340, footer @kebunpusat pindah jadi subjudul atas.
- ARBITER ZONA BAWAH: satu penghuni per zona — saat scene-cap/flash-notes/quiz-note aktif, subtitle disembunyikan total.
- FADE SEQUENCER: line lama SELESAI hilang (0.24s, naik -26px) sebelum baru mulai muncul (+0.3s, rise 36px) — dua teks tidak pernah tampil bersamaan; subtitle hand-off tepat di batas beat (fade-out 0.14s berakhir tepat saat beat baru); flash semua elemen keluar serentak 0.3s sebelum window tutup.
- Subtitle kini 27 beat (24 dialog + 3 split); extras flash/poster/quiz dihapus (teks ID besar di window tersebut cukup; menghindari duel zona).
- QA + fontcheck OK; render ulang penuh 9655 frame; verifikasi visual: hand-off line (t=38.3s), zona sub (t=30s), kuis (t=300s), scene papan (t=12s) — nol tumpang, semua dalam zona aman.
