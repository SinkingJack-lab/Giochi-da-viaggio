/* Blocco 3: schede complete dei giochi 12–22 (20 è nel blocco pilota) */
GV.add({
12:{
 meta:{g:'3–8',m:'1 mazzo da 52, gettoni o tacche',diff:'Media',dur:'20–40 min',kid:'Ragazzi e adulti; con la versione senza piatto dai 10 anni',mec:'Prese obbligate, rischio'},
 desc:'Gioco di prese della Louisiana, di origine francese, ad alto rischio: le regole di gioco sono ferree e chi resta in gioco senza fare prese deve ripagare l\'intero piatto.',
 schema:'bourre',cap:'Una presa con briscola ♠: chi non ha cuori deve tagliare, e chi viene dopo deve superare il taglio se può.',
 sec:[
  {h:'Preparazione',li:['Ognuno versa 1 gettone nel piatto e riceve 5 carte. L\'ultima carta del mazziere viene mostrata: il suo seme è la briscola.','A turno ciascuno decide se restare o passare. Chi resta può scartare e ripescare fino a 5 carte.']},
  {h:'Le regole di gioco',li:['Si giocano 5 prese. Obbligo di rispondere al seme; se non puoi, obbligo di tagliare con la briscola; se qualcuno ha già tagliato, obbligo di superarlo.','Obbligo di battere: se puoi giocare una carta che vince la presa, devi farlo.','Chi viola una regola paga come chi va bourré.']},
  {h:'Il piatto',li:['Chi fa più prese incassa il piatto: 3 prese vincono sempre; 2 bastano se nessun altro ne ha 2. In caso di parità il piatto resta per la mano successiva.','Chi è rimasto in gioco e fa zero prese «va bourré»: versa nel piatto successivo una somma pari all\'intero piatto appena giocato.']}
 ],
 kids:{age:'Dai 10 anni (proposta nuova)',t:'Bourré senza piatto',li:['Si gioca con 10 fagioli a testa.','Niente scarto e pesca: si gioca con le 5 carte ricevute.','Chi fa più prese prende 2 fagioli dal mucchio comune; chi fa zero prese ne restituisce 3.']},
 tip:'Restare in gioco ha senso con almeno due briscole alte o con l\'Asso di briscola. L\'obbligo di battere svuota presto le mani migliori: conta le briscole uscite.',
 rev:'Aggiunti rispetto al compendio: obbligo di tagliare quando non si può rispondere, regola dei pareggi, penalità per chi viola le regole.'
},
13:{
 meta:{g:'2',m:'1 mazzo da 52, blocchetto',diff:'Alta',dur:'20–40 min',kid:'Ragazzi e adulti; con il Ramino semplice dagli 8 anni',mec:'Combinazioni, pesca e scarto'},
 desc:'Il duello di carte classico per due: si pesca e si scarta per ordinare la mano in set e scale, riducendo le carte spaiate. Chi bussa al momento giusto vince la mano.',
 schema:'gin',cap:'Una mano pronta: un set, due scale e una sola carta spaiata da 3 punti.',
 sec:[
  {h:'Preparazione',li:['10 carte a testa. La carta successiva si gira e apre gli scarti.','Valori: Asso 1, figure 10, le altre il loro numero. L\'Asso è sempre basso: niente scale K-A-2.']},
  {h:'Il turno',li:['Peschi una carta, dal mazzo o dagli scarti, e ne scarti una.','Obiettivo: ordinare la mano in set (3 o 4 carte uguali) e scale (3 o più carte consecutive dello stesso seme). Le carte che non entrano in combinazione sono il deadwood.']},
  {h:'Bussare',li:['Quando il tuo deadwood vale 10 punti o meno puoi bussare: scarti e mostri le combinazioni.','L\'avversario mostra le sue e può attaccare le proprie carte spaiate alle tue combinazioni.','Chi ha bussato vince la differenza tra i due deadwood. Se l\'avversario ha un deadwood uguale o minore, fa undercut: prende la differenza più un bonus.','Gin: se bussi con deadwood zero prendi un bonus, e l\'avversario non può attaccare carte.','Bonus: gin 25 punti (spesso 20), undercut 25 (spesso 10). Decidete prima quali usare. Si gioca fino a 100 punti.']}
 ],
 kids:{age:'Dagli 8 anni (proposta nuova)',t:'Ramino semplice',li:['7 carte a testa.','Si pesca e si scarta come nel Gin.','Vince chi riesce a mettere giù tutte le carte in set e scale di almeno 3 carte; niente punteggio.']},
 tip:'Nei primi turni tieni le carte basse: se l\'avversario bussa presto, pesano poco. Osserva cosa raccoglie dagli scarti: ti dice quali set o scale sta costruendo.',
 rev:'Il compendio indica gin +20 e undercut +10: sono valori diffusi, ma i bonus standard sono 25 e 25. Indicate entrambe le possibilità.'
},
14:{
 meta:{g:'Ratscrew 2–6, Teschi 3–6',m:'1 mazzo da 52',diff:'Bassa (Ratscrew), media (Teschi)',dur:'15–25 min',kid:'Sì, dai 7 anni',mec:'Riflessi (Ratscrew), bluff puro (Teschi)'},
 desc:'Due giochi agli opposti. Egyptian Ratscrew è una gara di riflessi: si schiaffeggia il mazzo quando compare una combinazione. Teschi (Skull, di Hervé Marly, 2011) è un\'asta di puro bluff su carte coperte.',
 schema:'ratscrew',cap:'Le combinazioni che permettono di prendere il mazzo in Ratscrew, e la mano di ogni giocatore in Teschi.',
 sec:[
  {h:'Ratscrew: il gioco',li:['Si divide tutto il mazzo, coperto, tra i giocatori. A turno ognuno gira la prima carta del proprio mazzetto al centro.','Se esce una figura o un Asso, il giocatore successivo ha un numero di tentativi per girare a sua volta una figura o un Asso: 4 con l\'Asso, 3 con il Re, 2 con la Donna, 1 con il Fante. Se non ci riesce, chi aveva girato la figura prende tutto il mucchio centrale.']},
  {h:'Ratscrew: lo schiaffo',li:['In qualsiasi momento chiunque può schiaffeggiare il mucchio e prenderlo se in cima c\'è una combinazione: coppia (7-7), sandwich (7-K-7). Varianti diffuse: matrimonio (K e Q vicini) e somma 10.','Chi schiaffeggia a vuoto mette 2 carte sotto il mucchio.','Chi finisce le carte può rientrare vincendo uno schiaffo. Vince chi raccoglie tutto il mazzo.']},
  {h:'Teschi: preparazione',li:['Ognuno riceve 3 carte numerali (le rose) e 1 figura (il teschio).','Primo giro: tutti posano una carta coperta davanti a sé.']},
  {h:'Teschi: il turno e la sfida',li:['A turno puoi aggiungere un\'altra carta coperta sulla tua pila, oppure lanciare la sfida dichiarando quante carte girerai senza trovare un teschio. Chi non ha più carte da aggiungere deve lanciare la sfida.','Gli altri rilanciano con un numero più alto o passano.','Chi vince l\'asta deve girare prima tutte le proprie carte, poi quelle in cima alle pile degli altri, a sua scelta.','Solo rose: 1 punto; con 2 punti vinci. Se trovi un teschio ti fermi e perdi una carta: se il teschio è di un altro, è lui a toglierne una a caso tra le tue; se è tuo, scegli tu quale perdere. Vince anche l\'ultimo che resta con delle carte.']}
 ],
 kids:{age:'Dai 7 anni (proposta nuova)',t:'Schiaffi e teschi facili',li:['Ratscrew: solo coppia e sandwich, senza penalità per gli schiaffi a vuoto.','Teschi: 2 rose e 1 teschio a testa; vince chi fa per primo 2 sfide riuscite.']},
 tip:'In Teschi metti il teschio quando pensi che qualcuno lancerà una sfida alta: le tue carte si girano per prime solo per chi sfida. Nei primi giri una pila di una sola carta è quasi sempre una rosa.',
 rev:'Teschi: corretto l\'ordine di rivelazione e chi sceglie la carta persa, secondo il regolamento ufficiale. Usare carte di un solo mazzo.'
},
15:{
 meta:{g:'2–8',m:'6 dadi, carta e penna',diff:'Bassa',dur:'25–45 min',kid:'Sì, dai 7 anni (regole immediate)',mec:'Push-your-luck, combinazioni'},
 desc:'Gioco di dadi tradizionale conosciuto con molti nomi (10.000, Farkle, Zilch). A ogni lancio accantoni i dadi che fanno punto e decidi se fermarti o rischiare tutto rilanciando.',
 schema:'farkle',cap:'Dal lancio 1-5-3-3-3-6 fanno punto l\'1, il 5 e il tris di 3. Il 6 non vale nulla.',
 sec:[
  {h:'Punteggi',li:['Ogni lancio va valutato con la tabella. Le combinazioni valgono solo se escono nello stesso lancio.'],tb:{h:['Combinazione','Punti'],r:[['Un 1','100'],['Un 5','50'],['Tris di 1','1.000'],['Tris da 2 a 6','100 × il numero (tre 4 = 400)'],['Quattro uguali','il doppio del tris'],['Scala 1-2-3-4-5-6','1.500'],['Tre coppie','1.000']]}},
  {h:'Il turno',li:['Lanci i 6 dadi e accantoni almeno un dado che fa punto.','Poi scegli: fermarti e segnare i punti del turno, oppure rilanciare i dadi rimasti.','Se in un lancio nessun dado fa punto, perdi tutti i punti del turno.','Se tutti e 6 i dadi hanno fatto punto, puoi rilanciarli tutti e 6 e continuare ad accumulare.']},
  {h:'Inizio e fine',li:['Per entrare in classifica serve un primo turno da almeno 750 punti (molti gruppi usano 500).','Vince chi arriva per primo a 10.000.']}
 ],
 kids:{age:'Dai 7 anni (proposta nuova)',t:'Mille e uno',li:['Contano solo gli 1, i 5 e i tris.','Nessuna soglia d\'ingresso.','Vince chi arriva per primo a 3.000.']},
 tip:'Con 1 o 2 dadi rimasti la probabilità di non fare punto è alta (con un dado solo, 2 volte su 3): fermati, a meno che tu non sia molto indietro.',
 rev:'Punteggi di tre coppie e soglia d\'ingresso variano molto tra i gruppi: indicati quelli del compendio.'
},
16:{
 meta:{g:'1–5',m:'2 dadi, foglio con i numeri da 1 a 9',diff:'Bassa',dur:'5–15 min',kid:'Sì, dai 6 anni (ideale per l\'aritmetica)',mec:'Scomposizione additiva'},
 desc:'Gioco da pub inglese tradizionale, nato con una cassetta di legno a tasselli. Su carta basta scrivere i numeri da 1 a 9 e cancellarli.',
 schema:'shutbox',cap:'Con il 2 e il 6 già chiusi, un lancio da 8 si può usare in quattro modi diversi.',
 sec:[
  {h:'Il turno',li:['Ogni giocatore scrive i numeri da 1 a 9.','Lanci 2 dadi, li sommi e cancelli una combinazione qualsiasi di numeri ancora aperti la cui somma sia uguale al lancio. Poi rilanci.','Quando 7, 8 e 9 sono chiusi puoi lanciare un solo dado.','Quando il lancio non si può più scomporre, il turno finisce.']},
  {h:'Punteggio',li:['La penalità è la somma dei numeri rimasti aperti. Chi li chiude tutti fa «Shut the Box»: zero punti.','Vince chi ha meno penalità dopo un numero di giri concordato.']}
 ],
 kids:{age:'Dai 6 anni (proposta nuova)',t:'Chiudi il 6',li:['Numeri da 1 a 6 e un solo dado.','Si chiude un solo numero per lancio, oppure due numeri che sommati danno il lancio.','Vince chi chiude più numeri.']},
 tip:'Chiudi prima i numeri alti: 7, 8 e 9 si possono fare solo con certi lanci, mentre i numeri bassi restano utili per tutte le scomposizioni.'
},
17:{
 meta:{g:'2–6',m:'5 dadi e un bicchiere a testa (o le mani a coppa)',diff:'Media',dur:'15–35 min',kid:'Dagli 8 anni',mec:'Bluff statistico, scommessa'},
 desc:'Il gioco dei dadi bugiardi del Sudamerica. Ognuno vede solo i propri dadi, ma si scommette su quanti dadi di un certo valore ci sono in tutto il tavolo.',
 schema:'perudo',cap:'Puntata «sette 4»: sul tavolo ci sono quattro 4 e due Paco (gli 1, che fanno da jolly), cioè sei. La puntata era troppo alta.',
 sec:[
  {h:'Preparazione',li:['Ognuno agita 5 dadi nel bicchiere capovolto e li guarda di nascosto.','Gli 1 sono i Paco: valgono come jolly per qualsiasi numero.']},
  {h:'Le puntate',li:['A turno si scommette su quanti dadi di un valore ci sono sotto tutti i bicchieri: «sette 4».','Il successivo può aumentare la quantità («otto 2»), oppure alzare il valore a parità di quantità («sette 5»).','Non si può aprire un giro puntando sui Paco (tranne nel Palifico).','Si può passare ai Paco dimezzando la quantità, arrotondata per eccesso: da sette 4 a «quattro Paco». Per tornare ai numeri normali serve il doppio più uno: almeno nove dadi.']},
  {h:'Dubito e Calza',li:['Invece di puntare puoi dire «dubito»: si alzano i bicchieri e si contano. Se la puntata era sbagliata perde un dado chi l\'ha fatta, altrimenti chi ha dubitato.','Oppure dici «calza» se pensi che il numero sia esatto: se hai ragione recuperi un dado perso, se hai torto ne perdi uno; in entrambi i casi il giro successivo lo cominci tu. Non può dire «calza» chi ha fatto la puntata, né si può dire nel Palifico o quando restano due giocatori.','Dopo un «dubito», chi perde un dado comincia il giro successivo. Vince l\'ultimo che ha ancora dadi.']},
  {h:'Palifico',li:['Quando un giocatore resta per la prima volta con un solo dado, il giro successivo è Palifico e lo apre lui: i Paco non sono jolly, si può aprire anche sui Paco e nessuno può cambiare il valore scelto; si può solo aumentare la quantità.','Ogni giocatore ha diritto a un solo Palifico per partita.']}
 ],
 kids:{age:'Dagli 8 anni (proposta nuova)',t:'Dadi bugiardi facili',li:['3 dadi a testa.','I Paco valgono 1 e basta, niente jolly.','Niente calza e niente palifico.']},
 tip:'Il valore atteso guida tutto: con i Paco, ogni dado nascosto mostra un certo numero 1 volta su 3. Se gli altri hanno 10 dadi nascosti, aspettatene circa tre di quel valore, più quelli che vedi nel tuo bicchiere.',
 rev:'Kit: 5 dadi a testa significa 30 dadi per 6 giocatori. Con il kit da 15 dadi si gioca in 3 a 5 dadi, o in 5 a 3 dadi.'
},
18:{
 meta:{g:'Tokyo 2–8, Craps 2–6',m:'2 dadi e un bicchiere (Tokyo), 2 dadi (Craps)',diff:'Bassa',dur:'15–35 min',kid:'Dagli 8 anni',mec:'Bluff, azzardo'},
 desc:'Tokyo è il nome italiano di Mia (in Germania Mäxchen): un gioco di bluff a due dadi dove il 21 batte tutto. Street Craps è il gioco di dadi da strada americano, puro azzardo con regole semplici.',
 schema:'tokyo',cap:'Il dado più alto fa le decine: 5 e 3 si leggono 53. Il 21 si chiama Tokyo ed è il colpo più alto.',
 sec:[
  {h:'Tokyo: valori',li:['Il dado più alto fa le decine: 5 e 3 valgono 53.','Ordine dal più forte: 21 (Tokyo), poi le coppie da 66 a 11, poi i numeri da 65 a 31.']},
  {h:'Tokyo: il turno',li:['Lanci i 2 dadi sotto il bicchiere, guardi di nascosto e dichiari un valore più alto di quello dichiarato prima. Puoi mentire.','Il successivo sceglie: credere, prendere il bicchiere senza guardare, rilanciare e dichiarare a sua volta un valore più alto; oppure vedere, alzando il bicchiere.','Se vede e la dichiarazione era vera, perde una vita chi ha dubitato; se era falsa, chi ha dichiarato.','Se viene dichiarato Tokyo, il successivo può arrendersi senza guardare e perdere 1 vita, oppure vedere: se è vero perde 2 vite, se è falso chi ha dichiarato ne perde 1.','Ognuno ha 6 vite; vince l\'ultimo rimasto. In alcune zone l\'ordine delle coppie è invertito (11 la più alta): decidetelo prima.']},
  {h:'Street Craps',li:['Chi tira lancia 2 dadi. Al primo tiro, 7 o 11 vince subito; 2, 3 o 12 perde subito.','Con 4, 5, 6, 8, 9 o 10 quel numero diventa il punto: si continua a tirare finché esce di nuovo il punto (vince) o un 7 (perde).']}
 ],
 kids:{age:'Dagli 8 anni (proposta nuova)',t:'Tokyo con la classifica',li:['La classifica dei valori si scrive sul foglio, in vista.','3 vite a testa.','Anche Tokyo vero costa una sola vita.']},
 tip:'Più alto è il valore da superare, meno conviene dire la verità: sopra il 55 qualsiasi lancio normale va superato con un bluff. Sapere quando dichiarare appena sopra il necessario lascia spazio agli altri per sbagliare.',
 rev:'«Punkow» non risulta in nessuna fonte: rinominato Tokyo (Mia, Mäxchen). Corretto l\'ordine dei valori e aggiunta la regola delle 2 vite per Tokyo.'
},
19:{
 meta:{g:'1–10',m:'5 dadi, carta e penna',diff:'Bassa-Media',dur:'20–30 min',kid:'Sì, dai 7 anni (calcolo e scelte)',mec:'Rilancio selettivo, 13 categorie'},
 desc:'Il gioco di dadi da tavolo per eccellenza: Yacht è il nome storico, Yahtzee la versione commerciale. In 13 turni bisogna riempire 13 caselle, scegliendo ogni volta quale sacrificare.',
 schema:'yacht',cap:'Un turno di esempio: dal primo tiro si tengono i tre 5; al secondo escono due 4 e si segna il full.',
 sec:[
  {h:'Il turno',li:['La partita dura 13 turni. In ogni turno hai fino a 3 tiri: dopo ogni tiro tieni i dadi che vuoi e rilanci gli altri.','Alla fine devi riempire una delle 13 caselle; se nessuna conviene, ne barri una segnando 0.']},
  {h:'Le caselle',li:['Sezione superiore: Uno, Due, Tre, Quattro, Cinque, Sei. Si somma solo il valore dei dadi di quel numero. Se queste 6 caselle arrivano ad almeno 63 punti, bonus di 35.'],tb:{h:['Sezione inferiore','Punti'],r:[['Tris (almeno 3 uguali)','somma dei 5 dadi'],['Poker (4 uguali)','somma dei 5 dadi'],['Full (3 + 2)','25'],['Scala piccola (4 consecutivi)','30'],['Scala grande (5 consecutivi)','40'],['Yacht (5 uguali)','50'],['Chance (qualsiasi)','somma dei 5 dadi']]}}
 ],
 kids:{age:'Dai 7 anni (proposta nuova)',t:'Mini Yacht',li:['Solo 8 caselle: da Uno a Sei, Chance e Yacht.','8 turni.','Niente bonus: vince il totale più alto.']},
 tip:'Il bonus di 35 vale quanto un full: puntare a tre dadi uguali in ogni casella superiore è la strategia di base. Usa la Chance come rete di sicurezza, non come prima scelta.'
},
21:{
 meta:{g:'3–6',m:'6–10 dadi (meglio di 2–3 colori), carta e penna',diff:'Alta: logica sperimentale',dur:'25–45 min',kid:'Con regole semplici, dagli 8 anni',mec:'Ipotesi e controesempi'},
 desc:'Adattamento con i dadi di Zendo, di Kory Heath. Come in Eleusis si scopre una regola segreta, ma qui i giocatori progettano gli esperimenti: piccoli gruppi di dadi chiamati koan, costruiti per mettere alla prova le proprie ipotesi.',
 schema:'zendo',cap:'Regola segreta di questo esempio: «la somma dei dadi è dispari». Il koan 3-4 è vero, il 2-6 è falso; il nuovo koan 5-1-1 viene messo ai voti con «Mondo!».',
 sec:[
  {h:'La regola del Maestro',li:['Il Maestro scrive in segreto una regola che dipende solo dai dadi di un singolo koan. Esempi: «la somma è dispari»; «c\'è almeno una coppia»; «i dadi formano una scala»; «un dado pari tocca un dado dispari».','Poi costruisce sul tavolo 2 koan di partenza: uno vero, segnato O, e uno falso, segnato X.']},
  {h:'Il turno del discepolo',li:['Costruisci un nuovo koan di 2–5 dadi e dici una di due formule.','«Maestro!»: il Maestro dice subito se il koan è vero o falso.','«Mondo!»: tutti votano in segreto (pollice su o giù) per prevedere il giudizio; poi il Maestro lo rivela, e chi ha indovinato prende una pietra (un gettone).']},
  {h:'Indovinare la regola',li:['Dopo il tuo turno puoi spendere una pietra per enunciare una regola. Se è quella del Maestro, vinci.','Se è diversa, il Maestro deve dimostrarlo costruendo un controesempio: un koan vero per la tua regola ma falso per la sua, o il contrario.']}
 ],
 kids:{age:'Dagli 8 anni (proposta nuova)',t:'Zendo con una proprietà',li:['Il Maestro è un adulto e la regola riguarda una sola proprietà: pari e dispari, quanti dadi, il colore, un numero preciso.','Niente pietre: si può provare a indovinare dopo ogni turno.','Chi indovina diventa il nuovo Maestro.']},
 tip:'Costruisci koan che differiscono da uno già giudicato per un solo dettaglio: è il modo più rapido per isolare la variabile che conta. Un controesempio del Maestro vale più di dieci koan casuali.'
},
22:{
 meta:{g:'2',m:'Foglio e 2 penne di colore diverso',diff:'Media: catene e topologia',dur:'10–20 min',kid:'Sì, dai 6 anni (altissimo valore logico)',mec:'Controllo del territorio, grafi planari'},
 desc:'Due giochi di carta e penna. Puntini (Dots and Boxes) è il classico dei banchi di scuola, con una strategia sorprendentemente profonda. Germogli (Sprouts) fu inventato nel 1967 dai matematici John Conway e Michael Paterson.',
 schema:'dots',cap:'A sinistra un quadratino completato e firmato. A destra una partita di Germogli dopo due mosse.',
 sec:[
  {h:'Puntini',li:['Si disegna una griglia di puntini, per esempio 5×5 o 6×6.','A turno si traccia un trattino orizzontale o verticale tra due punti vicini.','Chi chiude il quarto lato di un quadratino ci scrive la propria iniziale, prende 1 punto e gioca subito di nuovo. Vince chi ha più quadratini.']},
  {h:'Puntini: la tattica delle catene',li:['Nel finale chi è costretto ad aprire una lunga catena di quadratini la regala all\'avversario.','Il giocatore esperto prende la catena ma lascia gli ultimi 2 quadratini con un solo trattino in mezzo: così l\'avversario li prende e deve aprire per primo la catena successiva.']},
  {h:'Germogli',li:['Si disegnano alcuni punti isolati: 3 o 4 bastano.','A turno si traccia una linea che unisce due punti, o un punto a se stesso, senza mai incrociare altre linee; poi si disegna un nuovo punto sulla linea appena tracciata.','Da un punto possono partire al massimo 3 rami. Il nuovo punto ne ha già 2.','Vince chi traccia l\'ultima linea possibile. Con N punti iniziali la partita dura sempre tra 2N e 3N − 1 mosse.']}
 ],
 kids:{age:'Dai 6 anni (proposta nuova)',t:'Primi puntini',li:['Puntini su una griglia piccola: 4×4 punti, cioè 9 quadratini.','Germogli con 2 soli punti iniziali.','L\'adulto annerisce i punti che hanno già 3 rami.']},
 tip:'In Puntini conta il numero di catene lunghe: con griglie piccole, chi controlla la parità delle catene vince. In Germogli disegna linee che chiudono regioni: cambiano quali punti possono ancora toccarsi.'
}
});
