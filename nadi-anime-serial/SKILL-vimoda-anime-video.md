---
name: vimoda-anime-video
description: Produksi episode serial anime vertical 9:16 secara end-to-end untuk media sosial — dari ide cerita menjadi video MP4 siap unggah (panel art konsisten, voice-over Bahasa Indonesia, Ken Burns, subtitle, BGM). Gunakan skill ini saat pengguna meminta episode baru, sekuel, atau episode dengan premis/naskah sendiri untuk seri anime portrait.
license: MIT
---

# VIMODA — Serial Anime Vertical 9:16

Formula teruji hasil studi 18 repos (manhwa-studio, ACMP, Aniflow, webtoon-to-video,
Xpersona, VoxCPM, dll.). Output wajib: **MP4 portrait 9:16, 1080×1920, 30 fps,
60–120 detik**, tersimpan ke repo GitHub `Vimoda`.

## ATURAN KERAS DESAIN KARAKTER (tidak bisa dinegosiasi)
Untuk **setiap karakter wanita** — termasuk karakter latar/kerumunan, di semua panel:
1. **Hijab menutup seluruh rambut** — tidak boleh ada satu helai rambut terlihat,
   termasuk di tepi hijab, tengkuk, atau leher. Hijab juga menutup telinga, leher, dada.
2. **Pakaian longgar** — tidak ketat, tidak membentuk lekukan tubuh, tidak transparan.
3. **Lengan panjang** untuk atuan; **celana panjang** (bukan rok pendek/celana pendek).
4. **Selalu bermasker** menutup hidung dan mulut (masker medis/cloth).
5. Karakter pria bebas mengikuti desain cerita, tetap sopan.
Implementasi teknis: (a) tulis kriteria ini di `identity_block` karakter wanita,
(b) tambahkan klausanya di `style_block`, (c) sebutkan eksplisit di `image_prompt`
scene yang menampilkan figur wanita, (d) QA VLM wajib menolak panel yang menunjukkan
rambut walau sehelai → regenerate panel tersebut.

## Prasyarat
- `z-ai` CLI (image / tts / vision / asr), ffmpeg 7+, Python 3.12 (numpy, scipy, soundfile, pillow).
- Modul timeline bersama: `scripts/nadi_timeline.py` — jangan duplikasi logika durasi.

## Alur kerja (jalankan berurutan, jangan lewati QA)

### 1. Naskah (`scripts/<serial>_story.json`)
Salin skema dari `nadi_story.json`. Wajib isi:
- `series`: judul, tagline, episode, judul episode, `language: "id"`.
- `style_block`: paragraf gaya tetap + **klausul modestas wanita** (hijab penuh, longgar,
  lengan panjang, celana panjang, masker).
- `characters`: per karakter `{identity_block, persona, voice, speed, pitch}`.
  - `identity_block` karakter wanita = deskripsi hijab penuh + masker + pakaian longgar,
    **disuntik verbatim ke setiap prompt** panel tempat dia muncul.
  - `pitch ≠ 1.0` hanya untuk variasi suara (pria dari voice wanita: 0.78).
- `scenes[]`: `{id, framing, mood, effect, min_dur, image_prompt, audio[{speaker,text}], overlay}`.
  - 10 scene ≈ 90–120 detik. Scene 1 = panel paling dramatis (hook 3 detik).
  - Struktur 4-beat: setup → insiden → eskalasi → klimaks + cliffhanger (overlay `endcard`).

### 2. Panel art (`scripts/gen_panels.py`)
- Ukuran **768×1344** (rasio terdekat ke 9:16 di z-ai image).
- Prompt = `image_prompt` + `identity_block` karakter yang tampil + `framing composition`
  + `mood atmosphere` + `style_block`. **Tanpa teks/balon di dalam gambar.**
- Retry 3×; validasi: file ada, >60 KB, ukuran persis 768×1344.
- JANGAN menjalankan ini paralel dengan TTS (rate limit 429).
- QA: `z-ai vision` per panel — identitas konsisten? **hijab penuh tanpa satu helai
  rambut? masker pas? pakaian longgar?** artefak? rasio? Panel gagal → perbaiki urutan:
  konteks → REF → prompt → regenerate SATU panel. Panel mata-macro boleh tanpa hijab
  hanya bila frame 100% iris (tanpa rambut/aljis wajah lain).

