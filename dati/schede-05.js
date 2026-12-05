/* Blocco 5: schede complete dei giochi nuovi 36–53 (39, 42 e 48 sono nel blocco pilota) */
GV.add({
36:{
 meta:{g:'1–6',m:'1 mazzo da 52 (o una parte)',diff:'Bassa, regolabile',dur:'5–20 min',kid:'Sì, dai 4 anni (eccellente memoria visiva)',mec:'Memoria pura'},
 desc:'Il gioco di memoria tradizionale, noto in inglese come Concentration o Pelmanism. Le carte coperte in griglia vanno ritrovate a coppie, ricordando dove sono state viste.',
 schema:'memory',cap:'Due carte appena scoperte formano una coppia: stesso valore e stesso colore.',
 sec:[
  {h:'Preparazione',li:['Si dispongono le carte coperte in una griglia regolare: con tutto il mazzo, 52 carte più 2 Jolly in 6 righe da 9.','Una coppia è formata da due carte con lo stesso valore e lo stesso colore: 7♥ con 7♦, 7♠ con 7♣.']},
  {h:'Il turno',li:['Scopri 2 carte. Se formano una coppia le prendi e giochi ancora; altrimenti le ricopri nello stesso posto e passa il turno.','I due Jolly, se usati, fanno coppia tra loro e valgono 5 coppie.','Vince chi ha più coppie quando la griglia è vuota.']},
  {h:'Varianti per esperti',li:['Somma 11: una coppia è formata da due carte numerali che sommano 11.','Solitario a tempo: si contano i turni necessari a svuotare la griglia e si prova a migliorare il record.']}
 ],
 kids:{age:'Dai 4 anni',t:'Memory piccolo',li:['16–20 carte, dall\'A al 5, in una griglia 4×5.','Coppia = stesso valore, colore qualsiasi.','Chi trova una coppia rigioca una volta sola.']},
 tip:'Scopri sempre per prima una carta mai vista: se non trovi la coppia, almeno aggiungi informazione. Ripeti a mente la posizione delle carte («7 rosso, angolo in alto»).'
},
37:{
 meta:{g:'2–10',m:'12–25 piccoli oggetti o carte, un foglio per coprirli, carta e penna',diff:'Bassa',dur:'5–10 min a manche',kid:'Sì, dai 5 anni (eccellente concentrazione)',mec:'Memoria visiva'},
 desc:'Prende il nome dal romanzo Kim di Rudyard Kipling (1901), in cui il protagonista impara a ricordare vassoi di pietre preziose. Lo scoutismo lo ha reso un classico esercizio di osservazione.',
 schema:'kim',cap:'Il vassoio dopo la scomparsa di un oggetto: che cosa manca?',
 sec:[
  {h:'Preparazione',li:['Un conduttore dispone N oggetti su un piano: monete, tappi, penne, dadi, carte. Per gli adulti, N = 20.','Tutti osservano per 60 secondi, poi gli oggetti si coprono.']},
  {h:'Due modi di giocare',li:['Elenco: in 2 minuti ognuno scrive gli oggetti che ricorda. +1 per ogni oggetto giusto, −1 per ogni oggetto inventato.','Cosa manca: il conduttore toglie di nascosto 1–3 oggetti e scopre il resto. Il primo che li nomina prende 1 punto per oggetto.','Con le carte: 12 carte scoperte per 30 secondi, poi si scrivono valore e seme (1 punto per il valore, 1 per il seme).','Si giocano 5 manche, cambiando conduttore.']}
 ],
 kids:{age:'Dai 5 anni',t:'Cosa manca?',li:['8 oggetti molto diversi.','Si toglie un solo oggetto e si risponde a voce.']},
 tip:'Raggruppa gli oggetti mentalmente per categoria (metallo, carta, colori) o inventa una breve storia che li colleghi: si ricordano molti più elementi.'
},
38:{
 meta:{g:'2–6',m:'1 mazzo da 52, blocchetto',diff:'Bassa-Media',dur:'20–30 min (9 buche)',kid:'Sì, dai 7 anni (variante a 4 carte)',mec:'Memoria, probabilità, rischio'},
 desc:'Gioco tradizionale di pesca e scarto, diffuso in Nord America e in Gran Bretagna (non ha legami con il solitario omonimo). Come nel golf vero, vince il punteggio più basso dopo 9 mani, le «buche».',
 schema:'golf',cap:'La griglia a 4 carte: le due più vicine si guardano una sola volta all\'inizio, le altre restano un mistero.',
 sec:[
  {h:'Golf a 4 carte: preparazione',li:['4 carte coperte a testa, disposte in quadrato. Il resto è il mazzo; la prima carta girata apre gli scarti.','Ognuno guarda una sola volta le due carte più vicine a sé.']},
  {h:'Il turno',li:['Peschi dal mazzo o dagli scarti, oppure bussi.','Con la carta pescata sostituisci una carta della tua griglia senza guardarla prima, e scarti quella sostituita. Devi ricordare cosa hai messo.','La carta pescata dal mazzo puoi anche scartarla subito; quella presa dagli scarti deve entrare nella griglia.','Se bussi, ogni altro giocatore fa un ultimo turno e poi si contano i punti.']},
  {h:'Punteggio',li:['Carte numerali al loro valore (A = 1), Fante e Donna 10, Re 0.','Variante: due carte uguali sulla stessa riga o colonna valgono 0.','Se chi ha bussato non ha il punteggio più basso, prende 10 punti di penalità.']},
  {h:'Golf a 6 carte',li:['Griglia 2×3 coperta; all\'inizio si girano 2 carte a scelta. Le carte sostituite vanno scoperte.','La mano finisce quando qualcuno ha tutte e 6 le carte scoperte; gli altri fanno un ultimo turno.','Due carte uguali nella stessa colonna valgono 0. Nel Golf a 6 carte il 2 vale −2.']}
 ],
 kids:{age:'Dai 7 anni',t:'Golf con aiuto',li:['Golf a 4 carte, ma le due carte viste all\'inizio si tengono in mano e si possono riguardare.','Niente penalità per chi bussa.','5 buche invece di 9.']},
 tip:'Un Re vale oro: tienilo sempre. Bussa quando la tua griglia vale meno di circa 10 e sospetti che gli altri abbiano ancora carte alte nascoste.'
},
40:{
 meta:{g:'1–5',m:'1 mazzo da 52 senza Jolly, blocchetto',diff:'Media',dur:'15–20 min',kid:'Sì, dagli 8 anni',mec:'Cooperativo, comunicazione limitata'},
 desc:'Adattamento al mazzo francese di The Game di Steffen Benndorf (2015), cooperativo selezionato allo Spiel des Jahres. Tutti insieme si cerca di giocare tutte le carte su quattro pile, due che salgono e due che scendono, senza poter dire i numeri.',
 schema:'thegame',cap:'Due pile salgono da 0 e due scendono da 53. Il trucco all\'indietro permette di tornare indietro di esattamente 13.',
 sec:[
  {h:'Valori delle carte',li:['Ogni carta vale da 1 a 52: il valore (A = 1 … K = 13) più un numero per il seme: ♣ +0, ♦ +13, ♥ +26, ♠ +39. Esempio: Q♠ = 51.','Conviene scrivere la regola sul blocchetto, in vista di tutti.']},
  {h:'Preparazione',li:['Si scrivono 4 pile: due salgono partendo da 0, due scendono partendo da 53.','Carte in mano: 6 in solitario, 5 in 2, 4 con 3–5 giocatori.']},
  {h:'Il turno',li:['Devi giocare almeno 2 carte (1 quando il mazzo è finito), una alla volta: sulle pile che salgono una carta più alta della cima, su quelle che scendono una più bassa.','Trucco all\'indietro: puoi giocare una carta di esattamente 13 più bassa della cima su una pila che sale, o di 13 più alta su una che scende (stesso valore, seme vicino).','Alla fine del turno peschi fino al numero di carte iniziale.','Si può dire «non toccate questa pila», ma mai numeri o valori.']},
  {h:'Fine',li:['La partita finisce quando chi è di turno non riesce a giocare il minimo.','0 carte rimaste: vittoria. Meno di 5: ottimo.']}
 ],
 kids:{age:'Dagli 8 anni',t:'Pile da 20',li:['Solo A–10 di due semi: valgono da 1 a 20.','Una pila che sale da 0 e una che scende da 21; trucco all\'indietro di 10.','Si può parlare liberamente, ma non dire i numeri esatti.']},
 tip:'Ogni salto sulle pile brucia numeri per tutti: gioca la carta più vicina possibile alla cima. Tieni da parte le carte che permettono il trucco all\'indietro: sono le uniche che fanno recuperare spazio.',
 rev:'Adattamento non ufficiale (l\'originale ha 98 carte da 2 a 99, pile da 1 e da 100 e trucco di 10): da collaudare con 2–3 partite.'
},
41:{
 meta:{g:'2–4',m:'16 carte di un solo mazzo, blocchetto',diff:'Bassa-Media',dur:'20 min',kid:'Dagli 8–9 anni; con la variante dai 7',mec:'Deduzione, bluff, conteggio delle carte'},
 desc:'Adattamento di Love Letter di Seiji Kanai (2012). Ognuno ha in mano una sola carta, un personaggio della corte: a ogni turno ne pesca una seconda e ne gioca una, cercando di eliminare gli altri o di restare con la carta più alta.',
 schema:'loveletter',cap:'Gli otto personaggi: il numero della carta è il valore del personaggio. Le 5 Guardie sono i 4 Assi più un Jolly.',
 sec:[
  {h:'I personaggi',li:['Ogni carta va scartata scoperta, e il suo effetto si applica quando la scarti.'],tb:{h:['Carta','Personaggio','Effetto'],r:[['A (×4) + Jolly','Guardia','Nomini un avversario e un valore diverso da 1: se ce l\'ha, è eliminato'],['2 (×2)','Prete','Guardi in segreto la mano di un avversario'],['3 (×2)','Barone','Confrontate le mani in segreto: il valore più basso è eliminato'],['4 (×2)','Ancella','Fino al tuo prossimo turno nessuno può sceglierti'],['5 (×2)','Principe','Un giocatore, anche tu, scarta la mano e ripesca (a mazzo finito prende la carta messa da parte); se scarta la Principessa è eliminato'],['6','Re','Scambi la mano con un avversario'],['7','Contessa','Devi scartarla se hai anche il Re o un Principe'],['8','Principessa','Se la scarti, sei eliminato']]}},
  {h:'Il round',li:['Si mette da parte una carta coperta (in 2 giocatori anche 3 scoperte) e si dà una carta a testa.','Al tuo turno peschi, hai 2 carte, ne scarti una scoperta e ne applichi l\'effetto. Gli scarti restano visibili.','Il round finisce quando resta un solo giocatore, oppure quando il mazzo finisce: allora vince la carta più alta (in parità, la somma più alta degli scarti).']},
  {h:'La partita',li:['Chi vince il round prende un segnalino d\'affetto.','Si vince con 7 segnalini in 2 giocatori, 5 in 3, 4 in 4.']}
 ],
 kids:{age:'Dai 7 anni',t:'Lettera facile',li:['Senza Contessa e Re: 14 carte.','La Guardia indovina solo «pari» o «dispari»: se ha ragione, il bersaglio scarta la carta senza effetto ma non è eliminato.','Si vince con 3 segnalini.']},
 tip:'Conta gli scarti: sono pubblici, e con 16 carte bastano pochi turni per restringere le possibilità. Chi tiene a lungo la stessa carta ha probabilmente qualcosa di alto da proteggere.',
 rev:'Le 16 carte vanno prese da un solo mazzo, così i dorsi non rivelano nulla.'
},
43:{
 meta:{g:'3–7',m:'1 mazzo da 52, blocchetto',diff:'Media',dur:'30–45 min',kid:'Dai 9 anni; con la variante dagli 8',mec:'Previsione esatta delle prese'},
 desc:'Gioco di prese a dichiarazione esatta, descritto intorno al 1930 e diffuso in tutto il mondo con molti nomi (Oh Hell!, Contract Whist, Su e giù per il fiume). Non basta fare prese: bisogna farne esattamente quante si è dichiarato.',
 schema:'ohhell',cap:'In una mano da 4 carte i primi tre giocatori hanno dichiarato 3 prese in tutto: il mazziere non può dichiarare 1, altrimenti la somma farebbe 4.',
 sec:[
  {h:'Le mani',li:['Prima mano 1 carta a testa, poi 2, 3 e così via fino al massimo (con 5 giocatori, 10 carte), poi di nuovo giù fino a 1.','Si gira la prima carta del mazzo: il suo seme è la briscola. Se non restano carte, si gioca senza briscola.']},
  {h:'La dichiarazione',li:['A partire dalla sinistra del mazziere, ognuno dichiara quante prese farà esattamente, zero compreso.','Il mazziere dichiara per ultimo e non può rendere la somma uguale al numero di prese della mano: così qualcuno sbaglia sempre.']},
  {h:'Gioco e punteggio',li:['Obbligo di rispondere al seme; se non puoi, giochi qualsiasi carta. Vince la presa la briscola più alta, altrimenti la carta più alta del seme d\'uscita.','Dichiarazione esatta: 10 punti più le prese dichiarate. Sbagliata: 0.','Vince il punteggio più alto alla fine di tutte le mani.']}
 ],
 kids:{age:'Dagli 8 anni',t:'Su e giù corto',li:['Mani da 1 a 5 carte e ritorno.','Niente briscola e nessun vincolo per il mazziere.','5 punti per la dichiarazione esatta, più 1 punto per ogni presa fatta.']},
 tip:'Dichiarare zero con una mano di carte basse è spesso la scelta più sicura. Se sei in eccesso, cerca di perdere le prese giocando le carte alte quando qualcuno ha già vinto la presa.'
},
44:{
 meta:{g:'2',m:'33 carte: dall\'A al J di ♣, ♦ e ♥; blocchetto',diff:'Media',dur:'30 min',kid:'Dai 10 anni; senza poteri dagli 8',mec:'Prese a due, controllo del numero di prese'},
 desc:'Adattamento di The Fox in the Forest di Joshua Buergel (2017), gioco di prese per due. Tre semi da 1 a 11, carte dispari con poteri, e un punteggio che premia chi fa né troppe né troppo poche prese.',
 schema:'fox',cap:'Le sei carte con poteri: sono le dispari di ogni seme (A = 1, J = 11).',
 sec:[
  {h:'Preparazione',li:['Mazzo di 33 carte: dall\'A (1) al J (11) di ♣, ♦ e ♥.','13 carte a testa. Si gira la prima del mazzo: è il decreto, e il suo seme è la briscola.']},
  {h:'La presa',li:['Obbligo di rispondere al seme. Vince la briscola più alta, altrimenti la carta più alta del seme d\'uscita. Chi vince esce alla presa successiva.']},
  {h:'Le carte con poteri',li:['1 Cigno: se lo giochi e perdi la presa, esci comunque tu alla successiva.','3 Volpe: puoi scambiare il decreto con una carta della tua mano.','5 Taglialegna: peschi 1 carta, poi ne metti 1 in fondo al mazzo.','7 Tesoro: chi vince la presa prende 1 punto per ogni 7 presente.','9 Strega: se nella presa c\'è un solo 9, conta come briscola.','11 Monarca: se esci con il Monarca, l\'avversario deve rispondere con l\'1 di quel seme o con la sua carta più alta di quel seme.']},
  {h:'Punteggio',li:['Dopo 13 prese: da 0 a 3 prese 6 punti; 4 prese 1; 5 prese 2; 6 prese 3; da 7 a 9 prese 6; da 10 a 13 prese 0. Più i punti dei Tesori.','Vince chi arriva per primo a 21.']}
 ],
 kids:{age:'Dagli 8 anni',t:'Volpe senza poteri',li:['Nessun potere.','Punteggio: 0–3 prese 3 punti, 4–6 prese 1, 7–9 prese 3, 10 o più 0.','Si vince a 10; poi si aggiungono i poteri uno alla volta.']},
 tip:'Decidi presto se puntare su poche prese (umile) o su 7–9 (vittorioso): le vie di mezzo rendono poco. Se sei in corsa per poche prese, liberati subito delle carte alte.'
},
45:{
 meta:{g:'2 o 4 (a coppie)',m:'Mazzo da 40 ricavato dal francese',diff:'Bassa-Media',dur:'20–40 min',kid:'Sì, dai 6–7 anni (ottima per il calcolo mentale)',mec:'Memoria delle carte uscite, somme'},
 desc:'Il gioco di carte italiano per eccellenza. Giocata sul serio è un esercizio di memoria: con 40 carte, contare quelle già uscite permette di sapere cosa resta.',
 schema:'scopa',cap:'In tavola 2, 5 e Re (che vale 10). Con il settebello si prendono 2 e 5, che sommano 7.',
 sec:[
  {h:'Il mazzo',li:['Dal mazzo francese si tolgono 8, 9 e 10. Fante = 8, Donna = 9, Re = 10. ♦ sono i denari: il 7♦ è il settebello.']},
  {h:'Il gioco',li:['3 carte a testa e 4 scoperte in tavola.','A turno giochi una carta. Se in tavola c\'è una carta dello stesso valore devi prendere quella (ha la precedenza sulla somma); altrimenti puoi prendere un gruppo di carte la cui somma è uguale. Se non prendi nulla, la carta resta in tavola.','Prendere tutte le carte in tavola è una scopa: 1 punto (ma non con l\'ultima giocata della smazzata).','Finite le carte se ne danno altre 3 a testa. A fine smazzata le carte rimaste in tavola vanno a chi ha preso per ultimo.']},
  {h:'Punteggio',li:['Un punto ciascuno per: più carte, più denari, il settebello, la primiera. Più un punto per ogni scopa.','Primiera: per ogni seme si conta la carta migliore secondo questi valori: 7 = 21, 6 = 18, A = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, figure = 10. Vince il totale più alto.','Vince chi arriva per primo a 11 (o a 21).']}
 ],
 kids:{age:'Dai 6 anni',t:'Scopa facile',li:['Si prende solo per valore uguale o per somma di due carte.','Si contano solo carte, scope e settebello; si vince a 5.','Un adulto può giocare a carte scoperte per mostrare il ragionamento.']},
 tip:'Conta i 7 e i denari usciti: se in tavola resta un 7 e gli altri tre sono già passati, prenderlo è sicuro. Evita di lasciare in tavola somme fino a 10 che l\'avversario può pulire con una scopa.'
},
46:{
 meta:{g:'2–8',m:'Una banconota a testa, oppure 8 carte numerali a testa da un solo mazzo',diff:'Media',dur:'10–20 min',kid:'Dai 10 anni; con la variante dai 9',mec:'Bluff, stima statistica'},
 desc:'Gioco da bar americano che unisce bluff e calcolo delle probabilità usando le cifre dei numeri di serie delle banconote. Assomiglia al Perudo, ed è diventato famoso con il libro Liar\'s Poker di Michael Lewis (1989).',
 schema:'liarspoker',cap:'Il numero di serie di questa banconota contiene tre 7: chi dichiara «cinque 7» conta che gli altri ne abbiano almeno due.',
 sec:[
  {h:'Preparazione',li:['Ognuno tiene nascosta una banconota e usa le ultime 8 cifre del numero di serie (sugli euro si ignorano le lettere).','Ordine delle cifre dalla più alta: 1 (vale come Asso), 0 (vale 10), 9, 8 … 2.','Senza banconote: 8 carte numerali dall\'A al 10 a testa, prese da un solo mazzo e tenute coperte.']},
  {h:'Le dichiarazioni',li:['A turno si dichiara quante cifre di un certo valore ci sono in tutto, sommando tutte le banconote: «cinque 7».','Ogni dichiarazione deve superare la precedente: più cifre, oppure la stessa quantità di una cifra più alta.','Invece di rilanciare si può sfidare l\'ultima dichiarazione.']},
  {h:'La sfida',li:['Si contano le cifre su tutte le banconote. Se ce ne sono almeno quante dichiarate perde lo sfidante, altrimenti chi ha dichiarato.','Chi perde paga 1 punto a ciascuno degli altri. Si giocano 10 round.']}
 ],
 kids:{age:'Dai 9 anni',t:'Poker delle carte',li:['4 carte a testa dall\'A al 6.','3 vite segnate a tacche.','Prima di dichiarare si calcola insieme quante carte di un valore ci si può aspettare: circa una ogni 6.']},
 tip:'Ogni cifra compare in media in un decimo delle cifre: con 4 banconote, 32 cifre, ci si aspettano circa tre cifre di ogni valore. Parti da ciò che vedi sulla tua banconota.'
},
47:{
 meta:{g:'2–10',m:'5 dadi, blocchetto',diff:'Bassa',dur:'10 min',kid:'Sì, dai 6 anni (ottima prima esperienza di probabilità)',mec:'Push-your-luck, probabilità condizionata'},
 desc:'Gioco di dadi da taverna, documentato per la prima volta in Messico nel 1937 e poi diffuso nei bar della costa ovest degli Stati Uniti. Prima la nave (6), poi il capitano (5), poi l\'equipaggio (4): il resto è il carico, cioè il punteggio.',
 schema:'ship',cap:'Con nave, capitano ed equipaggio a bordo, i due dadi rimasti sono il carico: qui valgono 9.',
 sec:[
  {h:'Il turno',li:['Hai al massimo 3 tiri con i 5 dadi.','Devi ottenere in ordine un 6 (la nave), un 5 (il capitano) e un 4 (l\'equipaggio). Il 5 si tiene solo se hai già il 6, il 4 solo se hai già il 6 e il 5.','I dadi tenuti si mettono da parte e si rilanciano gli altri.']},
  {h:'Il carico',li:['Quando hai nave, capitano ed equipaggio, la somma degli altri due dadi è il carico: da 2 a 12.','Se ti restano tiri, puoi rilanciare i due dadi del carico, ma devi accettare il nuovo risultato.','Senza equipaggio dopo 3 tiri il punteggio è 0.','Vince il carico più alto del giro; si giocano 5 giri.']}
 ],
 kids:{age:'Dai 6 anni',t:'Nave con quattro tiri',li:['4 tiri invece di 3.','Il carico è un solo dado a scelta.','Domanda per il bambino: conviene rilanciare un carico di 7? (con due dadi la media è proprio 7)']},
 tip:'Con un carico di 8 o più fermati: la media di due dadi è 7, quindi rilanciare in genere peggiora.'
},
49:{
 meta:{g:'2',m:'Foglio a quadretti, 2 penne di colore diverso',diff:'Media (profondità altissima)',dur:'10–20 min',kid:'Dagli 8 anni; con il tavoliere 7×7 dai 7',mec:'Connessione'},
 desc:'Inventato dal danese Piet Hein, che lo pubblicò sul quotidiano Politiken nel dicembre 1942, e reinventato in modo indipendente da John Nash. Ognuno deve collegare i propri due lati del tavoliere; il pareggio è impossibile.',
 schema:'hex',cap:'Il rosso ha collegato il lato alto e il lato basso con una catena continua: ha vinto. Sulla carta a quadretti ogni casella confina con le 4 vicine più due diagonali opposte, come un esagono.',
 sec:[
  {h:'Il tavoliere su carta',li:['Si disegna un rombo di 11×11 caselle (9×9 per partite veloci).','Ogni casella confina con le 4 caselle ortogonali più due diagonali opposte, in alto a destra e in basso a sinistra: 6 vicini, come un esagono. Conviene segnare le diagonali valide con un puntino.']},
  {h:'Le regole',li:['Il rosso deve collegare il lato alto con il basso, il blu il sinistro con il destro.','A turno si colora una casella vuota.','Vince chi completa una catena continua di caselle del proprio colore tra i suoi due lati.','Regola della torta: dopo la prima mossa il secondo giocatore può scambiare i colori, così il primo non apre con la mossa migliore.']},
  {h:'Curiosità',li:['Nash dimostrò che su un tavoliere simmetrico il primo giocatore ha sempre una strategia vincente, anche se nessuno sa quale sia sulle dimensioni grandi.']}
 ],
 kids:{age:'Dai 7 anni',t:'Hex piccolo',li:['Tavoliere 7×7 con le diagonali valide segnate.','Niente regola della torta; l\'adulto gioca per secondo.']},
 tip:'Il «ponte»: due tue caselle a distanza di un salto con due caselle libere in mezzo sono già collegate, perché se l\'avversario ne occupa una tu prendi l\'altra.'
},
50:{
 meta:{g:'2',m:'Carta e 2 penne',diff:'Media',dur:'10–15 min',kid:'Sì, dagli 8 anni; con il tris di tris libero dai 7',mec:'Pianificazione su due livelli'},
 desc:'Una variante del tris resa popolare nel 2013 da Ben Orlin sul blog Math with Bad Drawings. Ogni casella del tris grande contiene un tris piccolo, e dove giochi decide dove dovrà giocare l\'avversario.',
 schema:'ultimate',cap:'La casella in cui si gioca dentro un tris piccolo indica in quale tris piccolo dovrà giocare l\'avversario.',
 sec:[
  {h:'Le regole',li:['Si disegna un tris grande in cui ogni casella contiene un tris piccolo: 81 caselle in tutto. La prima mossa è libera.','La posizione della casella giocata dentro il tris piccolo indica dove deve giocare l\'avversario: per esempio, una mossa nell\'angolo in alto a destra lo manda nel tris piccolo in alto a destra.','Un tris piccolo si vince con 3 in fila, e diventa una casella del tris grande.','Se vieni mandato in un tris piccolo già vinto o pieno, puoi giocare dove vuoi.','Vince chi conquista 3 tris piccoli in fila.']}
 ],
 kids:{age:'Dai 7 anni',t:'Tris di tris libero',li:['Niente regola dell\'invio: si gioca in qualsiasi tris piccolo.','Vince chi conquista per primo 3 tris piccoli qualsiasi.']},
 tip:'Prima di vincere un tris piccolo chiediti dove manderai l\'avversario: una vittoria locale che gli apre il tris centrale può costarti la partita.'
},
51:{
 meta:{g:'2–8',m:'Nessuno (blocchetto per le lettere)',diff:'Media',dur:'10–20 min',kid:'Dagli 8 anni; con «Parola lunga» dai 7',mec:'Parole, strategia combinatoria, bluff'},
 desc:'Gioco di parole tradizionale anglosassone; la versione Superghost era tra i passatempi dello scrittore James Thurber e dei suoi amici. Si costruisce una parola una lettera alla volta, cercando di non essere quelli che la completano.',
 schema:'ghost',cap:'Dopo P-O-R-T, chi aggiunge la A completa PORTA e perde la manche. Ogni manche persa costa una lettera di SPETTRO.',
 sec:[
  {h:'Le regole',li:['A turno si aggiunge una lettera in fondo; la sequenza deve restare l\'inizio di una parola italiana esistente.','Perde la manche chi completa una parola di almeno 4 lettere.','Sfida: se pensi che il giocatore precedente non abbia in mente nessuna parola, lo sfidi. Se non sa indicarne una valida perde lui, altrimenti perdi tu.','Chi perde una manche prende una lettera di SPETTRO; chi la completa è eliminato. Un dizionario fa da arbitro.']},
  {h:'Superghost',li:['La lettera si può aggiungere all\'inizio o alla fine.','La sequenza deve comparire come blocco unico all\'interno di una parola valida.']}
 ],
 kids:{age:'Dai 7 anni',t:'Parola lunga',li:['Si costruisce insieme la parola più lunga possibile, una lettera a testa.','1 punto di gruppo per lettera, senza eliminazioni.']},
 tip:'Conta le lettere: con due giocatori, cerca parole in cui la lettera finale tocchi all\'avversario. Il bluff funziona: aggiungere una lettera senza avere una parola in mente è lecito finché nessuno ti sfida.'
},
52:{
 meta:{g:'4–10 (2 squadre)',m:'Blocchetto per 25 parole, 1 mazzo per la chiave',diff:'Media',dur:'15–20 min',kid:'Dai 10 anni; con «Immagini» dagli 8',mec:'Associazioni di parole, teoria della mente'},
 desc:'Adattamento di Codenames di Vlaada Chvátil (2015), Spiel des Jahres 2016. Due squadre, ognuna con un capo che conosce la chiave segreta: con una parola e un numero deve guidare i compagni verso i propri agenti.',
 schema:'codenames',cap:'La griglia vista dal capo: rosse le parole della sua squadra, blu quelle avversarie, in nero l\'assassino. «Mare, 2» indica ONDA e VELA.',
 sec:[
  {h:'Preparazione',li:['Si scrivono 25 parole su una griglia 5×5, meglio se con più significati: pianta, rete, cella, porto.','La chiave, che vedono solo i due capi, è una griglia 5×5 di carte coperte: 9 numerali rosse (la squadra che inizia), 8 numerali nere (l\'altra squadra), 7 figure (civili), 1 Jolly (l\'assassino).']},
  {h:'Il turno',li:['Il capo dà un indizio: una parola e un numero («Mare, 2»), senza usare parole della griglia.','La squadra indica una parola alla volta, fino al numero più uno.','Agente della propria squadra: si continua. Civile o agente avversario: il turno finisce. Assassino: la squadra perde subito.']},
  {h:'Vittoria',li:['Vince la squadra che trova per prima tutti i propri agenti.']}
 ],
 kids:{age:'Dagli 8 anni',t:'Immagini',li:['16 parole concrete in una griglia 4×4.','Chiave con 6 e 5 agenti e 4 civili, senza assassino.','Il capo è un adulto.']},
 tip:'Un indizio per 2 sicuro vale più di uno per 4 rischioso. Prima di dare l\'indizio, controlla che non porti anche all\'assassino.'
},
53:{
 meta:{g:'2–10',m:'Nessuno (blocchetto per contare)',diff:'Bassa-Media',dur:'5–10 min a manche',kid:'Sì, dai 5 anni (ottimo per pensare per categorie)',mec:'Deduzione per bisezione'},
 desc:'Il gioco da salotto tradizionale (Animale, vegetale o minerale). Con 20 domande a risposta sì o no ben scelte si distinguono circa un milione di possibilità: è la dimostrazione più intuitiva di cosa sia un bit.',
 schema:'twenty',cap:'Ogni buona domanda dimezza le possibilità: dopo 20 risposte da circa un milione ne resta una.',
 sec:[
  {h:'Le regole',li:['Un giocatore pensa a un oggetto, una persona o un concetto.','Gli altri fanno domande a risposta sì o no, contate sul blocchetto. Un tentativo sbagliato conta come domanda.','Chi indovina prende 1 punto e diventa il prossimo pensatore; se nessuno indovina entro 20 domande, il pensatore prende 2 punti.']},
  {h:'Variante per esperti',li:['Bisezione pura: la parola si sceglie dal dizionario e le domande sono del tipo «viene prima di …?». Con 20 domande si trova qualsiasi parola.']}
 ],
 kids:{age:'Dai 5 anni',t:'Venti domande con la categoria',li:['Il pensatore dichiara la categoria (animali, cose di casa).','30 domande invece di 20.','L\'adulto suggerisce domande che «tagliano a metà».']},
 tip:'Fai domande che dividono a metà ciò che resta («è più grande di una scatola da scarpe?»), non domande su un solo candidato («è un gatto?»).'
}
});
