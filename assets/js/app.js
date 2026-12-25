const loader=document.querySelector('#loader');
window.addEventListener('load',()=>setTimeout(()=>loader?.classList.add('done'),650));
setTimeout(()=>loader?.classList.add('done'),2200);

const themeButton=document.querySelector('.theme-toggle');
function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  try{localStorage.setItem('probeauty-theme',theme)}catch(e){}
  document.querySelectorAll('.theme-toggle__icon').forEach(icon=>{icon.textContent=theme==='dark'?'☾':'☼'});
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',theme==='dark'?'#211A18':'#F5EEE7');
}
setTheme(document.documentElement.dataset.theme||'light');
themeButton?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));

if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
  },{threshold:.12,rootMargin:'0px 0px -40px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));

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

const moreLink=document.querySelector('#more-link');
let moreMenu=document.querySelector('#more-menu');
// Главная страница раньше не содержала меню «Ещё»; создаём его, если шаблон его не добавил.
if(moreLink&&!moreMenu){
  moreMenu=document.createElement('div');
  moreMenu.className='more-menu';
  moreMenu.id='more-menu';
  moreMenu.setAttribute('aria-hidden','true');
  moreMenu.innerHTML='<a href="about.html">О салоне</a><a href="contacts.html">Контакты</a><a href="portfolio.html">Портфолио</a><a href="price.html">Прайс</a><a href="promotions.html">Акции</a><a href="reviews.html">Отзывы</a>';
  document.body.append(moreMenu);
  const style=document.createElement('style');
  style.textContent='.more-menu{position:fixed;z-index:70;right:16px;bottom:88px;display:flex;flex-direction:column;min-width:190px;padding:8px;border:1px solid var(--line);border-radius:18px;background:var(--card);box-shadow:var(--shadow);opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s}.more-menu.open{opacity:1;visibility:visible;transform:none}.more-menu a{padding:12px;border-radius:10px;color:var(--text);font-size:14px}.more-menu a:hover{background:var(--secondary)}';
  document.head.append(style);
}
function closeMore(){
  moreMenu?.classList.remove('open');
  moreMenu?.setAttribute('aria-hidden','true');
  moreLink?.setAttribute('aria-expanded','false');
}
moreLink?.addEventListener('click',event=>{
  event.preventDefault();
  if(!moreMenu)return;
  const open=moreMenu.classList.toggle('open');
  moreMenu.setAttribute('aria-hidden',open?'false':'true');
  moreLink.setAttribute('aria-expanded',open?'true':'false');
});
document.querySelectorAll('[data-close-more]').forEach(el=>el.addEventListener('click',closeMore));
document.addEventListener('click',event=>{if(moreMenu?.classList.contains('open')&&!moreMenu.contains(event.target)&&!moreLink?.contains(event.target))closeMore()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMore()});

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
