/* Stack individuali. Persistono sul dispositivo quando localStorage è disponibile. */
(()=>{
 // [COUNTER] Solo Stack. Il browser mantiene 4 chiavi distinte, da 0 a 5.
 // Nessun aggiornamento automatico e nessun ripristino durante i riposi.
 document.querySelectorAll('.stack-panel').forEach(panel=>{
   const name=panel.dataset.stack,key='prymordia-v3-stack-'+name;
   const clamp=v=>Math.max(0,Math.min(5,Math.trunc(Number(v)||0)));
   let count=0;
   try{count=clamp(localStorage.getItem(key))}catch(e){}
   const gems=[...panel.querySelectorAll('.gem')],output=panel.querySelector('output');
   const minus=panel.querySelector('[data-delta="-1"]'),plus=panel.querySelector('[data-delta="1"]'),clear=panel.querySelector('.clear-stack');
   function paint(){
     output.value=count;
     gems.forEach((g,i)=>g.setAttribute('aria-pressed',String(i<count)));
     minus.disabled=count===0;plus.disabled=count===5;clear.disabled=count===0;
   }
   function set(n){
     count=clamp(n);paint();
     try{localStorage.setItem(key,String(count))}catch(e){}
   }
   minus.addEventListener('click',()=>set(count-1));
   plus.addEventListener('click',()=>set(count+1));
   clear.addEventListener('click',()=>set(0));
   // Click sul simbolo: imposta la quantità. Click sul simbolo già finale: rimuove 1.
   gems.forEach(g=>g.addEventListener('click',()=>{
     const n=Number(g.dataset.slot);set(n===count?n-1:n);
   }));
   paint();
 });
})();
