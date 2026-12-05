# Giochi da Viaggio

App offline (PWA) con 53 giochi portatili per carte, dadi, carta e penna: regole passo passo, schemi illustrati e varianti per bambini.

App: https://sinkingjack-lab.github.io/giochi-da-viaggio/

## Struttura
- `index.html`: interfaccia, filtri e navigazione
- `dati/catalogo.js`: catalogo dei 53 giochi (metadati per i filtri)
- `dati/schede-NN.js`: schede complete, un file per blocco di giochi
- `schemi.js`: disegni SVG degli schemi
- `sw.js`: cache per l'uso offline (aumentare `VERSIONE` a ogni aggiornamento)
- `fonts/`, `icons/`, `manifest.webmanifest`: font locali, icone e installazione
