---
name: vimoda-anime-video
description: Produksi episode serial anime vertical 9:16 secara end-to-end untuk media sosial — dari ide cerita menjadi video MP4 siap unggah (panel art konsisten, voice-over Bahasa Indonesia, Ken Burns, subtitle, BGM). Gunakan skill ini saat pengguna meminta episode baru, sekuel, atau episode dengan premis/naskah sendiri untuk seri anime portrait.
license: MIT
---

# VIMODA — Serial Anime Vertical 9:16

Formula teruji hasil studi 18 repos (manhwa-studio, ACMP, Aniflow, webtoon-to-video,
Xpersona, VoxCPM, dll.). Output wajib: **MP4 portrait 9:16, 1080×1920, 30 fps,
60–120 detik**, tersimpan ke repo GitHub `Vimoda`.

## Prasyarat
- `z-ai` CLI (image / tts / vision / asr), ffmpeg 7+, Python 3.12 (numpy, scipy, soundfile, pillow).
- Modul timeline bersama: `scripts/nadi_timeline.py` — jangan duplikasi logika durasi.

## Alur kerja (jalankan berurutan, jangan lewati QA)

### 1. Naskah (`scripts/<serial>_story.json`)
Salin skema dari `nadi_story.json`. Wajib isi:
- `series`: judul, tagline, episode, judul episode, `language: "id"`.
- `style_block`: satu paragraf gaya tetap (mis. "modern anime key visual, cel shading, teal and amber palette... no text, no watermark").
- `characters`: per karakter `{identity_block, persona, voice, speed, pitch}`.
  - `identity_block` = deskripsi permanen (wajah/rambut/mata/pakaian) — **disuntik verbatim ke setiap prompt**.
  - `pitch ≠ 1.0` hanya untuk variasi suara (pria dari voice wanita: 0.78).
- `scenes[]`: `{id, framing, mood, effect, min_dur, image_prompt, audio[{speaker,text}], overlay}`.
  - 10 scene ≈ 75–95 detik. Scene 1 = panel paling dramatis (hook 3 detik).
  - Struktur 4-beat: setup → insiden → eskalasi → klimaks + cliffhanger (overlay `endcard`).

### 2. Panel art (`scripts/gen_panels.py`)
- Ukuran **768×1344** (rasio terdekat ke 9:16 di z-ai image).
- Prompt = `image_prompt` + `identity_block` karakter yang tampil + `framing composition` + `mood atmosphere` + `style_block`. **Tanpa teks/balon di dalam gambar.**
- Retry 3×; validasi: file ada, >60 KB, ukuran persis 768×1344.
- JANGAN menjalankan ini paralel dengan TTS (rate limit 429).
- QA: `z-ai vision` per panel — identitas karakter konsisten? artefak? rasio? Panel gagal → perbaiki urutan: konteks → REF → prompt → regenerate SATU panel.

### 3. Suara (`scripts/gen_voices.py`)
- Narator: `xiaochen` speed 1.05; karakter wanita: `tongtong` 1.0; karakter pria: `tongtong` 0.95 + pitch 0.78.
- Punya retry/backoff otomatis (429) dan resume (file yang sudah ada tidak diulang).
- QA: ASR round-trip pada 1 sampel per voice; teks harus dikenali. Bila gagal, ganti voice (urutan canditat Indonesia: tongtong, xiaochen, jam; hindari douji/kazi/luodo).

### 4. Timeline (`scripts/nadi_timeline.py`)
- `durasi_scene = max(min_dur, 0.7 + durasi_speech + 0.9)`; xfade 0.6 s antar scene.
- Semua offset audio/subtitle dihitung dari sini.

### 5. Audio (`scripts/mix_audio.py`)
- Bed hujan = noise lowpass ~1.1 kHz, intensitas per scene; motif detak jantung (signature);
  pad Am–F–C–G 0.055; stinger di beat dramatis (tritonus = suara "merah", sub-boom = vision);
  **ducking bed −55% selama dialog**; normalisasi peak 0.92.

### 6. Video (`scripts/build_video.py`)
- Per scene: pre-scale 1440×2560 → `zoompan` easing smoothstep `pow(on/(n-1),2)*(3-2*on/(n-1))`.
- Siklus effect: zoom_in / pan_left / zoom_out / pan_right / zoom_in_fast / zoom_in_slow; zoom ≤ 1.24, pan (iw−iw/zoom) penuh.
- Rantai `xfade` (offset kumulatif = Σdurasi − 0.6×i) → grade (eq 1.05/1.10, vignette PI/6, noise alls=5) → drawtext:
  - Subtitle: textfile, fontsize 52, `y=1740-th`, box hitam 0.32, label pembicara amber `0xFFC864` di atasnya (hanya dialog).
  - Title ep. 1: fade-in 0.9 s mulai t≈1.4; endcard "BERSAMBUNG" fade-in 3 s terakhir.
- Encode: libx264 CRF 19 preset medium, AAC 192k 48 kHz, `+faststart`, `-t TOTAL`.

### 7. QA final (wajib sebelum delivery)
- `ffprobe`: durasi = timeline, 1080×1920, 30 fps, ada stream audio.
- Ekstrak frame tiap scene (270×480) → periksa: subtitle terbaca, tidak terpotong UI, transisi halus.
- Simpan ke `download/` lalu push ke repo **Vimoda** (folder serial baru; JANGAN mengubah struktur/konten lama repo; token owner: familygoldenmekkah-hub).

## Aturan mutlak
1. Portrait 9:16 selalu. 2. Hook di 3 detik pertama. 3. Teks overlay via ffmpeg, bukan di gambar.
4. Cerita (premis, karakter, cliffhanger) adalah prerogatif agent — pengguna bebas minta tema.
5. Angka (durasi, offset, zoom) selalu dari kode. 6. Tidak ada placeholder — scene tanpa art/audio = gagal.
