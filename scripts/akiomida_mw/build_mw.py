#!/usr/bin/env python3
"""RAKIT ENGINE per part SERI AKIOMIDA "MEMBACA DAN MENULIS BILANGAN".
Dunia & karakter BARU (aturan pemilik): Dunia Baca Tulis (Perpustakaan
Angka, Bengkel Pena, Galeri Kartu) dengan RIA, DENI, MIRA, PAK TULIS.
PROFESSIONAL TYPOGRAPHY HARDENING (permintaan pemilik):
- CSS responsif: clamp() untuk judul/heading, overflow-x:hidden,
  max-width, overflow-wrap/word-wrap, white-space terkendali;
- pabrik teks SVG AUTO-FIT: papan/stempel/kartu menghitung ulang
  font & lebar sehingga teks TIDAK PERNAH meluber melewati kotak;
- audit overflow terpisah (overflow_mw.py) wajib lolos sebelum render.
Output: p{N}/engine.html."""
import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE.parent / "vimoda24rp"
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent / "akiomida_ab"))
from core_ab import CORE_TEMPLATE, replace_first_comment, patch, js  # noqa
from cfgs_mw import PART_CFGS  # noqa: E402

WM_NEW = "AKIOMIDA.COM - SITUS MATEMATIKA KITA SEMUA"

