/* Makieta POL-SERWIS - wspólne: wyszukiwarka po numerze/EAN/nazwie, konto z "Zamów ponownie", przełącznik netto/brutto */
(function(){
  var W=window.WSZYSTKIE||{};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  window.PS_ESC=esc;
  window.PS_LINK=function(nr){return nr==='552000'?'../produkt-v1/':'#makieta-produkt-'+nr};
  var inp=document.getElementById("szukajNr"), wyn=document.getElementById("szukajWyn"), lupa=document.querySelector(".lupa"), pas=document.querySelector(".szukaj-pasek");
  if(lupa&&pas){lupa.addEventListener("click",function(){pas.classList.toggle("otwarte");if(pas.classList.contains("otwarte"))inp.focus()})}
  if(inp){
    inp.addEventListener('input',function(){
      var q=inp.value.trim().toLowerCase().replace(/\s+/g,' ');
      if(q.length<2){wyn.style.display='none';return}
      var cyfry=/^\d+$/.test(q), t=[];
      Object.keys(W).forEach(function(n){var p=W[n];
        if(cyfry){ if(n.indexOf(q)===0) t.push([0,n]); else if((p[1]||'').indexOf(q)>-1) t.push([1,n]); }
        else { var nm=p[0].toLowerCase(), sl=q.split(' '), ok=sl.every(function(s){return nm.indexOf(s)>-1||(p[2]||'').toLowerCase()===s});
          if(ok) t.push([2,n]); }
      });
      t.sort(function(a,b){return a[0]-b[0]}); var ile=t.length; t=t.slice(0,8);
      wyn.innerHTML=t.length?t.map(function(x){var n=x[1],p=W[n];return '<a href="'+PS_LINK(n)+'"><b>'+n+'</b> '+esc(p[0].replace(/\s\d{4,7}$/,''))+'<small>'+(x[0]===1?'EAN '+esc(p[1])+' - ':'')+(p[2]?'system '+esc(p[2]):'')+'</small></a>'}).join('')+(ile>8?'<div class="brak-wyn">... i '+(ile-8)+' więcej - Enter pokaże wszystkie</div>':'')
        :'<div class="brak-wyn">Nie ma takiego numeru w sklepie. Zadzwoń: 881 770 474.</div>';
      wyn.style.display='block';
    });
    document.addEventListener('click',function(e){if(!e.target.closest('.szukaj-gl'))wyn.style.display='none'});
  }
  var k=document.querySelector('.konto');
  if(k){k.querySelector('button').addEventListener('click',function(e){e.stopPropagation();k.classList.toggle('otwarte')});
    document.addEventListener('click',function(e){if(!e.target.closest('.konto'))k.classList.remove('otwarte')});
    var z=k.querySelector('[data-ponow]'); if(z)z.addEventListener('click',function(){z.textContent='Dodano 2 pozycje do koszyka (makieta)';z.disabled=true});}
  document.querySelectorAll('.przelacznik button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.przelacznik button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    var c=b.getAttribute('data-c');document.querySelectorAll('.typ-ceny').forEach(function(s){s.textContent=c})})});
})();
/* rozwijane menu Produkty (komputer: najechanie, dotyk: kliknięcie) i menu na telefonie (burger) */
(function(){
  var h=document.querySelector('header'),p=document.querySelector('.menu-produkty'),m=document.getElementById('mega'),b=document.querySelector('.burger');
  if(!h)return;var t;
  function otw(){clearTimeout(t);h.classList.add('mega-otw');if(p)p.setAttribute('aria-expanded','true')}
  function zam(){t=setTimeout(function(){h.classList.remove('mega-otw');if(p)p.setAttribute('aria-expanded','false')},180)}
  if(p&&m){
    [p,m].forEach(function(el){el.addEventListener('mouseenter',otw);el.addEventListener('mouseleave',zam)});
    p.addEventListener('click',function(e){if(window.matchMedia('(hover: none)').matches){e.preventDefault();h.classList.contains('mega-otw')?zam():otw()}});
    p.addEventListener('focus',otw);
    m.addEventListener('focusout',function(e){if(!m.contains(e.relatedTarget))zam()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){h.classList.remove('mega-otw','tel-otw')}});
  }
  if(b)b.addEventListener('click',function(){var o=h.classList.toggle('tel-otw');b.setAttribute('aria-expanded',o?'true':'false')});
})();
