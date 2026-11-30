/* ---------- ANIM v7 ANIME PENUH SERIAL FILM (rev28, otak/DESAIN-ANIM.md L7+L8,
   perintah pemilik 2026-11-29: "rombak total, full gaya animasi
   Doraemon, tidak gaya pesan lagi - semua momen jadi scene film"). L5 TETAP: NOL FITUR RUPA MAKHLUK
   dan KEPALA MENGAMBANG - kepala blok membulat melayang ber-gap di atas
   torso (nol sambungan tengkuk). L6 TETAP: gerak kontinu per frame. L7 BARU: badan blok
   ber-outline ala Roblox (torso, dua lengan, dua kaki) + AKSI KAYA:
   siklus jalan kaki-lengan bergantian, angkut properti di atas kepala,
   set-down dengan squat, menunjuk objek, membuang dengan ayunan lengan,
   celetuk stempel, lompat sorak; film dipecah SHOT wide/medium/close
   dengan CUT kamera ala serial film (min 3 shot). ---------- */
const backOut=(x,s)=>{x=clamp(x,0,1);s=(s==null)?1.9:s;const c=s+1;
  return 1+c*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const springK=(t,f,d)=>{f=f||2.2;d=d||5.2;return Math.exp(-d*t)*Math.cos(6.2832*f*t)};
const lerpK=(a,b,k)=>a+(b-a)*k;
const seq=(lt,t0,t1)=>clamp((lt-t0)/(((t1-t0)||1)),0,1);
const TAU=Math.PI*2;

/* aksesor kepala blok - di ATAS kepala (bukan fitur rupa) */
const HEADACC6={
  BEM:'<rect x="10" y="1" width="44" height="12" rx="6" fill="#FFFFFF"/>',
  NAD:'<g transform="rotate(10 46 8)"><rect x="31" y="-3" width="23" height="15" rx="5" fill="#EAFBF3" stroke="#2FBF8F" stroke-width="3"/><line x1="35" y1="3" x2="49" y2="3" stroke="#57D6A5" stroke-width="2.5"/><line x1="35" y1="8" x2="45" y2="8" stroke="#57D6A5" stroke-width="2.5"/></g>',
  DANI:'<line x1="46" y1="6" x2="46" y2="-8" stroke="#9B7BF5" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="-11" r="7.5" fill="#EDE9FE" stroke="#9B7BF5" stroke-width="3.5"/>',
  KAMU:'<path d="M13 11 L32 -9 L51 11 Z" fill="#FFC94D" stroke="#FFFFFF" stroke-width="3"/><circle cx="43" cy="-2" r="3.5" fill="#F58A3D"/>',
  PAKRAH:'<line x1="30" y1="8" x2="30" y2="-7" stroke="#3D8BE8" stroke-width="4" stroke-linecap="round"/><line x1="13" y1="-7" x2="47" y2="-7" stroke="#3D8BE8" stroke-width="4" stroke-linecap="round"/><path d="M9 -7 l5 10 h-10 Z" fill="#6FAEF5" stroke="#FFFFFF" stroke-width="2"/><path d="M51 -7 l5 10 h-10 Z" fill="#6FAEF5" stroke="#FFFFFF" stroke-width="2"/><circle cx="30" cy="-10" r="4" fill="#3D8BE8"/>',
  PUSAT:'<line x1="32" y1="6" x2="32" y2="-12" stroke="#8A5A28" stroke-width="4.5" stroke-linecap="round"/><path d="M32 -12 h18 l-6 7 6 7 h-18 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="1.5"/>'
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
/* tiap makhluk = 1 bayangan (.hsh) + 6 parts (.fe): kakiL kakiR torso
   lenganL lenganR kepala; base = jumlah properti sebelum makhluk pertama */
function grabBlocky(E,G,i,base,s){
  const b=base+i*6;
  return {sh:G[i],lgL:E[b],lgR:E[b+1],tr:E[b+2],arL:E[b+3],
    arR:E[b+4],hd:E[b+5],s:s||210};
}
/* tinggi puncak kepala dari tanah (untuk properti yang diangkut) */
function rigTop(s){const k=s/210;
  return GY6-(82+68+18+48)*k;}
/* tick satu makhluk blok. st: x,gY,dir,phase,walking,mode(idle|carry|up|
   point|toss),pointDir,crouch,hop,vis,tossK */
function tickBlocky(o,t,st){
  const k=(o.s||210)/210;
  const legH=82*k,torsoH=68*k,headH=52*k,gap=18*k;
  const legW=26*k,torsoW=66*k,armW=18*k;
  const vis=(st.vis==null)?1:st.vis;
  const hop=st.hop||0, cr=(st.crouch||0), ph=st.phase||0;
  const x=st.x, gY=st.gY, dir=st.dir||1;
  /* hipY = pinggul (bawah torso): torso duduk DI ATAS pinggul, kaki
     mengayun di bawahnya, kepala mengambang ber-gap di atas bahu */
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
/* shotCam: CUT kamera ala serial film. shots: [t0, scale, tx, ty] */
function shotCam(cam,lt,shots){
  let s=shots[0];
  for(const q of shots){ if(lt>=q[0]) s=q; }
  cam.style.transformOrigin='540px 960px';
  cam.style.transform='translate('+s[2]+'px,'+s[3]+'px) scale('+s[1]+')';
}
function el(html,extra){
  return '<div class="fe" style="'+(extra||'')+'">'+html+'</div>';
}
function mkChair(x,y,sc,tint){
  return '<div class="fe" style="width:120px;height:110px;">'
   +'<svg viewBox="0 0 120 110" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<g transform="translate('+(x-60)+','+(y-55)+') scale('+sc+')">'
     +'<circle cx="60" cy="30" r="26" fill="'+tint+'" opacity=".3"/>'
     +'<rect x="40" y="42" width="40" height="24" rx="12" fill="'+tint+'"/>'
     +'<rect x="34" y="64" width="52" height="11" rx="5.5" fill="rgba(46,58,40,.75)"/>'
   +'</g></svg></div>';
}
const GY6=1150;

/* ---------- FILM 1: LAPAK (m0). SERIAL: S1 wide BEM berjalan membawa
   kursi di atas kepala lalu set-down squat; S2 medium NAD dan DANI
   bergantian angkut kursi; S3 wide kursi sisanya berpop ke barisan;
   S4 close badge 180 pop + ketiganya lompat sorak. ---------- */
function buildFilm1(){
  let h='<div class="cam">';
  h+=el('<svg viewBox="0 0 300 120" width="300" height="120"><ellipse cx="150" cy="60" rx="140" ry="46" fill="#FFFFFF" opacity=".5"/></svg>','width:300px;height:120px;');
  h+=el('<svg viewBox="0 0 260 100" width="260" height="100"><ellipse cx="130" cy="50" rx="120" ry="38" fill="#FFFFFF" opacity=".42"/></svg>','width:260px;height:100px;');
  h+=el('<svg viewBox="0 0 700 480" width="700" height="480" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M0 420 q160 -500 340 -420 q180 -80 340 420 q-340 110 -680 0 Z" fill="#2FBF8F"/>'
     +'<path d="M140 430 q-60 -360 200 -430 q-140 90 -120 430 Z" fill="#57D6A5" opacity=".5"/>'
     +'<ellipse cx="250" cy="260" rx="58" ry="70" fill="#FFFFFF" opacity=".5"/>'
     +'<ellipse cx="430" cy="280" rx="50" ry="62" fill="#FFFFFF" opacity=".4"/></svg>',
     'width:700px;height:480px;');
  h+=el('<svg viewBox="0 0 40 440" width="40" height="440"><line x1="20" y1="20" x2="20" y2="430" stroke="#1F7A5C" stroke-width="8" stroke-linecap="round"/></svg>','width:40px;height:440px;');
  h+=el('<svg viewBox="0 0 90 90" width="90" height="90" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M6 14 h58 l-18 22 18 22 h-58 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="2"/></svg>','width:90px;height:90px;');
  /* tiga makhluk blok (7 parts x 3) */
  h+=mkBlocky('BEM',400)+mkBlocky('NAD',400)+mkBlocky('DANI',400);
  /* kursi diangkut di atas kepala (3) */
  for(let j=0;j<3;j++)h+=mkChair(0,0,1.5,PAL[j%5]);
  /* tujuh kursi berpop ke barisan */
  for(let j=0;j<7;j++)h+=mkChair(0,0,1,PAL[j%5]);
  /* badge + dot + teks dunia */
  h+=el('<svg viewBox="0 0 200 200" width="200" height="200" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="100" cy="100" r="92" fill="#FFC94D"/><circle cx="100" cy="100" r="92" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".7"/>'
     +'<text x="100" y="122" text-anchor="middle" font-size="64" font-weight="800" fill="#FFFFFF">180</text></svg>',
     'width:200px;height:200px;');
  for(let j=0;j<6;j++)h+=el('<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="9" fill="'+PAL[j%5]+'"/></svg>','width:40px;height:40px;');
  h+=el('<div style="font-size:58px;font-weight:800;color:#2E3A28;text-shadow:0 2px 0 #FFFFFF,0 0 26px rgba(255,255,255,.9);white-space:nowrap;">180 WARGA SIAP, KURSI DITATA</div>','width:1000px;text-align:center;');
  h+='</div>';
  const SHOTS=[[0,1.06,-10,-6],[3.4,1.18,-80,-30],[6.6,1.02,-15,-8],[9.8,1.24,-160,-80]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const cl1=E[0],cl2=E[1],tent=E[2],pole=E[3],flag=E[4];
      const C=[grabBlocky(E,G,0,5,400),grabBlocky(E,G,1,5,400),grabBlocky(E,G,2,5,400)];
      const carry=[E[23],E[24],E[25]];
      const popc=[];for(let j=0;j<7;j++)popc.push(E[26+j]);
      const badge=E[33];const dots=[];for(let j=0;j<6;j++)dots.push(E[34+j]);
      const t180=E[40];
      const CHX=[110,206,302,398,494,590,686,782,878,974];
      const POPIDX=[0,1,3,5,7,8,9];
      const LANEX=[302,494,686];
      /* rencana tiap makhluk: [mulaiJalan,tiba,setelSelesai,slotKursi] */
      const PLAN=[[0.5,2.6,3.15,2],[3.5,5.4,5.95,4],[4.8,6.6,7.15,6]];
      return function tick(lt){
        const T=lt+10.05;
        shotCam(cam,lt,SHOTS);
        cl1.style.transform='translate('+(60+Math.sin(T*0.14)*34).toFixed(1)+'px,'+(150+Math.cos(T*0.1)*10).toFixed(1)+'px)';
        cl2.style.transform='translate('+(700+Math.sin(T*0.11+2)*30).toFixed(1)+'px,'+(210+Math.cos(T*0.09+1)*9).toFixed(1)+'px)';
        const br=1+0.007*Math.sin(T*0.9);
        tent.style.transform='translate(190px,500px) scale('+br.toFixed(4)+')';
        pole.style.transform='translate(520px,506px)';
        flag.style.transform='translate(500px,455px) rotate('+(Math.sin(T*2.7)*7+Math.sin(T*4.3)*3.5).toFixed(2)+'deg)';
        flag.style.transformOrigin='10% 20%';
        /* tiga makhluk: jalan angkut -> squat set-down -> mundur 1 langkah
           -> lompat sorak di S4 */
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
          }else if(lt>=p[2]&&lt<9.9){
            const q=seq(lt,p[2],p[2]+0.5);
            st.x=lerpK(LANEX[j],LANEX[j]-70,q);st.walking=q<1;
          }else{
            st.x=LANEX[j]-100;st.mode='up';
            st.hop=26*Math.abs(Math.sin(Math.PI*((lt-10.3)/0.45%1)));
          }
          tickBlocky(c,T,st);
          /* kursi diangkut: mengikuti kepala, lalu turun ke barisan */
          const headTop=rigTop(400);
          const ck=eio(seq(lt,p[1],p[2]));
          if(ck<=0){
            carry[j].style.opacity=((st.x>-140&&st.vis>0)?1:0).toFixed(3);
            carry[j].style.transform='translate('+(st.x-90).toFixed(1)+'px,'
              +(headTop-88+4*Math.sin(T*2.1)).toFixed(1)+'px) rotate('
              +(3*Math.sin(T*2.1)).toFixed(2)+'deg)';
          }else{
            carry[j].style.opacity='1';
            const fx=lerpK(st.x-90,CHX[p[3]]-90,ck);
            const fy=lerpK(headTop-88,980,ck);
            carry[j].style.transform='translate('+fx.toFixed(1)+'px,'+fy.toFixed(1)+'px) rotate('+(3*(1-ck)).toFixed(2)+'deg)';
          }
        }
        /* tujuh kursi berpop (S3 wide) */
        for(let j2=0;j2<7;j2++){
          const q=backOut(seq(lt,7.2+j2*0.12,7.7+j2*0.12));
          popc[j2].style.opacity=q.toFixed(3);
          popc[j2].style.transform='translate('+CHX[POPIDX[j2]]+'px,'+(1050-60*(1-q)).toFixed(1)+'px) scale('+(0.5+0.5*q).toFixed(3)+')';
        }
        /* badge 180 pop + ledakan dot (S4 close) */
        const kb=backOut(seq(lt,9.9,10.45));
        const pulse=lt>10.5?(1+0.02*Math.sin(T*2.3)):0;
        badge.style.opacity=clamp(kb*1.6,0,1).toFixed(3);
        badge.style.transform='translate(742px,560px) scale('+((0.3+0.7*kb)*(1+pulse)).toFixed(3)+')';
        for(let j3=0;j3<6;j3++){
          const kd=eio(seq(lt,10.0+j3*0.03,10.7+j3*0.03));
          const ang=j3/6*TAU+0.4;
          dots[j3].style.opacity=(kd<1?1-kd:0).toFixed(3);
          dots[j3].style.transform='translate('+(830+Math.cos(ang)*120*kd-20).toFixed(1)+'px,'+(650+Math.sin(ang)*120*kd-20).toFixed(1)+'px) scale('+(0.5+0.7*kd).toFixed(3)+')';
        }
        const kt=eio(seq(lt,1.2,1.8));
        t180.style.opacity=kt.toFixed(3);
        t180.style.transform='translate(40px,'+(1200+10*(1-kt)+2.5*Math.sin(T*0.8)).toFixed(1)+'px)';
      };
    }
  };
}
