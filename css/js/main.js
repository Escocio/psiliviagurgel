// Configuração centralizada — preencha com os dados reais
const SITE={whatsapp:"https://linktr.ee/psi.liviagurgel"}; // troque por "https://wa.me/55DDDNUMERO" quando tiver o link direto do WhatsApp
document.querySelectorAll('[data-cta]').forEach(a=>{
  if(SITE.whatsapp){a.href=SITE.whatsapp;a.target="_blank";a.rel="noopener noreferrer"}
});
(function(){const h=document.querySelector('.hero h1');if(!h)return;h.innerHTML='Você <em>não</em> precisa estar no limite para procurar psicoterapia.';h.setAttribute('aria-label',h.textContent.trim());let i=0;
function walk(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');w.classList.add('wd');w.style.setProperty('--i',i++);w.textContent=t;f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})}
walk(h);h.classList.add('ready');const end=.4+(i-1)*.12+1;h.parentNode.style.setProperty('--ld',end+'s')})();
(function(){const hero=document.querySelector('.hero');if(!hero)return;const start=()=>{if(document.visibilityState!=='visible'){document.addEventListener('visibilitychange',start,{once:true});return}setTimeout(()=>hero.classList.add('go'),600)};if(document.readyState==='complete')start();else addEventListener('load',start)})();
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const g=[['.trust li',30],['.about .wrap>*',30],['.process .label',30],['.process h2',30],['.steps li',30],['.process .quote',30],['.card',20],['.faq-head',30],['.faq-item',20],['.ethic .wrap',30],['footer .wrap>div',30]];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
g.forEach(([s,y])=>document.querySelectorAll(s).forEach((el,i)=>{el.classList.add('rv');el.style.setProperty('--y',y+'px');el.style.setProperty('--d',(i*100)+'ms');io.observe(el)}))})();
(function(){const v=document.querySelector(".hero video");if(!v)return;v.muted=true;v.defaultMuted=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");
const go=()=>{if(v.paused){const r=v.play();if(r&&r.catch)r.catch(()=>{})}};
go();v.addEventListener("loadeddata",go);v.addEventListener("canplay",go);v.addEventListener("pause",()=>{if(document.visibilityState==="visible"&&!v.ended)setTimeout(go,300)});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")go()});
["touchstart","pointerdown","scroll","click","keydown"].forEach(e=>addEventListener(e,go,{once:true,passive:true}));})();
document.querySelectorAll('.faq-q').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';document.querySelectorAll('.faq-q').forEach(x=>{x.setAttribute('aria-expanded','false');document.getElementById(x.getAttribute('aria-controls')).classList.remove('open')});if(!o){b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).classList.add('open')}}));
const b=document.querySelector('.burger'),m=document.getElementById('menu');
function tog(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',()=>tog(!m.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){tog(false);b.focus()}});
m.addEventListener('click',e=>{if(e.target.closest('a'))tog(false)});
