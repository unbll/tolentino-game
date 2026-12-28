// Start a server from the repository root with python -m http.server 8000.
// Run node tests/apertura.cjs with Playwright and Chromium installed.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.GAME_URL||'http://127.0.0.1:8000/stazione/prova/'
;(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})
 try{
  const p=await browser.newPage({viewport:{width:960,height:540}}),errors=[]
  p.on('pageerror',err=>errors.push(err.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  const click=name=>p.locator('#op69').getByRole('button',{name}).first().click()
  const action=i=>p.locator('.actions:not([inert]) button').nth(i).click()
  const play=async()=>{
   await p.waitForSelector('#op69',{state:'detached',timeout:45000})
   assert(await p.evaluate(()=>!window.opening69&&evidence.arrived69&&!evidence.cartina&&!document.querySelector('main').inert))
  }
  await p.goto(base+'?modo=storia')
  await p.keyboard.press('Escape')
  await click('Nuova partita')
  for(let i=0;i<7;i++)await action(0)
  for(const k of [0,1,0,2])await action(k)
  for(let i=0;i<16;i++)await action(0)
  await p.waitForSelector('#op69.train')
  await play()
  await p.evaluate(()=>{evidence.cartina=true;evidence.bar=true;evidence.ponte={contract:true};saveStation();localStorage.setItem(chapterKey,JSON.stringify({done:[1,2]}))})
  await p.setViewportSize({width:740,height:360})
  await p.reload()
  await click('Rivedi');await click('Esci')
  await click('Nuova partita');await click('Archivia')
  await click('Salta prologo');await click('Salta')
  await play()
  await p.reload();await click('Carica partita');await click('Precedente');await click('Continua')
  assert(await p.evaluate(()=>evidence.ponte.contract&&evidence.cartina&&JSON.parse(localStorage.getItem(chapterKey)).done.length===2))
  await p.goto(base+'?modo=test&luogo=stazione')
  assert(await p.evaluate(()=>!window.opening69&&freeMap&&!evidence.cartina))
  await p.goto(base+'?modo=storia&luogo=stazione')
  assert(await p.evaluate(()=>!window.opening69&&evidence.ponte.contract))
  assert.deepEqual(errors,[])
  console.log('OK · prologo, regionale, salto, ripristino, test e ritorno')
 }finally{await browser.close()}
})()
