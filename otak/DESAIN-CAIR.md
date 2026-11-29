# DESAIN-CAIR: Sistem Desain v4 "CAIR" (rombak total kedua per penolakan pemilik)

Riwayat penolakan: v3 GLOW (video 21) dinilai gagal karena DUA dosa besar
yang disebut langsung oleh pemilik: (1) masih **gaya kotak-kotak** - bubble
chat, kartu, panel, papan semuanya persegi yang menampung konten; (2)
**gambar di-zoom** - ilustrasi raster 768x1344 di-scale ke 1080x1920 plus
Ken Burns jadi lembek dan jelek. Kedua dosa ini DILARANG KERAS selamanya.

## Dua hukum pokok CAIR

1. NON-KOTAK - tidak ada satu pun wadah persegi: nol bubble, nol kartu,
   nol panel, nol papan berbingkai. Teks melayang bebas di atas latar;
   pembicara ditandai label warna + lingkaran avatar kecil; penanda pakai
   lingkaran, blob, dan lengkung organik - bukan kotak.
2. NON-ZOOM - nol raster: tidak ada <img>, tidak ada base64 gambar, tidak
   ada Ken Burns. SEMUA visual digambar NATIVE di 1080x1920 (SVG vektor +
   bentuk CSS + tipografi). Tidak ada satu piksel pun yang di-scale.
   QA memblok engine yang mengandung <img> / data:image / backdrop-filter.

## Bentuk visual CAIR (taman pagi)

- Latar: krem hangat berlapis ladang warna lembut (radial-gradient raksasa
  yang berdrift pelan - tepi sudah lembut, tanpa filter blur berat):
  #FFF6E8 dasar, ladang mint #CFEFD9, peach #FFE3D1, langit #D9ECFF
- Teks utama: hijau-arat gelap #2E3A28; aksen coral #F0417C, mint
  #2FBF8F, kuning #FFC94D, langit #3D8BE8; KAMU coral, PUSAT emas
- Line cerita (pengganti bubble): label pembicara kecil berwarna
  (letter-spacing lebar, tanpa kotak) + teks besar tebal melayang dengan
  glow teks lembut (multi text-shadow putih) agar terbaca tanpa wadah;
  garis bawah sapuan gradien untuk pembicara penting; pesan lama memudar
  mengecil ke atas (maksimal 2 line di layar)
- Avatar: lingkaran kecil dengan ikon SVG digambar custom (bukan emoji)
- Momen dunia (pengganti foto): komposisi vektor full-bleed yang
  digambar native - lingkaran polybag bernomor melengkung, tomat
  bulat besar, blob daun; teks menyatu dengan gambar, tanpa bingkai
- Momen poster: layar penuh gradien + tipografi raksasa + lengkung
  organik berayun
- Progres: 5 titik bulat kecil di atas (terisi gradien) - bukan bar
- Kuis: pertanyaan teks besar mengambang + 8 jawaban angka dalam
  LINGKARAN gradien yang melayang di lengkung - nol kartu
- Subtitle EN: teks mengambang dengan glow, tanpa pil
- Endcard: gradien + lingkaran mark + AKIOMIDA.COM
- Motion: hanya transform (drift, rise, fade, rotate pelan) - render
  cepat, tidak ada filter berat per frame

## Kenapa ini menjawab keluhan

- Nol kotak: tak ada wadah persegi di mana pun - mata tidak lagi melihat
  "tampilan form/screenshots chat"
- Nol zoom: semua digambar tepat pada resolusi akhir - ketajaman penuh
  dari frame pertama sampai akhir, tidak bisa lembek
- Tipografi besar + warna per pembicara = gaya motion-poster sinematik
  yang terasa modern, bukan tampilan aplikasi chat
- Ritme: line cerita -> momen dunia vektor -> poster -> kuis = napas jelas

## Hukum produksi terkait (amandemen)

- L4 revisi: desain wajib CAIR v4 (dokumen ini). GLOW v3 dicoret
  (ditolak: kotak-kotak + gambar zoom). QA wajib menjalankan larangan
  raster & wadah persegi.
- L1 tetap: 9:16 SAJA.
