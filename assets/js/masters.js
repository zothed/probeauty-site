const data=window.ProBeautyData||{};
const masters=Array.isArray(data.masters)?data.masters:[];
const grid=document.querySelector('#masters-grid');
if(grid){
 if(!masters.length){grid.innerHTML='<p class="demo-note">Информация о мастерах скоро появится.</p>';grid.setAttribute('aria-live','polite')}
 else grid.innerHTML=masters.map((master,index)=>{
  const image=master.image||'';
  const name=master.name||'Имя мастера не указано';
  return `<article class="master-card card"><div class="master-card__image">${image?`<img src="${image}" alt="${name}" loading="lazy">`:'<div class="master-card__placeholder" aria-label="Фотография не добавлена">Фото мастера</div>'}</div><div class="card__body"><p class="eyebrow">${master.specialty||'Специализация уточняется'}</p><h2>${name}</h2><p>${master.description||'Описание профиля будет добавлено.'}</p><p class="master-card__experience">${master.experience||'Опыт не указан'}</p><a class="text-link" href="booking.html?master=${encodeURIComponent(master.id||'')}">Записаться к мастеру <span>→</span></a></div></article>`;
 }).join('');
}
