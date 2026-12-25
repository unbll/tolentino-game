'use strict'
const cv=document.querySelector('canvas'),c=cv.getContext('2d'),W=1152,H=648,ink='#261a30',cream='#fff0c8',gold='#ffd276',sin=Math.sin,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const scenes=['Stazione','San Catervo','Piazza della Libertà','Viale Benadduci','San Nicola','Maria de Pio IX','Lago delle Grazie','Castello della Rancia','Ponte del Diavolo']
const img={},sprites=[],key='tolentino-09-v1'
let S={},mode='title',popup=null,sel='',page=0,line=[],after,voice=0,clock=0,age=0,next=0,bike=-10,hot=[],mx=-9,my=-9,goal=0,walk=null,dir=1,steps=0,cam=0,act=0,toast='',until=0,mute=false,portrait=false,cast={},intro=-1,end=false,near=false,audio,checkpoint
try{checkpoint=JSON.parse(localStorage.getItem(key));mute=localStorage.getItem('tol-mute')==='1'}catch{}
function save(){try{checkpoint=JSON.parse(JSON.stringify(S));localStorage.setItem(key,JSON.stringify(S))}catch{}}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function box(x,y,w,h,col=ink+'f7'){rect(x,y,w,h,'#120d21a8');rect(x+2,y+2,w-4,h-4,'#c28755');rect(x+4,y+4,w-8,h-8,col)}
function txt(s,x,y,size=19,color=cream,align='center',border=false){c.font=size+'px tol,monospace';c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';if(border){c.strokeStyle='#160f20';c.lineWidth=5;c.strokeText(s,x,y)}c.fillStyle=color;c.fillText(s,x,y)}
function pic(i,x,y,w,h){if(i)c.drawImage(i,Math.round(x),Math.round(y),w,h)}
function hit(x,y,w,h,f,n=''){hot.push({x,y,w,h,f,n});return mx>=x&&mx<=x+w&&my>=y&&my<=y+h}
function btn(s,x,y,w,f,h=45,color=cream){let b=hit(x,y,w,h,f);box(x,y,w,h,b?'#7b3734':ink);txt(s,x+w/2,y+h/2+1,Math.min(20,w/(s.length+.8)*1.54),b?gold:color)}
function note(s){toast=s;until=clock+3}
function crop(a,x,y,w,h,keyed=false){
 let b=document.createElement('canvas');b.width=w;b.height=h;let z=b.getContext('2d',{willReadFrequently:true});z.drawImage(a,x,y,w,h,0,0,w,h)
 let p=z.getImageData(0,0,b.width,b.height),d=p.data,l=w,r=0,t=h,u=0
 for(let k=0;k<d.length;k+=4){if(keyed&&Math.min(d[k+1],d[k+2])-d[k]>55)d[k+3]=0
 if(d[k+3]>100){let j=k/4%b.width,i=Math.floor(k/4/b.width);l=Math.min(l,j);r=Math.max(r,j);t=Math.min(t,i);u=Math.max(u,i)}}
 b.width=r-l+1;b.height=u-t+1;z.putImageData(p,-l,-t);return b
}
const icons='Certificato|Istantanea|Panino|Modulo|Graffetta|Spago|Manifesto|Dedica|Firma di Aldo|Custodia|Matita|Calco|Campanella|Filo|Calamita|Lenza|Reclamo|Ricevuta|Invito|Giacca|Medaglia|Programma|Feluca|Clausola'.split('|')
function icon(n,x,y,d){let i=icons.indexOf(n);if(i<0)i=n==='Firma del frate'?8:n==='Pendolo'?15:7
 let im=sprites[40+i];let k=d/Math.max(im.width,im.height);pic(im,x-im.width*k/2,y-im.height*k/2,im.width*k,im.height*k)}
async function more(){
 await Promise.all(['cose','gesti','carta'].map(async(n,m)=>{
 let a=new Image;a.src=n+'.webp';await a.decode()
 if(m===2){img[31]=a;return}
 let u=m?4:6,v=m?2:4,w=a.width/u,h=a.height/v
 for(let j=0;j<u*v;j++)sprites[(m?32:40)+j]=crop(a,j%u*w,Math.floor(j/u)*h,w,h,true)
 }))
}
function terrain(bg,j,split){
 // Project across the foreground in perspective; camera tracks the rail laterally.
 for(let y=split;y<H;y+=4){
 let d=(y-split)/(H-split),dh=Math.min(4,H-y)
 c.drawImage(bg,0,j+(bg.height-j)*d,bg.width,dh*(bg.height-j)/(H-split),-60-cam*(1+d*.14),y,1272,dh+.4)
 }
}
function objectButton(n,x,y){
 let b=hit(x,y,224,56,()=>item(n))
 box(x,y,224,56,b?'#754239':ink)
 icon(n,x+31,y+28,44)
 txt(n,x+60,y+28,Math.min(18,255/n.length),n===sel?gold:cream,'left')
}
function mapArt(){
 rect(0,0,W,H,'#11092584');box(54,34,1044,580,'#e7c78c')
 pic(img[31],60,40,1032,568)
 txt('TOLENTINO',94,82,32,gold,'left',true)
 txt('Centro ingrandito',95,121,16,cream,'left',true)
}

async function load(){
 txt('TOLENTINO',576,301,52,gold);txt('Apro la valigia…',576,367)
 img[30]=new Image;img[30].src="casa.webp";await img[30].decode()
 await Promise.all(['Stazione','San_Catervo','Piazza','bar','clo','vicolo','Lago','Rancia','Ponte','Torre','pass','att','Pallorito','Angolo','Gaia','Nonna','Nello','Lucifero_talk_09','Lucifero_talk_10','Gino_talk_05'].map(async(n,i)=>{
 let a=new Image;a.src=(i>11?'pg/'+n+'.png':i>=3&&i<=5||[10,11].includes(i)?n:'luoghi/'+n+'.jpg')+'.webp';await a.decode();img[i]=a
 if(i===10||i===11){let w=a.width/4,h=a.height/(i===10?3:2);for(let j=0;j<(i===10?12:8);j++)sprites[(i-10)*12+j]=crop(a,j%4*w,Math.floor(j/4)*h,w,h,true)}
 if(i>=12)sprites[i+8]=crop(a,0,0,a.width,a.height)
 }));await more();await document.fonts.ready;requestAnimationFrame(frame)
}
const names=['Ben','Promessanesi','Lucifero','Nonno','Nonna','Teresa','Impiegata','Mariuccio','Aldo','Gino','Fra Mario','Maria','Custode','Capotreno']
const bodies=[12,8,25,24,23,17,18,9,22,21,10,11,19,19],height=[183,167,186,165,148,165,162,158,111,113,155,140,175,175]
function chirp(id){if(mute||!audio)return
 let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime,f=[195,141,98,133,227,208,218,156,120,128,152,188,144,167][id]||170
 o.frequency.setValueAtTime(f*(1+.15*sin(clock*18)),t);o.frequency.exponentialRampToValueAtTime(f*.86,t+.105);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(.046,t+.018);v.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(v).connect(audio.destination);o.start();o.stop(t+.15)}
function say(...a){popup=null;sel='';after=typeof a.at(-1)==='function'?a.pop():null;line=a.map(l=>typeof l==='string'?[0,l]:l);startLine()}
let start=0,syll=0
function startLine(){start=clock;voice=0;syll=0}
function advance(){line.shift();startLine();if(!line.length){let f=after;after=null;f?.()}}
function menu(title,choices){sel='';popup={title,choices:Object.entries(choices).filter(e=>e[1])}}
const movie=[
 [3,'A scuola ho scritto «so’ de Tolentì». La maestra ha corretto con la penna rossa.'],
 [0,'Io ho corretto lei con la blu. Adesso ci devi andare tu.'],
 [3,'Facciamo un documento. Per esse de Tolentì devi conosce tutti…'],
 [3,'…sapé tutto de tutti. E avé da ridì su tutto.'],
 [4,'Te, Peppì, tre prove su tre. Co’ la lode.'],
 [3,'La firma te la vai a prende dal sindaco. Così te ricordi la strada.'],
 [0,'Guarda cos’è saltato fuori dal cassetto. Il disegno del nonno!'],
 [4,'Domani vengono a prendere la cucina. Meno male che hai guardato.'],
 [0,'Domenica avrebbe fatto ottant’anni. Vado a Tolentino. Ti porto la foto col sindaco e il foglio firmato.'],
 [4,'Domenica a pranzo ti voglio qua. La foto mandamela sabato. E prendi il panino.'],
 [1,'Alle nove su Facebook mi chiede una panchina. Alle nove e dieci protesta perché ci si siede la gente.'],
 [2,'Le serve un moderatore.'],[1,'Ho già mio cognato.'],[2,'L’ho letto. È per quello che sono qui.'],
 [1,'A Teresa ho promesso che rientrava a casa per Natale. M’ha chiesto quale.'],
 [1,'Dopo il terremoto le ho fatto tante promesse. Vorrei poterle dire che è tutto a posto.'],
 [2,'Firmi. Sarà Teresa a dirlo a lei. E domenica sarà rieletto.'],
 [1,'Quanto mi costa?'],[2,'A mezzanotte di sabato mi prendo la voce della città. Salvo reclami, naturalmente.'],
 [1,'Dove firmo?'],[2,'Sul tratteggio. Il sangue macchia la copia carbone.'],
 [5,'Quale…'],[1,'Sono pienamente soddisfatta.'],[5,'…'],
 [0,'Bruxelles, Bologna, Fabriano. Il nonno diceva che per arrivare ci voleva un miracolo.'],
 [0,'L’ultimo tratto l’ha fatto un autobus.']
]
movie[0][0]=0
function reel(i){intro=i;if(i===movie.length)return begin();mode='intro';say(movie[i],()=>reel(i+1))}
function begin(){S={s:0,open:[0],fresh:[],bag:['Certificato','Istantanea','Panino'],lake:0};enter(0);say('Eccoci, nonno. Una firma e sono sul treno delle sette.','Meglio prendere una cartina. Sul tuo disegno il fiume passa in cucina.')}
function enter(s){showUntil=0;act=0;mode='play';intro=-1;end=false;S.s=s;S.x=goal=[705,160,389,412,222,215,120,192,405][s];S.fresh=S.fresh.filter(x=>x!==s);cam=0;walk=popup=null;sel='';age=0;near=false;next=4+Math.random();bike=-10;dir=1;line=[];save();note(scenes[s])}
function unlock(s){if(!S.open.includes(s)){S.open.push(s);S.fresh.push(s);note('Nuova meta • '+scenes[s])}}
function has(n){return S.bag.includes(n)}
function give(...items){items.forEach(n=>{if(!has(n))S.bag.push(n)});save()}
function remove(...items){S.bag=S.bag.filter(x=>!items.includes(x));save()}
function flag(k,...items){S[k]=true;give(...items)}
const ready=()=>S.orig&&S.trad&&S.rec, suit=()=>has('Giacca')&&has('Feluca')&&has('Medaglia')
function clerk(){
 if(!S.file)return menu('Sportello unico',{
 'Vorrei far firmare questo foglio.':()=>{unlock(3);unlock(4);flag('file','Modulo','Graffetta');say([6,'È compilato a pastello.'],'Il richiedente aveva otto anni.',[6,'Quindi ora è maggiorenne. Siamo già avanti.'],[6,'È il bando per gli emigrati! Le servono un testimone al viale e una tradizione a San Nicola.'],[6,'Poi un contributo civico. Vale persino un reclamo protocollato. Ecco il modulo.'],'La mappa ha due nuove mete. Nel diario posso seguire tutte e tre le prove.')},
 'Quanto ci vuole?':()=>say([6,'Il bando chiude stasera. Lo fanno ogni anno.'],'E quanti ce la fanno?',[6,'A sapere che c’è?'])})
 if(ready()&&!S.inv){unlock(7);flag('inv','Invito');return say([6,'Due firme e una ricevuta. È la prima volta che arrivo alla pagina due.'],[6,'Entri pure. Il sindaco sta registrando qualcosa.'],()=>{mode='office';say([1,'Soddisfatta. Soddisfattissima. Va bene così?'],'È la voce che esce dalla bocca di Teresa!',[1,'Secondo piano, ultima porta. Suoni sotto, da sua sorella. Il campanello non va.'],[2,'Se vuole contestare il patto, la copia del garante è alla Rancia. La legge solo il messo del 1815.'],[2,'Tenga l’invito. Mi piacciono le tradizioni. Fanno risparmiare in serrature.'],'Sul retro c’è il costume. Mi servono giacca, feluca e medaglia.',()=>{mode='play';save()})})}
 say([6,ready()?'La firma? Il sindaco firma solo davanti a un fotografo.':'Guardi il diario. Io posso protocollare la sua presenza in fila.'])
}
function bar(){menu('Mariuccio • Chinatown',{
 'Conoscevi Peppì de Bruxelles?':()=>{if(S.string)return say([7,'Copri la macchia con un manifesto della piazza e ti do la foto.'])
 flag('string','Spago');say([7,'È nella foto del torneo. Non la levo. Nasconde una macchia grande come l’Australia.'],'Si sta allargando?',[7,'Da quando c’è la foto non l’ho più vista.'],[7,'Ti ho fatto due nodi sullo spago per le misure. Portami un manifesto della piazza.'])},
 'Un caffè. E posso prendere il cucchiaino?':()=>say([7,'Certo.'],'Grazie.',[7,'Mo’ appoggialo.']),
 'Dove si faceva il bagno?':()=>{unlock(6);save();say([7,'Al Lago delle Grazie. Te lo segno. Se ce vai, dimme perché.'])},
 'Ti ho portato il manifesto.':has('Manifesto')?()=>use('Manifesto',7):null})}
function aldo(){menu('Aldo • Bar Gaia',{
 'Mio nonno giocava bene?':()=>say([8,'Un fenomeno a briscola.'],[9,'Un ladro.'],[8,'Ho detto che era bravo. Mica ho detto come.']),
 'Riconosci la dedica?':has('Dedica')&&!S.orig?()=>use('Dedica',8):null,
 'Mi presti una medaglia?':S.inv&&!has('Medaglia')?()=>{flag('group');say([8,'Vedi quella sedia vuota? Era di tuo nonno. Facciamo la stessa foto.'],[9,'Stavolta metti l’autoscatto. L’altra volta mancavo io.'])}:null,
 'Dove andavate d’estate?':()=>{unlock(6);save();say([8,'Al lago. Te ce porto volentieri col pensiero.'])}})}
function friar(){menu('Fra Mario',{
 'Che parte faceva mio nonno nella recita?':()=>{if(!S.case)flag('case','Custodia','Matita');say([10,'Il Diavolo.'],'Diceva che faceva il santo.',[10,'A Bruxelles.'],[10,'Ritrova il campanello della recita. Sul coperchio è rimasta l’impronta. C’è già la carta, ecco la matita.'],[10,'Din… clac. Il cane partiva al clac. Al din si metteva comodo.'])},
 'Mi dai un po’ di filo per le piante?':()=>{if(!S.thread)flag('thread','Filo');say([10,'Portalo via. Se lego un altro geranio mi denunciano.'])},
 'Ho trovato la campanella.':has('Campanella')?()=>use('Campanella',10):null})}
function maria(){menu('Maria de Pio IX',{
 'Posso entrare?':()=>say([11,'E io poi come esco?']),
 'Come fai a trovare tutto?':()=>say([11,'Non sposto niente.'],'Da quanto?',[11,'Da prima che te nascessi. E pure babbeto.']),
 'Cerco un campanello.':()=>has('Calco')?use('Calco',11):say([11,'Qua dentro pure le batterie so’ del Ventennio. Portami la forma.']),
 'Hai una calamita?':has('Foto cassetta')?()=>use('Foto cassetta',11):null,
 'Mi presti la giacca del messo?':S.inv?()=>use('Invito',11):null})}
function use(a,n){
 sel='';popup=null;delivery=a;act=clock+.66
 if(a==='Certificato'&&n===6)return clerk()
 if(a==='Certificato'&&n===1&&S.press&&!S.object){unlock(8);flag('signed');return say([1,'Come si chiama il giovanotto?'],'Ben Detto.',[1,'Ma non ho ancora detto niente!'],[1,'Ecco la firma. Adesso dica qualcosa al microfono.'],speech)}
 if(a==='Manifesto'&&n===7){remove(a,'Spago');give('Dedica');return say([7,'Giralo.'],'Ma così si vede il lato bianco.',[7,'Appunto. Tieni la foto. Fai leggere la dedica ad Aldo.'])}
 if(a==='Dedica'&&n===8){flag('orig','Firma di Aldo');return say([8,'«A Peppì che scriveva anche quando non rispondevamo.» È la mia calligrafia.'],[8,'Firmo. Siediti un po’. Passa gente.'])}
 if(a==='Calco'&&n===11)return menu('Un pesce inciso. Proviamole.',{'Da bici  ·  DRIN':()=>say([11,'Quello era il campione di ciclismo.']),'Intera  ·  DIN DON':()=>say([11,'Questa è di casa mia. Come sarà finita qua?']),'Sbeccata  ·  DIN… CLAC':()=>{give('Campanella');say([11,'Questa. Me l’ha riportata il cane.'])}})
 if(a==='Campanella'&&n===10){flag('trad','Firma del frate');bell();return say([10,'Din… clac! Hai sentito? Si sono affacciati tre cani.'],[10,'Firmo io. Tienila per la recita alla Rancia.'])}
 if(a==='Foto cassetta'&&n===11){if(!S.magnet)flag('magnet','Calamita');return say([11,'L’ha montata mio nipote. Gli avevano detto all’altezza del Comune.'],[11,'Tieni la calamita. Il resto del frigo sta dietro. Credo.'])}
 if(a==='Invito'&&n===11){give('Giacca');return say('Una giacca del 1815. Anche usata.',[11,'Allora ce l’ho. Lasciami una foto per garanzia.'])}
 if(a==='Istantanea'&&n==='box'){unlock(5);flag('photo','Foto cassetta');return say('Autoscatto. Ecco la prova che la cassetta è irraggiungibile. Modulo compilato.','Maria ha una calamita. Potrei calare il reclamo dalla scala qui dietro.')}
 if(a==='Spago'&&n==='wall'&&!has('Dedica'))return menu('Misura con i due nodi',{'Ritratto verticale':()=>say('Troppo stretto. Resta fuori la Tasmania.'),'Sindaco col cane':()=>say('Troppo largo. Il cane non ci stava.'),'Taglio del nastro':()=>{give('Manifesto');say('Perfetto. Un’inaugurazione che copre una macchia.')}})
 if(a==='Lenza'&&n==='box'){if(!S.photo)return say('Serve anche la fotografia della cassetta.');remove(a);flag('rec','Ricevuta');return say('Il rullo si prende la carta e mi restituisce la graffetta con la ricevuta. Numero uno!',[6,'Il primo reclamo riguarda l’impossibilità di presentare reclami. Mi mancava.'])}
 if(a==='Istantanea'&&n==='chair'&&S.group){give('Medaglia','Foto di gruppo');return say([9,'Aspetta. Il bavero. Anche tuo nonno se lo lasciava sempre storto.'],[8,'Tieni la medaglia. Tanto nella foto non si legge che siamo arrivati secondi.'])}
 if(a==='Campanella'&&n===12&&S.dressed){bell();flag('clause','Clausola');return say([12,'Al clac il cane ha trascinato via il suggeritore. Presto, fotografa il libro!'],'La garanzia vale anche per i nuovi cittadini. Conservano la voce fino alla prima dichiarazione pubblica.','Chi contesta il patto prima di mezzanotte può motivarlo al Ponte. Basta un solo caso d’insoddisfazione.','Ho una frase sola.',[12,'Allora non cominciare con «sarò breve».'])}
 if(a==='Foto di gruppo'&&n===1){flag('press');return say([1,'Un emigrato che torna! Quattro generazioni in una foto!'],[9,'Guarda che c’ho due anni meno de te.'],[1,'Mi dia il certificato. Che si veda bene il mantello.'])}
 if(n===7)return say([7,'Se era per pagà il caffè, preferivo un euro.'])
 if(n===11)return say([11,'Ce l’ho già. In tre misure.'])
 say('Non funziona. Prima che qualcuno mi veda, rimetto via tutto.')
}
function bell(){if(mute||!audio)return;for(let f of [980,1480]){let o=audio.createOscillator(),v=audio.createGain();o.frequency.value=f;v.gain.value=.05;v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.65);o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+.7)}}
function combine(a,b){
 let pair=(x,y)=>a===x&&b===y||a===y&&b===x
 if(pair('Matita','Custodia')){unlock(5);give('Calco');return say('Un pesce inciso e un bordo scheggiato. Nel vicolo di Maria sapranno riconoscerlo.')}
 let k=pair('Filo','Calamita')?'Pendolo':pair('Graffetta','Modulo')?'Reclamo':pair('Pendolo','Reclamo')?'Lenza':''
 if(k){remove(a,b);give(k);return say({Pendolo:'Una calamita appesa al filo. Posso pescare qualcosa di metallico.',Reclamo:'Con questa graffetta posso agganciarlo a una calamita.',Lenza:'Una lenza per pescare ricevute. Il nonno ne sarebbe fiero.'}[k])}
 say(a==='Spago'||b==='Spago'?'Due nodi per misurare. Per pescare è troppo corto.':'A Bruxelles questa combinazione è vietata. Per buon gusto.')
}
function speech(){if(S.object)return say([1,'Al Ponte. Prima di mezzanotte.']);menu('La prima dichiarazione',{'Volevo ringraziare…':()=>say('Se li ringrazio perdo la voce. Riproviamo.',speech),'Non sono soddisfatto di questo patto.':()=>{flag('object');say([1,'Ancora ti si deve asciugare la firma!'],[2,'Obiezione ricevuta. Al Ponte. Porti un documento.'])},'Rileggi la clausola':()=>say(desc.Clausola,speech)})}
function duel(){
 let k=S.round||0
 let q=['Lei è de fori.','Prima della firma era contentissimo.','Mi dica una cosa sola che vuole.','Ora è soddisfatto. Ho vinto.']
 let a=['Ce so’ venuto in treno.','Chiedilo a mio cugino.','Il biglietto di ritorno.','Facciamo pari?'],b=['Me ce avete fatto diventà voi. [Certificato]','La carta canta. [Ricevuta n. 1]','Voglio sentì Teresa che te risponde.','E prima? [Un solo caso]']
 let reply=['Le rimborso la tratta.','Fa anche il notaio?','Regionale. Stiamo trattando, mica siamo parenti.','Accetto solo numeri dispari.']
 let fail=()=>say([2,reply[k]],duel)
 function win(){
 if(k===3){flag('done');return say([2,'«Un solo caso». Accidenti alla copia carbone.'],[1,'E la rielezione?'],[2,'Provi a chiedere a Teresa. Qualcuno mi ridà la graffetta?'],epilogue)}
 S.round=k+1;save()
 if(k===2)return say('Voglio sentì Teresa che te risponde.',[1,'Sono pienamente soddisfatta.'],'Questa la so fa’ pure io. T’ho chiesto la sua.',[5,'Quale Natale?'],[1,'Non lo so, Terè.'],[5,'Allora lunedì alle otto. Porta l’agenda.'],'Adesso sì che sono soddisfatto.',duel)
 say(k?'Il reclamo numero uno. E la garanzia vale anche per i nuovi cittadini.':'La firma è ancora fresca. Mezzo cognome sta sul pollice del sindaco.',duel)}
 say([2,q[k]],()=>menu('Diritto di replica',k%2?{[b[k]]:win,[a[k]]:fail}:{[a[k]]:fail,[b[k]]:win}))
}
function epilogue(){enter(3);end=true;say([8,'Hai visto quello che ha salvato Tolentino?'],[9,'Sì. Ma ce l’ha messa tutta la giornata.'],'Nonna, il nonno ha sbagliato strada nel disegno.',[4,'È che la faceva lunga. Passava a salutà tutti.'],farewell)}
function farewell(){menu('Domenica • verso la stazione',{'Faccio il giro lungo.':()=>finish('Tieni il panino. Saluta nonna.'),'Prendo la scorciatoia.':()=>finish('Oh! Aspetta! Hai dimenticato il panino!')})}
function finish(s){say([7,s],'Sul disegno il fiume passa ancora in cucina. Stavolta ce lo lascio.',()=>mode='credits')}
const desc={Certificato:'Sul retro del disegno del nonno manca solo la firma del sindaco.',Istantanea:'Scegli Usa, poi tocca quello che vuoi fotografare.',Panino:'La nonna ha messo più stagnola che mortadella.',Modulo:'Fissa una graffetta al modulo. Poi documenta il disservizio.',Graffetta:'Attirala con una calamita dopo averla fissata al modulo.',Spago:'Due nodi. La distanza è la larghezza della cornice.',Filo:'Due metri. Ci posso legare una calamita.',Custodia:'Carta appoggiata sul coperchio. Ci passo sopra la matita?',Matita:'Usala sulla custodia del campanello.',Calco:'Un pesce e una scheggiatura. Din… clac.',Campanella:'Il cane scatta solo al secondo colpo.',Invito:'Messo del 1815. Giacca blu, feluca, medaglia.',Clausola:'Prima dichiarazione pubblica. Un solo caso di insoddisfazione basta ad annullare il patto.',Programma:'Sul retro insegnano ai bambini a piegare una feluca.',Lenza:'Usala sulla cassetta dopo averla fotografata.',Dedica:'«A Peppì de Bruxelles». Aldo riconoscerà la firma.',Manifesto:'Della misura esatta per Mariuccio.'}
function item(a){
 if(sel&&a!==sel)return combine(sel,a)
 menu(a,{'Osserva':()=>say(desc[a]||a+' • '+hint()),'Usa / Dai':()=>{popup=null;sel=a;note('Tocca un bersaglio o riapri la borsa')},'Combina con…':()=>{sel=a;popup='bag';page=0},'Piega la feluca':a==='Programma'?()=>{remove(a);give('Feluca');say('Il cappello è pronto. Il titolo di generale arriva per posta.')}:null,'Suona':a==='Campanella'?()=>{bell();say('Din… clac!')}:null})}
