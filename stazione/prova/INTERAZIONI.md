# Interazioni comuni di Ben Detto

In ogni livello, presente e futuro, gli elementi interattivi del mondo condividono questi comportamenti.

- La luce di interazione è diffusa e color avorio, con bordi sfumati anche sulle sagome animate.
- Con il mouse, il soggetto sotto il puntatore si illumina e mostra il nome.
- Con il pulsante dell’occhio o il tasto H, tutti i soggetti interattivi in vista si illuminano. I nomi sono selezionabili. Premere di nuovo spegne la modalità.
- Selezionare un soggetto apre il menu radiale, salvo i passaggi diretti. La luce segue la camera e sparisce durante i menu e le transizioni bloccanti.
- Inserire soltanto gli elementi già disponibili. Gli indizi futuri restano nascosti.

## Nuove scene

Usare il ciclo comune tick di play.js. Per le scene a scorrimento impostare avenue e scrollXbar e registrare i soggetti nella lista items. Un oggetto minimo è ad esempio

    {n:'Lettera', v:[500,320,64,42], x:410/143,
     actions:[['see','Leggi',leggiLettera],['exit','Prendi',prendiLettera]]}

n indica il nome visibile, v contiene centro e semidimensioni nel mondo e x indica dove Ben si ferma. Cambiare la lista quando cambia lo stato di un enigma. La funzione Luce.finish applica un alone automatico agli elementi privi di grafica dedicata.

Per un profilo preciso impostare outline con un Path2D nelle coordinate della scena. Chiamare Luce.scenery dopo il fondale e prima dei personaggi per preservare le occlusioni. Per un personaggio usare Luce.actor con lo stesso nome e gli argomenti di drawImage del fotogramma. L’opzione outline impostata a null esclude eventuali profili omonimi già presenti. Mantenere nomi distinti tra i personaggi della stessa scena.

## Verifica

Dalla radice del progetto eseguire `python tests/interazioni.py` con Playwright e Chromium installati. Il test usa un browser isolato e un server locale. Verifica le scene esistenti e una scena di prova senza grafica dedicata. Aggiungere i nuovi luoghi al percorso di test.

## Link permanenti per ogni aggiornamento

- Storia da condividere — https://unbll.github.io/tolentino-game/stazione/prova/?modo=storia
- Test con mappa libera — https://unbll.github.io/tolentino-game/stazione/prova/?modo=test

Mantenere separati i salvataggi e conservare il parametro modo nei trasferimenti. Ogni nuovo luogo deve essere raggiungibile in test senza indizi preliminari. Aggiungere i sottoambienti alla scelta del rispettivo luogo, come per Stazione e Piazza della Libertà. Gli enigmi restano giocabili.
