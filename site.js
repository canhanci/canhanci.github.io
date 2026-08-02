document.addEventListener('DOMContentLoaded',()=>{
  const languageButton=document.querySelector('.language');
  const nav=document.querySelector('.nav');
  let language='tr';

  const setLanguage=next=>{
    language=next;
    document.documentElement.lang=next;
    document.querySelectorAll('[data-tr][data-en]').forEach(element=>{
      element.textContent=element.dataset[next];
    });
    languageButton.textContent=next==='tr'?'ENG':'TR';
    languageButton.setAttribute('aria-label',next==='tr'?'Switch to English':'Türkçeye geç');
    document.title=next==='tr'?'YCH SPACE — Yusuf Can Hancı':'YCH SPACE — Founded by Yusuf Can Hancı';
  };

  languageButton.addEventListener('click',()=>setLanguage(language==='tr'?'en':'tr'));
  setLanguage('tr');

  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')});
  },{threshold:.15});
  document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));

  const updateNav=()=>nav.classList.toggle('scrolled',window.scrollY>30);
  updateNav();
  window.addEventListener('scroll',updateNav,{passive:true});
});
