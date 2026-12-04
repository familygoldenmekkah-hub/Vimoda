#!/usr/bin/env python3
"""RAKIT ENGINE per part SERI AKIOMIDA "NILAI TEMPAT BILANGAN".
Dunia & karakter BARU (aturan pemilik): DUNIA NILAI TEMPAT dengan
MIKDAD, BAMA, JULIUS, MBAH BILANG; tiga latar SVG baru; NOL film lama
(frag_kid.js hanya rig, frag_scene.js latar) sehingga sumber engine
bersih dari dunia seri terdahulu. Label: AKIOMIDA.COM - SITUS
MATEMATIKA KITA SEMUA. ENDING NON-MEMBALAP: endcard berurutan
(mark -> url -> tag, masing-masing satu napas) + klip penutup tanpa
stempel. Output: p{N}/engine.html."""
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
from cfgs_nt import PART_CFGS  # noqa: E402

WM_NEW = "AKIOMIDA.COM - SITUS MATEMATIKA KITA SEMUA"

PART_DATA = {
    1: dict(
        msgs=[("MBAH", "08.00", "photo",
               "DUNIA NILAI TEMPAT DIBUKA: LADANG TONGKAT!"),
              ("MIKDAD", "08.03", "text",
               "Mbah Bilang, tongkatnya banyak sekali! Ada berapa "
               "kalau dihitung satu-satu?"),
              ("BAMA", "08.05", "text",
               "aku hitung satu-satu: satu, dua, tiga sampai sepuluh! "
               "sepuluh tongkat lepas. capek juga ya!"),
              ("MBAH", "08.08", "text",
               "sekarang ikat sepuluh tongkat itu jadi satu ikatan. "
               "satu ikatan bernama satu puluhan!"),
              ("MIKDAD", "08.10", "text",
               "wah, gampang! sepuluh satuan sama dengan satu puluhan. "
               "aku mau ikat semuanya!"),
              ("JULIUS", "08.12", "text",
               "coba hitung ikatannya, Mikdad: satu puluhan, dua "
               "puluhan. dua puluhan itu sepuluh plus sepuluh, ada "
               "dua puluh tongkat!"),
              ("BAMA", "08.14", "text",
               "aku tahu! bilangan dua puluh tiga ada dua puluhan dan "
               "tiga satuan. dua ikatan plus tiga tongkat lepas!"),
              ("MBAH", "08.16", "text",
               "tepat sekali, Bama! puluhan dan satuan adalah nilai "
               "tempat. nanti kita main menara di lembah sebelah!")],
        flash=dict(kick="LADANG TONGKAT", title="SATU PULUHAN",
                   en="ten ones make one ten", ruler="duo",
                   duoA="10", duoLabA="SATUAN", duoB="1",
                   duoLabB="PULUHAN",
                   lines=["ikat sepuluh tongkat jadi satu ikatan"],
                   notes=["SEPULUH SATUAN = SATU PULUHAN",
                          "HITUNG PULUHAN LEBIH CEPAT"]),
        soal=["SATU IKATAN PULUHAN BERAPA TONGKAT?",
              "DUA PULUH TONGKAT DIIKAT, JADI BERAPA IKATAN?"],
        etag="BERSAMBUNG: PART 2 SUSUN MENARA!",
        intro_tag="PART 1/3 · NILAI TEMPAT BILANGAN",
        title="NILAI<br>TEMPAT"),
    2: dict(
        msgs=[("MBAH", "08.18", "photo",
               "LEMBAH MENARA: SUSUN PULUHAN DAN SATUAN!"),
              ("MIKDAD", "08.21", "text",
               "aku susun dua puluh tiga: dua balok puluhan, tiga "
               "kubus satuan. dua puluhan tiga satuan, jadi dua puluh "
               "tiga!"),
              ("BAMA", "08.24", "text",
               "giliranku! tiga puluhan, dua satuan. eh, ini tiga "
               "puluh dua! baloknya sama banyak, tapi susunannya "
               "beda!"),
              ("JULIUS", "08.26", "text",
               "aku paham! dua puluh tiga dan tiga puluh dua pakai "
               "angka yang sama: dua dan tiga. tapi tempatnya "
               "ditukar, nilainya ikut beda!"),
              ("MIKDAD", "08.29", "text",
               "Mbah Bilang, kalau balok puluhannya ditukar ke tempat "
               "satuan, bisa hancur menaranya dong?"),
              ("MBAH", "08.31", "text",
               "betul, Mikdad! jangan tukar tempatnya. puluhan harus "
               "di tempat puluhan, satuan di tempat satuan."),
              ("BAMA", "08.33", "text",
               "aku jadi teliti! angka sama belum tentu nilai sama, "
               "tergantung tempatnya!")],
        flash=dict(kick="LEMBAH MENARA", title="ANGKA SAMA, NILAI BEDA",
                   en="same digits, different value", ruler="duo",
                   duoA="23", duoLabA="DUA PULUH TIGA", duoB="32",
                   duoLabB="TIGA PULUH DUA", sep="VS",
                   lines=["angka dua dan tiga, tempatnya ditukar"],
                   notes=["TEMPAT MENENTUKAN NILAI",
                          "JANGAN TUKAR TEMPAT"]),
        soal=["BERAPA PULUHAN PADA TIGA PULUH DUA?",
              "BERAPA SATUAN PADA TIGA PULUH DUA?"],
        etag="BERSAMBUNG: PART 3 RUMAH ANGKA!",
        intro_tag="PART 2/3 · NILAI TEMPAT BILANGAN",
        title="SUSUN<br>MENARA"),
    3: dict(
        msgs=[("MBAH", "08.35", "photo",
               "DUSUN RUMAH ANGKA: PULUHAN DAN SATUAN!"),
              ("JULIUS", "08.37", "text",
               "aku titip angka empat di Rumah Puluhan dan angka dua "
               "di Rumah Satuan. jadi empat puluh dua!"),
              ("MIKDAD", "08.39", "text",
               "giliran aku: angka satu di Rumah Puluhan, angka "
               "sembilan di Rumah Satuan. sembilan belas!"),
              ("BAMA", "08.41", "text",
               "wah seru! kalau kedua rumah isi angka satu, jadi "
               "sebelas. satu puluhan satu satuan!"),
              ("MBAH", "08.43", "text",
               "tantangan terakhir: sepuluh balok puluhan diatur "
               "berbaris. ada berapa puluhan semuanya? hitung ya!"),
              ("MBAH", "08.45", "text",
               "besok kita jelajahi ratusan di Dunia Nilai Tempat. "
               "puluhan dan satuan sudah kalian kenal. sampai "
               "jumpa!")],
        flash=dict(kick="DUSUN ANGKA", title="SEPULUH PULUHAN",
                   en="ten tens make one hundred", ruler="duo",
                   duoA="10", duoLabA="PULUHAN", duoB="100",
                   duoLabB="SERATUS",
                   lines=["sepuluh balok puluhan berbaris"],
                   notes=["SEPULUH PULUHAN = SERATUS",
                          "BESOK KITA KENAL RATUSAN"]),
        soal=["SEPULUH BALOK PULUHAN BERAPA BANYAKNYA?",
              "RUMAH SATUAN PADA DUA PULUH EMPAT ANGKA BERAPA?"],
        etag="TUNTAS! NILAI TEMPAT KAWAN KITA!",
        intro_tag="PART 3/3 · NILAI TEMPAT BILANGAN",
        title="RUMAH<br>ANGKA"),
}

