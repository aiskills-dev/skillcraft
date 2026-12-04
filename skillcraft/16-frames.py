"""Renderiza quadros: page.render(t) no Chrome, 1 processo por faixa de quadros."""
import json, subprocess, sys
from pathlib import Path

def worker(page_url, out, a, b, step, fps, chrome, dump_events):
    from playwright.sync_api import sync_playwright
    out = Path(out); (out / "fr").mkdir(exist_ok=True)
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=chrome, args=["--no-sandbox"]) if chrome else p.chromium.launch()
        pg = br.new_page(viewport={"width": 720, "height": 1280})
        pg.on("pageerror", lambda e: print("ERRO JS", e))
        pg.goto(page_url); pg.wait_for_timeout(600)
        if dump_events: (out / "events.json").write_text(json.dumps(pg.evaluate("window.EVENTS")))
        for n in range(a, b, step):
            pg.evaluate(f"render({n / fps})")
            pg.screenshot(path=str(out / f"fr/{n:05d}.jpg"), type="jpeg", quality=93)
        br.close()

if __name__ == "__main__":
    page_url, out, a, b, step, fps, chrome, ev = sys.argv[1:9]
    worker(page_url, out, int(a), int(b), int(step), int(fps), chrome if chrome != "-" else None, ev == "1")
