console.log('BPR103 Ödev 1 | Oktay Kılıç | 260053033');
function ustGuncelle(){let a=document.querySelector('nav a[href="menu.html"]');let sepet=oku('kilicSepet',{});let n=Object.values(sepet).reduce((t,v)=>t+Number(v),0);a.textContent='Menü ('+n+')';}
let nav=document.querySelector('nav');let mobil=document.getElementById('sayfalar');mobil.onclick=function(){mobil.setAttribute('aria-expanded',nav.classList.toggle('acik'));};
for(let a of nav.querySelectorAll('a')){if(a.getAttribute('href')===(location.pathname.split('/').pop()||'index.html')){a.classList.add('aktif');a.setAttribute('aria-current','page');}}
if(oku('tema','acik')==='koyu') document.body.classList.add('koyu');
document.getElementById('tema').onclick=function(){document.body.classList.toggle('koyu');kaydet('tema',document.body.classList.contains('koyu')?'koyu':'acik');};
function temaYaz(){document.getElementById('tema').textContent=document.body.classList.contains('koyu')?'Açık tema':'Koyu tema';}document.getElementById('tema').addEventListener('click',temaYaz);temaYaz();ustGuncelle();