function hint(){
 if(!S.map)return 'Prendi la cartina al distributore della stazione.'
 if(!S.open.includes(2))return 'Leggi la deviazione a San Catervo.'
 if(!S.file)return 'Parla con l’impiegata in piazza.'
 if(S.done)return 'Fai un ultimo giro al viale.'
 if(S.object)return 'Al Ponte, parla con Lucifero.'
 if(S.signed)return 'Parla al sindaco e contesta il patto.'
 if(S.clause)return S.press?'Dai il certificato al sindaco.':'Mostra la foto di gruppo al sindaco in piazza.'
 if(S.inv)return !has('Medaglia')?S.group?'Usa l’istantanea sulla sedia vuota.':'Chiedi la medaglia ad Aldo.':!has('Giacca')?'Mostra l’invito a Maria.':!has('Feluca')?has('Programma')?'Piega il programma nella borsa.':'Prendi il programma alla Rancia.':S.dressed?'Usa la campanella sul custode.':'Parla col custode alla Rancia.'
 if(!S.orig)return !S.string?'Al viale chiedi a Mariuccio del nonno.':has('Dedica')?'Mostra la dedica ad Aldo.':has('Manifesto')?'Dai il manifesto a Mariuccio.':'Usa lo spago sui manifesti in piazza.'
 if(!S.trad)return !S.case?'Chiedi a Fra Mario della recita.':has('Campanella')?'Dai la campanella al frate.':has('Calco')?'Mostra il calco a Maria.':'Combina custodia e matita nella borsa.'
 if(!S.rec)return !S.photo?'Fotografa la cassetta in piazza.':!S.magnet?'Porta la foto della cassetta a Maria.':!S.thread?'Chiedi il filo al frate.':has('Lenza')?'Usa la lenza sulla cassetta.':has('Filo')?'Combina filo e calamita.':has('Modulo')?'Combina graffetta e modulo.':'Combina pendolo e reclamo.'
 return 'Torna dall’impiegata in piazza.'
}
function interact(n){
 if(sel)return use(sel,n)
 let opt={}
 switch(n){
 case 13:return say('Faccio in tempo a diventare cittadino per le sette?',[13,'Con la coincidenza a Fabriano? Si porti da dormire.'])
 case 5:return menu('Teresa',{'Cerca casa?':()=>say([5,'So benissimo dov’è. È per entrarci che mi serve una mano.'],'E il sindaco?',[5,'Sono pienamente soddisfatta.'], 'Ha la voce del sindaco! Sul foglio scrive «Chiedigli quale Natale».'),
 'Per il Comune?':()=>{unlock(2);save();say([5,'Segui la deviazione. Se lo vedi, chiedigli quale Natale.'])}})
 case 6:return clerk()
 case 7:return bar()
 case 8:return aldo()
 case 9:return say([9,'Qui al Bar dell’Angolo vediamo chi passa due volte.'],[8,'Per forza. Va e torna.'])
 case 10:return friar()
 case 11:return maria()
 case 12:if(!suit())return say([12,'Il libro lo apre il messo. Si sposa oggi. Gliel’avevo detto che c’era la prova.'],[12,'Servono giacca, feluca e medaglia. Guarda l’invito.'])
 if(!S.dressed){flag('dressed');return say([12,'Perfetto. Adesso levi il cane dal copione. Conosce il segnale della recita?'])}
 return S.clause?say([12,'Al comizio, presto!']):use('Campanella',12)
 case 1:return S.signed?speech():S.press?use('Certificato',1):say([1,'La cittadinanza onoraria? Solo se mi porta una foto da prima pagina.'])
 case 2:return duel()
 case 'map':opt={'Prendi la cartina':()=>{unlock(1);flag('map');popup='map'}};break
 case 'sign':opt={'Leggi la deviazione':()=>{unlock(2);save();say('Comune in Piazza della Libertà. L’ho segnato sulla mappa.')}};break
 case 'box':opt={'Osserva':()=>say('La cassetta dei reclami è irraggiungibile. Mi serve una foto.'),
 'Fotografa':()=>use('Istantanea',n),'Cala il reclamo':has('Lenza')?()=>use('Lenza',n):null};break
 case 'wall':opt={'Leggi':()=>say('«Con voi dal primo giorno». Non dice di che anno.'),'Misura':has('Spago')?()=>use('Spago',n):null};break
 case 'chair':opt={'Siediti':()=>say([9,'Era il posto di tuo nonno. Siedi. Fra poco passa qualcuno.']),'Autoscatto':S.group?()=>use('Istantanea',n):null};break
 case 'well':return say('O non ha fondo o ci sono quarant’anni di monetine.','Il nonno diceva che qui si sentiva l’eco. Nonno?', '…')
 case 'door':return say([11,'Se entri tu, dove la metto la roba?'])
 case 'lake':return say('Il cartello è l’unica cosa che va da qualche parte. Punta a destra.')
 case 'paper':opt={'Prendi il programma':()=>{give('Programma');say('Istruzioni per una feluca sul retro. Da sei anni in su. Ci provo.')}};break
 }
 menu(labels[n],opt)
}
const labels={map:'Cartine',sign:'Deviazione',wall:'Manifesti',box:'Reclami',chair:'Sedia vuota',well:'Pozzo',door:'Bottega',lake:'Lago delle Grazie',paper:'Programmi'}
let showUntil=0,help=0,delivery='',last=0,sceneTime=0,stretch=1,drag=false
function shade(x,y,r){c.fillStyle='#240f2a74';c.beginPath();c.ellipse(x,y,r,r*.18,-.045,0,7);c.fill()}
function actor(id,x,y,h,flip=false,frame=bodies[id]){
 let talk=line[0]?.[0]===id,beat=sin(clock*3+x*.03),sp=sprites[frame]
 if(id===2&&talk&&sin(clock*13)>0)sp=sprites[26]
 if(id===0&&frame===12&&talk&&sin(clock*6)>-.1)sp=sprites[13]
 if(id===11){sp=sprites[talk?39:35];h*=.81}
 if(id===1&&talk)sp=sprites[S.signed||intro===19?36:32]
 if(id===7&&age-bike>=0&&age-bike<4.4)sp=sprites[33]
 else if(id===7&&!talk&&age%9>4)sp=sprites[37]
 if(id===10&&S.trad&&talk)sp=sprites[38]
 if(id===10&&!talk&&!S.trad&&age%14<5){sp=sprites[34];h*=.93}
 let a=h*(1+.006*beat+(talk?.011*sin(clock*11):0)),w=a*sp.width/sp.height
 if(frame<8){a=h*[1,.96,.985,1.015,1,.97,.99,1.01][frame];w=a*sp.width/sp.height}
 if(frame===15){a*=.68;w*=.68}
 cast[id]=[x,y-a];shade(x,y,w*.55)
 c.save();c.translate(x,y);c.scale(flip?-1:1,1);c.rotate(.008*beat+(talk?.026*sin(clock*7):0))
 let l=-w*.5+(sp===sprites[13]||frame===14?w*.17:0)
 pic(sp,l,-a,w,a)
 if(sp===sprites[frame]&&talk&&frame>=8&&frame<=19&&sin(clock*23)>.1){
 let mouth=({8:[.55,.18],9:[.56,.18],10:[.47,.16],11:[.74,.22],12:[.45,.17],17:[.51,.19],18:[.56,.135],19:[.54,.18]})[frame]
 if(mouth&&sp!==sprites[13]){c.fillStyle='#512134';c.beginPath();c.ellipse(l+w*mouth[0],a*(mouth[1]-1),a*.017,a*.009,0,0,7);c.fill()}}
 c.restore()
}
const stops=[
 [[13,997],['map',843,443]],[[5,716],['sign',401,442]],[[6,565],['wall',219,493],['box',878,345]],[[8,178],[7,598],[9,967],['chair',307,487]],[[10,825],['well',576,437]],[[11,552],['door',800,373]],[['lake',544,300]],[[12,737],['paper',422,493]],[[2,800],[1,190]]]
