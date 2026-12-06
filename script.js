/* MENU: edit the lines below. Each item is "name|price" (price in millimes: 1500 = 1.500 DT).
   Add a third part for a small description: "name|price|description".
   A name that starts with "+" is shown as a small add-on line. */
const D=[
["cafes","Cafés",{
"Café":"Express|1500;Américain|1500;Capucin|1500;Café crème|2000;Nescafé|2500;Café turc|2500;+ Arôme|500;Cappuccino|3500;Café aromatisé|4500;Café glacé|5000;Café liégeois|6000;Café chaud au choix|6500|Caramel, pistache ou noisette;Café glacé au choix|6500|Caramel, pistache ou noisette",
"Thé":"Thé à la menthe|1200;Thé à l’amande|3000",
"Chocolat":"Chocolat au lait|4000;Chocolat chaud|4800;Chocolat chantilly|5200;Chocolat chaud + fruits secs|5800;Chocolat liégeois|6700",
"Frappuccinos":"Caramel|6500;Vanille|6500;Noisette|6800;Nutella|7400;Oreo|7800;Pistachio|7800"}],
["fraicheur","Fraîcheur",{
"Jus":"Citron|2800;Orange|2800;Fraise|5500;Banane|5800;Kiwi|6200;Ananas|5800;+ 1 boule de glace|1000;+ Fruits secs|2000",
"Milkshake":"Chocolat|5800;Fraise|5800;Vanille|5800;Pistache|6200;Caramel|6000;Oreo|6500;Mango|6800;Nutella|6800",
"Smoothie":"Citronnade|5800;Fraise|6500;Blueberry|6800;Fruits rouges|7200;Kiwi|7400;Ananas|7500;Framboise|7600;Mango|8500",
"Cocktail":"Fraise citron|5800;Banane datte|6800;Banane fraise|6800;Fraise kiwi|7200;Kiwi banane|7600;Cocktail sportif|7500;Cocktail Volcano|9500",
"Mojito":"Virgin|5500;Red|6400;Blue|6400;Green|6400;Énergétique|10800",
"Glace":"2 boules|3500;3 boules|4800;4 boules|6000;Glace Volcano|9000",
"Jwejem":"Mini|5200;Normale|8500;Volcano|10500"}],
["sucre","Sucré",{
"Crêpes sucrées et gaufres":"Chocolat|6200;3 chocolats|6800;Chocolat fruits secs|7500;Chocolat banane|7500;Nutella|8000;Nutella fruits secs|10500;Nutella banane|9800;Oreo|8200;Dubaï|10500;Crêpe sushi|8000;Crêpe sucrée Volcano|12000",
"Bubble waffle":"Chocolat|7500;Nutella|8500;Speculoos|8500;Oreo|8500;Banane|7500;Ferrero Rocher|9500;Frutzy (Nutella + 3 fruits)|11000",
"Pancake":"Chocolat fruits secs|7500;Miel fruits secs|7500;Chocolat banane|7500;Nutella fruits secs|9500;Nutella banane|9500;Volcano|13000",
"Boule waffle":"7 boules|5500;14 boules|10500;21 boules|15500;28 boules|19800;+ Fruits secs|2000;+ Nutella|2000;+ Pistache|2000",
"Gâteaux":"Croissant|1500;Mille-feuille|1500;Gâteaux|2000;Fondant|4000;Cheesecake|4000;Tiramisu|6000",
"Dessert":"Salade de fruits|12000"}],
["sale","Salé",{
"Crêpe salée":"Jambon fromage|6800;Thon fromage|7800;4 fromages|8500;Volcano|9500",
"Omelette":"Omelette|5000;Omelette thon|6000;Omelette jambon|6000;Omelette pepperoni|6500",
"Ojja":"Normale|7500"}],
["formules","Formules",{
"Petit déjeuner":"Volcano Express|5000|Café, croissant, jus au choix (citron ou orange), eau minérale 0.5 L;Volcano Classique|10000|Café, croissant, jus au choix (citron ou orange), omelette ou crêpe salée jambon fromage, eau minérale 0.5 L",
"Packs":"Pack 1|13000|14 boules waffles, jus au choix (citron ou orange), eau minérale 0.5 L;Pack 2|13000|Crêpe sucrée (Nutella fruits secs), jus au choix (citron ou orange), eau minérale 0.5 L;Pack 3|13000|Crêpe salée Volcano, jus au choix (citron ou orange), eau minérale 1 L;Pack 4|15000|7 boules waffles, crêpe salée (jambon fromage), jus au choix (citron ou orange), eau minérale 1 L",
"Brunch":"Brunch Duo|27000|2 cafés, 2 jus, viennoiseries chocolat, crêpe salée, omelette, gaufre sucrée, beurre, confiture, chocolat, miel, harissa, huile d’olive, eau minérale 1.5 L;Brunch & Love|59000|2 cafés, 2 jus, crêpe sushi, pancake, boules au chocolat, cheesecake, charcuterie (fromage, jambon), cordon bleu, omelette, crêpe salée, ojja, harissa, huile d’olive, beurre, chamia, confiture, chocolat, miel, salade de fruits, pain, eau minérale 1.5 L;Family Brunch|89000|4 cafés, 4 jus, crêpe sucrée, pancake, boules au chocolat, cheesecake, jwejem, charcuterie (fromage, jambon), cordon bleu, boulettes de poulet, omelette, crêpe salée, ojja, salade de fruits, harissa, huile d’olive, beurre, chamia, confiture, chocolat, miel, pain, eau minérale 1.5 L"}],
["chicha","Eau et chicha",{
"Boissons":"Eau minérale 0.5 L|1000;Eau minérale 1 L|1500;Eau minérale 1.5 L|1500;Boissons gazeuses (30 cl)|1500;Canette|2000",
"Chicha":"Menthe|3500;Pomme|3500;Raisin menthe|3500;Love|3500;+ Glaçons|2000"}]
];
/* Emojis shown on each category (E) and each section (G) */
const E={'Café':'☕','Thé':'🍵','Chocolat':'🍫','Frappuccinos':'🧋','Jus':'🍊','Milkshake':'🥤','Smoothie':'🍓','Cocktail':'🍹','Mojito':'🍃','Glace':'🍦','Jwejem':'🍨','Crêpes sucrées et gaufres':'🥞','Bubble waffle':'🧇','Pancake':'🥞','Boule waffle':'🧇','Gâteaux':'🍰','Dessert':'🍉','Crêpe salée':'🧀','Omelette':'🍳','Ojja':'🥘','Petit déjeuner':'🥐','Packs':'🎁','Brunch':'🥂','Boissons':'🧃','Chicha':'💨'};
const G={cafes:'☕',fraicheur:'🧊',sucre:'🧁',sale:'🥪',formules:'🍽️',chicha:'💧'};
const f=n=>(n/1e3).toFixed(3);
const row=r=>{const[n,p,d]=r.split("|");return`<div class="r${n[0]=="+"?" ad":""}"><div><b>${n}</b>${d?`<small>${d}</small>`:""}</div><i></i><span>${f(p)}</span></div>`};
document.getElementById("m").innerHTML=D.map(([id,t,cs])=>`<section id="${id}"><div class="w"><h2>${G[id]} ${t}</h2><div class="cats">${Object.entries(cs).map(([c,s])=>`<div class="cat"><div class="ch"><h3>${c}</h3><span class="be" aria-hidden="true">${E[c]||''}</span></div>${s.split(";").map(row).join("")}</div>`).join("")}</div></div></section>`).join("");
const C=document.getElementById("chips");
C.innerHTML=D.map(([id,t])=>`<a href="#${id}">${G[id]} ${t}</a>`).join("");
/* Lights up the category button that matches where you are on the page */
const S=[...document.querySelectorAll('#m section')],L=[...C.children];
let cur=-2,lk=0,tm;
const mark=i=>{if(i===cur)return;cur=i;L.forEach((a,j)=>a.setAttribute('aria-current',j===i));C.scrollTo({left:L[i].offsetLeft-20,behavior:'smooth'})};
const upd=()=>{let i=0;S.forEach((s,j)=>{if(s.getBoundingClientRect().top<=140)i=j});if(innerHeight+scrollY>=document.documentElement.scrollHeight-6)i=S.length-1;mark(i)};
addEventListener('scroll',()=>{if(lk){clearTimeout(tm);tm=setTimeout(()=>lk=0,160)}else requestAnimationFrame(upd)},{passive:true});
['wheel','touchstart','keydown'].forEach(v=>addEventListener(v,()=>lk=0,{passive:true}));
addEventListener('resize',upd);
C.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;lk=1;clearTimeout(tm);tm=setTimeout(()=>lk=0,400);mark(L.indexOf(a))});
upd();
/* Background embers + glow that follows the mouse or finger */
(()=>{
const cv=document.getElementById('fx');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){cv.remove();return}
const x=cv.getContext('2d'),hv=document.querySelector('.hero svg'),P=[],m={x:0,y:0,a:0,on:0};
let W,H,A=0,col=[255,91,31],ga=1,n=0,last=0;
const rs=()=>{const R=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*R;cv.height=H*R;x.setTransform(R,0,0,R,0,0)};
const mx=()=>W<700?26:46;
const ember=y=>{A++;P.push({x:Math.random()*W,y,vx:(Math.random()-.5)*.3,vy:-(Math.random()*.7+.4),r:Math.random()*2+.8,l:0,L:600+Math.random()*400,s:0,ph:Math.random()*6})};
const spark=(px,py)=>P.push({x:px,y:py,vx:(Math.random()-.5)*2.2,vy:-Math.random()*2.2-.3,r:Math.random()*1.6+.8,l:0,L:35+Math.random()*30,s:1});
rs();addEventListener('resize',rs);
for(let i=0;i<mx();i++)ember(Math.random()*H);
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY;m.on=1;clearTimeout(m.t);m.t=setTimeout(()=>m.on=0,e.pointerType=='mouse'?2500:700);if(P.length<200&&Math.random()<.6)spark(m.x,m.y);if(hv)hv.style.transform=`translate(${(m.x/W-.5)*-14}px,${(m.y/H-.5)*-8}px)`},{passive:true});
addEventListener('pointerdown',e=>{for(let i=0;i<14&&P.length<220;i++)spark(e.clientX,e.clientY)},{passive:true});
document.documentElement.addEventListener('mouseleave',()=>m.on=0);
const loop=t=>{
const dt=Math.min((t-last)/16.67||1,3);last=t;
if(n++%40==0){const cs=getComputedStyle(document.documentElement),h=/^#(..)(..)(..)$/.exec(cs.getPropertyValue('--lv').trim());if(h)col=[1,2,3].map(i=>parseInt(h[i],16));ga=/transparent/.test(cs.getPropertyValue('--gl'))?.45:1}
const[r,g,b]=col;x.clearRect(0,0,W,H);
while(A<mx())ember(H+10);
m.a+=((m.on?1:0)-m.a)*.08*dt;
if(m.a>.02){const q=x.createRadialGradient(m.x,m.y,0,m.x,m.y,200);q.addColorStop(0,`rgba(${r},${g},${b},${.14*m.a*ga})`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=q;x.fillRect(m.x-200,m.y-200,400,400)}
for(let i=P.length-1;i>=0;i--){
const p=P[i];p.l+=dt;const k=p.l/p.L;
if(k>=1||p.y<-10){P.splice(i,1);if(!p.s)A--;continue}
p.x+=(p.vx+(p.s?0:Math.sin(p.l/50+p.ph)*.25))*dt;p.y+=p.vy*dt;
if(p.s){p.vy-=.012*dt;p.vx*=.985}
else if(m.a>.05){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)||1;if(d<140){const f=(1-d/140)*2.2*m.a*dt;p.x+=dx/d*f;p.y+=dy/d*f}}
x.fillStyle=`rgba(${r},${g},${b},${(p.s?1-k:Math.sin(Math.PI*k))*(p.s?.9:.6)})`;
x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
}
requestAnimationFrame(loop)};
requestAnimationFrame(loop);
})();
