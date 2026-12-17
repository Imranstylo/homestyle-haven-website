document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
 const search=document.querySelector('[data-search]'); if(search){search.addEventListener('submit',e=>{e.preventDefault();const q=search.querySelector('input').value.trim().toLowerCase();document.querySelectorAll('[data-searchable]').forEach(card=>{card.hidden=!!q&&!card.textContent.toLowerCase().includes(q)})})}
});