### 3. Suara (`scripts/gen_voices.py`)
- Narator: `xiaochen` speed 1.05; karakter wanita: `tongtong` 1.0; karakter pria:
  `tongtong` 0.95 + pitch 0.78.
- Punya retry/backoff otomatis (429) dan resume (file yang sudah ada tidak diulang).
- Pasca-proses WAJIB: `trim_voices.py` (kompres hening interior >0.55s → 0.40s)
  dan `speed_voices.py` (atempo narator 1.16 / wanita 1.12 / pria 1.10) — TTS API
  bicara lambat dengan jeda 1.5–2s yang merusak pacing.
- QA: ASR round-trip pada 1 sampel per voice; teks harus dikenali. Kandidat voice
  Indonesia: tongtong, xiaochen, jam; hindari douji/kazi/luodo.

### 4. Timeline (`scripts/nadi_timeline.py`)
- `durasi_scene = max(min_dur, 0.7 + durasi_speech + 0.9)`; xfade 0.6 s antar scene.
- Semua offset audio/subtitle dihitung dari sini.

### 5. Audio (`scripts/mix_audio.py`)
- Bed hujan = noise lowpass ~1.1 kHz, intensitas per scene; motif detak jantung (signature);
  pad Am–F–C–G 0.055; stinger di beat dramatis (tritonus = suara "merah", sub-boom = vision);
  **ducking bed −55% selama dialog**; normalisasi peak 0.92.

### 6. Video (`scripts/build_video.py`)
- Per scene: pre-scale 1440×2560 → `zoompan` easing smoothstep `pow(on/(n-1),2)*(3-2*on/(n-1))`.
- Siklus effect: zoom_in / pan_left / zoom_out / pan_right / zoom_in_fast / zoom_in_slow;
  zoom ≤ 1.24. Clip yang sudah ada di-cache — hapus clip yang panelnya berubah.
- Rantai `xfade` (offset kumulatif = Σdurasi − 0.6×i) → grade (eq 1.05/1.10, vignette PI/6,
  noise alls=5) → drawtext:
  - Subtitle: textfile, fontsize 52, `y=1740-th`, box hitam 0.32; **label pembicara amber
    `0xFFC864` diposisikan `SUB_Y − (n_lines×66+36) − 78`** (di atas blok subtitle —
    JANGAN pakai `th` milik label sendiri, akan menimpa subtitle).
  - Title ep. 1: fade-in 0.9 s mulai t≈1.4; endcard "BERSAMBUNG" fade-in 3 s terakhir.
- Encode: libx264 CRF 19 preset medium, AAC 192k 48 kHz, `+faststart`, `-t TOTAL`.

### 7. QA final (wajib sebelum delivery)
- `ffprobe`: durasi = timeline, 1080×1920, 30 fps, ada stream audio.
- Ekstrak frame tiap scene (270×480) → periksa: subtitle terbaca, label tidak menimpa,
  **karakter wanita berhijab penuh + masker di semua frame**, transisi halus.
- Simpan ke `download/` lalu push ke repo **Vimoda** (folder serial baru; JANGAN mengubah
  struktur/konten lama repo; partial clone `--filter=blob:none --sparse`, lalu
  `git sparse-checkout add <folder>` sebelum `git add`; token owner: familygoldenmekkah-hub;
  hapus token dari remote URL setelah push).

## Aturan mutlak
1. Portrait 9:16 selalu. 2. Hook di 3 detik pertama. 3. Teks overlay via ffmpeg, bukan di gambar.
4. Cerita (premis, karakter, cliffhanger) adalah prerogatif agent — pengguna bebas minta tema.
5. **Desain wanita: hijab penuh tanpa sehelai rambut, masker, longgar, lengan+celana panjang — berlaku juga untuk latar.**
6. Angka (durasi, offset, zoom) selalu dari kode. 7. Tidak ada placeholder — scene tanpa art/audio = gagal.
