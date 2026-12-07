'use strict';
document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset.en;});
const sections=['about','work','honors','experience'],positions={};let current='about';
const profile=document.querySelector('#profile');
function activate(id,restore=false){if(!sections.includes(id))id='about';positions[current]=window.scrollY;current=id;sections.forEach(key=>document.getElementById(key).hidden=key!==id);profile.hidden=id!=='about';document.querySelectorAll('[data-section]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.section===id)));if(!restore)history.replaceState(null,'','#'+id);if(id==='work')sizeConferenceCards();window.scrollTo(0,restore?0:positions[id]||0);}
document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>activate(b.dataset.section));
const dialog=document.querySelector('#photo-dialog');function openPhoto(img){const full=dialog.querySelector('img');full.src=img.src;full.alt=img.alt;dialog.showModal();}dialog.querySelector('button').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
document.querySelectorAll('.conference-item .image-preview').forEach(button=>{const img=button.querySelector('img'),card=button.closest('.conference-item'),copy=card.querySelector('.image-card-copy'),year=copy.querySelector('.publication-year');const header=document.createElement('div');header.className='conference-header';copy.prepend(header);header.append(year,button);button.className='photo-open';button.setAttribute('aria-label','View conference photo');button.textContent='Conference photo';button.onclick=()=>openPhoto(img);});
function sizeConferenceCards(){const cards=[...document.querySelectorAll('.conference-item')];cards.forEach(c=>c.style.height='auto');const sizes=cards.map(c=>c.getBoundingClientRect().height).filter(h=>h>0);if(sizes.length){const height=Math.ceil(Math.max(...sizes));cards.forEach(c=>c.style.height=height+'px');}}
window.addEventListener('resize',sizeConferenceCards);window.addEventListener('load',sizeConferenceCards);document.fonts?.ready.then(sizeConferenceCards);
document.querySelectorAll('.timeline-item .image-preview').forEach(b=>{const img=b.querySelector('img');b.className='certificate-open';b.textContent='Certificate';b.setAttribute('aria-label','View certificate');b.onclick=()=>openPhoto(img);});
document.querySelectorAll('.paper-link').forEach(a=>{a.textContent='↗';a.setAttribute('aria-label','Open publication');});
activate(location.hash.slice(1),true);window.addEventListener('hashchange',()=>activate(location.hash.slice(1),true));
