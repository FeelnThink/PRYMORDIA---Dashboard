'use strict';
(function(){
  // Scorciatoie per trovare elementi HTML tramite ID o selettore.
  const $ = id=>document.getElementById(id);
  const all = (q,root=document)=>Array.from(root.querySelectorAll(q));
  // Legge il JSON precalcolato; non ricalcola le distribuzioni.
  const data = window.PRYMORDIA_BILANCIAMENTO;
  const heroes=['Kaelen','Noyrhil','Knuth','Eleazar'];
  const keys=['kae','noy','knu','ele'];
  const fmt=(n,d=2)=>Number(n).toLocaleString('it-IT',{maximumFractionDigits:d,minimumFractionDigits:d});
  const val=(n,d=2)=>Number(n).toLocaleString('it-IT',{maximumFractionDigits:d});
  const percent=n=>n>99.99&&n<100?'&gt;99,99%':n>0&&n<.01?'&lt;0,01%':val(n)+'%';
  // Etichette delle configurazioni, nello stesso ordine dei quattro PG.
  const info={
    ordinary:['Colpa, Ferita Runica e frusta','Nihil a due mani e Paradosso','Rovina in Ira, Attacco Irruento · 37–48 PF','Abbraccio del Perdono, senza slot'],
    burst:['Agguato, Freccia ed Eco · fino a 4 cariche','Eclissi, solo colpo finale · 3 cariche','Impatto in Ira, Attacco Irruento · 1–12 PF','Arma Sacra, Stoicità e due Punizioni · 2 slot'],
    gen:['Colpa e frusta su un nemico con sangue','Nihil e Paradosso Primordiale','Pugno irruento su un nemico non provocato','Spadone con Rinuncia alle Armi']
  };
  const labels={danni:'Un turno a confronto',difesa:'Resistere agli attacchi',cariche:'Generare le cariche',aiuto:'Proteggere il gruppo'};
  const caKeys=Object.keys(data.byCA);
  all('.armor').forEach(el=>{
    caKeys.forEach(n=>el.add(new Option(n,n,n==='15',n==='15')));
  });
  // Generatore di tabelle HTML.
  const statTable=(heads,rows,description)=>'<table aria-label="'+description+'"><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map((r,i)=>'<tr><th scope="row" class="'+(keys[i]||'')+'">'+r[0]+'</th>'+r.slice(1).map(z=>'<td>'+z+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  // Disegna barre: values sono i numeri, max è la scala, labels i valori mostrati.
  function bars(node,values,legends,max,labels,under=[]){
    node.innerHTML=values.map((v,i)=>'<div class="barrow '+keys[i]+'"><span class="thumb" aria-hidden="true"></span><span class="who"><b>'+heroes[i]+'</b><small>'+legends[i]+'</small></span><span class="groove" aria-hidden="true"><span style="width:'+Math.min(100,v*100/max)+'%"></span></span><span class="readout">'+labels[i]+(under.length?'<small>'+under[i]+'</small>':'')+'</span></div>').join('');
  }
  // Confronto danni: seleziona CA e scenario, mostra media e percentili.
  function attack(){
    const mode=$('setup').value, ca=$('armor').value, rows=data.byCA[ca][mode], values=rows.map(r=>r[0]), base=mode==='ordinary';
    bars($('attackChart'),values,info[mode],base?30:60,values.map(v=>fmt(v)));
    $('attackLesson').innerHTML=base?
      '<b>A quali condizioni?</b> Kaelen spende subito la carica generata su un nemico con sangue. Noyrhil usa anche l’azione bonus. Knuth ha già attivato l’Ira e, attaccando in modo irruento, si espone al vantaggio nemico. Eleazar non ha Arma Sacra o Stoicità attive, conserva gli slot e ha l’azione bonus libera per proteggere o curare.':
      '<b>Quattro occasioni diverse.</b> Kaelen è al primo turno con cariche accumulate. Usa Eco su un attacco diverso dalla Freccia. Noyrhil si teletrasporta verso un solo nemico, senza altri bersagli vicini. Knuth è ferito e ha già provocato il bersaglio. Eleazar ha già attivato Arma Sacra e ottenuto Stoicità tramite Fardello; attacca con vantaggio e +12, usando Punizione Collerica e una Punizione Divina contro un nemico ordinario (due slot). Non è inclusa Benedizione, incompatibile con la concentrazione di Punizione Collerica.';
    $('percentiles').innerHTML=statTable(['Eroe','Mediana','9 su 10','Massimo','A vuoto'],rows.map((r,i)=>[heroes[i],r[1],r[2],r[3],percent(100*r[4])]),'Esiti di danno per turno')+'<p>«A vuoto» indica la probabilità di infliggere zero danni.'+(base?'':' Per Kaelen il d6 di Eco resta separato dal critico. Per Eleazar abbiamo contato una sola azione di attacco. La preparazione di Arma Sacra ha un costo di un’azione e Incanalare Divinità; la sua azione bonus è occupata da Punizione Collerica.')+'</p>';
  }
  // Probabilità di generare cariche alla CA scelta.
  function charges(){
    const r=data.byCA[$('regenCA').value];
    bars($('regenChart'),r.rg,info.gen,100,r.rg.map(x=>percent(x)),r.gen.map(x=>fmt(x[0])+' danni'));
  }
  // Sopravvivenza: seleziona numero di attacchi e bonus nemico.
  function defense(){
    const i=$('strikes').selectedIndex,b=String(Number($('atkBonus').value)), lines=data.health[b].map(x=>x[i]), vals=lines.slice(0,4);
    bars($('surviveChart'),vals,['39 PF · CA 17','36 PF · CA 16','48 PF · CA 17, senza Ira','39 PF · CA 18'],100,vals.map(x=>percent(x)));
    $('abilityDef').innerHTML=statTable(['Difesa attiva','Di base','Con difesa'],[
     ['Kaelen · base',percent(vals[0]),percent(lines[0])],
     ['Noyrhil · 3 Deviazioni',percent(vals[1]),percent(lines[4])],
     ['Knuth · Ira',percent(vals[2]),percent(lines[5])],
     ['Eleazar · Scudo della Fede',percent(vals[3]),percent(lines[7])]
    ],'Variazione della probabilità di restare in piedi')+
    '<p>Noyrhil evita i primi tre colpi a segno con una carica per reazione e non ne genera altre. Se Knuth usa anche Attacco Irruento, la sua probabilità di restare in piedi diventa <b>'+percent(lines[6])+'</b>. L’avversario ha vantaggio contro di lui.</p>';
  }
  // Collega i controlli alle funzioni di aggiornamento.
  const listen=(id,event,handler)=>$(id).addEventListener(event,handler);
  ['armor','regenCA'].forEach(id=>listen(id,'change',()=>{
   $('armor').value=$('regenCA').value=$(id).value;attack();charges();
  }));
  listen('setup','change',attack);
  ['strikes','atkBonus'].forEach(id=>listen(id,'change',defense));
  
  // Cambia la scheda visibile del confronto.
  function pane(t){
    all('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.tab===t)));
    all('[data-panel]').forEach(x=>x.hidden=x.dataset.panel!==t);
    $('compareTitle').textContent=labels[t];
    if($('confronto').getBoundingClientRect().top<$('top').offsetHeight-24) $('confronto').scrollIntoView({block:'start'});
  }
  all('[data-tab]').forEach(button=>button.addEventListener('click',()=>pane(button.dataset.tab)));
  attack();charges();defense();


})();
