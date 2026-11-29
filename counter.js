/* Gieger counter: 90s odometer digits, count kept on abacus.jasoncameron.dev */
(function(){
  var css='.gcount{display:inline-flex;gap:3px;background:#000;border:3px inset #888;padding:4px;vertical-align:middle}'+
    '.gcount b{display:inline-block;width:1.1em;text-align:center;font:bold 1.6rem/1.3 "Courier New",monospace;color:#39ff14;'+
    'background:linear-gradient(#111,#000 50%,#111);border:1px solid #333;text-shadow:0 0 6px #39ff14}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function show(el,n){var s=String(n);while(s.length<7)s='0'+s;
    el.innerHTML=s.split('').map(function(d){return '<b>'+d+'</b>'}).join('');}
  var els=document.querySelectorAll('.gcount');if(!els.length)return;
  els.forEach(function(el){show(el,'-------'.replace(/-/g,'0'))});
  fetch('https://abacus.jasoncameron.dev/hit/sagnikrg-homepage/visits')
    .then(function(r){return r.json()})
    .then(function(j){els.forEach(function(el){show(el,j.value)})})
    .catch(function(){});
})();
