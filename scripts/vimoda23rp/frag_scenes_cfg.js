/* ---------- ANIM v7: 21 SCENE ANIME BARU (rev28, L8) - konfigurasi
   koreografi tiap momen suara m1-m23 (m0/m7/m20 = film penuh). Setiap
   scene: latar BGANIME + pemeran blok beraksi + properti bergerak +
   shot kamera. Hukum gestur dialog: pembicara (m.who) beraksi selama
   suaranya berbunyi; lawan bicara bereaksi. Semua waktu relatif lt. ---------- */
const CFGS=[
/* m1 BEM: "yang penting ramai" - BEM melambai yakin, DANI menunjuk
   protes, angka kira-kira melayang ragu */
{mi:1,bg:'kampung',gY:1260,shots:[[0,1.05,-10,-6],[4.6,1.16,-70,-24]],
 cast:[{who:'BEM',x0:-220,x1:430,t0:0.4,t1:2.4,acts:[[2.4,9.1,'wave']]},
       {who:'DANI',x0:1300,x1:800,t0:1.1,t1:3.1,dir:-1,acts:[[3.1,8.9,'point',-1]]}],
 props:[{html:pNum('180?','#3D8BE8',95,54),x:200,y:600,t0:2.6,t1:3.2,out:8.8,fn:'drop',wob:0.025},
        {html:pNum('300?','#F0417C',95,54),x:660,y:540,t0:3.1,t1:3.7,out:8.8,fn:'drop',wob:0.025},
        {html:pQ(),x:905,y:640,t0:3.9,t1:4.4,out:8.8,fn:'drop'}]},
/* m2 NAD: daftar wajib - NAD menunjuk papan kebutuhan muncul bergiliran,
   BEM masuk dari kanan lalu tertunduk (nod) */
{mi:2,bg:'balai',gY:1270,shots:[[0,1.04,-15,-8],[6.2,1.14,-90,-30],[12.0,1.10,-40,-16]],
 cast:[{who:'NAD',x0:-220,x1:170,t0:0.4,t1:2.4,acts:[[3.4,6.2,'point',1],[6.6,9.6,'point',1],[10.0,16.9,'point',1]]},
       {who:'BEM',x0:1300,x1:880,t0:2.0,t1:4.0,dir:-1,acts:[[11.0,17.2,'nod']]}],
 props:[{html:pBoard('BERAS: 30 KG',470,'#2FBF8F'),x:300,y:620,t0:3.0,t1:3.5,wob:0.02},
        {html:pBoard('AYAM: 20 KG',470,'#F0417C'),x:300,y:800,t0:6.6,t1:7.1,wob:0.02},
        {html:pBoard('AIR MINUM: 200 BOTOL',600,'#3D8BE8'),x:240,y:980,t0:10.0,t1:10.5,wob:0.02}]},
/* m3 KAMU: papan pegangan tim diangkut, NAD menyetujui */
{mi:3,bg:'balai',gY:1270,shots:[[0,1.06,-12,-8]],
 cast:[{who:'KAMU',x0:-220,x1:420,t0:0.3,t1:2.2,acts:[[2.2,5.9,'point',1]]},
       {who:'NAD',x0:1300,x1:790,t0:1.0,t1:2.8,dir:-1,acts:[[2.8,5.9,'nod']]}],
 props:[{html:pBoard('ANGKA TERTULIS = PEGANGAN TIM',640,'#F58A3D'),x:220,y:660,t0:2.4,t1:2.9,front:1,follow:0,oy:-96,wob:0.02}]},
/* m4 DANI: tes lapangan 150 vs 180, kurang 30 */
{mi:4,bg:'lapak',gY:1240,shots:[[0,1.05,-12,-8],[5.4,1.14,-60,-24]],
 cast:[{who:'DANI',x0:-220,x1:400,t0:0.4,t1:2.3,acts:[[3.4,5.3,'point',1],[6.6,10.9,'up',20]]},
       {who:'NAD',x0:1300,x1:840,t0:1.2,t1:3.1,dir:-1,acts:[[3.1,10.9,'nod']]}],
 props:[{html:pNum('150','#2FBF8F',95,56),x:150,y:580,t0:3.0,t1:3.6,out:6.4,fn:'drop'},
        {html:pNum('180','#3D8BE8',95,56),x:560,y:560,t0:4.4,t1:5.0,out:6.4,fn:'drop'},
        {html:pStamp('KURANG 30 KURSI','#F0417C',44),x:250,y:660,t0:6.6,t1:7.2,wob:0.03}]},
/* m5 BEM: "pasti ada kursi tersembunyi" - BEM melambai percaya diri,
   NAD menunjuk tidak setuju */
{mi:5,bg:'balai',gY:1270,shots:[[0,1.06,-14,-8],[4.8,1.15,-75,-26]],
 cast:[{who:'BEM',x0:-220,x1:430,t0:0.4,t1:2.3,acts:[[2.3,10.2,'wave']]},
       {who:'NAD',x0:1300,x1:810,t0:1.3,t1:3.2,dir:-1,acts:[[3.2,10.2,'point',-1]]}],
 props:[{html:pBoard('KURSI TERSEMBUNYI?',520,'#9B7BF5'),x:280,y:620,t0:3.4,t1:4.0,out:10.0,fn:'drop',wob:0.03},
        {html:pQ(),x:850,y:600,t0:5.2,t1:5.7,out:10.0,fn:'drop'}]},
/* m6 PAK RAH: neraca bikin orang percaya */
{mi:6,bg:'toko',gY:1420,shots:[[0,1.05,-10,-10],[5.6,1.14,-70,-40]],
 cast:[{who:'PAKRAH',x0:-220,x1:330,t0:0.4,t1:2.5,acts:[[4.0,6.0,'point',1],[7.4,12.0,'point',1]]},
       {who:'DANI',x0:1300,x1:860,t0:1.4,t1:3.4,dir:-1,acts:[[3.4,12.0,'nod']]}],
 props:[{html:pBox('5 KG'),x:430,y:980,t0:3.6,t1:4.2,wob:0.02},
        {html:pBoard('NERACA = ALAT JUJUR',580,'#2FBF8F'),x:250,y:660,t0:7.0,t1:7.6,wob:0.02}]},
/* m8 NAD: kursi ketemu - kotak diangkut lalu diturunkan, 90+20=110 */
{mi:8,bg:'toko',gY:1420,shots:[[0,1.05,-10,-10],[4.8,1.15,-90,-40]],
 cast:[{who:'NAD',x0:-220,x1:430,t0:0.4,t1:2.4,acts:[[6.6,8.6,'point',1],[8.8,11.0,'up',18]]},
       {who:'DANI',x0:1300,x1:850,t0:1.3,t1:3.3,dir:-1,acts:[[8.8,11.0,'up',18]]}],
 props:[{html:pBox('90'),x:0,y:0,t0:0.6,t1:99,front:1,follow:0,oy:-118},
        {html:pNum('20','#2FBF8F',90,52),x:250,y:700,t0:5.0,t1:5.6,out:6.6,fn:'drop'},
        {html:pSolid('110','#FFC94D',110,66),x:230,y:640,t0:6.8,t1:7.4,wob:0.03}]},
/* m9 KAMU: sortasi kursi retak, layak 96 */
{mi:9,bg:'balai',gY:1270,shots:[[0,1.05,-12,-8],[3.6,1.15,-150,-30]],
 cast:[{who:'KAMU',x0:-220,x1:520,t0:0.4,t1:2.4,acts:[[2.6,3.1,'toss'],[3.4,9.2,'up',16]]},
       {who:'NAD',x0:1300,x1:830,t0:1.2,t1:3.1,dir:-1,acts:[[3.1,9.2,'nod']]}],
 props:[{html:pBox('RETAK'),x:520,y:1000,t0:2.0,t1:2.5,out:3.3,fn:'pop'},
        {html:pStamp('LAYAK PAKAI: 96','#2FBF8F',42),x:240,y:700,t0:4.6,t1:5.2,wob:0.03}]},
/* m10 PAK RAH: dipakai harus sama dengan tercatat */
{mi:10,bg:'toko',gY:1420,shots:[[0,1.06,-12,-10],[4.2,1.16,-80,-40]],
 cast:[{who:'PAKRAH',x0:-220,x1:380,t0:0.4,t1:2.4,acts:[[3.6,9.2,'point',1]]},
       {who:'NAD',x0:1300,x1:840,t0:1.5,t1:3.4,dir:-1,acts:[[3.4,9.2,'nod']]}],
 props:[{html:pBoard('DIPAKAI = TERCATAT',560,'#3D8BE8'),x:260,y:660,t0:3.2,t1:3.8,wob:0.02},
        {html:pStamp('PEGANGAN: ANGKA','#F0417C',40),x:300,y:960,t0:6.4,t1:7.0,wob:0.02}]},
/* m11 DANI: ukur jarak 3 meter + 200 botol */
{mi:11,bg:'kampung',gY:1260,shots:[[0,1.05,-12,-6],[4.4,1.14,-80,-22]],
 cast:[{who:'DANI',x0:-220,x1:400,t0:0.4,t1:2.3,acts:[[3.0,9.3,'point',1]]},
       {who:'BEM',x0:1300,x1:850,t0:1.4,t1:3.3,dir:-1,acts:[[3.3,9.3,'nod']]}],
 props:[{html:pTape('3 METER'),x:160,y:880,t0:2.6,t1:3.4,fn:'slide',x0:-700,wob:0.02},
        {html:pStamp('AIR MINUM: 200 BOTOL','#3D8BE8',38),x:250,y:640,t0:6.2,t1:6.8,wob:0.02}]},
/* m12 BEM: utang 9 juta takut dihitung */
{mi:12,bg:'kampung',gY:1260,shots:[[0,1.08,-14,-10]],
 cast:[{who:'BEM',x0:-220,x1:430,t0:0.3,t1:2.2,acts:[[2.2,5.6,'nod']]},
       {who:'DANI',x0:1300,x1:800,t0:1.0,t1:2.9,dir:-1,acts:[[2.9,5.6,'wave']]}],
 props:[{html:pNum('9 JUTA','#F0417C',100,44),x:620,y:600,t0:2.6,t1:3.2,out:5.5,fn:'drop',wob:0.03},
        {html:pQ(),x:210,y:620,t0:3.6,t1:4.1,out:5.5,fn:'drop'}]},
/* m13 NAD: utang yang jelas gampang dilunasi - trio berjalan bersama */
{mi:13,bg:'bukit',gY:1280,shots:[[0,1.04,-10,-8],[6.4,1.15,-85,-30]],
 cast:[{who:'NAD',x0:-240,x1:400,t0:0.4,t1:2.6,acts:[[4.4,13.2,'point',1]]},
       {who:'BEM',x0:-340,x1:790,t0:0.8,t1:3.0,acts:[[5.2,13.2,'nod']]},
       {who:'DANI',x0:1300,x1:930,t0:1.2,t1:3.2,dir:-1,acts:[[3.2,13.2,'nod']]}],
 props:[{html:pBoard('UTANG JELAS = GAMPANG DILUNASI',660,'#2FBF8F'),x:210,y:620,t0:4.0,t1:4.6,wob:0.02},
        {html:pNum('ANGKA = TEMAN','#9B7BF5',96,36),x:700,y:580,t0:8.6,t1:9.2,wob:0.02}]},
/* m14 PUSAT: stiker jurus tulis angkanya - semua bersorak */
{mi:14,bg:'lapak',gY:1240,shots:[[0,1.06,-14,-10],[3.4,1.16,-40,-30]],
 cast:[{who:'PUSAT',x0:-220,x1:450,t0:0.3,t1:2.2,acts:[[3.2,8.5,'wave']]},
       {who:'BEM',x0:-340,x1:180,t0:0.6,t1:2.5,acts:[[3.8,8.5,'up',20]]},
       {who:'NAD',x0:-440,x1:720,t0:0.9,t1:2.8,acts:[[4.0,8.5,'up',20]]},
       {who:'KAMU',x0:1300,x1:950,t0:1.2,t1:3.1,dir:-1,acts:[[4.4,8.5,'up',20]]}],
 props:[{html:pStamp('JURUS TULIS ANGKANYA','#F0417C',52),x:270,y:600,t0:3.0,t1:3.7,wob:0.03},
        {html:pBoard('terhitung · tercatat · teruji',640,'#FFC94D',36),x:220,y:760,t0:3.9,t1:4.4,wob:0.02}]},
/* m15 KAMU: anak kecil kebagian nasi - anak blok mini berjalan, piring
   masuk satu per satu */
{mi:15,bg:'kampung',gY:1260,shots:[[0,1.05,-12,-8],[4.6,1.16,-70,-26]],
 cast:[{who:'KAMU',x0:-220,x1:420,t0:0.4,t1:2.3,acts:[[2.9,9.1,'wave']]},
       {who:'DANI',x0:1300,x1:860,t0:1.3,t1:3.2,dir:-1,acts:[[3.2,6.4,'nod'],[6.6,9.1,'up',16]]},
       {who:'BEM',s:150,x0:-320,x1:640,t0:3.4,t1:4.6,acts:[[4.8,9.1,'nod']]}],
 props:[{html:pPlate(),x:200,y:880,t0:5.0,t1:5.5,wob:0.02},
        {html:pPlate(),x:400,y:860,t0:5.7,t1:6.2,wob:0.02},
        {html:pPlate(),x:600,y:840,t0:6.4,t1:6.9,wob:0.02}]},
/* m16 BEM ngaku: takut angka - NAD dan KAMU mendekat menghibur */
{mi:16,bg:'bukit',gY:1280,shots:[[0,1.07,-14,-10],[4.4,1.16,-80,-30]],
 cast:[{who:'BEM',x0:-220,x1:430,t0:0.3,t1:2.2,acts:[[2.2,9.4,'nod']]},
       {who:'NAD',x0:-320,x1:170,t0:3.6,t1:5.4,acts:[[5.6,9.4,'up',14]]},
       {who:'KAMU',x0:1300,x1:860,t0:3.9,t1:5.7,dir:-1,acts:[[5.9,9.4,'up',14]]}],
 props:[{html:pBoard('TAKUT ANGKA',420,'#9B7BF5'),x:330,y:620,t0:2.4,t1:2.9,out:5.0,fn:'drop'},
        {html:pBoard('DITULIS = BISA DIBENERIN',640,'#2FBF8F'),x:220,y:620,t0:5.4,t1:6.0,wob:0.02}]},
/* m17 PUSAT: pertanyaan kampung - dua papan soal */
{mi:17,bg:'balai',gY:1270,shots:[[0,1.05,-12,-8],[7.0,1.15,-90,-30],[13.2,1.12,-40,-18]],
 cast:[{who:'PUSAT',x0:-220,x1:430,t0:0.4,t1:2.4,acts:[[3.0,17.6,'wave']]},
       {who:'NAD',x0:1300,x1:850,t0:2.0,t1:4.0,dir:-1,acts:[[8.0,12.6,'point',-1],[13.6,17.6,'point',-1]]}],
 props:[{html:pBoard('KURSI: 110 - 96 = ?',540,'#3D8BE8'),x:270,y:640,t0:6.4,t1:7.0,wob:0.02},
        {html:pBoard('RUMOR: 300 - 180 = ?',540,'#F0417C'),x:270,y:840,t0:13.0,t1:13.6,wob:0.02},
        {html:pQ(),x:880,y:600,t0:3.4,t1:4.0,out:6.2,fn:'drop'}]},
/* m18 NAD jawab: 14 dan 120 */
{mi:18,bg:'balai',gY:1270,shots:[[0,1.05,-12,-8],[7.4,1.16,-85,-30]],
 cast:[{who:'NAD',x0:-220,x1:400,t0:0.4,t1:2.3,acts:[[3.6,7.0,'point',1],[8.0,16.4,'up',16]]},
       {who:'KAMU',x0:1300,x1:840,t0:1.3,t1:3.2,dir:-1,acts:[[7.4,16.4,'up',18]]}],
 props:[{html:pBoard('110 - 96 = 14',480,'#F0417C'),x:300,y:620,t0:3.2,t1:3.8,wob:0.02},
        {html:pBoard('300 - 180 = 120',480,'#3D8BE8'),x:300,y:820,t0:7.0,t1:7.6,wob:0.02},
        {html:pSolid('14','#F0417C',96,60),x:830,y:640,t0:3.9,t1:4.5,wob:0.03},
        {html:pSolid('120','#3D8BE8',96,54),x:830,y:900,t0:7.7,t1:8.3,wob:0.03}]},
/* m19 DANI cek feed: rumor 300 vs data 180 (malam hari) */
{mi:19,bg:'malam',gY:1270,shots:[[0,1.06,-12,-10],[4.4,1.15,-80,-34]],
 cast:[{who:'DANI',x0:-220,x1:400,t0:0.4,t1:2.3,acts:[[3.4,9.4,'point',1]]},
       {who:'KAMU',x0:1300,x1:850,t0:1.4,t1:3.3,dir:-1,acts:[[3.3,9.4,'nod']]}],
 props:[{html:pFeed('300','RUMOR DI FEED','#F0417C'),x:260,y:600,t0:2.8,t1:3.4,out:5.6,fn:'rise'},
        {html:pFeed('180','DATA TERHITUNG','#2FBF8F'),x:260,y:600,t0:5.8,t1:6.4,fn:'rise',wob:0.02},
        {html:pStamp('CEK SUMBER DULU','#FFC94D',36),x:300,y:960,t0:7.0,t1:7.6,wob:0.02}]},
/* m21 KAMU: semua tercatat, semua kebagian - piring + badge 180/96 */
{mi:21,bg:'lapak',gY:1240,shots:[[0,1.05,-12,-8],[4.8,1.14,-70,-26]],
 cast:[{who:'BEM',x0:-240,x1:250,t0:0.4,t1:2.3,acts:[[3.6,11.2,'up',18]]},
       {who:'NAD',x0:-340,x1:620,t0:0.7,t1:2.6,acts:[[4.0,11.2,'up',18]]},
       {who:'KAMU',x0:1300,x1:900,t0:1.0,t1:2.9,dir:-1,acts:[[4.4,11.2,'wave']]}],
 props:[{html:pSolid('180','#2FBF8F',100,58),x:150,y:580,t0:3.4,t1:4.0,wob:0.03},
        {html:pSolid('96','#F0417C',100,58),x:690,y:580,t0:4.2,t1:4.8,wob:0.03},
        {html:pBoard('SEMUA KEBAGIAN',470,'#FFC94D',40),x:300,y:800,t0:6.4,t1:7.0,wob:0.02}]},
/* m22 PUSAT penutup: tulis angkanya - pemeran berkumpul */
{mi:22,bg:'bukit',gY:1280,shots:[[0,1.05,-12,-8],[5.6,1.15,-80,-28]],
 cast:[{who:'PUSAT',x0:-220,x1:430,t0:0.4,t1:2.4,acts:[[2.8,13.0,'wave']]},
       {who:'BEM',x0:1300,x1:860,t0:1.2,t1:3.1,dir:-1,acts:[[3.1,13.0,'nod']]},
       {who:'KAMU',x0:-320,x1:170,t0:1.6,t1:3.5,acts:[[3.7,13.0,'up',14]]}],
 props:[{html:pBoard('MULAI SEKARANG: TULIS ANGKANYA',700,'#F0417C'),x:190,y:600,t0:4.4,t1:5.0,wob:0.02},
        {html:pStamp('55% vs 45%: TERTULIS MENANG','#3D8BE8',36),x:230,y:790,t0:8.4,t1:9.0,wob:0.02}]},
/* m23 teaser: besok papan harga - ratusan menanti, semua melambai */
{mi:23,bg:'kampung',gY:1260,shots:[[0,1.06,-14,-8],[5.0,1.15,-75,-26]],
 cast:[{who:'PUSAT',x0:-220,x1:420,t0:0.3,t1:2.2,acts:[[4.6,12.6,'wave']]},
       {who:'BEM',x0:-340,x1:180,t0:0.5,t1:2.4,acts:[[4.8,12.6,'wave']]},
       {who:'NAD',x0:-440,x1:660,t0:0.8,t1:2.7,acts:[[5.0,12.6,'wave']]},
       {who:'DANI',x0:1300,x1:850,t0:1.1,t1:3.0,dir:-1,acts:[[5.0,12.6,'wave']]},
       {who:'KAMU',x0:1400,x1:1030,t0:1.4,t1:3.3,dir:-1,acts:[[5.0,12.6,'wave',18]]}],
 props:[{html:pStamp('BESOK: PAPAN HARGA LAPAK','#F0417C',44),x:250,y:600,t0:4.4,t1:5.0,wob:0.03},
        {html:pSolid('RATUSAN','#FFC94D',104,44),x:690,y:590,t0:8.0,t1:8.6,wob:0.03}]}
];
/* pasang pabrik: setiap cfg jadi SCENEBUILD[i] (slot film sudah terisi) */
CFGS.forEach(cfg=>{ SCENEBUILD[cfg.mi]=mkSceneFactory(cfg); });
