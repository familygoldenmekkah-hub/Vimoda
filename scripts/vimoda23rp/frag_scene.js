/* ---------- ANIM v7 ANIME PENUH (rev28, otak/DESAIN-ANIM.md L8):
   "rombak total - full gaya animasi Doraemon, tidak gaya pesan lagi".
   MESIN SCENE: SETIAP momen suara = scene film penuh. Latar BGANIME flat
   ber-outline ala anime (kampung pagi, toko sembako, balai dalam, bukit
   sore, malam bulan, lapak siang), pemeran blok mkBlocky beraksi (L7),
   properti cerita bergerak (pop/arc/slide/rise/drop + ikut diangkut),
   shot kamera (shotCam), CAPANIME di luar mesin (frag_render).
   Hukum gestur dialog: pembicara beraksi selama suaranya berbunyi. ---------- */

/* ---- BGANIME: enam latar anime full-bleed 1080x1920 (SVG, nol raster) ---- */
function bgCloud(x,y,s){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<ellipse cx="0" cy="0" rx="95" ry="40" fill="#FFFFFF" stroke="#E8E2D2" stroke-width="4"/>'
   +'<circle cx="-45" cy="-16" r="30" fill="#FFFFFF" stroke="#E8E2D2" stroke-width="4"/>'
   +'<circle cx="30" cy="-20" r="38" fill="#FFFFFF" stroke="#E8E2D2" stroke-width="4"/>'
   +'<rect x="-95" y="-4" width="190" height="42" rx="21" fill="#FFFFFF"/></g>';
}
function bgSun(x,y,r){
  let s='<g transform="translate('+x+','+y+')"><circle r="'+r+'" fill="#FFD43B" stroke="#FFFFFF" stroke-width="6"/>';
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;
    s+='<line x1="'+(Math.cos(a)*(r+14)).toFixed(0)+'" y1="'+(Math.sin(a)*(r+14)).toFixed(0)+'" x2="'+(Math.cos(a)*(r+34)).toFixed(0)+'" y2="'+(Math.sin(a)*(r+34)).toFixed(0)+'" stroke="#FFD43B" stroke-width="7" stroke-linecap="round"/>';}
  return s+'</g>';
}
function bgHouse(x,y,s,wall,roof,lit){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<rect x="-78" y="-60" width="156" height="118" rx="10" fill="'+wall+'" stroke="#FFFFFF" stroke-width="5"/>'
   +'<path d="M-96 -60 L0 -158 L96 -60 Z" fill="'+roof+'" stroke="#FFFFFF" stroke-width="5"/>'
   +'<rect x="-22" y="-10" width="44" height="68" rx="8" fill="'+(lit?'#FFD43B':'#C9A36B')+'"/>'
   +'<rect x="-62" y="-34" width="30" height="30" rx="6" fill="'+(lit?'#FFD43B':'#CFEFFF')+'" stroke="#FFFFFF" stroke-width="3"/></g>';
}
const BGANIME={
  /* kampung pagi: langit cerah, mentari berjari, awan, bukit, rumah, jalan */
  kampung(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1100" fill="#DFF2FF"/>';
    s+=bgSun(170,240,78)+bgCloud(760,220,1.1)+bgCloud(420,380,0.8)+bgCloud(930,430,0.7);
    s+='<path d="M0 1010 q220 -150 480 -40 q260 -180 600 -20 L1080 1100 L0 1100 Z" fill="#A8E6A0"/>';
    s+='<path d="M0 1090 q300 -110 620 -10 q240 -90 460 10 L1080 1160 L0 1160 Z" fill="#8FD98F"/>';
    s+=bgHouse(240,1020,1.05,'#FFF6E8','#F58A3D',false)+bgHouse(560,1000,0.9,'#FFF1DC','#F0417C',false)+bgHouse(880,1030,1.0,'#FDF3E3','#2FBF8F',false);
    s+='<rect y="1140" width="1080" height="780" fill="#F2E6C9"/>';
    s+='<rect y="1140" width="1080" height="26" fill="#E3D2A8"/>';
    s+='<ellipse cx="540" cy="1500" rx="300" ry="60" fill="#EADCB9" opacity=".7"/>';
    return s+'</svg>';},
  /* toko sembako: dinding, jendela, dua rak berisi toples-kotak, konter */
  toko(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1920" fill="#F7E8D0"/>';
    s+='<rect x="70" y="240" width="380" height="300" rx="18" fill="#CFEFFF" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<line x1="260" y1="240" x2="260" y2="540" stroke="#FFFFFF" stroke-width="8"/><line x1="70" y1="390" x2="450" y2="390" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<rect x="640" y="220" width="360" height="96" rx="48" fill="#2FBF8F" stroke="#FFFFFF" stroke-width="6"/>';
    s+='<text x="820" y="284" text-anchor="middle" font-size="44" font-weight="800" fill="#FFFFFF">TOKO PAK RAH</text>';
    const jar=['#F58A3D','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5','#F0417C'];
    for(let r2=0;r2<2;r2++){
      const ry=520+r2*330;
      s+='<rect x="540" y="'+ry+'" width="480" height="26" rx="13" fill="#C98A4B" stroke="#FFFFFF" stroke-width="4"/>';
      for(let i2=0;i2<4;i2++){
        const jx=580+i2*118, jh=110+(i2%2)*40;
        s+='<rect x="'+jx+'" y="'+(ry-jh)+'" width="86" height="'+jh+'" rx="14" fill="'+jar[(i2+r2*3)%6]+'" stroke="#FFFFFF" stroke-width="5"/>';
        s+='<rect x="'+(jx+10)+'" y="'+(ry-jh-16)+'" width="66" height="20" rx="9" fill="#FFFFFF" stroke="#C98A4B" stroke-width="3"/>';
      }
    }
    s+='<rect y="1180" width="1080" height="740" fill="#E9D6B8"/>';
    s+='<rect y="1180" width="1080" height="24" fill="#D6BF97"/>';
    s+='<rect x="80" y="1260" width="920" height="180" rx="20" fill="#C98A4B" stroke="#FFFFFF" stroke-width="6"/>';
    return s+'</svg>';},
  /* balai dalam: dinding, bendera segitiga, jendela, lantai, kursi besar */
  balai(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1920" fill="#EFE7D8"/>';
    for(let i=0;i<9;i++){const px=90+i*105;
      s+='<path d="M'+px+' 170 l44 0 -22 66 Z" fill="'+PAL[i%5]+'"/>';}
    s+='<rect x="600" y="330" width="380" height="290" rx="18" fill="#CFEFFF" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<line x1="790" y1="330" x2="790" y2="620" stroke="#FFFFFF" stroke-width="8"/><line x1="600" y1="475" x2="980" y2="475" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<rect x="300" y="760" width="480" height="260" rx="86" fill="#3D8BE8" opacity=".28"/>';
    s+='<rect y="1160" width="1080" height="760" fill="#E3D5BC"/>';
    s+='<rect y="1160" width="1080" height="22" fill="#D2C1A2"/>';
    return s+'</svg>';},
  /* bukit sore: langit hangat, mentari rendah, bukit berlapis, pohon */
  bukit(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#FFE3C2"/>';
    s+='<circle cx="760" cy="900" r="150" fill="#FFC94D" stroke="#FFFFFF" stroke-width="8"/>';
    s+=bgCloud(240,320,1.0)+bgCloud(880,480,0.8);
    s+='<path d="M0 980 q300 -170 620 -30 q260 -120 460 10 L1080 1120 L0 1120 Z" fill="#E8B26B"/>';
    s+='<path d="M0 1090 q340 -120 700 -10 q200 -80 380 20 L1080 1180 L0 1180 Z" fill="#D19A54"/>';
    s+='<line x1="220" y1="1010" x2="220" y2="800" stroke="#7A5230" stroke-width="26" stroke-linecap="round"/>';
    s+='<circle cx="220" cy="760" r="105" fill="#2E6B4F"/><circle cx="150" cy="820" r="70" fill="#3D8563"/><circle cx="295" cy="825" r="72" fill="#3D8563"/>';
    s+='<rect y="1170" width="1080" height="750" fill="#C98A4B"/>';
    s+='<rect y="1170" width="1080" height="22" fill="#B3793E"/>';
    return s+'</svg>';},
  /* malam bulan: langit biru tua, bulan + pendar, bintang, rumah berlampu */
  malam(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1920" fill="#2C3E6B"/>';
    s+='<circle cx="800" cy="330" r="190" fill="#FFF3C9" opacity=".18"/><circle cx="800" cy="330" r="120" fill="#FFF3C9"/>';
    for(let i=0;i<26;i++){const sx=(i*137)%1020+30, sy=(i*211)%760+60;
      s+='<circle cx="'+sx+'" cy="'+sy+'" r="'+(3+(i%3)*2)+'" fill="#FFF3C9" opacity=".8"/>';}
    s+=bgHouse(220,1080,1.1,'#4A5578','#39415E',true)+bgHouse(620,1060,0.95,'#525D80','#39415E',true)+bgHouse(920,1090,0.9,'#4A5578','#39415E',false);
    s+='<rect y="1160" width="1080" height="760" fill="#3A4468"/>';
    s+='<rect y="1160" width="1080" height="20" fill="#2F3856"/>';
    for(let i=0;i<7;i++){s+='<circle cx="'+(120+i*140)+'" cy="'+(1260+(i%3)*160)+'" r="8" fill="#FFD43B" opacity=".6"/>';}
    return s+'</svg>';},
  /* lapak siang: tenda blob + bendera + barisan tanah (dunia m0) */
  lapak(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#DFF2FF"/>';
    s+=bgSun(890,240,70)+bgCloud(300,260,0.9)+bgCloud(820,470,0.7);
    s+='<rect y="1100" width="1080" height="820" fill="#BEE8B4"/>';
    s+='<rect y="1100" width="1080" height="24" fill="#A8D89C"/>';
    s+='<path d="M330 1080 q170 -420 290 -360 q160 -70 290 360 q-290 95 -580 0 Z" fill="#2FBF8F"/>';
    s+='<path d="M430 1085 q-50 -320 190 -380 q-120 80 -100 380 Z" fill="#57D6A5" opacity=".5"/>';
    s+='<ellipse cx="480" cy="930" rx="48" ry="58" fill="#FFFFFF" opacity=".5"/><ellipse cx="640" cy="945" rx="42" ry="52" fill="#FFFFFF" opacity=".4"/>';
    s+='<line x1="620" y1="620" x2="620" y2="970" stroke="#1F7A5C" stroke-width="8" stroke-linecap="round"/>';
    s+='<path d="M620 620 h52 l-16 20 16 20 h-52 Z" fill="#FFC94D" stroke="#4A3728" stroke-width="2"/>';
    return s+'</svg>';}
};

