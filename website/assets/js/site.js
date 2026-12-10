(function(){
const dict={es:{},en:{}};
let lang=localStorage.getItem("nexgen-lang")||"es";
function apply(){document.documentElement.lang=lang;document.querySelectorAll("[data-es][data-en]").forEach(el=>{const value=el.dataset[lang];if(value!==undefined)el.textContent=value;});document.querySelectorAll("[data-lang]").forEach(el=>el.textContent=lang.toUpperCase());}
document.querySelectorAll("[data-language-toggle]").forEach(b=>b.addEventListener("click",()=>{lang=lang==="es"?"en":"es";localStorage.setItem("nexgen-lang",lang);apply();estimate();}));
apply();
const money=n=>new Intl.NumberFormat(lang==="es"?"es-MX":"en-US",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(n);
const usage=document.getElementById("usage"),period=document.getElementById("period"),zone=document.getElementById("zone"),quote=document.getElementById("quote");
function estimate(){
 if(!usage||!period)return;
 const billed=Math.max(0,Number(usage.value)||0),months=Math.max(1,Number(period.value)||2);
 const monthly=billed/months,annual=monthly*12;
 const yieldPerKwp=1500,coverage=.80,panelKw=.620;
 const size=annual*coverage/yieldPerKwp;
 const panels=Math.ceil(size/panelKw);
 const installed=panels*panelKw;
 const generation=installed*yieldPerKwp/12;
 const fmt=n=>new Intl.NumberFormat(lang==="es"?"es-MX":"en-US",{maximumFractionDigits:1}).format(n);
 document.getElementById("monthly-kwh").textContent=fmt(monthly);
 document.getElementById("system-size").textContent=fmt(installed)+" kWp";
 document.getElementById("panel-count").textContent=panels;
 document.getElementById("generation").textContent=fmt(generation);
 const note=document.getElementById("zone-note");
 const messages={
 es:{city:"En zona urbana, revisa sombras de edificios, tinacos, antenas y orientación del techo.",coast:"En costa, especifica estructura y tornillería aptas para corrosión salina y revisa exposición al viento.",rural:"En zona rural, confirma distancia, acceso, seguridad, estado estructural y costo logístico de la instalación."},
 en:{city:"In urban areas, check shading from buildings, water tanks, antennas and roof orientation.",coast:"On the coast, specify salt-corrosion-resistant mounting and fasteners and assess wind exposure.",rural:"In rural areas, confirm travel, access, security, roof condition and installation logistics."}
 };
 if(note)note.textContent=messages[lang][zone?.value||"city"];
 const price=Math.max(0,Number(quote?.value)||0),finance=document.getElementById("finance");
 if(finance){finance.hidden=price<=0;document.getElementById("deposit").textContent=money(price*.5);document.getElementById("balance").textContent=money(price*.5);}
}
[usage,period,zone,quote].forEach(el=>el&&el.addEventListener("input",estimate));
[period,zone].forEach(el=>el&&el.addEventListener("change",estimate));
estimate();
const form=document.querySelector("[data-demo-form]");
if(form)form.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("form-message");if(msg)msg.textContent=lang==="es"?"Demostración únicamente: no se transmitieron datos.":"Demo only: no information was transmitted.";});
const menuButton=document.querySelector("[data-menu-toggle]"),primaryNav=document.getElementById("primary-navigation"),head=document.querySelector(".head");
if(menuButton&&primaryNav&&head){
 const closeMenu=()=>{menuButton.setAttribute("aria-expanded","false");head.classList.remove("menu-open");};
 menuButton.addEventListener("click",()=>{const opening=menuButton.getAttribute("aria-expanded")!=="true";menuButton.setAttribute("aria-expanded",String(opening));head.classList.toggle("menu-open",opening);});
 primaryNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
 window.addEventListener("resize",()=>{if(window.innerWidth>900)closeMenu();});
}
})();