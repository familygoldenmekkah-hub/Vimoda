/* ---------- ANIM v7 ANIME PENUH SERIAL FILM - VIDEO 24 "AYO BERHITUNG"
   (edisi anak TK Ceria; otak/DESAIN-ANIM.md L7+L8, perintah pemilik:
   full gaya animasi Doraemon - semua momen jadi scene film).
   L5 TETAP: NOL FITUR RUPA MAKHLUK dan KEPALA MENGAMBANG - kepala blok
   membulat melayang ber-gap di atas torso (nol sambungan tengkuk).
   L6: gerak kontinu per frame. L7: rig BLOCKY badan blok ber-outline
   + AKSI KAYA (jalan, angkut di atas kepala, set-down, tunjuk, lempar,
   celetuk stempel, lompat sorak) + SHOT wide/medium/close dengan CUT
   kamera ala serial film (min 3 shot). L8: pembicara beraksi selama
   suaranya berbunyi. ---------- */
const backOut=(x,s)=>{x=clamp(x,0,1);s=(s==null)?1.9:s;const c=s+1;
  return 1+c*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const springK=(t,f,d)=>{f=f||2.2;d=d||5.2;return Math.exp(-d*t)*Math.cos(6.2832*f*t)};
const lerpK=(a,b,k)=>a+(b-a)*k;
const seq=(lt,t0,t1)=>clamp((lt-t0)/(((t1-t0)||1)),0,1);
const TAU=Math.PI*2;

/* aksesor kepala blok TK - di ATAS kepala (bukan fitur rupa) */
const HEADACC6={
  BUGU:'<g><line x1="30" y1="8" x2="30" y2="-4" stroke="#2E7D32" stroke-width="3.2"/><circle cx="30" cy="-11" r="4.6" fill="#FFC94D"/><circle cx="24" cy="-15" r="4.2" fill="#F0417C"/><circle cx="36" cy="-15" r="4.2" fill="#F0417C"/><circle cx="25" cy="-7" r="4.2" fill="#F0417C"/><circle cx="35" cy="-7" r="4.2" fill="#F0417C"/></g>',
  KIKI:'<g transform="rotate(-8 30 0)"><path d="M30 0 L13 -9 Q9 0 13 9 Z" fill="#F0417C" stroke="#FFFFFF" stroke-width="2"/><path d="M30 0 L47 -9 Q51 0 47 9 Z" fill="#F0417C" stroke="#FFFFFF" stroke-width="2"/><circle cx="30" cy="0" r="4.6" fill="#FFC94D"/></g>',
  TATA:'<g transform="rotate(-18 30 0)"><rect x="20" y="-6" width="26" height="9" rx="2.5" fill="#FFC94D" stroke="#FFFFFF" stroke-width="2"/><path d="M20 -6 L13 -1.5 L20 3 Z" fill="#F58A3D"/><rect x="46" y="-6" width="4.5" height="9" fill="#F0417C"/></g>',
  LOLO:'<path d="M15 6 Q30 -14 45 6 Z" fill="#9B7BF5" stroke="#FFFFFF" stroke-width="2.5"/><rect x="9" y="1" width="27" height="6" rx="3" fill="#7A5CD4"/>',
  BOBI:'<line x1="30" y1="6" x2="30" y2="-8" stroke="#8A5A28" stroke-width="3"/><ellipse cx="19" cy="-10" rx="10.5" ry="3.8" fill="#F0417C"/><ellipse cx="41" cy="-10" rx="10.5" ry="3.8" fill="#3D8BE8"/><circle cx="30" cy="-9.5" r="3.2" fill="#FFC94D"/>',
  MOMO:'<path d="M13 8 Q6 -5 21 -7 Q27 -3 23 8 Z" fill="#B87503" stroke="#FFFFFF" stroke-width="2.5"/><path d="M47 8 Q54 -5 39 -7 Q33 -3 37 8 Z" fill="#B87503" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="30" cy="-11" r="4.2" fill="#FFC94D"/>'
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
/* bebek flat (nol fitur rupa): badan blob + kepala + paruh + sayap */
function mkDuck(){
  return '<div class="fe" style="width:112px;height:96px;">'
   +'<svg viewBox="0 0 112 96" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<line x1="40" y1="82" x2="34" y2="93" stroke="#F58A3D" stroke-width="5" stroke-linecap="round"/>'
   +'<line x1="66" y1="82" x2="72" y2="93" stroke="#F58A3D" stroke-width="5" stroke-linecap="round"/>'
   +'<path d="M22 60 q0 -24 30 -24 q36 0 36 24 q0 21 -33 21 q-33 0 -33 -21 Z" fill="#FFD43B" stroke="#FFFFFF" stroke-width="5"/>'
   +'<circle cx="82" cy="34" r="18" fill="#FFD43B" stroke="#FFFFFF" stroke-width="5"/>'
   +'<path d="M97 29 l17 5 -17 7 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="2"/>'
   +'<path d="M36 58 q16 -17 36 -8 q-9 15 -36 8 Z" fill="#F5B93B" stroke="#FFFFFF" stroke-width="3"/>'
   +'</svg></div>';
}
/* bola TK dua-tone */
function mkBall(c1,c2){
  return '<div class="fe" style="width:96px;height:96px;">'
   +'<svg viewBox="0 0 96 96" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<circle cx="48" cy="48" r="42" fill="'+c1+'" stroke="#FFFFFF" stroke-width="6"/>'
   +'<path d="M20 24 q28 -18 56 0 q-14 22 0 44 q-28 14 -56 0 q14 -22 0 -44 Z" fill="'+c2+'" opacity=".55"/></svg></div>';
}
const GY6=1150;

/* ---------- FILM 1: GERBANG TK (m0). SERIAL: S1 wide gerbang, KIKI
   berjalan membawa bola di atas kepala lalu set-down squat; S2 medium
   TATA dan LOLO bergantian angkut bola; S3 wide bola berpop ke barisan,
   MOMO berlari masuk terakhir; S4 close badge TK CERIA + semua lompat
   sorak. ---------- */
function buildFilm1(m){
  const TOFF=(m.t0||TM.m[0])-0.15;
  let h='<div class="cam">';
  h+=(BGANIME.pagi)();
  /* gerbang: dua pilar + lengkung + papan nama + tiang bendera */
  h+=el('<svg viewBox="0 0 760 560" width="760" height="560" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="30" y="120" width="86" height="430" rx="24" fill="#F0417C" stroke="#FFFFFF" stroke-width="6"/>'
     +'<rect x="644" y="120" width="86" height="430" rx="24" fill="#F0417C" stroke="#FFFFFF" stroke-width="6"/>'
     +'<path d="M20 150 Q380 -70 740 150 L740 210 Q380 -10 20 210 Z" fill="#3D8BE8" stroke="#FFFFFF" stroke-width="6"/>'
     +'<rect x="220" y="52" width="320" height="86" rx="43" fill="#FFFFFF" stroke="#F0417C" stroke-width="6"/>'
     +'<text x="380" y="110" text-anchor="middle" font-size="52" font-weight="800" fill="#F0417C">TK CERIA</text>'
     +'</svg>','width:760px;height:560px;');
  h+=el('<svg viewBox="0 0 40 470" width="40" height="470"><line x1="20" y1="20" x2="20" y2="460" stroke="#1F7A5C" stroke-width="9" stroke-linecap="round"/></svg>','width:40px;height:470px;');
  h+=el('<svg viewBox="0 0 96 96" width="96" height="96" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M6 16 h62 l-19 23 19 23 h-62 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="2"/></svg>','width:96px;height:96px;');
  /* tiga anak blok + MOMO (7 parts x 4) */
  h+=mkBlocky('KIKI',380)+mkBlocky('TATA',380)+mkBlocky('LOLO',380)+mkBlocky('MOMO',300);
  /* tiga bola diangkut + tiga bola berpop ke barisan */
  for(let j=0;j<3;j++)h+=mkBall(PAL[j%5],'#FFFFFF');
  for(let j=0;j<3;j++)h+=mkBall(PAL[(j+2)%5],'#FFFFFF');
  /* badge TK + teks dunia */
  h+=el('<svg viewBox="0 0 220 220" width="220" height="220" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="110" cy="110" r="100" fill="#FFC94D"/><circle cx="110" cy="110" r="100" fill="none" stroke="#FFFFFF" stroke-width="7" opacity=".75"/>'
     +'<text x="110" y="102" text-anchor="middle" font-size="44" font-weight="800" fill="#FFFFFF">TK</text>'
     +'<text x="110" y="150" text-anchor="middle" font-size="40" font-weight="800" fill="#FFFFFF">CERIA</text></svg>',
     'width:220px;height:220px;');
  h+=el('<div style="font-size:58px;font-weight:800;color:#2E3A28;text-shadow:0 2px 0 #FFFFFF,0 0 26px rgba(255,255,255,.9);white-space:nowrap;">AYO HITUNG BARENG, ANAK HEBAT!</div>','width:1000px;text-align:center;');
  h+='</div>';
  const SHOTS=[[0,1.06,-10,-6],[3.2,1.16,-80,-30],[6.0,1.02,-15,-8],[8.8,1.22,-170,-78]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const gate=E[0],pole=E[1],flag=E[2];
      const C=[grabBlocky(E,G,0,3,380),grabBlocky(E,G,1,3,380),
               grabBlocky(E,G,2,3,380),grabBlocky(E,G,3,3,300)];
      const carry=[E[27],E[28],E[29]];
      const popc=[E[30],E[31],E[32]];
      const badge=E[33];
      const tworld=E[34];
      const BX=[250,420,590];
      const LANEX=[300,470,640];
      const PLAN=[[0.5,2.4,3.0],[2.6,4.4,5.0],[4.6,6.4,7.0]];
      return function tick(lt){
        const T=lt+TOFF;
        shotCam(cam,lt,SHOTS);
        const br=1+0.007*Math.sin(T*0.9);
        gate.style.transform='translate(160px,470px) scale('+br.toFixed(4)+')';
        pole.style.transform='translate(920px,680px)';
        flag.style.transform='translate(900px,632px) rotate('+(Math.sin(T*2.7)*7+Math.sin(T*4.3)*3.5).toFixed(2)+'deg)';
        flag.style.transformOrigin='10% 20%';
        for(let j=0;j<3;j++){
          const p=PLAN[j], c=C[j];
          let st={x:-230,gY:GY6,dir:1,phase:(lt-p[0])*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=p[0])?1:0};
          if(lt>=p[0]&&lt<p[1]){
            st.x=lerpK(-230,LANEX[j],seq(lt,p[0],p[1]));
            st.walking=true;st.mode='carry';
          }else if(lt>=p[1]&&lt<p[2]){
            st.x=LANEX[j];st.crouch=Math.sin(Math.PI*seq(lt,p[1],p[2]));
            st.mode='carry';
          }else if(lt<p[0]){
            st.x=-230;
          }else if(lt>=p[2]&&lt<8.7){
            const q=seq(lt,p[2],p[2]+0.5);
            st.x=lerpK(LANEX[j],LANEX[j]-70,q);st.walking=q<1;
          }else{
            st.x=LANEX[j]-100;st.mode='up';
            st.hop=26*Math.abs(Math.sin(Math.PI*((lt-9.0)/0.45%1)));
          }
          tickBlocky(c,T,st);
          const headTop=GY6-(82+68+18+48)*(380/210);
          const ck=eio(seq(lt,p[1],p[2]));
          if(ck<=0){
            carry[j].style.opacity=((st.x>-140&&st.vis>0)?1:0).toFixed(3);
            carry[j].style.transform='translate('+(st.x-84).toFixed(1)+'px,'
              +(headTop-84+4*Math.sin(T*2.1)).toFixed(1)+'px) rotate('
              +(3*Math.sin(T*2.1)).toFixed(2)+'deg)';
          }else{
            carry[j].style.opacity='1';
            const fx=lerpK(st.x-84,BX[j]-84,ck);
            const fy=lerpK(headTop-84,980,ck);
            carry[j].style.transform='translate('+fx.toFixed(1)+'px,'+fy.toFixed(1)+'px) rotate('+(3*(1-ck)).toFixed(2)+'deg)';
          }
        }
        /* MOMO berlari masuk terakhir lalu sorak */
        {
          const c=C[3];
          let st={x:-260,gY:GY6,dir:1,phase:(lt-6.6)*13,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=6.6)?1:0};
          if(lt>=6.6&&lt<8.6){st.x=lerpK(-260,790,seq(lt,6.6,8.6));st.walking=true;}
          else if(lt>=8.6){st.x=790;st.mode='up';
            st.hop=20*Math.abs(Math.sin(Math.PI*((lt-9.0)/0.4%1)));}
          tickBlocky(c,T,st);
        }
        /* tiga bola berpop ke barisan */
        for(let j2=0;j2<3;j2++){
          const q=backOut(seq(lt,7.2+j2*0.14,7.75+j2*0.14));
          popc[j2].style.opacity=q.toFixed(3);
          popc[j2].style.transform='translate('+(BX[j2]+150)+'px,'+(1030-60*(1-q)).toFixed(1)+'px) scale('+(0.5+0.5*q).toFixed(3)+')';
        }
        /* badge TK CERIA pop */
        const kb=backOut(seq(lt,8.9,9.45));
        const pulse=lt>9.5?(1+0.02*Math.sin(T*2.3)):0;
        badge.style.opacity=clamp(kb*1.6,0,1).toFixed(3);
        badge.style.transform='translate(770px,540px) scale('+((0.3+0.7*kb)*(1+pulse)).toFixed(3)+')';
        const kt=eio(seq(lt,1.2,1.8));
        tworld.style.opacity=kt.toFixed(3);
        tworld.style.transform='translate(40px,'+(1200+10*(1-kt)+2.5*Math.sin(T*0.8)).toFixed(1)+'px)';
      };
    }
  };
}
