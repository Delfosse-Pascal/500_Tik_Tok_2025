// menu.js placeholder
// Ce script pourrait injecter un menu animé dans <header>
window.addEventListener('DOMContentLoaded', ()=>{
  const header = document.querySelector('header');
  if(!header) return;
  const menu = document.createElement('nav');
  menu.className='menu';
  for(let i=1;i<=10;i++){
    const idx = String(i).padStart(3,'0')+'.html';
    const a = document.createElement('a'); a.href=idx; a.textContent = idx; menu.appendChild(a);
  }
  header.appendChild(menu);
});
