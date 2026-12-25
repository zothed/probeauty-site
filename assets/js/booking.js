const form=document.querySelector('#booking-form');
const status=document.querySelector('#form-status');
if(form){
 const params=new URLSearchParams(location.search);
 const data=window.ProBeautyData||{};
 const serviceField=form.elements.service;
 const masterField=form.elements.master;
 if(serviceField&&Array.isArray(data.services)){
   const selected=params.get('service');
   data.services.forEach(item=>{
     if(!item?.name)return;
     if(!Array.from(serviceField.options).some(option=>option.value===item.name)){
       const option=document.createElement('option');option.value=item.name;option.textContent=item.name;serviceField.append(option);
     }
   });
   if(selected){
     const match=data.services.find(item=>item.id===selected||item.name===selected||item.category===selected);
     if(match)serviceField.value=match.name;
   }
 }
 let masterSelect=masterField;
 if(!masterSelect&&Array.isArray(data.masters)&&data.masters.length){
   const label=document.createElement('label');label.textContent='Мастер (необязательно)';
   masterSelect=document.createElement('select');masterSelect.name='master';
   const any=document.createElement('option');any.value='';any.textContent='Не имеет значения';masterSelect.append(any);
   data.masters.forEach(master=>{if(!master?.id)return;const option=document.createElement('option');option.value=master.id;option.textContent=master.name||'Мастер';masterSelect.append(option)});
   label.append(masterSelect);serviceField?.closest('label')?.after(label);
 }
 const selectedMaster=params.get('master');if(selectedMaster&&masterSelect)masterSelect.value=selectedMaster;
 const dateField=form.elements.date;
 if(dateField){const now=new Date();dateField.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)}
 const phoneField=form.elements.phone;
 form.addEventListener('submit',event=>{
   event.preventDefault();if(status)status.textContent='';
   phoneField?.setCustomValidity('');
   if(!form.reportValidity()){if(status)status.textContent='Заполните имя, телефон и дату, а также подтвердите согласие.';return}
   const digits=(phoneField?.value||'').replace(/\D/g,'');
   if(digits.length<10||digits.length>15){phoneField?.setCustomValidity('Введите корректный номер: от 10 до 15 цифр.');phoneField?.reportValidity();if(status)status.textContent='Проверьте номер телефона: необходимо от 10 до 15 цифр.';return}
   if(dateField?.value&&dateField.value<dateField.min){dateField.setCustomValidity('Нельзя выбрать прошедшую дату.');dateField.reportValidity();if(status)status.textContent='Выберите сегодняшнюю или будущую дату.';return}
   if(status)status.textContent='Данные проверены локально, но заявка не отправлена и администратору не передана: подключение записи не настроено.';
 });
}
