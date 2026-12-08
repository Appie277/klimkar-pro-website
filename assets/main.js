const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Menu openen');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Menu sluiten':'Menu openen');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.querySelector('#year').textContent=new Date().getFullYear();
const form=document.querySelector('#contact-form');const status=document.querySelector('#form-status');const copy=document.querySelector('#copy-request');let request='';
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);request=`Naam: ${data.get('name')}\nBedrijf: ${data.get('company')||'-'}\nE-mail: ${data.get('email')}\nBericht: ${data.get('message')}`;status.textContent='Aanvraag voorbereid. Er is niets verstuurd. Je kunt de tekst hieronder kopiëren.\n\n'+request;copy.hidden=false;});
form.addEventListener('input',()=>{if(request){request='';status.textContent='';copy.hidden=true;}});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(request);status.textContent='Aanvraag gekopieerd. Er is niets verstuurd.';}catch{status.textContent='Automatisch kopiëren is niet beschikbaar. Selecteer de tekst handmatig:\n\n'+request;}});
