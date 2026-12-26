# Binario uno · prova 3D 0.2

[Apri la scena su GitHub Pages](https://unbll.github.io/tolentino-game/stazione/)

Tocca un punto della banchina per camminare. Cambia lato anche a metà passo. La profondità del clic non imposta la direzione. «Dettaglio» avvicina la camera. Il pensionato, il cane, l’insegna e la sala d’attesa rispondono al tocco. Dalla bisaccia puoi mostrare la foto oppure raggiungere la radio. La mostra prosegue nel prototipo narrativo 12, con il suo salvataggio separato.

## Obiettivi e limiti

Personaggi articolati e scenario costruiti da geometrie 3D in Three.js. La scena usa WebGL 2 e la copia locale della libreria con licenza MIT. Nessuna immagine di sfondo o sprite del protagonista. La camera parte dal binario, poi il primo clic porta al campo laterale. La guida è una curva parametrica sul piano del marciapiede. I clic sono risolti sulla proiezione orizzontale della curva. La telecamera ruota progressivamente per passare dall’ingresso al campo laterale. La rotazione del corpo passa dal fronte. Le gambe usano una soluzione geometrica a due segmenti. La camminata e il perno sono approssimati, senza blocco del piede tramite motion capture. L’animazione del parlato è procedurale e muta.

Modelli, misure e dettagli architettonici provvisori. Restano da verificare facciata, finestre, arredi e dimensioni su rilievi della stazione attuale. Non usare questa scena come riferimento per la planimetria. Non contiene il resto del capitolo in 3D. La demo 0.9 resta separata.

## Prova locale

Da questa cartella eseguire `python3 -m http.server 8000` e aprire http://localhost:8000/ in un browser con WebGL 2 attivo. Su telefono è preferibile l’orientamento orizzontale.
