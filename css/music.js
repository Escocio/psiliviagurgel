/* Música ambiente: sempre começa pausada; só toca por ação do visitante. */
(function(){
const box=document.getElementById('bgm'),btn=document.getElementById('bgm-btn'),a=document.getElementById('bgm-audio'),
 range=document.getElementById('bgm-range'),vb=document.getElementById('bgm-vol'),tip=document.getElementById('bgm-tip');
if(!box||!a)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let vol=.35,fade=null,tt=null,closeT=null;
try{const s=parseFloat(localStorage.getItem('bgm-vol'));if(s>=0&&s<=1)vol=s}catch(e){}
a.volume=0;a.volume=.5;if(Math.abs(a.volume-.5)>.01)box.classList.add('novol'); /* iOS ignora volume por script */
a.volume=0;
function paint(){range.value=Math.round(vol*100);range.style.setProperty('--v',range.value+'%')}
paint();
function say(t){tip.textContent=t;tip.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>tip.classList.remove('show'),3200)}
function ramp(to,ms,done){cancelAnimationFrame(fade);const from=a.volume,t0=performance.now();
 if(reduce||box.classList.contains('novol')){a.volume=box.classList.contains('novol')?1:to;done&&done();return}
 (function step(n){const k=Math.min((n-t0)/ms,1),e=k*k*(3-2*k);a.volume=Math.max(0,Math.min(1,from+(to-from)*e));if(k<1)fade=requestAnimationFrame(step);else done&&done()})(t0)}
function setOn(on){box.classList.toggle('on',on);btn.setAttribute('aria-pressed',on);btn.setAttribute('aria-label',on?'Pausar música ambiente':'Ativar música ambiente');
 if(!on){box.classList.remove('open');vb.setAttribute('aria-expanded','false')}}
function err(){box.classList.add('err');setOn(false);say('Música indisponível no momento')}
a.addEventListener('error',err);
btn.addEventListener('click',()=>{
 if(box.classList.contains('err')){say('Música indisponível no momento');return}
 if(a.paused){const p=a.play();setOn(true);ramp(vol,1400);
  if(p&&p.catch)p.catch(()=>{setOn(false);say('Não foi possível iniciar o áudio')});
  if(matchMedia('(hover: none)').matches){box.classList.add('open');vb.setAttribute('aria-expanded','true');clearTimeout(closeT);closeT=setTimeout(()=>{box.classList.remove('open');vb.setAttribute('aria-expanded','false')},3500)}
 }else{setOn(false);ramp(0,900,()=>{if(!box.classList.contains('on'))a.pause()})}
});
vb.addEventListener('click',()=>{const o=box.classList.toggle('open');vb.setAttribute('aria-expanded',o);clearTimeout(closeT);if(o)closeT=setTimeout(()=>{box.classList.remove('open');vb.setAttribute('aria-expanded','false')},5000)});
range.addEventListener('input',()=>{vol=range.value/100;paint();cancelAnimationFrame(fade);if(!a.paused)a.volume=vol;try{localStorage.setItem('bgm-vol',vol)}catch(e){};clearTimeout(closeT)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')){box.classList.remove('open');vb.setAttribute('aria-expanded','false');vb.focus()}});
})();
