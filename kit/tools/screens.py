# Screenshots van een gebouwde demo op 1440, 390 en 320 breed (full page). Gebruik:
#   python3 tools/screens.py <map-met-gebouwde-demo's> <slug> <uitmap>
import sys, subprocess, time, os, shutil
from playwright.sync_api import sync_playwright
root, slug, uit = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(uit, exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '4391', '-d', root], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
chrome = shutil.which('google-chrome') or shutil.which('chromium')
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
        for w in (1440, 390, 320):
            pg = b.new_page(viewport={'width': w, 'height': 900 if w > 500 else 844}, device_scale_factor=1)
            pg.goto(f'http://localhost:4391/{slug}/', wait_until='networkidle')
            pg.evaluate("""async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); }""")
            pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
            pg.wait_for_function('[...document.images].every(i => i.complete && i.naturalWidth > 0)', timeout=15000)
            pg.wait_for_timeout(300)
            breed = pg.evaluate('document.documentElement.scrollWidth')
            pg.screenshot(path=f'{uit}/{slug}-{w}.png', full_page=True)
            pg.screenshot(path=f'{uit}/{slug}-{w}-boven.png')
            print(f'{w}px: scrollWidth {breed}' + ('  <-- HORIZONTAAL SCROLLEN' if breed > w else ''))
        b.close()
finally:
    srv.terminate()
