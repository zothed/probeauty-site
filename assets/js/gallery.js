const photos=[
 {category:'Маникюр',src:'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационное изображение — маникюр. Замените URL на реальную работу салона.'},
 {category:'Макияж',src:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационное изображение — макияж. Замените URL на реальную работу салона.'},
 {category:'Стрижки',src:'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационное изображение — стрижка. Замените URL на реальную работу салона.'},
 {category:'Окрашивание',src:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационное изображение — окрашивание. Замените URL на реальную работу салона.'},
 {category:'Педикюр',src:'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=85',caption:'Демонстрационное изображение — педикюр. Замените URL на реальную работу салона.'}
];
const filters=document.querySelector('#gallery-filters'),grid=document.querySelector('#gallery-grid');
const box=document.querySelector('#lightbox'),image=document.querySelector('#lightbox-image'),caption=document.querySelector('#lightbox-caption');
const categories=['Все',...new Set(photos.map(photo=>photo.category))];let active='Все',visible=photos,current=0,previousFocus=null;
if(filters)filters.innerHTML=categories.map(category=>`<button class="filter-button ${category==='Все'?'active':''}" type="button" data-category="${category}">${category}</button>`).join('');
function render(){visible=active==='Все'?photos:photos.filter(photo=>photo.category===active);if(!grid)return;grid.innerHTML=visible.length?visible.map((photo,index)=>`<button class="gallery-item" type="button" data-index="${index}" aria-label="Открыть: ${photo.category}"><img src="${photo.src}" alt="${photo.caption}" loading="lazy"><span>${photo.category} <small>Демонстрация</small></span></button>`).join(''):'<p class="demo-note">В этой категории пока нет изображений.</p>'}
function open(index){if(!box||!image||!caption||!visible.length)return;current=index;previousFocus=document.activeElement;image.src=visible[current].src;image.alt=visible[current].caption;caption.textContent=visible[current].caption;box.classList.add('open');box.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';box.querySelector('.lightbox__close')?.focus()}
function close(){if(!box)return;box.classList.remove('open');box.setAttribute('aria-hidden','true');document.body.style.overflow='';previousFocus?.focus()}
function move(direction){if(!visible.length)return;current=(current+direction+visible.length)%visible.length;open(current)}
filters?.addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;active=button.dataset.category;filters.querySelectorAll('.filter-button').forEach(item=>item.classList.toggle('active',item===button));render()});
grid?.addEventListener('click',event=>{const item=event.target.closest('[data-index]');if(item)open(Number(item.dataset.index))});
box?.querySelector('.lightbox__close')?.addEventListener('click',close);box?.querySelector('.lightbox__prev')?.addEventListener('click',()=>move(-1));box?.querySelector('.lightbox__next')?.addEventListener('click',()=>move(1));
box?.addEventListener('click',event=>{if(event.target===box)close()});document.addEventListener('keydown',event=>{if(!box?.classList.contains('open'))return;if(event.key==='Escape')close();if(event.key==='ArrowLeft')move(-1);if(event.key==='ArrowRight')move(1)});render();
