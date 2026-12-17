'use strict';
const c=window.INVITATION;
const text=(id,value)=>{document.getElementById(id).textContent=value;};
let language='en';
function render(){document.documentElement.lang=language;for(const el of document.querySelectorAll('[data-en]')){el.textContent=el.dataset[language];el.lang=language;}text('groom',language==='en'?c.groom:c.groomTelugu);text('bride',language==='en'?c.bride:c.brideTelugu);text('groomNickname','('+ (language==='en'?c.groomNickname:c.groomNicknameTelugu) +')');text('groomParents',language==='en'?c.groomParents:c.groomParentsTelugu);text('brideParents',language==='en'?c.brideParents:c.brideParentsTelugu);text('year',c.year);text('pellikodukuDate',language==='en'?c.pellikodukuDay+' December '+c.year+' · '+c.pellikodukuTime:c.pellikodukuDay+' డిసెంబర్ '+c.year+' · ఉదయం 8:15');text('haldiDate',language==='en'?c.haldiDay+' December '+c.year+' · '+c.haldiTime:c.haldiDay+' డిసెంబర్ '+c.year+' · సాయంత్రం 6:00');text('lunchDate',language==='en'?c.lunchDay+' December '+c.year+' · '+c.lunchTime:c.lunchDay+' డిసెంబర్ '+c.year+' · ఉదయం 11:30');text('homeVenue',language==='en'?c.homeVenue:'మా స్వగృహం · చదలాడ గ్రామం');document.getElementById('homeMaps').href=c.homeMaps;text('weddingDate',language==='en'?'18 December '+c.year+' · 8:04 PM IST':'18 డిసెంబర్ '+c.year+' · రాత్రి 8:04');text('venueName',language==='en'?c.venue:c.venueTelugu);text('address',language==='en'?c.address:c.addressTelugu);document.getElementById('maps').href=c.maps;for(const [id,lang] of [['english','en'],['telugu','te']])document.getElementById(id).setAttribute('aria-pressed',String(language===lang));}
for(const [id,lang] of [['english','en'],['telugu','te']])document.getElementById(id).addEventListener('click',()=>{language=lang;render();countdown();});
render();
document.body.style.overflow='hidden';
document.getElementById('open').addEventListener('click',()=>{clearTimeout(autoOpenTimer);document.getElementById('open').disabled=true;document.getElementById('curtain').classList.add('opened');document.body.classList.add('invitation-open');document.body.style.overflow='';document.getElementById('invitation').inert=false;document.getElementById('invitation').focus({preventScroll:true});setTimeout(()=>document.getElementById('curtain').hidden=true,1800);});
function countdown(){const diff=Math.max(0,new Date(c.weddingISO).getTime()-Date.now());const box=document.getElementById('countdown');box.replaceChildren();const units=language==='en'?['Days','Hours','Minutes','Seconds']:['రోజులు','గంటలు','నిమిషాలు','సెకన్లు'];const values=[Math.floor(diff/86400000),Math.floor(diff/3600000)%24,Math.floor(diff/60000)%60,Math.floor(diff/1000)%60];values.forEach((v,i)=>{const el=document.createElement('div'),n=document.createElement('strong'),label=document.createElement('small');n.textContent=String(v).padStart(2,'0');label.textContent=units[i];el.append(n,label);box.append(el);});}countdown();setInterval(countdown,1000);

for(const id of ['couplePhoto','groomPhoto','bridePhoto']){const img=document.getElementById(id);if(c[id])img.src=c[id];else img.hidden=true;}

const dialog=document.getElementById('photoDialog');
for(const [i,src] of (c.gallery||[]).entries()){
 const button=document.createElement('button');button.className='gallery-photo';button.setAttribute('aria-label','View couple photograph '+(i+1));
 const img=document.createElement('img');img.src=src;img.alt='Prasad and Pujitha at their engagement — moment '+(i+1);img.loading='lazy';img.decoding='async';img.width=1024;img.height=1536;button.append(img);
 button.addEventListener('click',()=>{const large=document.getElementById('largePhoto');large.src=src;large.alt=img.alt;dialog.showModal();});document.getElementById('gallery').append(button);
}
document.getElementById('closePhoto').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});

