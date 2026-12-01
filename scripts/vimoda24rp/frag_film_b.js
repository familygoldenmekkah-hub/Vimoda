/* ---------- ANIM v7 - FILM 2 dan FILM 3 (lanjutan frag_film.js,
   edisi TK Ceria, hukum L5/L6/L7/L8). ---------- */

/* ---------- FILM 2: KOLAM BEBEK (m7). SERIAL: S1 wide MOMO berjalan
   memanggil dan melambai; S2 medium enam bebek berpop satu per satu ke
   barisan dengan nomor 1-6 menempel berurutan; S3 close stempel ENAM
   BEBEK diceletukkan, MOMO sorak. ---------- */
function buildFilm2(m){
  const TOFF=(m.t0||TM.m[7])-0.15;
  let h='<div class="cam">';
  h+=(BGANIME.kolam)();
  h+=el('<div style="font-size:62px;font-weight:800;color:#2E3A28;letter-spacing:4px;white-space:nowrap;">BEBEK MAWAR BERBARIS</div>','width:1000px;text-align:center;');
  h+=mkBlocky('MOMO',300)+mkBlocky('TATA',380)+mkBlocky('LOLO',380);
  for(let j=0;j<6;j++)h+=mkDuck();
  const numCol=['#F0417C','#3D8BE8','#2FBF8F','#9B7BF5','#F58A3D','#B87503'];
  for(let j=0;j<6;j++){
    h+=el('<svg viewBox="0 0 120 120" width="120" height="120" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
       +'<circle cx="60" cy="60" r="54" fill="#FFFFFF" stroke="'+numCol[j]+'" stroke-width="7"/>'
       +'<text x="60" y="78" text-anchor="middle" font-size="54" font-weight="800" fill="#2E3A28">'+(j+1)+'</text></svg>',
       'width:120px;height:120px;');
  }
  h+=el('<svg viewBox="0 0 560 78" width="560" height="78" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="5" y="6" width="550" height="66" rx="33" fill="#2FBF8F"/>'
     +'<text x="280" y="50" text-anchor="middle" font-size="40" font-weight="800" fill="#FFFFFF">ENAM BEBEK!</text></svg>',
     'width:560px;height:78px;');
  h+='</div>';
  const SHOTS=[[0,1.05,-12,-8],[2.6,1.16,-130,-44],[5.2,1.18,-90,-60]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const title=E[0];
      const MOMO=grabBlocky(E,G,0,1,300);
      const TATA=grabBlocky(E,G,1,1,380);
      const LOLO=grabBlocky(E,G,2,1,380);
      const ducks=[];for(let j=0;j<6;j++)ducks.push(E[19+j]);
      const nums=[];for(let j=0;j<6;j++)nums.push(E[25+j]);
      const stamp=E[31];
      const DX=[250,360,470,580,690,800];
      return function tick(lt){
        const T=lt+TOFF;
        shotCam(cam,lt,SHOTS);
        const kt=eio(seq(lt,0.25,0.75));
        title.style.opacity=(kt).toFixed(3);
        title.style.transform='translate(40px,'+(236+16*(1-kt)).toFixed(1)+'px)';
        /* MOMO: jalan memanggil, lambai sepanjang suaranya */
        {
          let st={x:-220,gY:GY6,dir:1,phase:(lt-0.3)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=0.3)?1:0};
          if(lt>=0.3&&lt<1.6){st.x=lerpK(-220,150,seq(lt,0.3,1.6));st.walking=true;}
          else if(lt>=1.6&&lt<5.4){st.x=150;st.mode='wave';}
          else if(lt>=5.4){st.x=150;st.mode='up';
            st.hop=18*Math.abs(Math.sin(Math.PI*((lt-5.8)/0.4%1)));}
          tickBlocky(MOMO,T,st);
        }
        /* TATA dan LOLO masuk dari kiri, menunjuk barisan, lalu sorak */
        {
          let st={x:-260,gY:GY6,dir:1,phase:(lt-1.4)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=1.4)?1:0};
          if(lt>=1.4&&lt<3.0){st.x=lerpK(-260,330,seq(lt,1.4,3.0));st.walking=true;}
          else if(lt>=3.0&&lt<4.9){st.x=330;st.mode='point';st.pointDir=1;}
          else if(lt>=4.9){st.x=330;st.mode='up';
            st.hop=20*Math.abs(Math.sin(Math.PI*((lt-5.3)/0.42%1)));}
          tickBlocky(TATA,T,st);
        }
        {
          let st={x:-360,gY:GY6,dir:1,phase:(lt-1.7)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=1.7)?1:0};
          if(lt>=1.7&&lt<3.3){st.x=lerpK(-360,450,seq(lt,1.7,3.3));st.walking=true;}
          else if(lt>=3.3&&lt<4.9){st.x=450;st.mode='nod';}
          else if(lt>=4.9){st.x=450;st.mode='up';
            st.hop=20*Math.abs(Math.sin(Math.PI*((lt-5.4)/0.42%1)));}
          tickBlocky(LOLO,T,st);
        }
        /* enam bebek berpop satu per satu (dipanggil MOMO) */
        for(let j=0;j<6;j++){
          const q=backOut(seq(lt,1.6+j*0.42,2.15+j*0.42));
          ducks[j].style.opacity=q.toFixed(3);
          ducks[j].style.transform='translate('+DX[j]+'px,'+(1010-64*(1-q)+4*Math.sin(T*2.2+j)).toFixed(1)+'px) scale('+(0.55+0.45*q).toFixed(3)+')';
        }
        /* nomor 1-6 menempel berurutan di atas bebek (hitung sambil
           tunjuk - pasangan 1 bebek 1 angka) */
        for(let j=0;j<6;j++){
          const q=eio(seq(lt,2.1+j*0.42,2.65+j*0.42));
          nums[j].style.opacity=q.toFixed(3);
          nums[j].style.transform='translate('+(DX[j]-4)+'px,'+(880-26*(1-q)).toFixed(1)+'px) scale('+(0.4+0.6*q).toFixed(3)+')';
        }
        /* stempel ENAM BEBEK */
        const kb=backOut(seq(lt,5.3,5.85));
        const pulse=lt>6.0?(1+0.025*Math.sin(T*2.4)):0;
        stamp.style.opacity=kb.toFixed(3);
        stamp.style.transform='translate(260px,620px) scale('+((0.3+0.7*kb)*(1+pulse)).toFixed(3)+')';
      };
    }
  };
}

