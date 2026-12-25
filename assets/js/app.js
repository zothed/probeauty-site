const loader=document.querySelector('#loader');
window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),650));
setTimeout(()=>loader?.classList.add('done'),2200);
const themeButton=document.querySelector('.theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;try{localStorage.setItem('probeauty-theme',theme)}catch(e){}document.querySelectorAll('.theme-toggle__icon').forEach(icon=>{icon.textContent=theme==='dark'?'☾':'☼'});document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#211A18':'#F5EEE7')}
setTheme(document.documentElement.dataset.theme||'light');
themeButton?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
document.querySelector('.hero__arch')?.classList.add('ready');
if(document.querySelector('#popular-services')){const script=document.createElement('script');script.src='assets/js/home-services.js';document.body.append(script)}
document.querySelector('.hero__stats > div:nth-child(3)')?.remove();
document.querySelectorAll('a[href="tel:+00000000000"]').forEach(link=>{link.removeAttribute('href');link.setAttribute('aria-disabled','true')});
// The obsolete “Ещё” entry and its dropdown are removed on every page that shares this script.
document.querySelector('#more-link')?.remove();document.querySelector('#more-menu')?.remove();
const header=document.querySelector('#header'),progress=document.querySelector('.scroll-progress'),toTop=document.querySelector('.to-top');
function onScroll(){const y=window.scrollY;header?.classList.toggle('scrolled',y>20);toTop?.classList.toggle('visible',y>700);const height=document.documentElement.scrollHeight-window.innerHeight;if(progress)progress.style.width=(height>0?y/height*100:0)+'%'}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();toTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&window.innerWidth>900){const hero=document.querySelector('.hero');hero?.addEventListener('mousemove',event=>{const rect=hero.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5,note=document.querySelector('.hero__note');if(note)note.style.transform=`translate(${x*10}px,${y*10}px) rotate(-8deg)`})}
