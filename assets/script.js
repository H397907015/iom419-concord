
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