PART_DATA = {
    1: dict(
        msgs=[("PAK", "07.00", "photo",
               "PERPUSTAKAAN ANGKA DIBUKA: BACA ANGKANYA!"),
              ("RIA", "07.03", "text",
               "Pak Tulis, buku ini penuh angka! angka satu, angka "
               "dua, angka tiga. aku bisa bacanya semua!"),
              ("DENI", "07.05", "text",
               "aku lanjut: angka empat, angka lima, angka enam. "
               "bacanya pelan-pelan biar jelas!"),
              ("MIRA", "07.07", "text",
               "aku juga bisa! angka tujuh, angka delapan, angka "
               "sembilan, angka sepuluh. sepuluh angka selesai "
               "kubaca!"),
              ("PAK", "07.09", "text",
               "kalau berurutan, kita hafal: satu sampai sepuluh. "
               "sekarang tebak: angka apa yang hilang di buku ini?"),
              ("RIA", "07.11", "text",
               "aku tahu! setelah angka enam langsung angka delapan. "
               "yang hilang angka tujuh!"),
              ("DENI", "07.14", "text",
               "keren, Ria! aku bisa baca angka di mana-mana: di "
               "buku, di pintu, dan di kartu."),
              ("PAK", "07.16", "text",
               "sampai sini dulu latihan baca. besok kita menulis "
               "angka di Bengkel Pena. sampai jumpa, pembaca "
               "hebat!")],
        flash=dict(kick="PERPUSTAKAAN ANGKA", title="BACA BERURUTAN",
                   en="read the numbers in order", ruler="arc",
                   lines=["baca angka satu sampai sepuluh"],
                   notes=["BACA BERURUTAN", "SATU SAMPAI SEPULUH"]),
        soal=["ANGKA SEBELUM DELAPAN ADALAH ANGKA BERAPA?",
              "ANGKA SETELAH SEMBILAN ADALAH ANGKA BERAPA?"],
        etag="BERSAMBUNG: PART 2 MENULIS ANGKA!",
        intro_tag="PART 1/3 · MEMBACA DAN MENULIS BILANGAN",
        title="BACA<br>ANGKA"),
    2: dict(
        msgs=[("PAK", "07.18", "photo",
               "BENGKEL PENA DIBUKA: TULIS ANGKANYA!"),
              ("RIA", "07.20", "text",
               "aku menulis angka satu: satu garis lurus ke bawah. "
               "beres, angka satu jadi!"),
              ("DENI", "07.22", "text",
               "angka dua: melengkung dulu, lalu garis datar. kutulis "
               "pelan-pelan biar rapi!"),
              ("MIRA", "07.24", "text",
               "angka tiga dua lekukan kecil seperti setengah hati! "
               "angka empat dan lima kutulis rapi juga!"),
              ("PAK", "07.26", "text",
               "bagus sekali! menulis angka tidak usah tergesa-gesa. "
               "satu garis, satu lekukan, berurutan sampai sepuluh."),
              ("DENI", "07.28", "text",
               "Pak Tulis, kalau tulisanku miring atau terpotong, "
               "gimana? harus kutulis ulang ya?"),
              ("PAK", "07.30", "text",
               "betul, tulis ulang pelan-pelan. angka rapi enak "
               "dibaca. besok kita baca kata bilangan di Galeri "
               "Kartu!")],
        flash=dict(kick="BENGKEL PENA", title="GARIS DAN LEKUKAN",
                   en="strokes make neat digits", ruler="duo",
                   duoA="2", duoLabA="LEKUK AWAL", duoB="3",
                   duoLabB="DUA LEKUKAN", sep="VS",
                   lines=["tulis pelan-pelan, satu garis demi satu "
                          "garis"],
                   notes=["PELAN-PELAN JADI RAPI",
                          "TULIS ULANG BILA MIRING"]),
        soal=["ANGKA BERAPA DITULIS DENGAN SATU GARIS LURUS?",
              "ANGKA BERAPA DIMULAI DENGAN LEKUKAN LALU GARIS "
              "DATAR?"],
        etag="BERSAMBUNG: PART 3 KATA BILANGAN!",
        intro_tag="PART 2/3 · MEMBACA DAN MENULIS BILANGAN",
        title="TULIS<br>ANGKA"),
    3: dict(
        msgs=[("PAK", "07.32", "photo",
               "GALERI KARTU DIBUKA: KATA BILANGAN!"),
              ("MIRA", "07.34", "text",
               "kartu pertama: angka satu, kata bilangannya SATU. "
               "angka dua, kata bilangannya DUA!"),
              ("RIA", "07.35", "text",
               "kartu ini angka lima, katanya LIMA. angka enam, "
               "katanya ENAM. aku baca sambil menunjuk!"),
              ("DENI", "07.36", "text",
               "aku terakhir: angka sembilan, kata bilangannya "
               "SEMBILAN. angka sepuluh, kata bilangannya SEPULUH!"),
              ("PAK", "07.38", "text",
               "tantangan terakhir: sepuluh kartu kubalik semuanya. "
               "bacakan kata bilangannya dari SATU sampai SEPULUH!"),
              ("PAK", "07.40", "text",
               "kalian bisa membaca dan menulis angka sekarang. "
               "pembaca dan penulis hebat! sampai jumpa di Dunia "
               "Bilangan!")],
        flash=dict(kick="GALERI KARTU", title="ANGKA DAN KATA",
                   en="digits and number words", ruler="duo",
                   duoA="9", duoLabA="SEMBILAN", duoB="10",
                   duoLabB="SEPULUH", sep="LALU",
                   lines=["baca kartu sambil menunjuk"],
                   notes=["ANGKA DAN KATA BILANGAN",
                          "BACA KATA BILANGANNYA"]),
        soal=["KATA BILANGAN EMPAT MEWAKILI ANGKA BERAPA?",
              "KATA BILANGAN SEPULUH MEWAKILI ANGKA BERAPA?"],
        etag="TUNTAS! BACA TULIS ANGKA KITA!",
        intro_tag="PART 3/3 · MEMBACA DAN MENULIS BILANGAN",
        title="KATA<br>BILANGAN"),
}

COMMENT_CORE = (
    "/* ---------- SERI AKIOMIDA: MEMBACA DAN MENULIS BILANGAN (3 "
    "part, Dunia Baca Tulis: Perpustakaan Angka, Bengkel Pena, Galeri "
    "Kartu; pemain Ria, Deni, Mira, Pak Tulis) - SISTEM DESAIN CAIR v4 "
    "+ ANIM v7 ANIME PENUH, produksi 9:16 SAJA. Hukum: NOL raster, NOL "
    "zum, NOL kotak; CAPANIME; teks >= 24px; zona bawah aman; TIPOGRAFI "
    "RESPONSIF clamp() + AUTO-FIT, nol overflow horizontal; semua waktu "
    "dari TM; ending endcard berurutan tanpa membalap. ---------- */")