/* ---------- FILM 3: KONSER ANGKA (m13). SERIAL: S1 wide panggung kecil
   dengan bendera, KIKI di tengah melambai; S2 medium TATA LOLO BOBI
   naik panggung berjalan; S3 medium angka 1-5 pop besar berurutan (LAGU
   BERHITUNG); S4 close teks lagu + semua lompat sorak + konfeti. ---------- */
function buildFilm3(m){
  const TOFF=(m.t0||TM.m[13])-0.15;
  let h='<div class="cam">';
  h+=(BGANIME.taman)();
  h+=el('<div style="font-size:86px;font-weight:800;color:#2E3A28;letter-spacing:4px;white-space:nowrap;">LAGU BERHITUNG</div>','width:1000px;text-align:center;');
  /* panggung + bendera bunting */
  h+=el('<svg viewBox="0 0 900 260" width="900" height="260" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<rect x="20" y="120" width="860" height="120" rx="30" fill="#F0417C" stroke="#FFFFFF" stroke-width="7"/>'
     +'<rect x="20" y="120" width="860" height="34" rx="17" fill="#FF7A9C" opacity=".6"/></svg>',
     'width:900px;height:260px;');
  let bunt='<svg viewBox="0 0 900 90" width="900" height="90" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
     +'<path d="M10 20 q220 60 440 0 q220 60 440 0" fill="none" stroke="#8A5A28" stroke-width="5"/>';
  const bcol=['#F0417C','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5'];
  for(let j=0;j<10;j++){
    bunt+='<path d="M'+(60+j*82)+' 26 l40 0 -20 46 Z" fill="'+bcol[j%5]+'" stroke="#FFFFFF" stroke-width="2"/>';
  }
  bunt+='</svg>';
  h+=el(bunt,'width:900px;height:90px;');
  h+=mkBlocky('KIKI',380)+mkBlocky('TATA',380)+mkBlocky('LOLO',380)+mkBlocky('BOBI',300)+mkBlocky('MOMO',300);
  for(let j=0;j<5;j++){
    h+=el('<svg viewBox="0 0 150 150" width="150" height="150" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
       +'<circle cx="75" cy="75" r="68" fill="'+PAL[j%5]+'"/>'
       +'<circle cx="75" cy="75" r="68" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".8"/>'
       +'<text x="75" y="97" text-anchor="middle" font-size="66" font-weight="800" fill="#FFFFFF">'+(j+1)+'</text></svg>',
       'width:150px;height:150px;');
  }
  h+=el('<div style="font-size:56px;font-weight:800;color:#F0417C;text-shadow:0 2px 0 #FFFFFF,0 0 26px rgba(255,255,255,.9);white-space:nowrap;">SATU DUA TIGA EMPAT LIMA!</div>','width:1000px;text-align:center;');
  for(let j=0;j<8;j++)h+=el('<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="9" fill="'+PAL[j%5]+'"/></svg>','width:40px;height:40px;');
  h+='</div>';
  const SHOTS=[[0,1.05,-12,-8],[2.8,1.15,-90,-30],[5.0,1.06,-20,-12],[7.6,1.2,-170,-76]];
  return {
    html:h,
    mount(root){
      const E=root.querySelectorAll('.cam > .fe');
      const G=root.querySelectorAll('.cam > .hsh');
      const cam=root.querySelector('.cam');
      const title=E[0],stage=E[1],bunt=E[2];
      const KIKI=grabBlocky(E,G,0,3,380),TATA=grabBlocky(E,G,1,3,380),
            LOLO=grabBlocky(E,G,2,3,380),BOBI=grabBlocky(E,G,3,3,300),
            MOMO=grabBlocky(E,G,4,3,300);
      const nums=[];for(let j=0;j<5;j++)nums.push(E[33+j]);
      const song=E[38];
      const dots=[];for(let j=0;j<8;j++)dots.push(E[39+j]);
      const NGX=[240,400,560,720,880];
      return function tick(lt){
        const T=lt+TOFF;
        shotCam(cam,lt,SHOTS);
        const kt=eio(seq(lt,0.25,0.75));
        title.style.opacity=kt.toFixed(3);
        title.style.transform='translate(40px,'+(236+16*(1-kt)).toFixed(1)+'px)';
        const bb=6*Math.sin(T*0.85);
        stage.style.transform='translate(90px,'+(880+bb*0.5).toFixed(1)+'px)';
        bunt.style.transform='translate(90px,'+(330+bb*0.7).toFixed(1)+'px)';
        /* KIKI: pembicara lagu - lambai terus di tengah, lalu lompat sorak */
        {
          let st={x:-220,gY:GY6,dir:1,phase:(lt-0.4)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=0.4)?1:0};
          if(lt>=0.4&&lt<1.6){st.x=lerpK(-220,530,seq(lt,0.4,1.6));st.walking=true;}
          else if(lt>=1.6&&lt<6.4){st.x=530;st.mode='wave';}
          else if(lt>=6.4){st.x=530;st.mode='up';
            st.hop=26*Math.abs(Math.sin(Math.PI*((lt-6.8)/0.45%1)));}
          tickBlocky(KIKI,T,st);
        }
        /* TATA LOLO BOBI naik panggung berjalan lalu sorak */
        const crew=[[TATA,300,0.9],[LOLO,700,1.2],[BOBI,850,1.5]];
        for(const [c,tx,t0] of crew){
          let st={x:tx>500?1290:-280,gY:GY6,dir:tx>500?-1:1,
            phase:(lt-t0)*9,walking:false,mode:'idle',hop:0,crouch:0,
            vis:(lt>=t0)?1:0};
          if(lt>=t0&&lt<t0+1.8){st.x=lerpK(tx>500?1290:-280,tx,seq(lt,t0,t0+1.8));st.walking=true;}
          else if(lt>=t0+1.8&&lt<6.4){st.x=tx;st.mode='nod';}
          else if(lt>=6.4){st.x=tx;st.mode='up';
            st.hop=22*Math.abs(Math.sin(Math.PI*((lt-6.8)/0.45%1)));}
          tickBlocky(c,T,st);
        }
        /* MOMO di sisi panggung ikut mengayun */
        {
          let st={x:130,gY:GY6,dir:1,phase:(lt-1.0)*9,walking:false,
            mode:'idle',hop:0,crouch:0,vis:(lt>=1.0)?1:0};
          if(lt>=1.0&&lt<2.4){st.x=lerpK(-330,130,seq(lt,1.0,2.4));st.walking=true;}
          else if(lt>=2.4&&lt<6.4){st.x=130;st.mode='wave';}
          else if(lt>=6.4){st.x=130;st.mode='up';
            st.hop=18*Math.abs(Math.sin(Math.PI*((lt-7.0)/0.4%1)));}
          tickBlocky(MOMO,T,st);
        }
        /* angka 1-5 pop besar berurutan (lagu berhitung) */
        for(let j=0;j<5;j++){
          const q=backOut(seq(lt,3.0+j*0.55,3.6+j*0.55));
          nums[j].style.opacity=q.toFixed(3);
          nums[j].style.transform='translate('+NGX[j]+'px,'+(560-50*(1-q)+6*Math.sin(T*2.2+j*1.3)).toFixed(1)+'px) scale('+(0.5+0.5*q).toFixed(3)+')';
        }
        const ks=eio(seq(lt,5.6,6.2));
        song.style.opacity=ks.toFixed(3);
        song.style.transform='translate(40px,'+(1160+14*(1-ks)).toFixed(1)+'px)';
        /* konfeti bulat saat sorak */
        for(let j2=0;j2<8;j2++){
          const q=eio(seq(lt,7.8+j2*0.06,8.9+j2*0.06));
          const ang=j2/8*TAU+0.4;
          dots[j2].style.opacity=(q<1?1:0).toFixed(3);
          dots[j2].style.transform='translate('+(500+Math.cos(ang)*150*q-20).toFixed(1)+'px,'+(760+Math.sin(ang)*130*q-20).toFixed(1)+'px) scale('+(0.5+0.7*q).toFixed(3)+')';
        }
      };
    }
  };
}
window.FILMBUILD=[buildFilm1,buildFilm2,buildFilm3];
