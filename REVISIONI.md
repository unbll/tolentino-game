# Ben Detto · Registro delle revisioni

[Stato corrente](STATO.md) · [Roadmap](ROADMAP.md) · [Cronologia Git](https://github.com/unbll/tolentino-game/commits/main/)

## 28 dicembre 2026 · v77, foto e locandina nello zaino

**v77 · Documenti di Ben** · Apri lo zaino con I e seleziona la foto di Ada. G gira il documento, + e − regolano lo zoom fino al 300%, 0 lo ripristina. Trascina il foglio ingrandito. Dopo lo scambio con Ivo premi C per affiancare la locandina. Esc torna allo zaino.

In stazione/prova aggiunti ada77.webp, documenti.js e documenti.css. Aggiornati index.html, play.js, viale.js e la versione in opening.js. Il tempo di gioco si ferma durante l’ispezione. Girare la foto salva verso72. Leggere il retro della locandina salva sites. Affiancare i fogli non risolve il confronto della vetrina. Manteniamo il prologo v75 e i modelli originali.

Chromium locale · tests/documenti.cjs e tests/scena76.cjs superati. Verificati uso col pensionato, destinazione di Mariuccio, pausa, zoom, confronto, mappa, persistenza, separazione storia/test e regressione del registratore. Controllo visivo desktop e orizzontale simulato con testi grandi. Da provare su telefono fisico, in piazza con lo scarto di Vera e nei capitoli avanzati.

## 28 dicembre 2026 · v76, dialoghi del Viale e registratore

M2 · In stazione/prova, scena76.js e scena76.css aggiungono il pannello dei dialoghi con ritratti originali, selezione da tastiera, risposte già scelte e storico delle ultime 60 battute della visita. Il diario resta separato. Inventario con etichette sempre visibili. Il registratore confronta la fonte d’archivio o la copia con il nastro di nonno. Forme d’onda illustrative sincronizzate con trascrizioni e rumori, senza doppiaggio. La scelta di conservare la pausa resta necessaria per ottenere la copia. Collegamenti in play.js e index.html, versione aggiornata in opening.js. Il prologo resta alla v75 per scelta di Andrea.

Chromium locale · tests/scena76.cjs e tests/diario.cjs superati. Verificati storico, tastiera, tocco simulato, schermata a testi grandi, interruzione, riascolto, scelta, persistenza della copia e separazione storia/test. Da controllare su telefono fisico e nelle borse più piene dei capitoli avanzati. Proseguire con i documenti.

## 28 dicembre 2026 · v75, Ben originale nel prologo

Andrea ha confermato il disegno a otto pose di ben71.webp. In prologo.js la camminata e le pose di attesa tornano a passi.webp e gesti.webp. Matita, foto e registratore usano la tavola v71 con rotazioni locali di gomito, polso e testa. Ben ascolta il nastro in primo piano nel vagone. Restano gli ambienti della v74 e il sindaco senza panchina. Aggiornati opening.js, index.html e le istruzioni per le revisioni successive. Nessuna modifica ai dati salvati.

Chromium locale · tests/apertura.cjs superato nel corso della revisione con salto, arrivo, ripristino e isolamento delle partite. Dopo la rifinitura del contorno della testa, controllo visivo della consegna e del viaggio e tests/prologo74.cjs superato sulle 22 scene. Il test esclude i tre fogli di Ben della v74. Da valutare il ritmo percepito e la fluidità su telefono fisico.

## 28 dicembre 2026 · v74, nuova animazione del prologo

Rifatti i quattro ambienti e il cast del prologo. Il sindaco ha un foglio indipendente dalla panchina di Gino. Nuove pose per la camminata, la matita, la foto, la reazione della madre, il Notaio e Ben seduto in viaggio. La penna traccia la firma, il carillon risponde ai tasti e la cassetta gira. La consegna della foto usa una sequenza comune ai due personaggi.

Sotto stazione/prova cambiano prologo.js, opening.js e index.html. Nuovi file WebP della serie 74 con prefissi scene, registro, oggetti, mani, sindaco, cast, ben, viaggio e passaggio. Nessun cambio alla trama o al formato di salvataggio. Il regionale sulla banchina resta quello della v73.

Verificati localmente su Chromium i fotogrammi delle 22 scene. tests/prologo74.cjs controlla caricamento, variazioni visive e disegno con movimento ridotto. tests/apertura.cjs superato con carillon, colpi, arrivo, salto, ripristino e isolamento storia/test. Da verificare il ritmo percepito e le prestazioni su dispositivi fisici. Poi riprendere M2.

## 28 dicembre 2026 · v73, luce e prospettiva del regionale

In stazione/prova/regionale.js rimossa la fascia nera davanti alla cabina. L’ombra di contatto si restringe con la distanza fra gli assi in prospettiva. Luci separate su muso, fiancata, tetto e vano porta, riflesso mobile sul parabrezza e aloni centrati sui fari. Conservati atlante, tempi e posizione della porta. Aggiornati index.html e opening.js.

Chromium locale · tests/provaTreno.cjs verifica cinque posizioni in avvicinamento, continuità a sinistra e uscita di coda. Controllo visivo di arrivo, porta, discesa e partenza. tests/apertura.cjs superato per prologo, salto, ripristino e isolamento storia/test. Da valutare la fluidità su telefono fisico. Prosegue M2.

## 28 dicembre 2026 · v72, il diario di Ben

**v72 · Diario di Ben** · Premi D, usa il libro nella barra o apri lo zaino. Il diario si apre sul livello attuale. Per sfogliare usa l’indice, le frecce o un gesto orizzontale. Scorri verticalmente gli appunti più lunghi. Gli aiuti sono separati.

Durante la lettura la scena si ferma. Dodici pagine previste da Montréal alla soglia della Rancia, con foto del luogo e note in prima persona legate alle prove. La sala d’attesa resta nella pagina della stazione. Ora vengono salvate anche la lettura del retro della foto e l’osservazione del vetro. I vecchi salvataggi consentono di ricostruire solo le visite deducibili dalle prove, in ordine narrativo. Le nuove visite vengono registrate nell’ordine effettivo, senza duplicati.

Test locali Chromium con Playwright, apertura.cjs, provaTreno.cjs e diario.cjs. Per il diario verificati stazione, viale, ritorno, pausa, indice, aiuto, tastiera, gesto touch simulato e isolamento storia/test. Da completare il percorso integrale sui dispositivi reali.

## 28 dicembre 2026 · v71, regia del prologo e regionale

Rivisti prologo.js, opening.js e index.html. Nuove pose ben71.webp per la matita e la foto, movimenti di avambraccio e polso, tagli tra campi e primi piani. La madre appare sulla soglia, senza attraversare la stanza su una posa fissa. Il sindaco mantiene le pose originali.

regionale.js proietta regionale71.webp sulla prospettiva del binario. Il vecchio limite di profondità escludeva 45 pixel a sinistra. Ora il disegno comincia dalla colonna zero quando la testa è fuori campo. L’anteprima treno=1 non modifica il progresso. Verificati fotogrammi in Chromium e uscita con tests/provaTreno.cjs. Da valutare su telefono fisico la fluidità e i cambi di posa. Prossimo punto M2.

## 28 dicembre 2026 · v70, prologo animato

In stazione/prova, prologo.js mette in scena Comune, soffitta, cucina e regionale. Nuovi fondali interni70.webp e pose della madre in mamma70.webp. Riusati Promessamesi dalla Piazza, il Notaio dal ponte e Ben dalla stazione. Aggiornati index.html, opening.js, opening.css e tests/apertura.cjs. Il parametro prologo=1 permette di rivedere le scene. Le vecchie tavole restano in archivio e non sono caricate.

Verificati in Chromium locale i 22 passaggi e i due enigmi. Ispezionati fotogrammi della firma, del registratore, della fotografia e del treno. Restano da affinare alcuni passaggi fra pose. Nessun test su telefono fisico. Prossima fase M2.

## 28 dicembre 2026 · v69, Unbe Pictures e il regionale

M1 in stazione/prova. Aggiunti opening.js, opening.css e prologo69.webp, collegati da index.html e play.js. Sigla, menu, opzioni, prologo interattivo, ripresa, salvataggio precedente e arrivo sul binario. Il ritorno dalla mappa usa luogo=stazione. Il gioco in test salta il menu.

Collaudo in Chromium locale sulle risorse del repository. Percorso normale, salti, ripresa, recupero di una partita con prove, ritorno e separazione della modalità test. Test ripetibile in tests/apertura.cjs. Nessuna prova su telefono fisico o sulle scene oltre la stazione in questa revisione. Prossimo sviluppo M2.

## 28 dicembre 2026 · v68, M0 e il nome sotto la firma

Dossier 14 e aggiornamento di bibbia 01, inchiesta 02, ricostruzione 06, percorsi 07, patti 10 e mappa HTML. Fissato il viaggio del 2001 e distinto il ritiro del cappello dalla rinuncia. Corrette le battute in viale, piazza, torre, San Nicola e ponte. Aggiornati i riferimenti agli script in index.html. Nessuna nuova scena oltre la Rancia.

Test logici con `node tests/continuita.cjs` su copia dei file. Tre finali in due ordini senza deviazioni, prerequisiti facoltativi, sequenza del 1994, controlli dei patti, dialoghi e sintassi. Chromium locale privo dell’eseguibile. Restano da verificare grafica, salvataggi, storia e test in partita. Prossimo sviluppo M1.

## 28 dicembre 2026 · Continuità fra chat

Aggiunti AGENTS.md, STATO.md e questo registro. Aggiornato README.md con il punto di ingresso al gioco attivo e alla documentazione. Nessuna modifica al gioco v67. Verificati i riferimenti di partenza sul ramo main. Rimane aperta M0.

## 28 dicembre 2026 · Revisione narrativa e roadmap

[Commit c72c3f3](https://github.com/unbll/tolentino-game/commit/c72c3f393c6d0f840aa508c705d45bf7088514d0) · ROADMAP.md

Confrontati sorgenti e documenti narrativi. Pianificati raccordi della storia, apertura, treno, menu, livelli, finali e collaudo M0–M7. Gioco invariato. Le proposte narrative restano da validare. Nessun playtest completo.

## 28 dicembre 2026 · v67, Maria e la seconda copia

[Commit a645335](https://github.com/unbll/tolentino-game/commit/a6453358c7ee7e43a3b5bca3bf69b912db42b75c) · stazione/prova/ · index.html, play.js, ponte.js, lago67.webp e maria67.webp

Inseriti il ritiro del cappello, la seconda copia, il lago facoltativo e l’anteprima della Rancia. Stato ricostruito dai sorgenti. Da verificare in partita lo sblocco dell’esterno e la ripresa. Per le revisioni precedenti consultare la cronologia Git.