CFG_JS = """/* ---------- DUNIA BACA TULIS: tiga latar SVG baru +
   pabrik properti baca-tulis (buku, pena bulu, gulungan, kartu,
   tinta) + PABRIK TEKS AUTO-FIT (papan/stempel/kartu menyesuaikan
   font & lebar; teks tidak pernah meluber). Semua flat vector
   ber-outline putih, nol raster, nol zoom. ---------- */
BGANIME.perpus=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1920" fill="#FFF1DE"/>';
 s+='<rect x="60" y="240" width="420" height="880" rx="14" fill="#8A5A28" stroke="#FFFFFF" stroke-width="8"/>';
 s+='<rect x="600" y="180" width="420" height="880" rx="14" fill="#8A5A28" stroke="#FFFFFF" stroke-width="8"/>';
 const bks=['#F0417C','#2FBF8F','#3D8BE8','#FFC94D','#9B7BF5','#F58A3D'];
 for(let r2=0;r2<4;r2++){for(let b=0;b<7;b++){const bx=84+b*54,by=300+r2*200;
   s+='<rect x="'+bx+'" y="'+by+'" width="42" height="140" rx="6" fill="'+bks[(b+r2)%6]+'" stroke="#FFFFFF" stroke-width="4"/>';
   s+='<rect x="'+(624+b*54)+'" y="'+(240+r2*200)+'" width="42" height="140" rx="6" fill="'+bks[((b+3+r2)%6)]+'" stroke="#FFFFFF" stroke-width="4"/>';}}
 s+='<line x1="540" y1="120" x2="540" y2="330" stroke="#8A5A28" stroke-width="8"/>';
 s+='<path d="M470 330 L610 330 L575 400 L505 400 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="6"/>';
 s+='<rect y="1120" width="1080" height="800" fill="#E8D9BC"/>';
 s+='<rect y="1120" width="1080" height="24" fill="#D6BF97"/>';
 s+='<ellipse cx="540" cy="1560" rx="360" ry="110" fill="#F4D9A8" opacity=".8"/>';
 return s+'</svg>';};
BGANIME.tinta=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1920" fill="#EAF2F7"/>';
 s+='<rect x="90" y="200" width="300" height="620" rx="14" fill="#C98A4B" stroke="#FFFFFF" stroke-width="8"/>';
 s+='<rect x="690" y="140" width="300" height="620" rx="14" fill="#C98A4B" stroke="#FFFFFF" stroke-width="8"/>';
 for(let i=0;i<4;i++){
   s+='<rect x="120" y="'+(250+i*140)+'" width="240" height="90" rx="12" fill="#FFF6E8" stroke="#FFFFFF" stroke-width="5"/>';
   s+='<rect x="720" y="'+(190+i*140)+'" width="240" height="90" rx="12" fill="#FFF6E8" stroke="#FFFFFF" stroke-width="5"/>';}
 s+='<g transform="rotate(14 900 1120)"><rect x="880" y="760" width="44" height="360" rx="14" fill="#FFC94D" stroke="#FFFFFF" stroke-width="5"/><path d="M880 1120 L902 1180 L924 1120 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="4"/></g>';
 s+='<rect y="1180" width="1080" height="740" fill="#DCE8EF"/>';
 s+='<rect y="1180" width="1080" height="24" fill="#C2D4DF"/>';
 s+='<ellipse cx="300" cy="1620" rx="280" ry="80" fill="#F4D9A8" opacity=".7"/>';
 return s+'</svg>';};
BGANIME.galeri=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1920" fill="#E8F7EF"/>';
 const gd=['3','#7','#10'];
 for(let i=0;i<3;i++){const fx=90+i*320;
   s+='<rect x="'+fx+'" y="'+(230+(i%2)*120)+'" width="240" height="300" rx="14" fill="#FFFFFF" stroke="#F5A93B" stroke-width="10"/>'
    +'<text x="'+(fx+120)+'" y="'+(430+(i%2)*120)+'" text-anchor="middle" font-size="96" font-weight="800" fill="#2E3A28">'+gd[i]+'</text>';}
 for(let i=0;i<9;i++){const px=60+i*120;
   s+='<rect x="'+px+'" y="'+(700+(i%2)*40)+'" width="92" height="120" rx="10" fill="#FFFFFF" stroke="#2FBF8F" stroke-width="5" transform="rotate('+(i%2?4:-4)+' '+(px+46)+' '+(760+(i%2)*40)+')"/>';}
 s+='<rect y="1200" width="1080" height="720" fill="#DCEFE3"/>';
 s+='<rect y="1200" width="1080" height="24" fill="#C2E0D0"/>';
 s+='<rect x="330" y="1560" width="420" height="120" rx="16" fill="#FFFFFF" stroke="#F5A93B" stroke-width="8"/>';
 s+='<ellipse cx="240" cy="1740" rx="240" ry="70" fill="#F4D9A8" opacity=".7"/>';
 return s+'</svg>';};
function fitFS(txt,maxW,fs){
 const est=txt.length*fs*0.62;
 return est<=maxW?fs:Math.max(24,Math.floor(maxW/(txt.length*0.62)));
}
function pBoard(txt,w,col,fs){
 fs=fs||40;
 fs=fitFS(txt,Math.max(240,w-60),fs);
 const w2=Math.max(280,Math.min(w,Math.ceil(txt.length*fs*0.66)+80));
 const h2=fs+56;
 return '<div class="fe" style="width:'+w2+'px;height:'+h2+'px;"><svg viewBox="0 0 '+w2+' '+h2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<rect x="5" y="5" width="'+(w2-10)+'" height="'+(h2-10)+'" rx="26" fill="#FFFFFF" stroke="'+col+'" stroke-width="7"/>'
  +'<text x="'+(w2/2)+'" y="'+(h2/2+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#2E3A28">'+txt+'</text></svg></div>';
}
function pStamp(txt,col,fs){
 fs=fs||38;
 let w=Math.ceil(txt.length*fs*0.62)+120;
 if(w>1000)w=1000;
 fs=fitFS(txt,w-120,fs);
 w=Math.ceil(txt.length*fs*0.62)+120;
 const h2=fs+50;
 return '<div class="fe" style="width:'+w+'px;height:'+h2+'px;"><svg viewBox="0 0 '+w+' '+h2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<rect x="5" y="5" width="'+(w-10)+'" height="'+(h2-10)+'" rx="'+(h2/2-5)+'" fill="'+col+'"/>'
  +'<text x="'+(w/2)+'" y="'+(h2/2+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#FFFFFF">'+txt+'</text></svg></div>';
}
function pNum(txt,col,r,fs){
 fs=fs||60;
 fs=Math.min(fs,Math.floor((r-16)*1.2));
 return '<div class="fe" style="width:'+(r*2)+'px;height:'+(r*2)+'px;"><svg viewBox="0 0 '+r*2+' '+r*2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<circle cx="'+r+'" cy="'+r+'" r="'+(r-6)+'" fill="#FFFFFF" stroke="'+col+'" stroke-width="8"/>'
  +'<text x="'+r+'" y="'+(r+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#2E3A28">'+txt+'</text></svg></div>';
}
function pSolid(txt,col,r,fs){
 fs=fs||62;
 fs=Math.min(fs,Math.floor((r-16)*1.2));
 return '<div class="fe" style="width:'+(r*2)+'px;height:'+(r*2)+'px;"><svg viewBox="0 0 '+r*2+' '+r*2+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<circle cx="'+r+'" cy="'+r+'" r="'+(r-6)+'" fill="'+col+'" stroke="#FFFFFF" stroke-width="7"/>'
  +'<text x="'+r+'" y="'+(r+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#FFFFFF">'+txt+'</text></svg></div>';
}
function pBook(num,col){
 return '<div class="fe" style="width:180px;height:140px;"><svg viewBox="0 0 180 140" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<path d="M14 24 Q90 4 166 24 L166 116 Q90 96 14 116 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="6"/>'
  +'<path d="M22 30 Q90 12 158 30 L158 108 Q90 90 22 108 Z" fill="'+col+'" stroke="#FFFFFF" stroke-width="4"/>'
  +'<line x1="90" y1="12" x2="90" y2="94" stroke="#FFFFFF" stroke-width="4"/>'
  +'<text x="90" y="86" text-anchor="middle" font-size="56" font-weight="800" fill="#FFFFFF">'+num+'</text></svg></div>';
}
function pPena(){
 return '<div class="fe" style="width:90px;height:160px;"><svg viewBox="0 0 90 160" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<path d="M45 8 Q78 40 66 96 Q56 128 45 140 Q34 128 24 96 Q12 40 45 8 Z" fill="#F5A93B" stroke="#FFFFFF" stroke-width="5"/>'
  +'<path d="M30 96 Q45 86 60 96 L45 140 Z" fill="#FFF6E8" stroke="#FFFFFF" stroke-width="3"/>'
  +'<path d="M41 132 L45 152 L49 132 Z" fill="#8A5A28" stroke="#FFFFFF" stroke-width="2"/></svg></div>';
}
function pScroll(txt){
 const fs=txt.length<=2?56:36;
 return '<div class="fe" style="width:260px;height:110px;"><svg viewBox="0 0 260 110" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<rect x="30" y="14" width="200" height="82" rx="10" fill="#FFF6E8" stroke="#D8CBA8" stroke-width="5"/>'
  +'<rect x="14" y="20" width="30" height="70" rx="14" fill="#FFEBC9" stroke="#D8CBA8" stroke-width="5"/>'
  +'<rect x="216" y="20" width="30" height="70" rx="14" fill="#FFEBC9" stroke="#D8CBA8" stroke-width="5"/>'
  +'<text x="130" y="'+(55+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="#2E3A28">'+txt+'</text></svg></div>';
}
function pCard(num,word){
 return '<div class="fe" style="width:220px;height:170px;"><svg viewBox="0 0 220 170" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<rect x="8" y="8" width="204" height="154" rx="16" fill="#FFFFFF" stroke="#F5A93B" stroke-width="8"/>'
  +'<text x="110" y="84" text-anchor="middle" font-size="62" font-weight="800" fill="#2E3A28">'+num+'</text>'
  +'<rect x="26" y="104" width="168" height="42" rx="21" fill="#2FBF8F"/>'
  +'<text x="110" y="132" text-anchor="middle" font-size="30" font-weight="800" fill="#FFFFFF">'+word+'</text></svg></div>';
}
function pInk(){
 return '<div class="fe" style="width:90px;height:80px;"><svg viewBox="0 0 90 80" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">'
  +'<rect x="15" y="34" width="60" height="40" rx="10" fill="#3D8BE8" stroke="#FFFFFF" stroke-width="4"/>'
  +'<rect x="27" y="20" width="36" height="18" rx="8" fill="#2E3A28" stroke="#FFFFFF" stroke-width="4"/>'
  +'<path d="M45 30 Q38 42 45 48 Q52 42 45 30 Z" fill="#2E3A28"/></svg></div>';
}
"""

