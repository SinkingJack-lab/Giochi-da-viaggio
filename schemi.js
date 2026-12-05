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
