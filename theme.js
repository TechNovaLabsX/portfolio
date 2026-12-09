'use strict';
(() => {
 const button=document.querySelector('#theme-toggle');
 if(!button)return;
 const root=document.documentElement;
 let saved;
 try{saved=localStorage.getItem('technova-studio-theme');}catch{}
 const apply=t=>{
  root.dataset.theme=t;
  button.setAttribute('aria-pressed',String(t==='light'));
  button.textContent=t==='light'?'Dark theme':'Light theme';
 };
 const prefer=window.matchMedia('(prefers-color-scheme: light)').matches;
 apply(saved==='light'||saved==='dark'?saved:prefer?'light':'dark');
 button.addEventListener('click',()=>{
  const theme=root.dataset.theme==='light'?'dark':'light';
  apply(theme);
  try{localStorage.setItem('technova-studio-theme',theme);}catch{}
 });
})();
