/* Navigazione home. I link dei personaggi aprono file HTML separati. */
(()=>{
 const home = document.getElementById('nav-home');
 const balance = document.getElementById('nav-balance');
 function active(){
   const hash=location.hash.slice(1);
   const names=['kaelen','noyrhil','knuth','eleazar'];
   const pg=names.find(n=>hash===n||hash.startsWith(n+'-'));
   if(pg){
     location.replace(''+pg+'.html'+(hash===pg?'':'#'+hash));
     return;
   }
   if(['bilanciamento','confronto','metodo'].includes(hash)){
     home.removeAttribute('aria-current');
     balance.setAttribute('aria-current','location');
   }else{
     balance.removeAttribute('aria-current');
     home.setAttribute('aria-current','page');
   }
 }
 window.addEventListener('hashchange',active);
 active();
})();
