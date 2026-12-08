'use strict';
const c=window.INVITATION;
const text=(id,value)=>{document.getElementById(id).textContent=value;};
let language='en';
function render(){document.documentElement.lang=language;for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset[language];text('groom',language==='en'?c.groom:c.groomTelugu);text('bride',language==='en'?c.bride:c.brideTelugu);text('groomParents',c.groomParents);text('brideParents',c.brideParents);text('year',c.year);text('haldiDate',language==='en'?c.haldiDay+' December '+c.year+' · '+c.haldiTime:c.haldiDay+' డిసెంబర్ '+c.year+' · సాయంత్రం 4:00');text('lunchDate',language==='en'?c.lunchDay+' December '+c.year+' · '+c.lunchTime:c.lunchDay+' డిసెంబర్ '+c.year+' · ఉదయం 11:30');text('homeVenue',language==='en'?c.homeVenue:'మా స్వగృహం · చదలాడ గ్రామం');document.getElementById('homeMaps').href=c.homeMaps;text('weddingDate',language==='en'?'18 December '+c.year+' · 8:04 PM IST':'18 డిసెంబర్ '+c.year+' · రాత్రి 8:04');text('venueName',c.venue);text('address',c.address);document.getElementById('maps').href=c.maps;for(const [id,lang] of [['english','en'],['telugu','te']])document.getElementById(id).setAttribute('aria-pressed',String(language===lang));}
for(const [id,lang] of [['english','en'],['telugu','te']])document.getElementById(id).addEventListener('click',()=>{language=lang;render();countdown();});
render();
document.body.style.overflow='hidden';
document.getElementById('open').addEventListener('click',()=>{document.getElementById('curtain').classList.add('opened');document.body.classList.add('invitation-open');document.body.style.overflow='';document.getElementById('invitation').inert=false;document.getElementById('invitation').focus({preventScroll:true});setTimeout(()=>document.getElementById('curtain').hidden=true,1800);});
function countdown(){const diff=Math.max(0,new Date(c.weddingISO).getTime()-Date.now());const box=document.getElementById('countdown');box.replaceChildren();const units=language==='en'?['Days','Hours','Minutes','Seconds']:['రోజులు','గంటలు','నిమిషాలు','సెకన్లు'];const values=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];values.forEach((v,i)=>{const el=document.createElement('div'),n=document.createElement('strong'),label=document.createElement('small');n.textContent=String(v).padStart(2,'0');label.textContent=units[i];el.append(n,label);box.append(el);});}countdown();setInterval(countdown,1000);

for(const id of ['couplePhoto','groomPhoto','bridePhoto']){const img=document.getElementById(id);if(c[id])img.src=c[id];else img.hidden=true;}

const dialog=document.getElementById('photoDialog');
for(const [i,src] of (c.gallery||[]).entries()){
 const button=document.createElement('button');button.className='gallery-photo';button.setAttribute('aria-label','View couple photograph '+(i+1));
 const img=document.createElement('img');img.src=src;img.alt='Prasad and Pujitha at their engagement — moment '+(i+1);img.loading='lazy';img.decoding='async';button.append(img);
 button.addEventListener('click',()=>{const large=document.getElementById('largePhoto');large.src=src;large.alt=img.alt;dialog.showModal();});document.getElementById('gallery').append(button);
}
document.getElementById('closePhoto').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

// Decorative motion stays optional and respects the device preference.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let manuallyPaused=false;
const motionButton=document.getElementById('motion');
function syncMotion(){const paused=manuallyPaused||motionPreference.matches;document.body.classList.toggle('motion-paused',paused);motionButton.textContent=paused?'Effects off':'Pause effects';motionButton.setAttribute('aria-pressed',String(paused));motionButton.title=motionPreference.matches?'Reduced motion is enabled on your device':'Pause or resume decorative animations';}
motionButton.addEventListener('click',()=>{manuallyPaused=!manuallyPaused;syncMotion();});
motionPreference.addEventListener('change',syncMotion);syncMotion();
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('page-hidden',document.hidden));
for(let i=0;i<12;i++){const petal=document.createElement('span');petal.className='petal';petal.style.setProperty('--x',((i*37)%100)+'%');petal.style.setProperty('--delay',(-i*2.3)+'s');petal.style.setProperty('--duration',(17+(i%5)*3)+'s');petal.style.setProperty('--drift',(i%2===0?70:-65)+'px');document.getElementById('petals').append(petal);}
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target);}}, {threshold:.08});document.querySelectorAll('.panel,.couple-photo,.countdown-section,.moments,.closing').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});}

// Optional reading aid; manual interaction always takes priority.
const autoScrollButton=document.getElementById('autoScroll');
let scrollRunning=false,scrollFrame=0,lastScrollTime=0;
function stopAutoScroll(){scrollRunning=false;cancelAnimationFrame(scrollFrame);autoScrollButton.setAttribute('aria-pressed','false');autoScrollButton.textContent=language==='te'?'ఆటో స్క్రోల్':'Auto scroll';}
function scrollStep(now){if(!scrollRunning)return;if(lastScrollTime){const distance=Math.min(now-lastScrollTime,50)*0.032;window.scrollBy(0,distance);}lastScrollTime=now;if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3){stopAutoScroll();return;}scrollFrame=requestAnimationFrame(scrollStep);}
autoScrollButton.addEventListener('click',()=>{if(scrollRunning){stopAutoScroll();return;}scrollRunning=true;lastScrollTime=0;autoScrollButton.setAttribute('aria-pressed','true');autoScrollButton.textContent=language==='te'?'స్క్రోల్ ఆపు':'Pause scroll';scrollFrame=requestAnimationFrame(scrollStep);});
document.getElementById('open').addEventListener('click',()=>{
 window.scrollTo({top:0,left:0,behavior:'instant'});
 setTimeout(()=>{
  window.scrollTo({top:0,left:0,behavior:'instant'});
  autoScrollButton.hidden=false;
  if(!scrollRunning)autoScrollButton.click();
 },1800);
});
for(const event of ['wheel','touchstart','pointerdown'])window.addEventListener(event,e=>{if(e.target!==autoScrollButton)stopAutoScroll();},{passive:true});
window.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape',' '].includes(e.key))stopAutoScroll();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAutoScroll();});
motionPreference.addEventListener('change',stopAutoScroll);
for(const id of ['english','telugu','motion'])document.getElementById(id).addEventListener('click',stopAutoScroll);
