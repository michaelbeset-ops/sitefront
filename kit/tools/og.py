# Maakt og.jpg (1200x630): een screenshot van de HERO van de gebouwde demo, zoals de klant hem ziet,
# zonder de voorstelbalk. Dit is de voorvertoning in WhatsApp. bouw.mjs roept dit vanzelf aan. Los gebruik:
#   python3 tools/og.py <map-met-gebouwde-demo's> <slug> <uitbestand>
import sys, subprocess, time, shutil, socket
from playwright.sync_api import sync_playwright
root, slug, uit = sys.argv[1], sys.argv[2], sys.argv[3]
s = socket.socket(); s.bind(('127.0.0.1', 0)); poort = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(poort), '-b', '127.0.0.1', '-d', root],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
chrome = shutil.which('google-chrome') or shutil.which('chromium')
try:
    for _ in range(40):
        try:
            socket.create_connection(('127.0.0.1', poort), 0.2).close(); break
        except OSError:
            time.sleep(0.1)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=chrome) if chrome else p.chromium.launch()
        pg = b.new_page(viewport={'width': 1440, 'height': 756}, device_scale_factor=1200 / 1440)
        pg.goto(f'http://127.0.0.1:{poort}/{slug}/', wait_until='networkidle')
        pg.evaluate("""async () => {
          await document.fonts.ready;
          for (const el of document.querySelectorAll('p')) {
            if (/Ontwerpvoorstel van Sitefront/.test(el.textContent)) { (el.parentElement || el).style.display = 'none'; break; }
          }
          for (const el of document.querySelectorAll('body *')) {
            const st = getComputedStyle(el);
            if ((st.position === 'fixed' || st.position === 'sticky') && el.getBoundingClientRect().top > 300) el.style.display = 'none';
          }
          document.querySelectorAll('img').forEach(i => i.loading = 'eager');
          window.scrollTo(0, 0);
        }""")
        pg.wait_for_function('[...document.images].filter(i => i.getBoundingClientRect().top < 756).every(i => i.complete && i.naturalWidth > 0)', timeout=15000)
        pg.wait_for_timeout(400)
        pg.screenshot(path=uit, type='jpeg', quality=76)
        b.close()
    print('og.jpg: screenshot van de hero')
finally:
    srv.terminate()
