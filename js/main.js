// mobile nav + scroll reveal
const toggle=document.querySelector('.menu-toggle');
const list=document.querySelector('.nav ul');
if(toggle&&list){toggle.addEventListener('click',()=>{const open=list.classList.toggle('open');toggle.setAttribute('aria-expanded',open);});}
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else{document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));}
