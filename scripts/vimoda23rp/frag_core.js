/* ---------- SEMUA HARUS TERHITUNG (VIDEO 23): data & elemen - SISTEM DESAIN
   CAIR v4 (otak/DESAIN-CAIR.md). NON-KOTAK: nol wadah obrolan/kartu/panel.
   NON-ZOOM: nol raster - semua ilustrasi digambar SVG NATIVE 1080x1920.
   Dunia BARU: lapangan kampung menjelang acara makan bersama, chara OC
   (BEM, NAD, PAK RAH, DANI, KAMU, akun resmi AKUN KAMPUNG PUSAT). HUKUM
   SERI: dunia diganti total tiap episode. PENERAPAN KELIMA Formula Dialog
   AKIOMIDA v1 (F1-F8). Bahan: naskah drama Yuyanaka "Yusuha" - bilangan
   dipakai untuk jumlah, berat, ukuran, waktu, pencatatan; cek sumber
   sebelum kaget; terhitung supaya semua kebagian. Konflik: BEM asal
   kira-kira (kira-kira cukup) vs daftar terhitung 180 warga. Alur rev25:
   lapak dibuka 180 warga (m0) -> BEM asal kira-kira (m1, tolak F4) -> NAD
   cermin daftar beras 30 kg / ayam 20 kg / air 200 botol (m2) -> tes
   lapangan kursi 150 vs 180 kurang 30 (m4) -> BEM justifikasi (m5, F4) ->
   PAK RAH: neraca bikin orang percaya (m6) -> PAPAN BALAI 90+20=110,
   layak 96 (m7) -> KAMU sortasi angka jujur (m9) -> PAK RAH: pegangan
   angka (m10) -> DANI ukur 3 meter + 200 botol (m11) -> BEM humor utang
   9 juta (m12) -> NAD: utang yang jelas gampang dilunasi (m13) -> stiker
   JURUS TULIS ANGKANYA (m14) -> KAMU: anak kecil kebagian (m15) -> BEM
   ngaku takut angka (m16, F4 selesai) -> PERTANYAAN KAMPUNG 14 dan 120
   (m17) -> NAD jawab (m18) -> voting 55/45 (m20) -> DANI cek sumber 300
   vs 180 (m19) -> KAMU empati semua tercatat kebagian (m21, F8) ->
   penutup + teaser papan harga lapak (m23). Angka terverifikasi kode:
   90+20=110; 110-96=14; 300-180=120; 55+45=100; 180 warga. ---------- */
const ORIENT='portrait';
const W=1080,H=1920;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const seg=(t,a,d)=>d>0?(t-a)/d:0;
const smz=(t,a,d)=>{const x=clamp(seg(t,a,d),0,1);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(230628);

/* ladang warna organik: 4 radial-gradient raksasa + drift (render) */
const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#D8F2D0 0%,rgba(216,242,208,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#FFE9C9 0%,rgba(255,233,201,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#DCF0FF 0%,rgba(220,240,255,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF1C0 0%,rgba(255,241,192,0) 70%)'}
];
FIELDS.forEach(f=>{
  const el=document.createElement('div');
  el.className='field';
  el.style.cssText+=`width:${f.s}px;height:${f.s}px;left:${f.x}px;top:${f.y}px;background:${f.g};`;
  document.getElementById('sky').appendChild(el);
  f.el=el;
});
/* titik organik melayang */
const DOTS=[];
for(let i=0;i<20;i++){
  const d=document.createElement('div');
  d.className='dot';
  const s=8+Math.round(rnd()*16);
  const cols=['rgba(240,65,124,.16)','rgba(47,191,143,.18)','rgba(61,139,232,.15)','rgba(255,201,77,.24)'];
  d.style.cssText+=`width:${s}px;height:${s}px;left:${Math.round(rnd()*(W-60)+30)}px;top:${Math.round(rnd()*(H-60)+30)}px;background:${cols[i%4]};`;
  document.getElementById('dots').appendChild(d);
  DOTS.push({el:d,ph:i*1.13});
}
/* progres: 5 titik bulat */
const PD=[];
for(let i=0;i<5;i++){
  const segE=document.createElement('div');
  segE.className='pd';
  const fl=document.createElement('div');
  fl.className='pf';
  segE.appendChild(fl);
  document.getElementById('prog').appendChild(segE);
  PD.push(fl);
}

