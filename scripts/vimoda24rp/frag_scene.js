/* ---------- ANIM v7 ANIME PENUH (video 24, otak/DESAIN-ANIM.md L8):
   MESIN SCENE TK CERIA - SETIAP momen suara = scene film penuh. Latar
   BGANIME flat ber-outline ala anime anak (pagi gerbang, kelas, taman
   bermain, kolam bebek, ruang makan, sore taman), pemeran blok beraksi
   (L7), properti cerita bergerak (pop/arc/slide/rise/drop + diangkut),
   shot kamera (shotCam), CAPANIME di frag_render. Hukum gestur dialog:
   pembicara beraksi selama suaranya berbunyi. ---------- */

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
function bgFlower(x,y,s,col){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<line x1="0" y1="0" x2="0" y2="-34" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/>'
   +'<circle cx="0" cy="-42" r="11" fill="'+col+'"/>'
   +'<circle cx="-12" cy="-50" r="9" fill="'+col+'"/><circle cx="12" cy="-50" r="9" fill="'+col+'"/>'
   +'<circle cx="-9" cy="-61" r="8" fill="'+col+'"/><circle cx="9" cy="-61" r="8" fill="'+col+'"/>'
   +'<circle cx="0" cy="-50" r="6.5" fill="#FFC94D"/></g>';
}
function bgTree(x,y,s,col){
  return '<g transform="translate('+x+','+y+') scale('+s+')">'
   +'<line x1="0" y1="0" x2="0" y2="-120" stroke="#7A5230" stroke-width="22" stroke-linecap="round"/>'
   +'<circle cx="0" cy="-165" r="82" fill="'+col+'"/>'
   +'<circle cx="-58" cy="-120" r="52" fill="'+col+'" opacity=".85"/>'
   +'<circle cx="58" cy="-125" r="55" fill="'+col+'" opacity=".85"/></g>';
}
const BGANIME={
  /* pagi gerbang TK: langit cerah, mentari, awan, pagar putih, bunga */
  pagi(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#DFF2FF"/>';
    s+=bgSun(170,240,76)+bgCloud(760,220,1.1)+bgCloud(430,380,0.8)+bgCloud(930,470,0.7);
    s+='<path d="M0 1000 q260 -150 520 -30 q280 -140 560 -10 L1080 1100 L0 1100 Z" fill="#A8E6A0"/>';
    s+='<path d="M0 1080 q300 -100 620 -10 q240 -80 460 10 L1080 1140 L0 1140 Z" fill="#8FD98F"/>';
    for(let i=0;i<9;i++){const fx=60+i*118, fy=1096+(i%2)*24;
      s+='<rect x="'+(fx-38)+'" y="'+fy+'" width="76" height="16" rx="8" fill="#FFFFFF" stroke="#E8E2D2" stroke-width="3"/>'
       +'<line x1="'+fx+'" y1="'+fy+'" x2="'+fx+'" y2="'+(fy-34)+'" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>';}
    s+='<rect y="1140" width="1080" height="780" fill="#BEE8B4"/>';
    s+='<rect y="1140" width="1080" height="24" fill="#A8D89C"/>';
    s+=bgFlower(120,1300,1.0,'#F0417C')+bgFlower(230,1240,0.8,'#FFC94D')+bgFlower(940,1290,1.0,'#3D8BE8')+bgFlower(1020,1220,0.8,'#F0417C');
    return s+'</svg>';},
  /* kelas TK: papan angka, jendela, rak mainan, karpet bulat, banner */
  kelas(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1920" fill="#FAECD4"/>';
    for(let i=0;i<9;i++){const px=90+i*105;
      s+='<path d="M'+px+' 150 l44 0 -22 62 Z" fill="'+PAL[i%5]+'"/>';}
    s+='<rect x="80" y="300" width="440" height="330" rx="20" fill="#2E6B4F" stroke="#FFFFFF" stroke-width="8"/>'
     +'<text x="300" y="450" text-anchor="middle" font-size="64" font-weight="800" fill="#FFFFFF" opacity=".9">1 2 3</text>'
     +'<text x="300" y="540" text-anchor="middle" font-size="58" font-weight="800" fill="#FFFFFF" opacity=".75">4 5 6</text>';
    s+='<rect x="620" y="300" width="380" height="290" rx="18" fill="#CFEFFF" stroke="#FFFFFF" stroke-width="8"/>'
     +'<line x1="810" y1="300" x2="810" y2="590" stroke="#FFFFFF" stroke-width="8"/><line x1="620" y1="445" x2="1000" y2="445" stroke="#FFFFFF" stroke-width="8"/>';
    const bl=['#F0417C','#3D8BE8','#FFC94D'];
    for(let i=0;i<3;i++){const bx=650+i*110;
      s+='<rect x="'+bx+'" y="700" width="80" height="80" rx="14" fill="'+bl[i]+'" stroke="#FFFFFF" stroke-width="5"/>';}
    s+='<rect x="620" y="790" width="380" height="22" rx="11" fill="#C98A4B" stroke="#FFFFFF" stroke-width="4"/>'
     +'<circle cx="690" cy="880" r="46" fill="#9B7BF5" stroke="#FFFFFF" stroke-width="5"/>'
     +'<path d="M646 880 q44 -40 88 0 Z" fill="#FFFFFF" opacity=".4"/>'
     +'<rect x="830" y="840" width="130" height="80" rx="12" fill="#2FBF8F" stroke="#FFFFFF" stroke-width="5"/>';
    s+='<rect y="1180" width="1080" height="740" fill="#E9D6B8"/>';
    s+='<rect y="1180" width="1080" height="22" fill="#D6BF97"/>';
    s+='<ellipse cx="540" cy="1420" rx="330" ry="90" fill="#FFE3C2" opacity=".85"/>';
    return s+'</svg>';},
  /* taman bermain: perosotan, ayunan, pohon, bunga */
  taman(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#DFF2FF"/>';
    s+=bgSun(900,250,72)+bgCloud(280,250,1.0)+bgCloud(700,420,0.8);
    s+='<path d="M0 980 q280 -150 560 -30 q260 -120 520 -10 L1080 1090 L0 1090 Z" fill="#A8E6A0"/>';
    s+='<rect y="1120" width="1080" height="800" fill="#BEE8B4"/>';
    s+='<rect y="1120" width="1080" height="24" fill="#A8D89C"/>';
    s+=bgTree(160,1120,1.0,'#2E6B4F')+bgTree(960,1100,0.85,'#3D8563');
    /* perosotan */
    s+='<g stroke="#F58A3D" stroke-width="12" stroke-linecap="round">'
     +'<line x1="620" y1="1120" x2="700" y2="760"/><line x1="800" y1="1120" x2="740" y2="760"/>'
     +'<line x1="620" y1="1120" x2="800" y2="1120"/></g>';
    s+='<path d="M700 770 q180 40 240 300 l-120 10 q-40 -220 -160 -260 Z" fill="#3D8BE8" stroke="#FFFFFF" stroke-width="6"/>';
    /* ayunan */
    s+='<g stroke="#F0417C" stroke-width="12" stroke-linecap="round">'
     +'<line x1="220" y1="1120" x2="300" y2="740"/><line x1="420" y1="1120" x2="340" y2="740"/>'
     +'<line x1="220" y1="1120" x2="420" y2="1120"/><line x1="300" y1="740" x2="340" y2="740"/></g>';
    s+='<line x1="292" y1="790" x2="288" y2="960" stroke="#8A5A28" stroke-width="7"/>'
     +'<line x1="348" y1="790" x2="352" y2="960" stroke="#8A5A28" stroke-width="7"/>'
     +'<rect x="282" y="956" width="76" height="18" rx="9" fill="#8A5A28"/>';
    s+=bgFlower(80,1300,0.9,'#F0417C')+bgFlower(180,1240,0.75,'#FFC94D')+bgFlower(560,1290,0.9,'#2FBF8F')+bgFlower(660,1230,0.75,'#F0417C');
    return s+'</svg>';},
  /* kolam bebek: kolam blob, teratai, pohon, bunga */
  kolam(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#DFF2FF"/>';
    s+=bgSun(190,250,74)+bgCloud(760,240,1.05)+bgCloud(430,420,0.8);
    s+='<path d="M0 1000 q260 -140 520 -30 q280 -130 560 -10 L1080 1090 L0 1090 Z" fill="#A8E6A0"/>';
    s+='<rect y="1120" width="1080" height="800" fill="#BEE8B4"/>';
    s+='<rect y="1120" width="1080" height="24" fill="#A8D89C"/>';
    s+=bgTree(140,1130,0.95,'#2E6B4F')+bgTree(970,1110,0.8,'#3D8563');
    s+='<path d="M180 1330 q140 -170 360 -120 q280 -60 380 90 q80 120 -60 190 q-260 110 -480 40 q-230 -60 -200 -200 Z" fill="#7EC8E8" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<ellipse cx="420" cy="1400" rx="80" ry="30" fill="#2FBF8F" opacity=".8"/>'
     +'<ellipse cx="720" cy="1470" rx="70" ry="26" fill="#2FBF8F" opacity=".7"/>'
     +'<ellipse cx="560" cy="1350" rx="55" ry="20" fill="#57D6A5" opacity=".8"/>';
    s+=bgFlower(90,1420,0.9,'#F0417C')+bgFlower(1000,1400,0.9,'#FFC94D')+bgFlower(180,1600,0.8,'#3D8BE8')+bgFlower(930,1580,0.8,'#F0417C');
    return s+'</svg>';},
  /* ruang makan TK: meja panjang, bangku kecil, rak kue, banner */
  ruangmakan(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1920" fill="#FAECD4"/>';
    for(let i=0;i<9;i++){const px=90+i*105;
      s+='<path d="M'+px+' 150 l44 0 -22 62 Z" fill="'+PAL[i%5]+'"/>';}
    s+='<rect x="90" y="330" width="400" height="300" rx="18" fill="#CFEFFF" stroke="#FFFFFF" stroke-width="8"/>'
     +'<line x1="290" y1="330" x2="290" y2="630" stroke="#FFFFFF" stroke-width="8"/><line x1="90" y1="480" x2="490" y2="480" stroke="#FFFFFF" stroke-width="8"/>';
    s+='<rect x="640" y="360" width="340" height="200" rx="16" fill="#FFFFFF" stroke="#FFC94D" stroke-width="7"/>'
     +'<text x="810" y="450" text-anchor="middle" font-size="46" font-weight="800" fill="#F0417C">KUE TK</text>'
     +'<text x="810" y="510" text-anchor="middle" font-size="30" font-weight="700" fill="rgba(46,58,40,.6)">satu untuk satu anak</text>';
    s+='<rect y="1180" width="1080" height="740" fill="#E9D6B8"/>';
    s+='<rect y="1180" width="1080" height="22" fill="#D6BF97"/>';
    s+='<rect x="120" y="900" width="840" height="150" rx="24" fill="#C98A4B" stroke="#FFFFFF" stroke-width="7"/>'
     +'<line x1="200" y1="1050" x2="200" y2="1160" stroke="#8A5A28" stroke-width="16"/>'
     +'<line x1="880" y1="1050" x2="880" y2="1160" stroke="#8A5A28" stroke-width="16"/>';
    for(let i=0;i<3;i++){const sx=300+i*240;
      s+='<rect x="'+(sx-55)+'" y="1240" width="110" height="24" rx="12" fill="#F58A3D" stroke="#FFFFFF" stroke-width="4"/>'
       +'<line x1="'+(sx-40)+'" y1="1264" x2="'+(sx-40)+'" y2="1330" stroke="#F58A3D" stroke-width="12"/>'
       +'<line x1="'+(sx+40)+'" y1="1264" x2="'+(sx+40)+'" y2="1330" stroke="#F58A3D" stroke-width="12"/>';}
    return s+'</svg>';},
  /* sore taman: langit hangat, mentari rendah, pohon, bunga */
  sore(){let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
    s+='<rect width="1080" height="1150" fill="#FFE3C2"/>';
    s+='<circle cx="760" cy="900" r="148" fill="#FFC94D" stroke="#FFFFFF" stroke-width="8"/>';
    s+=bgCloud(240,320,1.0)+bgCloud(880,480,0.8);
    s+='<path d="M0 980 q300 -170 620 -30 q260 -120 460 10 L1080 1120 L0 1120 Z" fill="#E8B26B"/>';
    s+='<path d="M0 1090 q340 -120 700 -10 q200 -80 380 20 L1080 1180 L0 1180 Z" fill="#D19A54"/>';
    s+=bgTree(210,1080,1.05,'#2E6B4F');
    s+='<rect y="1170" width="1080" height="750" fill="#C98A4B"/>';
    s+='<rect y="1170" width="1080" height="22" fill="#B3793E"/>';
    s+=bgFlower(100,1330,0.9,'#FFC94D')+bgFlower(960,1310,0.9,'#F0417C')+bgFlower(200,1560,0.8,'#FFFFFF')+bgFlower(880,1540,0.8,'#FFC94D');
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
function pPlate(){
  return '<div class="fe" style="width:130px;height:74px;"><svg viewBox="0 0 130 74" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<ellipse cx="65" cy="56" rx="60" ry="15" fill="#FFFFFF" stroke="#D8CBA8" stroke-width="4"/>'
   +'<path d="M28 52 q37 -44 74 0 Z" fill="#FFC94D" stroke="#FFFFFF" stroke-width="4"/></svg></div>';
}
function pQ(){
  return '<div class="fe" style="width:110px;height:140px;"><svg viewBox="0 0 110 140" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<text x="55" y="108" text-anchor="middle" font-size="120" font-weight="800" fill="#F0417C" stroke="#FFFFFF" stroke-width="3">?</text></svg></div>';
}
function pHand(){
  return '<div class="fe" style="width:260px;height:300px;"><svg viewBox="0 0 260 300" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<rect x="58" y="150" width="144" height="130" rx="44" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7"/>'
   +'<rect x="62" y="40" width="34" height="130" rx="17" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7"/>'
   +'<rect x="104" y="16" width="34" height="154" rx="17" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7"/>'
   +'<rect x="146" y="30" width="34" height="140" rx="17" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7"/>'
   +'<rect x="188" y="70" width="34" height="110" rx="17" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7"/>'
   +'<rect x="184" y="216" width="30" height="66" rx="15" fill="#FFD9B8" stroke="#FFFFFF" stroke-width="7" transform="rotate(14 199 216)"/>'
   +'</svg></div>';
}
function pCake(){
  return '<div class="fe" style="width:150px;height:160px;"><svg viewBox="0 0 150 160" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<path d="M40 100 L110 100 L100 152 L50 152 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="5"/>'
   +'<line x1="55" y1="104" x2="52" y2="150" stroke="#FFFFFF" stroke-width="4"/>'
   +'<line x1="75" y1="104" x2="75" y2="152" stroke="#FFFFFF" stroke-width="4"/>'
   +'<line x1="95" y1="104" x2="98" y2="150" stroke="#FFFFFF" stroke-width="4"/>'
   +'<path d="M34 100 q-8 -44 41 -44 q49 0 41 44 Z" fill="#FFC9E0" stroke="#FFFFFF" stroke-width="5"/>'
   +'<circle cx="75" cy="42" r="13" fill="#F0417C" stroke="#FFFFFF" stroke-width="4"/></svg></div>';
}
function pStar(){
  return '<div class="fe" style="width:130px;height:130px;"><svg viewBox="0 0 130 130" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
   +'<path d="M65 8 L82 48 L126 52 L93 80 L104 124 L65 100 L26 124 L37 80 L4 52 L48 48 Z" fill="#FFC94D" stroke="#FFFFFF" stroke-width="5"/></svg></div>';
}

/* ---- pabrik scene: html + mount -> tickScene per frame ---- */
function mkSceneFactory(cfg){
  return function(m){
    const GY=cfg.gY||1160;
    let back='', front='';
    const props=(cfg.props||[]).map(p=>Object.assign({fn:'pop',out:9999,wob:0},p));
    props.forEach(p=>{
      if(p.front) front+=p.html; else back+=p.html;
    });
    const cast=(cfg.cast||[]).map(c=>Object.assign({s:380,dir:1,acts:[]},c));
    let h='<div class="cam">'+ (BGANIME[cfg.bg]||BGANIME.kelas)() + back;
    cast.forEach(c=>{ h+=mkBlocky(c.who,c.s); });
    h+=front+'</div>';
    return {
      html:h,
      mount(root){
        const E=root.querySelectorAll('.cam > .fe');
        const G=root.querySelectorAll('.cam > .hsh');
        const cam=root.querySelector('.cam');
        const nb=props.filter(p=>!p.front).length;
        const backEls=[]; for(let i=0;i<nb;i++) backEls.push(E[i]);
        const castParts=[]; cast.forEach((c,j)=>castParts.push(grabBlocky(E,G,j,nb,c.s)));
        const frontEls=[]; const nF=props.length-nb;
        for(let i=0;i<nF;i++) frontEls.push(E[nb+cast.length*6+i]);
        return function tick(lt){
          const T=lt+TM.m[cfg.mi];
          shotCam(cam,lt,cfg.shots||[[0,1.05,-10,-10]]);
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
          let bi=0, fi=0;
          props.forEach(p=>{
            const el2=p.front? frontEls[fi++] : backEls[bi++];
            const k=eio(seq(lt,p.t0,p.t1));
            const ko=clamp(1-seg(lt,p.out,p.out+0.4),0,1);
            if(!el2) return;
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
            el2.style.opacity=(k<=0?0:ko).toFixed(3);
            el2.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) scale('+sc.toFixed(3)+')'+(rot?(' rotate('+rot.toFixed(2)+'deg)'):'');
          });
        };
      }
    };
  };
}
/* rakit 18 scene: film penuh m0/m7/m13 (frag_film) + scene anime baru */
window.SCENEBUILD=[];
SCENEBUILD[0]=window.FILMBUILD[0];
SCENEBUILD[7]=window.FILMBUILD[1];
SCENEBUILD[13]=window.FILMBUILD[2];