CAST_MW = """const CAST={
  RIA:{name:'RIA',col:'#F0417C'},
  DENI:{name:'DENI',col:'#2FBF8F'},
  MIRA:{name:'MIRA',col:'#F5A93B'},
  PAK:{name:'PAK TULIS',col:'#3D8BE8'}
};"""

FIELDS_MW = """const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#FFF6E8 0%,rgba(255,246,232,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#E8F7EF 0%,rgba(232,247,239,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#EAF2F7 0%,rgba(234,242,247,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFEBC9 0%,rgba(255,235,201,0) 70%)'}
];"""

DOTS_MW = ("const cols=['rgba(240,65,124,.15)','rgba(47,191,143,.15)',"
           "'rgba(61,139,232,.13)','rgba(245,169,59,.18)'];")

CSS_HARD = """
/* RESPONSIVE TYPOGRAPHY v2 (hardening profesional): nol overflow
   horizontal; semua teks menyesuaikan lebar viewport (clamp()),
   membungkus rapi (overflow-wrap), tanpa teks terpotong kiri/kanan */
html,body{overflow-x:hidden;max-width:100%;margin:0;padding:0;}
body{position:fixed;inset:0;overflow:hidden;overflow-x:hidden;
  overflow-y:hidden;}
.ptx{font-size:clamp(40px,10.2vw,110px)!important;line-height:1.08;
  max-width:96vw;overflow-wrap:break-word;word-wrap:break-word;}
.ttime{font-size:clamp(22px,3.15vw,34px)!important;max-width:94vw;
  overflow-wrap:break-word;word-wrap:break-word;}
#etag{font-size:clamp(24px,3.5vw,38px)!important;max-width:94vw;
  overflow-wrap:break-word;word-wrap:break-word;}
.scap,.cap,.suben{max-width:92vw;overflow-wrap:break-word;
  word-wrap:break-word;white-space:normal;}
#qnote,.note,.fnotes>div{max-width:88vw;overflow-wrap:break-word;
  word-wrap:break-word;white-space:normal;}
#wm{font-size:clamp(24px,2.2vw,26px);max-width:96vw;
  overflow-wrap:break-word;}
.kcell{max-width:100%;overflow-wrap:break-word;}
.klabel,.kkicker{max-width:94vw;overflow-wrap:break-word;
  white-space:normal;}
*{min-width:0;}
"""