function path(x){
 let s=S.s,base=[550,540,579,508,579,586,573,574,580][s]
 let z=[0,0,-12,0,-4,0,0,0,-3][s]+(s===3?10:22)*sin(x*.0056+.6)
 return base-z*Math.sin(21*Math.PI/180)
}
function target(n,x,y,w,h,foot){
 hit(x-w/2,y-h,w,h,()=>{
 let item=sel
 goal=limit(x+(S.x>x?1:-1)*103);if(Math.abs(goal-x)<65)goal=limit(x-110)
 walk=()=>{dir=x>S.x?1:-1;sel=item;if(item)act=clock+.65;interact(n)}
 },(sel?(typeof n==='number'?'Dai ':'Usa ')+sel+' · ':'')+(labels[n]||names[n]))}
function limit(x){return clamp(x,S.s===0?674:79,S.s===6?650:1075)}
function prop(n,x,y){
 if(n==='door'||n==='well'||n==='lake'){target(n,x,y+(n==='lake'?120:28),191,192);return}
 if(n==='chair'){rect(x-25,y-81,50,45,'#572d27');for(let t of [-24,18])rect(x+t,y-72,6,74,'#945436');rect(x-30,y-39,60,10,'#b57644');target(n,x,y,64,100);return}
 if(n==='box'){rect(x-6,y,12,206,'#543041');box(x-52,y-72,104,75,'#93332e');rect(x-36,y-58,72,8,'#230f24');txt('RECLAMI',x,y-26,17);target(n,x,y+14,122,98);return}
 rect(x-5,y,10,57,'#472434');box(x-66,y-87,132,90,'#82432e')
 let s={wall:'COMIZIO',sign:'COMUNE',paper:'1815',map:'CARTINE'}[n]
 txt(s,x,y-64,18,gold)
 if(n==='sign')txt('→',x,y-28,32)
 else for(let j=-1;j<2;j++){rect(x+j*35-14,y-46,28,33,cream);rect(x+j*35-12,y-43,24,10,['#9e4945','#345364','#b08445'][j+1]);rect(x+j*35-10,y-29,20,2,ink)}
 target(n,x,y+26,140,126)
}
function world(dt){
 let s=S.s
 if(!line.length&&!popup){
 let delta=goal-S.x,m=Math.min(Math.abs(delta),dt*235)
 if(m){dir=Math.sign(delta);S.x+=dir*m;steps+=m}
 if(Math.abs(goal-S.x)<1){S.x=goal;if(walk){let f=walk;walk=null;f()}}
 if(s===6&&S.x>=615&&!near){near=true;S.lake++;save();say(['Qua non si va da nessuna parte. Che posto inutile.','Sono tornato per vedere se era ancora inutile.','Confermo. Inutile.','Se ci clicchi forte non lo sistemano. È inutile.'][Math.min(3,S.lake-1)])}
 if(S.x<535)near=false
 }
 cam+=((S.x-576)*.105-cam)*Math.min(1,dt*4)
 let bg=img[s],ground=[.90,.73,.878,.855,.834,.94,.84,.83,.83][s],split=[553,485,499,559,530,561,508,499,501][s],j=bg.height*ground
 c.drawImage(bg,0,0,bg.width,j,-60-cam,split-716*ground,1272,716*ground)
 terrain(bg,j,split)
 
 c.save();c.translate(-cam,0)
 let people=stops[s].filter(([n])=>!(n==='map'&&S.map||n==='paper'&&(has('Programma')||has('Feluca'))))
 if(s===2&&S.clause)people.push([1,708])
 for(let [n,x,y] of people)if(y)prop(n,x,y)
 for(let [n,x,y] of people)if(!y){
 let py=path(x)-(s===3?24:16),h=height[n]*1.18
 if(n===10){x+=12*sin(age*.48);py-=4*sin(age*.48)}
 if(n===11&&clock<act)x+=12*sin((act-clock)*5)
 actor(n,x,py,h,x>S.x&&n!==9)
 target(n,x,py,Math.max(90,h*(n===1?.71:.51)),h+8)
 }
 let moving=Math.abs(goal-S.x)>1
 actor(0,S.x,path(S.x),224+(path(S.x)-540)*.23,dir<0,moving?Math.floor(steps/16)%8:clock<act?14:s===7&&S.dressed?16:12)
 if(clock<act&&delivery){let p=1-(act-clock)/.66;icon(delivery,S.x+dir*(61+27*p),path(S.x)-158-10*sin(p*3.14),36)}
 for(let h of hot)h.x-=cam
 if(s===8||s===6){
 let base=s===8?421:257
 for(let j=0;j<68;j++){let v=sin(clock*2+j),u=s===8?121:104
 rect(52+(j*79)%(s===8?1040:340)+6*v,base+j*13%u,6+6*v,1.3,'rgba(255,230,174,'+(.18+.16*v)+')')}
 }
 if(s===6)rect(-100,0,1400,H,'rgba(9,8,27,'+clamp((S.x-340)/500,0,.62)+')')
 if(s===3){
 if(age>=next){bike=age;next=age+50+Math.random()*25}
 let t=(age-bike)/4.3
 if(t>=0&&t<=1){let x=-165+1490*t,y=629+sin(age*31)*1.6;shade(x,y,104);pic(sprites[20],x-103,y-186,206,186)}
 }
 c.restore()
 for(let p of Object.values(cast))p[0]-=cam
 for(let j=0;j<24;j++)rect((j*197+age*(4+j%5)-cam*1.6+1200)%1200,153+sin(age*.6+j)*108+j*9,2,2,'#ffec9b92')
 let g=c.createLinearGradient(0,565,0,H);g.addColorStop(0,'#1c102500');g.addColorStop(1,'#180d2566');c.fillStyle=g;c.fillRect(0,565,W,83)
}
function cinematic(){
 let i=mode==='office'?12:intro,k=i<6?0:i<10?1:i<21?2:i<24?3:4
 let z=1.05+.025*sin(clock*.47)
 pic(img[[30,30,9,1,0][k]],W*(1-z)/2,H*(1-z)/2,W*z,H*z)
 rect(0,0,W,H,'#26112f36')
 if(k<2){actor(0,360,560,k?333:221);if(!k)actor(3,642,557,312,true);actor(4,k?727:870,558,280,true)}
 if(k===2){actor(1,402,564,345);if(i>10)actor(2,782,564,377,true);if(i>=16){box(492,392,160,103,'#f4d396');txt('IL PATTO',572,414,21,ink);for(let j=0;j<3;j++)rect(507,438+j*10,125,2,'#805133');if(i>=19)txt('A. P.',572,474,18,'#953931')}}
 if(k===3)actor(5,590,569,333,true)
 if(k===4)actor(0,835,549,253)
 txt(mode==='office'?'Il contratto • Palazzo comunale':['Bruxelles • Diciotto anni prima','Bruxelles • Oggi','Tolentino • La vigilia del voto','San Catervo • Quella notte','Stazione • Sabato mattina'][k],25,34,21,gold,'left',true)
 if(mode==='intro')btn('Salta',1033,12,105,begin)
}
function subtitle(){
 let [id,s]=line[0],p=cast[id]||[576,219],words=s.split(' '),rows=['']
 for(let w of words){if((rows.at(-1)+w).length>39)rows.push('');rows[rows.length-1]+=w+' '}
 let x=clamp(p[0],282,870),y=Math.max(83,p[1]-36-(rows.length-1)*31)
 if(!cast[id])txt(names[id],x,y-29,17,gold,'center',true)
 rows.forEach((v,j)=>txt(v.trim(),x,y+j*31,23,[cream,gold,'#ff998c','#ffe08c','#baf7cf','#acfff1','#ffeab7','#ffd5c1','#bce9ff','#fdde86','#fff1bb','#ffd2de'][id]||cream,'center',true))
 if(clock>voice&&syll<s.length){chirp(id);voice=clock+(/[.?!,…]/.test(s.slice(syll,syll+4))?.44:.21);syll+=4}
 if(clock-start>Math.max(2.6,1.4+s.length*.055))advance()
}
function mapView(){
 mapArt()
 let points=[[774,108],[636,248],[359,292],[562,171],[487,373],[209,384],[205,539],[922,308],[548,492]]
 S.open.forEach(i=>{let [x,y]=points[i],n=scenes[i],w=n.length*11+45;btn((i===S.s?'◆ ':S.fresh.includes(i)?'★ ':'')+n,x-w/2,y-25,w,()=>{enter(i);if(S.done)epilogue()},50,i===S.s?gold:cream)})
 txt('◆ Sei qui     ★ Nuova meta     •     Cartina del nonno',574,583,17,cream,'center',true)
}
function closeUI(){sel='';popup=null;if(end&&mode==='play')farewell()}
function overlay(){
 hot=[]
 if(popup==='map')mapView()
 else if(popup==='bag'){
 let items=S.bag.slice(page*12,page*12+12)
 let y=577-Math.ceil(items.length/4)*63
 box(90,y-59,972,650-y)
 txt(sel?'Combina '+sel+' con…':'Borsa di Ben',117,y-29,21,gold,'left')
 items.forEach((n,j)=>{let x=110+235*(j%4),r=y+Math.floor(j/4)*63;objectButton(n,x,r)})
 if(S.bag.length>12)btn('Pagina '+(page+1)+' ›',857,y-53,138,()=>page=(page+1)%Math.ceil(S.bag.length/12))
 }else if(popup==='log'){
 box(233,148,686,357);txt('Il foglio di Peppì',576,192,27,gold)
 ;['Conosce tutti  •  Il testimone','Sapé tutto  •  La recita','Avé da ridì  •  Il reclamo'].forEach((a,i)=>txt(([S.orig,S.trad,S.rec][i]?'[x] ':'[ ] ')+a,293,256+i*45,21,cream,'left'))
 if(help)txt(hint(),576,443,Math.min(19,1040/hint().length),cream)
 else btn('Mostra un indizio',423,406,306,()=>help=1)
 }else if(popup?.choices){
 let rows=popup.choices,w=clamp(Math.max(...rows.map(([t])=>t.length))*12+45,325,722),y=580-rows.length*54
 txt(popup.title,576,y-28,23,gold,'center',true)
 rows.forEach(([t,f],j)=>btn(t,576-w/2,y+j*54,w,()=>{popup=null;f()},50))
 }
 btn('×',1021,47,56,closeUI,50)
}
function toggle(k){if(end)return;help=0;walk=null;popup=popup===k?null:k;page=0;if(k!=='bag')sel=''}
function settings(){menu('Pausa',{Riprendi:closeUI,'Come si gioca':()=>say('Tocca il terreno per camminare. Il tasto ? mostra per qualche secondo i punti interattivi.','Tocca le persone per parlare. Per dare qualcosa apri la borsa, scegli Usa e tocca la persona.','Per viaggiare apri la mappa. Il diario ti offre un indizio alla volta.'),[mute?'Attiva voci':'Silenzia voci']:()=>{mute=!mute;try{localStorage.setItem('tol-mute',+mute)}catch{}},'Schermo intero':()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),'Torna al titolo':()=>{save();mode='title'}})}
function hud(){
 btn('III',16,14,55,settings,52)
 btn('Diario',80,14,111,()=>toggle('log'),52)
 if(S.map)btn(S.fresh.length?'Mappa ★':'Mappa',880,14,135,()=>toggle('map'),52,S.fresh.length?gold:cream)
 btn('Borsa',1023,14,113,()=>toggle('bag'),52)
 btn('?',199,14,54,()=>{showUntil=clock+4},52)
 if(clock<showUntil)for(let h of hot)if(h.n)txt(h.n,h.x+h.w/2,h.y-14,17,cream,'center',true)
 if(sel)btn(sel+'  ×',372,12,407,closeUI,51,gold)
 else if(clock<until)txt(toast,545,40,20,gold,'center',true)
 let p=where();if(p?.n)txt(p.n,clamp(mx,222,930),clamp(my-38,99,595),19,cream,'center',true)
}
function title(){
 pic(img[8],0,0,W,H);rect(0,0,W,H,'#180e27a9')
 txt('TOLENTINO',576,184,100,gold,'center',true);txt('Il Diavolo è nei dettagli',576,266,35,cream,'center',true)
 if(checkpoint)btn(checkpoint.done?'Rivedi il finale':'Continua',429,348,294,()=>{S=structuredClone(checkpoint);enter(S.s);if(S.done)epilogue()},58,gold)
 btn('Nuova partita',429,checkpoint?416:360,294,()=>{if(checkpoint)menu('Ricominciare da capo?',{'Sì, dal prologo':()=>reel(0),'Annulla':closeUI});else reel(0)},58)
 txt('Capitoli I – IV    •    0.9',576,608,16,cream)
 if(popup)overlay()
}
function frame(ms){
 let dt=Math.min(.09,(ms-last)/1000);last=ms;clock+=dt;hot=[];cast={};c.imageSmoothingEnabled=true
 if(mode==='title')title()
 else if(mode==='credits'){
 pic(img[3],0,0,W,H);rect(0,0,W,H,'#201028c7');txt('FINE',576,216,78,gold);txt('In ricordo di Pallorito',576,302,26);txt('A chi fa la strada lunga per salutare tutti.',576,355,21);btn('Titolo',466,450,220,()=>{mode='title';end=false})
 }else{
 if(mode==='play'){age+=dt;world(dt)}else cinematic()
 if(line.length){if(mode==='play')hot=[];subtitle()}
 else if(popup)overlay()
 else if(mode==='play')hud()
 }
 cv.style.cursor=where()?'pointer':'default';requestAnimationFrame(frame)
}
function where(){return hot.slice().reverse().find(p=>mx>=p.x&&mx<=p.x+p.w&&my>=p.y&&my<=p.y+p.h)}
function pointer(e){let b=cv.getBoundingClientRect();mx=(e.clientX-b.left)*W/b.width;my=(e.clientY-b.top)*H/b.height}
cv.onpointermove=pointer
cv.onpointerdown=e=>{
 pointer(e);if(!audio&&window.AudioContext)audio=new AudioContext();audio?.resume()
 if(e.button===2){if(mode==='play'&&!line.length)toggle('bag');return}
 if(line.length){if(mode==='intro'&&mx>1030&&my<65)begin();else advance();return}
 let hit=where()
 if(hit){hit.f();return}
 if(popup){closeUI();return}
 if(mode==='play'){if(sel){sel='';return}walk=null;goal=limit(mx+cam);if(S.s===0&&mx+cam<650)note('Oltre la linea gialla non si passa.')}
}
cv.oncontextmenu=e=>e.preventDefault()
onkeydown=e=>{if(line.length){if([' ','Enter'].includes(e.key))advance();return}if(e.key==='Escape')closeUI();if(mode!=='play')return
 if(e.key==='m'&&S.map)toggle('map');if(e.key==='i')toggle('bag');if(e.key==='d')toggle('log')}
load().catch(e=>{console.error(e);txt('Caricamento interrotto. Ricarica la pagina.',576,436)})
