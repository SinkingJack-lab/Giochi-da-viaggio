/* ---------- disegni ---------- */
const RED=s=>s==='♥'||s==='♦';
const card=(x,y,v,s,cls='',sc=1,col)=>{const c=col||(RED(s)?'r':'b');return `<g transform="translate(${x},${y}) scale(${sc})"><rect class="cd ${cls}" width="36" height="50" rx="5"/><text x="5" y="16" class="cv ${c}">${v}</text><text x="18" y="40" text-anchor="middle" class="cs ${c}">${s}</text></g>`};
const joker=(x,y,big,sc=1)=>card(x,y,'JK','★','',sc,big?'r':'b');
const back=(x,y)=>`<g transform="translate(${x},${y})"><rect class="cd bk" width="36" height="50" rx="5"/><rect x="5" y="5" width="26" height="40" rx="3" class="bkin"/></g>`;
const die=(x,y,n,sz=24)=>{const p={1:[[.5,.5]],2:[[.25,.25],[.75,.75]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.25,.25],[.75,.25],[.25,.75],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.25,.22],[.75,.22],[.25,.5],[.75,.5],[.25,.78],[.75,.78]]}[n];return `<g transform="translate(${x},${y})"><rect class="cd" width="${sz}" height="${sz}" rx="5"/>${p.map(([a,b])=>`<circle cx="${a*sz}" cy="${b*sz}" r="${sz*.09}" class="pip"/>`).join('')}</g>`};
const SVGCSS=`<style>.cd{fill:var(--paper);stroke:var(--ink);stroke-width:1.5}.cd.bad{stroke:var(--red)}.bk{fill:var(--blue)}.bkin{fill:none;stroke:var(--paper);stroke-width:1.2;stroke-dasharray:3 2}.cv{font:700 15px "Source Sans 3",sans-serif}.cs{font-size:20px}.r{fill:var(--red)}.b{fill:var(--ink)}.pip{fill:var(--ink)}.lbr{font:600 13px "Source Sans 3",sans-serif;fill:var(--red)}.nm{font:700 14px "Source Sans 3",sans-serif;fill:var(--ink)}.lb{font:600 13px "Source Sans 3",sans-serif;fill:var(--soft)}.hd{font:700 17px Kalam,cursive;fill:var(--ink)}.hr{font:700 17px Kalam,cursive;fill:var(--red)}.hb{font:700 17px Kalam,cursive;fill:var(--blue)}.gl{stroke:var(--line);stroke-width:1;fill:none}.box{fill:none;stroke:var(--ink);stroke-width:1.5}.rp{stroke:var(--red);stroke-width:3;fill:none;stroke-linecap:round}.bp{stroke:var(--blue);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}.ip{stroke:var(--ink);stroke-width:3;fill:none;stroke-linecap:round}.atom{fill:var(--ink);fill-opacity:.12;stroke:var(--ink);stroke-width:1.8;stroke-dasharray:4 3}.cell{fill:var(--paper);stroke:var(--line);stroke-width:1}.mk{stroke:var(--blue);stroke-width:2.4;stroke-linecap:round}.mkr{stroke:var(--red);stroke-width:2.4;stroke-linecap:round}.coin{fill:var(--note);stroke:var(--ink);stroke-width:1.8}.slot{fill:none;stroke:var(--line);stroke-width:1.5;stroke-dasharray:5 4}.x{stroke:var(--red);stroke-width:2.5;stroke-linecap:round}</style>`;
const DRAW={
eleusis(){
 const main=[['K','♠','partenza'],['4','♥','giusta'],['8','♣','giusta'],['3','♦','giusta'],['Q','♠','giusta']];
 let s=`<text x="10" y="16" class="hd">Linea principale →</text>`;
 main.forEach(([v,su,l],i)=>{const x=14+i*72;s+=card(x,28,v,su)+`<text x="${x+18}" y="94" text-anchor="middle" class="lb">${l}</text>`});
 s+=`<text x="${14+4*72+18}" y="16" text-anchor="middle" class="hr">Profeta ▾</text>`;
 [[1,'7','♦'],[2,'J','♣']].forEach(([i,v,su])=>{const x=14+i*72;s+=card(x,106,v,su,'bad')+`<line x1="${x+4}" y1="110" x2="${x+32}" y2="152" class="x"/><text x="${x+18}" y="172" text-anchor="middle" class="lb">errata, +2</text>`});
 s+=`<text x="232" y="136" class="hd">↑ linea laterale</text>`;
 return [380,182,s];
},
cantstop(){
 const H=[3,5,7,9,11,13,11,9,7,5,3],cw=31,x0=20,ch=14,base=232;
 let s='';
 H.forEach((h,i)=>{const x=x0+i*cw;for(let k=1;k<=h;k++)s+=`<rect x="${x}" y="${base-k*ch}" width="${cw-5}" height="${ch}" class="cell"/>`;s+=`<text x="${x+(cw-5)/2}" y="${base+16}" text-anchor="middle" class="hd">${i+2}</text>`});
 const mark=(col,k,c)=>{const x=x0+(col-2)*cw+(cw-5)/2,y=base-k*ch+ch/2;return `<line x1="${x-4}" y1="${y-4}" x2="${x+4}" y2="${y+4}" class="${c}"/><line x1="${x+4}" y1="${y-4}" x2="${x-4}" y2="${y+4}" class="${c}"/>`};
 const coin=(col,k)=>{const x=x0+(col-2)*cw+(cw-5)/2,y=base-k*ch+ch/2;return `<circle cx="${x}" cy="${y}" r="7" class="coin"/>`};
 s+=mark(7,6,'mk')+mark(5,3,'mk')+mark(8,4,'mkr')+mark(10,2,'mkr');
 s+=coin(7,8)+coin(5,4)+coin(10,3);
 [2,3,4,6].forEach((n,i)=>{s+=die(14+i*30,6,n)});
 s+=`<text x="138" y="23" class="hb">5+10 · 6+9 · 7+8</text>`;
 return [380,258,s];
},
hanabi(){
 const piles=[['♠',[['A','♠'],['2','♠']],'♠ a 2'],['♣',[['7','♣']],'♣ a 1'],['♦',[['6','♦'],['8','♦'],['3','♦']],'♦ a 3'],['♥',[],'♥ da iniziare']];
 let s=`<text x="10" y="16" class="hd">Fuochi sul tavolo</text>`;
 piles.forEach(([su,cs,l],i)=>{const x=14+i*90;if(!cs.length)s+=`<rect x="${x}" y="28" width="36" height="50" rx="5" class="slot"/>`;cs.forEach(([v,ss],j)=>{s+=card(x+j*12,28+j*6,v,ss)});s+=`<text x="${x}" y="110" class="lb">${l}</text>`});
 s+=`<text x="10" y="142" class="hd">La tua mano: la vedono gli altri</text>`;
 for(let i=0;i<4;i++)s+=back(14+i*44,154);
 s+=`<text x="76" y="226" text-anchor="middle" class="hr">«è un 1»</text><line x1="76" y1="212" x2="76" y2="206" class="x"/>`;
 s+=`<text x="214" y="172" class="lb">Indizi</text><text x="214" y="192" class="hb">7 su 8</text>`;
 s+=`<text x="300" y="172" class="lb">Micce</text><text x="300" y="192" class="hr">✕ ○ ○</text>`;
 return [380,236,s];
},
lupus(){
 const cs=[['K','♠'],['K','♣'],['Q','♥'],['J','♥'],['2','♦'],['5','♣'],['9','♠'],['4','♥']];
 let s='';
 cs.forEach(([v,su],i)=>{s+=card(10+i*45,14,v,su)});
 const lab=[[10,81,'Lupi'],[100,36,'Veggente'],[145,36,'Medico'],[190,171,'Cittadini']];
 lab.forEach(([x,w,t])=>{s+=`<line x1="${x}" y1="74" x2="${x+w}" y2="74" class="gl" style="stroke:var(--ink)"/><text x="${x+w/2}" y="92" text-anchor="middle" class="lb">${t}</text>`});
 s+=`<circle cx="70" cy="140" r="16" class="coin" style="fill:var(--ink)"/><circle cx="78" cy="134" r="14" style="fill:var(--paper)"/><text x="100" y="146" class="hd">Notte: lupi, Veggente, Medico</text>`;
 s+=`<circle cx="70" cy="184" r="12" class="coin"/>${[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${70+17*Math.cos(r)}" y1="${184+17*Math.sin(r)}" x2="${70+22*Math.cos(r)}" y2="${184+22*Math.sin(r)}" class="ip" style="stroke-width:2"/>`}).join('')}<text x="100" y="190" class="hd">Giorno: annuncio, discussione, voto</text>`;
 return [380,212,s];
},
blackbox(){
 const c=34,o=44;let s='';
 for(let i=0;i<=8;i++){s+=`<line x1="${o}" y1="${o+i*c}" x2="${o+8*c}" y2="${o+i*c}" class="gl"/><line x1="${o+i*c}" y1="${o}" x2="${o+i*c}" y2="${o+8*c}" class="gl"/>`}
 s+=`<rect x="${o}" y="${o}" width="${8*c}" height="${8*c}" class="box"/>`;
 const ctr=(col,row)=>[o+col*c+c/2,o+row*c+c/2];
 [[2,2],[5,4],[1,7],[6,6]].forEach(([a,b])=>{const [x,y]=ctr(a,b);s+=`<circle cx="${x}" cy="${y}" r="11" class="atom"/>`});
 const [hx,hy]=ctr(5,4);s+=`<path d="M${o-22} ${hy}H${hx-12}" class="rp"/><text x="${o-34}" y="${hy+6}" class="hr">H</text>`;
 const [dx]=ctr(3,0),[,dy]=ctr(3,1);s+=`<path d="M${dx} ${o-22}V${dy}H${o+8*c+22}" class="bp"/><text x="${dx-5}" y="${o-28}" class="hb">1</text><text x="${o+8*c+26}" y="${dy+6}" class="hb">1</text>`;
 const [rx]=ctr(2,7);s+=`<path d="M${rx-5} ${o+8*c+24}V${o+8*c+4}M${rx+5} ${o+8*c+4}V${o+8*c+24}" class="ip"/><text x="${rx-6}" y="${o+8*c+42}" class="hd">R</text>`;
 return [360,370,s];
}
};
const drawSchema=k=>{const [w,h,inner]=DRAW[k]();return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Schema">${SVGCSS}${inner}</svg>`};


