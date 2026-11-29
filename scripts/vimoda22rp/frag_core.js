/* ---------- PANEN PERTAMA (VIDEO 22): data & elemen - SISTEM DESAIN
   CAIR v4 (otak/DESAIN-CAIR.md). NON-KOTAK: nol wadah obrolan/kartu/panel.
   NON-ZOOM: nol raster - semua ilustrasi digambar SVG NATIVE 1080x1920.
   Dunia BARU: kebun tomat rumahan pagi hari, chara OC (NING, JAYA, SASA,
   KAMU, akun resmi AKUN KEBUN PUSAT). HUKUM SERI: dunia diganti total
   tiap episode. PENERAPAN KEEMPAT Formula Dialog AKIOMIDA v1 (F1-F8).
   Bahan: BILANGAN - TEKNIK MENGHITUNG: geser satu = ucap satu (satu-ke-
   satu), angka terakhir = jumlah banyaknya, nomor polybag = alamat
   urutan. Konflik: NING menghitung panen 23 lalu 27 (tidak konsisten).
   Alur rev24: kebun dibuka 10 polybag nomor 1-10 (m0) -> NING sombong
   23/27 (m1, tolak F4) -> JAYA cermin (m2) -> NING justifikasi jari
   kurang lincah (m5, F4) -> PAPAN MENGHITUNG geser satu ucap satu (m7)
   -> JAYA: angka terakhir = jumlah (m9) -> PUSAT: alamat vs jumlah
   (m10) -> NING ngaku (m13, F4 selesai) -> stiker JURUS PANEN TEPAT
   (m14) -> PERTANYAAN KEBUN (m17) -> JAYA jawab (m18) -> voting 57/43
   (m20) -> KAMU empati: keranjang 24 pas (m21, F8) -> penutup + teaser
   pecahan 1/2 sendok pupuk (m23). Angka terverifikasi kode: 10 polybag;
   57+43=100; 24 = hasil hitung konsisten; 23/27 tidak konsisten. ---------- */
