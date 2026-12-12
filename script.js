const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.querySelectorAll('[data-copy]').forEach(button=>{button.addEventListener('click',async()=>{const value=button.getAttribute('data-copy');try{await navigator.clipboard.writeText(value);button.textContent='Copied!';}catch(error){button.textContent=value;const range=document.createRange();const selection=window.getSelection();const address=button.parentElement.querySelector('.email-address');range.selectNodeContents(address);selection.removeAllRanges();selection.addRange(range);}setTimeout(()=>button.textContent='Copy email',2200);});});


// Smooth custom circular cursor for mouse / trackpad users
const cursorRing=document.querySelector('.cursor-ring');
const cursorDot=document.querySelector('.cursor-dot');
if(cursorRing && cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  let mouseX=window.innerWidth/2, mouseY=window.innerHeight/2, ringX=mouseX, ringY=mouseY;
  window.addEventListener('mousemove',event=>{mouseX=event.clientX;mouseY=event.clientY;cursorDot.style.left=mouseX+'px';cursorDot.style.top=mouseY+'px';});
  const moveRing=()=>{ringX+=(mouseX-ringX)*0.18;ringY+=(mouseY-ringY)*0.18;cursorRing.style.left=ringX+'px';cursorRing.style.top=ringY+'px';requestAnimationFrame(moveRing);};
  moveRing();
  document.querySelectorAll('a,button,[role="button"]').forEach(el=>{el.addEventListener('mouseenter',()=>cursorRing.classList.add('is-hover'));el.addEventListener('mouseleave',()=>cursorRing.classList.remove('is-hover'));});
  window.addEventListener('mousedown',()=>cursorRing.classList.add('is-down'));
  window.addEventListener('mouseup',()=>cursorRing.classList.remove('is-down'));
}


// Prevent visitors from selecting page text or using browser copy/cut on it.
document.addEventListener('selectstart', event => event.preventDefault());
document.addEventListener('copy', event => event.preventDefault());
document.addEventListener('cut', event => event.preventDefault());
