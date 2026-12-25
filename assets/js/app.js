const loader=document.querySelector('#loader');
window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),650));
setTimeout(()=>loader?.classList.add('done'),2200);
const themeButton=document.querySelector('.theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;try{localStorage.setItem('probeauty-theme',theme)}catch(e){}document.querySelectorAll('.theme-toggle__icon').forEach(icon=>{icon.textContent=theme==='dark'?'☾':'☼'});document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#211A18':'#F5EEE7')}
setTheme(document.documentElement.dataset.theme||'light');themeButton?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
document.querySelector('.hero__arch')?.classList.add('ready');
// Load the homepage catalog only where its target exists, preserving the shared script order.
if(document.querySelector('#popular-services')){const script=document.createElement('script');script.src='assets/js/home-services.js';document.body.append(script)}
// Hide the legacy unverified rating until real salon data is supplied.
document.querySelector('.hero__stats > div:nth-child(3)')?.remove();
// Do not expose the placeholder phone as a callable contact.
document.querySelectorAll('a[href="tel:+00000000000"]').forEach(link=>{link.removeAttribute('href');link.setAttribute('aria-disabled','true')});
const header=document.querySelector('#header'),progress=document.querySelector('.scroll-progress'),toTop=document.querySelector('.to-top');
function onScroll(){const y=window.scrollY;header?.classList.toggle('scrolled',y>20);toTop?.classList.toggle('visible',y>700);const height=document.documentElement.scrollHeight-window.innerHeight;if(progress)progress.style.width=(height>0?y/height*100:0)+'%'}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();toTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const moreLink=document.querySelector('#more-link');let moreMenu=document.querySelector('#more-menu');
if(moreLink&&!moreMenu){moreMenu=document.createElement('div');moreMenu.className='more-menu';moreMenu.id='more-menu';moreMenu.setAttribute('aria-hidden','true');moreMenu.innerHTML='<a href="about.html">О салоне</a><a href="contacts.html">Контакты</a><a href="portfolio.html">Портфолио</a><a href="price.html">Прайс</a><a href="promotions.html">Акции</a><a href="reviews.html">Отзывы</a>';document.body.append(moreMenu)}
function closeMore(){moreMenu?.classList.remove('open');moreMenu?.setAttribute('aria-hidden','true');moreLink?.setAttribute('aria-expanded','false')}
moreLink?.addEventListener('click',event=>{event.preventDefault();if(!moreMenu)return;const open=moreMenu.classList.toggle('open');moreMenu.setAttribute('aria-hidden',open?'false':'true');moreLink.setAttribute('aria-expanded',open?'true':'false')});
document.addEventListener('click',event=>{if(moreMenu?.classList.contains('open')&&!moreMenu.contains(event.target)&&!moreLink?.contains(event.target))closeMore()});document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMore()});
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduceMotion&&window.innerWidth>900){const hero=document.querySelector('.hero');hero?.addEventListener('mousemove',event=>{const rect=hero.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5,note=document.querySelector('.hero__note');if(note)note.style.transform=`translate(${x*10}px,${y*10}px) rotate(-8deg)`})}
