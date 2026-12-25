const data=window.ProBeautyData||{services:[]};
const grid=document.querySelector('#catalog-services');
const filters=document.querySelector('#service-filters');
const search=document.querySelector('#service-search');
const categories=['Все','Маникюр','Педикюр','Парикмахерские','Окрашивание','Макияж','Уходовые процедуры'];
let active='Все';
if(filters){filters.innerHTML=categories.map(category=>`<button class="filter-button ${category==='Все'?'active':''}" type="button" data-category="${category}">${category}</button>`).join('')}
function render(){
 const term=(search?.value||'').trim().toLowerCase();
 const items=data.services.filter(item=>(active==='Все'||item.category===active)&&item.name.toLowerCase().includes(term));
 if(!grid)return;
 grid.innerHTML=items.length?items.map((item,index)=>`<article class="service-card reveal visible" style="transition-delay:${index*70}ms"><div class="service-card__image"><img src="${item.image}" alt="${item.name}" loading="lazy"></div><div class="service-card__body"><div class="service-card__top"><h3>${item.name}</h3><span class="service-card__arrow">→</span></div><div class="service-card__meta"><span>${item.price}</span><span>${item.time}</span></div><p class="service-card__extra">${item.description}</p><a class="secondary-button" href="booking.html?service=${encodeURIComponent(item.id)}">Записаться</a></div></article>`).join(''):'<div class="placeholder-panel" style="grid-column:1/-1">Услуги не найдены</div>';
}
filters?.addEventListener('click',event=>{const button=event.target.closest('[data-category]');if(!button)return;active=button.dataset.category;filters.querySelectorAll('.filter-button').forEach(el=>el.classList.toggle('active',el===button));render()});
search?.addEventListener('input',render);render();
