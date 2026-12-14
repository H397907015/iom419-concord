
(function(){
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
  var sections = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  function onScroll(){
    var pos = window.scrollY + 140;
    var active = 0;
    sections.forEach(function(s,i){ if(s && s.offsetTop <= pos) active = i; });
    links.forEach(function(a,i){ a.classList.toggle('active', i === active); });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();

(function(){
  var progress=document.getElementById('progress');
  var toTop=document.getElementById('toTop');
  function scrollY(){return window.scrollY||document.documentElement.scrollTop||0;}
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    var p=max>0? (scrollY()/max*100):0;
    if(progress) progress.style.width=p+'%';
    if(toTop) toTop.classList.toggle('show',scrollY()>600);
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  if(toTop) toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var verdict=document.getElementById('verdict');
  var data={"A": "~US$40m at risk for a ~16% chance of a US$250m outcome.", "B": "~US$80m for ~32%; more time, same fit problem.", "C": "~US$5m buys the evidence before the launch spend."};
  var cards=Array.prototype.slice.call(document.querySelectorAll('.option[data-option]'));
  cards.forEach(function(card){
    function pick(){
      var k=card.getAttribute('data-option');
      cards.forEach(function(c){
        var on=c===card;
        c.classList.toggle('selected',on);
        c.setAttribute('aria-pressed',on?'true':'false');
      });
      if(verdict){
        verdict.querySelector('.verdict-k').textContent='Selected: '+k;
        verdict.querySelector('p').textContent=data[k]||'';
      }
    }
    card.addEventListener('click',pick);
    card.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();}
    });
  });
  var detail=document.getElementById('riskDetail');
  document.querySelectorAll('.rm-marker').forEach(function(m){
    m.addEventListener('click',function(){
      var id=m.getAttribute('data-risk');
      var row=document.querySelector('tr[data-risk="'+id+'"]');
      document.querySelectorAll('tr.rm-row-active').forEach(function(r){r.classList.remove('rm-row-active');});
      if(row){row.classList.add('rm-row-active'); row.scrollIntoView({behavior:'smooth',block:'center'});}
      if(detail&&row){detail.textContent=row.cells[0].textContent+' — L×I '+row.cells[3].textContent+'.';}
    });
  });
  var lb=document.getElementById('lightbox'), lbImg=document.getElementById('lbImg');
  document.querySelectorAll('.zoomable').forEach(function(img){
    img.addEventListener('click',function(){
      if(!lb||!lbImg) return;
      lbImg.src=img.getAttribute('data-full')||img.src;
      lbImg.alt=img.alt||'';
      lb.hidden=false;
    });
  });
  if(lb){
    lb.addEventListener('click',function(e){
      if(e.target===lb||e.target.classList.contains('lb-close')) lb.hidden=true;
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape') lb.hidden=true;});
  }
})();

