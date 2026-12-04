#!/usr/bin/env python3
"""RAKIT ENGINE per part SERI AKIOMIDA "ANGKA DAN LAMBANG BILANGAN".
Sumber: fragmen teruji video 24 + koreografi cfgs_ab.py. LABEL SERI
BARU TANPA KLAIM (aturan pemilik): watermark = AKIOMIDA.COM - SITUS
MATEMATIKA KITA SEMUA (klaim lama "KUASAI"/"PENGGEMAR ANGKA" dihapus
dan DILARANG oleh QA). Diagram arc kini LAMBANG 0 SAMPAI 9. Output:
p{N}/engine.html."""
import argparse
import json
import re
from pathlib import Path

HERE = Path(__file__).parent
SRC = HERE.parent / "vimoda24rp"

import sys
sys.path.insert(0, str(HERE))
from cfgs_ab import PART_CFGS  # noqa: E402

WM_NEW = "AKIOMIDA.COM - SITUS MATEMATIKA KITA SEMUA"

PART_DATA = {
    1: dict(
        msgs=[("BUGU", "09.00", "photo",
               "KELAS ANGKA SEKOLAH AKIOMIDA DIBUKA: AYO KENAL ANGKA!"),
              ("LOLO", "09.03", "text",
               "Bu Guru, angka itu apa sih? Beda nggak dengan "
               "bilangan?"),
              ("BUGU", "09.05", "text",
               "bilangan itu banyaknya barang, sayang. angka itu "
               "lambang untuk menuliskannya. bilangan tiga ditulis "
               "dengan angka tiga!"),
              ("KIKI", "09.08", "text",
               "ohh, jadi angka itu tulisannya! lihat, ini angka satu: "
               "satu goresan lurus. aku bisa menulisnya!"),
              ("TATA", "09.10", "text",
               "aku bisa angka dua! bentuknya seperti angsa: naik, "
               "melengkung, turun. bilangan dua ditulis dengan angka "
               "dua!"),
              ("LOLO", "09.12", "text",
               "keren! angka satu, dua, tiga bentuknya beda-beda semua. "
               "kalau lambangnya tertukar, bilangannya ikut salah "
               "dong?"),
              ("KIKI", "09.14", "text",
               "ayo latihan menulis di papan: angka satu, dua, tiga. "
               "tulis pelan-pelan biar bentuknya rapi!"),
              ("BUGU", "09.16", "text",
               "mantap! angka itu lambang bilangan. besok kita kenalan "
               "dengan sepuluh lambang sekaligus, dari nol sampai "
               "sembilan!")],
        flash=dict(kick="ANGKA & BILANGAN", title="PASANGAN TULIS",
                   en="the number and its digit", ruler="duo",
                   duoA="3", duoLabA="BILANGAN TIGA", duoB="3",
                   duoLabB="ANGKA 3",
                   lines=["banyaknya barang ditulis dengan lambang"],
                   notes=["BILANGAN = BANYAKNYA",
                          "ANGKA = LAMBANG TULISAN"]),
        soal=["SATU APEL DITULIS DENGAN ANGKA BERAPA?",
              "ANGKA BERAPA SETELAH ANGKA 2?"],
        etag="BERSAMBUNG: PART 2 SEPULUH LAMBANG!",
        intro_tag="PART 1/3 · ANGKA DAN LAMBANG BILANGAN",
        title="KENAL<br>ANGKA",
        film_idx=0),
    2: dict(
        msgs=[("MOMO", "09.18", "photo",
               "BEBEK MAWAR BAWA KARTU ANGKA KE SEKOLAH AKIOMIDA!"),
              ("LOLO", "09.21", "text",
               "wah, kartunya banyak! nol, satu, dua, tiga sampai "
               "sembilan. kok bisa cuma sepuluh untuk semua bilangan?"),
              ("TATA", "09.24", "text",
               "bisa, Lolo! sepuluh lambang itu digabung terus. lambang "
               "satu dan nol digabung jadi tulisan sepuluh. ajaib "
               "kan?"),
              ("TATA", "09.26", "text",
               "coba lihat angka enam dan sembilan. bentuknya mirip, "
               "tapi beda putaran. kalau salah tulis, bilangannya "
               "beda!"),
              ("BOBI", "09.29", "text",
               "Bu Guruuu, kalau kartu angkanya tertukar, tulisannya "
               "ikut salah dong?"),
              ("BUGU", "09.31", "text",
               "iya, Bobi! makanya tulis pelan-pelan dan teliti. angka "
               "yang benar menuliskan bilangan yang benar."),
              ("LOLO", "09.33", "text",
               "aku jadi teliti, Bu! sepuluh lambang ajaib siap "
               "menuliskan semua bilangan!")],
        flash=dict(kick="KARTU AKIOMIDA", title="SEPULUH LAMBANG",
                   en="ten digits: 0 to 9", ruler="arc",
                   lines=["nol, satu, dua sampai sembilan"],
                   notes=["SEPULUH LAMBANG ANGKA",
                          "GABUNG JADI BILANGAN BESAR"]),
        soal=["ADA BERAPA LAMBANG DARI 0 SAMPAI 9?",
              "ANGKA BERAPA SETELAH ANGKA 8?"],
        etag="BERSAMBUNG: PART 3 ANGKA DI SEKITAR KITA!",
        intro_tag="PART 2/3 · ANGKA DAN LAMBANG BILANGAN",
        title="SEPULUH<br>LAMBANG",
        film_idx=1),
    3: dict(
        msgs=[("KIKI", "09.35", "photo",
               "LAGU ANGKA DI SEKOLAH AKIOMIDA: NOL SAMPAI SEMBILAN!"),
              ("TATA", "09.37", "text",
               "sekarang kita cari angka di halaman. lihat, bebek kita "
               "pakai nomor: satu, dua, tiga sampai enam!"),
              ("KIKI", "09.39", "text",
               "angka ada juga di buku: angka halaman! halaman satu, "
               "halaman dua. angka bantu cari tempat cerita!"),
              ("LOLO", "09.41", "text",
               "di depan sekolah ada papan nomor rumah! angkanya "
               "menunjukkan rumah. keren, angka ada di mana-mana!"),
              ("BUGU", "09.43", "text",
               "tantangan terakhir, anak hebat! cocokkan lambang angka "
               "dengan banyaknya bebek di halaman kita!"),
              ("BUGU", "09.45", "text",
               "besok kita bermain menulis bilangan besar di Sekolah "
               "Akiomida. angka itu lambang bilangan, teman menulis "
               "kita. sampai jumpa!")],
        flash=dict(kick="ANGKA AKIOMIDA", title="LAMBANG 0-9",
                   en="digits around us", ruler="arc",
                   lines=["angka ada di jam, buku, dan papan rumah"],
                   notes=["COCOKKAN ANGKA DAN BANYAKNYA",
                          "TULIS PELAN-PELAN"]),
        soal=["BEBEK PAKAI NOMOR 6. ADA BERAPA BEBEK?",
              "JAM DINDING MENUNJUK ANGKA 7. JAM BERAPA?"],
        etag="TUNTAS! ANGKA TEMAN MENULIS KITA",
        intro_tag="PART 3/3 · ANGKA DAN LAMBANG BILANGAN",
        title="ANGKA<br>MANA-MANA",
        film_idx=2),
}