/* ---------- schemi del blocco 2 (giochi 2–11) ---------- */
const T=(x,y,t,c='lb',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${t}</text>`;
Object.assign(DRAW,{
regicide(){
 let s='';
 [['J','♠','10','20'],['Q','♦','15','30'],['K','♣','20','40']].forEach(([v,su,a,h],i)=>{const x=14+i*124;s+=card(x,16,v,su)+T(x+44,34,'Attacco '+a,'lb','start')+T(x+44,54,'Vita '+h,'hb','start')});
 const P=[['♥','Cura','scarti','→ Taverna','r'],['♦','Pesca','tutti','pescano','r'],['♣','Danno','doppio','','b'],['♠','Scudo','attacco','ridotto','b']];
 P.forEach(([su,n,l1,l2,c],i)=>{const x=10+i*92;s+=`<rect x="${x}" y="88" width="84" height="86" rx="8" class="cell"/>`+T(x+42,116,su,'cs '+c)+T(x+42,138,n,'hd')+T(x+42,156,l1)+T(x+42,170,l2)});
 s+=T(190,198,'Ogni nemico è immune al potere del proprio seme','hr');
 return [380,208,s];
},
coup(){
 const R=[['K','♠','Duca','+3 monete','blocca aiuti'],['A','♣','Assassino','paga 3:','−1 vita'],['Q','♥','Contessa','blocca','assassinio'],['J','♦','Capitano','ruba 2','blocca furto'],['10','♠','Ambasciatore','scambia 2','blocca furto']];
 let s='';
 R.forEach(([v,su,n,a,b],i)=>{const cx=38+i*76;s+=card(cx-18,10,v,su)+T(cx,80,n,'nm')+T(cx,98,a)+T(cx,114,b)});
 s+=`<circle cx="30" cy="146" r="10" class="coin"/><circle cx="52" cy="146" r="10" class="coin"/>`+T(72,151,'a testa: 2 monete e 2 carte coperte (le vite)','lb','start');
 return [390,166,s];
},
mind(){
 const X=v=>20+(v-1)/51*340;let s=T(10,16,'Scala da 1 a 52','hd','start');
 s+=`<line x1="20" y1="112" x2="360" y2="112" class="ip" style="stroke-width:2"/>`;
 [1,13,26,39,52].forEach(v=>{s+=`<line x1="${X(v)}" y1="106" x2="${X(v)}" y2="118" class="ip" style="stroke-width:2"/>`+T(X(v),134,v)});
 [['2','♦',7],['7','♠',25],['9','♥',36],['Q','♣',46]].forEach(([v,su,n])=>{s+=card(X(n)-18,34,v,su)+`<line x1="${X(n)}" y1="86" x2="${X(n)}" y2="110" class="gl" style="stroke:var(--ink)"/>`});
 s+=T(20,154,'← aspetta poco','lb','start')+T(360,154,'aspetta tanto →','lb','end');
 return [380,162,s];
},
kuhn(){
 const N=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="15" class="coin"/>`+T(x,y+5,t,'hd');
 const E=(x1,y1,x2,y2,t,dx=0)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="gl" style="stroke:var(--ink);stroke-width:1.5"/>`+T((x1+x2)/2+dx,(y1+y2)/2,t,'hb');
 const L=(x,y,t,c='lb')=>T(x,y,t,c);
 let s='';
 s+=E(190,36,95,72,'bussa',-26)+E(190,36,285,72,'punta',26);
 s+=E(95,98,55,128,'bussa',-24)+E(95,98,150,128,'punta',24);
 s+=E(285,98,245,128,'passa',-24)+E(285,98,325,128,'vede',22);
 s+=E(150,154,110,184,'passa',-24)+E(150,154,210,184,'vede',22);
 s+=N(190,22,'G1')+N(95,84,'G2')+N(285,84,'G2')+N(150,140,'G1');
 s+=L(55,145,'confronto · 2')+L(245,145,'vince G1','hr')+L(325,145,'confronto · 4')+L(110,200,'vince G2','hr')+L(210,200,'confronto · 4');
 return [380,212,s];
},
ninetynine(){
 const C=[['8','♣','+8 → 88'],['10','♥','−10 → 78'],['K','♠','→ 99'],['9','♦','passo: 99'],['4','♣','inverte: 99']];
 let s=T(10,16,'Totale di partenza: 80','hd','start');
 C.forEach(([v,su,l],i)=>{const x=14+i*72;s+=card(x,28,v,su)+T(x+18,96,l,i>1?'lbr':'lb')});
 return [380,106,s];
},
dubito(){
 let s=T(50,18,'«Due Assi!»','hb')+back(14,30)+back(48,30)+T(50,102,'dichiara');
 s+=`<path d="M96 55H138" class="bp"/><path d="M132 49l8 6-8 6" class="bp"/>`;
 for(let i=0;i<5;i++)s+=back(160+i*3,26+i*3);
 s+=T(186,102,'il pozzo');
 s+=T(310,18,'«Dubito!»','hr')+card(270,30,'7','♣')+card(310,30,'9','♥')+T(310,102,'si girano le ultime');
 return [380,112,s];
},
settemezzo(){
 const R=[[[['7','♠'],['Q','♥']],'7½ reale','hr'],[[['5','♣'],['2','♦'],['J','♠']],'7½','hb'],[[['6','♥'],['3','♣']],'9: sballato','hr']];
 let s='';
 R.forEach(([cs,t,c],r)=>{const y=8+r*62;cs.forEach(([v,su],j)=>{s+=card(14+j*42,y,v,su)});s+=T(160,y+31,t,c,'start')});
 return [380,190,s];
},
asino(){
 let s=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--blue)"/></marker></defs>`;
 const P=[[90,30],[160,100],[90,170],[20,100]];
 for(let i=0;i<4;i++){const [x1,y1]=P[i],[x2,y2]=P[(i+1)%4],L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;s+=`<line x1="${x1+ux*24}" y1="${y1+uy*24}" x2="${x2-ux*24}" y2="${y2-uy*24}" class="bp" marker-end="url(#ah)"/>`}
 P.forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="16" class="coin"/>`+T(x,y+5,'G'+(i+1),'hd')});
 s+=T(90,104,'passa','lb');
 [['5','♠'],['5','♣'],['5','♦'],['5','♥']].forEach(([v,su],i)=>{s+=card(206+i*34,52,v,su)});
 s+=T(278,128,'quattro uguali:','hr')+T(278,148,'tocca il centro!','hr');
 return [380,196,s];
},
briscola(){
 const V=[['A','11'],['3','10'],['K','4'],['Q','3'],['J','2'],['7','0'],['6','0'],['5','0'],['4','0'],['2','0']];
 let s=T(10,16,'Dalla più forte alla più debole →','hd','start');
 V.forEach(([v,p],i)=>{const x=10+i*36;s+=card(x,28,v,'♣','',.8)+T(x+14,86,p,p==='0'?'lb':'hb')});
 s+=T(10,86,'','lb','start');
 s+=T(190,116,'Chiamante e socio segreto contro 3: servono 61 punti su 120','lb');
 return [380,126,s];
},
doudizhu(){
 const R=['3','4','5','6','7','8','9','10','J','Q','K','A','2','☆','★'];
 let s='';
 R.forEach((r,i)=>{s+=T(22+i*23.5,26,r,i>12?'hr':'hd')});
 s+=T(360,46,'più forte →','lb','end');
 s+=T(20,72,'Bomba','hd','start')+T(220,72,'Razzo','hd','start');
 [['9','♠'],['9','♣'],['9','♦'],['9','♥']].forEach(([v,su],i)=>{s+=card(20+i*26,82,v,su,'',.85)});
 s+=joker(220,82,false,.85)+joker(254,82,true,.85);
 s+=T(20,144,'4 uguali da sole','lb','start')+T(220,144,'i due Jolly: batte tutto','lb','start');
 return [380,152,s];
}
});

/* ---------- schemi del blocco 3 (giochi 12–22) ---------- */
const hl=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:none;stroke:var(--red);stroke-width:2.5"/>`;
Object.assign(DRAW,{
bourre(){
 let s=T(10,16,'Briscola: ♠','hd','start');
 [['9','♥','esce'],['4','♠','senza ♥: taglia'],['8','♠','deve superare'],['K','♥','risponde a ♥']].forEach(([v,su,l],i)=>{const x=20+i*100;s+=card(x,28,v,su)+T(x+18,96,l,i===2?'lbr':'lb')});
 return [380,106,s];
},
gin(){
 const G=[[10,[['7','♠'],['7','♥'],['7','♦']],'set'],[100,[['4','♣'],['5','♣'],['6','♣']],'scala'],[190,[['9','♦'],['10','♦'],['J','♦']],'scala'],[290,[['3','♠']],'deadwood: 3']];
 let s='';
 G.forEach(([x0,cs,l])=>{cs.forEach(([v,su],j)=>{s+=card(x0+j*24,20,v,su,'',.8)});const w=(cs.length-1)*24+29;s+=T(x0+w/2,82,l,cs.length===1?'lbr':'lb')});
 s+=T(190,108,'Deadwood fino a 10 punti: puoi bussare','hr');
 return [380,118,s];
},
ratscrew(){
 let s=T(10,16,'Quando schiaffeggiare il mazzo','hd','start');
 const G=[[10,[['7','♣'],['7','♥']],'coppia'],[100,[['7','♠'],['K','♦'],['7','♥']],'sandwich'],[210,[['K','♣'],['Q','♥']],'matrimonio'],[300,[['4','♠'],['6','♦']],'somma 10']];
 G.forEach(([x0,cs,l])=>{cs.forEach(([v,su],j)=>{s+=card(x0+j*22,26,v,su,'',.8)});s+=T(x0+((cs.length-1)*22+29)/2,84,l)});
 s+=T(10,118,'Teschi: la mano di ogni giocatore','hd','start');
 [['2','♣'],['5','♦'],['9','♠']].forEach(([v,su],i)=>{s+=card(10+i*30,128,v,su,'',.8)});
 s+=card(120,128,'K','♥','',.8);
 s+=T(54,186,'tre rose')+T(134,186,'teschio','lbr');
 return [380,196,s];
},
farkle(){
 let s='';
 [1,5,3,3,3,6].forEach((n,i)=>{s+=die(14+i*40,24,n,30)});
 s+=hl(10,20,38,38)+hl(50,20,38,38)+hl(90,20,118,38);
 s+=T(29,78,'100','hb')+T(69,78,'50','hb')+T(149,78,'300','hb')+T(229,78,'—');
 s+=T(10,106,'Accantoni 450 punti: ti fermi o rilanci il dado rimasto?','lb','start');
 return [380,116,s];
},
shutbox(){
 let s='';
 for(let n=1;n<=9;n++){const x=10+(n-1)*40,down=n===2||n===6;s+=`<rect x="${x}" y="14" width="36" height="44" rx="5" class="cell" style="${down?'fill:var(--line)':''}"/>`+T(x+18,44,n,down?'lb':'hd');if(down)s+=`<line x1="${x+6}" y1="20" x2="${x+30}" y2="52" class="x"/>`}
 s+=die(10,74,5,28)+die(44,74,3,28)+T(84,93,'= 8: chiudi 8, oppure 5+3, 7+1, 4+3+1','nm','start');
 return [380,112,s];
},
perudo(){
 const R=[['G1',[1,4,4,2,6]],['G2',[4,3,1,5,5]],['G3',[4,6,2,2,3]]];
 let s='';
 R.forEach(([g,ds],r)=>{const y=12+r*36;s+=T(14,y+19,g,'nm','start');ds.forEach((n,i)=>{const x=46+i*32;s+=die(x,y,n,26);if(n===4||n===1)s+=hl(x-3,y-3,32,32)})});
 s+=T(226,30,'Puntata: «sette 4»','nm','start')+T(226,56,'Contati: quattro 4','lb','start')+T(226,74,'+ due Paco = 6','lb','start')+T(226,102,'Ha sbagliato chi ha puntato','lbr','start');
 return [380,120,s];
},
tokyo(){
 let s=die(14,12,2,28)+die(46,12,1,28)+T(84,31,'«Tokyo!» = 21','hr','start');
 s+=die(214,12,5,28)+die(246,12,3,28)+T(284,31,'si legge 53','nm','start');
 s+=T(190,78,'21 › 66 › 55 › 44 › 33 › 22 › 11 › 65 › 64 › … › 31','nm');
 s+=T(190,98,'dal più forte al più debole');
 return [380,108,s];
},
yacht(){
 const R=[['Tiro 1',[2,5,5,1,5],[1,2,4],'tieni i tre 5'],['Tiro 2',[5,5,5,4,4],[0,1,2,3,4],'full: 25 punti']];
 let s='';
 R.forEach(([l,ds,keep,t],r)=>{const y=10+r*42;s+=T(10,y+19,l,'nm','start');ds.forEach((n,i)=>{const x=64+i*32;s+=die(x,y,n,26);if(keep.includes(i))s+=hl(x-3,y-3,32,32)});s+=T(234,y+19,t,r?'hr':'lb','start')});
 return [380,96,s];
},
zendo(){
 const G=[[10,[3,4],'O','vero','hb'],[124,[2,6],'X','falso','hr'],[238,[5,1,1],'?','«Mondo!»','hd']];
 let s='';
 G.forEach(([x,ds,m,l,c])=>{const w=ds.length*34+12;s+=`<rect x="${x}" y="30" width="${w}" height="44" rx="10" class="slot"/>`;ds.forEach((n,i)=>{s+=die(x+8+i*34,38,n,28)});s+=T(x+w/2,22,m,c)+T(x+w/2,94,l)});
 return [380,104,s];
},
dots(){
 let s=T(20,16,'Puntini','hd','start')+T(230,16,'Germogli','hd','start');
 const P=(i,j)=>[24+i*40,34+j*40];
 const E=[[0,0,1,0],[0,0,0,1],[1,0,1,1],[0,1,1,1],[1,0,2,0],[2,1,2,2],[0,2,0,3],[1,3,2,3],[3,0,3,1],[2,2,3,2]];
 E.forEach(([a,b,c,d],k)=>{const [x1,y1]=P(a,b),[x2,y2]=P(c,d);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${k<4?'rp':'bp'}"/>`});
 s+=T(44,60,'G','hr');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const [x,y]=P(i,j);s+=`<circle cx="${x}" cy="${y}" r="3.5" class="pip"/>`}
 s+=`<path d="M250 110C250 50 350 50 350 110" class="bp"/><path d="M350 110C420 170 300 190 350 110" class="bp"/>`;
 [[250,110],[350,110],[300,65],[357.5,162.5]].forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="5" style="fill:${i===1?'var(--ink)':'var(--paper)'};stroke:var(--ink);stroke-width:2"/>`});
 s+=T(300,192,'il punto nero ha già 3 rami','lb');
 return [380,200,s];
}
});

/* ---------- schemi del blocco 4 (giochi 23–53) ---------- */
const box=(x,y,w,h,st='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="cell" style="${st}"/>`;
const tint=c=>`fill:color-mix(in srgb,var(--${c}) 22%,var(--paper))`;
const Xm=(x,y,r=6,c='var(--blue)')=>`<path d="M${x-r} ${y-r}L${x+r} ${y+r}M${x+r} ${y-r}L${x-r} ${y+r}" style="stroke:${c};stroke-width:2.4;stroke-linecap:round"/>`;
const Om=(x,y,r=6,c='var(--red)')=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:none;stroke:${c};stroke-width:2.4"/>`;
Object.assign(DRAW,{
bulls(){
 let s=T(10,18,'Segreto','nm','start')+T(130,18,'Tentativo','nm','start')+T(250,18,'Risposta','nm','start');
 const row=(y,g,ans,mark)=>{let t='';'4271'.split('').forEach((d,i)=>{t+=box(10+i*26,y,24,30)+T(22+i*26,y+21,d,'nm')});g.split('').forEach((d,i)=>{const m=mark[i];t+=box(130+i*26,y,24,30,m==='t'?tint('red'):m==='m'?tint('blue'):'')+T(142+i*26,y+21,d,'nm')});return t+T(250,y+21,ans,'lbr','start')};
 s+=row(30,'1234','1 toro, 2 mucche','mt-m')+row(76,'5689','0 e 0: via 5, 6, 8, 9','----');
 s+=box(10,124,18,18,tint('red'))+T(34,138,'toro: cifra e posto giusti','lb','start')+box(200,124,18,18,tint('blue'))+T(224,138,'mucca: posto sbagliato','lb','start');
 return [380,152,s];
},
salvo(){
 const c=19,x0=26,y0=24;let s='';
 for(let i=0;i<10;i++){s+=T(x0+i*c+c/2,y0-6,i+1,'lb')+T(x0-10,y0+i*c+c/2+5,'ABCDEFGHIJ'[i],'lb')}
 for(let i=0;i<=10;i++){s+=`<line x1="${x0}" y1="${y0+i*c}" x2="${x0+10*c}" y2="${y0+i*c}" class="gl"/><line x1="${x0+i*c}" y1="${y0}" x2="${x0+i*c}" y2="${y0+10*c}" class="gl"/>`}
 s+=`<rect x="${x0+2*c+2}" y="${y0+2*c+2}" width="${4*c-4}" height="${c-4}" rx="6" class="atom"/><rect x="${x0+7*c+2}" y="${y0+5*c+2}" width="${c-4}" height="${2*c-4}" rx="6" class="atom"/>`;
 [[1,0],[3,2],[7,1],[4,4],[7,6],[1,8],[9,9]].forEach(([cx,cy])=>{s+=T(x0+cx*c+c/2,y0+cy*c+c/2+5,'1','nm')});
 s+=T(236,40,'Salva 1: 7 colpi','nm','start')+T(236,66,'Risposta:','lb','start')+T(236,86,'1 sulla corazzata','lbr','start')+T(236,104,'0 sull\'incrociatore','lb','start')+T(236,122,'0 sui caccia','lb','start')+T(236,140,'6 in acqua','lb','start')+T(236,176,'Quale «1» era?','hb','start');
 return [380,222,s];
},
sim(){
 const P=[...Array(6)].map((_,i)=>{const a=(i*60-90)*Math.PI/180;return [120+78*Math.cos(a),104+78*Math.sin(a)]});
 const L=(a,b,c,d='')=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" style="stroke:var(--${c});stroke-width:3;stroke-linecap:round;${d}"/>`;
 let s=L(0,2,'red')+L(2,4,'red')+L(1,3,'blue')+L(3,5,'blue')+L(0,5,'blue')+L(1,4,'red')+L(4,0,'red','stroke-dasharray:6 6;opacity:.6');
 P.forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="7" class="coin"/>`});
 s+=T(232,70,'Il rosso non può','nm','start')+T(232,90,'chiudere la linea','nm','start')+T(232,110,'tratteggiata:','nm','start')+T(232,130,'farebbe un triangolo','lbr','start')+T(232,148,'del suo colore','lbr','start');
 return [380,200,s];
},
gomoku(){
 const c=20,x0=20,y0=14;let s='';
 for(let i=0;i<=9;i++){s+=`<line x1="${x0}" y1="${y0+i*c}" x2="${x0+9*c}" y2="${y0+i*c}" class="gl"/><line x1="${x0+i*c}" y1="${y0}" x2="${x0+i*c}" y2="${y0+9*c}" class="gl"/>`}
 const C=(i,j)=>[x0+i*c+c/2,y0+j*c+c/2];
 [[2,6],[3,5],[4,4],[5,3],[6,2]].forEach(([i,j])=>{const [x,y]=C(i,j);s+=Xm(x,y)});
 [[3,6],[4,5],[5,5],[6,4],[4,3],[2,4]].forEach(([i,j])=>{const [x,y]=C(i,j);s+=Om(x,y)});
 const [a,b]=C(2,6),[e,f]=C(6,2);s+=`<line x1="${a-8}" y1="${b+8}" x2="${e+8}" y2="${f-8}" style="stroke:var(--blue);stroke-width:3;opacity:.45"/>`;
 s+=T(222,40,'Cinque in fila: vince','nm','start')+T(222,62,'Sei in fila: non vale','lb','start')+T(222,98,'Swap2: il primo segna','lb','start')+T(222,116,'2 X e 1 O, il secondo','lb','start')+T(222,134,'sceglie il colore o','lb','start')+T(222,152,'aggiunge 2 segni','lb','start');
 return [380,200,s];
},
nim(){
 let s='';
 [1,3,5,7].forEach((n,r)=>{const y=14+r*34;for(let k=0;k<n;k++)s+=`<line x1="${22+k*16}" y1="${y}" x2="${22+k*16}" y2="${y+24}" class="ip"/>`;s+=T(160,y+18,`${n} = ${n.toString(2).padStart(3,'0')}`,'nm','start')});
 s+=T(160,160,'XOR = 000','hr','start')+T(262,160,'chi muove perde','lb','start');
 return [380,172,s];
},
bridgit(){
 let s='';
 const R=(i,j)=>[40+i*32,36+j*32],B=(i,j)=>[56+i*32,20+j*32];
 const seg=(p,q,c)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" style="stroke:var(--${c});stroke-width:4;stroke-linecap:round"/>`;
 s+=seg(R(0,2),R(1,2),'red')+seg(R(1,2),R(2,2),'red')+seg(R(2,2),R(2,3),'red')+seg(R(4,1),R(5,1),'red');
 s+=seg(B(3,0),B(3,1),'blue')+seg(B(3,1),B(3,2),'blue')+seg(B(3,3),B(3,4),'blue')+seg(B(0,4),B(0,5),'blue');
 for(let i=0;i<6;i++)for(let j=0;j<5;j++){const [x,y]=R(i,j);s+=`<circle cx="${x}" cy="${y}" r="5" style="fill:var(--red)"/>`}
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){const [x,y]=B(i,j);s+=`<circle cx="${x}" cy="${y}" r="5" style="fill:var(--blue)"/>`}
 s+=T(236,70,'Rosso: collega','nm','start')+T(236,88,'sinistra e destra','lbr','start')+T(236,124,'Blu: collega','nm','start')+T(236,142,'alto e basso','lb','start');
 return [380,200,s];
},
racetrack(){
 const c=24,x0=20,y0=12,P=(x,y)=>[x0+x*c,y0+y*c];let s='';
 for(let i=0;i<=12;i++)s+=`<line x1="${x0+i*c}" y1="${y0}" x2="${x0+i*c}" y2="${y0+8*c}" class="gl"/>`;
 for(let j=0;j<=8;j++)s+=`<line x1="${x0}" y1="${y0+j*c}" x2="${x0+12*c}" y2="${y0+j*c}" class="gl"/>`;
 const [ax,ay]=P(1,6),[bx,by]=P(4,5),[cx,cy]=P(7,4),[dx,dy]=P(8,3);
 s+=`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" class="ip"/><line x1="${bx}" y1="${by}" x2="${cx}" y2="${cy}" class="ip" style="stroke-dasharray:5 5;opacity:.5"/>`;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const [x,y]=P(7+i,4+j);s+=`<circle cx="${x}" cy="${y}" r="5" style="fill:var(--paper);stroke:var(--blue);stroke-width:2"/>`}
 s+=`<line x1="${bx}" y1="${by}" x2="${dx}" y2="${dy}" class="rp"/>`;
 [[ax,ay],[bx,by],[dx,dy]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="5" style="fill:var(--ink)"/>`});
 s+=T(ax,ay+22,'A','hd')+T(bx,by+24,'B','hd')+T(cx,cy+46,'C','hb')+T(dx+14,dy-8,'D','hr');
 return [328,212,s];
},
blotto(){
 const A=[5,18,25,51,1],B=[20,20,20,20,20];let s=T(10,22,'Campo','nm','start');
 for(let i=0;i<5;i++){const x=92+i*58;s+=T(x+24,22,'C'+(i+1)+' · '+(i+1),'nm');const wa=A[i]>B[i];s+=box(x,32,48,26,wa?tint('blue'):'')+T(x+24,50,A[i],'nm')+box(x,64,48,26,!wa?tint('red'):'')+T(x+24,82,B[i],'nm')}
 s+=T(10,50,'Anna','hb','start')+T(10,82,'Bruno','hr','start');
 s+=T(10,118,'Anna vince C3 e C4: 7 punti. Bruno vince C1, C2 e C5: 8 punti.','lb','start');
 return [380,128,s];
},
asta(){
 let s=card(14,18,'Q','♦')+T(32,88,'vale 12','nm');
 [['Anna offre 30','vince la carta e paga 30','lbr'],['Bruno offre 25','secondo: paga 12 (metà)','lb'],['Carla offre 10','non paga nulla','lb']].forEach(([a,b,c],i)=>{const y=30+i*28;s+=T(84,y,a,'nm','start')+T(204,y,b,c,'start')});
 return [380,110,s];
},
spia(){
 const L=['A Sottomarino','2 Base spaziale','3 Ristorante','4 Ospedale','5 Nave pirata','6 Casinò','7 Circo','8 Aereo','9 Scuola','10 Spiaggia','J Banca','Q Treno','K Castello'];
 let s='';
 L.forEach((t,i)=>{const col=i<7?0:1,row=i<7?i:i-7;s+=T(10+col*118,22+row*20,t,i===4?'lbr':'lb','start')});
 s+=card(258,26,'5','♣','',.85)+card(286,26,'5','♥','',.85)+joker(314,26,true,.85);
 s+=T(300,94,'tutti alla Nave pirata…','lb')+T(300,112,'tranne la spia','lbr');
 return [380,160,s];
},
parole(){
 const G=['CASO','RNET','IELA','MOTR'];const c=34,x0=14,y0=14;let s='';
 const path=[[0,0],[1,0],[1,1],[2,1]];
 s+=`<polyline points="${path.map(([i,j])=>`${x0+i*c+c/2},${y0+j*c+c/2}`).join(' ')}" style="fill:none;stroke:var(--red);stroke-width:10;stroke-linecap:round;stroke-linejoin:round;opacity:.25"/>`;
 G.forEach((r,j)=>r.split('').forEach((ch,i)=>{s+=`<rect x="${x0+i*c+2}" y="${y0+j*c+2}" width="${c-4}" height="${c-4}" rx="5" style="fill:none;stroke:var(--line);stroke-width:1.5"/>`+T(x0+i*c+c/2,y0+j*c+c/2+6,ch,'hd')}));
 s+=T(x0+2*c,y0+4*c+18,'Boggle: CANE','lb');
 s+=T(178,34,'Jotto','hd','start')+T(178,60,'Segreta: PORTA','nm','start')+T(178,84,'Prova: TRENO → 3','nm','start')+T(178,104,'(T, R, O in comune)','lb','start');
 return [380,180,s];
},
birocalcio(){
 let s=`<rect x="14" y="20" width="190" height="120" rx="6" class="box"/><line x1="109" y1="20" x2="109" y2="140" class="gl" style="stroke:var(--ink)"/><circle cx="109" cy="80" r="18" class="gl" style="stroke:var(--ink)"/><rect x="6" y="60" width="8" height="40" style="fill:var(--red)"/><rect x="204" y="60" width="8" height="40" style="fill:var(--blue)"/>`;
 s+=`<polyline points="109,80 140,58 168,92 196,74" class="bp" style="stroke-width:2.5"/>`;
 const B=['testa','busto','gambe','piedi'];
 B.forEach((t,i)=>{const y=20+i*30;s+=`<rect x="240" y="${y}" width="120" height="30" class="cell"/>`+T(300,y+20,t,'lb')});
 s+=T(300,152,'Frankenstein: si piega','lb')+T(109,158,'Birocalcio: la scia della penna','lb');
 return [380,168,s];
},
cappello(){
 const R=[['Round 1','descrivi'],['Round 2','una parola'],['Round 3','solo mimo']];let s='';
 R.forEach(([a,b],i)=>{const x=14+i*124;s+=box(x,18,104,66)+T(x+52,44,a,'hd')+T(x+52,68,b,'lb');if(i<2)s+=`<path d="M${x+108} 51H${x+120}" class="bp"/>`});
 s+=T(190,112,'gli stessi foglietti in tutti e tre i round','lbr');
 return [380,124,s];
},
memory(){
 let s='';
 for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=10+c*36,y=10+r*46;if(r===1&&c===1)s+=card(x,y,'7','♥','',.8);else if(r===2&&c===3)s+=card(x,y,'7','♦','',.8);else s+=`<g transform="translate(${x},${y}) scale(.8)"><rect class="cd bk" width="36" height="50" rx="5"/><rect x="5" y="5" width="26" height="40" rx="3" class="bkin"/></g>`}
 s+=hl(43,53,35,46)+hl(115,99,35,46);
 s+=T(208,60,'Coppia: stesso valore','nm','start')+T(208,80,'e stesso colore','nm','start')+T(208,112,'7♥ con 7♦:','lbr','start')+T(208,130,'prendi e rigiochi','lb','start');
 return [380,196,s];
},
kim(){
 let s=`<rect x="14" y="14" width="200" height="130" rx="14" class="cell" style="stroke:var(--ink)"/>`;
 s+=`<circle cx="50" cy="48" r="14" class="coin"/><circle cx="82" cy="52" r="10" class="coin"/>`+die(120,34,5,28)+card(166,26,'A','♠','',.7);
 s+=`<rect x="34" y="96" width="70" height="10" rx="5" style="fill:var(--blue)"/><circle cx="140" cy="102" r="10" class="cell" style="stroke:var(--ink)"/><line x1="150" y1="102" x2="176" y2="102" class="ip"/><rect x="188" y="88" width="16" height="28" rx="4" class="slot"/>`+T(196,108,'?','hr');
 s+=T(234,50,'Un minuto per','nm','start')+T(234,70,'guardare, poi si copre','nm','start')+T(234,110,'«Cosa manca?»','hr','start');
 return [380,156,s];
},
golf(){
 let s=back(20,14)+back(64,14)+card(20,72,'4','♣')+card(64,72,'K','♠');
 s+=T(60,140,'viste una volta','lb');
 s+=back(170,40)+card(214,40,'9','♥')+T(188,108,'mazzo','lb')+T(232,108,'scarti','lb');
 s+=T(296,56,'K = 0','hr','start')+T(296,76,'J, Q = 10','lb','start')+T(296,96,'A = 1','lb','start');
 return [380,152,s];
},
thegame(){
 const P=[['↑ da 0','17','4♦'],['↑ da 0','30','4♥'],['↓ da 53','41','2♠'],['↓ da 53','22','9♦']];let s='';
 P.forEach(([h,n,cv],i)=>{const x=10+i*92;s+=box(x,14,84,74)+T(x+42,34,h,i<2?'lb':'lbr')+T(x+42,64,n,'hd')+T(x+42,82,cv,'lb')});
 s+=T(10,114,'Trucco all\'indietro: sulla pila che mostra 22 puoi giocare il 35 (9♥)','lb','start');
 return [380,124,s];
},
loveletter(){
 const C=[['A','♠','Guardia ×5'],['2','♥','Prete ×2'],['3','♣','Barone ×2'],['4','♦','Ancella ×2'],['5','♠','Principe ×2'],['6','♥','Re'],['7','♣','Contessa'],['8','♦','Principessa']];let s='';
 C.forEach(([v,su,n],i)=>{const r=i<4?0:1,cx=50+(i%4)*92,y=8+r*90;s+=card(cx-18,y,v,su)+T(cx,y+68,n,'nm')});
 return [380,176,s];
},
ohhell(){
 const R=[['G1','2'],['G2','0'],['G3','1'],['Mazziere','non 1']];let s=T(10,18,'Mano da 4 carte: le dichiarazioni','nm','start');
 R.forEach(([a,b],i)=>{const y=30+i*26;s+=T(14,y+16,a,i===3?'lbr':'lb','start')+box(100,y,70,22,i===3?tint('red'):'')+T(135,y+16,b,i===3?'lbr':'nm')});
 s+=T(200,56,'Somma = 3: il mazziere','lb','start')+T(200,74,'non può dire 1','lbr','start')+T(200,108,'Esatta: 10 + prese','nm','start')+T(200,128,'Sbagliata: 0','lb','start');
 return [380,140,s];
},
fox(){
 const C=[['A','Cigno','se perdi, esci tu'],['3','Volpe','cambia il decreto'],['5','Taglialegna','pesca e scarta'],['7','Tesoro','+1 punto'],['9','Strega','fa da briscola'],['J','Monarca','risposta forzata']];let s='';
 C.forEach(([v,n,e],i)=>{const r=i<3?0:1,cx=62+(i%3)*128,y=8+r*100;s+=card(cx-18,y,v,'♥')+T(cx,y+70,n,'nm')+T(cx,y+88,e)});
 return [380,200,s];
},
scopa(){
 let s=T(10,18,'In tavola','nm','start')+card(14,28,'2','♣')+card(56,28,'5','♠')+card(98,28,'K','♥')+T(116,96,'vale 10','lb');
 s+=T(214,18,'Giochi','nm','start')+card(214,28,'7','♦')+T(232,96,'settebello','lbr');
 s+=T(266,50,'prendi 2 + 5','hr','start');
 return [380,106,s];
},
liarspoker(){
 let s=`<rect x="14" y="14" width="250" height="96" rx="8" class="cell" style="stroke:var(--ink)"/>`+T(34,44,'20','hd','start')+`<circle cx="214" cy="50" r="22" class="slot"/>`;
 const D='47703719'.split('');D.forEach((d,i)=>{s+=T(54+i*24,92,d,d==='7'?'hr':'hd')});
 s+=T(284,52,'«Cinque 7»','hr','start')+T(284,74,'su tutte le','lb','start')+T(284,92,'banconote','lb','start');
 return [380,122,s];
},
ship(){
 const D=[[6,'nave'],[5,'capitano'],[4,'equipaggio'],[3,'carico'],[6,'carico']];let s='';
 D.forEach(([n,l],i)=>{const x=20+i*70;s+=die(x,14,n,34)+T(x+17,70,l,i<3?'lb':'lbr')});
 s+=T(10,100,'Punteggio del carico: 3 + 6 = 9','hr','start');
 return [380,112,s];
},
hex(){
 const r=11,w=Math.sqrt(3)*r,x0=24,y0=16,C=(c,row)=>[x0+c*w+row*w/2+w/2,y0+row*1.5*r+r];
 const hexp=(cx,cy)=>[...Array(6)].map((_,k)=>{const a=(60*k-90)*Math.PI/180;return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`}).join(' ');
 const red=['3,0','3,1','2,2','2,3','2,4','1,5','1,6'],blue=['4,2','5,1','3,3','4,4','0,3','5,4'];let s='';
 for(let row=0;row<7;row++)for(let c=0;c<7;c++){const [x,y]=C(c,row),k=c+','+row;const st=red.includes(k)?'fill:var(--red)':blue.includes(k)?'fill:var(--blue)':'fill:var(--paper)';s+=`<polygon points="${hexp(x,y)}" style="${st};stroke:var(--line);stroke-width:1.2"/>`}
 const [a1,b1]=C(0,0),[a2]=C(6,0),[c1,d1]=C(0,6),[c2]=C(6,6);
 s+=`<line x1="${a1-8}" y1="${b1-r-5}" x2="${a2+8}" y2="${b1-r-5}" style="stroke:var(--red);stroke-width:4"/><line x1="${c1-8}" y1="${d1+r+5}" x2="${c2+8}" y2="${d1+r+5}" style="stroke:var(--red);stroke-width:4"/>`;
 s+=T(250,60,'Rosso: alto e basso','lbr','start')+T(250,80,'Blu: i due lati','lb','start')+T(250,98,'obliqui','lb','start')+T(250,132,'Nessun pareggio','nm','start');
 return [380,150,s];
},
ultimate(){
 const c=18,g=8,x0=14,y0=14;let s='';
 const O=(B,b)=>[x0+B*(3*c+g),y0+b*(3*c+g)];
 for(let B=0;B<3;B++)for(let b=0;b<3;b++){const [x,y]=O(B,b);for(let i=1;i<3;i++)s+=`<line x1="${x+i*c}" y1="${y}" x2="${x+i*c}" y2="${y+3*c}" class="gl" style="stroke:var(--ink)"/><line x1="${x}" y1="${y+i*c}" x2="${x+3*c}" y2="${y+i*c}" class="gl" style="stroke:var(--ink)"/>`}
 const m=(B,b,i,j,t)=>{const [x,y]=O(B,b),cx=x+i*c+c/2,cy=y+j*c+c/2;return t==='x'?Xm(cx,cy,5):Om(cx,cy,5)};
 s+=m(0,0,0,0,'x')+m(0,0,1,1,'x')+m(0,0,2,2,'x')+m(1,1,2,0,'o')+m(2,0,1,1,'o')+m(1,2,0,0,'x')+m(2,2,1,2,'o');
 const [ox,oy]=O(0,0);s+=Xm(ox+27,oy+27,24,'var(--blue)');
 const [hx,hy]=O(2,0);s+=hl(hx-4,hy-4,3*c+8,3*c+8);
 s+=T(208,40,'L\'O giocato in alto','lb','start')+T(208,58,'a destra nel tris','lb','start')+T(208,76,'centrale manda la X','lb','start')+T(208,94,'nel tris in alto a destra','lbr','start')+T(208,140,'Il tris in alto a','lb','start')+T(208,158,'sinistra è già della X','lb','start');
 return [380,200,s];
},
ghost(){
 let s='';
 ['P','O','R','T','?'].forEach((l,i)=>{s+=box(14+i*46,14,38,44,i===4?tint('red'):'')+T(33+i*46,44,l,i===4?'hr':'hd')});
 s+=T(250,34,'Con la A si chiude','lb','start')+T(250,52,'PORTA: si perde','lbr','start');
 s+=T(14,92,'Penalità:','nm','start');'SPETTRO'.split('').forEach((l,i)=>{s+=T(96+i*22,92,l,i<2?'hr':'lb')});
 return [380,104,s];
},
codenames(){
 const W=['PIANTA','RETE','CELLA','ONDA','CODA','PESCA','LAMA','BANCO','VELA','ROSA','CARTA','MOLLA','PASTA','LINEA','PORTO','CAPO','FONDO','STELLA','TAVOLA','CANNA','BOTTE','SOLE','RAGGIO','CHIAVE','PALLA'];
 const K='rbnrbnbrrnbrnbrnbrnrbanbr';const cw=72,ch=30;let s='';
 W.forEach((w,k)=>{const i=k%5,j=Math.floor(k/5),t=K[k],x=10+i*cw,y=10+j*ch;const st=t==='r'?tint('red'):t==='b'?tint('blue'):t==='a'?'fill:var(--ink)':'';s+=`<rect x="${x+2}" y="${y+2}" width="${cw-4}" height="${ch-4}" rx="5" class="cell" style="${st}"/>`+(t==='a'?'':T(x+cw/2,y+20,w,'lb'));if(t==='a')s+=`<text x="${x+cw/2}" y="${y+20}" text-anchor="middle" style="font:700 14px 'Source Sans 3',sans-serif;fill:var(--bg)">${w}</text>`});
 s+=T(10,186,'Indizio: «Mare, 2» → ONDA e VELA','nm','start');
 return [380,196,s];
},
twenty(){
 const R=['Tutto ciò che esiste','È un animale? Sì','Vive in acqua? No','Più grande di un cane? Sì','Ha le strisce? Sì'];let s='';
 R.forEach((t,k)=>{const y=10+k*34,w=340/2**k;s+=T(14,y+12,t,'lb','start')+`<rect x="14" y="${y+18}" width="${w}" height="9" rx="4" style="fill:var(--${k===4?'red':'blue'})"/>`});
 s+=T(14,196,'20 domande: circa un milione di possibilità','nm','start');
 return [380,206,s];
}
});

/* ---------- schemi del blocco 6 (giochi 54–64) ---------- */
Object.assign(DRAW,{
crew(){
 let s=T(10,16,'Compiti','nm','start');
 s+=card(14,26,'5','♥','',.9)+T(30,90,'Anna','lb')+card(60,26,'3','♣','',.9)+T(76,90,'Bruno','lb');
 s+=T(150,16,'La presa','nm','start');
 [['2','♥','Bruno esce'],['5','♥','Carla'],['9','♥','Anna vince'],['6','♥','Dario']].forEach(([v,su,l],i)=>{const x=150+i*56;s+=card(x,26,v,su)+T(x+18,94,l,i===2?'lbr':'lb')});
 s+=hl(258,22,44,58);
 s+=T(10,124,'Razzi (briscole): J♣ 1 · J♦ 2 · J♥ 3 · J♠ 4','nm','start')+T(10,146,'Compito riuscito: Anna prende la presa con il 5♥','lbr','start');
 return [380,158,s];
},
coda(){
 let s=T(10,16,'Fila di Bruno: coperta, in ordine crescente','nm','start');
 s+=back(14,26)+card(58,26,'3','♠')+back(102,26)+back(146,26)+back(190,26)+hl(98,22,44,58)+T(120,98,'«È un 5 rosso?»','lbr');
 s+=T(10,128,'La tua fila (la vedi solo tu)','nm','start');
 [['A','♠'],['4','♠'],['4','♥'],['9','♠'],['Q','♥']].forEach(([v,su],i)=>{s+=card(14+i*34,138,v,su,'',.85)});
 s+=T(200,168,'a parità di valore,','lb','start')+T(200,186,'la nera va a sinistra','lb','start');
 return [380,196,s];
},
scarafaggi(){
 let s=T(14,32,'Anna','hd','start')+back(70,12)+`<path d="M114 37H200" class="bp"/><path d="M194 31l8 6-8 6" class="bp"/>`+T(157,26,'«È un 7»','hr')+T(214,32,'Bruno','hd','start');
 s+=T(214,54,'«Vero!» o «Falso!»','nm','start')+T(214,72,'oppure guarda e passa','lb','start')+T(214,88,'a un altro giocatore','lb','start');
 s+=T(14,110,'Davanti ad Anna','nm','start');
 [['7','♣'],['7','♥'],['7','♠']].forEach(([v,su],i)=>{s+=card(14+i*34,118,v,su,'',.85)});
 s+=T(130,150,'al quarto 7 perde','lbr','start');
 return [380,170,s];
},
presidente(){
 let s=T(10,16,'Dal più basso al più alto →','nm','start');
 ['3','4','5','6','7','8','9','10','J','Q','K','A','2'].forEach((r,i)=>{s+=T(20+i*27,40,r,i===12?'hr':'hd')});
 s+=card(14,58,'8','♣','',.8)+card(38,58,'8','♥','',.8)+`<path d="M78 78H104" class="bp"/><path d="M98 72l8 6-8 6" class="bp"/>`+card(112,58,'K','♠','',.8)+card(136,58,'K','♦','',.8);
 s+=T(90,118,'coppia contro coppia','lb');
 s+=T(214,72,'Schiavo → Presidente:','nm','start')+T(214,90,'la sua carta più alta','lb','start')+T(214,112,'Presidente → Schiavo:','nm','start')+T(214,130,'una carta a scelta','lb','start');
 return [380,140,s];
},
tressette(){
 const V=[['3','⅓'],['2','⅓'],['A','1'],['K','⅓'],['Q','⅓'],['J','⅓'],['7','0'],['6','0'],['5','0'],['4','0']];
 let s=T(10,16,'Dalla più forte alla più debole →','nm','start');
 V.forEach(([v,p],i)=>{const x=10+i*36;s+=card(x,26,v,'♠','',.8)+T(x+14,84,p,p==='0'?'lb':'hb')});
 s+=T(10,112,'«Busso»: gioca la tua più alta di questo seme','lb','start')+T(10,130,'«Volo»: non ho altre carte di questo seme','lb','start')+T(10,148,'«Striscio»: ho ancora carte basse di questo seme','lb','start');
 return [380,158,s];
},
ossa(){
 const c=30,G=(x0,y0,cols)=>{let t='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)t+=`<rect x="${x0+i*c}" y="${y0+j*c}" width="${c}" height="${c}" class="cell"/>`;cols.forEach((col,i)=>col.forEach((n,j)=>{if(n)t+=die(x0+i*c+3,y0+j*c+3,n,24)}));return t};
 let s=T(10,34,'Bruno','hd','start')+G(110,10,[[4,4,0],[6,0,0],[1,3,0]])+T(10,150,'Tu','hd','start')+G(110,120,[[4,0,0],[5,5,0],[2,0,0]]);
 s+=hl(108,118,34,34);
 [[110,10],[110,40]].forEach(([x,y])=>{s+=`<line x1="${x+4}" y1="${y+4}" x2="${x+26}" y2="${y+26}" class="x"/><line x1="${x+26}" y1="${y+4}" x2="${x+4}" y2="${y+26}" class="x"/>`});
 s+=`<path d="M125 116V104" class="rp"/>`;
 s+=T(224,36,'Il tuo 4 cancella','nm','start')+T(224,54,'i due 4 di Bruno','lbr','start')+T(224,72,'nella colonna di fronte','lb','start')+T(224,150,'Due 5 nella stessa','nm','start')+T(224,168,'colonna: 10 × 2 = 20','lb','start');
 return [380,214,s];
},
calcio(){
 const g=16,x0=30,y0=24,P=(i,j)=>[x0+i*g,y0+j*g];let s='';
 for(let i=0;i<=8;i++)for(let j=0;j<=10;j++){const [x,y]=P(i,j);s+=`<circle cx="${x}" cy="${y}" r="1.6" class="pip"/>`}
 s+=`<rect x="${x0}" y="${y0}" width="${8*g}" height="${10*g}" class="box"/><rect x="${x0+3*g}" y="${y0-g}" width="${2*g}" height="${g}" style="fill:none;stroke:var(--blue);stroke-width:2"/><rect x="${x0+3*g}" y="${y0+10*g}" width="${2*g}" height="${g}" style="fill:none;stroke:var(--red);stroke-width:2"/>`;
 const L=(a,b,c)=>{const [x1,y1]=P(...a),[x2,y2]=P(...b);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--${c});stroke-width:2.6;stroke-linecap:round"/>`};
 s+=L([4,5],[5,4],'red')+L([5,4],[4,4],'blue')+L([4,4],[4,5],'red')+L([4,5],[3,4],'red');
 const [cx,cy]=P(4,5);s+=`<circle cx="${cx}" cy="${cy}" r="5" style="fill:var(--note);stroke:var(--ink);stroke-width:1.5"/>`;
 const [bx,by]=P(3,4);s+=`<circle cx="${bx}" cy="${by}" r="5" style="fill:var(--ink)"/>`;
 s+=T(200,44,'Una linea per mossa,','nm','start')+T(200,62,'anche in diagonale','lb','start')+T(200,96,'Su un punto già toccato','nm','start')+T(200,114,'o sul bordo: rimbalzo,','lb','start')+T(200,132,'e muovi ancora','lbr','start')+T(200,166,'Il rosso attacca la porta blu','lb','start');
 return [380,212,s];
},
domineering(){
 const c=26,x0=20,y0=14;let s='';
 for(let i=0;i<6;i++)for(let j=0;j<6;j++)s+=`<rect x="${x0+i*c}" y="${y0+j*c}" width="${c}" height="${c}" class="cell"/>`;
 const D=(i,j,v)=>`<rect x="${x0+i*c+3}" y="${y0+j*c+3}" width="${v?c-6:2*c-6}" height="${v?2*c-6:c-6}" rx="5" style="fill:var(--${v?'blue':'red'});opacity:.8"/>`;
 s+=D(0,0,1)+D(2,1,1)+D(4,3,1)+D(1,4,1)+D(1,0,0)+D(3,2,0)+D(2,5,0)+D(3,0,0);
 s+=T(200,50,'Blu: solo in verticale','nm','start')+T(200,72,'Rosso: solo in orizzontale','lbr','start')+T(200,112,'Chi non può più','nm','start')+T(200,130,'giocare perde','nm','start');
 return [380,180,s];
},
dizionario(){
 let s=T(10,22,'ZIGOLO','hd','start')+T(90,22,'sostantivo maschile','lb','start');
 const R=[['A','Piccolo uccello dei campi','II',1],['B','Attrezzo del calzolaio','III',0],['C','Ballo popolare ligure','I',0]];
 R.forEach(([l,t,v,ok],i)=>{const y=36+i*34;s+=box(10,y,300,26,ok?tint('blue'):'')+T(20,y+18,l+' · '+t,'nm','start')+T(340,y+19,v,'hr')});
 s+=T(10,154,'A è la vera: 1 punto a chi l\'ha votata.','lb','start')+T(10,172,'Chi ha scritto B prende 3 punti, uno per voto.','lb','start');
 return [380,182,s];
},
contatto(){
 let s='';
 'PARETE'.split('').forEach((l,i)=>{s+=box(10+i*36,12,30,36,i<2?tint('blue'):'')+(i<2?T(25+i*36,37,l,'hd'):'')});
 s+=T(236,36,'parola segreta','lb','start');
 s+=T(10,74,'Indizio: «Ci stanno i colori del pittore»','nm','start')+T(10,98,'«Contatto!» 5, 4, 3, 2, 1… «PALETTA!»','hb','start')+T(10,122,'Il difensore non l\'ha bloccata: rivela la R','lbr','start');
 return [380,134,s];
},
valigia(){
 let s=T(10,16,'«Ho fatto la valigia e ci ho messo…»','nm','start');
 s+=`<rect x="14" y="44" width="120" height="78" rx="12" class="cell" style="stroke:var(--ink);stroke-width:2"/><path d="M54 44V32h40v12" style="fill:none;stroke:var(--ink);stroke-width:3"/><line x1="14" y1="70" x2="134" y2="70" class="gl" style="stroke:var(--ink)"/>`;
 ['A · un asciugamano','B · una borraccia','C · un cappello','D · …?'].forEach((t,i)=>{s+=T(160,50+i*22,t,i===3?'hr':'nm','start')});
 return [380,134,s];
}
});

/* ---------- edizione a 80 giochi: schemi 65–80 ---------- */
const arr=(x1,y1,x2,y2,c='rp')=>{const a=Math.atan2(y2-y1,x2-x1),h=8,f=v=>v.toFixed(1);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" style="stroke-width:2.2"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-.45))} ${f(y2-h*Math.sin(a-.45))}M${x2} ${y2}L${f(x2-h*Math.cos(a+.45))} ${f(y2-h*Math.sin(a+.45))}" class="${c}" style="stroke-width:2.2"/>`};
const carr=(x1,y1,cx,cy,x2,y2,c='rp')=>{const a=Math.atan2(y2-cy,x2-cx),h=8,f=v=>v.toFixed(1);return `<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" class="${c}" style="stroke-width:2.2"/><path d="M${x2} ${y2}L${f(x2-h*Math.cos(a-.45))} ${f(y2-h*Math.sin(a-.45))}M${x2} ${y2}L${f(x2-h*Math.cos(a+.45))} ${f(y2-h*Math.sin(a+.45))}" class="${c}" style="stroke-width:2.2"/>`};
const sbk=(x,y,sc)=>`<g transform="translate(${x},${y}) scale(${sc})">${back(0,0)}</g>`;
const slotR=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="slot"/>`;
Object.assign(DRAW,{
klondike(){
 const sc=.8,w=36*sc,h=50*sc,dx=52,x0=12,y0=78;
 let s=sbk(x0,10,sc)+card(x0+dx,10,'4','♣','',sc)+T(x0+w/2,64,'tallone')+T(x0+dx+w/2,64,'scarti');
 for(let i=0;i<4;i++)s+=slotR(x0+(3+i)*dx,10,w,h);
 s+=card(x0+3*dx,10,'A','♥','',sc)+T(x0+4.5*dx+w/2,64,'quattro basi');
 const tops=[['K','♠'],['3','♦'],['10','♠'],['7','♣'],['Q','♥'],['9','♥'],['5','♠']];
 tops.forEach(([v,su],i)=>{const x=x0+i*dx;for(let k=0;k<i;k++)s+=sbk(x,y0+k*8,sc);s+=card(x,y0+i*8,v,su,i===5?'bad':'',sc)});
 s+=carr(x0+5*dx+w/2,y0+40,x0+4*dx,y0-6,x0+2*dx+w/2,y0+16);
 s+=T(190,200,'9 rosso sul 10 nero: si sposta','hr');
 return [380,210,s];
},
freecell(){
 const sc=.75,w=27,h=37.5,x0=10,dx=45;
 let s='';
 for(let i=0;i<8;i++)s+=slotR(x0+i*dx,10,w,h);
 s+=T(x0+1.5*dx+w/2,62,'celle libere')+T(x0+5.5*dx+w/2,62,'basi');
 const C=[['9♠','2♦','K♥','6♣'],['8♥','4♠','A♥','5♣'],['Q♣','7♦','3♠','J♦'],['10♥','6♠','2♣'],['K♣','9♦','4♥'],['5♦','J♠','8♣'],['3♥','Q♦','7♠'],['10♣','A♠','6♦']];
 C.forEach((col,i)=>col.forEach((t,j)=>{const v=t.slice(0,-1),su=t.slice(-1),hi=(i===1&&j>=2);s+=card(x0+i*dx,76+j*20,v,su,hi?'bad':'',sc)}));
 s+=carr(x0+dx+4,76+64,x0-4,96,x0+w/2,50);
 s+=carr(x0+dx+w,76+46,x0+3*dx,70,x0+4*dx+w/2,50);
 s+=T(190,208,'1: il 5♣ va in una cella · 2: l\'A♥ sale in base','hr');
 return [380,216,s];
},
piramide(){
 const sc=.7,w=25.2,dx=28,dy=20,x0=10,y0=8;
 const V=[['8','♦'],['3','♣'],['J','♠'],['5','♥'],['Q','♣'],['A','♦'],['10','♠'],['2','♥'],['9','♦'],['4','♣'],['7','♥'],['Q','♠'],['6','♦'],['3','♥'],['J','♣'],['A','♠'],['5','♣'],['8','♠'],['2','♣'],['10','♦'],['4','♥']];
 const B=[['9','♣'],['6','♥'],['7','♠'],['2','♦'],['K','♣'],['10','♥'],['4','♠']];
 let s='',k=0;
 for(let r=0;r<7;r++)for(let i=0;i<=r;i++){const x=x0+(6-r)*dx/2+i*dx,y=y0+r*dy;const [v,su]=r<6?V[k++]:B[i];s+=card(x,y,v,su,'',sc)}
 const yb=y0+6*dy;
 s+=hl(x0+dx-3,yb-3,dx+w+6,41)+hl(x0+4*dx-3,yb-3,w+6,41);
 s+=T(220,26,'Coppie che fanno 13','hd','start');
 ['A + Q','2 + J','3 + 10','4 + 9','5 + 8','6 + 7','K da solo'].forEach((t,i)=>{s+=T(220,50+i*19,t,i>=5?'hr':'nm','start')});
 s+=T(220,192,'Libere: le carte non coperte','lb','start');
 return [380,200,s];
},
tricime(){
 const sc=.6,w=21.6,u=34,x0=14,y0=8,dy=17;
 let s='';
 const pos=[];
 for(let k=0;k<3;k++)pos.push([0,3*k+1.5]);
 for(let k=0;k<3;k++){pos.push([1,3*k+1]);pos.push([1,3*k+2])}
 for(let j=0;j<9;j++)pos.push([2,j+.5]);
 for(let j=0;j<10;j++)pos.push([3,j]);
 const B=[['5','♠'],['9','♣'],['6','♣'],['Q','♥'],['3','♦'],['8','♠'],['A','♣'],['J','♦'],['2','♥'],['10','♣']];
 pos.forEach(([r,j])=>{const x=x0+j*u,y=y0+r*dy;if(r<3)s+=sbk(x,y,sc);else{const [v,su]=B[j];s+=card(x,y,v,su,(j===2||j===5)?'bad':'',sc)}});
 const yb=y0+3*dy+30+26;
 s+=sbk(x0,yb,.8)+card(x0+44,yb,'7','♦','',.8)+T(x0+14,yb+56,'tallone')+T(x0+58,yb+56,'scarti');
 s+=carr(x0+2*u+w/2,y0+3*dy+32,x0+2*u,yb,x0+44+28,yb+8)+carr(x0+5*u+w/2,y0+3*dy+32,x0+4*u,yb+10,x0+44+30,yb+20);
 s+=T(150,yb+22,'sul 7: un 6 o un 8,','hr','start')+T(150,yb+42,'di qualsiasi seme','hr','start');
 return [380,yb+66,s];
},
assi(){
 const sc=.8,w=28.8,dx=80,x0=30,y0=30;
 let s=T(x0+w/2,18,'1')+T(x0+dx+w/2,18,'2')+T(x0+2*dx+w/2,18,'3')+T(x0+3*dx+w/2,18,'4');
 s+=card(x0,y0,'9','♠','',sc)+card(x0,y0+20,'5','♥','bad',sc)+Xm(x0+w/2,y0+40,10,'var(--red)');
 s+=card(x0+dx,y0,'K','♦','',sc)+card(x0+dx,y0+20,'J','♥','',sc);
 s+=card(x0+2*dx,y0,'A','♣','',sc);
 s+=slotR(x0+3*dx,y0,w,40);
 s+=carr(x0+2*dx+w,y0+10,x0+2.6*dx,y0-14,x0+3*dx+4,y0+12);
 s+=T(x0+w/2+40,y0+86,'5♥ < J♥: il 5♥ si elimina','hr','start');
 s+=T(x0+w/2+40,y0+106,'Colonna vuota: ci va una cima qualsiasi','lb','start');
 return [380,146,s];
},
fisarmonica(){
 const sc=.85,w=30.6,dx=44,x0=12,y0=48;
 const R=[['K','♦'],['2','♣'],['9','♠'],['7','♥'],['7','♣'],['Q','♠'],['4','♦'],['J','♥']];
 let s='';
 R.forEach(([v,su],i)=>{s+=card(x0+i*dx,y0,v,su,i===4?'bad':'',sc)});
 const cx=x0+4*dx+w/2;
 s+=carr(cx,y0-2,x0+3.5*dx+w/2,y0-22,x0+3*dx+w/2,y0-2)+T(x0+3.5*dx+w/2,y0-28,'1 posto: stesso valore','hr');
 s+=carr(cx,y0+46,x0+2.5*dx+w/2,y0+90,x0+dx+w/2,y0+46,'bp')+T(x0+2.5*dx+w/2,y0+102,'3 posti: stesso seme','hb');
 return [380,160,s];
},
orologio(){
 const cx=190,cy=122,R=92,sc=.5,w=18,h=25;
 let s='';
 for(let hr=1;hr<=12;hr++){const a=(hr*30-90)*Math.PI/180,x=cx+R*Math.cos(a)-w/2,y=cy+R*Math.sin(a)-h/2;s+=sbk(x,y,sc);const lx=cx+(R+24)*Math.cos(a),ly=cy+(R+24)*Math.sin(a)+5;s+=T(lx.toFixed(1),ly.toFixed(1),['A','2','3','4','5','6','7','8','9','10','J','Q'][hr-1],'nm')}
 s+=sbk(cx-w/2,cy-h/2,sc)+T(cx,cy+30,'Re','nm');
 const a3=0,x3=cx+R-w/2,y3=cy-h/2;
 s+=card(x3+4,y3+12,'3','♥','',.55);
 s+=carr(cx+12,cy-4,cx+50,cy-30,x3-2,y3+6);
 return [380,250,s];
},
calculation(){
 const sc=.8,w=28.8,dx=72,x0=84,y0=28;
 const Bs=[[['A','♠']],[['2','♥'],['4','♣']],[['3','♦'],['6','♣']],[['4','♠']]],need=['→ 2','→ 6','→ 9','→ 8'],step=['+1','+2','+3','+4'];
 let s='';
 Bs.forEach((cs,i)=>{const x=x0+i*dx;cs.forEach(([v,su],j)=>{s+=card(x+j*10,y0+j*6,v,su,'',sc)});s+=T(x+w/2+5,18,'base '+step[i],'lb')+T(x+w/2+5,y0+66,need[i],i===1?'hr':'nm')});
 s+=card(12,y0+4,'6','♠','bad',sc)+T(26,y0+66,'girata','lb');
 s+=carr(40,y0+8,110,y0-26,x0+dx+4,y0+2);
 const Rs=[[['K','♠'],['K','♦']],[['9','♥'],['7','♣']],[['Q','♣']],[]];
 Rs.forEach((cs,i)=>{const x=x0+i*dx,y=y0+104;if(!cs.length)s+=slotR(x,y,w,40);cs.forEach(([v,su],j)=>{s+=card(x,y+j*16,v,su,'',sc)});s+=T(x+w/2+5,y-8,'riserva '+(i+1),'lb')});
 s+=T(190,240,'Dalle riserve si usa solo la carta in cima','hr');
 return [380,250,s];
},
pig(){
 let s=T(10,20,'Turno 1','hd','start');
 [4,6,5].forEach((n,i)=>{const x=20+i*64;s+=die(x,32,n,34)+T(x+17,88,['4','10','15'][i],'nm')});
 s+=T(214,54,'«Mi fermo»','hb','start')+T(214,76,'+15 punti','hr','start');
 s+=T(10,124,'Turno 2','hd','start');
 [3,1].forEach((n,i)=>{const x=20+i*64;s+=die(x,136,n,34)});
 s+=Xm(20+64+17,153,16,'var(--red)')+T(150,152,'esce 1: turno perso, 0 punti','hr','start');
 return [380,190,s];
},
farklesolo(){
 const D=[1,5,5,3,3,3];let s='';
 D.forEach((n,i)=>{s+=die(16+i*58,20,n,38)});
 s+=`<line x1="16" y1="70" x2="54" y2="70" class="ip"/><line x1="74" y1="70" x2="170" y2="70" class="ip"/><line x1="190" y1="70" x2="344" y2="70" class="ip"/>`;
 s+=T(35,90,'100','nm')+T(122,90,'50 + 50','nm')+T(267,90,'tris di 3: 300','nm');
 s+=T(190,122,'Totale 500 e tutti e sei i dadi fanno punti:','hb')+T(190,142,'si possono rilanciare tutti','hb');
 return [380,154,s];
},
morpion(){
 const g=17,x0=16,y0=16,n=12;
 let s='';
 for(let i=0;i<=n;i++){s+=`<line x1="${x0}" y1="${y0+i*g}" x2="${x0+n*g}" y2="${y0+i*g}" class="gl"/><line x1="${x0+i*g}" y1="${y0}" x2="${x0+i*g}" y2="${y0+n*g}" class="gl"/>`}
 const A=['...XXXX...','...X..X...','...X..X...','XXXX..XXXX','X........X','X........X','XXXX..XXXX','...X..X...','...X..X...','...XXXX...'];
 const px=x=>x0+(x+1)*g,py=y=>y0+(y+1)*g;
 s+=`<line x1="${px(0)}" y1="${py(3)}" x2="${px(4)}" y2="${py(3)}" class="rp"/>`;
 A.forEach((row,y)=>row.split('').forEach((c,x)=>{if(c==='X')s+=`<circle cx="${px(x)}" cy="${py(y)}" r="4.2" style="fill:var(--ink)"/>`}));
 s+=`<circle cx="${px(4)}" cy="${py(3)}" r="5.2" style="fill:var(--red)"/>`;
 s+=T(234,40,'Croce di 36 punti','hd','start')+T(234,66,'Mossa 1: il punto rosso','lbr','start')+T(234,84,'completa una fila di 5','lbr','start')+T(234,112,'Si traccia la linea','lb','start')+T(234,130,'e si conta 1 mossa','lb','start');
 return [380,n*g+y0+12,s];
},
navalesolo(){
 const c=26,x0=34,y0=34,R=[2,1,4,0,1,2],C=[0,3,2,2,1,2];
 let s='';
 for(let r=0;r<6;r++){s+=T(x0-14,y0+r*c+18,'ABCDEF'[r],'nm');s+=T(x0+6*c+14,y0+r*c+18,R[r],'hr');for(let k=0;k<6;k++)s+=box(x0+k*c,y0+r*c,c,c)}
 for(let k=0;k<6;k++){s+=T(x0+k*c+c/2,y0-10,k+1,'nm');s+=T(x0+k*c+c/2,y0+6*c+20,C[k],'hr')}
 const bar=(x,y,n)=>`<rect x="${x}" y="${y}" width="${n*20}" height="14" rx="7" style="fill:var(--blue)"/>`;
 s+=T(244,44,'Flotta','hd','start')+bar(244,56,3)+bar(244,78,2)+bar(294,78,2)+bar(244,100,1)+bar(274,100,1)+bar(304,100,1);
 s+=T(244,146,'numeri rossi:','lb','start')+T(244,164,'caselle di nave','lb','start')+T(244,182,'per riga e colonna','lb','start');
 return [380,y0+6*c+34,s];
},
cribbage(){
 const sc=.9,P=[['7','♠','7',''],['8','♦','15','2 punti'],['8','♣','23','coppia: 2']];
 let s=T(10,18,'Si cala a turno e si dice il totale','hd','start');
 P.forEach(([v,su,t,p],i)=>{const x=20+i*80;s+=card(x,30,v,su,i>0?'bad':'',sc)+T(x+16,96,t,'nm')+T(x+16,114,p,'hr')});
 s+=T(262,52,'Non si supera','lb','start')+T(262,70,'mai 31','lb','start');
 s+=sbk(20,136,.7)+sbk(30,136,.7)+sbk(40,136,.7)+sbk(50,136,.7)+T(44,190,'crib (del mazziere)','lb','start');
 s+=card(220,136,'5','♥','',.8)+T(260,160,'carta di','lb','start')+T(260,176,'partenza','lb','start');
 return [380,198,s];
},
schnapsen(){
 let s=card(24,22,'10','♠')+`<g transform="translate(92,50) rotate(90)">${back(0,0)}${back(2,-2)}${back(4,-4)}</g>`;
 s+=T(10,112,'briscola sotto il tallone','lb','start');
 s+=card(140,30,'K','♥','bad')+card(180,30,'Q','♥','bad')+T(178,104,'matrimonio: 20','hr');
 s+=card(286,30,'J','♠')+T(304,100,'si scambia','lb')+T(304,116,'con il 10♠','lb');
 s+=T(10,150,'Punti: A 11 · 10 10 · K 4 · Q 3 · J 2','nm','start')+T(10,172,'66 punti: si dichiara e la mano finisce','hb','start');
 return [380,184,s];
},
cuori(){
 const cx=190;let s='';
 s+=card(cx-18,8,'9','♣')+T(cx+30,30,'esce','lb','start');
 s+=card(cx+60,66,'K','♣','bad')+T(cx+104,88,'prende','hr','start');
 s+=card(cx-18,124,'Q','♠','bad')+T(cx+30,146,'scartata: 13 punti','hr','start');
 s+=card(cx-96,66,'4','♣');
 s+=T(10,200,'Ogni ♥ preso: 1 punto · Q♠: 13 · si cerca di farne meno','lb','start');
 return [380,210,s];
},
rummy500(){
 const sc=.85,F=[['3','♦'],['7','♥'],['J','♣'],['4','♠']];
 let s=T(10,18,'Scarti a ventaglio','hd','start');
 F.forEach(([v,su],i)=>{s+=card(14+i*26,30,v,su,i===1?'bad':'',sc)});
 s+=`<path d="M40 88h98" class="rp"/><path d="M40 82v12M138 82v12" class="rp"/>`+T(89,110,'prendi tutte queste','hr');
 s+=sbk(170,30,.85)+T(186,92,'tallone','lb');
 s+=card(236,30,'7','♥','bad',sc)+card(268,30,'8','♥','',sc)+card(300,30,'9','♥','',sc)+T(284,110,'calata subito','hb');
 s+=T(10,142,'La carta sepolta va usata nello stesso turno','lb','start');
 return [380,152,s];
}
});
