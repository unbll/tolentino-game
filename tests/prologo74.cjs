// Same Playwright setup as apertura.cjs. Exercise the renderer at controlled times.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.env.GAME_URL||'http://127.0.0.1:8000/stazione/prova/'
;(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})
 try{
  const p=await b.newPage({viewport:{width:740,height:360}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(base+'?modo=storia&prologo=1')
  await p.waitForSelector('.actions')
  const result=await p.evaluate(async()=>{
   const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{willReadFrequently:true})
   canvas.width=640;canvas.height=360
   const assets=[]
   const stage=montaPrologo({c,box:(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)},img:path=>{assets.push(path);return Object.assign(new Image(),{src:path})},label:()=>{},shade:()=>{},ink:'#071125'})
   await stage.ready
   const changes=[]
   for(let n=0;n<22;n++){
    const room=n<3||n===16?0:n<16?1:n===21?3:2
    const frames=new Set()
    for(const t of [.4,.56,.72,.92,1.18,1.47,1.8,2.4,3.2]){
     if((n===7||n===11)&&t===.56)stage.strike(2)
     stage.draw(n,room,t,n===7&&t>=.56?'2':'',n===11&&t>=.56?1:0,.14,false)
     const data=c.getImageData(0,0,640,360).data
     let sum=0
     for(let i=0;i<data.length;i+=124)sum+=data[i]+data[i+1]+data[i+2]
     frames.add(sum)
    }
    changes.push(frames.size)
    stage.draw(n,room,1,'',0,.01,true)
   }
   return {assets,changes}
  })
  console.log(result)
  assert(result.assets.includes('ben71.webp'))
  assert(!result.assets.some(path=>/^(ben|passaggio|viaggio)74\.webp$/.test(path)))
  assert.equal(result.assets.length,7)
  assert(result.changes.every(n=>n>1))
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