COMMENT_CORE = (
    "/* ---------- SERI AKIOMIDA: ANGKA DAN LAMBANG BILANGAN (3 part, "
    "Sekolah Akiomida) - SISTEM DESAIN CAIR v4 + ANIM v7 ANIME PENUH, "
    "produksi 9:16 SAJA. Hukum: NOL raster, NOL zum, NOL kotak; "
    "CAPANIME; teks >= 24px; zona bawah aman; semua waktu dari TM. "
    "---------- */")


def patch(src, subs, name):
    out = src
    for old, new in subs:
        n = out.count(old)
        assert n == 1, f"{name}: pola {old[:60]!r} muncul {n}x (harus 1x)"
        out = out.replace(old, new)
    return out


def replace_first_comment(src, new_comment):
    return re.sub(r"/\* ---------- .*?---------- \*/", new_comment,
                  src, count=1, flags=re.S)


def js(v):
    if isinstance(v, float):
        return f"{v:g}"
    return str(v)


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
    if "x0" in p:
        parts.append(f"x0:{js(p['x0'])}")
    if p.get("front"):
        parts.append("front:1")
    if "wob" in p:
        parts.append(f"wob:{js(p['wob'])}")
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


def emit_cfg(mi, cfg, k):
    shots = []
    for i, s in enumerate(cfg["shots"]):
        if i == 0:
            shots.append("[" + ",".join(js(x) for x in s) + "]")
        else:
            shots.append("[" + ",".join(
                [js(round(s[0]*k, 2))] + [js(x) for x in s[1:]]) + "]")
    cast = ",".join(emit_cast(c, k) for c in cfg["cast"])
    props = ",".join(emit_prop(p, k) for p in cfg["props"])
    return (f"{{mi:{mi},bg:'{cfg['bg']}',gY:{js(cfg['gY'])},"
            f"shots:[{','.join(shots)}],cast:[{cast}],props:[{props}]}}")


