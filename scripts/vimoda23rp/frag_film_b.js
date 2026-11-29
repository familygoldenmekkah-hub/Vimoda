/* ---------- ANIM v6 BLOCKY - FILM 2 dan FILM 3 (lanjutan frag_film.js,
   lihat hukum L5/L6/L7 di kepala frag_film.js). ---------- */

/* ---------- FILM 2: BALAI (m7). SERIAL: S1 wide NAD dan KAMU berjalan
   masuk dari dua sisi; S2 medium NAD menunjuk 90 / 20 / 110 saat angka
   terbang ber-arc; S3 medium KAMU berjalan menyusuri kursi retak dan
   MEMBUANGNYA SATU-SATU dengan ayunan lengan; S4 close NAD mengangkat
   lengan dan stempel LAYAK 96 diceletukkan, keduanya sorak. ---------- */
function buildFilm2(){
  let h='<div class="cam">';
  h+=el('<div style="font-size:86px;font-weight:800;color:#2E3A28;letter-spacing:4px;white-space:nowrap;">PAPAN BALAI</div>','width:1000px;text-align:center;');
  h+=el('<svg viewBox="0 0 300 260" width="300" height="260" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="40" y="20" width="220" height="200" rx="86" fill="#3D8BE8"/></svg>','width:300px;height:260px;');
  h+=el('<svg viewBox="0 0 420 80" width="420" height="80"><ellipse cx="210" cy="40" rx="200" ry="56" fill="#2FBF8F"/></svg>','width:420px;height:80px;');
  h+=el('<svg viewBox="0 0 260 150" width="260" height="150" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<line x1="30" y1="10" x2="10" y2="140" stroke="#1F7A5C" stroke-width="13" stroke-linecap="round"/>'
     +'<line x1="230" y1="10" x2="250" y2="140" stroke="#1F7A5C" stroke-width="13" stroke-linecap="round"/></svg>','width:260px;height:150px;');
  /* dua makhluk blok (belakang properti angka) */
  h+=mkBlocky('NAD',400)+mkBlocky('KAMU',400);
  /* angka + tanda */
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
  /* empat kursi retak (dibuang KAMU) */
  for(let j=0;j<4;j++)h+=mkChair(0,0,0.9,'#B9C4BB');
  /* stempel */
  h+=el('<svg viewBox="0 0 700 80" width="700" height="80" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="5" y="6" width="690" height="68" rx="34" fill="#FFFFFF" stroke="#F0417C" stroke-width="6"/>'
     +'<text x="350" y="51" text-anchor="middle" font-size="42" font-weight="800" fill="#F0417C">LAYAK PAKAI: 96</text></svg>',
     'width:700px;height:80px;');
  h+='</div>';
  const SHOTS=[[0,1.05,-25,-12],[3.6,1.16,-70,-30],[7.7,1.12,-205,-42],[10.7,1.18,-85,-55]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const title=E[0],back=E[1],seat=E[2],legs=E[3];
      const NAD=grabBlocky(E,G,0,4,400), KAMU=grabBlocky(E,G,1,4,400);
      const c90=E[16],plus=E[17],c20=E[18],eq=E[19],c110=E[20];
      const broken=[];for(let j=0;j<4;j++)broken.push(E[21+j]);
      const stamp=E[25];
      const ring=c110.querySelector('.ring');
      const BX=[765,585,415,205];
      const TOSS=[8.0,8.6,9.2,9.8];
      const POINT=[[3.2,3.9],[4.3,5.0],[5.5,6.2]];
      return function tick(lt){
        const T=lt+113.15;
        shotCam(cam,lt,SHOTS);
        const kt=eio(seq(lt,0.25,0.75));
        const tOut=clamp(1-(lt-7.0)/0.4,0,1);
        title.style.opacity=(kt*tOut).toFixed(3);
        title.style.transform='translate(40px,'+(236+16*(1-kt)).toFixed(1)+'px)';
        const bb=6*Math.sin(T*0.85);
        back.style.transform='translate(390px,'+(415+bb*0.6).toFixed(1)+'px)';
        seat.style.transform='translate(330px,'+(655+bb).toFixed(1)+'px)';
        legs.style.transform='translate(410px,740px)';
        /* NAD: jalan masuk kiri, menunjuk angka, sorak di stempel */
        {
          let st={x:-210,gY:GY6,dir:1,phase:(lt-0.7)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=0.7)?1:0};
          if(lt>=0.7&&lt<2.7){st.x=lerpK(-210,150,seq(lt,0.7,2.7));st.walking=true;}
          else if(lt>=2.7&&lt<10.9){
            st.x=150;
            for(const pw of POINT){ if(lt>=pw[0]&&lt<pw[1]){st.mode='point';st.pointDir=1;} }
          }else if(lt>=10.9){
            st.x=150;st.mode='up';
            st.hop=24*Math.abs(Math.sin(Math.PI*((lt-11.2)/0.5%1)));
          }
          tickBlocky(NAD,T,st);
        }
        /* KAMU: jalan masuk kanan, lalu menyusuri kursi retak dan
           membuangnya satu per satu dengan ayunan lengan */
        {
          let st={x:1290,gY:GY6,dir:-1,phase:(lt-1.3)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=1.3)?1:0,tossK:0};
          if(lt>=1.3&&lt<3.3){st.x=lerpK(1290,900,seq(lt,1.3,3.3));st.walking=true;}
          else if(lt>=3.3&&lt<6.8){st.x=900;}
          else if(lt>=6.8&&lt<10.35){
            st.x=lerpK(900,160,seq(lt,6.8,10.35));st.walking=true;
            for(let j=0;j<4;j++){
              if(lt>=TOSS[j]-0.18&&lt<TOSS[j]+0.35){
                st.mode='toss';st.tossK=eio(seq(lt,TOSS[j]-0.18,TOSS[j]+0.17));
              }
            }
          }else if(lt>=10.35){
            st.x=160;st.mode='up';
            st.hop=24*Math.abs(Math.sin(Math.PI*((lt-11.3)/0.5%1)));
          }
          tickBlocky(KAMU,T,st);
        }
        /* angka terbang ber-arc + ring denyut (tetap hukum L6) */
        const k90=eio(seq(lt,3.1,3.7));
        c90.style.opacity=k90.toFixed(3);
        c90.style.transform='translate('+lerpK(-240,120,k90).toFixed(1)+'px,'+(960-130*Math.sin(Math.PI*k90)).toFixed(1)+'px) scale('+(0.6+0.4*k90).toFixed(3)+')';
        const kp=backOut(seq(lt,3.8,4.2));
        plus.style.opacity=kp.toFixed(3);
        plus.style.transform='translate(352px,1058px) scale('+(0.4+0.6*kp).toFixed(3)+')';
        const k20=eio(seq(lt,4.2,4.8));
        c20.style.opacity=k20.toFixed(3);
        c20.style.transform='translate('+lerpK(940,420,k20).toFixed(1)+'px,'+(lerpK(1240,960,k20)-150*Math.sin(Math.PI*k20)).toFixed(1)+'px) scale('+(0.6+0.4*k20).toFixed(3)+')';
        const ke=backOut(seq(lt,4.9,5.3));
        eq.style.opacity=ke.toFixed(3);
        eq.style.transform='translate(662px,1058px) scale('+(0.4+0.6*ke).toFixed(3)+')';
        const k110=backOut(seq(lt,5.4,5.95));
        c110.style.opacity=clamp(k110*1.5,0,1).toFixed(3);
        c110.style.transform='translate(700px,940px) scale('+(0.4+0.6*k110).toFixed(3)+')';
        if(lt>5.7){
          const rp=(lt-5.7)%1.7;
          ring.style.opacity=(0.75*(1-rp/1.7)).toFixed(3);
          ring.style.transform='scale('+(1+0.28*(rp/1.7)).toFixed(3)+')';
          ring.style.transformOrigin='140px 140px';
        }else{ring.style.opacity='0';}
        /* kursi retak dibuang: melesat ke kanan sambil berputar */
        for(let j=0;j<4;j++){
          const kso=eio(seq(lt,TOSS[j],TOSS[j]+0.75));
          broken[j].style.opacity=(kso<=0?0:1-kso).toFixed(3);
          broken[j].style.transform='translate('+(BX[j]+440*kso).toFixed(1)+'px,'+(900-150*Math.sin(Math.PI*kso)).toFixed(1)+'px) rotate('+(-95*kso).toFixed(1)+'deg) scale(0.62)';
        }
        /* stempel diceletukkan: squash + wiggle melembut */
        const ks=backOut(seq(lt,10.9,11.4));
        const wig=(lt>11.4&&lt<12.7)?springK(lt-11.4,3,6)*5:0;
        stamp.style.opacity=clamp(ks*1.6,0,1).toFixed(3);
        stamp.style.transform='translate(190px,1216px) scale('+(1.45-0.45*ks).toFixed(3)+','+(0.7+0.3*ks).toFixed(3)+') rotate('+wig.toFixed(2)+'deg)';
      };
    }
  };
}

