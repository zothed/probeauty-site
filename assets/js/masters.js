const data=window.ProBeautyData||{};
const masters=data.masters||[];
const grid=document.querySelector('#masters-grid');
if(grid){grid.innerHTML=masters.map((master,index)=>`<article class="card reveal visible" style="transition-delay:${index*90}ms"><div class="card__image"><img src="${master.image}" alt="Демонстрационный профиль мастера" loading="lazy"></div><div class="card__body"><p class="eyebrow">${master.specialty}</p><h3>${master.name}</h3><p>${master.description}</p><p><b>Опыт:</b> ${master.experience}</p><div class="card__actions"><a class="button button--small" href="booking.html?master=${encodeURIComponent(master.id)}">Записаться</a><a class="secondary-button" href="portfolio.html">Портфолио мастера</a></div></div></article>`).join('')}
