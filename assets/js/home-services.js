const dataScript=document.createElement('script');
dataScript.src='assets/js/data.js';
dataScript.onload=()=>{
  const data=window.ProBeautyData||{};
  const grid=document.querySelector('#popular-services');
  if(!grid)return;
  const services=Array.isArray(data.services)?data.services.slice(0,3):[];
  grid.innerHTML=services.length?services.map(item=>`<article class="service-card"><a href="booking.html?service=${encodeURIComponent(item.id||item.name)}" aria-label="Записаться: ${item.name}"><div class="service-card__image"><img src="${item.image||''}" alt="${item.name}" loading="lazy"></div><div class="service-card__body"><div class="service-card__top"><h3>${item.name}</h3><span class="service-card__arrow">↗</span></div><div class="service-card__meta"><span>${item.price||'Стоимость уточняется'}</span><span>${item.time||'Длительность уточняется'}</span></div></div></a></article>`).join(''):'<p class="demo-note">Список услуг пока не заполнен.</p>';
};
dataScript.onerror=()=>{const grid=document.querySelector('#popular-services');if(grid)grid.innerHTML='<p class="demo-note">Не удалось загрузить каталог. Попробуйте обновить страницу.</p>'};
document.body.append(dataScript);