COMMENT_CORE = (
    "/* ---------- SERI AKIOMIDA: NILAI TEMPAT BILANGAN (3 part, "
    "Dunia Nilai Tempat: Ladang Tongkat, Lembah Menara, Kampung Rumah "
    "Angka; pemain Mikdad, Bama, Julius, Mbah Bilang) - SISTEM DESAIN "
    "CAIR v4 + ANIM v7 ANIME PENUH, produksi 9:16 SAJA. Hukum: NOL "
    "raster, NOL zum, NOL kotak; CAPANIME; teks >= 24px; zona bawah "
    "aman; semua waktu dari TM; ending endcard berurutan tanpa "
    "membalap. ---------- */")

CFG_JS = """/* ---------- DUNIA NILAI TEMPAT: tiga latar SVG baru +
   pabrik properti nilai tempat (ikatan, tongkat, menara, rumah).
   Semua flat vector ber-outline putih, nol raster, nol zoom. ---------- */
BGANIME.ladang=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1120" fill="#FFE9D2"/>';
 s+=bgSun(860,250,78)+bgCloud(300,240,1.0)+bgCloud(600,400,0.8)+bgCloud(960,460,0.7);
 s+='<path d="M0 980 q260 -150 520 -30 q280 -140 560 -10 L1080 1080 L0 1080 Z" fill="#CBE8B8"/>';
 s+='<rect y="1100" width="1080" height="820" fill="#D8EFC2"/>';
 s+='<rect y="1100" width="1080" height="24" fill="#BFE0A6"/>';
 for(let i=0;i<7;i++){const bx=90+i*150;
   s+='<rect x="'+bx+'" y="'+(1250+(i%2)*160)+'" width="26" height="150" rx="10" fill="#C98A4B" stroke="#FFFFFF" stroke-width="4" transform="rotate('+(i%2?8:-6)+' '+(bx+13)+' '+(1330+(i%2)*160)+')"/>';}
 s+='<rect x="700" y="1240" width="300" height="200" rx="16" fill="#E8C89A" stroke="#FFFFFF" stroke-width="8"/>';
 s+='<rect x="740" y="1290" width="220" height="40" rx="12" fill="#FFFFFF" opacity=".85"/>';
 s+='<text x="850" y="1322" text-anchor="middle" font-size="28" font-weight="800" fill="#8A5A28">PULUHAN</text>';
 s+='<ellipse cx="300" cy="1700" rx="300" ry="80" fill="#F4D9A8" opacity=".7"/>';
 s+='<ellipse cx="800" cy="1820" rx="320" ry="90" fill="#F4D9A8" opacity=".6"/>';
 return s+'</svg>';};
BGANIME.menara=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1120" fill="#E8DEFF"/>';
 s+=bgCloud(240,260,1.0)+bgCloud(700,220,0.9)+bgCloud(950,420,0.7);
 s+='<path d="M0 960 q300 -160 600 -30 q240 -110 480 -10 L1080 1060 L0 1060 Z" fill="#B9AEE8"/>';
 s+='<rect y="1080" width="1080" height="840" fill="#CFC5F2"/>';
 s+='<rect y="1080" width="1080" height="24" fill="#B7AAE4"/>';
 s+='<rect x="120" y="760" width="150" height="330" rx="18" fill="#3D8BE8" stroke="#FFFFFF" stroke-width="7"/>';
 s+='<rect x="140" y="700" width="110" height="60" rx="12" fill="#F0417C" stroke="#FFFFFF" stroke-width="6"/>';
 s+='<rect x="820" y="820" width="150" height="270" rx="18" fill="#9B7BF5" stroke="#FFFFFF" stroke-width="7"/>';
 s+='<rect x="840" y="760" width="110" height="60" rx="12" fill="#FFC94D" stroke="#FFFFFF" stroke-width="6"/>';
 for(let i=0;i<6;i++){const cx=330+i*60;
   s+='<rect x="'+cx+'" y="'+(1420+(i%2)*26)+'" width="44" height="44" rx="10" fill="#F0417C" stroke="#FFFFFF" stroke-width="5"/>';}
 s+='<rect x="300" y="1600" width="480" height="26" rx="13" fill="#8A5A28" stroke="#FFFFFF" stroke-width="5"/>';
 s+='<ellipse cx="260" cy="1780" rx="280" ry="80" fill="#B9AEE8" opacity=".5"/>';
 return s+'</svg>';};
BGANIME.rumah=function(){
 let s='<svg viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">';
 s+='<rect width="1080" height="1120" fill="#DFF6EA"/>';
 s+=bgSun(200,250,74)+bgCloud(640,250,1.0)+bgCloud(900,430,0.7);
 s+='<path d="M0 980 q280 -140 560 -30 q260 -120 520 -10 L1080 1080 L0 1080 Z" fill="#A9DFC0"/>';
 s+='<rect y="1100" width="1080" height="820" fill="#C4E9D2"/>';
 s+='<rect y="1100" width="1080" height="24" fill="#A9D9BC"/>';
 s+='<path d="M120 700 L300 560 L480 700 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="7"/>';
 s+='<rect x="150" y="700" width="300" height="360" rx="16" fill="#FFF4E0" stroke="#FFFFFF" stroke-width="8"/>';
 s+='<rect x="600" y="740" width="300" height="320" rx="16" fill="#FFF4E0" stroke="#FFFFFF" stroke-width="8"/>';
 s+='<path d="M570 740 L750 620 L930 740 Z" fill="#2FBF8F" stroke="#FFFFFF" stroke-width="7"/>';
 s+='<path d="M0 1250 L1080 1250 L980 1920 L100 1920 Z" fill="#F7E9C8"/>';
 s+='<line x1="540" y1="1250" x2="540" y2="1920" stroke="#E8D5A8" stroke-width="10"/>';
 s+='<circle cx="160" cy="1600" r="46" fill="#FFC94D" stroke="#FFFFFF" stroke-width="5"/>';
 s+='<circle cx="920" cy="1680" r="46" fill="#F0417C" stroke="#FFFFFF" stroke-width="5"/>';
 return s+'</svg>';};
function pBundle(){
 let s='<div class="fe" style="width:150px;height:160px;"><svg viewBox="0 0 150 160" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">';
 for(let i=0;i<10;i++){
   s+='<rect x="69" y="12" width="12" height="126" rx="6" fill="#C98A4B" stroke="#FFFFFF" stroke-width="3.5" transform="rotate('+(i*3-13.5)+' 75 138)"/>';}
 s+='<rect x="40" y="48" width="70" height="26" rx="13" fill="#F0417C" stroke="#FFFFFF" stroke-width="3.5"/>';
 return s+'</svg></div>';}
function pSticks(n){
 let s='<div class="fe" style="width:320px;height:110px;"><svg viewBox="0 0 320 110" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">';
 for(let i=0;i<n;i++){
   s+='<rect x="'+(24+i*30)+'" y="16" width="12" height="84" rx="6" fill="#C98A4B" stroke="#FFFFFF" stroke-width="3.5" transform="rotate('+(i*7-24)+' '+(30+i*30)+' 100)"/>';}
 return s+'</svg></div>';}
function pTower(p,t){
 const bars=Math.max(0,p|0), cubes=Math.max(0,t|0);
 const H=bars*40+(cubes?64:24)+40;
 let s='<div class="fe" style="width:260px;height:'+H+'px;"><svg viewBox="0 0 260 '+H+'" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">';
 let y=18;
 for(let i=0;i<bars;i++){
   s+='<rect x="40" y="'+y+'" width="180" height="34" rx="8" fill="#3D8BE8" stroke="#FFFFFF" stroke-width="4.5"/>'
    +'<text x="130" y="'+(y+27)+'" text-anchor="middle" font-size="26" font-weight="800" fill="#FFFFFF">10</text>';
   y+=40;}
 if(cubes){const x0=130-cubes*19;
   for(let i=0;i<cubes;i++){
     s+='<rect x="'+(x0+i*38+4)+'" y="'+(y+8)+'" width="34" height="34" rx="8" fill="#F0417C" stroke="#FFFFFF" stroke-width="4.5"/>';}}
 s+='<rect x="20" y="'+(H-18)+'" width="220" height="16" rx="8" fill="#8A5A28" stroke="#FFFFFF" stroke-width="4"/>';
 return s+'</svg></div>';}
function pHouse(lab,digit){
 let s='<div class="fe" style="width:200px;height:224px;"><svg viewBox="0 0 200 224" width="100%" height="100%" style="overflow:visible" xmlns="http://www.w3.org/2000/svg">';
 s+='<path d="M16 66 L100 8 L184 66 Z" fill="#F58A3D" stroke="#FFFFFF" stroke-width="6"/>'
  +'<rect x="28" y="66" width="144" height="120" rx="12" fill="#FFF4E0" stroke="#FFFFFF" stroke-width="6"/>'
  +'<rect x="66" y="86" width="68" height="68" rx="10" fill="#CFEFFF" stroke="#3D8BE8" stroke-width="5"/>'
  +(digit?'<text x="100" y="136" text-anchor="middle" font-size="46" font-weight="800" fill="#2E3A28">'+digit+'</text>':'')
  +'<rect x="16" y="190" width="168" height="32" rx="16" fill="#2FBF8F" stroke="#FFFFFF" stroke-width="4"/>'
  +'<text x="100" y="213" text-anchor="middle" font-size="24" font-weight="800" fill="#FFFFFF">'+lab+'</text>';
 return s+'</svg></div>';}
"""

