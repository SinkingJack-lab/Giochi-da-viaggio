/* Giochi 2–11. File generato dagli script di revisione. */
GV.add({
2:{
 "meta": {
  "g": "1–4",
  "m": "1 mazzo da 54 (52 + 2 Jolly)",
  "diff": "Alta: pianificazione e combinazioni",
  "dur": "20–35 min",
  "kid": "Dai 10 anni; con la versione allenamento dagli 8",
  "mec": "Cooperativo, gestione della mano"
 },
 "desc": "Gioco cooperativo creato per un normale mazzo di carte da Paul Abrahams, Luke Badger e Andy Richdale. La squadra affronta in sequenza i 12 sovrani corrotti (4 Fanti, 4 Donne, 4 Re). Le carte in mano sono insieme le armi per attaccare e i punti vita per incassare i contrattacchi.",
 "schema": "regicide",
 "cap": "I tre tipi di nemico con attacco e vita, e i poteri dei quattro semi.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Castello: in fondo i 4 Re mescolati, sopra le 4 Donne, in cima i 4 Fanti, tutto coperto. Si scopre il primo Fante: è il primo nemico.",
    "Taverna (mazzo di pesca): le carte dall'A al 10, più i Jolly indicati in tabella. La mano massima dipende dal numero di giocatori: si pesca fino al massimo e non lo si supera mai.",
    "Ognuno pesca dalla Taverna fino alla mano massima. Comincia un giocatore a caso e si procede in senso orario.",
    "Configurazione del regolamento ufficiale (Badgers from Mars, 2020). Altre edizioni o regole fatte in casa possono differire: in quel caso seguite quelle."
   ],
   "tb": {
    "h": [
     "Giocatori",
     "Jolly nella Taverna",
     "Mano massima"
    ],
    "r": [
     [
      "1",
      "nessuno (i 2 Jolly a parte)",
      "8"
     ],
     [
      "2",
      "nessuno",
      "7"
     ],
     [
      "3",
      "1",
      "6"
     ],
     [
      "4",
      "2",
      "5"
     ]
    ]
   }
  },
  {
   "h": "Il turno in 4 fasi",
   "li": [
    "Gioca una carta o una combinazione, oppure cedi il turno passando alla fase 4. Non puoi cedere se tutti gli altri hanno appena ceduto.",
    "Applica il potere del seme, se il nemico non è immune. ♥ Cura: mescola gli scarti, conta tante carte quanto il valore giocato e mettile sotto la Taverna. ♦ Pesca: a partire da te, a turno, si pesca una carta a testa fino a pescarne in tutto quante il valore (chi ha la mano piena salta). ♣ Danno doppio. ♠ Scudo: l'attacco del nemico scende del valore giocato, e lo scudo si accumula finché quel nemico resta in gioco.",
    "Infliggi il danno: sottrai il valore (doppio con ♣) dalla vita del nemico. A 0 o meno è sconfitto.",
    "Subisci il contrattacco: se il nemico è vivo ti colpisce con l'attacco ridotto dalle picche, e tu scarti carte per un valore totale almeno uguale. Se non ci riesci, la squadra perde.",
    "Le carte giocate contro un nemico restano scoperte sul tavolo finché quel nemico non è sconfitto: per questo gli scudi di picche si sommano. Le carte scartate per subire il contrattacco vanno invece subito negli scarti.",
    "Immunità: contro un nemico di fiori i fiori non raddoppiano, contro uno di cuori i cuori non curano, e così via. Il valore della carta conta sempre come danno."
   ]
  },
  {
   "h": "Nemico sconfitto",
   "li": [
    "Quando il nemico è sconfitto, tutte le carte giocate contro di lui vanno negli scarti. Il nemico va negli scarti anche lui, tranne quando il danno è esattamente uguale alla vita residua: allora va coperto in cima alla Taverna, e chi lo pesca lo usa come carta (Fante 10, Donna 15, Re 20, con il suo seme).",
    "Si scopre il nemico successivo e chi ha sconfitto il precedente salta la fase 4 e gioca subito un nuovo turno.",
    "La squadra vince quando sconfigge l'ultimo Re."
   ]
  },
  {
   "h": "Combinazioni e carte speciali",
   "li": [
    "Asso (compagno animale): da solo vale 1, oppure si gioca insieme a un'altra carta qualsiasi; i valori si sommano e si attivano entrambi i semi. Esempio: 8♦ + A♣ vale 9, il gruppo pesca 9 carte e il danno è 18.",
    "Combinazioni: 2, 3 o 4 carte dello stesso valore con somma fino a 10 (coppie dal 2 al 5, tris di 2 o di 3, quattro 2). Con ♥ e ♦ insieme si risolve prima la cura.",
    "Jolly (giullare): vale 0 e si gioca da solo. Annulla l'immunità del nemico, salta le fasi 3 e 4, e chi l'ha giocato sceglie chi giocherà il turno successivo.",
    "Non si può dire ai compagni quali carte si hanno in mano.",
    "Dopo un Jolly ognuno può dire se vorrebbe giocare il turno successivo, ma non perché."
   ]
  },
  {
   "h": "Solitario",
   "li": [
    "In solitario non si può cedere il turno.",
    "I 2 Jolly restano fuori dalla Taverna. All'inizio della fase 1, prima di giocare, oppure all'inizio della fase 4, prima di subire il danno, puoi girarne uno: scarti tutta la mano e ripeschi fino a 8. Non conta come pescare con i quadri e non annulla l'immunità del nemico.",
    "Vittoria d'oro senza usare Jolly, d'argento con 1, di bronzo con 2."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Allenamento al castello",
  "li": [
   "Solo Fanti e Donne: 8 nemici invece di 12.",
   "Mano massima di una carta in più.",
   "Si può parlare liberamente delle carte in mano.",
   "Un adulto aiuta a calcolare danno e contrattacco."
  ]
 },
 "tip": "Le picche sono la vera difesa: accumularle presto su Donne e Re riduce di molto i contrattacchi. Cercate di colpire esattamente la vita residua: un Re catturato nella Taverna vale 20.",
 "rev": "Parametri verificati sul regolamento ufficiale. Rispetto al compendio originale: tabella dei Jolly e della mano per numero di giocatori, momenti esatti in cui si gira un Jolly in solitario, limite al cedere il turno, divieto di parlare delle proprie carte.",
 "obj": "Sconfiggere in squadra tutti e 12 i nemici del castello, prima che qualcuno non riesca a reggere un contrattacco."
},
3:{
 "meta": {
  "g": "2–6 (meglio 3–6)",
  "m": "15 carte (tre copie di K, Q, J, 10 e A) + monete o tacche",
  "diff": "Media: bluff e deduzione",
  "dur": "10–15 min",
  "kid": "Dai 9 anni; con la versione a carte scoperte dagli 8",
  "mec": "Identità nascoste, eliminazione"
 },
 "desc": "Adattamento con carte tradizionali di Coup, di Rikki Tahta. Ognuno ha due personaggi segreti, che sono anche le sue due vite, ma può dichiarare di avere qualunque personaggio: finché nessuno lo sfida, il bluff funziona.",
 "schema": "coup",
 "cap": "I cinque personaggi con le loro azioni e i loro blocchi. Ogni azione o blocco di personaggio può essere un bluff.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Mazzo di corte di 15 carte: tre Re, tre Donne, tre Fanti, tre 10 e tre Assi, tutti dallo stesso mazzo.",
    "Ognuno riceve 2 carte coperte e 2 monete; le altre carte restano coperte al centro. In 2 giocatori chi inizia parte con 1 moneta sola."
   ]
  },
  {
   "h": "Come si dichiara",
   "li": [
    "Si gioca in senso orario. Le monete stanno in un tesoro comune al centro.",
    "Per usare un personaggio basta dire di averlo: puoi dichiarare qualsiasi personaggio, anche se non ce l'hai. È il cuore del gioco.",
    "Quando perdi una vita scegli tu quale delle tue carte scoprire; resta scoperta davanti a te e quel personaggio non conta più. Con entrambe le carte scoperte sei eliminato e restituisci le monete al tesoro."
   ]
  },
  {
   "h": "Azioni base",
   "li": [
    "Ogni turno fai una sola azione. Le azioni base non si possono sfidare.",
    "Reddito: prendi 1 moneta. Non si blocca.",
    "Aiuti esteri: prendi 2 monete. Chiunque dichiari il Duca può bloccarli.",
    "Colpo di Stato: paghi 7 monete e un avversario perde una vita, scoprendo una carta a sua scelta. Non si blocca. Se inizi il turno con 10 o più monete è obbligatorio."
   ]
  },
  {
   "h": "I personaggi",
   "li": [
    "Duca (Re): tassa, prendi 3 monete. Blocca gli aiuti esteri.",
    "Assassino (Asso): paghi 3 monete e un avversario perde una vita.",
    "Contessa (Donna): blocca l'assassinio contro di te; l'assassino perde comunque le 3 monete.",
    "Capitano (Fante): rubi 2 monete a un avversario (1 se ne ha una sola). Blocca il furto contro di te.",
    "Ambasciatore (10): peschi 2 carte, scegli quali tenere tra queste e le tue e rimetti le altre 2 nel mazzo. Blocca il furto contro di te."
   ]
  },
  {
   "h": "La sfida",
   "li": [
    "Prima che un'azione o un blocco di personaggio abbia effetto, chiunque può dire «sfido».",
    "Se più giocatori vogliono sfidare, sfida il primo che parla.",
    "Ordine delle reazioni: prima si può sfidare l'azione dichiarata; se l'azione resiste, il bersaglio può dichiarare un blocco (per gli aiuti esteri può bloccare chiunque); anche il blocco, a sua volta, si può sfidare.",
    "Se lo sfidato ha davvero la carta, la mostra: lo sfidante perde una vita, lo sfidato rimescola la carta mostrata nel mazzo, ne pesca un'altra e l'azione si risolve.",
    "Se lo sfidato bluffava, perde una vita e l'azione o il blocco viene annullato.",
    "Doppio pericolo contro l'Assassino: se sfidi un Asso vero, perdi una vita per la sfida e una per l'assassinio; lo stesso se dichiari la Contessa mentendo e vieni sfidato.",
    "Vince l'ultimo giocatore con almeno una carta coperta."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Corte a carte scoperte",
  "li": [
   "La prima partita si gioca con le carte scoperte, per imparare cosa fa ogni personaggio.",
   "Poi si gioca coperti ma senza Assassino e Contessa: 9 carte, adatta a 3 giocatori.",
   "Il Colpo di Stato costa 5 monete invece di 7."
  ]
 },
 "tip": "Il Duca è il bluff più comodo: tre monete a turno, e nessuno lo sfida volentieri. Conta le carte scoperte: se due Contesse sono già uscite, la terza dichiarata è molto sospetta.",
 "rev": "Le monete mancavano nel kit originale: aggiunte. Il mazzo di corte va preso da un solo mazzo, perché i dorsi non si distinguano.",
 "obj": "Restare l'ultimo giocatore con almeno un personaggio coperto."
},
4:{
 "meta": {
  "g": "2–4",
  "m": "1 mazzo da 52",
  "diff": "Bassa nelle regole, alta nella testa",
  "dur": "15–20 min",
  "kid": "Sì, dai 6 anni (ottimo per la concentrazione)",
  "mec": "Cooperativo silenzioso, percezione del tempo"
 },
 "desc": "Ispirato a The Mind di Wolfgang Warsch. Niente turni e niente parole: la squadra deve calare tutte le carte in ordine crescente percependo soltanto il ritmo degli altri. È un esercizio di empatia e di lettura del linguaggio del corpo.",
 "schema": "mind",
 "cap": "Ogni carta ha un posto unico sulla scala da 1 a 52: a parità di numero conta il seme (♠ < ♣ < ♦ < ♥). Più la tua carta è alta, più a lungo aspetti.",
 "sec": [
  {
   "h": "La scala da 1 a 52",
   "li": [
    "Ogni carta ha un valore unico: prima il numero (A=1 … K=13), poi, a parità di numero, il seme, dal più basso al più alto: ♠, ♣, ♦, ♥.",
    "Esempio: 4♠ < 4♣ < 4♦ < 4♥ < 5♠.",
    "È una versione compatta per un mazzo da 52 carte. L'originale (The Mind) usa 100 carte; i livelli sono 12 in 2, 10 in 3 e 8 in 4; si parte con tante vite quanti sono i giocatori e una stella ninja, e superando alcuni livelli si guadagnano vite e stelle."
   ]
  },
  {
   "h": "Livelli",
   "li": [
    "Nella versione compatta i parametri non cambiano con il numero di giocatori: 3 vite e 8 livelli (10 per i più esperti). Non ci sono stelle ninja né premi.",
    "Al livello 1 si dà 1 carta a testa, al livello 2 due, e così via fino al livello 8 (10 per i più esperti). A ogni livello si rimescola tutto il mazzo.",
    "A ogni livello si distribuiscono le carte coperte; ognuno guarda le proprie e le tiene in mano. Il livello è superato quando tutte le carte sono state calate.",
    "Variante con stella ninja: la squadra ha una stella per partita. Se tutti alzano la mano, la si usa: ognuno scarta scoperta la propria carta più bassa e il livello continua."
   ]
  },
  {
   "h": "Il silenzio",
   "li": [
    "Si appoggiano le mani sul tavolo per concentrarsi e si comincia. È vietato parlare, fare cenni o battere il tempo.",
    "Non ci sono turni: quando senti che è passato abbastanza tempo rispetto alla tua carta più bassa, la cali scoperta al centro."
   ]
  },
  {
   "h": "Errori e vittoria",
   "li": [
    "Se qualcuno ha in mano una carta più bassa di quella appena calata dice «alt» e la mostra: la squadra perde 1 vita e tutti scartano scoperte le carte più basse di quella calata. Poi ci si concentra di nuovo e il livello continua.",
    "Se due carte arrivano sul tavolo insieme, si mettono in ordine crescente e si controlla se qualcuno aveva carte più basse.",
    "Si vince completando l'ultimo livello prima di perdere tutte le vite.",
    "Quando le vite finiscono la partita è persa."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Flusso corto",
  "li": [
   "Solo 20 carte: l'A–10 di picche vale 1–10, l'A–10 di cuori vale 11–20.",
   "Livelli da 1 a 4 e 4 vite.",
   "Prima di ogni livello si può dire «pronti» tutti insieme."
  ]
 },
 "tip": "Il ritmo è condiviso: se qualcuno cala presto, tutti devono accelerare la propria stima. Una mano che esita a lungo sopra il tavolo comunica qualcosa: probabilmente quella carta è vicina alla tua.",
 "rev": "Versione compatta non ufficiale: 52 carte, 3 vite e 8 livelli per tutti, senza stelle ninja. L'originale usa carte da 1 a 100, vite e livelli secondo il numero di giocatori e stelle ninja per scartare tutti insieme la carta più bassa.",
 "obj": "Calare insieme, senza parlare, tutte le carte in ordine crescente e superare l'ultimo livello prima di finire le vite."
},
5:{
 "meta": {
  "g": "2 (Kuhn), 2–8 (Poker Indiano)",
  "m": "3 carte (J, Q, K) oppure il mazzo, segnapunti",
  "diff": "Media: equilibrio di Nash",
  "dur": "10–20 min",
  "kid": "Variante Poker Indiano: sì, dai 7 anni",
  "mec": "Informazione asimmetrica, bluff"
 },
 "desc": "Il Kuhn Poker fu ideato nel 1950 dal matematico Harold Kuhn a Princeton, come il poker più piccolo possibile che conservi il bluff: tre carte e due giocatori. Il Poker Indiano ribalta l'informazione: vedi le carte di tutti tranne la tua, appoggiata sulla fronte.",
 "schema": "kuhn",
 "cap": "L'albero delle decisioni del Kuhn Poker. I numeri nelle foglie sono il totale del piatto al confronto.",
 "sec": [
  {
   "h": "Kuhn Poker: preparazione",
   "li": [
    "Si usano solo un Fante (basso), una Donna (media) e un Re (alto).",
    "Ognuno mette 1 punto nel piatto e riceve una carta coperta; la terza resta coperta e nessuno la vede."
   ]
  },
  {
   "h": "Kuhn Poker: le decisioni",
   "li": [
    "Il primo giocatore può bussare oppure puntare 1.",
    "Se bussa, il secondo può bussare a sua volta (si confrontano le carte e la più alta vince il piatto di 2) oppure puntare 1: allora il primo passa, perdendo, o vede aggiungendo 1.",
    "Se il primo punta, il secondo passa, perdendo, o vede: al confronto la carta più alta vince il piatto di 4.",
    "Chi parla per primo si alterna a ogni mano. Giocate un numero pari di mani, per esempio 20, e contate i punti."
   ]
  },
  {
   "h": "Kuhn Poker: la strategia",
   "li": [
    "Chi ha il Re non perde mai al confronto; chi ha il Fante vince solo se fa passare l'altro. Chi ha la Donna è nel dilemma: l'avversario punta con il Re o bluffa con il Fante?",
    "In equilibrio il primo giocatore bluffa con il Fante con una probabilità α tra 0 e 1/3, e punta con il Re con probabilità 3α. Il gioco favorisce il secondo giocatore di circa 1/18 di punto a mano."
   ]
  },
  {
   "h": "Poker Indiano",
   "li": [
    "Ognuno mette 1 punto nel piatto, pesca una carta senza guardarla e la tiene sulla fronte, rivolta verso gli altri: vedi le carte di tutti tranne la tua, e le reazioni degli altri ti dicono qualcosa della tua.",
    "Parla per primo il giocatore a sinistra del mazziere, poi gli altri in senso orario. Finché nessuno ha puntato, si può bussare (non si mette nulla) o puntare 1.",
    "Dopo una puntata ognuno deve scegliere: passare (abbandona la mano e ciò che ha già messo), vedere (mette quanto serve per pareggiare) o rilanciare di 1. Al massimo 3 rilanci per mano.",
    "Il giro finisce quando chi è rimasto ha messo la stessa cifra. Al confronto vince la carta più alta; l'Asso è la più alta, i semi non contano e a parità il piatto si divide.",
    "Se tutti passano tranne uno, quello vince il piatto senza mostrare la carta. Poi il mazziere passa a sinistra."
   ]
  }
 ],
 "kids": {
  "age": "Dai 7 anni",
  "t": "Carta sulla fronte, senza soldi",
  "li": [
   "Si gioca il Poker Indiano con fagioli o tacche, 5 a testa.",
   "Una sola domanda per turno: «resti o passi?», senza rilanci.",
   "Chi resta con la carta più alta prende il piatto."
  ]
 },
 "tip": "Nel Kuhn Poker, da secondo giocatore con la Donna, vedi una puntata circa una volta su tre: è la frequenza che rende inutile il bluff avversario. Nel Poker Indiano osserva chi esita a puntare contro di te: è l'indizio migliore sulla carta che hai in fronte.",
 "rev": "Strategia d'equilibrio verificata: il valore del gioco è −1/18 per il primo giocatore.",
 "obj": "Vincere più punti possibile: al confronto con la carta più alta, oppure facendo passare gli altri."
},
6:{
 "meta": {
  "g": "3–6",
  "m": "1 mazzo da 52, 3 vite a testa (segnalini o tacche)",
  "diff": "Bassa",
  "dur": "15–25 min",
  "kid": "Sì, dai 7 anni (ottimo per il calcolo mentale)",
  "mec": "Gestione della mano, controllo della somma"
 },
 "desc": "Gioco tradizionale di sopravvivenza aritmetica: tutti aggiungono valori a un totale comune, e chi è costretto a superare 99 perde una vita. Le carte speciali ribaltano la situazione all'ultimo momento.",
 "schema": "ninetynine",
 "cap": "Una sequenza di esempio con il totale dopo ogni carta. A quota 99 restano utili solo le carte che non aumentano il totale.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Ognuno riceve 3 carte e 3 vite. Il mazzo resta al centro e il totale parte da 0.",
    "Il mazziere dà 3 carte a testa; comincia il giocatore alla sua sinistra e si gioca in senso orario. Quando il mazzo finisce si rimescolano le carte giocate, tranne l'ultima."
   ]
  },
  {
   "h": "Il turno",
   "li": [
    "Cali una carta scoperta, dici ad alta voce il nuovo totale e peschi per tornare a 3 carte. Se dimentichi di pescare prima che giochi il successivo, resti con una carta in meno fino alla fine della mano.",
    "A ogni turno devi giocare una carta. Il totale non scende mai sotto 0: se è sotto 10, il 10 vale +10.",
    "Se non puoi giocare nessuna carta senza superare 99, perdi una vita e si riparte da 0. Chi perde tutte le vite è eliminato; vince l'ultimo rimasto.",
    "Dopo una vita persa si raccolgono tutte le carte, si ridistribuisce e comincia chi ha perso la vita."
   ]
  },
  {
   "h": "Valori delle carte",
   "li": [
    "Le carte dal 2 all'8, tranne il 4, aggiungono il loro valore. Le altre seguono la tabella."
   ],
   "tb": {
    "h": [
     "Carta",
     "Effetto"
    ],
    "r": [
     [
      "A",
      "+1 oppure +11"
     ],
     [
      "J e Q",
      "+10"
     ],
     [
      "4",
      "vale 0 e inverte il giro"
     ],
     [
      "9",
      "vale 0 (passo)"
     ],
     [
      "10",
      "−10 oppure +10"
     ],
     [
      "K",
      "porta subito il totale a 99"
     ]
    ]
   }
  }
 ],
 "kids": {
  "age": "Dai 7 anni (proposta nuova)",
  "t": "Cinquanta",
  "li": [
   "Limite a 50 invece di 99; si usano solo le carte dall'A al 10 più i Re.",
   "Il 10 vale sempre −10, il 9 è il passo, il Re porta a 50. Gli altri numeri aggiungono il loro valore, anche il 4.",
   "Nelle prime mani si gioca con le carte scoperte, contando insieme."
  ]
 },
 "tip": "Tieni sempre una carta di salvataggio (9, 4, 10 o Re) per quando il totale supera 90. Un Re giocato a 60 è spesso uno spreco: costringe il successivo a usare la sua salvezza, ma lascia te senza difese al giro dopo.",
 "obj": "Non essere mai costretti a portare il totale oltre 99: vince l'ultimo che ha ancora vite."
},
7:{
 "meta": {
  "g": "3–8",
  "m": "1 mazzo fino a 5 giocatori, 2 mazzi da 6 in su",
  "diff": "Bassa",
  "dur": "15–30 min",
  "kid": "Sì, per tutti (dai 6 anni)",
  "mec": "Scarto, bluff, memoria"
 },
 "desc": "Uno dei giochi di bluff più diffusi al mondo (in inglese Cheat o I Doubt It). Bisogna liberarsi di tutte le carte calandole coperte e dichiarandone il valore in sequenza: le carte non si vedono, quindi si può mentire.",
 "schema": "dubito",
 "cap": "Chi è di turno dichiara «due Assi» ma cala un 7 e un 9. Un avversario dubita: si girano solo le ultime carte calate, e chi ha mentito raccoglie il pozzo.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Si distribuiscono tutte le carte.",
    "Il primo giocatore deve dichiarare degli Assi, il successivo dei 2, poi dei 3 e così via fino al Re; dopo il Re si riparte dall'Asso."
   ]
  },
  {
   "h": "Il turno",
   "li": [
    "Comincia il giocatore alla sinistra del mazziere e si gioca in senso orario.",
    "Cali da 1 a 4 carte coperte sul pozzo (fino a 8 con due mazzi) e dichiari quante sono e il valore obbligato: «due Assi».",
    "Puoi dire la verità o mentire sul valore. Anche una carta in più nascosta sotto le altre conta come bugia."
   ]
  },
  {
   "h": "Dubito",
   "li": [
    "Prima che il giocatore successivo cali, chiunque può dire «dubito»: si girano solo le ultime carte calate.",
    "Se erano false, chi le ha calate raccoglie tutto il pozzo. Se erano vere, lo raccoglie chi ha dubitato.",
    "Se più giocatori dicono «dubito» insieme, vale il primo; nel dubbio, il più vicino a sinistra di chi ha calato.",
    "Dopo una sfida il gioco riprende dal giocatore successivo, con il valore successivo della sequenza."
   ]
  },
  {
   "h": "Fine",
   "li": [
    "Vince chi resta per primo senza carte.",
    "Chi cala le ultime carte vince solo se nessuno lo sfida o se la sfida conferma che diceva la verità."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Dubito piccolo",
  "li": [
   "Si usano solo le carte dall'A al 6 (24 carte).",
   "Si cala sempre una sola carta.",
   "Chi dubita a torto raccoglie solo le ultime 3 carte del pozzo."
  ]
 },
 "tip": "Conta le carte che hai in mano: se hai tre Re e qualcuno dichiara «due Re», mente di sicuro. L'ultima calata viene quasi sempre contestata: conserva una carta vera per chiudere.",
 "obj": "Liberarsi per primi di tutte le carte."
},
8:{
 "meta": {
  "g": "2–10+",
  "m": "Mazzo da 40 (o il francese senza 8, 9 e 10)",
  "diff": "Bassa",
  "dur": "15–45 min",
  "kid": "Sì, dai 6 anni (ottimo per i mezzi punti)",
  "mec": "Push-your-luck, sfida al banco"
 },
 "desc": "Classico italiano delle feste: bisogna avvicinarsi a sette e mezzo senza superarlo, sfidando il banco.",
 "schema": "settemezzo",
 "cap": "Tre mani: 7 e figura fanno sette e mezzo reale; 5, 2 e figura fanno 7 e mezzo; 6 e 3 sballano.",
 "sec": [
  {
   "h": "Valori",
   "li": [
    "Le carte dall'A al 7 valgono il loro numero; le figure (J, Q, K) valgono mezzo punto.",
    "La matta, il Re di ♦, vale a scelta mezzo punto o un intero da 1 a 7."
   ]
  },
  {
   "h": "Le puntate",
   "li": [
    "Il banco fissa la puntata minima e massima prima di cominciare; si punta con fagioli, gettoni o tacche sul foglio.",
    "Chi batte il banco riceve dal banco quanto ha puntato; chi perde paga la sua puntata al banco."
   ]
  },
  {
   "h": "Il giro",
   "li": [
    "Il banco dà una carta coperta a testa e una a sé. Si gioca in senso antiorario, a partire dalla destra del banco: ognuno guarda la sua carta, punta e chiede «carta» quante volte vuole (le carte arrivano scoperte) oppure dice «sto».",
    "Chi supera 7 e mezzo sballa e paga subito il banco.",
    "Infine il banco scopre la sua carta e gioca per sé. Se sballa paga tutti i rimasti; se si ferma, incassa da chi ha un punteggio uguale o inferiore (il pareggio è del banco) e paga chi ha di più."
   ]
  },
  {
   "h": "Premi",
   "li": [
    "Sette e mezzo reale: un 7 e una figura con due sole carte. Viene pagato il doppio, e chi lo fa diventa banco nella mano successiva.",
    "Se il sette e mezzo reale lo fa il banco, il banco non cambia. Se nessuno lo fa, il banco passa al giocatore successivo dopo un numero di mani deciso prima di cominciare (per esempio 5).",
    "Regola locale facoltativa: se la prima carta è un 4, puoi mostrarlo e cambiarlo."
   ]
  }
 ],
 "kids": {
  "age": "Dai 6 anni (proposta nuova)",
  "t": "Sette e mezzo senza soldi",
  "li": [
   "Si punta con fagioli o tacche, 10 a testa.",
   "Niente matta.",
   "Nelle prime mani il banco è un adulto, che conta ad alta voce."
  ]
 },
 "tip": "Ignorando le carte già uscite: con 5 sballi con circa metà delle carte, con 6 con circa 6 su 10. Sopra il 5 conviene di solito fermarsi.",
 "rev": "La regola del 4 da cambiare non è standard: indicata come regola locale facoltativa.",
 "obj": "Arrivare il più vicino possibile a 7 e mezzo senza superarlo e fare un punteggio più alto del banco."
},
9:{
 "meta": {
  "g": "3–13",
  "m": "4 carte uguali per giocatore; tappi o oggetti facoltativi",
  "diff": "Bassa",
  "dur": "10–30 min",
  "kid": "Sì, dai 5 anni (rumoroso e velocissimo)",
  "mec": "Scambio simultaneo, riflessi"
 },
 "desc": "Gioco di velocità conosciuto con molti nomi: Asino, Tappo, Porco, Merda (in inglese Spoons). Tutti si passano carte nello stesso momento; chi completa per primo un poker dà il segnale, e l'ultimo a reagire paga.",
 "schema": "asino",
 "cap": "Tutti passano una carta coperta al vicino nello stesso momento. Chi ha quattro carte uguali dà il segnale.",
 "sec": [
  {
   "h": "Preparazione",
   "li": [
    "Si prendono dal mazzo 4 carte uguali per ogni giocatore: in 5, quattro Assi, quattro 2, quattro 3, quattro 4 e quattro 5. Si mescolano e se ne danno 4 a testa.",
    "Variante con i tappi: al centro si mettono tanti tappi quanti sono i giocatori meno uno."
   ]
  },
  {
   "h": "Lo scambio",
   "li": [
    "Al «via!», tutti passano contemporaneamente una carta coperta al vicino di destra e prendono quella che arriva da sinistra. Si continua a ritmo.",
    "Ognuno ha sempre 4 carte in mano: ne passa una e ne riceve una. La parola del segnale si sceglie prima di cominciare."
   ]
  },
  {
   "h": "Il segnale",
   "li": [
    "Chi completa un poker grida la parola convenuta e mette la mano al centro del tavolo (o prende un tappo). Tutti devono imitarlo subito.",
    "L'ultimo a mettere la mano, o chi resta senza tappo, prende una lettera di A-S-I-N-O.",
    "Le finte sono permesse: chi tocca il centro per sbaglio prende la lettera."
   ]
  },
  {
   "h": "Fine",
   "li": [
    "Perde chi completa la parola ASINO.",
    "Variante a punti: chi sbaglia pesca una carta di penalità (figure 10, Asso 11) e perde chi arriva a 101."
   ]
  }
 ],
 "kids": {
  "age": "Dai 5 anni (proposta nuova)",
  "t": "Al rallentatore",
  "li": [
   "Il ritmo lo scandisce un adulto: «uno, due, passa».",
   "Niente finte.",
   "Al posto delle lettere, l'ultimo fa una piccola penitenza scelta dal gruppo."
  ]
 },
 "tip": "Scegli presto il valore da collezionare: quello di cui hai già due carte. Tieni d'occhio le mani degli altri più delle tue carte: il segnale non sempre si sente.",
 "obj": "Completare per primi un poker (quattro carte uguali) o, almeno, non essere l'ultimo a reagire al segnale."
},
10:{
 "meta": {
  "g": "Esattamente 5",
  "m": "Mazzo da 40 (dal francese: togli 8, 9 e 10)",
  "diff": "Media: deduzione sociale e prese",
  "dur": "30–60 min",
  "kid": "Dai 10 anni",
  "mec": "Asta, alleanza nascosta (2 contro 3)"
 },
 "desc": "La briscola a cinque, molto diffusa in Italia. Con un'asta si conquista il diritto di chiamare una carta: chi la possiede diventa il socio segreto del chiamante, e per tutta la mano gli altri devono capire chi è.",
 "schema": "briscola",
 "cap": "Ordine di forza e punti delle carte, che è anche l'ordine in cui si scende durante l'asta. Nel mazzo francese: K = Re, Q = Cavallo, J = Fante.",
 "sec": [
  {
   "h": "Valori e ordine",
   "li": [
    "Ordine di forza nelle prese: Asso, 3, Re, Cavallo, Fante, 7, 6, 5, 4, 2.",
    "Punti: Asso 11, 3 10, Re 4, Cavallo 3, Fante 2, le altre zero. In tutto 120: per vincere ne servono almeno 61.",
    "Si gioca in senso antiorario, come nei giochi di carte italiani. Il mazziere cambia a ogni mano."
   ]
  },
  {
   "h": "L'asta",
   "li": [
    "Il mazziere dà 8 carte a testa; l'asta comincia dal giocatore alla sua destra.",
    "A turno ognuno offre un valore da chiamare, senza dire il seme. Ogni offerta deve essere più bassa della precedente, scendendo nell'ordine Asso, 3, Re, Cavallo, Fante, 7, 6, 5, 4, 2: più bassa è la carta, più l'offerta è ambiziosa, perché il socio sarà più debole. Chi passa esce dall'asta e non può rientrare.",
    "Chi chiama il 2 promette 61 punti; da lì si continua alzando i punti promessi, da 62 in su («2 a 62», «2 a 65»…) fino a 120.",
    "Vince l'asta l'ultimo rimasto. Se passano tutti senza offrire, si ridistribuisce."
   ]
  },
  {
   "h": "Chiamata e socio",
   "li": [
    "Il vincitore dell'asta chiama la carta e il seme, che diventa la briscola: «chiamo il 2 di coppe».",
    "Chi ha quella carta è il socio segreto e non può rivelarsi a parole: si capisce dal gioco, per esempio quando carica di punti le prese del chiamante o quando cala la carta chiamata.",
    "Se il chiamante chiama una carta che ha in mano, gioca da solo contro quattro."
   ]
  },
  {
   "h": "Il gioco",
   "li": [
    "Esce per primo il giocatore alla destra del mazziere. Il chiamante non sa chi sia il socio finché la carta chiamata non viene giocata.",
    "Non c'è obbligo di rispondere al seme. Vince la presa la briscola più alta, altrimenti la carta più alta del seme d'uscita; chi prende esce."
   ]
  },
  {
   "h": "Punteggi",
   "li": [
    "I segni dipendono dai punti promessi nell'asta (tabella). Se la coppia raggiunge i punti promessi, chiamante e socio incassano e i tre avversari pagano; se fallisce, i segni si invertono.",
    "Se il chiamante gioca da solo prende il doppio della sua quota e ognuno dei quattro avversari paga la quota indicata.",
    "Cappotto (tutte e 8 le prese a una squadra): punteggi raddoppiati."
   ],
   "tb": {
    "h": [
     "Punti promessi",
     "Chiamante",
     "Socio",
     "Ogni avversario"
    ],
    "r": [
     [
      "61–70",
      "±2",
      "±1",
      "∓1"
     ],
     [
      "71–80",
      "±4",
      "±2",
      "∓2"
     ],
     [
      "81–90",
      "±6",
      "±3",
      "∓3"
     ],
     [
      "91–100",
      "±8",
      "±4",
      "∓4"
     ],
     [
      "101–120",
      "±10",
      "±5",
      "∓5"
     ]
    ]
   }
  }
 ],
 "kids": {
  "age": "Dai 10 anni (proposta nuova)",
  "t": "Chiamata facile",
  "li": [
   "Niente asta: a turno un giocatore chiama un Asso a scelta, il cui seme diventa la briscola, e deve fare 61.",
   "A fine mano si contano i punti tutti insieme.",
   "Dopo qualche mano si introduce l'asta."
  ]
 },
 "tip": "Il socio deve farsi riconoscere dal chiamante senza farsi notare dagli altri: caricare punti sulle sue prese è il segnale più chiaro. Chi chiama un 2 o un 4 sta dicendo di avere quasi tutte le carte alte di quel seme.",
 "rev": "Mappatura dal mazzo francese: Re = K, Cavallo = Q, Fante = J. Corretta la tabella dei punteggi secondo Pagat (il raddoppio da 81 punti non è una regola standard).",
 "obj": "Per il chiamante e il socio: raggiungere i punti promessi nell'asta. Per gli altri tre: impedirlo."
},
11:{
 "meta": {
  "g": "Esattamente 3",
  "m": "1 mazzo da 54 (52 + 2 Jolly distinguibili)",
  "diff": "Media",
  "dur": "15–30 min",
  "kid": "Sì, dai 9 anni; con la versione semplice dagli 8",
  "mec": "Climbing, 1 contro 2"
 },
 "desc": "Dou Dizhu, «lotta al padrone», è il gioco di carte più popolare in Cina. Un Padrone gioca da solo contro due Contadini alleati: vince chi finisce per primo le carte, calando combinazioni sempre più forti.",
 "schema": "doudizhu",
 "cap": "Ordine delle carte (i semi non contano; ☆ Jolly piccolo, ★ Jolly grande) e le due combinazioni che rompono qualsiasi struttura.",
 "sec": [
  {
   "h": "Ordine delle carte",
   "li": [
    "Dal più basso: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A, 2, Jolly piccolo, Jolly grande. Decidete prima quale dei due Jolly è il grande."
   ]
  },
  {
   "h": "Distribuzione e asta",
   "li": [
    "17 carte a testa e 3 coperte al centro.",
    "Asta: a turno si offre 1, 2 o 3 oppure si passa; chi offre 3 chiude subito. Se passano tutti si ridistribuisce.",
    "La prima asta la apre un giocatore a caso; poi la apre chi ha vinto la mano precedente. Ogni offerta deve superare la precedente.",
    "Il vincitore è il Padrone: mostra le 3 carte centrali e le prende (20 carte). Gli altri due sono i Contadini e giocano in squadra."
   ]
  },
  {
   "h": "Combinazioni",
   "li": [
    "Singola, coppia, tris (da solo, con una singola o con una coppia).",
    "Scala: almeno 5 carte consecutive dal 3 all'Asso; il 2 e i Jolly non entrano mai in una scala.",
    "Scala di coppie: almeno 3 coppie consecutive (44-55-66).",
    "Aereo: due o più tris consecutivi, anche con una singola o una coppia per ogni tris.",
    "Poker con due singole o due coppie: è una combinazione normale, non una bomba."
   ]
  },
  {
   "h": "Il gioco",
   "li": [
    "Il Padrone esce con una combinazione. Gli altri, a turno, rispondono con la stessa struttura e lo stesso numero di carte ma più alta, oppure passano. Quando due giocatori passano di fila, chi ha giocato per ultimo esce con ciò che vuole.",
    "Per battere una scala serve una scala della stessa lunghezza che finisce più in alto; nei tris con singola o con coppia conta solo il valore del tris.",
    "Bomba (4 carte uguali da sole): batte qualsiasi combinazione, tranne una bomba più alta e il razzo. Razzo (i due Jolly): batte tutto.",
    "Bomba e razzo si possono giocare al proprio turno sopra qualsiasi combinazione, anche se non hanno la stessa struttura.",
    "Vince il Padrone se finisce le carte per primo; vincono i Contadini se ci riesce uno dei due."
   ]
  },
  {
   "h": "Punteggio",
   "li": [
    "La posta è l'offerta d'asta (1, 2 o 3) e raddoppia per ogni bomba o razzo giocato. Il Padrone incassa o paga la posta a ciascun Contadino."
   ]
  }
 ],
 "kids": {
  "age": "Dagli 8 anni (proposta nuova)",
  "t": "Padrone semplice",
  "li": [
   "Solo singole, coppie, tris, scale e bombe.",
   "Niente asta: a turno ognuno fa il Padrone.",
   "Si contano le vittorie invece dei punti."
  ]
 },
 "tip": "I Contadini devono collaborare: chi gioca subito dopo il Padrone lo contrasta con carte alte, mentre il compagno si libera delle carte basse. Tieni le bombe per il finale: raddoppiano la posta e spesso decidono chi chiude.",
 "rev": "Aggiunti rispetto al compendio: raddoppio della posta per bombe e razzo, aereo, poker con accompagnamento (che non è una bomba), regola di uscita dopo due passaggi.",
 "obj": "Liberarsi per primi di tutte le carte: il Padrone gioca da solo, i due Contadini in squadra."
}
});
