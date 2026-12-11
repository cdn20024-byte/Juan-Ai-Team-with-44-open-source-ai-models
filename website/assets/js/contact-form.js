(function(){
const form=document.getElementById("contact-form");if(!form)return;
const status=document.getElementById("form-message");const button=form.querySelector('button[type="submit"]');
form.addEventListener("submit",async function(event){
 event.preventDefault();if(!form.reportValidity())return;
 if(!window.turnstile){status.textContent="No se pudo cargar la verificación de seguridad. Inténtalo más tarde.";return;}
 const token=form.querySelector('[name="cf-turnstile-response"]')?.value;
 if(!token){status.textContent="Completa la verificación de seguridad.";return;}
 button.disabled=true;status.textContent="Enviando…";
 const payload=Object.fromEntries(new FormData(form).entries());
 try{
  const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),credentials:"same-origin"});
  const result=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(result.message||"No fue posible enviar la solicitud.");
  form.reset();if(window.turnstile)window.turnstile.reset();
  status.textContent="Gracias. Tu solicitud fue enviada. / Thank you. Your enquiry was sent.";
 }catch(error){status.textContent=error.message||"Error de conexión. Inténtalo nuevamente.";if(window.turnstile)window.turnstile.reset();}
 finally{button.disabled=false;}
});
})();