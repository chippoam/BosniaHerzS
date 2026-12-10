document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
  const lightbox=document.querySelector('#lightbox');
  if(lightbox){const big=lightbox.querySelector('img');document.querySelectorAll('.chart-card img').forEach(img=>img.addEventListener('click',()=>{big.src=img.src;big.alt=img.alt;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
    const close=()=>{lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');big.src='';};
    lightbox.querySelector('.lightbox-close').addEventListener('click',close);
    lightbox.addEventListener('click',e=>{if(e.target===lightbox)close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }
});