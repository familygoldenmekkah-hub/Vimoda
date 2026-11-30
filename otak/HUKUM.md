# HUKUM OTAK — Aturan Wajib Produksi (formalisasi permintaan pemilik)

> Sumber induk: lawbook studio (`README.md` di root repo, 43 aturan permanen).
> File ini menegaskan aturan yang diminta pemilik ditambahkan secara eksplisit.

## L1 - FORMAT 9:16 SAJA (revisi perintah pemilik 2026-11-28)

Setiap judul video dibuat dalam SATU format: portrait 1080x1920 (9:16).
Landscape diarsipkan (perintah pemilik: "sekarang hanya pakai format 916").
QA memverifikasi `*_916.mp4` + thumbnail 9:16 sebelum sync ke `download/`
dan push ke GitHub.

## L2 - ZONA AMAN PORTRAIT (aturan studio 2, 18, 24, 38)

Seluruh teks portrait wajib berada di zona aman atas sehingga TIDAK TERTUTUP
deskripsi/tombol/UI media sosial saat diposting:

- Subjudul Indonesia + subtitle Inggris: pil di atas zona UI bawah
  (standar terkunci studio: subjudul sekitar y 1560-1640 dari 1920)
- Watermark AKIOMIDA: boleh di tepi bawah (1740) sepanjang tidak
  menutupi konten apa pun
- Margin samping aman 84 px; semua teks minimal 24 px (fontcheck wajib lolos)
- Landscape: komposisi sinematik standar (subtitle y 855, watermark 965)

Verifikasi visual smoke frame wajib sebelum render penuh.

## L4 - DESAIN CAIR v4 WAJIB (rombak total kedua per penolakan pemilik)

Pemilik menolak GLOW v3 (video 21) karena masih kotak-kotak dan gambar
di-zoom jadi jelek. Hukum baru: semua episode memakai sistem desain CAIR
v4 (`otak/DESAIN-CAIR.md`) - NON-KOTAK (nol bubble/kartu/panel persegi,
teks melayang + lingkaran + blob organik) dan NON-ZOOM (nol raster, semua
digambar native 1080x1920 vektor/tipografi, tanpa Ken Burns). QA wajib
memblok engine dengan <img>, data:image, atau backdrop-filter. GLOW v3
dicoret dari hukum.

## Hukum pendukung yang aktif otomatis

- QA tiap episode memblokir penanda dunia episode sebelumnya (banned words)
  sehingga dunia baru tidak bisa terulang (aturan 36)
- Kosakata bahasa lisan alami wajib: sapaan sederhana, urutan kata natural,
  gabungan kata buatan dilarang permanen (hukum rev20)
- Bahasa sopan, nol emoji, tanpa em dash, soft selling, teaser tanpa
  kata follow/subscribe (aturan 25, 32, 39, 40)

## L5 - HUKUM MAKHLUK (perintah pemilik 2026-11-29)

Setiap makhluk TANPA mata, hidung, mulut; TANPA leher: KEPALA MENGAMBANG
(kepala blob di atas bayangan tanah). Identitas dari warna cast + aksesor
atas kepala, bukan wajah. QA memblokir kata mata/hidung/mulut/leher/wajah
di engine. Rujukan: otak/DESAIN-ANIM.md.

## L6 - ANIM SMOOTH FILM (perintah pemilik 2026-11-29)

Animasi wajib smooth ala film (acuan pemilik: Doraemon, Upin & Ipin):
gerak kontinu per frame, hop ber-arc + squash-stretch, anticipation,
overshoot, follow-through, kamera dolly per scene, gerak sekunder
(bendera, bayangan, ambien). Dilarang scene diam total lebih dari 0.5
detik. Rujukan: otak/DESAIN-ANIM.md.

## L7 - BLOCKY SERIAL FILM (perintah pemilik 2026-11-29)

Makhluk berbadan blok ala Roblox (torso, dua lengan, dua kaki ber-outline)
dengan kepala blok mengambang ber-gap leher - tetap nol fitur rupa dan nol
leher. Banyak AKSI: siklus jalan, angkut di atas kepala, squat set-down,
menunjuk, buang, celetuk, lompat sorak; film dipecah SHOT wide/medium/
close dengan cut kamera ala serial film (min. 3 shot per film). Rujukan:
otak/DESAIN-ANIM.md L7.

## L8 - ANIME PENUH, NOL CHAT (perintah pemilik 2026-11-29)

Lapisan baris melayang gaya obrolan dihapus total. Setiap momen suara
menjadi scene film penuh gaya anime: latar flat ber-outline, pemeran blok
beraksi (L7), properti bergerak, shot kamera, dan dialog sebagai subtitel
anime dengan nama pembicara berwarna. Hukum gestur dialog: pembicara
beraksi selama suaranya berbunyi. Rujukan: otak/DESAIN-ANIM.md L8.
