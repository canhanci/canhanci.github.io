window.addEventListener('DOMContentLoaded',()=>{
  setTimeout(()=>document.querySelector('main').classList.add('loaded'),180);

  const flight=document.querySelector('.flightSystem');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting)entry.target.classList.add('is-visible');
  }),{threshold:.14});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  window.addEventListener('scroll',()=>{
    if(flight)flight.style.transform=`translateY(${Math.min(window.scrollY*.12,80)}px)`;
  },{passive:true});

  const gate=document.querySelector('.mobileGate');
  const scanner=document.querySelector('.scanPad');
  const scanStatus=document.querySelector('.scanStatus');
  if(gate&&scanner&&scanStatus){
    scanner.addEventListener('click',()=>{
      if(gate.classList.contains('scanning'))return;
      gate.classList.add('scanning');
      scanStatus.textContent='BIOMETRIC SCAN IN PROGRESS';
      setTimeout(()=>{
        gate.classList.add('verified');
        scanStatus.textContent='ACCESS GRANTED / IDENTITY VERIFIED';
        setTimeout(()=>{
          gate.classList.add('unlocked');
          document.querySelector('#top').scrollIntoView({behavior:'smooth'});
        },700);
      },1500);
    });
  }
});
