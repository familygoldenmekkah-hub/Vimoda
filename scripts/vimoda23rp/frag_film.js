/* ---------- ANIM v5 FILM SYSTEM (otak/DESAIN-ANIM.md, perintah pemilik
   2026-11-29: animasi harus smooth ala film Doraemon / Upin & Ipin, bukan
   kaku). DUA HUKUM BARU:
   L5 MAKHLUK: NOL FITUR RUPA (hukum makhluk pemilik: nol fitur rupa,
   nol sandaran tubuh). Bentuk resmi KEPALA MENGAMBANG: kepala blob
   melayang di atas bayangan tanahnya sendiri; identitas dari warna
   cast + aksesor ATAS KEPALA.
   L6 SMOOTH FILM: gerak kontinu per frame (fungsi waktu), hop ber-arc
   dengan squash-stretch saat mendarat, anticipation, overshoot backOut,
   follow-through, kamera dolly per scene, gerak sekunder (bendera ber-
   kibar multi-sine, bayangan mengecil saat melayang, ambien drift).
   Dilarang scene diam total lebih dari 0.5 detik.
   Tiga film penuh untuk momen dunia VIDEO 23: FILM1 LAPAK (tenda + kursi
   masuk berbaris + tiga kepala melompat masuk + badge 180), FILM2 BALAI
   (kursi besar + 90 tambah 20 = 110 terbang ber-arc + kursi retak disorok
   keluar + stempel LAYAK 96), FILM3 VOTING (dua blob massal tumbuh
   elastis + suara menghitung naik 55/45 + kepala mengambang di atasnya +
   teaser stamp). Semua teks tetap dalam zona aman rev25. ---------- */
