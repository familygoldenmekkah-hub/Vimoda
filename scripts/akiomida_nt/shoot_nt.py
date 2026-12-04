#!/usr/bin/env python3
"""Frame shooter seri Akiomida: python3 shoot_pb.py <part> [fps]
Engine + timing dari p<part>/, frame ke /tmp/render/portrait/frames/."""
import base64
import json
import pathlib
import sys
import time

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
FONTS = HERE.parent / "vimoda24rp" / "fonts"
OUT = pathlib.Path("/tmp/render")

POPPINS = {400: "Poppins-Regular.ttf", 500: "Poppins-Medium.ttf",
           600: "Poppins-SemiBold.ttf", 700: "Poppins-Bold.ttf",
           800: "Poppins-ExtraBold.ttf"}


def font_css() -> str:
    rules = []
    for w, fname in POPPINS.items():
        p = FONTS / fname
        if p.exists():
            b64 = base64.b64encode(p.read_bytes()).decode()
            rules.append(
                "@font-face{font-family:'Poppins';font-style:normal;"
                f"font-weight:{w};src:url(data:font/ttf;base64,{b64}) format('truetype');}}"
            )
    jm = FONTS / "JetBrainsMono.ttf"
    if jm.exists():
        b64 = base64.b64encode(jm.read_bytes()).decode()
        rules.append(
            "@font-face{font-family:'JetBrains Mono';font-style:normal;"
            f"font-weight:100 800;src:url(data:font/ttf;base64,{b64}) format('truetype');}}"
        )
    return "\n".join(rules)


def main():
    part = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    fps = float(sys.argv[2]) if len(sys.argv) > 2 else 30.0
    pdir = HERE / f"p{part}"
    dur = json.loads((pdir / "timing.json").read_text())["dur"]
    total = int(round(dur * fps))

    html = (pdir / "engine.html").read_text().replace("/*__FONTS__*/",
                                                      font_css())
    od = OUT / "portrait" / "frames"
    od.mkdir(parents=True, exist_ok=True)
    for old in od.glob("*.jpg"):
        old.unlink()  # frame part sebelumnya terlarang ikut terencode
    (OUT / "portrait" / "engine.html").write_text(html)

    vw, vh = 1080, 1920
    with sync_playwright() as p:
        browser = p.chromium.launch(
            args=["--no-sandbox", "--allow-file-access-from-files",
                  "--force-device-scale-factor=1", "--hide-scrollbars"])
        page = browser.new_page(viewport={"width": vw, "height": vh})
        url = (OUT / "portrait" / "engine.html").as_uri()
        page.goto(url)
        page.wait_for_function("window.__ready === true")
        page.evaluate("document.fonts.ready.then(() => true)")
        page.evaluate("renderFrame(0)")
        page.screenshot(path=str(od / "warm.jpg"), type="jpeg", quality=92)

        t0 = time.time()
        n = 0
        for f in range(total):
            t = f / fps
            page.evaluate(f"renderFrame({t:.6f})")
            page.screenshot(path=str(od / f"{f:05d}.jpg"), type="jpeg",
                            quality=92)
            n += 1
            if n % 120 == 0:
                el = time.time() - t0
                print(f"[p{part}] {n}/{total} frame, {el:.1f}s, "
                      f"avg {el/n*1000:.0f} ms/frame", flush=True)
        el = time.time() - t0
        print(f"[p{part}] SELESAI {n} frame dalam {el:.1f}s "
              f"= {el/max(n,1)*1000:.0f} ms/frame", flush=True)
        browser.close()


if __name__ == "__main__":
    main()