def emit_prop(p, k):
    fn, *args = p["h"]
    call = fn + "(" + ",".join(
        repr(a) if isinstance(a, str) else js(a) for a in args) + ")"
    parts = [f"html:{call}", f"x:{js(p['x'])}", f"y:{js(p['y'])}",
             f"t0:{js(round(p['t0']*k,2))}", f"t1:{js(round(p['t1']*k,2))}"]
    if "out" in p:
        parts.append(f"out:{js(round(p['out']*k,2))}")
    if "fn" in p:
        parts.append(f"fn:'{p['fn']}'")
    # papan/stempel = papan tanda FOREGROUND: teks selalu terbaca
    if fn in ("pBoard", "pStamp") and not p.get("front"):
        parts.append("front:1")
    return "{" + ",".join(parts) + "}"


def emit_cast(c, k):
    parts = [f"who:'{c['who']}'", f"x0:{js(c['x0'])}", f"x1:{js(c['x1'])}",
             f"t0:{js(round(c['t0']*k,2))}", f"t1:{js(round(c['t1']*k,2))}"]
    if "dir" in c:
        parts.append(f"dir:{c['dir']}")
    acts = []
    for a in c["acts"]:
        sc = [js(round(a[0]*k, 2)), js(round(a[1]*k, 2)), repr(a[2])]
        if len(a) > 3:
            sc.append(js(a[3]))
        acts.append("[" + ",".join(sc) + "]")
    parts.append("acts:[" + ",".join(acts) + "]")
    return "{" + ",".join(parts) + "}"


