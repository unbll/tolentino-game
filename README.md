# Ben Detto · Il Diavolo nei dettagli

**Ripresa del lavoro** · [Stato e prossima attività](STATO.md) · [Roadmap](ROADMAP.md) · [Registro revisioni](REVISIONI.md) · [Istruzioni per gli agenti](AGENTS.md)

[Gioca la storia](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia) · [Mappa di test](https://unbll.github.io/tolentino-game/stazione/prova/?modo=test) · [Sorgenti del gioco in sviluppo](stazione/prova/)

**v77 · Documenti di Ben** · Apri lo zaino con I e seleziona la foto di Ada. G gira il documento, + e − regolano lo zoom fino al 300%, 0 lo ripristina. Trascina il foglio ingrandito. Dopo lo scambio con Ivo premi C per affiancare la locandina. Esc torna allo zaino.

**v76 · [Viale Benadduci · test](https://unbll.github.io/tolentino-game/stazione/prova/?modo=test&luogo=viale&v=76)** · Parla con Gino. Premi L per lo storico della visita e I per lo zaino. Nell’archivio della radio puoi confrontare le due tracce dopo aver trovato l’orario giusto.

**v72 · Diario di Ben** · Premi D, usa il libro nella barra o apri lo zaino. Il diario si apre sul livello attuale. Per sfogliare usa l’indice, le frecce o un gesto orizzontale. Scorri verticalmente gli appunti più lunghi. Gli aiuti sono separati.

[Prologo v75](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&prologo=1&v=75) · [Regionale v73](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&treno=1&v=75) · L’anteprima del regionale torna al menu senza cambiare la partita.

**v75 · [Prologo animato](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&prologo=1&v=75)** · In presenza di progressi il link avvia la riproduzione separata. In una partita nuova conduce direttamente all’avventura.

**v69 · [Avvia Unbe Pictures](https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia&sigla=1)** · Salta o Esc passa alla sequenza successiva. Una partita esistente può rivedere il prologo senza perdere le prove. Il menu è accessibile anche dalle opzioni. [Collaudo dell’apertura](tests/apertura.cjs).

**v68 · [Cronologia e prove M0](narrativa/Ben_Detto_14_Continuita.md)** · Verifica logica dalla radice con `node tests/continuita.cjs`. Il simulatore comprende anche le scene da produrre dopo il cancello della Rancia.

## Materiali di preproduzione narrativa

Avventura investigativa ambientata a Tolentino. Ben restaura una registrazione di suo nonno e segue la voce di Ada fino a una città che sta perdendo la memoria.

> Materiale per gli autori. I documenti rivelano il mistero e i possibili finali.

## Prova giocabile 2.5D

[Binario uno · Stazione di Tolentino](https://unbll.github.io/tolentino-game/stazione/) · [Note tecniche](stazione/README.md)

Scena WebGL 2 indipendente. Tocca a destra e a sinistra di Ben per invertire la marcia. La prospettiva del fondale animato resta fissa. Dettaglio ingrandisce la scena.

## Da dove iniziare

| Documento | Uso |
| --- | --- |
| [Bibbia narrativa 01](narrativa/Ben_Detto_Bibbia_Narrativa_01.md) | Cronologia, patti, regole, rivelazioni e finali. Include la nota sul cane che segue il riflesso di Ben. |
| [Mappa narrativa modificabile](narrativa/Ben_Detto_Trama.html) | Aprire nel browser, selezionare un capitolo e salvare una copia dopo le modifiche. |
| [Schema visivo](narrativa/Ben_Detto_Trama.png) | Vista sintetica del prologo, dei sei capitoli e dell’epilogo. |

[Apri la mappa interattiva su GitHub Pages](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_Trama.html)

La mappa HTML segue la revisione M0. La via integrale è stimata in 14 ore e 30 minuti, da misurare in partita. Il PNG conserva la prima bozza. Per condividere modifiche alla mappa salvare la copia HTML nel repository.

## Inchiesta del 1994

[02 · La notte in cui Ada se ne andò due volte](narrativa/Ben_Detto_02_Inchiesta_1994.md) — Prima stesura per gli autori. Personaggi, cronologia, false piste, fonti sonore e sei enigmi. Le aggiunte sono proposte da confrontare con la bibbia 01.

## Personaggi e dialoghi

[03 · Voci di famiglia](narrativa/Ben_Detto_03_Voci_di_famiglia.md) — Ben, Vittorio, Ada e la madre. Quattro scene di prova, scelte di conversazione e reazioni agli oggetti.

[04 · Gli abitanti di Tolentino](narrativa/Ben_Detto_04_Abitanti.md) — Promessamesi e Ferretti, la scena della panchina, i testimoni del viale e i personaggi del 1994.

## Lavagna investigativa

[05 · Apri la lavagna](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_05_Lavagna.html) · [File HTML](narrativa/Ben_Detto_05_Lavagna.html)

Seleziona un personaggio, segui i legami e confronta gli indizi disponibili entro ciascun capitolo. La vista Autori contiene spoiler. La distribuzione temporale è una proposta di lavoro. I sei nodi da risolvere restano separati dalla cronologia.

## La notte di Ada

[06 · Ricostruzione interattiva](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_06_Notte.html) · [File HTML](narrativa/Ben_Detto_06_Notte.html)

Confronta l’ascolto pubblico con le registrazioni interne, verifica gli interrogatori e prova a riordinare gli eventi. Le integrazioni al dossier 02 restano ipotesi di regia.

## Architettura degli enigmi

[07 · Simulatore dei percorsi](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_07_Enigmi.html) · [File HTML](narrativa/Ben_Detto_07_Enigmi.html)

Dipendenze, oggetti, indagini parallele e tre finali. La pista del cognome paterno è una proposta facoltativa. Le durate sono stime.

## Il padre di Ben

[08 · Il cognome sulla busta](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_08_Cognome.html) · [File HTML](narrativa/Ben_Detto_08_Cognome.html)

Proposta facoltativa per X1 e X5. Una busta, due parti di una ricevuta e una telefonata a Montréal. La scheda degli autori contiene la soluzione e le varianti.

## Ferretti, i patti e il prologo

[11 · Prova il prologo](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_11_Prologo.html) · [09 · Lucio Ferretti](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_09_Ferretti.html) · [10 · Simula la diretta e i tre finali](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_10_Patti.html)

Prototipi narrativi autonomi per telefono e desktop. Il 09 e il 10 contengono spoiler. Il prologo si può leggere senza audio. L’elenco chiuso dei convocati e il mandato attivo dalla firma sono ipotesi di lavoro. Restano da verificare il dialetto e i tempi di gioco.

## Capitolo I · Il forestiero

[12 · Gioca il capitolo I](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_12_Forestiero.html) · [File HTML](narrativa/Ben_Detto_12_Forestiero.html)

Prova narrativa delle quattro tappe A1–A4. Il copione di regia è in fondo alla pagina e contiene le soluzioni. Salvataggio locale del solo capitolo I.

## Direzione artistica

[13 · Atlante visivo](https://unbll.github.io/tolentino-game/narrativa/Ben_Detto_13_Regia.html) · [File HTML](narrativa/Ben_Detto_13_Regia.html)

Due studi della stazione e sei tavole precedenti. I riferimenti architettonici e le libertà scenografiche sono indicati per ciascuna vista.

## Prototipo precedente

La [demo 0.9](https://unbll.github.io/tolentino-game/) continua a usare i file di [archivio/tolentino-0.9](archivio/tolentino-0.9/). I due documenti HTML alla radice conservano gli indirizzi di gioco esistenti. La [copia originale](https://github.com/unbll/tolentino-game/tree/ba760935a7063d9750f0ed73ffee39188502cdd7) è conservata anche sul ramo `archivio/tolentino-0.9`.

## Mappa della storia · archivio della prima bozza

![Trama e azioni del giocatore](narrativa/Ben_Detto_Trama.png)