CORE_TEMPLATE = """const ORIENT='portrait';
const W=1080,H=1920;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const seg=(t,a,d)=>d>0?(t-a)/d:0;
const smz=(t,a,d)=>{const x=clamp(seg(t,a,d),0,1);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x,0,1);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry32(240702);
const FIELDS=[
 {x:-260,y:-200,s:980,g:'radial-gradient(circle,#D8F2D0 0%,rgba(216,242,208,0) 70%)'},
 {x:420,y:120,s:900,g:'radial-gradient(circle,#FFE9C9 0%,rgba(255,233,201,0) 70%)'},
 {x:-160,y:900,s:1000,g:'radial-gradient(circle,#DCF0FF 0%,rgba(220,240,255,0) 70%)'},
 {x:340,y:1500,s:920,g:'radial-gradient(circle,#FFF1C0 0%,rgba(255,241,192,0) 70%)'}
];
FIELDS.forEach(f=>{
  const el=document.createElement('div');
  el.className='field';
  el.style.cssText+=`width:${f.s}px;height:${f.s}px;left:${f.x}px;top:${f.y}px;background:${f.g};`;
  document.getElementById('sky').appendChild(el);
  f.el=el;
});
const DOTS=[];
for(let i=0;i<20;i++){
  const d=document.createElement('div');
  d.className='dot';
  const s=8+Math.round(rnd()*16);
  const cols=['rgba(240,65,124,.16)','rgba(47,191,143,.18)','rgba(61,139,232,.15)','rgba(255,201,77,.24)'];
  d.style.cssText+=`width:${s}px;height:${s}px;left:${Math.round(rnd()*(W-60)+30)}px;top:${Math.round(rnd()*(H-60)+30)}px;background:${cols[i%4]};`;
  document.getElementById('dots').appendChild(d);
  DOTS.push({el:d,ph:i*1.13});
}
const PD=[];
for(let i=0;i<TM.div.length;i++){
  const segE=document.createElement('div');
  segE.className='pd';
  const fl=document.createElement('div');
  fl.className='pf';
  segE.appendChild(fl);
  document.getElementById('prog').appendChild(segE);
  PD.push(fl);
}
const CAST={
  BUGU:{name:'BU GURU',col:'#3D8BE8'},
  KIKI:{name:'KIKI',col:'#F0417C'},
  TATA:{name:'TATA',col:'#2FBF8F'},
  LOLO:{name:'LOLO',col:'#9B7BF5'},
  BOBI:{name:'BOBI',col:'#F58A3D'},
  MOMO:{name:'MOMO',col:'#B87503'}
};
const PAL=['#F0417C','#FFC94D','#2FBF8F','#3D8BE8','#9B7BF5'];
function cfield(){
  let s='';
  s+='<ellipse cx="180" cy="300" rx="330" ry="300" fill="#D8F2D0" opacity=".55"/>';
  s+='<ellipse cx="920" cy="620" rx="320" ry="290" fill="#FFE9C9" opacity=".6"/>';
  s+='<ellipse cx="220" cy="1500" rx="330" ry="300" fill="#DCF0FF" opacity=".5"/>';
  s+='<ellipse cx="880" cy="1700" rx="300" ry="270" fill="#FFF1C0" opacity=".55"/>';
  return s;
}
function confettiC(pts){
  let s='';
  pts.forEach(p=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="'+PAL[p[3]%5]+'" opacity=".5"/>'});
  return s;
}
const MSGS=[
{MSGS}
];
const FLASHES=[
{FLASHES}
];
function mkDiagram(f){
  const wrap=document.createElement('div');
  wrap.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:26px;width:100%;';
  if(f.ruler==='arc'){
    const row=document.createElement('div');
    row.style.cssText+='display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;';
    const cells=[];
    for(let i=0;i<10;i++){
      const hi=i===9;
      const c=document.createElement('div');
      c.className='kcell'+(hi?' hi':'');
      const s=hi?112:78;
      c.style.cssText+=`width:${s}px;height:${s}px;font-size:${hi?54:38}px;`;
      c.textContent=i;
      row.appendChild(c);
      cells.push(c);
    }
    wrap.appendChild(row);
    const lab=document.createElement('div');
    lab.className='klab';
    lab.style.cssText+='font-size:34px;';
    lab.textContent='LAMBANG ANGKA 0 SAMPAI 9';
    wrap.appendChild(lab);
    return {wrap,cells,kind:'arc'};
  }
  const mk=(val,lab,col,hi)=>{
    const box=document.createElement('div');
    box.style.cssText+='display:flex;flex-direction:column;align-items:center;gap:10px;';
    const c=document.createElement('div');
    c.className='kcell'+(hi?' hi':'');
    c.style.cssText+='width:170px;height:170px;font-size:74px;';
    if(!hi) c.style.cssText+='border:6px solid '+col+';';
    c.textContent=val;
    const lb=document.createElement('div');
    lb.className='klab';
    lb.style.cssText+='font-size:34px;';
    lb.textContent=lab;
    box.appendChild(c);
    box.appendChild(lb);
    return box;
  };
  const row=document.createElement('div');
  row.style.cssText+='display:flex;align-items:center;gap:60px;';
  row.appendChild(mk(f.duoA,f.duoLabA,'#3D8BE8',false));
  const ar=document.createElement('div');
  ar.style.cssText+='font-size:64px;color:#F0417C;font-weight:800;';
  ar.textContent='=';
  row.appendChild(ar);
  row.appendChild(mk(f.duoB,f.duoLabB,'#F0417C',true));
  wrap.appendChild(row);
  return {wrap,kind:'duo'};
}
const FLASHBODY=FLASHES.map(f=>{
  const w=document.createElement('div');
  w.style.cssText+='display:none;flex-direction:column;align-items:center;gap:inherit;width:100%;';
  const R=mkDiagram(f);
  w.appendChild(R.wrap);
  const lines=f.lines.map(tx=>{
    const ln=document.createElement('div');
    ln.className='fl';
    ln.innerHTML='<span class="fdot"></span><span>'+tx+'</span>';
    w.appendChild(ln);
    return {el:ln};
  });
  const notes=f.notes.map(tx=>{
    const nn=document.createElement('div');
    nn.className='fnote';
    nn.textContent=tx;
    w.appendChild(nn);
    return {el:nn};
  });
  document.getElementById('fbody').appendChild(w);
  return {w,R,lines,notes,f};
});
const SOAL={SOAL};
const UJIVAL=['1','2','3','4','5','6','7','8','9','10'];
const qhdEl=document.getElementById('qhd');
const qrowsEl=document.getElementById('qrows');
const qnoteEl=document.getElementById('qnote');
const qctaEl=document.getElementById('qcta');
qnoteEl.textContent='{QNOTE}';
const QOPTS=UJIVAL.map(v=>{
  const c=document.createElement('div');
  c.className='qopt';
  c.textContent=v;
  document.getElementById('qgrid').appendChild(c);
  return c;
});
const QROWS=SOAL.map(s=>{
  const r=document.createElement('div');
  r.className='qrow';
  r.textContent=s;
  qrowsEl.appendChild(r);
  return r;
});
const RISES=[];
['0','1','2','3','6','9','10'].forEach((c,i)=>{
  const el=document.createElement('div');
  el.className='rise';
  el.textContent=c;
  el.style.cssText+=`left:${Math.round(rnd()*(W-260)+80)}px;top:${Math.round(rnd()*(H-700)+350)}px;font-size:${52+Math.round(rnd()*44)}px;`;
  document.getElementById('burst').appendChild(el);
  RISES.push({el,ph:i*0.9});
});
const DIVS=TM.div;
const TREES=TM.div.map(d=>{
  const el=document.createElement('div');
  el.className='tr';
  el.innerHTML='<svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+cfield()
   +'<path d="M120 300 q220 -120 380 20 q-160 90 -380 -20 Z" fill="#D8F2D0" opacity=".8"/>'
   +'<path d="M620 1560 q260 -80 340 60 q-180 100 -340 -60 Z" fill="#FFE9C9" opacity=".8"/></svg>'
   +'<div class="ttime">'+d[1]+'</div><div class="tlab">'+d[2]+'</div>';
  document.getElementById('trans').appendChild(el);
  return {el,time:el.querySelector('.ttime'),lab:el.querySelector('.tlab')};
});
"""


