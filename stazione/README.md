# Binario uno · prova 2.5D 0.4

[Apri la scena su GitHub Pages](https://unbll.github.io/tolentino-game/stazione/)

Tocca la banchina per camminare. Cambia lato anche a metà passo. Ben si gira passando di fronte e resta sul lato sicuro della linea gialla. «Dettaglio» ingrandisce l’intera composizione. «Campo largo» ripristina il taglio originale.

Puoi parlare al pensionato, osservare il cane, leggere il cartello e ascoltare la radio vicino alla porta. Dalla bisaccia puoi mostrare la foto oppure raggiungere la radio. La mostra prosegue nel prototipo narrativo 12 con il suo salvataggio separato.

## Regia e implementazione

La vista lungo i binari resta fissa anche dopo il primo clic. Il fondale banchina.webp deriva dal concept della stazione ripulito delle figure. Le animazioni ambientali sono sovrapposte in canvas. Ben, il pensionato e il cane sono modelli articolati renderizzati su fondo trasparente con Three.js e WebGL 2. Un piano invisibile riceve le ombre. Il movimento è orizzontale a quota costante. Le zone interattive usano le coordinate della composizione 1672 × 941, corrette per lo zoom.

## Limiti della prova

I modelli e le animazioni procedurali sono provvisori. I dialoghi sono muti. La scena riprende la prospettiva del riferimento artistico e non costituisce un rilievo della stazione. Il resto del capitolo e la demo 0.9 rimangono separati. Three.js è distribuito localmente con licenza MIT in LICENSE.txt.

## Aggiornamento 0.4

Ben e il pensionato hanno volti distinti, sopracciglia e sguardo animati. Le parti rigide sono raggruppate per articolazione. I passi seguono la distanza percorsa, con un perno durante il cambio di direzione. La durata del parlato è indipendente dal tempo di lettura. La lente ingrandisce, la bisaccia apre gli oggetti illustrati. Si può chiudere con la croce, con Esc o toccando di nuovo la borsa.
