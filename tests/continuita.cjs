// Eseguire dalla radice con node tests/continuita.cjs
// Test logico dei dossier e delle battute. Nessun rendering del gioco.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=path=>fs.readFileSync(path,'utf8')
const doc=name=>read('narrativa/Ben_Detto_'+name+'.html')
function run(script,test){
 const elements={}
 const document={querySelector:s=>elements[s]??={},querySelectorAll:()=>[]}
 vm.runInNewContext(script+'\n'+test,{document,assert,innerWidth:1000},{timeout:5000})
}
const script=name=>doc(name).split('<script>').pop().split('</script>')[0]
const map=JSON.parse(doc('Trama').split('type="application/json">')[1].split('</script>')[0])
assert.equal(map.length,8)
assert(map.every(row=>row.length===9))
run(script('07_Enigmi'),`
assert.equal(nodes.length,Object.keys(by).length)
assert(nodes.every(q=>q.p.every(k=>by[k])))
assert.equal(total(route(0)),${map.reduce((s,r)=>s+r[1],0)})
for(let j=0;j<3;j++){
 for(let reverse of [false,true]){
  done=[];past=[]
  let path=route(j)
  for(let i=0;i<path.length;i++){
   let options=path.filter(ready)
   assert(options.length,'Blocco dopo '+done.join(','))
   visit(options.at(reverse?-1:0).id);tick()
  }
  assert.equal(done.at(-1),'G'+(j+1))
  assert.equal(nodes.filter(ready).length,0)
 }
 visit('G'+(j+1));prepare()
 assert.equal(route(j).filter(q=>!has(q.id)).length,1)
 assert(ready(by[id]))
 assert(!done.some(k=>by[k].x))
}
for(const q of nodes.filter(n=>n.x)){visit(q.id);prepare();assert(ready(q))}
`)
run(script('10_Patti'),`
listen();assert($('#note').textContent.includes('indirizzo'))
toggle(4);listen();assert($('#studio').innerHTML.includes('live()'))
live();full();promise();finish(0);assert($('#phase').textContent.includes('F4'))
start();toggle(4);toggle(2);listen();assert($('#studio').innerHTML.includes('finish(1)'))
finish(1);assert($('#phase').textContent.includes('F5'))
start();offer();assert($('#studio').innerHTML.includes('finish(2)'))
finish(2);assert($('#phase').textContent.includes('F6'))
`)
run('const $=s=>document.querySelector(s),all=()=>[];const items='+script('06_Notte').split('const items=')[1],`
pick(3);assert.equal(k,0)
for(let i=0;i<6;i++)pick(i)
assert.equal(k,6);assert.equal($('#end').hidden,false)
`)
const game=n=>read('stazione/prova/'+n+'.js')
for(const n of ['viale','piazza','torre','nicola','ponte'])new vm.Script(game(n))
function section(n,fn,next){
 const body=game(n).split('function '+fn+'()')[1]
 assert(body.includes('function '+next+'('))
 return 'function '+fn+'()'+body.split('function '+next+'(')[0]
}
run(section('ponte','readCopy','extraNote'),`
let ben='Ben',maria='Maria',x=0,move=()=>{},sequence=rows=>{
 let s=rows.flat().join(' ')
 assert(s.includes('2001')&&s.includes('1994')&&s.includes('Ricevuta per un cappello'))
}
readCopy()
`)
run(section('nicola','photoHere','talk'),`
let ben='Ben',fr='Mario',s={met:true,history:true},tell=(id,rows)=>{
 assert.equal(id,'done');assert(rows.flat().join(' ').includes('è lei che scatta'))
}
photoHere()
`)
console.log('OK · cronologia, mappa, tre finali in due ordini, deviazioni, dialoghi e sintassi')
