# PIPELINE — Formula Produksi Serial Anime Vertical 9:16 (VIMODA)

> Dokumen formula hasil studi 18 repos referensi (fondasi komik/manhwa, konversi panel→video,
> dataset dialog/roleplay, TTS lokal) dan dipadatkan menjadi alur kerja yang bisa dijalankan
> agent secara otomatis: **satu ide cerita → episode video 9:16 siap unggah**.

---

## 1. Peta studi & pelajaran per kelompok

### Bagian 1 — Fondasi produksi komik/manhwa
| Repo | Pelajaran kunci yang diadopsi |
| --- | --- |
| akiratrann/manhwa-studio | Urutan tahap storyline → scene → panel → art → lettering → export; **urutan prompt: subjek → detail → shot → scene → style**; seed identitas tetap |
| stockedge/manga-generator | Tahap *reference image* sebelum panel; **audit rasio panel & ukuran wajah** sebelum dan sesudah typeset |
| Saeyeon-developer/agent-comic-kit | *Character sheet* yang di-approve sekali lalu **ditempel ke setiap halaman**; teks/judul TIDAK pernah ikut di-generate di dalam gambar |
| JesseRWeigel/manhwa-forge | Blok `visual` deskripsi karakter **disuntikkan verbatim ke setiap panel**; manifest seed untuk reproducibility |
| BBQ2077/novel-to-manga-anime-generator | **REF sheet sebagai artefak kelas satu**; aturan perbaikan berurutan: Konteks → REF → Prompt → hasil |
| jays0606/mangstoon_ai | **Pemisahan wajah vs pakaian**: deskripsi wajah permanen, outfit boleh berubah per scene; prompt naratif paragraf, bukan daftar kata kunci |
| ManhwaGen & TT_AutoManga | Taksonomi dialog (normal/shout/whisper/thought); *story bible* + blok prompt rigid per karakter; seed tetap |

### Bagian 2 — Dari manhwa ke video
| Repo | Pelajaran kunci yang diadopsi |
| --- | --- |
| vc-tr/acmp | Standar output **1080×1920, 24–30 fps, 4 dtk/panel**, zoom 1.0→1.15, pan ~30 px/dtk, transisi 0.8 dtk |
| UllrAI/CineGen-ShortDrama | Struktur script → referensi karakter → keyframe → video; per-shot berisi *start state / event / end state* |
| annchenn/Manga2Animate | Storyboard harus setia sumber; larang menambah karakter/balon di luar naskah |
| allwin-antony/ManhwaForge | Subtitle ASS/drawtext: **FontSize 28 untuk Shorts, MarginV 180** (jauh dari UI TikTok); BGM volume 0.12 via amix |
| aashish254/Aniflow | **Siklus gerak `panel_index % 6`** (zoom in/out, pan L/R/U/D) dengan easing smoothstep `t²(3−2t)`; padding canvas `zoom_max × 1.05`; durasi panel: dialog 2–3.5 dtk, aksi 1–2 dtk, momen epik 4–6 dtk |
| sinmb79/webtoon-to-video | Skema `[scenes]` flat per panel: {image, duration, tts, effect, sfx} — template data terbersih |
| azhivchin/lana-video-studio | 17 variasi animasi frame; mixing voice-over + BGM dengan ducking; intro/outro |
| BBQ2077 (bagian video) | Keyframe per shot + QA *fix-in-order* |

### Bagian 3 — Dataset dialog & roleplay
| Dataset | Fungsi dalam pipeline ini |
| --- | --- |
| Fahmi-XD/tsundere-idtr-dataset | **Bank frase tsundere Bahasa Indonesia** (gagap "S-suara...?", "Hmph", pembantaian) → membangun gaya bicara Ayu saat panik |
| HLTCHKUST/Xpersona (Id_persona) | Pola **konsistensi persona**: profil 5 fakta per karakter, setiap baris dialog dicek terhadap profil |
| MinSiThu/Multilanguage-RolePlay-Datasets | Referensi register/formalitas Indonesia |
| Orion-zhen/roleplay-dataset & MOOM | Format struktur percakapan + template **memori konflik plot** untuk kontinuitas antar-episode |

### Bagian 4 — Suara
- **VoxCPM (OpenBMB)**: TTS lokal, zero-shot via deskripsi suara `"(...)teks"`, dukungan multi-bahasa termasuk Indonesia (paling kuat di VoxCPM2/2B, butuh GPU ~8 GB VRAM).
- **Realitas sandbox ini** (CPU 2 core, 4 GB RAM, tanpa GPU): VoxCPM2 tidak muat → dipilih **z-ai TTS** dengan *ASR round-trip QA* untuk memilih voice terbaik Bahasa Indonesia:
  - `xiaochen` → narator (kalem, jelas), `tongtong` → Ayu (hangat, muda),
  - **Bima = `tongtong` + pitch-shift 0.78** (`asetrate=24000*0.78, atempo=1/0.78`) → suara pria yang tetap artikat.
- Cadangan (sesuai catatan riset VoxCPM): tingkatkan `inference_timesteps`, atau cloning WAV referensi Indonesia, atau VoxCPM.cpp GGUF bila GPU tersedia.

---

## 2. Formula 10 tahap (yang dijalankan agent)

