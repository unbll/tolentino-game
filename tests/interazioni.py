"""Run with python tests/interazioni.py after installing Playwright and Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/stazione/prova/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 844, "height": 390}, has_touch=True)
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url)
    page.wait_for_function("t>.3")
    page.evaluate("Object.assign(evidence,{bar:true,cartina:true,sites:true,spot:true,poster:true,negative:true,keyTower:true,tower:{room:3,end:true,step:32,plate:true}});saveStation()")

    def scan():
        page.tap("#eye")
        page.wait_for_function("showTargets && items.length && [...labels.children].some(b=>!b.hidden)")
        assert page.evaluate("items.every((it,i)=>it.n && it.n===labels.children[i].textContent)")
        page.tap("#eye")
        assert page.evaluate("!showTargets && labels.hidden")

    scan()
    page.evaluate("enter()")
    page.wait_for_function("hall&&!crossing")
    scan()
    for scene in ["piazza","nicola","catervo","torre","viale"]:
        page.goto(url+"?luogo="+scene)
        page.wait_for_function("avenue && t>.4")
        scan()
        if scene == 'torre':
            for room in [0,1,2]:
                page.evaluate('r=>{evidence.tower.room=r;evidence.tower.step=0;saveStation()}',room)
                page.reload()
                page.wait_for_function('t>.4')
                scan()

    # Future scene with no custom outlines or calls to Luce.
    page.evaluate("""() => {
      scrollXbar=0
      items=[{n:'Lettera',v:[500,320,64,42],x:2,actions:[['see','Leggi',()=>{}]]}]
      streetFrame=()=>{g.save();g.resetTransform();g.fillStyle='#111';g.fillRect(0,0,canvas.width,canvas.height);g.restore()}
      window.bright=()=>g.getImageData((500-scrollXbar)*canvas.width/vw,320*canvas.height/724,1,1).data[0]>50
    }""")
    page.wait_for_function("!bright()")
    box=page.locator("#stage canvas").first.bounding_box()
    x,y=page.evaluate("streetPoint(500,320)")
    page.mouse.move(box["x"]+x,box["y"]+y)
    page.wait_for_function("bright() && document.querySelector('#hover').textContent==='Lettera'")
    page.mouse.move(1,1)
    page.wait_for_function("!bright()")
    page.tap("#eye")
    page.wait_for_function("bright()")
    page.evaluate("items[0].n='Busta';scrollXbar=140")
    page.wait_for_function("bright() && labels.firstChild.textContent==='Busta'")
    page.locator("#targets button").get_by_text("Busta").tap()
    page.wait_for_function("!showTargets && !bright() && !wheel.hidden")
    assert not errors, errors
    browser.close()
server.shutdown()
print("OK")
