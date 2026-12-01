# NADI — Serial Anime Vertical 9:16

> **Kota ini punya detak. Dia satu-satunya yang mendengarnya.**

Serial anime pendek format portrait **9:16 (1080×1920, 30 fps)** untuk media sosial,
diproduksi menyeluruh oleh agent (cerita, art, suara, musik, perakitan) memakai
formula **PIPELINE.md** hasil studi 18 repos referensi.

## Episode 1 — "Hujan Pertama"

**Sinopsis.** Ayu Larasati (17) bisa mendengar "ingatan" kota setiap hujan turun —
bisikan lampu jalan, keluhan jembatan tua. Selama tujuh belas tahun itu hanya
latar suara. Sampai sebuah **suara merah** yang bukan ingatan memperingatkannya:
besok pukul lima sore, jangan lewati Jembatan Merah. Suara itu dibawa Bima —
pemuda berambut perak yang sisa waktunya tinggal satu malam.

**Durasi:** ±115 detik · **Bahasa:** Indonesia · **Pembicara:** Narator (VO),
Ayu, Bima · **Akhir:** cliffhanger → Episode 2 "Lima Sore".

**Aturan desain karakter (wajib):** semua karakter wanita — termasuk latar —
berhijab menutup seluruh rambut tanpa sehelai pun terlihat, bermasker menutup
hidung & mulut, berpakaian longgar tidak membentuk lekukan, lengan panjang, dan
celana panjang. Ayu tampil dengan hijab marun, masker putih, seragam longgar,
dan payung merah sebagai penanda karakter.

## Struktur episode
1. Hook aerial kota hujan + title NADI
2. Ayu di kelas (pengenalan) · 3. Close-up: ribuan suara hujan
4. Rooftop: arus cahaya & koi cahaya · 5. Suara merah menyela (glitch)
6. Vision: Jembatan Merah retak · 7. Ayu berlari di lorong banjir
8. Pertemuan di bawah underpass · 9. "Waktuku tinggal satu malam"
10. Cliffhanger mata + jam lima → BERSAMBUNG

## Teknik produksi (ringkas)
- **Konsistensi karakter:** blok identitas permanen disuntik verbatim ke semua prompt panel (pelajaran manhwa-forge/mangstoon_ai).
- **Motion:** Ken Burns smoothstep 1.0–1.24, siklus zoom/pan per panel, pre-scale 1440×2560 anti-jitter (pelajaran Aniflow/ACMP).
- **Suara:** narator `xiaochen`, Ayu `tongtong`, Bima `tongtong` pitch 0.78 — diseleksi via ASR round-trip (pendekatan lapisan suara ala VoxCPM, diadaptasi ke TTS API sandbox).
- **Audio:** bed hujan + motif detak jantung + pad Am–F–C–G + stinger + ducking dialog.
- **Subtitle & title:** overlay ffmpeg (bukan di dalam gambar), aman dari UI TikTok/Shorts.

## Isi folder
| File | Isi |
| --- | --- |
| `NADI-ep01-hujan-pertama-9x16.mp4` | Video final siap unggah |
| `nadi_story.json` | Naskah terstruktur (scene, prompt, dialog, efek) |
| `naskah-nadi-ep01.md` | Naskah terbaca manusia + durasi |
| `panels/` | 10 panel art 768×1344 |
| `voice/` | 11 segmen suara + durations.json |

Seri dan produksi dikelola oleh agent VIMODA — episode berikutnya tinggal satu
perintah.
