const services = [
  {name:'Маникюр',category:'Маникюр',price:'от — ₽',time:'— мин',image:'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',description:'Аккуратный уход за кожей и ногтевой пластиной.'},
  {name:'Макияж',category:'Макияж',price:'от — ₽',time:'— мин',image:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',description:'Образ, который подчёркивает индивидуальность.'},
  {name:'Стрижка',category:'Стрижки',price:'от — ₽',time:'— мин',image:'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=85',description:'Форма и текстура с учётом вашего образа жизни.'}
];

const serviceGrid=document.querySelector('#popular-services');
if(serviceGrid){
  serviceGrid.innerHTML=services.map((item,index)=>`<article class="service-card reveal" style="transition-delay:${index*90}ms"><a href="services.html"><div class="service-card__image"><img src="${item.image}" alt="${item.name}" loading="lazy"></div><div class="service-card__body"><div class="service-card__top"><h3>${item.name}</h3><span class="service-card__arrow">→</span></div><div class="service-card__meta"><span>${item.price}</span><span>${item.time}</span></div><p class="service-card__extra">${item.description}</p></div></a></article>`).join('');
}

const loader=document.querySelector('#loader');
window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),650));
setTimeout(()=>loader?.classList.add('done'),2200);

const themeButton=document.querySelector('.theme-toggle');
function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  localStorage.setItem('probeauty-theme',theme);
  const icon=document.querySelector('.theme-toggle__icon');
  if(icon) icon.textContent=theme==='dark'?'☾':'☼';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#211A18':'#F5EEE7');
}
setTheme(document.documentElement.dataset.theme||'light');
themeButton?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.12,rootMargin:'0px 0px -40px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelector('.hero__arch')?.classList.add('ready');

const header=document.querySelector('#header');
const progress=document.querySelector('.scroll-progress');
const toTop=document.querySelector('.to-top');
function onScroll(){
  const y=window.scrollY;
  header?.classList.toggle('scrolled',y>20);
  toTop?.classList.toggle('visible',y>700);
  const height=document.documentElement.scrollHeight-window.innerHeight;
  if(progress) progress.style.width=(height>0?(y/height*100):0)+'%';
}
window.addEventListener('scroll',onScroll,{passive:true});
onScroll();
toTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.querySelector('#more-link')?.addEventListener('click',event=>{event.preventDefault();document.querySelector('#header')?.scrollIntoView({behavior:'smooth'});});

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && window.innerWidth>900){
  const hero=document.querySelector('.hero');
  hero?.addEventListener('mousemove',event=>{
    const rect=hero.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    const note=document.querySelector('.hero__note');
    if(note) note.style.transform=`translate(${x*10}px,${y*10}px) rotate(-8deg)`;
  });
}
