// Comprueba el motor de index.html. Uso: node test.mjs
import{readFileSync}from'node:fs';import assert from'node:assert/strict';
const src=readFileSync(new URL('index.html',import.meta.url),'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const{CARDS,C,SK,solve,txt}=new Function(src+';return{CARDS,C,SK,solve,txt}')();
let n=0;const eq=(a,b,m)=>{assert.deepEqual(a,b,m);n++};
const pts=(c,k=0,g=0)=>{const a=c.trim().split(/\s+/).map(x=>x==='.'?null:x);while(a.length<9)a.push(null);a.forEach(x=>assert(!x||x==='x'||C[x],x));const r=solve(a,k,g);return{...r,p:r.cards.map(x=>x?x.pts:null)}};
// Datos: 39+39 y el reparto de escudos impreso en el reglamento
const base=CARDS.filter(c=>!c.exp);
for(const d of['castle','village'])eq(base.filter(c=>c.deck===d).length,39);
const dist=d=>SK.map(s=>base.filter(c=>c.deck===d).flatMap(c=>c.sh).filter(x=>x===s).length);
eq(dist('castle'),[14,12,11,8,7,0]);eq(dist('village'),[1,5,6,10,11,20]);
eq(CARDS.length,90);eq(new Set(CARDS.map(c=>c.id)).size,90);
for(const c of CARDS)eq(/undefined|NaN/.test(txt(c)),false,c.id);
// Ejemplo del reglamento (Louison, 75 puntos)
let r=pts('judge his-holiness locksmith clockmaker sculptor spice-merchant banker x miraculously-cured',11,6);
eq(r.total,75);eq([r.p[0],r.p[1],r.p[2],r.p[3],r.p[5],r.p[6],r.p[7]],[9,12,11,9,5,6,0]);eq(r.p[4]+r.p[8],12);eq(r.left,0);
// Bolsas y oro sobrante
r=pts('steward potter',0,10);eq(r.p.slice(0,2),[6,8]);eq(r.left,3);
// Fila y columna: la propia carta cuenta una vez; el resto del tablero, no
eq(pts('knight duchess . prince . . . . jester').p[0],9);
eq(pts('monk farmer . stable-boy beekeeper').p[0],2*(1+2+1));
// Conjuntos, tríos, tipos ausentes, boca abajo
r=pts('general officer his-holiness knight royal-guard baron militiaman bombardier carpenter');
eq([0,1,2,5,8].map(i=>r.p[i]),[12,8,12,10,0]);
eq(pts('carpenter x').p.slice(0,2),[8,0]);
eq(pts('baron beggar').p[0],0);
eq(pts('her-majesty-the-queen alchemist potter').p[0],10);
// Costes, descuentos, mazos
eq(pts('patron pawnbroker banker judge').p.slice(0,2),[10,6]);
eq(pts('alchemist squire baron potter').p[0],12);
eq(pts('brigand potter vicar baker beggar traveler x').p[0],14);
eq(pts('blacksmith captain nun').p[0],4);
eq(pts('traveler vicar potter').p[0],4);
// Cada carta de posición, en las 9 casillas
for(const c of CARDS.filter(c=>c.rule[0]==='pos'))for(let i=0;i<9;i++){const a=Array(9).fill(null);a[i]=c.id;eq(solve(a,0,0).total,c.rule[1][i]==='1'?+c.rule[2]:0)}
eq(C['fisherman'].rule[1],'101000101');eq(C['baker'].rule[1],'010101010');
// Expansión
eq(pts('toady . . patron . .').p[0],7);eq(pts('toady squire lady-in-the-iron-mask').p[0],15);
eq(pts('peddler . . banker . . x').p[0],14);
eq(pts('lady-in-the-iron-mask squire toady patron').p[0],9);
eq(pts('playwright king-of-beggars captain nun').p[0],4);
eq(pts('king-of-beggars').p[0],12);eq(pts('king-of-beggars x').p[0],0);
eq(pts('conspirator').p[0],8);eq(pts('conspirator squire').p[0],0);
eq(pts('cutpurse banker').p[0],10);eq(pts('cutpurse vicar').p[0],0);
eq(pts('art-forger spy').p[0],7);eq(pts('art-forger . . spy').p[0],0);eq(pts('printer . . spy').p[0],5);
eq(pts('fortune-teller . . baron').p[0],3);eq(pts('the-cardinal-s-hand nun').p[0],5);
eq(pts('prince-of-thieves toady nun').p[0],8);
console.log(n+' comprobaciones correctas');
