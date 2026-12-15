(function(){
  var h=document.getElementById('header');
  if(h){
    var onScroll=function(){h.classList.toggle('is-scrolled',window.scrollY>40)};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }

  var btn=document.getElementById('menuBtn'),gnb=document.getElementById('gnb');
  if(btn&&gnb){
    btn.addEventListener('click',function(){
      var o=gnb.classList.toggle('open');btn.setAttribute('aria-expanded',o);
    });
    gnb.addEventListener('click',function(e){if(e.target.tagName==='A'){gnb.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
  }

  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}
})();
