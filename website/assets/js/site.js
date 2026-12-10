
(function(){
const dict={
es:{home:"Inicio",quote:"Solicitar evaluación",footer:"Energía solar residencial. Información sujeta a evaluación técnica y confirmación de cobertura.",calc:"Compensación ilustrativa estimada",bill:"Recibo mensual de electricidad (MXN)",rate:"Porcentaje hipotético de compensación",disclaimer:"Ejemplo matemático ajustable. No predice generación, ahorro, tarifa CFE ni retorno de inversión.",form:"Formulario de demostración: no envía ni almacena datos.",required:"Completa los campos requeridos."},
en:{home:"Home",quote:"Request an assessment",footer:"Residential solar. All information is subject to technical assessment and coverage confirmation.",calc:"Illustrative estimated bill offset",bill:"Monthly electricity bill (MXN)",rate:"Hypothetical offset percentage",disclaimer:"Adjustable mathematical example. It does not predict generation, savings, CFE tariffs or payback.",form:"Demonstration form: it does not send or store information.",required:"Please complete the required fields."}
};
let lang=localStorage.getItem("nexgen-lang")||"es";
function apply(){document.documentElement.lang=lang;document.querySelectorAll("[data-es][data-en]").forEach(el=>el.textContent=el.dataset[lang]);document.querySelectorAll("[data-lang]").forEach(el=>el.textContent=lang.toUpperCase());}
document.querySelectorAll("[data-language-toggle]").forEach(b=>b.addEventListener("click",()=>{lang=lang==="es"?"en":"es";localStorage.setItem("nexgen-lang",lang);apply()}));
apply();
const bill=document.getElementById("bill"),rate=document.getElementById("rate"),out=document.getElementById("estimate");
function calc(){if(bill&&rate&&out){let v=Math.max(0,Number(bill.value)||0)*Math.max(0,Math.min(100,Number(rate.value)||0))/100;out.textContent=new Intl.NumberFormat(lang==="es"?"es-MX":"en-US",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(v);}}
if(bill&&rate){bill.addEventListener("input",calc);rate.addEventListener("input",calc);calc();}
const form=document.querySelector("[data-demo-form]");
if(form)form.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("form-message");if(msg)msg.textContent=lang==="es"?"Demostración únicamente: no se transmitieron datos.":"Demo only: no information was transmitted.";});

/* NeXGen accessible mobile menu behavior */
const menuButton=document.querySelector("[data-menu-toggle]");
const primaryNav=document.getElementById("primary-navigation");
const head=document.querySelector(".head");
if(menuButton&&primaryNav&&head){
  const closeMenu=()=>{
    menuButton.setAttribute("aria-expanded","false");
    head.classList.remove("menu-open");
  };
  menuButton.addEventListener("click",()=>{
    const opening=menuButton.getAttribute("aria-expanded")!=="true";
    menuButton.setAttribute("aria-expanded",String(opening));
    head.classList.toggle("menu-open",opening);
  });
  primaryNav.querySelectorAll("a").forEach(link=>{
    link.addEventListener("click",closeMenu);
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape")closeMenu();
  });
  window.addEventListener("resize",()=>{
    if(window.innerWidth>900)closeMenu();
  });
}

})();