/* ---- pembuat properti (SVG kecil; posisi dikendalikan tickScene) ---- */
function pNum(txt,col,r,fs){
  fs=fs||60;
  return '<div class="fe" style="width:'+(r*2)+'px;height:'+(r*2)+'px;"><svg viewBox="0 0 '+r*2+' '+r*2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<circle cx="'+r+'" cy="'+r+'" r="'+(r-6)+'" fill="#FFFFFF" stroke="'+col+'" stroke-width="8"/>'
   +'<text x="'+r+'" y="'+(r+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#2E3A28">'+txt+'</text></svg></div>';
}
function pSolid(txt,col,r,fs){
  fs=fs||62;
  return '<div class="fe" style="width:'+(r*2)+'px;height:'+(r*2)+'px;"><svg viewBox="0 0 '+r*2+' '+r*2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<circle cx="'+r+'" cy="'+r+'" r="'+(r-6)+'" fill="'+col+'" stroke="#FFFFFF" stroke-width="7"/>'
   +'<text x="'+r+'" y="'+(r+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#FFFFFF">'+txt+'</text></svg></div>';
}
function pBoard(txt,w,col,fs){
  fs=fs||40;
  const h2=fs+56;
  return '<div class="fe" style="width:'+w+'px;height:'+h2+'px;"><svg viewBox="0 0 '+w+' '+h2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<rect x="5" y="5" width="'+(w-10)+'" height="'+(h2-10)+'" rx="26" fill="#FFFFFF" stroke="'+col+'" stroke-width="7"/>'
   +'<text x="'+(w/2)+'" y="'+(h2/2+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#2E3A28">'+txt+'</text></svg></div>';
}
function pStamp(txt,col,fs){
  fs=fs||38;
  const w=Math.max(420,txt.length*fs*0.62+120), h2=fs+50;
  return '<div class="fe" style="width:'+w+'px;height:'+h2+'px;"><svg viewBox="0 0 '+w+' '+h2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<rect x="5" y="5" width="'+(w-10)+'" height="'+(h2-10)+'" rx="'+(h2/2-5)+'" fill="'+col+'"/>'
   +'<text x="'+(w/2)+'" y="'+(h2/2+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#FFFFFF">'+txt+'</text></svg></div>';
}
function pBox(lab){
  return '<div class="fe" style="width:150px;height:130px;"><svg viewBox="0 0 150 130" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<rect x="8" y="14" width="134" height="106" rx="14" fill="#E8B26B" stroke="#FFFFFF" stroke-width="6"/>'
   +'<line x1="8" y1="52" x2="142" y2="52" stroke="#FFFFFF" stroke-width="5"/>'
   +'<text x="75" y="96" text-anchor="middle" font-size="34" font-weight="800" fill="#FFFFFF">'+lab+'</text></svg></div>';
}
function pPlate(){
  return '<div class="fe" style="width:130px;height:74px;"><svg viewBox="0 0 130 74" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<ellipse cx="65" cy="56" rx="60" ry="15" fill="#FFFFFF" stroke="#D8CBA8" stroke-width="4"/>'
   +'<path d="M28 52 q37 -44 74 0 Z" fill="#FFC94D" stroke="#FFFFFF" stroke-width="4"/></svg></div>';
}
function pQ(){
  return '<div class="fe" style="width:110px;height:140px;"><svg viewBox="0 0 110 140" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<text x="55" y="108" text-anchor="middle" font-size="120" font-weight="800" fill="#F0417C" stroke="#FFFFFF" stroke-width="3">?</text></svg></div>';
}
function pFeed(top,bot,col){
  return '<div class="fe" style="width:560px;height:300px;"><svg viewBox="0 0 560 300" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<rect x="6" y="6" width="548" height="288" rx="30" fill="#FFFFFF" stroke="'+col+'" stroke-width="8"/>'
   +'<circle cx="72" cy="86" r="38" fill="'+col+'"/>'
   +'<rect x="130" y="56" width="330" height="26" rx="13" fill="#E3D5BC"/><rect x="130" y="96" width="240" height="22" rx="11" fill="#EDE2CC"/>'
   +'<text x="280" y="196" text-anchor="middle" font-size="72" font-weight="800" fill="'+col+'">'+top+'</text>'
   +'<text x="280" y="252" text-anchor="middle" font-size="34" font-weight="700" fill="rgba(46,58,40,.65)">'+bot+'</text></svg></div>';
}
function pTape(lab){
  return '<div class="fe" style="width:760px;height:120px;"><svg viewBox="0 0 760 120" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<line x1="20" y1="70" x2="740" y2="70" stroke="#F0417C" stroke-width="10" stroke-dasharray="26 16" stroke-linecap="round"/>'
   +'<circle cx="20" cy="70" r="18" fill="#F0417C"/><circle cx="740" cy="70" r="18" fill="#F0417C"/>'
   +'<rect x="290" y="16" width="180" height="66" rx="33" fill="#FFFFFF" stroke="#F0417C" stroke-width="6"/>'
   +'<text x="380" y="60" text-anchor="middle" font-size="40" font-weight="800" fill="#F0417C">'+lab+'</text></svg></div>';
}
function pMoonStick(txt,col){
  return '<div class="fe" style="width:150px;height:190px;"><svg viewBox="0 0 150 190" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<circle cx="75" cy="64" r="56" fill="'+col+'" stroke="#FFFFFF" stroke-width="6"/>'
   +'<text x="75" y="80" text-anchor="middle" font-size="42" font-weight="800" fill="#FFFFFF">'+txt+'</text>'
   +'<line x1="75" y1="120" x2="75" y2="182" stroke="'+col+'" stroke-width="9" stroke-linecap="round"/></svg></div>';
}

/* ---- pabrik scene: html + mount -> tickScene per frame ---- */
function mkSceneFactory(cfg){
  return function(m){
    const GY=cfg.gY||1160;
    let back='', front='';
    const props=(cfg.props||[]).map(p=>Object.assign({fn:'pop',out:9999,wob:0},p));
    props.forEach(p=>{
      const seg2=(p.front?front:back);
      if(seg2===back) back+=p.html; else front+=p.html;
    });
    const cast=(cfg.cast||[]).map(c=>Object.assign({s:400,dir:1,acts:[]},c));
    let h='<div class="cam">'+ (BGANIME[cfg.bg]||BGANIME.kampung)() + back;
    cast.forEach(c=>{ h+=mkBlocky(c.who,c.s); });
    h+=front+'</div>';
    return {
      html:h,
      mount(root){
        const E=root.querySelectorAll('.cam > .fe');
        const G=root.querySelectorAll('.cam > .hsh');
        const cam=root.querySelector('.cam');
        const nb=back? props.filter(p=>!p.front).length : 0;
        const backEls=[]; for(let i=0;i<nb;i++) backEls.push(E[i]);
        const castParts=[]; cast.forEach((c,j)=>castParts.push(grabBlocky(E,G,j,nb,c.s)));
        const frontEls=[]; const nF=props.length-nb;
        for(let i=0;i<nF;i++) frontEls.push(E[nb+cast.length*6+i]);
        return function tick(lt){
          const T=lt+TM.m[cfg.mi];
          shotCam(cam,lt,cfg.shots||[[0,1.05,-10,-10]]);
          /* pemeran: jalan ke posisi, lalu aksi per jadwal (L8: pembicara
             beraksi, lawan bereaksi) */
          const stArr=[];
          cast.forEach((c,j)=>{
            const parts=castParts[j];
            let st={x:c.x0,gY:GY,dir:c.dir,phase:(lt-c.t0)*9,walking:false,
              mode:'idle',hop:0,crouch:0,vis:(lt>=c.t0)?1:0,tossK:0,pointDir:1};
            if(lt>=c.t0&&lt<c.t1){
              st.x=lerpK(c.x0,c.x1,seq(lt,c.t0,c.t1)); st.walking=(c.x0!==c.x1);
            }else if(lt>=c.t1){ st.x=c.x1; }
            c.acts.forEach(a=>{
              if(lt>=a[0]&&lt<a[1]){
                st.mode=a[2];
                if(a[2]==='point'){st.pointDir=a[3]||1;}
                if(a[2]==='toss'){st.tossK=eio(seq(lt,a[0],a[0]+0.35));}
                if(a[2]==='up'||a[2]==='wave'){
                  st.hop=(a[3]||0)*Math.abs(Math.sin(Math.PI*((lt-a[0])/(a[1]-a[0])*2%1)));
                }
              }
            });
            stArr.push(st);
            tickBlocky(parts,T,st);
          });
          /* properti: masuk sesuai fn, keluar memudar, ikut diangkut bila
             ada follow (mengikuti kepala pemeran - hukum angkut L7) */
          let bi=0, fi=0;
          props.forEach(p=>{
            const el=p.front? frontEls[fi++] : backEls[bi++];
            const k=eio(seq(lt,p.t0,p.t1));
            const ko=clamp(1-seg(lt,p.out,p.out+0.4),0,1);
            if(!el) return;
            let x=p.x, y=p.y, sc=1, rot=0;
            if(p.fn==='arc'){ x=lerpK(p.x0,p.x,k); y=lerpK(p.y0,p.y,k)-(p.lift||150)*Math.sin(Math.PI*k); sc=0.5+0.5*k; }
            else if(p.fn==='slide'){ x=lerpK(p.x0,p.x,k); y=p.y; }
            else if(p.fn==='rise'){ y=p.y+(1-k)*120; sc=0.6+0.4*k; }
            else if(p.fn==='drop'){ y=p.y-(1-k)*150; sc=0.6+0.4*k; }
            else { sc=0.3+0.7*backOut(k); }
            if(k>=1&&p.wob) sc*=1+p.wob*Math.sin(T*2.3+p.x);
            if(p.follow!=null){
              const c=cast[p.follow], st=stArr[p.follow];
              const ht=GY-(82+68+18+48)*(c.s/210);
              x=st.x+(p.ox||0); y=ht+(p.oy||-70); rot=4*Math.sin(T*2.1);
            }
            el.style.opacity=(k<=0?0:ko).toFixed(3);
            el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+sc.toFixed(3)+')'+(rot?(' rotate('+rot.toFixed(2)+'deg)'):'');
          });
        };
      }
    };
  };
}
/* rakit 24 scene: film penuh m0/m7/m20 (frag_film) + scene anime baru */
window.SCENEBUILD=[];
SCENEBUILD[0]=window.FILMBUILD[0];
SCENEBUILD[7]=window.FILMBUILD[1];
SCENEBUILD[20]=window.FILMBUILD[2];
