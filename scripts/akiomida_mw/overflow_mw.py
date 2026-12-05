#!/usr/bin/env python3
"""AUDIT OVERFLOW HORIZONTAL + TIPOGRAFI RESPONSIF (wajib lolos
sebelum render). Memeriksa engine pada SEMUA momen kunci:
- tidak ada elemen berteks yang melewati batas kiri/kanan viewport
  (toleransi 6px);
- dokumen tidak boleh punya scroll horizontal (scrollWidth <= 1080);
- teks hidup >= 24px (dipindah dari fontcheck agar satu audit penuh).
Deterministik memakai renderFrame(t). Exit 1 bila ada pelanggaran."""
import asyncio
import json
import sys
from pathlib import Path

ENGINE = sys.argv[1] if len(sys.argv) > 1 else "p1/engine.html"

CHECK_JS = r"""
() => {
  const W = 1080, TOL = 6;
  const offenders = [];
  const hasOwnText = (el) => Array.from(el.childNodes).some(
    (n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const all = document.querySelectorAll('body *');
  for (const el of all) {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    if (!hasOwnText(el)) continue;
    if (parseFloat(st.opacity) < 0.5 && el.tagName !== 'svg') continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) continue;
    if (r.left < -TOL || r.right > W + TOL) {
      offenders.push({tag: el.tagName.toLowerCase(),
        cls: String(el.className.baseVal !== undefined
          ? el.className.baseVal : el.className).slice(0, 24),
        txt: el.textContent.trim().slice(0, 22),
        left: Math.round(r.left), right: Math.round(r.right)});
    }
  }
  return {offenders};
}
"""

SMALL_JS = r"""
() => {
  const small = [];
  const hasOwnText = (el) => Array.from(el.childNodes).some(
    (n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  for (const el of document.querySelectorAll('body *')) {
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    if (!hasOwnText(el)) continue;
    if (parseFloat(st.opacity) < 0.5 && el.tagName !== 'svg') continue;
    let fs = parseFloat(st.fontSize);
    if (el.tagName.toLowerCase() === 'text' && (!fs || fs <= 0)) {
      const fa = el.getAttribute('font-size');
      fs = fa ? parseFloat(fa) : 0;
    }
    if (fs && fs < 24) {
      small.push({txt: el.textContent.trim().slice(0, 18),
                  fs: Math.round(fs)});
    }
  }
  return small;
}
"""


async def main():
    from playwright.async_api import async_playwright
    url = Path(ENGINE).resolve().as_uri()
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        pg = await b.new_page(viewport={"width": 1080, "height": 1920})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(url)
        await pg.evaluate("document.fonts.ready.then(() => true)")
        await pg.wait_for_function("window.__ready===true", timeout=20000)
        tm = await pg.evaluate("({m:TM.m, flash:TM.flash, quiz:TM.quiz,"
                               " end:TM.end, dur:TM.dur,"
                               " intro:TM.intro})")
        times = [tm["intro"][1][0] + 0.9]
        for m in tm["m"]:
            times.append(m + 1.5)
        times += [tm["flash"][0][0] + 1.5, tm["flash"][0][1] - 0.3,
                  tm["quiz"][0] + 1.2, tm["end"][0] + 1.2,
                  tm["end"][0] + 2.5, tm["dur"] - 1.5]
        bad_total = []
        for t in times:
            await pg.evaluate(f"renderFrame({t:.4f})")
            res = await pg.evaluate(CHECK_JS)
            for o in res["offenders"]:
                bad_total.append((round(t, 1), o))
        sx = await pg.evaluate(
            "window.scrollTo(420,0); window.scrollX")
        sy = await pg.evaluate(
            "window.scrollTo(0,600); window.scrollY")
        small = await pg.evaluate(SMALL_JS)
        await b.close()
    if errs:
        print(f"JS error: {errs[:2]}")
        sys.exit(1)
    if bad_total:
        print(f"OVERFLOW ({len(bad_total)}):")
        for t, o in bad_total[:12]:
            print(f"  t={t} {json.dumps(o, ensure_ascii=False)}")
        sys.exit(1)
    if small:
        print(f"TEKS KECIL (<24px): {small[:8]}")
        sys.exit(1)
    if sx != 0 or sy != 0:
        print(f"halaman BISA digulir (scrollX={sx}, scrollY={sy}) - "
              f"scroll horizontal terjadi")
        sys.exit(1)
    print(f"overflow audit OK: {len(times)} momen, teks dalam batas, "
          f"halaman tak bisa digulir (scrollX=0)")


asyncio.run(main())