const backOut=(x,s)=>{x=clamp(x,0,1);s=(s==null)?1.9:s;const c=s+1;
  return 1+c*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const springK=(t,f,d)=>{f=f||2.2;d=d||5.2;return Math.exp(-d*t)*Math.cos(6.2832*f*t)};
const lerpK=(a,b,k)=>a+(b-a)*k;
const TAU=Math.PI*2;

/* ---------- L5: KEPALA MENGAMBANG - NOL FITUR RUPA MAKHLUK, nol
   sandaran tubuh. Aksesor di ATAS kepala (topi/papan/pennant).
   Kilau = highlight bentuk polos. ---------- */
const HEADACC={
  BEM:'<path d="M26 24 q34 -20 68 0 l-5 13 q-29 -15 -58 0 Z" fill="#FFFFFF" opacity=".9"/>',
  NAD:'<g transform="rotate(14 88 14)"><rect x="68" y="0" width="36" height="26" rx="8" fill="#EAFBF3" stroke="#2FBF8F" stroke-width="4"/><line x1="74" y1="9" x2="98" y2="9" stroke="#57D6A5" stroke-width="3"/><line x1="74" y1="16" x2="92" y2="16" stroke="#57D6A5" stroke-width="3"/></g>',
  PAKRAH:'<path d="M22 28 q38 -28 76 0 l-3 11 q-35 -21 -70 0 Z" fill="#4A3728"/>',
  DANI:'<line x1="86" y1="12" x2="86" y2="-8" stroke="#9B7BF5" stroke-width="4" stroke-linecap="round"/><circle cx="86" cy="-10" r="9" fill="#EDE9FE" stroke="#9B7BF5" stroke-width="4"/>',
  KAMU:'<path d="M32 26 q28 -30 56 0 l8 14 q-36 -20 -72 0 Z" fill="#FFC94D"/><circle cx="86" cy="8" r="5" fill="#F58A3D"/>',
  PUSAT:'<line x1="60" y1="14" x2="60" y2="-10" stroke="#8A5A28" stroke-width="5" stroke-linecap="round"/><path d="M60 -10 h22 l-7 9 7 9 h-22 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="1.5"/>'
};
function mkHead(who,size){
  const col=CAST[who].col;
  return '<div class="fe" style="width:'+size+'px;height:'+(size*1.3)+'px;">'
   +'<svg viewBox="0 -26 120 158" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<g>'
     +'<path d="M60 16 C 86 16 102 36 102 60 C 102 88 84 104 60 104 C 36 104 18 88 18 60 C 18 36 34 16 60 16 Z" fill="'+col+'" stroke="#FFFFFF" stroke-width="5"/>'
     +'<path d="M64 22 C 84 24 95 40 96 56 C 96 61 95 65 93 69 C 89 44 78 30 61 28 Z" fill="#FFFFFF" opacity=".26"/>'
     +HEADACC[who]
   +'</g></svg></div>';
}
/* pasangan makhluk: bayangan tanah + kepala mengambang */
function mkChara(who,size){
  return '<div class="hsh" style="width:'+(size*0.62)+'px;height:'+(size*0.14)+'px;"></div>'
   +mkHead(who,size);
}
/* tick satu makhluk: cx,cy = pusat kepala; hop px = tinggi melayang di
   atas titik istirahat; lean derajat; squash (sx,sy); ground y */
function tickChara(o,lt,cx,cy,groundY,opts){
  const o2=opts||{};
  const size=o2.size||112;
  const hop=o2.hop||0;
  const lean=o2.lean||0;
  const sx=o2.sx||1, sy=o2.sy||1;
  const vis=(o2.vis==null)?1:o2.vis;
  o.hd.style.opacity=vis.toFixed(3);
  o.hd.style.transform='translate('+(cx-size/2).toFixed(1)+'px,'+(cy-size*0.62).toFixed(1)
    +'px) rotate('+lean.toFixed(2)+'deg) scale('+sx.toFixed(3)+','+sy.toFixed(3)+')';
  const w=size*0.62,h=size*0.14;
  o.sh.style.opacity=(vis*(0.18-0.0018*hop)).toFixed(3);
  o.sh.style.transform='translate('+(cx-w/2).toFixed(1)+'px,'+(groundY-h/2).toFixed(1)
    +'px) scale('+clamp(1-0.012*hop,0.55,1).toFixed(3)+',1)';
}
/* hop ber-arc + squash: p progres 0..1, hops jumlah lompatan */
function hopPose(p,hops){
  const ph=p*hops;
  const arc=Math.abs(Math.sin(Math.PI*ph));
  const hop=34*arc;
  const sx=1-0.05*arc, sy=1+0.06*arc;
  const lean=7*arc;
  return {hop,arc,sx,sy,lean};
}
function el(html,extra){
  return '<div class="fe" style="'+(extra||'')+'">'+html+'</div>';
}
function mkChair(x,y,s,tint,extra){
  const sc=s||1;
  return '<div class="fe" style="width:120px;height:110px;">'
   +'<svg viewBox="0 0 120 110" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<g transform="translate('+(x-60)+','+(y-55)+') scale('+sc+')">'
     +'<circle cx="60" cy="30" r="26" fill="'+tint+'" opacity=".3"/>'
     +'<rect x="40" y="42" width="40" height="24" rx="12" fill="'+tint+'"/>'
     +'<rect x="34" y="64" width="52" height="11" rx="5.5" fill="rgba(46,58,40,.75)"/>'
     +(extra||'')
   +'</g></svg></div>';
}

/* ---------- FILM 1: LAPAK (m0) - tenda + bendera berkibar, sepuluh
   kursi masuk berbaris, BEM NAD DANI melompat masuk ber-arc, badge 180
   berdenyut dengan ledakan dot kecil. Kamera: settle dari 1.045 ke 1.0.
   Narasi gerak menjawab kalimat PUSAT: lapak dibuka, kursi ditata. ---------- */
function buildFilm1(){
  let h='<div class="cam">';
  h+=el('<svg viewBox="0 0 300 120" width="300" height="120"><ellipse cx="150" cy="60" rx="140" ry="46" fill="#FFFFFF" opacity=".5"/></svg>','width:300px;height:120px;');
  h+=el('<svg viewBox="0 0 260 100" width="260" height="100"><ellipse cx="130" cy="50" rx="120" ry="38" fill="#FFFFFF" opacity=".42"/></svg>','width:260px;height:100px;');
  /* tenda: base blob + tiang + bendera (dikibaskan lewat .flag) */
  h+=el('<svg viewBox="0 0 700 480" width="700" height="480" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M0 420 q160 -500 340 -420 q180 -80 340 420 q-340 110 -680 0 Z" fill="#2FBF8F"/>'
     +'<path d="M140 430 q-60 -360 200 -430 q-140 90 -120 430 Z" fill="#57D6A5" opacity=".5"/>'
     +'<ellipse cx="250" cy="260" rx="58" ry="70" fill="#FFFFFF" opacity=".5"/>'
     +'<ellipse cx="430" cy="280" rx="50" ry="62" fill="#FFFFFF" opacity=".4"/></svg>',
     'width:700px;height:480px;');
  h+=el('<svg viewBox="0 0 40 440" width="40" height="440"><line x1="20" y1="20" x2="20" y2="430" stroke="#1F7A5C" stroke-width="8" stroke-linecap="round"/></svg>','width:40px;height:440px;');
  h+=el('<svg viewBox="0 0 90 90" width="90" height="90" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M6 14 h58 l-18 22 18 22 h-58 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="2"/></svg>','width:90px;height:90px;');
  /* sepuluh kursi (refs per kursi) */
  for(let j=0;j<10;j++){
    h+=mkChair(0,0,1,PAL[j%5]);
  }
  /* badge 180 + ledakan dot */
  h+=el('<svg viewBox="0 0 200 200" width="200" height="200" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="100" cy="100" r="92" fill="#FFC94D"/><circle cx="100" cy="100" r="92" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".7"/>'
     +'<text x="100" y="122" text-anchor="middle" font-size="64" font-weight="800" fill="#FFFFFF">180</text></svg>',
     'width:200px;height:200px;');
  for(let j=0;j<6;j++){
    h+=el('<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="9" fill="'+PAL[j%5]+'"/></svg>','width:40px;height:40px;');
  }
  /* tiga makhluk */
  h+=mkChara('BEM',150);
  h+=mkChara('NAD',150);
  h+=mkChara('DANI',150);
  /* teks besar dunia */
  h+=el('<div style="font-size:58px;font-weight:800;color:#2E3A28;text-shadow:0 2px 0 #FFFFFF,0 0 26px rgba(255,255,255,.9);white-space:nowrap;">180 WARGA SIAP, KURSI DITATA</div>','width:1000px;text-align:center;');
  h+='</div>';
  const parts={};
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.hsh');
      const cl1=E[0],cl2=E[1],tent=E[2],pole=E[3],flag=E[4];
      const chairs=[];for(let j=0;j<10;j++)chairs.push(E[5+j]);
      const badge=E[15];const dots=[];for(let j=0;j<6;j++)dots.push(E[16+j]);
      const heads=[];
      for(let j=0;j<3;j++)heads.push({hd:E[22+j],sh:G[j]});
      const t180=E[25];
      const CX=[110,340,555,770,975];
      const CHX=[110+96*0,110+96*1,110+96*2,110+96*3,110+96*4,110+96*5,110+96*6,110+96*7,110+96*8,110+96*9];
      return function tick(lt){
        const T=lt+10.05;
        /* kamera settle + drift halus */
        const kc=eio(clamp(lt/11,0,1));
        root.querySelector('.cam').style.transform='scale('+(1.045-0.045*kc).toFixed(4)+') translateY('+(16*(1-kc)).toFixed(1)+'px)';
        /* awan drift */
        cl1.style.transform='translate('+(60+Math.sin(T*0.14)*34).toFixed(1)+'px,'+(150+Math.cos(T*0.1)*10).toFixed(1)+'px)';
        cl2.style.transform='translate('+(700+Math.sin(T*0.11+2)*30).toFixed(1)+'px,'+(210+Math.cos(T*0.09+1)*9).toFixed(1)+'px)';
        /* tenda napas + bendera kibar multi-sine (gerak sekunder) */
        const br=1+0.007*Math.sin(T*0.9);
        tent.style.transform='translate('+(190)+'px,'+(500)+'px) scale('+br.toFixed(4)+')';
        tent.style.transformOrigin='50% 100%';
        pole.style.transform='translate('+520+'px,'+(506)+'px)';
        const wv=Math.sin(T*2.7)*7+Math.sin(T*4.3)*3.5;
        flag.style.transform='translate('+(500)+'px,'+(455)+'px) rotate('+wv.toFixed(2)+'deg)';
        flag.style.transformOrigin='10% 20%';
        /* kursi masuk: jatuh ber-urutan dengan backOut + napas halus */
        for(let j=0;j<10;j++){
          const k=backOut(clamp((lt-0.35-j*0.13)/0.5,0,1));
          const yy=1050-64*(1-k)+2.5*Math.sin(T*1.25+j*0.7);
          chairs[j].style.opacity=clamp(k*1.4,0,1).toFixed(3);
          chairs[j].style.transform='translate('+CHX[j]+'px,'+yy.toFixed(1)+'px)';
        }
        /* makhluk melompat masuk ber-arc (stagger) lalu mengambang */
        const lanes=[[ -190,300,1.0,2.4,3],[ -190,470,2.4,2.4,3],[ -190,715,3.5,2.2,3]];
        const GY=1022;
        for(let j=0;j<3;j++){
          const [x0,x1,tIn,dur,hp]=lanes[j];
          const p=clamp((lt-tIn)/dur,0,1);
          const pose=hopPose(p,hp);
          const x=lerpK(x0,x1,p);
          const bob=(p>=1)?(5.5*Math.sin(T*1.35+j*1.9)+4):0;
          const cx=x, cy=GY-78-bob-pose.hop;
          tickChara(heads[j],lt,cx,cy,GY,{size:150,hop:pose.hop,lean:pose.lean,
            sx:pose.sx,sy:pose.sy});
        }
        /* badge 180: pop backOut + denyut + ledakan dot */
        const kb=backOut(clamp((lt-6.3)/0.55,0,1));
        const pulse=lt>6.9?(1+0.02*Math.sin(T*2.3)):0;
        badge.style.opacity=clamp(kb*1.6,0,1).toFixed(3);
        badge.style.transform='translate('+(742)+'px,'+(560)+'px) scale('+((0.3+0.7*kb)*(1+pulse)).toFixed(3)+')';
        for(let j=0;j<6;j++){
          const kd=eio(clamp((lt-6.35-j*0.03)/0.7,0,1));
          const ang=j/6*TAU+0.4;
          const dd=120*kd;
          dots[j].style.opacity=(kd<1?(1-kd):0).toFixed(3);
          dots[j].style.transform='translate('+(830+Math.cos(ang)*dd-20)+'px,'+(650+Math.sin(ang)*dd-20)+'px) scale('+(0.5+0.7*kd).toFixed(3)+')';
        }
        /* teks besar: muncul mengambang */
        const kt=eio(clamp((lt-1.2)/0.6,0,1));
        t180.style.opacity=kt.toFixed(3);
        t180.style.transform='translate('+(40)+'px,'+(1200+10*(1-kt)+2.5*Math.sin(T*0.8)).toFixed(1)+'px)';
      };
    }
  };
}

