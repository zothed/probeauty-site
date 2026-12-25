const data=window.ProBeautyData||{};
const grid=document.querySelector('#price-services');
if(grid){
 const services=Array.isArray(data.services)?data.services:[];
 grid.innerHTML=services.length?services.map(item=>`<article class="service-card"><div class="service-card__body"><p class="eyebrow">${item.category||'Услуга'}</p><h3>${item.name}</h3><div class="service-card__meta"><span>Цена уточняется</span><span>Время уточняется</span></div><a class="text-link" href="booking.html?service=${encodeURIComponent(item.id||item.name)}">Запросить запись <span>→</span></a></div></article>`).join(''):'<p class="demo-note">Каталог пока не заполнен.</p>';
}
