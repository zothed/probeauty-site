const form=document.querySelector('#booking-form');
const status=document.querySelector('#form-status');
if(form){
  const dateField=form.elements.date;
  if(dateField){
    const today=new Date();
    dateField.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity()){
      if(status)status.textContent='Проверьте обязательные поля и исправьте отмеченные ошибки.';
      return;
    }
    const phone=form.elements.phone.value.replace(/[\s()+-]/g,'');
    if(phone.length<10||phone.length>15){
      form.elements.phone.setCustomValidity('Укажите корректный номер телефона.');
      form.elements.phone.reportValidity();
      form.elements.phone.addEventListener('input',()=>form.elements.phone.setCustomValidity(''),{once:true});
      if(status)status.textContent='Проверьте номер телефона.';
      return;
    }
    if(status)status.textContent='Форма проверена. Данные не отправлены: подключение к системе записи не настроено.';
  });
}