CAST_NEW = """const CAST={
  MIKDAD:{name:'MIKDAD',col:'#3D8BE8'},
  BAMA:{name:'BAMA',col:'#F58A3D'},
  JULIUS:{name:'JULIUS',col:'#9B7BF5'},
  MBAH:{name:'MBAH BILANG',col:'#2E6B4F'}
};"""

FIELDS_NEW = """const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#FFE9D2 0%,rgba(255,233,210,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#E8DEFF 0%,rgba(232,222,255,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#DFF6EA 0%,rgba(223,246,234,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF0C9 0%,rgba(255,240,201,0) 70%)'}
];"""

DOTS_NEW = ("const cols=['rgba(240,65,124,.15)','rgba(61,139,232,.14)',"
            "'rgba(47,191,143,.16)','rgba(245,138,61,.18)'];")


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
    # papan/stempel = papan tanda FOREGROUND: teks selalu terbaca,
    # tidak tertutup badan karakter (anti-tertutup)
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

    # ---------- core: template teruji + kunci baru seri NT ----------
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
        (cast_old, CAST_NEW),
        ("""const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#D8F2D0 0%,rgba(216,242,208,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#FFE9C9 0%,rgba(255,233,201,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#DCF0FF 0%,rgba(220,240,255,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF1C0 0%,rgba(255,241,192,0) 70%)'}
];""", FIELDS_NEW),
        ("const cols=['rgba(240,65,124,.16)','rgba(47,191,143,.18)',"
         "'rgba(61,139,232,.15)','rgba(255,201,77,.24)'];", DOTS_NEW),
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
         '<span id="fkick_t">DUNIA NILAI TEMPAT</span>'),
        ('<div id="etag">KUASAI MATEMATIKA JADI LEBIH MUDAH..</div>',
         f'<div id="etag">{data["etag"]}</div>'),
        ('<div id="wm">KUASAI MATEMATIKA DI AKIOMIDA.COM</div>',
         f'<div id="wm">{WM_NEW}</div>'),
        ("letter-spacing:.34em;text-indent:.34em;\n  font-size:26px}",
         "letter-spacing:.2em;text-indent:.2em;\n  font-size:24px}"),
        ("MISI DARI BU GURU", "MISI DARI MBAH BILANG"),
    ], "head")
    for bad in ("KUASAI", "PENGGEMAR", "BU GURU"):
        assert bad not in head, f"head masih ada {bad}"
    assert "CERIA" not in head and not re.search(r"\bTK\b", head), \
        "head masih ada TK/CERIA"

    # ---------- rig karakter (tanpa film, tanpa dunia lama) ----------
    kid = (HERE / "frag_kid.js").read_text()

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
         '<div class="ptx" style="top:40%;font-size:110px">'
         f'{data["title"]}</div>'),
        ('<div class="ttime" style="top:calc(40% + 300px);font-size:44px">'
         'PENGENALAN BILANGAN DI TK CERIA</div>',
         '<div class="ttime" style="top:calc(40% + 300px);font-size:38px">'
         f'{data["intro_tag"]}</div>'),
        ('<div class="ttime" style="top:calc(42% + 220px);font-size:34px">'
         'UNTUK ANAK HEBAT PENGGEMAR ANGKA</div>',
         '<div class="ttime" style="top:calc(42% + 220px);font-size:34px">'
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
            .replace("{QNOTE}", "BANTUAN DARI MBAH BILANG"))

    # ---------- koreografi NT (k=1, durasi aktor dalam rentang aman) ----------
    cfgs = [emit_cfg(mi, cfg) for mi, cfg in enumerate(PART_CFGS[part])]
    last_cfg = PART_CFGS[part][-1]
    assert all(p["h"][0] != "pStamp" for p in last_cfg["props"]), \
        "klip penutup harus tenang: tanpa stempel"
    cfg_js = (CFG_JS
              + "const CFGS=[" + ",\n".join(cfgs) + "];\n"
              + "window.SCENEBUILD=[];\n"
              + "CFGS.forEach(cfg=>{ SCENEBUILD[cfg.mi]=mkSceneFactory(cfg); });\n")

    tm_js = ("/* TIMING SERI AKIOMIDA NILAI-TEMPAT PART " + str(part) +
             " - dari durasi voice (timeline_nt.py) */\n"
             "const TM=" +
             json.dumps(TM, separators=(",", ":"), ensure_ascii=False) + ";\n")
    engine = head + tm_js + core + kid + scene + cfg_js + render
    pdir = HERE / f"p{part}"
    pdir.mkdir(parents=True, exist_ok=True)
    (pdir / "engine.html").write_text(engine)
    for banned in ("KIKI", "TATA", "LOLO", "BOBI", "MOMO", "BUGU",
                   "BEBEK", "GERBONG", "SEKOLAH AKIOMIDA", "BU GURU",
                   "AYO BERHITUNG", "ANGKA DAN LAMBANG", "KUASAI",
                   "PENGGEMAR", "CERIA", "TK CERIA"):
        assert banned not in engine, f"engine p{part} masih ada {banned}"
    assert not re.search(r"\bTK\b", engine), \
        f"engine p{part} masih ada penanda TK"
    print(f"engine p{part}: {(pdir/'engine.html').stat().st_size//1024} KB, "
          f"{n} momen (tanpa film), latar {PART_CFGS[part][0]['bg']}, "
          f"judul {data['title']!r}, ending non-membalap")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    build(ap.parse_args().part)
