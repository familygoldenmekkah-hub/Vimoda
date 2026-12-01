/* ---------- AYO BERHITUNG (VIDEO 24, edisi anak TK): data & elemen -
   SISTEM DESAIN CAIR v4 + ANIM v7 ANIME PENUH (L8: nol lapisan gaya
   pesan; dialog = CAPANIME). Dunia BARU: TK Ceria, pagi sesi bermain,
   tamu istimewa BEBEK MAWAR enam bersaudara. HUKUM SERI: dunia diganti
   total tiap episode. L5: nol fitur rupa makhluk, kepala mengambang.
   Cast: BU GURU, KIKI, TATA, LOLO, BOBI, MOMO (jaket telinga anjing).
   Materi: angka itu nama untuk banyaknya barang; berhitung 1-10; satu
   angka untuk satu barang; nol artinya tidak ada; angka teman bermain;
   semua kebagian. Angka terverifikasi: 5 jari, 10 jari dua tangan,
   6 bebek, 3 kue 3 anak, 1-10 urut. ---------- */
const ORIENT='portrait';
const W=1080,H=1920;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const seg=(t,a,d)=>d>0?(t-a)/d:0;
const smz=(t,a,d)=>{const x=clamp(seg(t,a,d),0,1);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(240701);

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
/* progres: titik bulat per babak */
const PD=[];
for(let i=0;i<TM.div.length;i++){
  const segE=document.createElement('div');
  segE.className='pd';
  const fl=document.createElement('div');
  fl.className='pf';
  segE.appendChild(fl);
  document.getElementById('prog').appendChild(segE);
  PD.push(fl);
}

/* ---------- cast TK CERIA (chara OC baru; dunia video ini sendiri).
   Label warna saja - nol fitur rupa (L5). ---------- */
const CAST={
  BUGU:{name:'BU GURU',col:'#3D8BE8'},
  KIKI:{name:'KIKI',col:'#F0417C'},
  TATA:{name:'TATA',col:'#2FBF8F'},
  LOLO:{name:'LOLO',col:'#9B7BF5'},
  BOBI:{name:'BOBI',col:'#F58A3D'},
  MOMO:{name:'MOMO',col:'#B87503'}
};

/* ---------- palet & helper dunia (SVG native, nol raster) ---------- */
const PAL=['#F0417C','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5'];
function cfield(){
  let s='';
  s+='<ellipse cx="180" cy="300" rx="330" ry="300" fill="#D8F2D0" opacity=".55"/>';
  s+='<ellipse cx="920" cy="620" rx="320" ry="290" fill="#FFE9C9" opacity=".6"/>';
  s+='<ellipse cx="220" cy="1500" rx="330" ry="300" fill="#DCF0FF" opacity=".5"/>';
  s+='<ellipse cx="880" cy="1700" rx="300" ry="270" fill="#FFF1C0" opacity=".55"/>';
  return s;
}
function confettiC(pts){
  let s='';
  pts.forEach(p=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="'+PAL[p[3]%5]+'" opacity=".5"/>'});
  return s;
}

/* ---------- pesan RP VIDEO 24 (dunia TK CERIA, edisi anak TK):
   kalimat pendek, ulangan berhitung, kata seru. Arc sederhana: LOLO
   penasaran (m1) -> belajar hitung jari & gerbong 1-10 (m2-m5) -> tamu
   bebek datang (m6-m7) -> LOLO lompat hitung, TATA koreksi satu angka
   satu barang (m8-m10) -> BOBI tanya nol, BUGU jawab jagoan (m11-m12)
   -> lagu & kue kebagian (m13-m14) -> LOLO cinta angka (m15) -> kuis
   (m16) -> penutup + teaser taman (m17). ---------- */
const MSGS=[
  {t0:TM.m[0], who:'BUGU', stamp:'08.00', kind:'photo', cap:'GERBANG TK CERIA TERBUKA: AYO HITUNG BARENG, ANAK HEBAT!'},
  {t0:TM.m[1], who:'LOLO', stamp:'08.03', text:'Bu Guru, angka itu apa sih? Seperti apa bentuknya? aku penasaran banget!'},
  {t0:TM.m[2], who:'BUGU', stamp:'08.05', text:'angka itu nama untuk banyaknya barang, sayang. satu, dua, tiga, empat, lima. kalau kita hitung pelan-pelan, semua bisa!'},
  {t0:TM.m[3], who:'KIKI', stamp:'08.08', text:'aku bisa, Bu! lihat jari tanganku: satu, dua, tiga, empat, lima! jariku ada lima!'},
  {t0:TM.m[4], who:'TATA', stamp:'08.10', text:'kalau dua tangan digabung jadi sepuluh: satu, dua, tiga, empat, lima, enam, tujuh, delapan, sembilan, sepuluh!'},
  {t0:TM.m[5], who:'LOLO', stamp:'08.13', text:'wah, sampai sepuluh! terus kalau lebih banyak? puluhan? ratusan? seru banget!'},
  {t0:TM.m[6], who:'BUGU', stamp:'08.15', text:'santai sayang, angka itu teman bermain, bukan monster. coba lihat, ada tamu baru di halaman!'},
  {t0:TM.m[7], who:'MOMO', stamp:'08.18', kind:'photo', cap:'BEBEK MAWAR DATANG ENAM BERSAUDARA, AYO HITUNG BARENG!'},
  {t0:TM.m[8], who:'LOLO', stamp:'08.21', text:'satu, dua, empat, tujuh! Bu, kok angkanya loncat-loncat? aku lupa urutannya!'},
  {t0:TM.m[9], who:'TATA', stamp:'08.24', text:'eits, pelan-pelan Lolo! satu angka untuk satu bebek. hitung sambil tunjuk: satu, dua, tiga...'},
  {t0:TM.m[10], who:'TATA', stamp:'08.26', text:'ayo ulang bareng-bareng: satu, dua, tiga, empat, lima, enam! ada enam bebek di halaman!'},
  {t0:TM.m[11], who:'BOBI', stamp:'08.29', text:'Bu Guruuu, kalau bebeknya sudah pulang semua, angkanya jadi berapa?'},
  {t0:TM.m[12], who:'BUGU', stamp:'08.31', text:'kalau tidak ada sama sekali, itu namanya nol! nol itu angka juga, dan dia jagoan yang baik hati!'},
  {t0:TM.m[13], who:'KIKI', stamp:'08.34', kind:'photo', cap:'LAGU BERHITUNG: SATU, DUA, TIGA, EMPAT, LIMA!'},
  {t0:TM.m[14], who:'TATA', stamp:'08.37', text:'sekarang bagi kue di nampah: satu kue untuk satu anak. satu untuk Kiki, satu untuk Lolo, satu untuk Bobi, semua kebagian!'},
  {t0:TM.m[15], who:'LOLO', stamp:'08.39', text:'tahu nggak Bu, dulu aku takut angka. sekarang aku suka banget! angka itu temanku!'},
  {t0:TM.m[16], who:'BUGU', stamp:'08.42', text:'tantangan terakhir anak hebat! Bebek Mawar berbaris lagi. ayo hitung ada berapa jumlahnya!'},
  {t0:TM.m[17], who:'BUGU', stamp:'08.45', text:'besok kita berhitung di taman: bintang, bunga, dan kue ulang tahun! angka itu teman bermain kita. sampai jumpa!'}
];

/* ---------- dua DIAGRAM MENYALA (arc gerbong angka + duo pasangan):
   full-bleed cahaya, nol kartu - diparameter dari FLASHES ---------- */
const FLASHES=[
  {t0:TM.flash[0][0],t1:TM.flash[0][1],kick:'ANGKA TK',title:'GERBONG ANGKA',en:'the number train 1-10',
   ruler:'arc',
   lines:['satu, dua, tiga sampai sepuluh, naik berurutan'],
   notes:['HITUNG PELAN-PELAN','SATU NOMOR SATU BARANG']},
  {t0:TM.flash[1][0],t1:TM.flash[1][1],kick:'BEBEK TK',title:'PASANGAN HITUNG',en:'one duck, one number!',
   ruler:'duo', duoA:'1', duoLabA:'SATU BEBEK', duoB:'1', duoLabB:'SATU ANGKA',
   lines:['satu bebek = satu angka'],
   notes:['TUNJUK SATU, SEBUT SATU','HITUNG BERURUTAN']}
];
function mkDiagram(f){
  const wrap=document.createElement('div');
  wrap.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:26px;width:100%;';
  if(f.ruler==='arc'){
    const row=document.createElement('div');
    row.style.cssText+='display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;';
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
    lab.textContent='GERBONG ANGKA 1 SAMPAI 10';
    wrap.appendChild(lab);
    return {wrap,cells,kind:'arc'};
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
  ar.textContent='=';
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

/* ---------- kuis TK: pertanyaan mengambang + angka dalam LINGKARAN ---------- */
const SOAL=['BEBEK MAWAR BERBARIS DI HALAMAN: BERAPA JUMLAHNYA?',
            'SATU KUE UNTUK SATU ANAK. BERAPA ANAK YANG KEBAGIAN?'];
const UJIVAL=['1','2','3','4','5','6','7','8','9','10'];
const qhdEl=document.getElementById('qhd');
const qrowsEl=document.getElementById('qrows');
const qnoteEl=document.getElementById('qnote');
const qctaEl=document.getElementById('qcta');
qnoteEl.textContent='BANTUAN DARI BU GURU TK CERIA';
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

/* angka melayang naik saat momen (konfeti angka TK) */
const RISES=[];
['1','2','3','4','5','6','10'].forEach((c,i)=>{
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
   +'<path d="M120 300 q220 -120 380 20 q-160 90 -380 -20 Z" fill="#D8F2D0" opacity=".8"/>'
   +'<path d="M620 1560 q260 -80 340 60 q-180 100 -340 -60 Z" fill="#FFE9C9" opacity=".8"/></svg>'
   +'<div class="ttime">'+d[1]+'</div><div class="tlab">'+d[2]+'</div>';
  document.getElementById('trans').appendChild(el);
  return {el,time:el.querySelector('.ttime'),lab:el.querySelector('.tlab')};
});
