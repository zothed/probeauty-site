const photos=[
 {category:'Маникюр',src:'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационная работа — маникюр'},
 {category:'Макияж',src:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационная работа — макияж'},
 {category:'Стрижки',src:'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационная работа — стрижка'},
 {category:'Окрашивание',src:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационная работа — окрашивание'},
 {category:'Педикюр',src:'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационная работа — педикюр'}
];
const categories=['Все',...new Set(photos.map(p=>p.category))], filters=document.querySelector('#gallery-filters'),grid=document.querySelector('#gallery-grid');let active='Все',visible=photos,current=0;
if(filters)filters.innerHTML=categories.map(c=>`<button class="filter-button ${c==='Все'?'active':''}" type="button" data-category="${c}">${c}</button>`).join('');
function render(){visible=active==='Все'?photos:photos.filter(p=>p.category===active);if(!grid)return;grid.innerHTML=visible.map((p,i)=>`<button class="gallery-item reveal visible" type="button" data-index="${i}" aria-label="Увеличить: ${p.caption}"><img src="${p.src}" alt="${p.caption}" loading="lazy"><span>${p.caption}</span></button>`).join('')}
filters?.addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;active=b.dataset.category;filters.queryAll?.();filters.querySelectorAll('.filter-button').forEach(x=>x.classList.toggle('active',x===b));render()});
const box=document.querySelector('#lightbox'),image=document.querySelector('#lightbox-image'),caption=document.querySelector('#lightbox-caption');
function open(i){current=i;image.src=visible[i].src;image.alt=visible[i].caption;caption.textContent=visible[i].caption;box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function close(){box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function move(d){current=(current+d+visible.length)%visible.length;open(current)}
grid?.addEventListener('click',e=>{const item=e.target.closest('[data-index]');if(item)open(Number(item.dataset.index))});
box?.querySelector('.lightbox__close')?.addEventListener('click',close);box?.querySelector('.lightbox__prev')?.addEventListener('click',()=>move(-1));box?.querySelector('.lightbox__next')?.addEventListener('click',()=>move(1));box?.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(!box?.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
render();
