# Binario uno · prova illustrata 0.5

[Apri la scena su GitHub Pages](https://unbll.github.io/tolentino-game/stazione/)

Tocca la banchina per camminare. Puoi invertire la direzione anche a metà passo. Ben si gira passando di fronte e resta sul lato sicuro della linea gialla. La lente ingrandisce l’intera composizione senza cambiare la prospettiva.

Parla al pensionato, mostra la foto di Ada, osserva il cane, leggi il cartello e ascolta la radio vicino alla porta. La bisaccia contiene la foto e il registratore. Per chiuderla tocca la croce, premi Esc o tocca di nuovo la borsa. La mostra prosegue nel prototipo narrativo 12 con il suo salvataggio separato.

## Regia e implementazione

La vista lungo i binari resta fissa. Il fondale banchina.webp deriva dal concept della stazione ripulito delle figure. Le animazioni ambientali sono sovrapposte in canvas. I personaggi illustrati usano due tavole trasparenti con dodici disegni ciascuna. gesti.webp contiene Ben con la foto, la rotazione e il pensionato. passi.webp contiene otto pose di camminata e quattro del cane. Ogni posa ha un punto di appoggio sulla composizione 1672 × 941. La fase del passo segue la distanza percorsa. Nella 0.5 non viene caricato Three.js.

## Limiti della prova

Il movimento a sinistra usa la camminata specchiata. Le espressioni cambiano per pose, con un accenno di animazione della bocca, senza voce. La scena riprende la prospettiva del riferimento artistico e non costituisce un rilievo della stazione. Il resto del capitolo e la demo 0.9 rimangono separati.