/* ---------- FILM 3: VOTING (m20). SERIAL: S1 wide papan jatuh + blob
   tumbuh elastis, suara menghitung naik; S2 medium tiga makhluk berjalan
   masuk ke sisi blob masing-masing lalu MENGANGKAT Lengan (gestur vote);
   S3 wide pemenang berdenyut, sorak lompat, teaser stamp. ---------- */
function buildFilm3(){
  let h='<div class="cam">';
  h+=el('<svg viewBox="0 0 840 96" width="840" height="96" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="2" y="2" width="836" height="92" rx="46" fill="#F0417C"/>'
     +'<text x="420" y="62" text-anchor="middle" font-size="54" font-weight="800" fill="#FFFFFF" letter-spacing="6">VOTING KAMPUNG</text></svg>',
     'width:840px;height:96px;');
  h+=el('<div style="width:440px;height:330px;background:#F0417C;border-radius:48% 52% 55% 45% / 58% 46% 54% 42%;display:flex;align-items:center;justify-content:center;"><span class="va" style="font-size:112px;font-weight:800;color:#FFFFFF;">0%</span></div>','width:440px;height:330px;');
  h+=el('<div style="width:330px;height:250px;background:#3D8BE8;border-radius:52% 48% 45% 55% / 46% 58% 42% 54%;display:flex;align-items:center;justify-content:center;"><span class="vb" style="font-size:88px;font-weight:800;color:#FFFFFF;">0%</span></div>','width:330px;height:250px;');
  /* tiga makhluk blok */
  h+=mkBlocky('BEM',400)+mkBlocky('DANI',400)+mkBlocky('KAMU',400);
  h+=el('<div style="font-size:44px;font-weight:800;color:#2E3A28;white-space:nowrap;">PERKIRAAN ASAL</div>','width:520px;text-align:center;');
  h+=el('<div style="font-size:44px;font-weight:800;color:#2E3A28;white-space:nowrap;">TAKUT CATAT</div>','width:520px;text-align:center;');
  h+=el('<svg viewBox="0 0 780 84" width="780" height="84" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="4" y="4" width="772" height="76" rx="38" fill="#FFFFFF" stroke="#FFC94D" stroke-width="6"/>'
     +'<text x="390" y="53" text-anchor="middle" font-size="38" font-weight="800" fill="#F0417C">BESOK: PAPAN HARGA LAPAK</text></svg>',
     'width:780px;height:84px;');
  for(let j=0;j<8;j++)h+=el('<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="'+(6+j%4*2)+'" fill="'+PAL[j%5]+'" opacity=".6"/></svg>','width:40px;height:40px;');
  h+='</div>';
  const SHOTS=[[0,1.07,-28,-4],[3.2,1.15,-62,85],[7.4,1.0,-6,-5]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const hdr=E[0],blobA=E[1],blobB=E[2];
      const BEM=grabBlocky(E,G,0,3,400), DANI=grabBlocky(E,G,1,3,400), KAMU=grabBlocky(E,G,2,3,400);
      const labA=E[21],labB=E[22],stamp=E[23];
      const conf=[];for(let j=0;j<8;j++)conf.push(E[24+j]);
      const va=blobA.querySelector('.va'),vb=blobB.querySelector('.vb');
      const WALK=[[3.4,5.1,-200,250,0],[3.9,5.6,-200,470,1],[4.3,6.0,1290,810,2]];
      return function tick(lt){
        const T=lt+295.45;
        shotCam(cam,lt,SHOTS);
        const kh=backOut(seq(lt,0.25,0.75));
        hdr.style.opacity=clamp(kh*1.5,0,1).toFixed(3);
        hdr.style.transform='translate(120px,'+(170-120*(1-kh)).toFixed(1)+'px)';
        const kA=backOut(seq(lt,0.9,1.8));
        const winPulse=lt>3.4?(1+0.022*Math.sin(T*1.9)):1;
        blobA.style.opacity=clamp(kA*1.4,0,1).toFixed(3);
        blobA.style.transform='translate(180px,560px) scale('+((0.12+0.88*kA)*winPulse).toFixed(3)+')';
        blobA.style.transformOrigin='50% 60%';
        va.textContent=Math.round(55*eio(seq(lt,1.05,2.35)))+'%';
        const kB=backOut(seq(lt,1.6,2.5));
        blobB.style.opacity=clamp(kB*1.4,0,1).toFixed(3);
        blobB.style.transform='translate(590px,880px) scale('+(0.12+0.88*kB).toFixed(3)+')';
        blobB.style.transformOrigin='50% 60%';
        vb.textContent=Math.round(45*eio(seq(lt,1.8,3.1)))+'%';
        /* tiga makhluk: jalan ke sisi blob masing-masing, lalu angkat
           lengan (gestur vote), sorak lompat saat pemenang pulsa */
        for(let j=0;j<3;j++){
          const w=WALK[j], c=[BEM,DANI,KAMU][j];
          let st={x:w[2],gY:GY6,dir:(j===2?-1:1),phase:(lt-w[0])*9,
            walking:false,mode:'idle',hop:0,crouch:0,
            vis:(lt>=w[0])?1:0};
          if(lt>=w[0]&&lt<w[1]){st.x=lerpK(w[2],w[3],seq(lt,w[0],w[1]));st.walking=true;}
          else if(lt>=w[1]&&lt<8.4){st.x=w[3];st.mode='up';}
          else{
            st.x=w[3];st.mode='up';
            st.hop=25*Math.abs(Math.sin(Math.PI*((lt-8.4-j*0.12)/0.5%1)));
          }
          tickBlocky(c,T,st);
        }
        const kA2=eio(seq(lt,2.8,3.3));
        labA.style.opacity=kA2.toFixed(3);
        labA.style.transform='translate('+(140-40*(1-kA2)).toFixed(1)+'px,960px)';
        const kB2=eio(seq(lt,3.1,3.6));
        labB.style.opacity=kB2.toFixed(3);
        labB.style.transform='translate('+(280-40*(1-kB2)).toFixed(1)+'px,1150px)';
        /* teaser stamp (S3 wide) */
        const ks=backOut(seq(lt,8.6,9.1));
        const wig=(lt>9.1&&lt<10.4)?springK(lt-9.1,3,6)*4:0;
        stamp.style.opacity=clamp(ks*1.6,0,1).toFixed(3);
        stamp.style.transform='translate(150px,1230px) rotate('+wig.toFixed(2)+'deg) scale('+(1.4-0.4*ks).toFixed(3)+')';
        /* konfeti drift turun pelan */
        for(let j=0;j<8;j++){
          const fy=((T*22+j*140)%1760)-40;
          conf[j].style.transform='translate('+(70+j*118+Math.sin(T*0.5+j)*24).toFixed(1)+'px,'+fy.toFixed(1)+'px) rotate('+(T*14+j*40).toFixed(1)+'deg)';
        }
      };
    }
  };
}

/* ekspor: frag_render memanggil window.FILMBUILD[k](m) per momen dunia */
window.FILMBUILD=[buildFilm1,buildFilm2,buildFilm3];