1. **Premis & judul seri** — satu logline + tagline. Nama karakter, kota, dan aturan dunia dikunci sejak awal (story bible).
2. **Character bible (REF sheet)** — blok identitas permanen (wajah/hijab/mata/pakaian tetap) + persona + *signature*. Karakter wanita wajib: hijab penuh + masker + longgar (lihat Aturan wajib). Blok ini **disuntik verbatim ke setiap prompt panel** tempat karakter muncul.
3. **Outline episode 4-beat** — setup → insiden pemicu → eskalasi → klimaks+hook (formula manhwa-forge/BBQ2077).
4. **Naskah scene/panel (JSON)** — tiap scene wajib punya: `framing` (wide/medium/close-up/ECU/angle), `mood`, `image_prompt`, `audio[]` (speaker+teks), `effect` (zoompan), `min_dur`, `overlay` (title/endcard). Ini skema `[scenes]` flat ala webtoon-to-video.
5. **Panel art 9:16** — generate 768×1344 per scene, prompt: subjek(REF verbatim) → detail → shot → scene → style blok tetap. Tanpa teks/balon/watermark. Retry 3×, validasi ukuran+non-blank.
6. **QA panel (fix-in-order)** — VLM cek: konsistensi identitas, rasio, artefak, **plus aturan wajib wanita: hijab penuh tanpa satu helai rambut terlihat, masker menutup hidung-mulut, pakaian longgar (lengan+celana panjang)**. Perbaiki: Konteks → REF → Prompt → regenerate satu panel saja.
7. **Voice casting & TTS** — satu voice narator + satu per karakter (pitch-shift untuk variasi). QA: **ASR round-trip** (transkrip harus mengenali ≥80% kata).
8. **Timeline** — `durasi_scene = max(min_dur, HEAD + durasi_speech + TAIL)`; antar scene overlap **xfade 0.6 dtk**; posisi audio/subtitle dihitung dari timeline yang sama (modul bersama).
9. **Motion & tata visual** — siklus gerak deterministik (zoom_in → pan_left → zoom_out → pan_right → zoom_in_fast → …), zoom maks 1.10–1.24, easing smoothstep, **pre-scale `output × zoom_max × 1.05`** untuk membunuh jitter; grade ringan (kontras 1.05, saturasi 1.10, vignette π/6, grain halus); subtitle bawah `y = 1740 − text_h` (aman UI TikTok/Shorts), label pembicara berwarna amber untuk dialog.
10. **Audio design & finalisasi** — bed hujan (noise terfilter) + motif musikal + SFX stinger pada beat dramatis + **ducking −55% saat dialog**; encode H.264 1080×1920@30, CRF 19, AAC 192k, `+faststart`.

## 3. Aturan wajib (QA gates)
- **DESAIN KARAKTER WANITA (hard rule pemilik, serial cast campuran):** hijab menutup seluruh rambut tanpa sehelai pun terlihat (termasuk tepi hijab/tengkuk; **telinga tidak boleh terlihat menonjol keluar hijab**; hijab menutup telinga-leher-dada), masker selalu menutup hidung & mulut, pakaian longgar tidak membentuk lekukan, lengan panjang, celana panjang — berlaku untuk SEMUA karakter wanita termasuk latar/kerumunan. Ditulis di `identity_block`, `style_block`, dan dicek VLM per panel.
- **KANAL DETEKTIF ANGKA:** tema setiap episode = petualangan-misteri teka-teki & deduksi ala detektif klasik (inspirasi Conan); **seluruh cast laki-laki, tanpa karakter wanita**; materi edukasi masuk lewat petunjuk teka-teki; signature audio = detak jam yang mencepat.
- **TEKS DI ATAS ZONA AMAN:** 30% bagian bawah layar dikosongkan — subtitle `y=1150−th` (bukan `1740−th`), label pembicara & judul di atasnya; judul utama panjang dipecah dua baris (fontsize 150) agar tidak overflow.
- **KUALITAS SINEMATIK PREMIUM:** style_block wajib chiaroscuro + cahaya volumetrik + latar painterly; QA VLM menilai `kualitas_sinematik` (tolak "rendah").
- Video selalu **portrait 9:16** (1080×1920). Durasi episode 60–120 detik (episode cerita pendek; recap-style memakai 60–95).
- **Hook visual pada 3 detik pertama** — scene 1 adalah panel paling dramatis + narasi pembuka.
- Teks subtitle, judul, endcard **tidak pernah** di-generate di dalam gambar; selalu overlay ffmpeg (bisa diedit tanpa regenerate).
- Tidak ada placeholder/panel kosong: semua scene harus punya gambar + audio yang lolos QA.
- Semua angka (durasi, offset, zoom) dihitung oleh kode, bukan dikira-kira.

## 4. Skema data episode (nadi_story.json)
```
series  {title, tagline, episode, episode_title, language, format}
style_block     → string gaya tetap untuk SEMUA prompt
characters {id: {identity_block, persona, voice, speed, pitch}}
scenes[]  {id, framing, mood, effect, min_dur, image_prompt,
           audio[{speaker, text}], overlay{type, main, sub}}
```

## 5. Artefak & skrip
| File | Fungsi |
| --- | --- |
| `nadi_story.json` | Sumber kebenaran naskah (diedit → semua turunannya di-regenerate) |
| `gen_panels.py` | Panel art + retry + validasi |
| `gen_voices.py` | TTS per baris + pitch-shift + resume + backoff 429 |
| `nadi_timeline.py` | Modul timeline bersama (audio & video dari angka yang sama) |
| `mix_audio.py` | Soundtrack lengkap (hujan/detak/musik/stinger/ducking) |
| `build_video.py` | Ken Burns + xfade + subtitle + title/endcard + encode final |

## 6. Repos referensi
manhwa-studio, manga-generator, agent-comic-kit, manhwa-forge, novel-to-manga-anime-generator, mangstoon_ai, ManhwaGen, TT_AutoManga, ACMP, CineGen-ShortDrama, Manga2Animate, ManhwaForge (allwin-antony), Aniflow, webtoon-to-video, lana-video-studio, Multilanguage-RolePlay-Datasets, tsundere-idtr-dataset, Xpersona, roleplay-dataset, MOOM-Roleplay-Dialogue, VoxCPM.
