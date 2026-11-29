/* ---------- SEMUA HARUS TERHITUNG rev25: render per frame - SISTEM DESAIN
   CAIR v4 (otak/DESAIN-CAIR.md), produksi 9:16 SAJA. Caption sinematik
   ala motion-poster: SATU line fokus besar melayang di tengah (pesan
   lama memudar ke atas), momen dunia = komposisi vektor full-bleed
   native (NOL raster, NOL zoom, NOL kotak), diagram cahaya lembut,
   poster tipografi raksasa, transisi bab waktu besar, kuis lingkaran,
   konfeti bulat, progres 5 titik, endcard lingkaran mark. Semua waktu
   dari TM (frag_time.js) mengikuti durasi voice. ---------- */
const SUBS=TM.subs;
const SUBS2=SUBS;
let subIdx=-1;
const subEl=document.getElementById('sub');
const subEnEl=document.getElementById('sub_en');
/* FADE SEQUENCER subtitle: hand-off TEPAT di batas beat - beat lama
   selesai memudar (0.14s) tepat saat beat baru dimulai, tanpa crossfade
   (dua teks tidak pernah menumpuk di slot yang sama). */
function renderSub(t, zoneBusy){
  if(zoneBusy){ subEl.style.opacity='0'; subIdx=-1; return; }
  let i=-1;
  for(let k=0;k<SUBS2.length;k++){ if(t>=SUBS2[k][0]-0.001) i=k; }
  if(i<0){ subEl.style.opacity='0'; return; }
  const nxt=i+1<SUBS2.length?SUBS2[i+1][0]:TM.dur;
  const o=clamp(Math.min(seg(t,SUBS2[i][0],0.22), 1-seg(t,nxt-0.14,0.14)),0,1);
  if(i!==subIdx){
    subIdx=i;
    subEnEl.textContent=SUBS2[i][1];
  }
  subEl.style.opacity=(o*0.97).toFixed(3);
}
/* ---------- bangun momen dunia (3 scene foto vektor) + 2 poster +
   intro film (judul + produksi) ---------- */
const PHOTOS=TM.photos;
const SCENEW=PHOTOS.map(i=>[TM.m[i]-0.15,TM.m[i]+TM.d[i]+2.3]);
/* ANIM v5: momen dunia = FILM PENUH (kepala mengambang hukum L5,
   gerak kontinu per frame - otak/DESAIN-ANIM.md L5/L6) */
const SCENES=PHOTOS.map((i,k)=>{
  const m=MSGS[i];
  const el=document.createElement('div');
  el.className='scn';
  const F=window.FILMBUILD[k](m);
  el.innerHTML=F.html
    +'<div class="scap">'+m.cap+'</div>';
  document.getElementById('scenes').appendChild(el);
  return {el,scap:el.querySelector('.scap'),win:SCENEW[k],tick:F.mount(el)};
});
const POSTERS=TM.posters.map(p=>{
  const el=document.createElement('div');
  el.className='pst';
  el.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()
   +'<path d="M140 330 q240 -130 420 30 q-190 100 -420 -30 Z" fill="#CFEFD9" opacity=".7"/>'
   +'<path d="M560 1520 q280 -90 360 70 q-190 110 -360 -70 Z" fill="#FFE3D1" opacity=".7"/>'
   +confettiC([[130,600,14,0],[960,700,14,1],[120,1400,13,2],[980,1500,14,3]])+'</svg>'
   +'<div class="ptx">'+p[2]+'</div>';
  document.getElementById('posters').appendChild(el);
  return {el,tx:el.querySelector('.ptx'),win:[p[0],p[1]]};
});
/* intro film: kartu judul tipografi -> kartu produksi */
const intro1El=document.createElement('div');
intro1El.className='pst';
intro1El.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()
 +'<path d="M120 300 q240 -140 430 20 q-200 110 -430 -20 Z" fill="#CFEFD9" opacity=".75"/>'
 +'<path d="M540 1560 q300 -100 380 80 q-200 120 -380 -80 Z" fill="#FFE3D1" opacity=".75"/>'
 +confettiC([[140,560,15,0],[950,660,15,1],[120,1380,14,2],[980,1480,15,3],[520,200,12,4]])+'</svg>'
 +'<div class="ptx" style="top:40%;font-size:96px">SEMUA<br>TERHITUNG</div>'
 +'<div class="ttime" style="top:calc(40% + 300px);font-size:44px">BILANGAN DI ACARA SEKAMPUNG</div>';