/* ---------- cast RP dunia ACARA SEKAMPUNG (chara OC bernama; dunia video
   ini sendiri, tidak dibawa ulang). Label warna + lingkaran avatar SVG
   digambar custom (bukan emoji). ---------- */
const CAST={
  BEM:{name:'BEM',col:'#F0417C'},
  NAD:{name:'NAD',col:'#2FBF8F'},
  PAKRAH:{name:'PAK RAH',col:'#3D8BE8'},
  DANI:{name:'DANI',col:'#9B7BF5'},
  KAMU:{name:'KAMU',col:'#F58A3D'},
  PUSAT:{name:'AKUN KAMPUNG PUSAT',col:'#B87503'}
};
const AVI={
  BEM:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="12" width="20" height="18" rx="9" fill="#F0417C"/><rect x="10" y="30" width="28" height="7" rx="3.5" fill="#B8305F"/><line x1="13" y1="37" x2="13" y2="43" stroke="#B8305F" stroke-width="3" stroke-linecap="round"/><line x1="35" y1="37" x2="35" y2="43" stroke="#B8305F" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="20" r="4" fill="#FFD3E0"/></svg>',
  NAD:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="10" width="24" height="30" rx="5" fill="#EAFBF3" stroke="#2FBF8F" stroke-width="2.4"/><rect x="18" y="6" width="12" height="8" rx="3" fill="#2FBF8F"/><line x1="17" y1="22" x2="31" y2="22" stroke="#57D6A5" stroke-width="2.6" stroke-linecap="round"/><line x1="17" y1="28" x2="31" y2="28" stroke="#57D6A5" stroke-width="2.6" stroke-linecap="round"/><line x1="17" y1="34" x2="26" y2="34" stroke="#57D6A5" stroke-width="2.6" stroke-linecap="round"/></svg>',
  PAKRAH:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="10" x2="24" y2="20" stroke="#3D8BE8" stroke-width="2.6"/><line x1="8" y1="20" x2="40" y2="20" stroke="#3D8BE8" stroke-width="2.6"/><path d="M8 20 l-5 10 h10 Z" fill="#6FAEF5"/><path d="M40 20 l-5 10 h10 Z" fill="#6FAEF5"/><rect x="18" y="34" width="12" height="5" rx="2.5" fill="#3D8BE8"/><line x1="24" y1="30" x2="24" y2="34" stroke="#3D8BE8" stroke-width="2.4"/></svg>',
  DANI:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="24" r="12" fill="#EDE9FE" stroke="#9B7BF5" stroke-width="2.4"/><circle cx="20" cy="24" r="4" fill="#9B7BF5"/><line x1="30" y1="14" x2="40" y2="10" stroke="#9B7BF5" stroke-width="2.6" stroke-linecap="round"/><line x1="31" y1="22" x2="42" y2="20" stroke="#9B7BF5" stroke-width="2.2" stroke-linecap="round"/></svg>',
  KAMU:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M12 26 q0 -12 12 -12 q12 0 12 12 Z" fill="#FFFFFF" stroke="#F58A3D" stroke-width="2"/><rect x="8" y="26" width="32" height="8" rx="4" fill="#F58A3D"/><path d="M24 14 q0 -6 7 -7" fill="none" stroke="#2FBF8F" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="7" r="3.4" fill="#FFC94D"/></svg>',
  PUSAT:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="8" x2="16" y2="40" stroke="#8A5A28" stroke-width="3" stroke-linecap="round"/><path d="M16 10 h18 l-5 7 5 7 h-18 Z" fill="#FFD43B" stroke="#4A3728" stroke-width="1.6"/><circle cx="16" cy="8" r="4.4" fill="#FFC94D" stroke="#4A3728" stroke-width="1.4"/></svg>'
};

/* ---------- ilustrasi dunia VIDEO 23 (SVG NATIVE full-bleed 1080x1920,
   gaya CAIR: tenda blob + lingkaran kursi + pill, NOL raster, NOL bingkai
   persegi). Tiga komposisi: PAPAN LAPAK (tenda + kursi 1-10 + angka 180),
   PAPAN BALAI (kursi besar + 90+20=110 + strip layak 96), PAPAN VOTING
   (dua blob massal 55/45). Semua deterministik. ---------- */
