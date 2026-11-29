# 2026-11-29 - REV27: ANIM v6 Blocky Serial Film (ala Roblox)
- Permintaan pemilik: animasi terasa seperti SERIAL FILM ala Doraemon/
  Upin Ipin - dialog ada tapi BANYAK AKSI, karakter keliatan beraksi;
  coba gaya Roblox.
- Hukum L7: badan blok ber-outline (torso, dua lengan, dua kaki), kepala
  blok mengambang ber-gap tengkuk (tetap nol fitur rupa/nol leher - L5),
  gerak kontinu (tetap L6), aksi kaya (siklus jalan, angkut, squat,
  tunjuk, buang, celetuk, sorak), SHOT wide/medium/close dengan cut
  kamera, min 3 shot per film.
- Engineering: mkBlocky (7 part: bayangan, 2 kaki, torso, 2 lengan,
  kepala), tickBlocky (walkPhase, mode idle/carry/up/point/toss, crouch,
  hop), shotCam (hard cut per shot), rigTop untuk properti diangkut.
- 7 bug perbaikan saat smoke visual + probe transform (lihat STATUS).
- Zona aman rev25 tetap; QA blocked-kata-rupa tetap; fontcheck tetap.
