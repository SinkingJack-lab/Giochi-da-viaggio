/* Giochi 23–35. File generato: modificare le schede qui o con gli script in strumenti/. */
GV.add({
23:{
 "meta": {
  "g": "2",
  "m": "Carta e penna",
  "diff": "Media: logica posizionale",
  "dur": "10–20 min",
  "kid": "Sì, con 3 cifre dagli 8 anni",
  "mec": "Decrittazione di un codice"
 },
 "desc": "Il gioco di carta e penna da cui deriva Mastermind. Ognuno nasconde un numero di 4 cifre e lo deduce dall'avversario a colpi di tentativi, sapendo solo quante cifre sono giuste e quante al posto giusto.",
 "schema": "bulls",
 "cap": "Con il codice 4271, il tentativo 1234 ha un toro (il 2) e due mucche (l'1 e il 4). Il tentativo 5689 non ha nulla: quattro cifre eliminate in un colpo.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Ognuno scrive in segreto un numero di 4 cifre tutte diverse (da 0 a 9; può cominciare con lo 0, per esempio 0492)."
   ]
  },
  {
   "h": "Il turno",
   "li": [
    "A turno si dice un tentativo di 4 cifre.",
    "Si gioca alternandosi. Ogni tentativo deve avere, come il numero segreto, 4 cifre tutte diverse.",
    "L'avversario risponde con quanti tori (cifra giusta al posto giusto) e quante mucche (cifra giusta al posto sbagliato) contiene. Non dice quali.",
    "Ognuno tiene sul foglio la tabella dei propri tentativi e delle risposte."
   ]
  },
  {
   "h": "Vittoria",
   "li": [
    "Vince chi ottiene per primo 4 tori.",
    "Se il primo giocatore indovina, l'altro ha un ultimo tentativo per pareggiare.",
    "Variante Mastermind: si usano colori o cifre ripetibili, e un solo giocatore indovina mentre l'altro risponde."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni",
  "t": "Tre cifre",
  "li": [
   "Numeri di 3 cifre tutte diverse.",
   "Si possono usare solo le cifre da 1 a 6.",
   "L'adulto aiuta a tenere la tabella dei tentativi."
  ]
 },
 "tip": "Un tentativo con zero tori e zero mucche vale oro: elimina quattro cifre in un colpo. Nei primi due tentativi usa cifre tutte diverse (per esempio 0123 e 4567) per sapere subito dove stanno le cifre giuste.",
 "obj": "Indovinare il numero segreto dell'avversario prima che lui indovini il tuo."
},
24:{
 "meta": {
  "g": "2",
  "m": "Foglio a quadretti (griglie 10×10) e penna",
  "diff": "Alta: intersezione di insiemi",
  "dur": "20–35 min",
  "kid": "Dai 10 anni; con la battaglia navale classica dai 7",
  "mec": "Feedback aggregato, deduzione"
 },
 "desc": "Salvo è la versione «a salve» della battaglia navale, pubblicata già nel 1931. Si sparano tutti i colpi insieme e si viene a sapere solo il bilancio complessivo: la battaglia navale diventa un problema di logica.",
 "schema": "salvo",
 "cap": "La prima salva da 7 colpi: un colpo ha preso la corazzata, ma la risposta non dice quale. I turni successivi servono a scoprirlo.",
 "sec": [
  {
   "h": "La flotta",
   "li": [
    "Su una griglia 10×10 (righe A–J, colonne 1–10) ognuno posiziona, senza che si tocchino neanche in diagonale: 1 corazzata da 4 caselle, 1 incrociatore da 3 e 2 cacciatorpediniere da 2.",
    "Le navi si dispongono in orizzontale o in verticale, mai in diagonale.",
    "Ogni nave vale un certo numero di colpi: corazzata 3, incrociatore 2, ogni cacciatorpediniere 1. In tutto 7 colpi per salva."
   ]
  },
  {
   "h": "Il fuoco a salve",
   "li": [
    "Al tuo turno dichiari in un solo blocco tutte le coordinate della salva: all'inizio 7 caselle diverse.",
    "Sulla griglia di tiro scrivi il numero del turno nelle caselle sparate."
   ]
  },
  {
   "h": "La risposta",
   "li": [
    "L'avversario non dice quali colpi sono andati a segno: dice solo il bilancio, per esempio «1 sulla corazzata, 1 su un cacciatorpediniere, 5 in acqua».",
    "Quando tutte le caselle di una nave sono state colpite, chi la possiede annuncia «affondata».",
    "Con le salve successive incroci le informazioni per capire quali caselle contenevano i bersagli.",
    "Quando una nave affonda, chi la perde spara da allora in poi tanti colpi in meno quanto il suo valore. Vince chi affonda per primo tutta la flotta avversaria.",
    "Si spara alternandosi. Se il primo giocatore affonda l'ultima nave, l'altro spara un'ultima salva per pareggiare."
   ]
  }
 ],
 "kids": {
  "age": "Dai 7 anni (proposta nuova)",
  "t": "Battaglia navale classica",
  "li": [
   "Un colpo per volta, con risposta «acqua», «colpito» o «affondato».",
   "Griglia 8×8 e tre navi: da 3, da 2 e da 2."
  ]
 },
 "tip": "Ripeti nella salva successiva due o tre caselle sospette insieme a caselle nuove: se il bilancio cambia, sai da dove veniva il colpo. Le navi non si toccano, quindi ogni nave affondata libera tutte le caselle intorno.",
 "rev": "Il numero di colpi legato al valore delle navi è la variante del compendio. Nel Salvo classico si spara un colpo per ogni nave ancora a galla.",
 "obj": "Affondare per primi tutta la flotta avversaria."
},
25:{
 "meta": {
  "g": "2",
  "m": "Foglio, 2 penne di colore diverso",
  "diff": "Media",
  "dur": "5–10 min",
  "kid": "Sì, dagli 8 anni; con il Sim lento dai 7",
  "mec": "Teoria dei grafi"
 },
 "desc": "Inventato nel 1969 dal crittografo Gustavus Simmons. Sei punti, quindici segmenti possibili e una sola regola: non chiudere un triangolo del proprio colore. Il teorema di Ramsey garantisce che qualcuno lo farà.",
 "schema": "sim",
 "cap": "Il rosso ha già due lati di un triangolo: se chiudesse la linea tratteggiata, perderebbe.",
 "sec": [
  {
   "h": "Le regole",
   "li": [
    "Si disegnano 6 punti ai vertici di un esagono.",
    "A turno ogni giocatore unisce due punti con un segmento del proprio colore (o continuo contro tratteggiato).",
    "Si decide a sorte chi comincia; ogni segmento si può tracciare una volta sola.",
    "Perde chi forma per primo un triangolo del proprio colore con i vertici su tre dei 6 punti. I triangolini formati dagli incroci all'interno non contano."
   ]
  },
  {
   "h": "Perché non si pareggia",
   "li": [
    "Con 6 punti, comunque si colorino i 15 segmenti con due colori, un triangolo di un solo colore c'è sempre: è il teorema di Ramsey, R(3,3) = 6.",
    "Con gioco perfetto vince il secondo giocatore, ma la strategia è troppo complessa da memorizzare."
   ]
  }
 ],
 "kids": {
  "age": "Dai 7 anni (proposta nuova)",
  "t": "Sim lento",
  "li": [
   "Prima di ogni mossa si contano insieme i triangoli quasi chiusi.",
   "Si può ritirare una mossa per partita."
  ]
 },
 "tip": "Evita di dare a un punto molti segmenti del tuo colore: ogni coppia di tuoi segmenti dallo stesso punto crea un lato proibito. Nel finale conta i segmenti «sicuri» rimasti: chi ne ha di più vince.",
 "rev": "Il compendio indicava una durata fino a 25 minuti: una partita di Sim dura al massimo 15 mosse.",
 "obj": "Non essere i primi a formare un triangolo del proprio colore."
},
26:{
 "meta": {
  "g": "2",
  "m": "Foglio a quadretti (15×15), 2 penne",
  "diff": "Media",
  "dur": "10–25 min",
  "kid": "Sì, dai 7 anni; con Quattro in fila dai 6",
  "mec": "Allineamento"
 },
 "desc": "Il «cinque in fila» giapponese, giocato su carta da generazioni. La regola di apertura Swap2, usata nei tornei, toglie al primo giocatore il vantaggio che altrimenti lo renderebbe imbattibile.",
 "schema": "gomoku",
 "cap": "Cinque X in diagonale: la partita è vinta. Le O non sono riuscite a bloccare per tempo.",
 "sec": [
  {
   "h": "Le regole",
   "li": [
    "Su una griglia di 15×15 incroci si segnano a turno X e O.",
    "Se preferite si gioca dentro le caselle invece che sugli incroci: non cambia nulla. La X muove per prima, poi si alterna.",
    "Vince chi allinea esattamente 5 simboli in orizzontale, verticale o diagonale. Sei o più in fila non valgono."
   ]
  },
  {
   "h": "Apertura Swap2",
   "li": [
    "Il primo giocatore segna 3 simboli dove vuole: due X e una O. Poi il secondo sceglie fra tre possibilità.",
    "a) Prendere le O e segnare la quarta mossa, una O.",
    "b) Prendere le X: allora il primo giocatore, che ora ha le O, segna la quarta mossa.",
    "c) Segnare altre due mosse, una X e una O, e lasciare al primo giocatore la scelta del simbolo; chi ha le O fa la mossa successiva."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Quattro in fila",
  "li": [
   "Griglia 10×10 e 4 in fila per vincere.",
   "Niente apertura Swap2: inizia il più piccolo."
  ]
 },
 "tip": "Una fila di tre aperta ai due lati va bloccata subito, una di quattro è già perduta. Crea minacce doppie: due file di tre che si incrociano su una casella vuota.",
 "obj": "Allineare per primi cinque simboli."
},
27:{
 "meta": {
  "g": "2",
  "m": "Carta e penna, oppure monete o fiammiferi",
  "diff": "Alta: algebra binaria",
  "dur": "5–15 min",
  "kid": "Sì, dai 7 anni; con il Nim delle monete dai 6",
  "mec": "Gioco imparziale"
 },
 "desc": "Il gioco matematico per eccellenza: Charles Bouton ne pubblicò la soluzione completa nel 1901, ed è diventato famoso con il film L'anno scorso a Marienbad. Con le righe da 1, 3, 5 e 7 stanghette chi sa contare in binario vince sempre.",
 "schema": "nim",
 "cap": "Le quattro righe scritte in binario: ogni potenza di 2 compare un numero pari di volte, quindi la somma XOR è zero e chi deve muovere perde.",
 "sec": [
  {
   "h": "Le regole",
   "li": [
    "Si tracciano 4 righe da 1, 3, 5 e 7 stanghette.",
    "A turno si sceglie una sola riga e si cancellano quante stanghette si vuole, da una all'intera riga.",
    "I giocatori si alternano e non si può passare.",
    "Versione normale: vince chi cancella l'ultima stanghetta. Versione Marienbad (misère): chi cancella l'ultima perde."
   ]
  },
  {
   "h": "La strategia perfetta",
   "li": [
    "Scomponi ogni riga in potenze di 2 (4, 2, 1). Alla fine del tuo turno ogni potenza deve comparire un numero pari di volte: è la somma XOR uguale a zero.",
    "Da una posizione con XOR zero ogni mossa la rompe; da una con XOR diverso da zero esiste sempre una mossa che la riporta a zero.",
    "Nella versione Marienbad si gioca allo stesso modo finché resta una riga con più di una stanghetta; poi lascia all'avversario un numero dispari di righe da una.",
    "Con 1-3-5-7 la somma XOR iniziale è zero: chi gioca per secondo vince, se non sbaglia."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Nim delle monete",
  "li": [
   "Una sola riga di 15 monete: a turno se ne tolgono 1, 2 o 3.",
   "Chi prende l'ultima perde.",
   "Poi si cerca insieme il trucco: lasciare all'avversario 13, 9, 5 e infine 1 moneta."
  ]
 },
 "tip": "Se tocca a te da una posizione con XOR zero, fai mosse piccole: allunghi la partita e dai all'avversario più occasioni di sbagliare.",
 "obj": "Versione normale: cancellare l'ultima stanghetta. Versione Marienbad: costringere l'avversario a cancellarla."
},
28:{
 "meta": {
  "g": "2",
  "m": "Foglio, 2 penne di colore diverso",
  "diff": "Media",
  "dur": "5–15 min",
  "kid": "Sì, dai 7 anni; con Ponti piccoli dai 6",
  "mec": "Connessione, topologia"
 },
 "desc": "Inventato dal matematico David Gale e presentato da Martin Gardner su Scientific American nel 1958. Due griglie di puntini intrecciate: ogni ponte tracciato blocca un ponte dell'avversario.",
 "schema": "bridgit",
 "cap": "Il rosso collega sinistra e destra, il blu alto e basso. Ogni ponte attraversa lo spazio dove passerebbe un ponte avversario.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Rosso: una griglia di 6 colonne per 5 righe di puntini.",
    "Blu: una griglia di 5 colonne per 6 righe, con i puntini negli spazi tra quelli rossi."
   ]
  },
  {
   "h": "Le regole",
   "li": [
    "A turno si traccia un ponte orizzontale o verticale tra due propri puntini vicini, senza mai incrociare un ponte avversario.",
    "Ognuno collega solo i propri puntini: due puntini sono vicini quando stanno uno accanto all'altro nella stessa riga o nella stessa colonna della propria griglia. Un ponte tracciato non si cancella.",
    "Il rosso deve collegare il lato sinistro con il destro, il blu l'alto con il basso.",
    "Vince chi completa per primo il collegamento. Il pareggio è impossibile.",
    "Chi comincia ha un vantaggio: alternate il primo giocatore da una partita all'altra."
   ]
  },
  {
   "h": "Curiosità",
   "li": [
    "Oliver Gross dimostrò che il primo giocatore ha sempre una strategia vincente; Alfred Lehman trovò nel 1964 la soluzione generale."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Ponti piccoli",
  "li": [
   "Griglie più piccole: 4×3 per il rosso e 3×4 per il blu.",
   "Il bambino gioca per primo."
  ]
 },
 "tip": "Rispondi a ogni ponte avversario con il ponte che lo incrocia sullo stesso quadrato: è il cuore della strategia vincente del primo giocatore.",
 "rev": "Aggiunti attribuzione e risultato matematico: il primo giocatore vince sempre con il gioco perfetto.",
 "obj": "Collegare per primi i propri due lati opposti con una catena di ponti."
},
29:{
 "meta": {
  "g": "2–6",
  "m": "Foglio a quadretti, penne colorate",
  "diff": "Media: calcolo vettoriale",
  "dur": "15–30 min",
  "kid": "Dai 9 anni; con la pista larga dagli 8",
  "mec": "Inerzia, traiettorie"
 },
 "desc": "Reso celebre da Martin Gardner su Scientific American nel gennaio 1973. Su un foglio a quadretti si simula la fisica di un'auto: velocità, frenata e sbandata in curva, tutto con gli incroci della griglia.",
 "schema": "racetrack",
 "cap": "Da A a B l'auto si è mossa di 3 a destra e 1 in alto. Ripetendo lo spostamento si arriva al centro C; la mossa può finire su C o su uno degli 8 punti intorno. Qui il pilota sceglie D e accelera.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Si disegna una pista chiusa, larga 4–6 quadretti, con una linea di partenza e arrivo.",
    "Le auto partono ferme su incroci della linea di partenza.",
    "Si decide l'ordine di gioco; ognuno muove a turno, una mossa per turno."
   ]
  },
  {
   "h": "Il movimento",
   "li": [
    "Alla prima mossa ci si sposta di un quadretto in una delle 8 direzioni.",
    "Poi, a ogni turno, si ripete lo spostamento del turno precedente (stessi quadretti in orizzontale e in verticale) e si trova il centro d'inerzia.",
    "Si sceglie come arrivo il centro oppure uno degli 8 incroci intorno: in pratica si può cambiare la velocità di al massimo 1 quadretto per direzione. Si traccia il segmento."
   ]
  },
  {
   "h": "Schianti e vittoria",
   "li": [
    "Se il segmento esce dalla pista o tocca il bordo, l'auto si ferma sull'ultimo incrocio dentro la pista lungo quella traiettoria, riparte da ferma e salta il turno successivo.",
    "Due auto non possono fermarsi sullo stesso incrocio.",
    "Il traguardo va tagliato nel verso di marcia dopo un giro completo. Se più auto lo tagliano nello stesso giro di turni, vince quella che lo supera di più."
   ]
  }
 ],
 "kids": {
  "age": "Dai 8 anni (proposta nuova)",
  "t": "Pista larga",
  "li": [
   "Pista larga 8 quadretti, con curve ampie.",
   "Chi esce di pista riparte da fermo, ma senza saltare il turno."
  ]
 },
 "tip": "Frena in anticipo: in una curva stretta devi arrivare con una velocità di uno o due quadretti, e per perdere velocità servono tanti turni quanti ne hai usati per accelerare.",
 "obj": "Completare un giro di pista e tagliare per primi il traguardo, senza uscire di strada."
},
30:{
 "meta": {
  "g": "2 o più (a coppie)",
  "m": "Carta e penna",
  "diff": "Media: psicologia",
  "dur": "10–20 min",
  "kid": "Dai 9 anni; con Tre campi dagli 8",
  "mec": "Allocazione segreta"
 },
 "desc": "Il problema del Colonnello Blotto fu formulato dal matematico Émile Borel nel 1921 ed è un classico della teoria dei giochi. Si distribuiscono truppe in segreto su più campi di battaglia: vince chi prevede meglio dove l'altro concentrerà le forze.",
 "schema": "blotto",
 "cap": "Anna punta tutto su C3 e C4, Bruno si distribuisce in modo uniforme: Bruno vince 8 a 7.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Ci sono 5 campi di battaglia: il campo 1 vale 1 punto, il campo 5 ne vale 5, per 15 punti a round.",
    "Ognuno ha 100 soldati."
   ]
  },
  {
   "h": "Il round",
   "li": [
    "Ognuno scrive in segreto quanti soldati manda su ogni campo; la somma deve fare 100.",
    "Si usano solo numeri interi, zero compreso: lasciare un campo vuoto è una scelta legittima.",
    "Si scoprono i fogli insieme. Su ogni campo chi ha più soldati prende i punti di quel campo; in caso di parità nessuno li prende.",
    "Si gioca al meglio dei 3 o dei 5 round. Con più giocatori si fanno sfide a coppie e si sommano i punti."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Tre campi",
  "li": [
   "3 campi che valgono 1, 2 e 3 punti, e 10 soldati a testa.",
   "Si usano monete come soldati, nascoste dietro la mano."
  ]
 },
 "tip": "Non esiste una distribuzione migliore in assoluto: conta prevedere l'avversario. Regalare un campo con zero soldati libera forze per vincere tutti gli altri. Evita i numeri tondi: 21 batte 20.",
 "obj": "Vincere i campi di battaglia che valgono di più, indovinando dove l'avversario si concentra."
},
31:{
 "meta": {
  "g": "3–6",
  "m": "Carta, penna e un mazzo",
  "diff": "Media",
  "dur": "10–20 min",
  "kid": "Dai 9 anni; con l'asta semplice dagli 8",
  "mec": "Asta cieca, gestione del budget"
 },
 "desc": "Un'asta segreta in dieci round con un budget unico per tutta la partita. La regola che la rende crudele: anche il secondo miglior offerente paga.",
 "schema": "asta",
 "cap": "All'asta c'è una Donna da 12 punti. Anna vince e paga 30; Bruno, secondo, paga comunque la metà della sua offerta.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Ognuno parte con 100 monete per l'intera partita. Il budget resta segreto, ma ognuno lo aggiorna onestamente sul proprio foglio.",
    "Si mescola il mazzo: ogni carta vale da 1 (Asso) a 13 (Re) punti."
   ]
  },
  {
   "h": "Il round",
   "li": [
    "Si gira una carta. Tutti scrivono in segreto un'offerta, da 0 al proprio budget residuo, e le rivelano insieme.",
    "Il miglior offerente prende la carta e paga l'intera offerta.",
    "Il secondo miglior offerente non prende nulla ma paga comunque metà della sua offerta, arrotondata per difetto.",
    "Offerte pari: se due o più offerte più alte sono uguali, si annullano e quei giocatori non pagano nulla. Tra le offerte rimaste si ripete il confronto: la più alta vince la carta e paga, la seconda paga la metà.",
    "Chi non vuole partecipare a un'asta offre 0."
   ]
  },
  {
   "h": "Fine",
   "li": [
    "Dopo 10 round vince chi ha più punti nelle carte conquistate; in caso di parità, chi ha più monete rimaste."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Asta semplice",
  "li": [
   "30 monete e 6 round.",
   "Paga solo chi vince l'asta."
  ]
 },
 "tip": "Arrivare secondi costa: o punti per vincere, o offri poco. Le carte alte attirano offerte alte, quindi spesso le carte medie sono un affare.",
 "rev": "Il riferimento a «QE / Fistful of Coins» del compendio non ha riscontro: la meccanica è una variante del compendio stesso.",
 "obj": "Conquistare le carte con più punti senza sprecare le monete, che devono bastare per tutte le aste."
},
32:{
 "meta": {
  "g": "4–9",
  "m": "2 mazzi (servono fino a 8 carte uguali), foglio con la legenda dei luoghi",
  "diff": "Bassa",
  "dur": "15–30 min",
  "kid": "Sì, dagli 8 anni",
  "mec": "Deduzione sociale"
 },
 "desc": "Ispirato a Spyfall di Alexandr Ushan (2014). Tutti conoscono il luogo segreto tranne la spia: con domande ambigue si cerca di smascherarla, senza rivelarle dove ci si trova.",
 "schema": "spia",
 "cap": "La legenda dei 13 luoghi e una distribuzione di esempio: chi ha un 5 sa di essere sulla Nave pirata, chi ha il Jolly è la spia.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Su un foglio visibile a tutti si scrive la legenda dei 13 luoghi, uno per valore: A Sottomarino, 2 Base spaziale, 3 Ristorante, 4 Ospedale, 5 Nave pirata, 6 Casinò, 7 Circo, 8 Aereo, 9 Scuola, 10 Spiaggia, J Banca, Q Treno, K Castello.",
    "Per ogni valore si fa un pacchetto di carte uguali, una in meno dei giocatori (con 5 giocatori, 4 carte; con i due mazzi del kit si arriva a 8 carte, quindi a 9 giocatori), e si mescolano i pacchetti coperti.",
    "Un giocatore pesca un pacchetto senza guardarlo, aggiunge 1 Jolly, mescola e distribuisce una carta a testa."
   ]
  },
  {
   "h": "Il gioco",
   "li": [
    "Ognuno guarda la propria carta: un numero indica il luogo sulla legenda; il Jolly indica la spia, che non sa dove si trova.",
    "Chi ha distribuito fa la prima domanda a un giocatore a scelta, chiamandolo per nome («Paola, quanto spesso vieni qui?»). Le domande devono essere abbastanza vaghe da non svelare il luogo alla spia, e abbastanza precise da riconoscere chi non lo conosce.",
    "Chi risponde fa la domanda successiva a un altro giocatore, ma non a chi gliel'ha appena fatta.",
    "Il round dura circa 8 minuti: usate un timer.",
    "Accusa: una volta per round ogni giocatore può fermare il gioco e accusare qualcuno. Se tutti gli altri, tranne l'accusato, sono d'accordo, l'accusato scopre la carta e il round finisce; altrimenti si riprende con le domande.",
    "Allo scadere del tempo, a turno ognuno può fare un'ultima accusa, con la stessa regola.",
    "La spia, in qualsiasi momento tranne durante un voto, può rivelarsi e provare a indovinare il luogo: il round finisce subito."
   ]
  },
  {
   "h": "Vittoria",
   "li": [
    "Gli onesti vincono se smascherano la spia.",
    "La spia vince se viene accusato un innocente, oppure se in qualsiasi momento si rivela e indovina il luogo."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Spia con 6 luoghi",
  "li": [
   "Solo 6 luoghi molto diversi tra loro (A–6).",
   "Le domande hanno risposta sì o no."
  ]
 },
 "tip": "Da onesto, rispondi con dettagli che solo chi conosce il luogo capirebbe. Da spia, ascolta prima di parlare e dai risposte che vanno bene per più luoghi.",
 "obj": "Per gli onesti: smascherare la spia. Per la spia: non farsi scoprire o indovinare il luogo."
},
33:{
 "meta": {
  "g": "2–20",
  "m": "Carta e penna",
  "diff": "Bassa–Media",
  "dur": "15–30 min",
  "kid": "Sì, dai 7 anni",
  "mec": "Lessico, deduzione"
 },
 "desc": "Quattro giochi di parole da carta e penna: un duello di deduzione (Jotto), un classico di velocità (Nomi, cose, città), un gioco di pensiero comune (Unanimo) e una griglia di lettere (Boggle su carta).",
 "schema": "parole",
 "cap": "A sinistra una griglia di Boggle con la parola CANE. A destra un turno di Jotto: TRENO ha 3 lettere in comune con PORTA.",
 "sec": [
  {
   "h": "Jotto (2 giocatori)",
   "li": [
    "Ognuno scrive in segreto una parola di 5 lettere tutte diverse.",
    "A turno si propone una parola di prova; l'avversario dice solo quante lettere ha in comune con la sua, senza dire se sono al posto giusto.",
    "Anche le parole di prova devono essere parole italiane vere di 5 lettere tutte diverse. Si gioca alternandosi.",
    "Se una prova ha 5 lettere in comune, l'avversario dice anche se è proprio la sua parola: potrebbe essere un anagramma.",
    "Vince chi indovina per primo la parola avversaria."
   ]
  },
  {
   "h": "Nomi, cose, città",
   "li": [
    "Si tracciano le colonne delle categorie, si estrae una lettera e tutti compilano la riga il più in fretta possibile.",
    "Per estrarre la lettera, uno recita l'alfabeto a mente e un altro dice «basta»: la lettera a cui è arrivato è quella del turno. Il primo che completa la riga dice «stop» e tutti smettono di scrivere.",
    "Punti: 20 se sei l'unico ad aver riempito la categoria, 10 per una parola valida diversa da tutte, 5 per una parola scritta anche da altri, 0 se vuota o errata."
   ]
  },
  {
   "h": "Unanimo",
   "li": [
    "Si annuncia un tema (l'estate, i pirati) e ognuno scrive in segreto 8 parole collegate, cercando quelle che scriveranno anche gli altri.",
    "Ogni parola vale tanti punti quante sono le persone che l'hanno scritta; quelle scritte da una sola persona valgono zero."
   ]
  },
  {
   "h": "Boggle su carta",
   "li": [
    "Ognuno disegna una griglia 4×4. A turno ogni giocatore dice una lettera ad alta voce e tutti la scrivono in una casella libera della propria griglia, finché sono piene.",
    "In 3 minuti si cercano parole collegando lettere vicine, anche in diagonale, senza riusare una casella.",
    "Le parole trovate da più giocatori si annullano.",
    "Le parole devono avere almeno 3 lettere. Punti per le parole rimaste: 3–4 lettere 1 punto, 5 lettere 2, 6 lettere 3, 7 lettere 5, 8 o più 11."
   ]
  }
 ],
 "kids": {
  "age": "Dai 7 anni (proposta nuova)",
  "t": "Parole facili",
  "li": [
   "Nomi, cose, città con 3 categorie e senza tempo limite.",
   "Jotto con parole di 4 lettere."
  ]
 },
 "tip": "In Jotto scegli parole di prova con lettere frequenti (A, E, O, R, T) all'inizio, poi cambia una lettera alla volta. In Unanimo scegli la prima parola che ti viene in mente: è quella che scriveranno gli altri.",
 "rev": "Rimossa l'attribuzione di Unanimo, non verificata.",
 "obj": "Jotto: indovinare la parola avversaria. Nomi, cose, città: riempire più categorie. Unanimo: pensare come gli altri. Boggle: trovare parole che gli altri non hanno trovato."
},
34:{
 "meta": {
  "g": "2–10",
  "m": "Fogli di carta e penne a sfera",
  "diff": "Bassa",
  "dur": "10–20 min",
  "kid": "Sì, dai 5 anni (ideale in treno e in aereo)",
  "mec": "Destrezza, disegno cooperativo"
 },
 "desc": "Due giochi di destrezza con la penna (Birocalcio e Biropista) e due di disegno a staffetta (Frankenstein e il Telefono di carta).",
 "schema": "birocalcio",
 "cap": "Nel Birocalcio la penna scatta e lascia una scia dal centro verso la porta. In Frankenstein il foglio si piega in quattro fasce.",
 "sec": [
  {
   "h": "Birocalcio e Biropista",
   "li": [
    "Si appoggia la punta della penna sul foglio tenendola verticale, con l'indice in cima, e la si fa scattare con un colpetto: la penna scivola lasciando una scia.",
    "Birocalcio: si parte dal centrocampo e ogni tiro parte dalla fine della scia precedente, finché qualcuno entra nella porta avversaria.",
    "Nel Birocalcio si tira alternandosi, ognuno verso la porta dell'altro. Se la scia esce dal campo, l'avversario riparte dal bordo nel punto di uscita; dopo un gol si riparte dal centrocampo.",
    "Biropista: si disegna un circuito e lo si percorre senza uscire dai bordi; chi esce salta un turno."
   ]
  },
  {
   "h": "Frankenstein",
   "li": [
    "Si piega un foglio in 4 fasce orizzontali.",
    "Il primo disegna la testa e lascia sporgere i segni del collo oltre la piega; il secondo, senza vedere la testa, disegna il busto; il terzo le gambe; il quarto i piedi.",
    "Si apre il foglio e si guarda il risultato."
   ]
  },
  {
   "h": "Telefono di carta",
   "li": [
    "Ognuno ha un mazzetto di foglietti e scrive una frase segreta sul primo; poi passa il mazzetto a sinistra.",
    "Chi lo riceve legge la frase, la mette in fondo e disegna ciò che ha letto; il successivo guarda solo il disegno e scrive che cos'è.",
    "Si alternano frasi e disegni finché il mazzetto torna al proprietario."
   ]
  }
 ],
 "kids": {
  "age": "Dai 5 anni",
  "t": "Così come sono",
  "li": [
   "Sono già giochi per bambini: l'unico accorgimento è usare penne a sfera economiche per il Birocalcio.",
   "Nel Telefono di carta, frasi brevi e concrete."
  ]
 },
 "tip": "Nel Birocalcio un colpetto deciso e breve controlla la direzione meglio di uno lungo. Nel Telefono di carta, i disegni semplici producono gli equivoci più divertenti.",
 "obj": "Birocalcio: segnare nella porta avversaria. Biropista: completare il circuito per primi. Nei giochi di disegno non si vince: conta il risultato."
},
35:{
 "meta": {
  "g": "6–20+ (a squadre)",
  "m": "Foglietti, penne, un cappello o una ciotola, timer da 60 secondi",
  "diff": "Bassa",
  "dur": "45–60 min",
  "kid": "Sì, dai 7 anni (divertimento assicurato)",
  "mec": "Memoria collettiva, mimo"
 },
 "desc": "Il gioco del cappello, da cui deriva il gioco commerciale Time's Up. Gli stessi nomi vanno indovinati tre volte, con regole sempre più strette: la memoria dei round precedenti fa il resto.",
 "schema": "cappello",
 "cap": "I tre round con lo stesso mazzo di foglietti: descrizione libera, una sola parola, solo mimo.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Ognuno scrive 4 nomi di personaggi reali o immaginari noti a tutti, li piega e li mette nel cappello.",
    "Ci si divide in squadre."
   ]
  },
  {
   "h": "Il turno",
   "li": [
    "Le squadre si alternano, e in ogni squadra si alterna chi spiega.",
    "A turno un giocatore ha 60 secondi per far indovinare alla propria squadra quanti più foglietti possibile: 1 punto per foglietto.",
    "Allo scadere dei 60 secondi il foglietto che hai in mano torna nel cappello. Se dici il nome, o una sua parte, quel foglietto torna nel cappello senza punto.",
    "Quando il cappello è vuoto il round finisce; si rimettono tutti gli stessi foglietti nel cappello e si passa al round successivo."
   ]
  },
  {
   "h": "I tre round",
   "li": [
    "Round 1: si può dire qualsiasi cosa tranne il nome stesso, e non si può passare.",
    "Round 2: una sola parola; la squadra ha un solo tentativo, e si può passare.",
    "Round 3: solo mimo, in silenzio assoluto.",
    "Vince la squadra con più punti dopo i tre round."
   ]
  }
 ],
 "kids": {
  "age": "Dai 7 anni",
  "t": "Cappello dei bambini",
  "li": [
   "Animali, oggetti e personaggi dei cartoni al posto dei personaggi famosi.",
   "90 secondi per turno.",
   "Nel secondo round sono permesse due parole."
  ]
 },
 "tip": "Nel primo round usa descrizioni che creano parole chiave memorabili: nel secondo round basterà quella parola.",
 "obj": "Far indovinare alla propria squadra più nomi possibile nei tre round."
}
});
