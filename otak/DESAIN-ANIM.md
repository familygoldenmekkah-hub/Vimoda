# DESAIN-ANIM: Sistem Animasi Film ANIM v5 (perintah pemilik 2026-11-29)

> Pemicu: pemilik menolak alur yang "bikin enek" dan kaku. Acuan pemilik:
> film animasi DORAEMON dan UPIN & IPIN yang smooth dan seru.
> Berlaku permanen untuk semua episode berikutnya. QA memverifikasi.

## L5 - HUKUM MAKHLUK (wajib, tanpa pengecualian)

1. Setiap makhluk (chara) TIDAK PUNYA mata, hidung, dan mulut. Nol fitur
   wajah, nol garis yang menyerupai wajah.
2. Setiap makhluk TIDAK PUNYA leher. Bentuk resmi: KEPALA MENGAMBANG -
   kepala blob melayang di atas bayangan tanahnya sendiri.
3. Identitas makhluk dari WARNA cast + AKSESORI ATAS KEPALA (topi/pita/
   papan kecil/bendera), bukan dari wajah. Aksesori dilarang diletakkan
   seperti fitur wajah.
4. QA memblokir kata mata, hidung, mulut, leher, wajah di seluruh engine.
5. Avatar di line cerita tetap ikon objek (bukan makhluk), jadi tidak
   termasuk hukum ini - tetap wajib nol emoji.

## L6 - ANIM SMOOTH FILM (ala Doraemon / Upin & Ipin)

1. SEMUA elemen film bergerak KONTINU per frame (fungsi waktu, bukan
   lompatan keyframe): dilarang ada scene yang diam total lebih dari
   0.5 detik. Idle breathing/bob wajib di setiap objek hidup.
2. Perpindahan makhluk memakai HOP BER-ARC: lintasan naik melengkung
   (bukan geser lurus), dengan SQUASH-STRETCH saat mendarat dan
   stretch tipis di udara.
3. ANTICIPATION sebelum aksi besar (mundur/scale kecil dulu), OVERSHOOT
   (backOut) saat mendarat, FOLLOW-THROUGH (osilasi melembut) setelahnya.
4. KAMERA per scene: dolly pelan (scale + translate eio penuh window),
   bukan diam. Push-in untuk fokus, pull-out untuk penutup.
5. GERAK SEKUNDER wajib: bayangan tanah mengecil saat makhluk melayang,
   bendera berkibar multi-sine, daun/dot ambien drift, badge berdenyut.
6. Kurva wajib dari pustaka: eio (in-out cubic), backOut (overshoot),
   spring (osilasi teredam), smz (smoothstep). Dilarang easing linear
   untuk gerak yang terlihat.
7. Teks besar tetap patuh zona aman rev25 (semua teks berakhir di atas
   y1490, arbiter zona bawah, fade sequencer). ANIM v5 tidak mengubah
   hukum teks.
8. NOL raster tetap: semua makhluk dan properti digambar SVG/CSS native.
9. Setiap film scene punya NARASI GERAK: makhluk masuk berurutan
   (stagger), aksi menjawab isi kalimat yang sedang bersuara, dan ada
   SATU puncak kecil (stamp/pop) di tiap film supaya seru seperti film,
   bukan pajangan.

## L7 - BLOCKY SERIAL FILM (perintah pemilik 2026-11-29, rev27)

1. Makhluk berbadan BLOCKY ala Roblox: torso blok membulat, dua lengan
   blok, dua kaki blok - SEMUA ber-outline putih, NOL fitur rupa.
2. Kepala tetap KEPALA MENGAMBANG: blok membulat melayang dengan GAP
   leher di atas torso (nol leher, nol fitur rupa), aksesor di atasnya.
3. AKSI DALAM MENDAPATKAN: berjalan dengan siklus kaki-lengan bergantian
   (phase kontinu), membawa properti di atas kepala, set-down dengan
   squat, menunjuk objek, membuang properti dengan ayunan lengan, celetuk
   stempel, lompat sorak. Dilarang makhluk berdiri diam tanpa aksi lebih
   dari 2 detik - selalu ada bob, napas, atau gestur.
4. Film dibagi SHOT ala serial film: wide/medium/close dengan CUT kamera
   (hard cut antar shot), kamera mengikuti aksi. Minimum 3 shot per film.
5. Dialog tetap suara + line cerita; film memperlihatkan aksi yang
   MENJAWAB kalimat yang sedang bersuara.
