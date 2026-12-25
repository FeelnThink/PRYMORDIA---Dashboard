/* Laboratorio CA della V3: confronti analitici sul party. */
(()=>{const ca=document.getElementById('labca');
/* Calcola probabilità di colpire e danno medio, includendo il contributo extra dei critici. */
function draw(){let c=+ca.value;document.getElementById('labcaout').textContent=c;const hit=b=>Math.max(.05,Math.min(.95,(21+b-c)/20));const adv=p=>1-(1-p)**2;
/* Benedizione: media sui quattro esiti del d4, applicando il vantaggio a ciascun esito. */
const blessAdv=b=>[1,2,3,4].reduce((sum,d)=>sum+adv(hit(b+d)),0)/4;
/* Ogni riga: nome, probabilità colpo, probabilità critico, danno medio su colpo, media dadi extra critico, probabilità generazione. */
const rows=[['Kaelen · Rimorso',hit(9),.05,14,7,hit(8)],['Noyrhil · Nihil 2 mani',hit(9),.05,16,9,hit(7)],['Knuth · Rovina',adv(hit(9)),.0975,18,9,adv(hit(7))],['Eleazar · Abbraccio',hit(8),.05,18.833333,12.833333,hit(8)],
['Eleazar · Stoicità',adv(hit(8)),.0975,18.833333,12.833333,adv(hit(8))],
['Eleazar · Arma Sacra',hit(12),.05,18.833333,12.833333,hit(12)],
['Eleazar · Arma Sacra + Stoicità',adv(hit(12)),.0975,18.833333,12.833333,adv(hit(12))],
['Eleazar · Arma Sacra + Stoicità + Benedizione',blessAdv(12),.0975,18.833333,12.833333,blessAdv(12)]];document.getElementById('labstats').innerHTML=rows.map(([n,p,crit,mean,dice,g])=>{let d=p*mean+crit*dice;return `<div class="labrow"><b>${n}</b> · ${d.toFixed(2)} danni medi · ${(p*100).toFixed(1)}% colpo · ${(crit*100).toFixed(2)}% critico · ${(g*100).toFixed(1)}% generazione<div class="labbar" style="width:${Math.min(100,d/22*100)}%"></div></div>`}).join('')}
/* Aggiorna il laboratorio al movimento del cursore e al caricamento. */
ca.addEventListener('input',draw);draw()})();