const ORIENT='portrait';
const W=1080,H=1920;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const seg=(t,a,d)=>d>0?(t-a)/d:0;
const smz=(t,a,d)=>{const x=clamp(seg(t,a,d),0,1);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(220601);

/* ladang warna organik: 4 radial-gradient raksasa + drift (render) */
const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#CFEFD9 0%,rgba(207,239,217,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#FFE3D1 0%,rgba(255,227,209,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#D9ECFF 0%,rgba(217,236,255,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF3C4 0%,rgba(255,243,196,0) 70%)'}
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

/* ---------- cast RP dunia PANEN PERTAMA (chara OC bernama; dunia video
   ini sendiri, tidak dibawa ulang). Label warna + lingkaran avatar SVG
   digambar custom (bukan emoji). ---------- */
const CAST={
  NING:{name:'NING',col:'#F0417C'},
  JAYA:{name:'JAYA',col:'#2FBF8F'},
  SASA:{name:'SASA',col:'#3D8BE8'},
  KAMU:{name:'KAMU',col:'#F58A3D'},
  PUSAT:{name:'AKUN KEBUN PUSAT',col:'#B87503'}
};
const AVI={
  NING:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="27" r="14" fill="#F0417C"/><circle cx="19" cy="23" r="3.4" fill="#FFD3E0"/><path d="M24 13 q2 -7 9 -7 q-2 6 -9 7 Z" fill="#2FBF8F"/><line x1="24" y1="13" x2="24" y2="9" stroke="#1F7A5C" stroke-width="2.4" stroke-linecap="round"/></svg>',
  JAYA:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M10 22 h28 l-4 14 h-20 Z" fill="#C88A4B"/><path d="M13 22 q11 -12 22 0" fill="none" stroke="#8A5A28" stroke-width="2.6"/><circle cx="18" cy="20" r="4.6" fill="#F0417C"/><circle cx="27" cy="18" r="4.6" fill="#FFC94D"/><circle cx="33" cy="21" r="4" fill="#F0417C"/></svg>',
  SASA:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M12 18 h24 l-3 20 h-18 Z" fill="#BFE3FF" stroke="#3D8BE8" stroke-width="2.4"/><path d="M17 18 q7 -9 14 0" fill="none" stroke="#3D8BE8" stroke-width="2.4"/><circle cx="24" cy="28" r="3.6" fill="#F0417C"/></svg>',
  KAMU:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M13 26 q0 -11 11 -11 q11 0 11 11 Z" fill="#FFFFFF" stroke="#F58A3D" stroke-width="2"/><rect x="9" y="26" width="30" height="7" rx="3.5" fill="#F58A3D"/><path d="M24 15 q0 -5 6 -6" fill="none" stroke="#2FBF8F" stroke-width="2.4" stroke-linecap="round"/></svg>',
  PUSAT:'<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path d="M24 8 q10 3 10 13 l-4 13 h-12 l-4 -13 q0 -10 10 -13 Z" fill="#FFD43B" stroke="#4A3728" stroke-width="1.8"/><circle cx="24" cy="10" r="5" fill="#FFF3BF" stroke="#4A3728" stroke-width="1.8"/><path d="M19 35 q5 5 10 0" fill="none" stroke="#B87503" stroke-width="2.4" stroke-linecap="round"/><path d="M31 14 q6 -2 7 3" fill="none" stroke="#2FBF8F" stroke-width="2.2" stroke-linecap="round"/></svg>'
};

/* ---------- ilustrasi dunia VIDEO 22 (SVG NATIVE full-bleed 1080x1920,
   gaya CAIR: lingkaran + blob daun + lengkung, NOL raster, NOL bingkai
   persegi). Tiga komposisi: PAPAN POLYBAG (10 lingkaran bernomor di
   lengkung), PAPAN MENGHITUNG (tomat besar + gerbang hitung + keranjang
   24), PAPAN VOTING (dua blob massal 57/43). Semua deterministik. ---------- */
const PAL=['#F0417C','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5'];
function cbase(){
  let s='<defs>'
   +'<linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">'
   +'<stop offset="0" stop-color="#FF7A9C"/><stop offset="1" stop-color="#F0417C"/></linearGradient>'
   +'<linearGradient id="gM" x1="0" y1="0" x2="0" y2="1">'
   +'<stop offset="0" stop-color="#57D6A5"/><stop offset="1" stop-color="#2FBF8F"/></linearGradient>'
   +'<linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">'
   +'<stop offset="0" stop-color="#6FAEF5"/><stop offset="1" stop-color="#3D8BE8"/></linearGradient>'
   +'<linearGradient id="gY" x1="0" y1="0" x2="0" y2="1">'
   +'<stop offset="0" stop-color="#FFD86B"/><stop offset="1" stop-color="#FFC94D"/></linearGradient>';
  return s+'</defs>';
}
function cfield(){
  let s=cbase();
  s+='<ellipse cx="180" cy="300" rx="330" ry="300" fill="#CFEFD9" opacity=".55"/>';
  s+='<ellipse cx="920" cy="620" rx="320" ry="290" fill="#FFE3D1" opacity=".6"/>';
  s+='<ellipse cx="220" cy="1500" rx="330" ry="300" fill="#D9ECFF" opacity=".5"/>';
  s+='<ellipse cx="880" cy="1700" rx="300" ry="270" fill="#FFF3C4" opacity=".55"/>';
  return s;
}
function sprout(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<line x1="0" y1="0" x2="0" y2="-26" stroke="#1F7A5C" stroke-width="4" stroke-linecap="round"/>'
   +'<path d="M0 -26 q-18 -6 -20 -24 q20 2 20 24 Z" fill="#2FBF8F"/>'
   +'<path d="M0 -18 q16 -8 22 -24 q-20 4 -22 24 Z" fill="#57D6A5"/></g>';
}
function confettiC(pts){
  let s='';
  pts.forEach(p=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="'+PAL[p[3]%5]+'" opacity=".5"/>'});
  return s;
}
function scnPapan(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield();
  s+=confettiC([[120,180,12,0],[960,240,14,1],[90,1680,12,2],[1000,1600,13,3],[540,120,10,4],[140,980,10,1],[950,1020,11,0]]);
  s+='<text x="540" y="330" text-anchor="middle" font-size="86" font-weight="800" fill="#2E3A28" letter-spacing="4">PAPAN POLYBAG</text>';
  s+='<text x="540" y="410" text-anchor="middle" font-size="42" font-weight="700" fill="rgba(46,58,40,.7)">satu polybag, satu nomor</text>';
  const pts=[];
  for(let i=0;i<10;i++){
    const row=Math.floor(i/5), col=i%5;
    const cx=190+col*175+(row?26:0), cy=700+row*300;
    pts.push([cx,cy]);
  }
  pts.forEach((p,i)=>{
    const col=PAL[i%5];
    s+='<circle cx="'+p[0]+'" cy="'+(p[1]-70)+'" r="58" fill="'+col+'" opacity=".28"/>';
    s+=sprout(p[0],p[1]-72,0.9);
    s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="86" fill="#FFFFFF" stroke="'+col+'" stroke-width="7"/>';
    s+='<text x="'+p[0]+'" y="'+(p[1]+30)+'" text-anchor="middle" font-size="66" font-weight="800" fill="#2E3A28">'+(i+1)+'</text>';
  });
  s+='<path d="M190 1150 q350 -90 700 0" fill="none" stroke="#2FBF8F" stroke-width="6" stroke-linecap="round" opacity=".45" stroke-dasharray="2 26"/>';
  s+='<text x="540" y="1240" text-anchor="middle" font-size="46" font-weight="800" fill="#2E3A28">URUTAN TANAM: 1 SAMPAI 10</text>';
  s+='<text x="540" y="470" text-anchor="middle" font-size="36" font-weight="600" fill="rgba(46,58,40,.7)">@kebunpusat · papan kebun minggu ini</text>';
  return s+'</svg>';
}
function scnHitung(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield();
  s+=confettiC([[150,300,12,1],[930,380,13,0],[110,1500,12,2],[970,1560,12,4]]);
  s+='<text x="540" y="320" text-anchor="middle" font-size="86" font-weight="800" fill="#2E3A28" letter-spacing="4">PAPAN MENGHITUNG</text>';
  s+='<circle cx="540" cy="720" r="230" fill="url(#gT)"/>';
  s+='<circle cx="460" cy="640" r="56" fill="#FFD3E0" opacity=".85"/>';
  s+=sprout(540,482,1.4);
  s+='<text x="540" y="1080" text-anchor="middle" font-size="52" font-weight="800" fill="#2E3A28">GESER SATU TOMAT</text>';
  s+='<text x="540" y="1152" text-anchor="middle" font-size="52" font-weight="800" fill="#F0417C">= UCAP SATU ANGKA</text>';
  for(let i=0;i<12;i++){
    s+='<circle cx="'+(190+i*64)+'" cy="1280" r="'+(i<11?26:34)+'" fill="'+(i===11?'url(#gY)':'#FFFFFF')+'" stroke="'+PAL[i%5]+'" stroke-width="'+(i===11?0:5)+'"/>';
    if(i<11) s+='<text x="'+(190+i*64)+'" y="1292" text-anchor="middle" font-size="28" font-weight="800" fill="rgba(46,58,40,.55)">'+(i+1)+'</text>';
  }
  s+='<path d="M980 1280 q60 -8 54 44 q-6 34 -50 26 Z" fill="url(#gY)"/>';
  s+='<path d="M300 1300 q240 -70 480 0 q-40 165 -240 165 q-200 0 -240 -165 Z" fill="url(#gM)"/>';
  s+='<text x="540" y="1428" text-anchor="middle" font-size="88" font-weight="800" fill="#FFFFFF">24</text>';
  
  return s+'</svg>';
}
function scnVote(){
  let s='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield();
  s+=confettiC([[140,260,12,0],[940,320,13,1],[110,1620,12,3],[980,1680,13,2]]);
  s+='<rect x="120" y="150" width="840" height="96" rx="48" fill="url(#gT)"/>';
  s+='<text x="540" y="216" text-anchor="middle" font-size="54" font-weight="800" fill="#FFFFFF" letter-spacing="6">VOTING KEBUN</text>';
  s+='<path d="M220 560 q180 -80 300 40 q120 130 -20 240 q-160 120 -290 -20 q-110 -140 10 -260 Z" fill="url(#gT)" opacity=".95"/>';
  s+='<text x="400" y="800" text-anchor="middle" font-size="110" font-weight="800" fill="#FFFFFF">57%</text>';
  s+='<path d="M560 980 q160 -60 260 40 q100 110 -20 200 q-140 100 -250 -20 q-90 -120 10 -220 Z" fill="url(#gS)" opacity=".95"/>';
  s+='<text x="740" y="1130" text-anchor="middle" font-size="92" font-weight="800" fill="#FFFFFF">43%</text>';
  s+='<text x="400" y="1290" text-anchor="middle" font-size="44" font-weight="800" fill="#2E3A28">TOMAT KELEWAT</text>';
  s+='<text x="740" y="1360" text-anchor="middle" font-size="44" font-weight="800" fill="#2E3A28">DOBEL HITUNG</text>';
  s+='<g transform="rotate(-1 540 1437)">'
   +'<rect x="150" y="1395" width="780" height="84" rx="42" fill="#FFFFFF" stroke="#FFC94D" stroke-width="6"/>'
   +'<text x="540" y="1450" text-anchor="middle" font-size="36" font-weight="800" fill="#F0417C">BESOK: PECAHAN 1/2 SENDOK PUPUK</text></g>';
  return s+'</svg>';
}
const SVGS={papan:scnPapan,hitung:scnHitung,poll:scnVote};

/* ---------- pesan RP VIDEO 22 (dunia PANEN PERTAMA): SKEMA rev24
   FORMULA DIALOG AKIOMIDA v1 (F1-F8). Kartu dunia (F2): kebun tomat
   rumahan pagi, 10 polybag bernomor, keranjang panen, papan kebun.
   Profil (F1): NING korban hitung tak konsisten, sombong-bantah; JAYA
   si teliti pegang catatan; SASA tukang beli jadi lucu; KAMU anggota
   baru penyambung; PUSAT akun resmi. Ledger plot (F6): konflik "23 atau
   27, kenapa beda?" - m1 (sombong), m2 (cermin), m5 (justifikasi jari),
   m6 (kunci: bolong), m8-m9 (geser satu, angka terakhir = jumlah),
   m13 (ngaku), m21 (empati 24 pas) - selesai m13-m21. Ledger fakta:
   10 polybag nomor 1-10; 23 vs 27 tidak konsisten; 24 hasil hitung
   teliti; 57%+43%=100%. Arc tsun-dere (F4): NING m1 tolak -> m5
   justifikasi -> m13 ngaku -> m16 humor. Empati (F8): KAMU mencatat
   keranjang 24 pas. Cermin (F5): jawaban memakai fakta lawan. Uji
   ganti-dunia (F7): semua pesan kebun-spesifik. rev tetap: sopan, nol
   emoji, stempel nyambung, timeline satu sumber, intro film, kuis 2
   soal. ---------- */
const MSGS=[
  {t0:TM.m[0], who:'PUSAT', stamp:'06.12', kind:'photo', svg:'papan', cap:'KEBUN DIBUKA: 10 POLYBAG TOMAT, NOMOR 1 SAMPAI 10'},
  {t0:TM.m[1], who:'NING', stamp:'06.13', text:'tomat gue udah mau panen! gue hitung 23... eh, tadi sempet 27. yaa gpp, yang penting banyak'},
  {t0:TM.m[2], who:'JAYA', stamp:'06.14', text:'dua angka beda buat kebun yang sama? itu tanda ada yang keliru waktu menghitung, bukan ajaib. santai, kita cek bareng'},
  {t0:TM.m[3], who:'KAMU', stamp:'06.15', text:'coba hitung ulang pelan-pelan, kak ning. sekali lagi aja, tanpa buru-buru'},
  {t0:TM.m[4], who:'SASA', stamp:'06.17', text:'aku sih beli jadi di pasar. tapi nungguin hasil hitung kak ning seru, kayak nonton lomba'},
  {t0:TM.m[5], who:'NING', stamp:'06.18', text:'HMPH, jelas jari gue yang kurang lincah! tomatnya kecil-kecil, gampang kelewat satu dua. bukan salah gue, mata gue terlalu jujur'},
  {t0:TM.m[6], who:'JAYA', stamp:'06.20', text:'nah itu kuncinya: tomat kecil gampang kelewat atau kehitung dua kali. menghitung itu bukan soal cepat, tapi soal gak ada yang bolong'},
  {t0:TM.m[7], who:'PUSAT', stamp:'06.24', kind:'photo', svg:'hitung', cap:'PAPAN MENGHITUNG: GESER SATU TOMAT = UCAP SATU ANGKA'},
  {t0:TM.m[8], who:'KAMU', stamp:'06.26', text:'kuncinya sederhana: geser satu tomat, ucap satu angka. satu, dua, tiga... sampai keranjang habis'},
  {t0:TM.m[9], who:'JAYA', stamp:'06.28', text:'dan angka terakhir yang kamu ucapkan itu penentu jumlah. terakhir 24? berarti isinya 24'},
  {t0:TM.m[10], who:'PUSAT', stamp:'06.29', text:'nomor polybag itu alamat: polybag 7 berdiri di posisi tujuh. hasil hitung itu jumlah: 24 tomat di keranjang'},
  {t0:TM.m[11], who:'SASA', stamp:'06.31', text:'berarti kalau nggak ngitung, nggak akan tahu isinya. jumlah itu pegangan angka terakhir, bukan feeling ya?'},
  {t0:TM.m[12], who:'KAMU', stamp:'06.33', text:'betul! feeling gampang melenceng. angka terakhir hasil hitung yang jujur itu yang pegang jumlah'},
  {t0:TM.m[13], who:'NING', stamp:'06.34', text:'oke, gue ngaku. gue asal ngitung sambil ngebut: ada yang kelewat, ada yang kehitung dua kali. makanya angkanya gak konsisten'},
  {t0:TM.m[14], who:'PUSAT', stamp:'06.36', kind:'sticker', stk:'JURUS PANEN TEPAT', stks:'geser satu · ucap satu · angka terakhir = jumlah'},
  {t0:TM.m[15], who:'JAYA', stamp:'06.38', text:'minggu depan hitung bareng semua petak: kak ning pegang keranjang, gue pegang catatan. dua juri, satu kebun'},
  {t0:TM.m[16], who:'NING', stamp:'06.39', text:'HMPH, oke! gue hitung ulang pelan-pelan satu per satu. kalau hasilnya gak konsisten lagi, gue serahkan polybag ke sasa'},
  {t0:TM.m[17], who:'PUSAT', stamp:'06.40', text:'pertanyaan kebun: polybag bernomor satu sampai sepuluh, yang terakhir nomor berapa? dan angka terakhir hasil hitung menunjuk apa?'},
  {t0:TM.m[18], who:'JAYA', stamp:'06.44', text:'yang terakhir nomor 10. dan angka terakhir hasil hitung menunjuk jumlah, bukan urutan'},
  {t0:TM.m[19], who:'SASA', stamp:'06.46', text:'kedengerannya sepele, tapi ini yang bikin panen gak jadi drama. aku catat juga: jam 6.40 keranjang kak ning isinya 24 pas'},
  {t0:TM.m[20], who:'PUSAT', stamp:'06.48', kind:'photo', svg:'poll', cap:'VOTING KEBUN: 57% TOMAT KELEWAT, 43% DOBEL HITUNG'},
  {t0:TM.m[21], who:'KAMU', stamp:'06.52', text:'aku juga pernah gitu, kak. sekarang tiap panen geser satu ucap satu, hasilnya konsisten. keranjang kak ning kemarin 24, pas!'},
  {t0:TM.m[22], who:'PUSAT', stamp:'06.54', text:'voting ditutup: pelan tapi teliti menang. dua-duanya berbahaya, tapi kelewat paling sering'},
  {t0:TM.m[23], who:'PUSAT', stamp:'06.58', text:'besok: pecahan di kebun, 1/2 sendok pupuk. selamat panen, jangan lupa hitung!'}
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
   arc (lingkaran 1-10, terakhir menyala), vote (dua blob massal), duo
   (dua lingkaran alamat vs jumlah) - diparameter dari FLASHES ---------- */
const FLASHES=[
  {t0:TM.flash[0][0],t1:TM.flash[0][1],kick:'ANGKA KEBUN',title:'GESER SATU, UCAP SATU',en:'move one, say one',
   ruler:'arc',
   lines:['terakhir 24 berarti isinya 24'],
   notes:['TOMAT KECIL GAMPANG KELEWAT','GAK ADA YANG KEHITUNG DUA KALI']},
  {t0:TM.flash[1][0],t1:TM.flash[1][1],kick:'PERTANYAAN KEBUN',title:'PENYEBAB SALAH HITUNG?',en:'what breaks counting?',
   ruler:'vote', voteA:0.57, voteLabelA:'TOMAT KELEWAT', voteB:0.43, voteLabelB:'DOBEL HITUNG',
   lines:['57% kelewat · 43% dobel hitung'],
   notes:['PELAN TAPI TELITI MENANG','CATAT HASIL HITUNG DI KERTAS']},
  {t0:TM.flash[2][0],t1:TM.flash[2][1],kick:'TWIST KEBUN',title:'ALAMAT VS JUMLAH',en:'address vs amount!',
   ruler:'duo', duoA:'10', duoLabA:'ALAMAT: POLYBAG 1-10', duoB:'24', duoLabB:'JUMLAH: ISI KERANJANG',
   lines:['nomor polybag = alamat · hasil hitung = jumlah'],
   notes:['KERANJANG KAK NING: 24 PAS','BESOK: PECAHAN 1/2']}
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
    lab.textContent='POLYBAG 1 SAMPAI 10 · TERAKHIR MENYALA';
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
const SOAL=['POLYBAG DIBERI NOMOR 1 SAMPAI 10: YANG TERAKHIR NOMOR BERAPA?',
            'HITUNG SAMPAI ANGKA TERAKHIR 24: BERAPA ISI KERANJANGNYA?'];
const UJIVAL=['10','24','9','23','27','7','12','40'];
const qhdEl=document.getElementById('qhd');
const qrowsEl=document.getElementById('qrows');
const qnoteEl=document.getElementById('qnote');
const qctaEl=document.getElementById('qcta');
qnoteEl.textContent='BANTUAN DARI KEBUN PUSAT';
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
['24','23','27','10','1-10','57%'].forEach((c,i)=>{
  const el=document.createElement('div');
  el.className='rise';
  el.textContent=c;
  el.style.cssText+=`left:${Math.round(rnd()*(W-260)+80)}px;top:${Math.round(rnd()*(H-700)+350)}px;font-size:${52+Math.round(rnd()*44)}px;`;
  document.getElementById('burst').appendChild(el);
  RISES.push({el,ph:i*0.9});
});

const DIVS=TM.div;
/* transisi bab: waktu besar + blob daun (bukan kartu) */
const TREES=TM.div.map(d=>{
  const el=document.createElement('div');
  el.className='tr';
  el.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()
   +'<path d="M120 300 q220 -120 380 20 q-160 90 -380 -20 Z" fill="#CFEFD9" opacity=".8"/>'
   +'<path d="M620 1560 q260 -80 340 60 q-180 100 -340 -60 Z" fill="#FFE3D1" opacity=".8"/></svg>'
   +'<div class="ttime">'+d[1]+'</div><div class="tlab">'+d[2]+'</div>';
  document.getElementById('trans').appendChild(el);
  return {el,time:el.querySelector('.ttime'),lab:el.querySelector('.tlab')};
});
