'use strict';
const routes={
 wireless:{label:'Wireless ReduX',steps:['connect','network','library','reflex','tuning','precision','quadslot','gaming','ocs-install','ocs-import','ocs-edit','ocs-reflex','ocs-precision','ocs-stick-response','ocs-stick-deadzones','ocs-stick-limits','ocs-triggers','ocs-save','ocs-sync','ocs-test','ocs-settings','ocs-update','ocs-exit','help','updates']},
 wired:{label:'Wired ReduX',steps:['wired-connect','ocs-install','ocs-import','ocs-edit','ocs-reflex','ocs-precision','ocs-stick-response','ocs-stick-deadzones','ocs-stick-limits','ocs-triggers','ocs-save','ocs-sync','ocs-test','ocs-settings','ocs-update','ocs-exit','help']},
 ocs:{label:'Controller Studio',steps:['ocs-install','ocs-import','ocs-edit','ocs-reflex','ocs-precision','ocs-stick-response','ocs-stick-deadzones','ocs-stick-limits','ocs-triggers','ocs-save','ocs-sync','ocs-test','ocs-settings','ocs-update','ocs-exit','help']}
};
const $=id=>document.getElementById(id);
const lessons=Array.from(document.querySelectorAll('.lesson'));
let mode=null,index=0;
function go(m,id){location.hash=m+'/'+id}
function render(focus=false){
 const raw=location.hash.slice(1);
 let [m,id]=raw.split('/');
 if(!id&&raw!=='choose'){id=raw;m=Object.keys(routes).find(key=>routes[key].steps.includes(id))||'';}
 const route=Object.hasOwn(routes,m)?routes[m]:null;
 const i=route?route.steps.indexOf(id):-1;
 const active=i>=0;
 mode=active?m:null;index=active?i:0;
 $('choose').hidden=active;
 $('controls').hidden=!active;$('pager').hidden=!active;
 document.querySelectorAll('[data-wireless-only]').forEach(el=>el.hidden=active&&m!=='wireless');
 document.querySelectorAll('[data-guide-modes]').forEach(el=>el.hidden=active&&!el.dataset.guideModes.split(' ').includes(m));
 lessons.forEach(el=>{el.hidden=!active||el.id!==id;el.classList.remove('enter')});
 if(!active){if(focus)$('choose').scrollIntoView({block:'start'});return}
 const count=route.steps.length;
 $('mode-label').textContent=route.label;
 $('progress-text').textContent='Step '+(i+1)+' of '+count;
 $('progress').max=count;$('progress').value=i+1;
 $('position').textContent=(i+1)+' / '+count;
 $('jump').replaceChildren(...route.steps.map((key,n)=>new Option((n+1)+'. '+$(key).dataset.title,key)));
 $('jump').value=id;
 $('prev').disabled=i===0;
 $('next').textContent=i===count-1?'Finish ✓':'Next →';
 const el=$(id);el.classList.add('enter');
 el.querySelectorAll('img').forEach(img=>{if(!img.closest('[hidden],details:not([open])'))img.loading='eager'});
 if(focus){el.querySelector('h2').focus({preventScroll:true});$('controls').scrollIntoView({block:'start',behavior:'instant'})}
}
$('jump').addEventListener('change',()=>{if(mode)go(mode,$('jump').value)});
$('prev').addEventListener('click',()=>{if(mode&&index>0)go(mode,routes[mode].steps[index-1])});
$('next').addEventListener('click',()=>{if(!mode)return;const next=routes[mode].steps[index+1];if(next)go(mode,next);else location.hash='choose'});
document.querySelectorAll('[data-start]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();const m=a.dataset.start;go(m,routes[m].steps[0])}));
document.querySelectorAll('[data-route]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();location.hash=a.dataset.route}));
window.addEventListener('hashchange',()=>render(true));
render();