document.getElementById('posters').appendChild(intro1El);
const introTitleEl=intro1El.querySelector('.ptx');
const introTagEl=intro1El.querySelector('.ttime');
const intro2El=document.createElement('div');
intro2El.className='pst';
intro2El.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()+'</svg>'
 +'<div class="ptx" style="top:42%;font-size:88px">AKIOMIDA.COM</div>'
 +'<div class="ttime" style="top:calc(42% + 220px);font-size:34px">DIPERSEMBAHKAN UNTUK PEMBELAJAR</div>';
document.getElementById('posters').appendChild(intro2El);
const introProdEl=intro2El.querySelector('.ptx');
const introProdTagEl=intro2El.querySelector('.ttime');
const I1=TM.intro[0], I2=TM.intro[1];
const endcEl=document.getElementById('endc');
const eurlEl=document.getElementById('eurl');
const etagEl=document.getElementById('etag');
const fadeEl=document.getElementById('fade');
const flashEl=document.getElementById('flash');
const fkickEl=document.getElementById('fkick_t');
const ftitleEl=document.getElementById('ftitle');
const fenEl=document.getElementById('fen');
const fnotesEl=document.getElementById('fnotes');
const quizEl=document.getElementById('quiz');
const qkickEl=document.querySelector('.qkick');
FLASHBODY.forEach(fb=>{
  fb.fnotes=document.createElement('div');
  fb.fnotes.style.cssText='display:flex;flex-direction:column;gap:10px;align-items:center;';
  fb.notes.forEach(n=>{
    fnotesEl.appendChild(n.el);
  });
});
/* konfeti bulat: 2 burst x 18 partikel lingkaran */
const BURSTS=TM.bursts.map((b,bi)=>{
  const parts=[];
  for(let i=0;i<18;i++){
    const p=document.createElement('div');
    p.className='bp';
    const s=10+Math.round(rnd()*16);
    p.style.cssText+=`width:${s}px;height:${s}px;left:50%;top:44%;background:${PAL[(i+bi)%5]};`;
    document.getElementById('burst').appendChild(p);
    const ang=i/18*Math.PI*2+bi*0.4;
    const dist=190+ (i%5)*95;
    parts.push({el:p,ang,dist,dx:Math.cos(ang)*dist,dy:Math.sin(ang)*dist,delay:i*0.016});
  }
  return {win:[b[0],b[1]],parts};
});
function renderFrame(t){
  /* ladang warna: drift super pelan */
  for(const f of FIELDS){
    f.el.style.transform=`translate(${(Math.sin(t*0.09)*46).toFixed(1)}px,${(Math.cos(t*0.075)*38).toFixed(1)}px)`;
  }
  for(const d of DOTS){
    d.el.style.opacity=(0.5+0.35*Math.sin(t*0.7+d.ph)).toFixed(3);
    d.el.style.transform=`translate(${(Math.sin(t*0.3+d.ph)*20).toFixed(1)}px,${(Math.cos(t*0.26+d.ph)*16).toFixed(1)}px)`;
  }
  /* line cerita: satu fokus besar, pesan lama memudar ke atas */
  let cur=-1;
  for(let i=0;i<MSGS.length;i++){ if(t>=TM.m[i]-0.001) cur=i; }
  const sceneOn=SCENEW.some(w=>t>=w[0]&&t<=w[1]);
  /* saat window penuh (scene/poster/flash/transisi) line dimudarkan */
  const covered=sceneOn
    ||TM.posters.some(w=>t>=w[0]-0.2&&t<=w[1]+0.2)
    ||(t>=I1[0]&&t<=I2[1])
    ||TM.flash.some(w=>t>=w[0]-0.2&&t<=w[1]+0.2)
    ||TM.div.some(d=>t>=d[0]-0.1&&t<=d[0]+2.4)
    ||(t>=TM.quiz[0]&&t<=TM.quiz[1]);
  for(let i=0;i<LINEE.length;i++){
    const L=LINEE[i];
    if(covered){
      L.el.style.opacity='0';
      if(L.ul) L.ul.style.width='0px';
    }else if(i===cur&&cur>=0){
      /* FADE SEQUENCER: line baru mulai muncul 0.3s SETELAH line lama
         selesai hilang (0.24s) - dua teks tidak pernah tampil bersamaan */
      const k=eio(seg(t,TM.m[i]+0.3,0.35));
      const drift=Math.sin(t*0.5+i)*3;
      L.el.style.opacity=k.toFixed(3);
      L.el.style.transform=`translateY(${((1-k)*36+drift).toFixed(1)}px) scale(1)`;
      if(L.ul) L.ul.style.width=(k*Math.min(W*0.46,420)).toFixed(0)+'px';
      if(L.av) L.av.style.transform=`rotate(${(Math.sin(t*2.1+i)*4).toFixed(2)}deg) translateY(${(Math.sin(t*1.6+i*1.3)*3).toFixed(1)}px)`;
    }else if(!covered&&i===cur-1){
      const kOut=seg(t,TM.m[i+1],0.24);
      L.el.style.opacity=(1-kOut).toFixed(3);
      L.el.style.transform=`translateY(${(-26*kOut).toFixed(1)}px) scale(${(1-0.06*kOut).toFixed(3)})`;
      if(L.ul) L.ul.style.width='0px';
    }else{
      L.el.style.opacity='0';
    }
  }
  /* momen dunia: scene vektor full-bleed (nol raster) */
  for(const sc of SCENES){
    const win=sc.win;
    const o=clamp(Math.min(seg(t,win[0],0.45),1-seg(t,win[1]-0.4,0.4)),0,1);
    sc.el.style.opacity=o.toFixed(3);
    sc.el.style.display=o>0.004?'block':'none';
    const kb=seg(t,win[0],win[1]-win[0]);
    sc.el.style.transform=`scale(${(1+0.025*kb).toFixed(4)})`;
    const k1=eio(clamp(seg(t,win[0]+0.35,0.3),0,1));
    const kOut=clamp(1-seg(t,win[1]-0.55,0.3),0,1);
    sc.scap.style.opacity=(k1*kOut).toFixed(3);
    sc.scap.style.transform=`translateY(${(18*(1-k1)).toFixed(1)}px)`;
    /* ANIM v5: film bergerak kontinu selama window terbuka */
    if(sc.tick){ sc.tick(t-win[0]); }
  }
  /* poster sinematik + intro film */
  const POSTALL=POSTERS.concat([
    {el:intro1El,tx:introTitleEl,tag:introTagEl,win:I1,fast:true},
    {el:intro2El,tx:introProdEl,tag:introProdTagEl,win:I2}
  ]);
  for(const p of POSTALL){
    const win=p.win, df=p.fast?0.08:0.15, dd=p.fast?0.45:0.45;
    const o=clamp(Math.min(seg(t,win[0],p.fast?0.3:0.5),1-seg(t,win[1]-0.45,0.45)),0,1);
    p.el.style.opacity=o.toFixed(3);
    p.el.style.display=o>0.004?'block':'none';
    const kb=seg(t,win[0],win[1]-win[0]);
    p.el.style.transform=`scale(${(1+0.02*kb).toFixed(4)})`;
    const k1=eio(clamp(seg(t,win[0]+df,dd),0,1));
    const pOut=clamp(1-seg(t,win[1]-0.5,0.3),0,1);
    p.tx.style.opacity=(k1*pOut).toFixed(3);
    p.tx.style.transform=`translateY(${(22*(1-k1)).toFixed(1)}px)`;
    if(p.tag){
      p.tag.style.opacity=(eio(clamp(seg(t,win[0]+df+0.15,0.4),0,1))*pOut).toFixed(3);
      p.tag.style.transform=`translateY(${(14*(1-k1)).toFixed(1)}px)`;
    }
  }
  /* transisi bab: waktu besar + blob daun */
  TREES.forEach((tr,k)=>{
    const d0=TM.div[k][0];
    const o=clamp(Math.min(seg(t,d0,0.5),1-seg(t,d0+2.0,0.5)),0,1);
    tr.el.style.opacity=o.toFixed(3);
    tr.el.style.display=o>0.004?'block':'none';
    const k1=eio(seg(t,d0+0.15,0.6));
    tr.time.style.opacity=k1.toFixed(3);
    tr.time.style.transform=`translateY(${(20*(1-k1)).toFixed(1)}px)`;
    tr.lab.style.opacity=eio(seg(t,d0+0.4,0.5)).toFixed(3);
  });
  /* diagram menyala CAIR (satu #flash dibagi 3 window: hanya window
   aktif yang menulis status elemen bersama) */
  {
    let activeF=-1, oF=0;
    for(let fi=0;fi<FLASHBODY.length;fi++){
      const f=FLASHBODY[fi].f;
      const o=clamp(Math.min(seg(t,f.t0-0.2,0.4),1-seg(t,f.t1-0.3,0.35)),0,1);
      if(o>oF){oF=o;activeF=fi;}
    }
    if(activeF>=0&&oF>0.004){
      const fb=FLASHBODY[activeF], f=fb.f;
      flashEl.style.opacity=oF.toFixed(3);
      flashEl.style.display='block';
      const kIn=eio(clamp(seg(t,f.t0-0.2,0.5),0,1));
      flashEl.style.transform=`scale(${(0.97+0.03*kIn).toFixed(4)})`;
      fkickEl.textContent=f.kick;
      ftitleEl.textContent=f.title;
      fenEl.textContent=f.en;
      for(let k2=0;k2<FLASHBODY.length;k2++) FLASHBODY[k2].w.style.display=k2===activeF?'flex':'none';
      /* FADE SEQUENCER flash: masuk stagger pendek, keluar SERENTAK
         selesai 0.3s sebelum window tutup - tidak ada ghost teks */
      const fOut=clamp(1-seg(t,f.t1-0.3,0.3),0,1);
      fkickEl.parentElement.style.opacity=(kIn*fOut).toFixed(3);
      ftitleEl.style.opacity=(kIn*fOut).toFixed(3);
      fenEl.style.opacity=(eio(clamp(seg(t,f.t0+0.15,0.4),0,1))*fOut).toFixed(3);
      fb.lines.forEach((ln,j)=>{ ln.el.style.opacity=(eio(clamp(seg(t,f.t0+0.45+j*0.1,0.4),0,1))*fOut).toFixed(3); });
      fb.notes.forEach((nn,j)=>{ nn.el.style.opacity=(eio(clamp(seg(t,f.t0+0.7+j*0.1,0.4),0,1))*fOut).toFixed(3); });
      if(fb.R.kind==='arc'){
        fb.R.cells.forEach((c,j)=>{
          const kk=eio(clamp(seg(t,f.t0+0.3+j*0.055,0.4),0,1))*fOut;
          c.style.opacity=kk.toFixed(3);
          c.style.transform=`scale(${(0.4+0.6*kk).toFixed(3)})`;
        });
      }else if(fb.R.kind==='vote'){
        const kA=eio(clamp(seg(t,f.t0+0.35,0.5),0,1))*fOut;
        fb.R.A.b.style.opacity=kA.toFixed(3);
        fb.R.A.b.style.transform=`scale(${(0.5+0.5*kA).toFixed(3)})`;
        const kB=eio(clamp(seg(t,f.t0+0.5,0.5),0,1))*fOut;
        fb.R.B.b.style.opacity=kB.toFixed(3);
        fb.R.B.b.style.transform=`scale(${(0.5+0.5*kB).toFixed(3)})`;
      }else{
        fb.R.wrap.style.opacity=(eio(clamp(seg(t,f.t0+0.35,0.5),0,1))*fOut).toFixed(3);
      }
    }else{
      flashEl.style.opacity='0';
      flashEl.style.display='none';
    }
  }
  /* kuis lingkaran */
  {
    const q0=TM.quiz[0], q1=TM.quiz[1];
    const o=clamp(Math.min(seg(t,q0,0.45),1-seg(t,q1-0.35,0.35)),0,1);
    quizEl.style.opacity=o.toFixed(3);
    quizEl.style.display=o>0.004?'block':'none';
    const k1=eio(seg(t,q0+0.25,0.6));
    qkickEl.style.opacity=k1.toFixed(3);
    qhdEl.style.opacity=k1.toFixed(3);
    QROWS.forEach((r,j)=>{ r.style.opacity=eio(seg(t,q0+0.5+j*0.4,0.55)).toFixed(3); });
    QOPTS.forEach((c,j)=>{
      const kk=eio(seg(t,q0+1.1+j*0.09,0.4));
      c.style.opacity=kk.toFixed(3);
      c.style.transform=`scale(${(0.4+0.6*kk).toFixed(3)})`;
    });
    qnoteEl.style.opacity=eio(seg(t,q0+2.1,0.5)).toFixed(3);
    const kc=eio(seg(t,q0+2.6,0.5));
    qctaEl.style.opacity=kc.toFixed(3);
    qctaEl.style.transform=`translateY(${(14*(1-kc)).toFixed(1)}px)`;
  }
  /* konfeti bulat + angka naik */
  for(const b of BURSTS){
    for(const p of b.parts){
      const tt=t-b.win[0]-p.delay;
      if(tt<0||tt>1.4){ p.el.style.opacity='0'; continue; }
      const k=eio(seg(tt,0,1.1));
      p.el.style.opacity=(1-seg(tt,0.9,0.5)).toFixed(3);
      p.el.style.transform=`translate(${(p.dx*k).toFixed(1)}px,${(p.dy*k-90*k).toFixed(1)}px) scale(${(0.5+0.5*k).toFixed(3)})`;
    }
  }
  for(const r of RISES){
    let on=false;
    for(const b of TM.bursts){
      if(t>=b[0]&&t<=b[1]+0.6){ on=true; }
    }
    if(on){
      r.el.style.opacity=(0.5+0.3*Math.sin(t*1.1+r.ph)).toFixed(3);
      r.el.style.transform=`translateY(${(-46*(0.5+0.5*Math.sin(t*0.6+r.ph))).toFixed(1)}px)`;
    }else{
      r.el.style.opacity='0';
    }
  }
  /* progres titik: terisi mengikuti transisi bab */
  for(let k=0;k<5;k++){
    PD[k].style.transform=`scale(${clamp(smz(t,TM.div[k][0],0.5),0,1).toFixed(3)})`;
  }
  /* subtitle EN mengambang - ARBITER ZONA BAWAH: hanya SATU teks di
     zona bawah; scene-cap/flash-notes/quiz-note menempati slot, sub
     mundur total (bukan setengah tampil) */
  const zoneBusy=sceneOn
    ||TM.flash.some(w=>t>=w[0]-0.2&&t<=w[1]+0.2)
    ||(t>=TM.quiz[0]&&t<=TM.quiz[1]);
  renderSub(t, zoneBusy);
  /* endcard: lingkaran mark + url, lalu fade ke krem */
  {
    const o=clamp(seg(t,TM.end[0],0.7),0,1);
    endcEl.style.opacity=o.toFixed(3);
    endcEl.style.display=o>0.004?'block':'none';
    const k1=eio(seg(t,TM.end[0]+0.35,0.7));
    eurlEl.style.opacity=k1.toFixed(3);
    eurlEl.style.transform=`translateY(${(20*(1-k1)).toFixed(1)}px)`;
    etagEl.style.opacity=eio(seg(t,TM.end[0]+0.75,0.6)).toFixed(3);
    fadeEl.style.opacity=clamp(seg(t,TM.dur-0.85,0.85),0,1).toFixed(3);
  }
}

window.__ready=true;
</script>
</body>
</html>