// Decorative motion stays optional and respects the device preference.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let manuallyPaused=false;
const motionButton=document.getElementById('motion');
function syncMotion(){const paused=manuallyPaused||motionPreference.matches;document.body.classList.toggle('motion-paused',paused);motionButton.textContent=language==='te'?(paused?'అలంకరణ కదలికలు ఆఫ్':'కదలికలు ఆపు'):(paused?'Effects off':'Pause effects');motionButton.setAttribute('aria-pressed',String(paused));motionButton.title=language==='te'?'అలంకరణ కదలికలను ఆపండి లేదా ప్రారంభించండి':motionPreference.matches?'Reduced motion is enabled on your device':'Pause or resume decorative animations';}
motionButton.addEventListener('click',()=>{manuallyPaused=!manuallyPaused;syncMotion();});
motionPreference.addEventListener('change',syncMotion);syncMotion();
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('page-hidden',document.hidden));
// A light rose-petal shower uses only transform/opacity animations on phones.
for(let i=0;i<44;i++){
 const petal=document.createElement('span');petal.className='petal rose-petal'+(i%7===0?' ivory-blossom':i%3===0?' pink-petal':'');
 petal.style.setProperty('--x',((i*37+9)%100)+'%');
 petal.style.setProperty('--delay',(-i*.67)+'s');
 petal.style.setProperty('--duration',(10+(i%6)*1.8)+'s');
 petal.style.setProperty('--drift',(i%2===0?75+i%4*12:-65-i%4*10)+'px');
 petal.style.setProperty('--petal-size',(9+i%5*2)+'px');
 petal.style.setProperty('--petal-turn',(i%2===0?380:-330)+'deg');
 document.getElementById('petals').append(petal);
}
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target);}}, {threshold:.08});document.querySelectorAll('.panel,.couple-photo,.countdown-section,.moments,.closing').forEach(el=>{el.classList.add('reveal');revealObserver.observe(el);});}

// Frame-based scrolling avoids smooth-scroll restarts and subpixel rounding on phones.
const autoScrollButton=document.getElementById('autoScroll');
let scrollRunning=false,scrollFrame=0,lastScrollTime=0,scrollPosition=0,scrollStartTimer=0;
function stopAutoScroll(){clearTimeout(scrollStartTimer);scrollRunning=false;cancelAnimationFrame(scrollFrame);document.documentElement.classList.remove('auto-scrolling');autoScrollButton.setAttribute('aria-pressed','false');autoScrollButton.textContent=language==='te'?'ఆటో స్క్రోల్':'Auto scroll';}
function scrollStep(now){
 if(!scrollRunning)return;
 const maxScroll=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 if(lastScrollTime){scrollPosition=Math.min(maxScroll,scrollPosition+Math.min(now-lastScrollTime,64)*(c.scrollSpeed??66)/1000);window.scrollTo({top:scrollPosition,left:0,behavior:'instant'});}
 lastScrollTime=now;
 if(scrollPosition>=maxScroll){stopAutoScroll();return;}
 scrollFrame=requestAnimationFrame(scrollStep);
}
function startAutoScroll(){
 clearTimeout(scrollStartTimer);cancelAnimationFrame(scrollFrame);
 if(document.hidden||dialog.open)return;
 scrollRunning=true;lastScrollTime=0;scrollPosition=window.scrollY;
 document.documentElement.classList.add('auto-scrolling');
 autoScrollButton.setAttribute('aria-pressed','true');autoScrollButton.textContent=language==='te'?'స్క్రోల్ ఆపు':'Pause scroll';
 scrollFrame=requestAnimationFrame(scrollStep);
}
autoScrollButton.addEventListener('click',()=>{if(scrollRunning)stopAutoScroll();else startAutoScroll();});
document.getElementById('open').addEventListener('click',()=>{
 window.scrollTo({top:0,left:0,behavior:'instant'});
 autoScrollButton.hidden=false;
 scrollStartTimer=setTimeout(()=>{if(!motionPreference.matches)startAutoScroll();},1800);
});
// Swiping pauses the page. A tap on the music control does not interrupt scrolling.
for(const event of ['wheel','touchmove'])window.addEventListener(event,stopAutoScroll,{passive:true});
window.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.target.closest('button,a'))stopAutoScroll();},{passive:true});
window.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape',' '].includes(e.key))stopAutoScroll();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAutoScroll();});
motionPreference.addEventListener('change',stopAutoScroll);
for(const id of ['english','telugu','motion'])document.getElementById(id).addEventListener('click',stopAutoScroll);
document.getElementById('gallery').addEventListener('click',stopAutoScroll);

