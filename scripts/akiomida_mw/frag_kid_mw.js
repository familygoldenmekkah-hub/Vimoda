/* ---------- SERI AKIOMIDA: MEMBACA DAN MENULIS BILANGAN (3 part,
   Dunia Baca Tulis: Perpustakaan Angka, Bengkel Pena, Galeri Kartu)
   - RIG KARAKTER BARU: RIA, DENI, MIRA, PAK TULIS. Dunia, latar, dan
   pemain diganti total dari seri sebelumnya (aturan pemilik: tiap
   judul baru = tampilan baru, karakter baru). NOL FITUR RUPA MAKHLUK
   dan KEPALA MENGAMBANG; rig BLOCKY badan blok ber-outline putih;
   L6 gerak kontinu per frame. ---------- */
const backOut=(x,s)=>{x=clamp(x,0,1);s=(s==null)?1.9:s;const c=s+1;
  return 1+c*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const springK=(t,f,d)=>{f=f||2.2;d=d||5.2;return Math.exp(-d*t)*Math.cos(6.2832*f*t)};
const lerpK=(a,b,k)=>a+(b-a)*k;
const seq=(lt,t0,t1)=>clamp((lt-t0)/(((t1-t0)||1)),0,1);
const TAU=Math.PI*2;

/* akses kepala karakter baru - di atas kepala (nol fitur rupa) */
const HEADACC6={
  RIA:'<g><circle cx="14" cy="-4" r="9" fill="#F0417C" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="46" cy="-4" r="9" fill="#F0417C" stroke="#FFFFFF" stroke-width="2.5"/><rect x="26" y="-8" width="8" height="16" rx="4" fill="#FFC94D" stroke="#FFFFFF" stroke-width="2"/></g>',
  DENI:'<g><path d="M9 13 Q30 -9 51 13 L51 19 L9 19 Z" fill="#3D3A2E" stroke="#FFFFFF" stroke-width="2.5"/><g transform="rotate(24 48 2)"><rect x="44" y="-2" width="7" height="26" rx="3" fill="#FFC94D" stroke="#FFFFFF" stroke-width="2"/><path d="M44 24 L47.5 31 L51 24 Z" fill="#F58A3D"/></g></g>',
  MIRA:'<g><path d="M6 13 Q30 -7 54 13 L54 3 Q30 -15 6 3 Z" fill="#6B4A2B" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="44" cy="0" r="6" fill="#FFC94D" stroke="#FFFFFF" stroke-width="2"/><circle cx="44" cy="0" r="2.4" fill="#F58A3D"/></g>',
  PAK:'<g><path d="M12 12 L48 12 L48 4 Q48 -2 42 -2 L18 -2 Q12 -2 12 4 Z" fill="#2E3A28" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="21" cy="18" r="7.5" fill="none" stroke="#2E3A28" stroke-width="3"/><circle cx="39" cy="18" r="7.5" fill="none" stroke="#2E3A28" stroke-width="3"/><line x1="28.5" y1="18" x2="31.5" y2="18" stroke="#2E3A28" stroke-width="3"/></g>'
};
/* rig blocky: s = tinggi total px; parts: bayangan, kakiL, kakiR, torso,
   lenganL, lenganR, kepala mengambang. Semua ber-outline putih. */
function mkBlocky(who,s){
  const col=CAST[who].col, k=s/210, st='will-change:transform,opacity;';
  const W=(w)=>(w*k).toFixed(1), H=(h)=>(h*k).toFixed(1);
  const leg=()=>'<div class="fe" style="width:'+W(26)+'px;height:'+H(82)+'px;transform-origin:50% 7.3%;'+st+'"><svg viewBox="0 0 26 82" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg"><rect x="2.5" y="2" width="21" height="78" rx="9" fill="'+col+'" stroke="#FFFFFF" stroke-width="3.5"/></svg></div>';
  const arm=()=>'<div class="fe" style="width:'+W(18)+'px;height:'+H(62)+'px;transform-origin:50% 11.3%;'+st+'"><svg viewBox="0 0 18 62" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="14" height="58" rx="7" fill="'+col+'" stroke="#FFFFFF" stroke-width="3"/></svg></div>';
  let h='<div class="hsh" style="width:'+(74*k).toFixed(0)+'px;height:'+(16*k).toFixed(0)+'px;"></div>';
  h+=leg()+leg();
  h+='<div class="fe" style="width:'+W(66)+'px;height:'+H(68)+'px;transform-origin:50% 100%;'+st+'"><svg viewBox="0 0 66 68" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="60" height="62" rx="16" fill="'+col+'" stroke="#FFFFFF" stroke-width="3.5"/></svg></div>';
  h+=arm()+arm();
  h+='<div class="fe" style="width:'+W(60)+'px;height:'+H(74)+'px;'+st+'"><svg viewBox="0 -20 60 74" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="6" width="54" height="48" rx="17" fill="'+col+'" stroke="#FFFFFF" stroke-width="4"/>'+HEADACC6[who]+'</svg></div>';
  return h;
}
function grabBlocky(E,G,i,base,s){
  const b=base+i*6;
  return {sh:G[i],lgL:E[b],lgR:E[b+1],tr:E[b+2],arL:E[b+3],
    arR:E[b+4],hd:E[b+5],s:s||210};
}
function rigTop(s){const k=s/210;
  return GY6-(82+68+18+48)*k;}
function tickBlocky(o,t,st){
  const k=(o.s||210)/210;
  const legH=82*k,torsoH=68*k,gap=18*k;
  const legW=26*k,torsoW=66*k,armW=18*k;
  const vis=(st.vis==null)?1:st.vis;
  const hop=st.hop||0, cr=(st.crouch||0), ph=st.phase||0;
  const x=st.x, gY=st.gY, dir=st.dir||1;
  const hipY=gY-legH+cr*26*k-hop;
  const shoulderY=hipY-torsoH+6*k;
  const br=1+0.008*Math.sin(t*1.15+x*0.01);
  const amp=st.walking?26:0;
  const walkPhase=ph;
  const lL=amp*Math.sin(walkPhase)+cr*34, lR=-amp*Math.sin(walkPhase)-cr*34;
  o.lgL.style.opacity=o.lgR.style.opacity=o.tr.style.opacity=
    o.arL.style.opacity=o.arR.style.opacity=o.hd.style.opacity=vis.toFixed(3);
  o.sh.style.opacity=(vis*(0.18-0.0015*hop)).toFixed(3);
  o.lgL.style.transform='translate('+(x-legW/2-4*k).toFixed(1)+'px,'+hipY.toFixed(1)+'px) rotate('+lL.toFixed(2)+'deg)';
  o.lgR.style.transform='translate('+(x+legW/2-4*k).toFixed(1)+'px,'+hipY.toFixed(1)+'px) rotate('+lR.toFixed(2)+'deg)';
  o.tr.style.transform='translate('+(x-torsoW/2).toFixed(1)+'px,'+(hipY-torsoH+8*k).toFixed(1)+'px) scale('+br.toFixed(4)+')';
  let aL,aR;
  if(st.mode==='carry'){const sw=3*Math.sin(t*2.1);aL=aR=-150+sw;}
  else if(st.mode==='up'){aL=aR=-165+8*Math.sin(t*7+x*0.02);}
  else if(st.mode==='point'){aR=st.pointDir>0?-95:95;aL=4*Math.sin(t*1.4);}
  else if(st.mode==='toss'){aR=-60-(st.tossK||0)*115;aL=0;}
  else if(st.mode==='wave'){aR=-152+18*Math.sin(t*8+x*0.02);aL=-16;}
  else if(st.mode==='nod'){aL=aR=5*Math.sin(t*2+x*0.01);}
  else if(st.walking){aL=-24*Math.sin(walkPhase);aR=24*Math.sin(walkPhase);}
  else{aL=aR=2.5*Math.sin(t*1.3+x*0.013);}
  o.arL.style.transform='translate('+(x-torsoW/2-3*k).toFixed(1)+'px,'+shoulderY.toFixed(1)+'px) rotate('+aL.toFixed(2)+'deg)';
  o.arR.style.transform='translate('+(x+torsoW/2-armW+3*k).toFixed(1)+'px,'+shoulderY.toFixed(1)+'px) rotate('+aR.toFixed(2)+'deg)';
  const bob=(st.walking?6:5)*Math.sin(t*1.7+x*0.013);
  const nodK=st.mode==='nod'?Math.sin(t*9+x*0.02):0;
  o.hd.style.transform='translate('+(x-30*k+dir*2).toFixed(1)+'px,'+(shoulderY-gap-74*k+bob-hop*0.35+7*nodK).toFixed(1)+'px) rotate('+(dir*2+6*nodK).toFixed(2)+'deg)';
  const sw2=74*k,sh2=16*k;
  o.sh.style.transform='translate('+(x-sw2/2).toFixed(1)+'px,'+(gY-sh2/2).toFixed(1)+'px) scale('+clamp(1-0.008*hop,0.6,1).toFixed(3)+',1)';
}
function shotCam(cam,lt,shots){
  let s=shots[0];
  for(const q of shots){ if(lt>=q[0]) s=q; }
  cam.style.transformOrigin='540px 960px';
  cam.style.transform='translate('+s[2]+'px,'+s[3]+'px) scale('+s[1]+')';
}
function el(html,extra){
  return '<div class="fe" style="'+(extra||'')+'">'+html+'</div>';
}
const GY6=1150;