def emit_cfg(mi, cfg):
    shots = []
    for s in cfg["shots"]:
        shots.append("[" + ",".join(js(x) for x in s) + "]")
    cast = ",".join(emit_cast(c, 1.0) for c in cfg["cast"])
    props = ",".join(emit_prop(p, 1.0) for p in cfg["props"])
    return (f"{{mi:{mi},bg:'{cfg['bg']}',gY:{js(cfg['gY'])},"
            f"shots:[{','.join(shots)}],cast:[{cast}],props:[{props}]}}")


def build(part):
    data = PART_DATA[part]
    TM = json.loads((HERE / f"timing_p{part}.json").read_text())
    n = len(TM["m"])
    assert n == len(data["msgs"]) == len(PART_CFGS[part])

    # ---------- core: template teruji + kunci baru seri MW ----------
    core = CORE_TEMPLATE
    core = replace_first_comment(core, COMMENT_CORE)
    cast_old = ("const CAST={\n"
                "  BUGU:{name:'BU GURU',col:'#3D8BE8'},\n"
                "  KIKI:{name:'KIKI',col:'#F0417C'},\n"
                "  TATA:{name:'TATA',col:'#2FBF8F'},\n"
                "  LOLO:{name:'LOLO',col:'#9B7BF5'},\n"
                "  BOBI:{name:'BOBI',col:'#F58A3D'},\n"
                "  MOMO:{name:'MOMO',col:'#B87503'}\n};")
    core = patch(core, [
        (cast_old, CAST_MW),
        ("""const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#D8F2D0 0%,rgba(216,242,208,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#FFE9C9 0%,rgba(255,233,201,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#DCF0FF 0%,rgba(220,240,255,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF1C0 0%,rgba(255,241,192,0) 70%)'}
];""", FIELDS_MW),
        ("const cols=['rgba(240,65,124,.16)','rgba(47,191,143,.18)',"
         "'rgba(61,139,232,.15)','rgba(255,201,77,.24)'];", DOTS_MW),
        ("ar.textContent='=';", "ar.textContent=f.sep||'=';"),
    ], "core")
    for old_cast in ("BUGU", "KIKI", "TATA", "LOLO", "BOBI", "MOMO"):
        assert old_cast not in core, f"core masih ada pemain lama {old_cast}"

    # ---------- head ----------
    head = (SRC / "frag_head.html").read_text()
    head = replace_first_comment(head, COMMENT_CORE.replace(
        "SISTEM DESAIN", "CSS SISTEM DESAIN"))
    head = patch(head, [
        ('<span id="fkick_t">ANGKA TK</span>',
         '<span id="fkick_t">BACA TULIS BILANGAN</span>'),
        ('<div id="etag">KUASAI MATEMATIKA JADI LEBIH MUDAH..</div>',
         f'<div id="etag">{data["etag"]}</div>'),
        ('<div id="wm">KUASAI MATEMATIKA DI AKIOMIDA.COM</div>',
         f'<div id="wm">{WM_NEW}</div>'),
        ("letter-spacing:.34em;text-indent:.34em;\n  font-size:26px}",
         "letter-spacing:.2em;text-indent:.2em;\n  font-size:24px}"),
        ("MISI DARI BU GURU", "MISI DARI PAK TULIS"),
    ], "head")
    assert "</style>" in head, "head tanpa </style>"
    k = head.rfind("</style>")
    head = head[:k] + CSS_HARD + head[k:]
    for bad in ("KUASAI", "PENGGEMAR", "BU GURU"):
        assert bad not in head, f"head masih ada {bad}"
    assert "CERIA" not in head and not re.search(r"\bTK\b", head), \
        "head masih ada TK/CERIA"
    for must in ("clamp(", "overflow-x:hidden", "overflow-wrap"):
        assert must in head, f"hardening tipografi hilang: {must}"

    # ---------- rig karakter (tanpa film, tanpa dunia lama) ----------
    kid = (HERE / "frag_kid_mw.js").read_text()

    # ---------- latar ----------
    scene = (SRC / "frag_scene.js").read_text()
    scene = replace_first_comment(scene, COMMENT_CORE)
    scene = patch(scene, [
        ("pagi gerbang TK:", "pagi gerbang:"),
        ("kelas TK:", "kelas:"),
        ("ruang makan TK:", "ruang makan:"),
        ('<text x="810" y="450" text-anchor="middle" font-size="46" '
         'font-weight="800" fill="#F0417C">KUE TK</text>',
         '<text x="810" y="450" text-anchor="middle" font-size="38" '
         'font-weight="800" fill="#F0417C">KUE AKIOMIDA</text>'),
    ], "scene")
    scene = scene.split("window.SCENEBUILD=[];")[0]
    assert "CERIA" not in scene and not re.search(r"\bTK\b", scene), \
        "scene masih ada TK/CERIA"

    # ---------- render + endcard NON-MEMBALAP ----------
    render = (SRC / "frag_render.js").read_text()
    render = replace_first_comment(render, COMMENT_CORE)
    render = patch(render, [
        ('<div class="ptx" style="top:40%;font-size:110px">'
         'AYO<br>BERHITUNG</div>',
         '<div class="ptx" style="top:40%;'
         'font-size:clamp(40px,10.2vw,110px)">'
         f'{data["title"]}</div>'),
        ('<div class="ttime" style="top:calc(40% + 300px);font-size:44px">'
         'PENGENALAN BILANGAN DI TK CERIA</div>',
         '<div class="ttime" style="top:calc(40% + 300px);'
         'font-size:clamp(24px,3.5vw,38px)">'
         f'{data["intro_tag"]}</div>'),
        ('<div class="ttime" style="top:calc(42% + 220px);font-size:34px">'
         'UNTUK ANAK HEBAT PENGGEMAR ANGKA</div>',
         '<div class="ttime" style="top:calc(42% + 220px);'
         'font-size:clamp(22px,3.15vw,34px)">'
         'SITUS MATEMATIKA KITA SEMUA</div>'),
        # endcard berurutan: mark, lalu url, lalu tag - nol kalimat balapan
        ("const k1=eio(seg(t,TM.end[0]+0.35,0.7));",
         "const k1=eio(seg(t,TM.end[0]+1.2,0.7));"),
        ("etagEl.style.opacity=eio(seg(t,TM.end[0]+0.75,0.6)).toFixed(3);",
         "etagEl.style.opacity=eio(seg(t,TM.end[0]+2.3,0.6)).toFixed(3);"),
    ], "render")
    for bad in ("KUASAI", "PENGGEMAR", "AYO BERHITUNG", "CERIA",
                "BU GURU"):
        assert bad not in render, f"render masih ada {bad}"
    assert not re.search(r"\bTK\b", render), "render masih ada TK"

    # ---------- data per part ----------
    msgs = []
    for i, (who, stamp, kind, txt) in enumerate(data["msgs"]):
        if kind == "photo":
            msgs.append(f"{{t0:TM.m[{i}], who:'{who}', stamp:'{stamp}', "
                        f"kind:'photo', cap:'{txt}'}}")
        else:
            msgs.append(f"{{t0:TM.m[{i}], who:'{who}', stamp:'{stamp}', "
                        f"text:'{txt}'}}")
    f = data["flash"]
    fjs = ["t0:TM.flash[0][0]", "t1:TM.flash[0][1]",
           f"kick:'{f['kick']}'", f"title:'{f['title']}'", f"en:'{f['en']}'",
           f"ruler:'{f['ruler']}'"]
    if f["ruler"] == "duo":
        fjs += [f"duoA:'{f['duoA']}'", f"duoLabA:'{f['duoLabA']}'",
                f"duoB:'{f['duoB']}'", f"duoLabB:'{f['duoLabB']}'"]
        if "sep" in f:
            fjs.append(f"sep:'{f['sep']}'")
    fjs += ["lines:[" + ",".join(f"'{x}'" for x in f["lines"]) + "]",
            "notes:[" + ",".join(f"'{x}'" for x in f["notes"]) + "]"]
    soal_js = "[" + ",".join(f"'{s}'" for s in data["soal"]) + "]"
    core = (core
            .replace("{MSGS}", ",\n".join(msgs))
            .replace("{FLASHES}", "{" + ",".join(fjs) + "}")
            .replace("{SOAL}", soal_js)
            .replace("{QNOTE}", "BANTUAN DARI PAK TULIS"))

    # ---------- koreografi MW ----------
    cfgs = [emit_cfg(mi, cfg) for mi, cfg in enumerate(PART_CFGS[part])]
    last_cfg = PART_CFGS[part][-1]
    assert all(p["h"][0] != "pStamp" for p in last_cfg["props"]), \
        "klip penutup harus tenang: tanpa stempel"
    cfg_js = (CFG_JS
              + "const CFGS=[" + ",\n".join(cfgs) + "];\n"
              + "window.SCENEBUILD=[];\n"
              + "CFGS.forEach(cfg=>{ SCENEBUILD[cfg.mi]=mkSceneFactory(cfg); });\n")

    tm_js = ("/* TIMING SERI AKIOMIDA MEMBACA-MENULIS PART " + str(part) +
             " - dari durasi voice (timeline_mw.py) */\n"
             "const TM=" +
             json.dumps(TM, separators=(",", ":"), ensure_ascii=False) + ";\n")
    engine = head + tm_js + core + kid + scene + cfg_js + render
    pdir = HERE / f"p{part}"
    pdir.mkdir(parents=True, exist_ok=True)
    (pdir / "engine.html").write_text(engine)
    for banned in ("KIKI", "TATA", "LOLO", "BOBI", "MOMO", "BUGU",
                   "BEBEK", "GERBONG", "SEKOLAH AKIOMIDA", "BU GURU",
                   "AYO BERHITUNG", "ANGKA DAN LAMBANG", "KUASAI",
                   "PENGGEMAR", "CERIA", "MIKDAD", "BAMA", "JULIUS",
                   "MBAH", "LADANG", "LEMBAH MENARA", "DUSUN",
                   "NILAI TEMPAT", "KAMPUNG", "pTower", "pHouse",
                   "pBundle"):
        assert banned not in engine, f"engine p{part} masih ada {banned}"
    assert not re.search(r"\bTK\b", engine), \
        f"engine p{part} masih ada penanda TK"
    print(f"engine p{part}: {(pdir/'engine.html').stat().st_size//1024} KB, "
          f"{n} momen (tanpa film), latar {PART_CFGS[part][0]['bg']}, "
          f"judul {data['title']!r}, tipografi clamp+autofit, "
          f"ending non-membalap")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    build(ap.parse_args().part)
