(function(){
var R=document.getElementById('isn-scenes');if(!R||R.dataset.ok)return;R.dataset.ok=1;
var IMG=R.hasAttribute('data-img')?R.getAttribute('data-img'):'https://cdn.jsdelivr.net/gh/hvip57-design/isnup-media@main/';
var C={all:['كل المنتجات','/-/c1023813828'],chargers:['شواحن','/-/c1687904541'],power:['باور بانك','/-/c1244142347'],audio:['سماعات','/-/c1964899880'],watch:['ساعات','/-/c703732896'],car:['ملحقات السيارة','/-/c1580026961'],carch:['شواحن السيارة','/-/c2105484616'],cable:['كيابل','/-/c1801727831'],other:['منتجات أخرى','/-/c562865126']};
var I={phone:'<path d="M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5z"/><path d="M11 18.5h2"/>',car:'<path d="M5 16.5V12l1.8-4.6A2 2 0 0 1 8.7 6h6.6a2 2 0 0 1 1.9 1.4L19 12v4.5"/><path d="M4 12h16v4.5H4z"/><circle cx="7.5" cy="14.3" r=".6"/><circle cx="16.5" cy="14.3" r=".6"/><path d="M6 16.5V19M18 16.5V19"/>',home:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',travel:'<path d="M3 13.5 21 8l-1-2.5-6 1.5L8 3 6.5 3.8l3.4 4.6-4.2 1.1L3.6 8 2.5 8.6l1.6 3.3z"/><path d="M3 20h18"/>'};
var S=[
{k:'phone',t:'جوالك',ey:'لجوالك وسطح مكتبك',h:'جوالك… دايم مشحون',p:'شاحن سريع بتقنية GaN، كيبل مضفّر يتحمّل، وسماعات ترافقك طول يومك.',chips:['chargers','cable','audio'],hs:[[32,38,'شواحن جدارية','chargers'],[22,74,'كيابل مضفّرة','cable'],[63,66,'سماعات لاسلكية','audio']]},
{k:'car',t:'سيارتك',ey:'لسيارتك ومشاويرك',h:'سيارتك… جاهزة للطريق',p:'حامل جوال مغناطيسي ثابت، وشواحن سيارة بكيابل قابلة للسحب وشحن سريع.',chips:['car','carch','cable'],hs:[[26,47,'حامل جوال مغناطيسي','car'],[44,57,'شاحن بكيابل قابلة للسحب','carch'],[35,77,'شاحن سيارة سريع','carch']]},
{k:'home',t:'بيتك',ey:'لبيتك وراحتك',h:'بيتك… أذكى وأريح',p:'ساعتك الذكية على شاحنها، وأجهزة ذكية تخلّي يومك أسهل.',chips:['watch','other','chargers'],hs:[[22,71,'ساعات ذكية','watch'],[38,57,'منتجات ذكية','other']]},
{k:'travel',t:'سفرك',ey:'لسفرك ورحلاتك',h:'سفرك… بدون هم الشحن',p:'باور بانك يكفيك الرحلة كلها، وسماعات مفتوحة تسمع فيها كل اللي حولك.',chips:['power','audio','cable'],hs:[[21,82,'باور بانك','power'],[19,56,'سماعات رياضية مفتوحة','audio'],[44,90,'كيابل','cable']]}
];
var arrow='<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M15 6l-6 6 6 6"/></svg>';
var tabs=R.querySelector('.tabs'),stage=R.querySelector('.stage'),th='',sh='';
S.forEach(function(s,i){
 th+='<button class="tab'+(i?'':' on')+'" role="tab" data-i="'+i+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+I[s.k]+'</svg>'+s.t+'<span class="bar"><i></i></span></button>';
 var hs=s.hs.map(function(h){var c=C[h[3]];return '<div class="hs" style="--x:'+h[0]+';--y:'+h[1]+'"><button class="dot" aria-label="'+h[2]+'"></button><a class="tip" href="'+c[1]+'"><span><b>'+h[2]+'</b><small>تسوّق '+c[0]+'</small></span><span class="go">'+arrow+'</span></a></div>'}).join('');
 var ch=s.chips.map(function(k){return '<a href="'+C[k][1]+'">'+C[k][0]+' '+arrow+'</a>'}).join('');
 sh+='<div class="sc'+(i?'':' on')+'" role="tabpanel"><div class="pic"><img src="'+IMG+'shop-scene-'+s.k+'.webp" alt="'+s.h+'" loading="'+(i?'lazy':'eager')+'" width="2400" height="1340">'+hs+'</div><div class="card"><div class="k">'+s.ey+'</div><h3>'+s.h+'</h3><p>'+s.p+'</p><div class="chips">'+ch+'</div></div></div>';
});
tabs.innerHTML=th;stage.innerHTML=sh;
var T=[].slice.call(tabs.children),P=[].slice.call(stage.children),cur=0,DUR=6500,t0=0,auto=true,raf;
function show(i){cur=i;T.forEach(function(b,j){b.classList.toggle('on',j==i);b.setAttribute('aria-selected',j==i);b.querySelector('i').style.width=j<i&&auto?'0':'0'});P.forEach(function(p,j){p.classList.toggle('on',j==i)});R.querySelectorAll('.hs.open').forEach(function(h){h.classList.remove('open')});t0=performance.now()}
function tick(n){if(!auto)return;var f=Math.min(1,(n-t0)/DUR);var b=T[cur].querySelector('i');b.style.width=(f*100)+'%';if(f>=1)show((cur+1)%S.length);raf=requestAnimationFrame(tick)}
function stop(){auto=false;cancelAnimationFrame(raf);T.forEach(function(b){b.querySelector('i').style.width='0'})}
T.forEach(function(b,i){b.addEventListener('click',function(){stop();show(i);b.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})})});
R.addEventListener('click',function(e){var d=e.target.closest('.dot');if(d){stop();var h=d.parentNode,o=h.classList.contains('open');R.querySelectorAll('.hs.open').forEach(function(x){x.classList.remove('open')});if(!o)h.classList.add('open')}else if(!e.target.closest('.tip')){R.querySelectorAll('.hs.open').forEach(function(x){x.classList.remove('open')})}});
stage.addEventListener('mouseenter',function(){if(auto){stop()}});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&auto){t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}else cancelAnimationFrame(raf)})},{threshold:.35}):null;
if(io)io.observe(stage);else raf=requestAnimationFrame(tick);
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)stop();
})();