/* ---------- FILM 2: BALAI (m7) - kursi besar bernapas, NAD dan KAMU
   masuk dari dua sisi, lingkaran 90 / 20 terbang ber-arc dengan tanda
   tambah dan sama dengan muncul satu per satu, 110 muncul overshoot
   dengan ring denyut, empat kursi retak disorok keluar layar (rotasi +
   geser + pudar), stempel LAYAK PAKAI 96 dengan squash + wiggle.
   Kamera: push-in pelan. ---------- */
function buildFilm2(){
  let h='<div class="cam">';
  h+=el('<div style="font-size:86px;font-weight:800;color:#2E3A28;letter-spacing:4px;white-space:nowrap;">PAPAN BALAI</div>','width:1000px;text-align:center;');
  /* kursi besar: sandaran + dudukan + dua kaki terpisah (napas di sandaran) */
  h+=el('<svg viewBox="0 0 300 260" width="300" height="260" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="40" y="20" width="220" height="200" rx="86" fill="#3D8BE8"/></svg>','width:300px;height:260px;');
  h+=el('<svg viewBox="0 0 420 80" width="420" height="80"><ellipse cx="210" cy="40" rx="200" ry="56" fill="#2FBF8F"/></svg>','width:420px;height:80px;');
  h+=el('<svg viewBox="0 0 260 150" width="260" height="150" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<line x1="30" y1="10" x2="10" y2="140" stroke="#1F7A5C" stroke-width="13" stroke-linecap="round"/>'
     +'<line x1="230" y1="10" x2="250" y2="140" stroke="#1F7A5C" stroke-width="13" stroke-linecap="round"/></svg>','width:260px;height:150px;');
  /* lingkaran angka + tanda */
  h+=el('<svg viewBox="0 0 240 240" width="240" height="240" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="120" cy="120" r="108" fill="#FFFFFF" stroke="#3D8BE8" stroke-width="7"/>'
     +'<text x="120" y="142" text-anchor="middle" font-size="62" font-weight="800" fill="#2E3A28">90</text></svg>','width:240px;height:240px;');
  h+=el('<div style="font-size:56px;font-weight:800;color:rgba(46,58,40,.6);">+</div>','width:60px;text-align:center;');
  h+=el('<svg viewBox="0 0 240 240" width="240" height="240" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="120" cy="120" r="108" fill="#FFFFFF" stroke="#2FBF8F" stroke-width="7"/>'
     +'<text x="120" y="142" text-anchor="middle" font-size="62" font-weight="800" fill="#2E3A28">20</text></svg>','width:240px;height:240px;');
  h+=el('<div style="font-size:56px;font-weight:800;color:rgba(46,58,40,.6);">=</div>','width:60px;text-align:center;');
  h+=el('<svg viewBox="0 0 280 280" width="280" height="280" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<circle cx="140" cy="140" r="124" fill="#FFC94D"/>'
     +'<circle class="ring" cx="140" cy="140" r="124" fill="none" stroke="#FFC94D" stroke-width="7"/>'
     +'<text x="140" y="164" text-anchor="middle" font-size="72" font-weight="800" fill="#FFFFFF">110</text></svg>','width:280px;height:280px;');
  /* empat kursi retak (disorok keluar) */
  for(let j=0;j<4;j++){
    h+=mkChair(0,0,0.62,'#B9C4BB');
  }
  /* stempel LAYAK PAKAI 96 */
  h+=el('<svg viewBox="0 0 700 80" width="700" height="80" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="5" y="6" width="690" height="68" rx="34" fill="#FFFFFF" stroke="#F0417C" stroke-width="6"/>'
     +'<text x="350" y="51" text-anchor="middle" font-size="42" font-weight="800" fill="#F0417C">LAYAK PAKAI: 96</text></svg>',
     'width:700px;height:80px;');
  /* dua makhluk */
  h+=mkChara('NAD',132);
  h+=mkChara('KAMU',132);
  h+='</div>';
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.hsh');
      const title=E[0],back=E[1],seat=E[2],legs=E[3];
      const c90=E[4],plus=E[5],c20=E[6],eq=E[7],c110=E[8];
      const broken=[];for(let j=0;j<4;j++)broken.push(E[9+j]);
      const stamp=E[13];
      const heads=[{hd:E[14],sh:G[0]},{hd:E[15],sh:G[1]}];
      const ring=c110.querySelector('.ring');
      const BX=[205,415,585,765];
      return function tick(lt){
        const T=lt+113.15;
        const kc=eio(clamp(lt/12.6,0,1));
        root.querySelector('.cam').style.transform='scale('+(1+0.05*kc).toFixed(4)+')';
        const kt=eio(clamp((lt-0.25)/0.5,0,1));
        title.style.opacity=kt.toFixed(3);
        title.style.transform='translate('+(40)+'px,'+(236+16*(1-kt)).toFixed(1)+'px)';
        /* kursi besar bernapas */
        const bb=6*Math.sin(T*0.85);
        back.style.transform='translate('+(390)+'px,'+(415+bb*0.6).toFixed(1)+'px)';
        seat.style.transform='translate('+(330)+'px,'+(655+bb).toFixed(1)+'px)';
        legs.style.transform='translate('+(410)+'px,'+(740)+'px)';
        /* 90 terbang dari kiri ber-arc */
        const k90=eio(clamp((lt-3.1)/0.6,0,1));
        c90.style.opacity=k90.toFixed(3);
        c90.style.transform='translate('+(lerpK(-240,120,k90)).toFixed(1)+'px,'+(960-130*Math.sin(Math.PI*k90)).toFixed(1)+'px) scale('+(0.6+0.4*k90).toFixed(3)+')';
        const kp=backOut(clamp((lt-3.8)/0.4,0,1));
        plus.style.opacity=kp.toFixed(3);
        plus.style.transform='translate('+(352)+'px,'+(1058)+'px) scale('+(0.4+0.6*kp).toFixed(3)+')';
        /* 20 terbang dari bawah kanan ber-arc */
        const k20=eio(clamp((lt-4.2)/0.6,0,1));
        c20.style.opacity=k20.toFixed(3);
        c20.style.transform='translate('+(lerpK(940,420,k20)).toFixed(1)+'px,'+(lerpK(1240,960,k20)-150*Math.sin(Math.PI*k20)).toFixed(1)+'px) scale('+(0.6+0.4*k20).toFixed(3)+')';
        const ke=backOut(clamp((lt-4.9)/0.4,0,1));
        eq.style.opacity=ke.toFixed(3);
        eq.style.transform='translate('+(662)+'px,'+(1058)+'px) scale('+(0.4+0.6*ke).toFixed(3)+')';
        /* 110 muncul overshoot + ring denyut berulang */
        const k110=backOut(clamp((lt-5.4)/0.55,0,1));
        c110.style.opacity=clamp(k110*1.5,0,1).toFixed(3);
        c110.style.transform='translate('+(700)+'px,'+(940)+'px) scale('+(0.4+0.6*k110).toFixed(3)+')';
        if(lt>5.7){
          const rp=(lt-5.7)%1.7;
          ring.style.opacity=(0.75*(1-rp/1.7)).toFixed(3);
          ring.style.transform='scale('+(1+0.28*(rp/1.7)).toFixed(3)+')';
          ring.style.transformOrigin='140px 140px';
        }else{ ring.style.opacity='0'; }
        /* kursi retak disorok keluar: rotasi + geser + pudar (sortasi) */
        for(let j=0;j<4;j++){
          const kso=eio(clamp((lt-6.4-j*0.5)/0.9,0,1));
          broken[j].style.opacity=(1-kso).toFixed(3);
          broken[j].style.transform='translate('+(BX[j]+440*kso).toFixed(1)+'px,'+(900-40*Math.sin(Math.PI*kso)).toFixed(1)+'px) rotate('+(-95*kso).toFixed(1)+'deg) scale(0.62)';
        }
        /* stempel LAYAK PAKAI 96: squash + wiggle melembut */
        const ks=backOut(clamp((lt-8.8)/0.5,0,1));
        const wig=(lt>9.3&&lt<10.6)?springK(lt-9.3,3,6)*5:0;
        stamp.style.opacity=clamp(ks*1.6,0,1).toFixed(3);
        stamp.style.transform='translate('+(190)+'px,'+(1216)+'px) scale('+(1.45-0.45*ks).toFixed(3)+','+(0.7+0.3*ks).toFixed(3)+') rotate('+wig.toFixed(2)+'deg)';
        /* makhluk masuk dari dua sisi, bereaksi saat stempel */
        const react=lt>8.9?(1+0.35*Math.sin(Math.PI*clamp((lt-8.9)/0.6,0,1))):1;
        const lanes=[[ -170,168,0.9,2.0,3,1],[1250,912,1.5,2.0,3,-1]];
        const GY=1000;
        for(let j=0;j<2;j++){
          const [x0,x1,tIn,dur,hp,dir]=lanes[j];
          const p=clamp((lt-tIn)/dur,0,1);
          const pose=hopPose(p,hp);
          const x=lerpK(x0,x1,p);
          const bob=(p>=1)?(5*Math.sin(T*1.4+j*2.2)+4):0;
          const bump=(j===0&&lt>8.9)?16*Math.sin(Math.PI*clamp((lt-8.9)/0.55,0,1)):0;
          const cy=GY-74-bob-pose.hop-bump;
          tickChara(heads[j],lt,x,cy,GY,{size:132,hop:pose.hop+ (bump?bump*0.4:0),
            lean:pose.lean*dir,sx:pose.sx,sy:pose.sy*react});
        }
      };
    }
  };
}

