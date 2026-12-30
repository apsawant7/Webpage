// Shared by every page: visitor statistics, copy button and the year in the footer.
(function(){
  if(!window.gtag){ // the home page already loads this itself
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){dataLayer.push(arguments);};
    gtag('js',new Date()); gtag('config','G-FZZNMNXYVT');
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id=G-FZZNMNXYVT'; document.head.appendChild(s);
  }
  // Count clicks on the booking and email links, so you can see which pages bring in clients
  document.addEventListener('click',function(e){
    var a=e.target.closest('a'); if(!a) return;
    if(a.href.indexOf('calendly.com')>-1) gtag('event','book_call_click',{page:location.pathname});
    if(a.href.indexOf('mailto:')===0) gtag('event','email_click',{page:location.pathname});
  });
  // Phone menu: close it after a choice, a tap outside it, or the Escape key
  var menu=document.querySelector('.menu');
  if(menu){
    document.addEventListener('click',function(e){ if(menu.open&&(e.target.closest('.menu nav a')||!e.target.closest('.menu'))) menu.open=false; });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') menu.open=false; });
  }
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Copied';},function(){b.textContent=b.dataset.copy;});
    });
  });
  document.querySelectorAll('.now').forEach(function(y){y.textContent=new Date().getFullYear();});
})();
