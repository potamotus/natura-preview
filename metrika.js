/* Яндекс Метрика. Впишите номер счётчика в ID: до этого страница ничего не грузит и ничего не показывает. */
(function(){
var ID=0,K='nl-consent',v=null;if(!ID)return;
try{v=localStorage.getItem(K)}catch(e){}
function load(){
  window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};ym.l=+new Date;
  var s=document.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';document.head.appendChild(s);
  ym(ID,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href;
    var g=h.indexOf('tel:')==0?'phone':h.indexOf('mailto:')==0?'email':/nature-material\.ru/.test(h)?'shop':/yandex\.[a-z]+\/maps/.test(h)?'route':'';
    if(g)ym(ID,'reachGoal',g);
  },true);
}
if(v=='yes')return load();if(v=='no')return;
var b=document.createElement('div');
b.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:25;max-width:560px;margin:auto;padding:16px 20px;border-radius:16px;background:#fff;color:#1F1D1A;font-size:16px;line-height:1.35;letter-spacing:-.01em;box-shadow:0 8px 40px rgba(20,14,10,.18);display:flex;gap:16px;align-items:center';
b.innerHTML='<span style="flex:1">Можно посчитать посещение через cookie Яндекс Метрики?</span>';
[['Да','yes'],['Нет','no']].forEach(function(x){
  var q=document.createElement('button');q.textContent=x[0];
  q.style.cssText='font:inherit;font-weight:600;color:inherit;background:none;border:0;padding:12px 8px;cursor:pointer';
  q.onclick=function(){try{localStorage.setItem(K,x[1])}catch(e){}b.remove();if(x[1]=='yes')load()};b.appendChild(q)});
document.body.appendChild(b);
})();