/* ---------- FILM 3: VOTING (m20) - kepala papan jatuh backOut, dua
   blob massal tumbuh elastis, angka suara menghitung naik mulus 0 ke
   55 dan 0 ke 45, tiga kepala mengambang di atas blob masing-masing,
   pemenang berdenyut halus, teaser stamp. Kamera: pull-out pelan. ---------- */
function buildFilm3(){
  let h='<div class="cam">';
  h+=el('<svg viewBox="0 0 840 96" width="840" height="96" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="2" y="2" width="836" height="92" rx="46" fill="#F0417C"/>'
     +'<text x="420" y="62" text-anchor="middle" font-size="54" font-weight="800" fill="#FFFFFF" letter-spacing="6">VOTING KAMPUNG</text></svg>',
     'width:840px;height:96px;');
  /* blob A (55%) + angka, blob B (45%) + angka */
  h+=el('<div style="width:440px;height:330px;background:#F0417C;border-radius:48% 52% 55% 45% / 58% 46% 54% 42%;display:flex;align-items:center;justify-content:center;"><span class="va" style="font-size:112px;font-weight:800;color:#FFFFFF;">0%</span></div>','width:440px;height:330px;');
  h+=el('<div style="width:330px;height:250px;background:#3D8BE8;border-radius:52% 48% 45% 55% / 46% 58% 42% 54%;display:flex;align-items:center;justify-content:center;"><span class="vb" style="font-size:88px;font-weight:800;color:#FFFFFF;">0%</span></div>','width:330px;height:250px;');
  /* label */
  h+=el('<div style="font-size:44px;font-weight:800;color:#2E3A28;white-space:nowrap;">PERKIRAAN ASAL</div>','width:520px;text-align:center;');
  h+=el('<div style="font-size:44px;font-weight:800;color:#2E3A28;white-space:nowrap;">TAKUT CATAT</div>','width:520px;text-align:center;');
  /* tiga kepala mengambang di atas blob */
  h+=mkChara('BEM',104);
  h+=mkChara('DANI',104);
  h+=mkChara('KAMU',104);
  /* teaser stamp */
  h+=el('<svg viewBox="0 0 780 84" width="780" height="84" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="4" y="4" width="772" height="76" rx="38" fill="#FFFFFF" stroke="#FFC94D" stroke-width="6"/>'
     +'<text x="390" y="53" text-anchor="middle" font-size="38" font-weight="800" fill="#F0417C">BESOK: PAPAN HARGA LAPAK</text></svg>',
     'width:780px;height:84px;');
  /* konfeti drift */
  for(let j=0;j<8;j++){
    h+=el('<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="'+(6+j%4*2)+'" fill="'+PAL[j%5]+'" opacity=".6"/></svg>','width:40px;height:40px;');
  }
  h+='</div>';
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.hsh');
      const hdr=E[0],blobA=E[1],blobB=E[2],labA=E[3],labB=E[4];
      const heads=[{hd:E[5],sh:G[0]},{hd:E[6],sh:G[1]},{hd:E[7],sh:G[2]}];
      const stamp=E[8];
      const conf=[];for(let j=0;j<8;j++)conf.push(E[9+j]);
      const va=blobA.querySelector('.va'),vb=blobB.querySelector('.vb');
      return function tick(lt){
        const T=lt+295.45;
        const kc=eio(clamp(lt/12.9,0,1));
        root.querySelector('.cam').style.transform='scale('+(1.06-0.06*kc).toFixed(4)+')';
        /* kepala papan jatuh backOut */
        const kh=backOut(clamp((lt-0.25)/0.5,0,1));
        hdr.style.opacity=clamp(kh*1.5,0,1).toFixed(3);
        hdr.style.transform='translate('+(120)+'px,'+(170-120*(1-kh)).toFixed(1)+'px)';
        /* blob tumbuh elastis + pemenang berdenyut */
        const kA=backOut(clamp((lt-0.9)/0.9,0,1));
        const winPulse=lt>3.4?(1+0.022*Math.sin(T*1.9)):1;
        blobA.style.opacity=clamp(kA*1.4,0,1).toFixed(3);
        blobA.style.transform='translate('+(180)+'px,'+(560)+'px) scale('+((0.12+0.88*kA)*winPulse).toFixed(3)+')';
        blobA.style.transformOrigin='50% 60%';
        va.textContent=Math.round(55*eio(clamp((lt-1.05)/1.3,0,1)))+'%';
        const kB=backOut(clamp((lt-1.6)/0.9,0,1));
        blobB.style.opacity=clamp(kB*1.4,0,1).toFixed(3);
        blobB.style.transform='translate('+(590)+'px,'+(880)+'px) scale('+(0.12+0.88*kB).toFixed(3)+')';
        blobB.style.transformOrigin='50% 60%';
        vb.textContent=Math.round(45*eio(clamp((lt-1.8)/1.3,0,1)))+'%';
        /* label menggeser masuk */
        const kA2=eio(clamp((lt-2.8)/0.5,0,1));
        labA.style.opacity=kA2.toFixed(3);
        labA.style.transform='translate('+(140-40*(1-kA2))+'px,'+(1000)+'px)';
        const kB2=eio(clamp((lt-3.1)/0.5,0,1));
        labB.style.opacity=kB2.toFixed(3);
        labB.style.transform='translate('+(280-40*(1-kB2))+'px,'+(1150)+'px)';
        /* kepala mengambang: turun masuk lalu bob santai */
        const lanes=[[300,470,2.1],[505,440,2.4],[745,780,2.7]];
        for(let j=0;j<3;j++){
          const [x,y,tIn]=lanes[j];
          const p=eio(clamp((lt-tIn)/0.7,0,1));
          const bob=6*Math.sin(T*1.3+j*2.1)+4;
          const groundY=y+74;
          tickChara(heads[j],lt,x,y+40*(1-p)+bob,groundY,
            {size:132,vis:p,lean:4*Math.sin(T*0.9+j)});
        }
        /* teaser stamp */
        const ks=backOut(clamp((lt-4.8)/0.5,0,1));
        const wig=(lt>5.3&&lt<6.6)?springK(lt-5.3,3,6)*4:0;
        stamp.style.opacity=clamp(ks*1.6,0,1).toFixed(3);
        stamp.style.transform='translate('+(150)+'px,'+(1230)+'px) rotate('+wig.toFixed(2)+'deg) scale('+(1.4-0.4*ks).toFixed(3)+')';
        /* konfeti drift turun pelan (fall wrap) */
        for(let j=0;j<8;j++){
          const fy=((T*22+j*140)%1760)-40;
          conf[j].style.transform='translate('+(70+j*118+Math.sin(T*0.5+j)*24).toFixed(1)+'px,'+fy.toFixed(1)+'px) rotate('+(T*14+j*40).toFixed(1)+'deg)';
        }
      };
    }
  };
}

/* ---------- ekspor: frag_render memanggil window.FILMBUILD[k](m) untuk
   setiap momen dunia (urutan = TM.photos = m0, m7, m20) ---------- */
window.FILMBUILD=[buildFilm1,buildFilm2,buildFilm3];
