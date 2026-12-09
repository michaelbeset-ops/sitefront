import sys, asyncio
from playwright.async_api import async_playwright
B='http://127.0.0.1:4891/dykesteel-staalwerk-goes/'
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for path,name in [(a.split('=')[0], a.split('=')[1]) for a in sys.argv[2:]]:
            for w,h in [(int(x.split('x')[0]),int(x.split('x')[1])) for x in sys.argv[1].split(',')]:
                pg = await br.new_page(viewport={'width':w,'height':h})
                await pg.goto(B+path, wait_until='networkidle')
                await pg.evaluate("document.querySelectorAll('.rijs').forEach(e=>e.classList.add('in'))")
                # scroll through to trigger lazy images
                await pg.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150))}window.scrollTo(0,0)}""")
                await pg.wait_for_timeout(1500)
                sw = await pg.evaluate("document.documentElement.scrollWidth")
                await pg.screenshot(path=f'/home/claude/ds-nieuw/shots/{name}-{w}.png', full_page=True)
                print(name, w, 'scrollWidth', sw)
                await pg.close()
        await br.close()
asyncio.run(main())