def build(part):
    data = PART_DATA[part]
    TM = json.loads((HERE / f"timing_p{part}.json").read_text())
    n = len(TM["m"])
    assert n == len(data["msgs"]), f"klip {n} != msgs {len(data['msgs'])}"

    # ---------- fragmen bersama + rebranding + label baru ----------
    head = (SRC / "frag_head.html").read_text()
    head = replace_first_comment(head, COMMENT_CORE.replace(
        "SISTEM DESAIN", "CSS SISTEM DESAIN"))
    head = patch(head, [
        ('<span id="fkick_t">ANGKA TK</span>',
         '<span id="fkick_t">ANGKA AKIOMIDA</span>'),
        ('<div id="etag">KUASAI MATEMATIKA JADI LEBIH MUDAH..</div>',
         f'<div id="etag">{data["etag"]}</div>'),
        ('<div id="wm">KUASAI MATEMATIKA DI AKIOMIDA.COM</div>',
         f'<div id="wm">{WM_NEW}</div>'),
        ("letter-spacing:.34em;text-indent:.34em;\n  font-size:26px}",
         "letter-spacing:.2em;text-indent:.2em;\n  font-size:24px}"),
    ], "head")
    for bad in ("KUASAI", "PENGGEMAR"):
        assert bad not in head, f"head masih ada klaim lama {bad}"
    assert "CERIA" not in head and not re.search(r"\bTK\b", head), \
        "head masih ada TK/CERIA"

    film = (SRC / "frag_film.js").read_text()
    film = replace_first_comment(film, COMMENT_CORE)
    badge_old = ('\'<text x="110" y="102" text-anchor="middle" '
                 'font-size="44" font-weight="800" fill="#FFFFFF">TK</text>\'\n'
                 "     +'<text x=\"110\" y=\"150\" text-anchor=\"middle\" "
                 'font-size="40" font-weight="800" fill="#FFFFFF">CERIA'
                 "</text></svg>',")
    badge_new = ('\'<text x="110" y="124" text-anchor="middle" '
                 'font-size="34" font-weight="800" fill="#FFFFFF">'
                 'AKIOMIDA</text></svg>\',')
    film = patch(film, [
        ("aksesor kepala blok TK", "aksesor kepala blok"),
        ("bola TK dua-tone", "bola sekolah dua-tone"),
        ("GERBANG TK (m0)", "GERBANG SEKOLAH AKIOMIDA (m0)"),
        ("S4 close badge TK CERIA + semua lompat",
         "S4 close badge sekolah + semua lompat"),
        ("/* badge TK + teks dunia */", "/* badge sekolah + teks dunia */"),
        ("/* badge TK CERIA pop */", "/* badge sekolah pop */"),
        ('font-size="52" font-weight="800" fill="#F0417C">TK CERIA<',
         'font-size="48" font-weight="800" fill="#F0417C">AKIOMIDA<'),
        (badge_old, badge_new),
    ], "film")
    assert "CERIA" not in film and not re.search(r"\bTK\b", film), \
        "film masih ada TK/CERIA"

    film_b = (SRC / "frag_film_b.js").read_text()
    film_b = replace_first_comment(film_b, COMMENT_CORE)
    assert "CERIA" not in film_b and not re.search(r"\bTK\b", film_b), \
        "film_b masih ada TK/CERIA"

    scene = (SRC / "frag_scene.js").read_text()
    scene = replace_first_comment(scene, COMMENT_CORE)
    scene = patch(scene, [
        ("pagi gerbang TK:", "pagi gerbang sekolah:"),
        ("kelas TK:", "kelas sekolah:"),
        ("ruang makan TK:", "ruang makan sekolah:"),
        ('<text x="810" y="450" text-anchor="middle" font-size="46" '
         'font-weight="800" fill="#F0417C">KUE TK</text>',
         '<text x="810" y="450" text-anchor="middle" font-size="38" '
         'font-weight="800" fill="#F0417C">KUE AKIOMIDA</text>'),
    ], "scene")
    scene = scene.split("window.SCENEBUILD=[];")[0]
    assert "CERIA" not in scene and not re.search(r"\bTK\b", scene), \
        "scene masih ada TK/CERIA"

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
    ], "render")
    for bad in ("KUASAI", "PENGGEMAR", "AYO BERHITUNG", "CERIA"):
        assert bad not in render, f"render masih ada {bad}"
    assert not re.search(r"\bTK\b", render), "render masih ada TK"

    # ---------- core per part ----------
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
    fjs += ["lines:[" + ",".join(f"'{x}'" for x in f["lines"]) + "]",
            "notes:[" + ",".join(f"'{x}'" for x in f["notes"]) + "]"]
    soal_js = "[" + ",".join(f"'{s}'" for s in data["soal"]) + "]"
    core = (CORE_TEMPLATE
            .replace("{MSGS}", ",\n".join(msgs))
            .replace("{FLASHES}", "{" + ",".join(fjs) + "}")
            .replace("{SOAL}", soal_js)
            .replace("{QNOTE}", "BANTUAN DARI BU GURU AKIOMIDA"))

    # ---------- koreografi per part ----------
    cfgs = []
    mi = 1  # momen 0 = film pembuka part
    for kind, payload, dref in PART_CFGS[part]:
        if kind == "film":
            continue
        d_new = TM["d"][mi]
        k = 1.0 if dref is None else max(0.6, min(1.4, d_new / dref))
        cfgs.append(emit_cfg(mi, payload, k))
        mi += 1
    assert mi == n, f"cfg {mi} != klip {n}"
    cfg_js = ("const CFGS=[" + ",\n".join(cfgs) + "];\n"
              "window.SCENEBUILD=[];\n"
              f"SCENEBUILD[0]=window.FILMBUILD[{data['film_idx']}];\n"
              "CFGS.forEach(cfg=>{ SCENEBUILD[cfg.mi]=mkSceneFactory(cfg); });\n")

    # ---------- rakit ----------
    tm_js = ("/* TIMING SERI AKIOMIDA ANGKA-LAMBANG PART " + str(part) +
             " - dari durasi voice (timeline_ab.py) */\n"
             "const TM=" +
             json.dumps(TM, separators=(",", ":"), ensure_ascii=False) + ";\n")
    engine = head + tm_js + core + film + film_b + scene + cfg_js + render
    pdir = HERE / f"p{part}"
    pdir.mkdir(parents=True, exist_ok=True)
    (pdir / "engine.html").write_text(engine)
    for banned in ("TK CERIA", "CERIA", "KUASAI", "PENGGEMAR",
                   "AYO BERHITUNG", "GERBONG ANGKA"):
        assert banned not in engine, f"engine p{part} masih ada {banned}"
    assert not re.search(r"\bTK\b", engine), \
        f"engine p{part} masih ada penanda TK"
    print(f"engine p{part}: {(pdir/'engine.html').stat().st_size//1024} KB, "
          f"{n} momen, film {data['film_idx']}, judul {data['title']!r}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--part", type=int, required=True, choices=(1, 2, 3))
    build(ap.parse_args().part)