const PAL=['#F0417C','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5'];
function cbase(px){
  return '';
}
function cfield(px){
  let s='';
  s+='<ellipse cx="180" cy="300" rx="330" ry="300" fill="#D8F2D0" opacity=".55"/>';
  s+='<ellipse cx="920" cy="620" rx="320" ry="290" fill="#FFE9C9" opacity=".6"/>';
  s+='<ellipse cx="220" cy="1500" rx="330" ry="300" fill="#DCF0FF" opacity=".5"/>';
  s+='<ellipse cx="880" cy="1700" rx="300" ry="270" fill="#FFF1C0" opacity=".55"/>';
  return s;
}
function flag(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<line x1="0" y1="0" x2="0" y2="-46" stroke="#8A5A28" stroke-width="4" stroke-linecap="round"/>'
   +'<path d="M0 -46 h26 l-7 9 7 9 h-26 Z" fill="#FFC94D"/></g>';
}
function confettiC(pts){
  let s='';
  pts.forEach(p=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="'+PAL[p[3]%5]+'" opacity=".5"/>'});
  return s;
}
function scnPapan(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield('A');
  s+=confettiC([[120,180,12,0],[960,240,14,1],[90,1680,12,2],[1000,1600,13,3],[540,120,10,4],[140,980,10,1],[950,1020,11,0]]);
  s+='<text x="540" y="330" text-anchor="middle" font-size="86" font-weight="800" fill="#2E3A28" letter-spacing="4">PAPAN LAPAK</text>';
  s+='<text x="540" y="410" text-anchor="middle" font-size="42" font-weight="700" fill="rgba(46,58,40,.7)">satu acara, satu kampung</text>';
  s+='<text x="540" y="470" text-anchor="middle" font-size="36" font-weight="600" fill="rgba(46,58,40,.7)">@kampungpusat · pengumuman acara besok siang</text>';
  /* tenda blob: puncak runcing + tiang + bendera di puncak */
  s+='<path d="M200 980 q160 -500 340 -420 q180 -80 340 420 q-340 110 -680 0 Z" fill="#2FBF8F"/>';
  s+='<path d="M340 990 q-60 -360 200 -430 q-140 90 -120 430 Z" fill="#57D6A5" opacity=".5"/>';
  s+='<line x1="540" y1="520" x2="540" y2="940" stroke="#1F7A5C" stroke-width="8" stroke-linecap="round"/>';
  s+=flag(540,520,1.0);
  s+='<ellipse cx="450" cy="810" rx="58" ry="70" fill="#FFFFFF" opacity=".5"/>';
  s+='<ellipse cx="630" cy="830" rx="50" ry="62" fill="#FFFFFF" opacity=".4"/>';
  /* baris 10 kursi bernomor */
  for(let i=0;i<10;i++){
    const cx=110+i*96, cy=1120;
    s+='<circle cx="'+cx+'" cy="'+(cy-56)+'" r="34" fill="'+PAL[i%5]+'" opacity=".26"/>';
    s+='<rect x="'+(cx-24)+'" y="'+(cy-26)+'" width="48" height="30" rx="15" fill="'+PAL[i%5]+'"/>';
    s+='<rect x="'+(cx-30)+'" y="'+(cy+2)+'" width="60" height="13" rx="6.5" fill="rgba(46,58,40,.75)"/>';
    s+='<text x="'+cx+'" y="'+(cy+46)+'" text-anchor="middle" font-size="26" font-weight="800" fill="rgba(46,58,40,.6)">'+(i+1)+'</text>';
  }
  s+='<text x="540" y="1270" text-anchor="middle" font-size="58" font-weight="800" fill="#2E3A28">180 WARGA SIAP, KURSI DITATA</text>';
  return s+'</svg>';
}
function scnBalai(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield('B');
  s+=confettiC([[150,300,12,1],[930,380,13,0],[110,1500,12,2],[970,1560,12,4]]);
  s+='<text x="540" y="320" text-anchor="middle" font-size="86" font-weight="800" fill="#2E3A28" letter-spacing="4">PAPAN BALAI</text>';
  /* kursi besar */
  s+='<rect x="420" y="430" width="240" height="220" rx="90" fill="#3D8BE8"/>';
  s+='<ellipse cx="540" cy="700" rx="190" ry="62" fill="#2FBF8F"/>';
  s+='<line x1="450" y1="750" x2="430" y2="880" stroke="#1F7A5C" stroke-width="14" stroke-linecap="round"/>';
  s+='<line x1="630" y1="750" x2="650" y2="880" stroke="#1F7A5C" stroke-width="14" stroke-linecap="round"/>';
  /* 90 + 20 = 110 */
  s+='<circle cx="240" cy="1080" r="112" fill="#FFFFFF" stroke="#3D8BE8" stroke-width="7"/>';
  s+='<text x="240" y="1102" text-anchor="middle" font-size="62" font-weight="800" fill="#2E3A28">90</text>';
  s+='<text x="390" y="1100" text-anchor="middle" font-size="54" font-weight="800" fill="rgba(46,58,40,.6)">+</text>';
  s+='<circle cx="540" cy="1080" r="112" fill="#FFFFFF" stroke="#2FBF8F" stroke-width="7"/>';
  s+='<text x="540" y="1102" text-anchor="middle" font-size="62" font-weight="800" fill="#2E3A28">20</text>';
  s+='<text x="690" y="1100" text-anchor="middle" font-size="54" font-weight="800" fill="rgba(46,58,40,.6)">=</text>';
  s+='<circle cx="840" cy="1080" r="128" fill="#FFC94D"/>';
  s+='<text x="840" y="1104" text-anchor="middle" font-size="70" font-weight="800" fill="#FFFFFF">110</text>';
  /* strip layak */
  s+='<g transform="rotate(-1 540 1288)">'
   +'<rect x="190" y="1250" width="700" height="80" rx="40" fill="#FFFFFF" stroke="#F0417C" stroke-width="6"/>'
   +'<text x="540" y="1303" text-anchor="middle" font-size="42" font-weight="800" fill="#F0417C">LAYAK PAKAI: 96</text></g>';
  return s+'</svg>';
}
function scnVote(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield('C');
  s+=confettiC([[140,260,12,0],[940,320,13,1],[110,1620,12,3],[980,1680,13,2]]);
  s+='<rect x="120" y="150" width="840" height="96" rx="48" fill="#F0417C"/>';
  s+='<text x="540" y="216" text-anchor="middle" font-size="54" font-weight="800" fill="#FFFFFF" letter-spacing="6">VOTING KAMPUNG</text>';
  s+='<path d="M220 560 q180 -80 300 40 q120 130 -20 240 q-160 120 -290 -20 q-110 -140 10 -260 Z" fill="#F0417C" opacity=".95"/>';
  s+='<text x="400" y="800" text-anchor="middle" font-size="110" font-weight="800" fill="#FFFFFF">55%</text>';
  s+='<path d="M560 980 q160 -60 260 40 q100 110 -20 200 q-140 100 -250 -20 q-90 -120 10 -220 Z" fill="#3D8BE8" opacity=".95"/>';
  s+='<text x="740" y="1130" text-anchor="middle" font-size="92" font-weight="800" fill="#FFFFFF">45%</text>';
  s+='<text x="400" y="1290" text-anchor="middle" font-size="44" font-weight="800" fill="#2E3A28">PERKIRAAN ASAL</text>';
  s+='<text x="740" y="1360" text-anchor="middle" font-size="44" font-weight="800" fill="#2E3A28">TAKUT CATAT</text>';
  s+='<g transform="rotate(-1 540 1437)">'
   +'<rect x="150" y="1395" width="780" height="84" rx="42" fill="#FFFFFF" stroke="#FFC94D" stroke-width="6"/>'
   +'<text x="540" y="1450" text-anchor="middle" font-size="38" font-weight="800" fill="#F0417C">BESOK: PAPAN HARGA LAPAK</text></g>';
  return s+'</svg>';
}
const SVGS={papan:scnPapan,balai:scnBalai,poll:scnVote};

/* ---------- pesan RP VIDEO 23 (dunia ACARA SEKAMPUNG): SKEMA rev25
   FORMULA DIALOG AKIOMIDA v1 (F1-F8). Kartu dunia (F2): lapangan kampung
   menjelang acara makan bersama, papan lapak, daftar kebutuhan, papan
   balai, papan verifikasi. Profil (F1): BEM santai asal kira-kira takut
   angka; NAD teliti pegang daftar; PAK RAH penjual sembako bijaksana;
   DANI pengurus pegang data; KAMU anggota tim pencatat; PUSAT akun
   resmi. Ledger plot (F6): konflik "kira-kira cukup, kenapa harus
   terhitung?" - m1 (asal), m2 (cermin daftar), m4 (tes kursi 150 vs
   180), m5 (justifikasi), m6-m10 (pelajaran bilangan), m16 (ngaku), m21
   (empati) - selesai m16-m23. Ledger fakta: 180 warga; beras 30 kg, ayam
   20 kg, air 200 botol; kursi 150, kurang 30; 90+20=110; layak 96;
   jarak 3 meter; rumor 300 vs data 180 selisih 120; 55+45=100. Arc
   tsun-dere (F4): BEM m1 tolak -> m5 justifikasi -> m16 ngaku -> m21
   empati KAMU. Cermin (F5): jawaban memakai fakta lawan. Uji
   ganti-dunia (F7): semua pesan kampung-spesifik. rev tetap: sopan, nol
   emoji, stempel nyambung, timeline satu sumber, intro film, kuis 2
   soal. ---------- */
const MSGS=[
  {t0:TM.m[0], who:'PUSAT', stamp:'07.12', kind:'photo', svg:'papan', cap:'ACARA MAKAN BERSAMA: 180 WARGA SIAP, LAPAK TERBUKA'},
  {t0:TM.m[1], who:'BEM', stamp:'07.13', text:'180, 300... yang penting ramai, kak! kira-kira cukup semua kok, gak perlu ribet hitung'},
  {t0:TM.m[2], who:'NAD', stamp:'07.14', text:'kira-kira itu musuh utama kampung, kak bem. di daftar wajib tertulis: beras 30 kg, ayam 20 kg, air minum 200 botol. kalau perkiraanmu meleset, siapa yang tanggung?'},
  {t0:TM.m[3], who:'KAMU', stamp:'07.15', text:'aku bantu catat, kak nad. angka yang tertulis itu pegangan seluruh tim, bukan cuma ingatan'},
  {t0:TM.m[4], who:'DANI', stamp:'07.17', text:'kalau begitu kita tes lapangan: kursi tercatat 150, daftar tamu 180. kita kurang 30 kursi!'},
  {t0:TM.m[5], who:'BEM', stamp:'07.18', text:'HMPH, santai pak dani! pasti masih ada kursi tersembunyi di balai, nanti juga ketemu. yang penting niatnya tulus, kursi gitu doang'},
  {t0:TM.m[6], who:'PAKRAH', stamp:'07.20', text:'di tokoku, aku nggak bisa jual kira-kira 5 kilogram ke pembeli. neraca yang bikin orang percaya. tanpa bilangan, dagang dan urusan kampung jadi kacau'},
  {t0:TM.m[7], who:'PUSAT', stamp:'07.24', kind:'photo', svg:'balai', cap:'PAPAN BALAI: 90 TAMBAH 20 = 110, LAYAK PAKAI 96'},
  {t0:TM.m[8], who:'NAD', stamp:'07.26', text:'kursinya akhirnya ketemu! 90 dari balai, ditambah 20 tersembunyi. semua terhitung: 110'},
  {t0:TM.m[9], who:'KAMU', stamp:'07.28', text:'tapi tunggu, tidak boleh asal pakai! kursi retak dan goyang kami sortasi dulu. tertulis di papan: layak pakai 96. itu namanya angka jujur'},
  {t0:TM.m[10], who:'PAKRAH', stamp:'07.29', text:'jumlah yang dipakai harus sama dengan yang tercatat. dagang dan kampung sama saja: pegangannya angka, bukan feeling'},
  {t0:TM.m[11], who:'DANI', stamp:'07.31', text:'makanya aku minta ukur dulu: tenda ke meja utama 3 meter, biar pengaturan jalan lancar. air minum 200 botol juga sudah dipesan'},
  {t0:TM.m[12], who:'BEM', stamp:'07.33', text:'sampai jarak 3 meter dihitung juga? kalau utang 9 juta sih gue takut dihitung, hehe'},
  {t0:TM.m[13], who:'NAD', stamp:'07.34', text:'malah itu contoh bagus, kak bem. utang yang jelas jumlahnya lebih gampang dilunasi daripada utang kira-kira. angka itu teman pembayaran, bukan penakut'},
  {t0:TM.m[14], who:'PUSAT', stamp:'07.36', kind:'sticker', stk:'JURUS TULIS ANGKANYA', stks:'terhitung · tercatat · teruji'},
  {t0:TM.m[15], who:'KAMU', stamp:'07.38', text:'tadi ada anak kecil ikut bawa kursi. dia tanya, kenapa dihitung satu per satu. aku jawab: supaya tangan kecilnya juga kebagian nasi'},
  {t0:TM.m[16], who:'BEM', stamp:'07.39', text:'oke... gue ngaku. gue takut angka karena takut salah, makanya asal kira-kira. padahal kalau ditulis, salahnya kelihatan dan bisa langsung dibenerin'},
  {t0:TM.m[17], who:'PUSAT', stamp:'07.40', text:'pertanyaan kampung: kursi balai 90 tambah 20, layak pakai 96. berapa yang tidak layak? dan rumor 300 di feed, data 180: selisihnya berapa?'},
  {t0:TM.m[18], who:'NAD', stamp:'07.44', text:'yang tidak layak 14, karena 110 dikurangi 96. rumor 300 dan data 180, selisihnya 120. dua-duanya angka tertulis, bukan perkiraan'},
  {t0:TM.m[19], who:'DANI', stamp:'07.46', text:'soal rumor di feed yang bilang lebih dari 300 orang, sudah aku cek ulang: data terhitung tetap 180. cek sumber dulu, baru kaget'},
  {t0:TM.m[20], who:'PUSAT', stamp:'07.48', kind:'photo', svg:'poll', cap:'VOTING KAMPUNG: 55% PERKIRAAN ASAL, 45% TAKUT CATAT'},
  {t0:TM.m[21], who:'KAMU', stamp:'07.50', text:'aku paham, kak bem. dulu aku juga takut salah hitung sampai tidak menulis apa-apa. sekarang semua tercatat: 180 porsi, 96 kursi, semuanya kebagian'},
  {t0:TM.m[22], who:'PUSAT', stamp:'07.52', text:'voting ditutup: perkiraan asal paling sering bikin gagal. takut catat ikut berbahaya. jadi mulai sekarang, tulis angkanya'},
  {t0:TM.m[23], who:'PUSAT', stamp:'07.58', text:'besok: papan harga di lapak masuk angka besaran ratusan. terhitung itu pesta juga! sampai jumpa'}
];

/* ---------- bangun line cerita (format caption): label + teks
   melayang + sapuan garis bawah gradien; nol wadah persegi ---------- */
const LINEE=MSGS.map(m=>{
  const c=CAST[m.who];
  const el=document.createElement('div');
  el.className='ln';
  let inner='<span class="lnav"><svg viewBox="0 0 48 48" width="62" height="62" xmlns="http://www.w3.org/2000/svg">'
    +'<circle cx="24" cy="24" r="23" fill="#FFFFFF"/><circle cx="24" cy="24" r="23" fill="none" stroke="'+c.col+'" stroke-width="3"/>'
    +(AVI[m.who]||'')+'</svg></span>';
  inner+='<span class="llab" style="color:'+c.col+'">'+c.name+'</span>';
  const kind=m.kind==='photo'?'gold':(m.who==='KAMU'?'you':(m.who==='PUSAT'?'gold':''));
  if(m.kind==='photo'){
    inner+='<div class="ltx '+kind+'">'+m.cap+'</div>';
  }else if(m.kind==='sticker'){
    inner+='<div class="ltx '+kind+'" style="font-size:60px;letter-spacing:.04em">'+m.stk+'</div>'
      +'<div class="ltx" style="font-size:38px;font-weight:700;margin-top:10px">'+m.stks+'</div>';
  }else{
    const safe=m.text.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    inner+='<div class="ltx '+kind+'">'+safe+'</div>';
  }
  if(m.who==='KAMU'||m.who==='PUSAT'){
    inner+='<div class="lul" style="background:linear-gradient(90deg,transparent,'+c.col+',transparent)"></div>';
  }
  el.innerHTML=inner;
  el.style.top=Math.round(H*0.28)+'px';
  document.getElementById('lines').appendChild(el);
  return {el,m,ul:el.querySelector('.lul')};
});

/* ---------- tiga DIAGRAM MENYALA CAIR (full-bleed cahaya, nol kartu):
   arc (kursi 1-10, terakhir menyala), vote (dua blob massal), duo
   (rumor vs data) - diparameter dari FLASHES ---------- */
const FLASHES=[
  {t0:TM.flash[0][0],t1:TM.flash[0][1],kick:'ANGKA KAMPUNG',title:'BUKAN KIRA-KIRA',en:'counted, not guessed',
   ruler:'arc',
   lines:['90 tambah 20 = 110, semua terhitung'],
   notes:['KURSI RETAK TIDAK DIPAKAI','TERTULIS: LAYAK PAKAI 96']},
  {t0:TM.flash[1][0],t1:TM.flash[1][1],kick:'PERTANYAAN KAMPUNG',title:'PENYEBAB GAGAL?',en:'what breaks the prep?',
   ruler:'vote', voteA:0.55, voteLabelA:'PERKIRAAN ASAL', voteB:0.45, voteLabelB:'TAKUT CATAT',
   lines:['55% perkiraan asal · 45% takut catat'],
   notes:['CATAT DULU, AMAN SEMUA','ANGKA JUJUR ITU PEGANGAN']},
  {t0:TM.flash[2][0],t1:TM.flash[2][1],kick:'TWIST KAMPUNG',title:'RUMOR VS DATA',en:'rumor vs counted data!',
   ruler:'duo', duoA:'300', duoLabA:'RUMOR DI FEED', duoB:'180', duoLabB:'DATA TERHITUNG',
   lines:['cek sumber dulu, baru kaget'],
   notes:['DATA TERCATAT: 180 WARGA','BESOK: PAPAN HARGA LAPAK']}
];
function mkDiagram(f){
  const wrap=document.createElement('div');
  wrap.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:26px;width:100%;';
  if(f.ruler==='arc'){
    const row=document.createElement('div');
    row.style.cssText+='display:flex;align-items:center;gap:14px;';
    const cells=[];
    for(let i=0;i<10;i++){
      const hi=i===9;
      const c=document.createElement('div');
      c.className='kcell'+(hi?' hi':'');
      const s=hi?112:78;
      c.style.cssText+=`width:${s}px;height:${s}px;font-size:${hi?54:38}px;`;
      c.textContent=i+1;
      row.appendChild(c);
      cells.push(c);
    }
    wrap.appendChild(row);
    const lab=document.createElement('div');
    lab.className='klab';
    lab.style.cssText+='font-size:34px;';
    lab.textContent='KURSI 1 SAMPAI 10 · TERAKHIR MENYALA';
    wrap.appendChild(lab);
    return {wrap,cells,kind:'arc'};
  }
  if(f.ruler==='vote'){
    const mk=(label,pct,grad)=>{
      const box=document.createElement('div');
      box.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:12px;';
      const b=document.createElement('div');
      b.className='blobm';
      const s=Math.round(300+pct*260);
      b.style.cssText+=`width:${s}px;height:${Math.round(s*0.8)}px;font-size:64px;background:${grad};`;
      b.textContent=Math.round(pct*100)+'%';
      const lb=document.createElement('div');
      lb.className='klab';
      lb.style.cssText+='font-size:36px;color:#2E3A28;';
      lb.textContent=label;
      box.appendChild(b);
      box.appendChild(lb);
      wrap.appendChild(box);
      return {b};
    };
    const A=mk(f.voteLabelA,f.voteA,'linear-gradient(135deg,#FF7A9C,#F0417C)');
    const B=mk(f.voteLabelB,f.voteB,'linear-gradient(135deg,#6FAEF5,#3D8BE8)');
    return {wrap,A,B,kind:'vote'};
  }
  const mk=(val,lab,col,hi)=>{
    const box=document.createElement('div');
    box.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:10px;';
    const c=document.createElement('div');
    c.className='kcell'+(hi?' hi':'');
    c.style.cssText+='width:170px;height:170px;font-size:74px;';
    if(!hi) c.style.cssText+='border:6px solid '+col+';';
    c.textContent=val;
    const lb=document.createElement('div');
    lb.className='klab';
    lb.style.cssText+='font-size:34px;';
    lb.textContent=lab;
    box.appendChild(c);
    box.appendChild(lb);
    return box;
  };
  const row=document.createElement('div');
  row.style.cssText+='display:flex;align-items:center;gap:60px;';
  row.appendChild(mk(f.duoA,f.duoLabA,'#3D8BE8',false));
  const ar=document.createElement('div');
  ar.style.cssText+='font-size:64px;color:#F0417C;font-weight:800;';
  ar.textContent='→';
  row.appendChild(ar);
  row.appendChild(mk(f.duoB,f.duoLabB,'#F0417C',true));
  wrap.appendChild(row);
  return {wrap,kind:'duo'};
}
const FLASHBODY=FLASHES.map(f=>{
  const w=document.createElement('div');
  w.style.cssText+='display:none;flex-direction:column;align-items:center;gap:inherit;width:100%;';
  const R=mkDiagram(f);
  w.appendChild(R.wrap);
  const lines=f.lines.map(tx=>{
    const ln=document.createElement('div');
    ln.className='fl';
    ln.innerHTML='<span class="fdot"></span><span>'+tx+'</span>';
    w.appendChild(ln);
    return {el:ln};
  });
  const notes=f.notes.map(tx=>{
    const nn=document.createElement('div');
    nn.className='fnote';
    nn.textContent=tx;
    w.appendChild(nn);
    return {el:nn};
  });
  document.getElementById('fbody').appendChild(w);
  return {w,R,lines,notes,f};
});

/* ---------- kuis: pertanyaan mengambang + angka dalam LINGKARAN ---------- */
const SOAL=['KURSI BALAI: 90 TAMBAH 20 = 110, LAYAK PAKAI 96. BERAPA YANG TIDAK LAYAK?',
            'RUMOR 300 DI FEED, DATA TERHITUNG 180: BERAPA SELISIHNYA?'];
const UJIVAL=['14','120','30','96','110','180','300','3'];
const qhdEl=document.getElementById('qhd');
const qrowsEl=document.getElementById('qrows');
const qnoteEl=document.getElementById('qnote');
const qctaEl=document.getElementById('qcta');
qnoteEl.textContent='BANTUAN DARI KAMPUNG PUSAT';
const QOPTS=UJIVAL.map(v=>{
  const c=document.createElement('div');
  c.className='qopt';
  c.textContent=v;
  document.getElementById('qgrid').appendChild(c);
  return c;
});
const QROWS=SOAL.map(s=>{
  const r=document.createElement('div');
  r.className='qrow';
  r.textContent=s;
  qrowsEl.appendChild(r);
  return r;
});

/* angka melayang naik saat momen (ganti doodle persegi) */
const RISES=[];
['180','96','110','120','300','14'].forEach((c,i)=>{
  const el=document.createElement('div');
  el.className='rise';
  el.textContent=c;
  el.style.cssText+=`left:${Math.round(rnd()*(W-260)+80)}px;top:${Math.round(rnd()*(H-700)+350)}px;font-size:${52+Math.round(rnd()*44)}px;`;
  document.getElementById('burst').appendChild(el);
  RISES.push({el,ph:i*0.9});
});

const DIVS=TM.div;
/* transisi bab: waktu besar + blob tenda (bukan kartu) */
const TREES=TM.div.map(d=>{
  const el=document.createElement('div');
  el.className='tr';
  el.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()
   +'<path d="M120 300 q220 -120 380 20 q-160 90 -380 -20 Z" fill="#D8F2D0" opacity=".8"/>'
   +'<path d="M620 1560 q260 -80 340 60 q-180 100 -340 -60 Z" fill="#FFE9C9" opacity=".8"/></svg>'
   +'<div class="ttime">'+d[1]+'</div><div class="tlab">'+d[2]+'</div>';
  document.getElementById('trans').appendChild(el);
  return {el,time:el.querySelector('.ttime'),lab:el.querySelector('.tlab')};
});