// Opening always requests audible playback; browsers may require a real tap.
const backgroundMusic=document.getElementById('backgroundMusic');
const musicToggle=document.getElementById('musicToggle');
let musicNeedsTap=false;
function syncMusic(){
 const playing=!backgroundMusic.paused;
 musicToggle.setAttribute('aria-pressed',String(playing));
 musicToggle.classList.toggle('needs-tap',musicNeedsTap&&!playing);
 musicToggle.textContent=language==='te'?(playing?'సంగీతం ఆపు':musicNeedsTap?'సంగీతం కోసం తాకండి':'సంగీతం వినండి'):(playing?'Music on · Mute':musicNeedsTap?'♫ Tap for music':'Play music');
 musicToggle.setAttribute('aria-label',language==='te'?(playing?'సంగీతం ఆపు':'సంగీతం కోసం తాకండి'):(playing?'Mute background music':'Tap to play background music'));
}
async function playMusic(){
 try{await backgroundMusic.play();musicNeedsTap=false;syncMusic();}
 catch(error){musicNeedsTap=error.name==='NotAllowedError';syncMusic();}
}
if(c.audio?.src){
 backgroundMusic.preload='none';
 backgroundMusic.src=c.audio.src;
 backgroundMusic.volume=c.audio.volume??0.35;
 backgroundMusic.title=c.audio.title||'Background music';
 document.getElementById('open').addEventListener('click',()=>{musicToggle.hidden=false;playMusic();});
 musicToggle.addEventListener('click',()=>{
  musicNeedsTap=false;
  if(backgroundMusic.paused)playMusic();else backgroundMusic.pause();
 });
 // Retry inside the next real gesture after an automatic opening was blocked.
 // Exclude the music control so a successful retry cannot immediately mute it.
 for(const event of ['click','touchend','keydown'])document.addEventListener(event,e=>{
  if(!musicNeedsTap||e.target.closest?.('#musicToggle'))return;
  if(event==='keydown'&&!['Enter',' '].includes(e.key))return;
  playMusic();
 },{capture:true,passive:true});
 for(const event of ['play','pause'])backgroundMusic.addEventListener(event,()=>{if(event==='play')musicNeedsTap=false;syncMusic();});
 backgroundMusic.addEventListener('error',()=>{musicNeedsTap=false;musicToggle.classList.remove('needs-tap');musicToggle.textContent=language==='te'?'సంగీతం అందుబాటులో లేదు':'Music unavailable';musicToggle.setAttribute('aria-pressed','false');});
 for(const id of ['english','telugu'])document.getElementById(id).addEventListener('click',syncMusic);
 syncMusic();
}

// Native new-tab links keep the invitation open while Maps handles the destination.
for(const id of ['maps','homeMaps'])document.getElementById(id).addEventListener('click',()=>{stopAutoScroll();backgroundMusic.pause();});

// A real opening tap enables audible playback on mobile browsers.

const autoOpenTimer=setTimeout(()=>document.getElementById('open').click(),c.autoOpenDelay??6000);

function translateAccessibility(){
 const te=language==='te';
 syncMotion();
 document.title=te?'ప్రసాద్ ♡ పూజిత · వివాహ ఆహ్వానం':'Prasad ♡ Pujitha · Wedding Invitation';
 document.querySelector('.scroll').setAttribute('aria-label',te?'వివాహ వివరాలు చూడండి':'View wedding details');
 document.getElementById('photoDialog').setAttribute('aria-label',te?'నిశ్చితార్థ చిత్రం':'Engagement photograph');
 document.getElementById('closePhoto').setAttribute('aria-label',te?'ఫోటో మూసివేయండి':'Close photograph');
 for(const [i,button] of Array.from(document.querySelectorAll('.gallery-photo')).entries()){
  button.setAttribute('aria-label',te?'జంట ఫోటో '+(i+1)+' చూడండి':'View couple photograph '+(i+1));
  button.querySelector('img').alt=te?'ప్రసాద్ మరియు పూజిత నిశ్చితార్థం — క్షణం '+(i+1):'Prasad and Pujitha at their engagement — moment '+(i+1);
 }
}
for(const id of ['english','telugu'])document.getElementById(id).addEventListener('click',translateAccessibility);
translateAccessibility();
