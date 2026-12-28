# Ben Detto · Da dove ripartire

**28 dicembre 2026 · Gioco v77 · M2 in corso**  
[Roadmap operativa](ROADMAP.md) · [Ultime revisioni](REVISIONI.md) · [Metodo di lavoro](AGENTS.md)

[Prologo v75](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&prologo=1&v=75) · [Regionale v73](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&treno=1&v=75) · Il [prologo](stazione/prova/prologo.js) ha quattro fondali. **Ben conserva il character design originale** della tavola [ben71.webp](stazione/prova/ben71.webp) indicata da Andrea e degli sprite gesti.webp e passi.webp. Le tre varianti di Ben della v74 sono scartate. Il sindaco ha pose proprie senza panchina. Evitare di reintrodurre ritagli della piazza. La consegna usa ben71.webp e cast74.webp. Per le mani nei primi piani usare mani74.webp. Collaudi con [tests/prologo74.cjs](tests/prologo74.cjs) e tests/apertura.cjs. Da valutare il ritmo con Andrea e la fluidità su telefono fisico. Le carrozze sono disegnate da regionale.js con regionale71.webp. Nella v73 l’ombra segue gli assi in prospettiva. La luce sul muso è più calda della fiancata. Preservare il bordo sinistro coperto fino all’uscita della coda e la banchina opposta libera all’arrivo. Controllare con tests/provaTreno.cjs. Preservare i design esistenti a ogni revisione.

**v72 · Diario di Ben** · Premi D, usa il libro nella barra o apri lo zaino. Il diario si apre sul livello attuale. Per sfogliare usa l’indice, le frecce o un gesto orizzontale. Scorri verticalmente gli appunti più lunghi. Gli aiuti sono separati.

[diario.js](stazione/prova/diario.js) e [diario.css](stazione/prova/diario.css) gestiscono le pagine. Per ogni nuovo livello aggiornare places, current, entries e recupero dei vecchi salvataggi. Conservare evidence.diario, elenco ordinato delle visite. Verificare con [tests/diario.cjs](tests/diario.cjs) e riprovare l’indice su dispositivo touch reale.

**M2 · v76** · [Viale Benadduci · test](https://unbll.github.io/tolentino-game/stazione/prova/?modo=test&luogo=viale&v=76). Dialoghi con ritratti originali e tasto L per le ultime 60 battute della visita. Registratore a due tracce, pausa, riascolto e scelta a fine ascolto. Etichette permanenti nello zaino. Codice in scena76.js e scena76.css, test in tests/scena76.cjs. Andrea vuole riprendere il prologo più avanti. Mantenere Ben della v75.

**v77 · Documenti di Ben** · Apri lo zaino con I e seleziona la foto di Ada. G gira il documento, + e − regolano lo zoom fino al 300%, 0 lo ripristina. Trascina il foglio ingrandito. Dopo lo scambio con Ivo premi C per affiancare la locandina. Esc torna allo zaino. I comandi per usare il documento richiamano le azioni locali. Controllare [documenti.js](stazione/prova/documenti.js) e [tests/documenti.cjs](tests/documenti.cjs) quando si aggiunge una destinazione.

## Prossima attività

M2 · Estendere il linguaggio visivo di Unbe Pictures al gioco. Prossimo punto della [roadmap](ROADMAP.md) · estendere i dialoghi del Viale a stazione, San Catervo e piazza. Rivedere poi i pannelli locali. Verificare anche la consegna della foto nei capitoli avanzati e il confronto con la prova di stampa di Vera. Verificare su telefono fisico. Mantenere luce avorio, occhio e H. Evitare regressioni nel passaggio tra scene.

[Sigla e menu](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&sigla=1) · [Codice M1](stazione/prova/opening.js) · [Stili](stazione/prova/opening.css) · [Test](tests/apertura.cjs). M1 include 22 passaggi, due interazioni ritmiche, l’arrivo animato, la discesa di Ben e il primo controllo. Modalità storia e test separate. Il prologo rigiocato dal menu torna al menu. La copia precedente è locale e viene sostituita solo dopo conferma.

La scena inedita in ordine di indagine resta la sala della fotografia alla Rancia, T5 in M3. [Dossier 14](narrativa/Ben_Detto_14_Continuita.md) e [grafo 07](narrativa/Ben_Detto_07_Enigmi.html) contengono le nuove dipendenze. La data settembre 2001, l’appendice, l’eco della voce e l’elenco chiuso dei convocati sono scelte di lavoro M0 da verificare con Andrea.

## Gioco attuale

- [Storia](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia) e [test libero](https://unbll.github.io/tolentino-game/stazione/prova/?modo=test). Sul ramo main il gioco attivo è in [stazione/prova/](stazione/prova/). La radice del sito ospita la vecchia demo.
- [Base v67 precedente alla revisione dei dialoghi](https://github.com/unbll/tolentino-game/commit/a6453358c7ee7e43a3b5bca3bf69b912db42b75c). Sigla → menu → prologo → regionale → stazione → viale Benadduci → San Catervo e Piazza → vetrina e 7B → torre → San Nicola → ponte e spiaggetta → cartellino del Notaio → Maria → seconda copia nel cappello → esterno della Rancia. Lago delle Grazie facoltativo.
- In [play.js](stazione/prova/play.js) controllare modalità, mappa e accessi. In [ponte.js](stazione/prova/ponte.js) seguire deposito, ritiro e contratto. La Rancia si apre in storia dopo la seconda copia. Ben deve cercare l’allegato B. L’interno resta da costruire.
- v68 aggiorna dialoghi, indizi, mappa di regia e simulatore. Test logico con Node superato. Restano da collaudare percorso completo, ripresa dei progressi e modalità test.

## Indicazioni di Andrea da conservare

- Intro del gioco, menu principale, introduzione narrativa e arrivo animato. Ben scende dal treno in stazione, il treno riparte e il controllo passa al giocatore. Rivedere tutti i menu con un’identità visiva coerente.
- Avventura investigativa a Tolentino. Atmosfera noir, ironia e autoironia di Ben, risposte multiple spiritose, dialetto e satira di provincia. Lasciare spazio ai momenti emotivi.
- Viale Benadduci resta un unico livello con Bar Gaia, Chinatown e Bar dell’Angolo. Nel mondo specchiato del ponte si vede Ben riflesso nell’acqua con il cane dietro di lui. Sul ponte Ben cammina da solo.
- Tenere aggiornato GitHub a ogni revisione, compresi decisioni, verifiche e prossimo passo.
