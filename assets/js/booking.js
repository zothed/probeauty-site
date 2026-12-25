const form=document.querySelector('#booking-form');
const status=document.querySelector('#form-status');
if(form){
 const params=new URLSearchParams(window.location.search);
 const data=window.ProBeautyData||{};
 const serviceField=form.elements.namedItem('service');
 const masterField=form.elements.namedItem('master');
 if(serviceField&&Array.isArray(data.services)){
  data.services.forEach(item=>{if(!item?.id||!item?.name)return;let option=Array.from(serviceField.options).find(candidate=>candidate.value===item.name);if(!option){option=document.createElement('option');option.value=item.name;option.textContent=item.name;serviceField.append(option)}option.dataset.serviceId=item.id});
  const selected=params.get('service');if(selected){const match=data.services.find(item=>item.id===selected||item.name===selected);if(match)serviceField.value=match.name}
 }
 if(masterField&&Array.isArray(data.masters)){
  data.masters.forEach(master=>{if(!master?.id)return;let option=Array.from(masterField.options).find(candidate=>candidate.value===master.id);if(!option){option=document.createElement('option');option.value=master.id;option.textContent=master.name||'Мастер';masterField.append(option)}});
  const selectedMaster=params.get('master');if(selectedMaster&&Array.from(masterField.options).some(option=>option.value===selectedMaster))masterField.value=selectedMaster;
 }
 const dateField=form.elements.namedItem('date');
 if(dateField){const now=new Date();dateField.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
 const phoneField=form.elements.namedItem('phone');
 phoneField?.addEventListener('input',()=>phoneField.setCustomValidity(''));
 dateField?.addEventListener('input',()=>dateField.setCustomValidity(''));
 form.addEventListener('submit',event=>{
  event.preventDefault();if(status)status.textContent='';phoneField?.setCustomValidity('');dateField?.setCustomValidity('');
  if(!form.reportValidity()){if(status)status.textContent='Проверьте имя, телефон, услугу, дату и согласие.';return}
  const digits=(phoneField?.value||'').replace(/\D/g,'');
  if(digits.length<10||digits.length>15){phoneField?.setCustomValidity('Укажите номер, содержащий от 10 до 15 цифр.');phoneField?.reportValidity();if(status)status.textContent='Проверьте формат номера телефона.';return}
  if(dateField?.value&&dateField.value<dateField.min){dateField.setCustomValidity('Нельзя выбрать прошедшую дату.');dateField.reportValidity();if(status)status.textContent='Выберите сегодняшнюю или будущую дату.';return}
  if(status)status.textContent='Данные проверены локально. Заявка не отправлена и администратору не передана: подключение системы записи не настроено.';
 });
}
