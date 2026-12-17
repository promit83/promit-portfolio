const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>obs.observe(x));
/* Circular text cursor inspired by the supplied reference image. */
if (window.matchMedia('(pointer:fine)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'circle-cursor';
  cursor.innerHTML = `
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id="cursorPath" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"/>
      </defs>
      <circle class="ring" cx="50" cy="50" r="45"></circle>
      <circle class="ring2" cx="50" cy="50" r="38"></circle>
      <text><textPath href="#cursorPath" startOffset="1%">FULL STACK DEVELOPER • DESIGNER • EDITOR • CREATOR • </textPath></text>
      <circle class="center" cx="50" cy="50" r="4.3"></circle>
      <text class="click" x="50" y="54" text-anchor="middle">CLICK</text>
    </svg>`;
  document.body.appendChild(cursor);

  let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
  addEventListener('pointermove',e=>{
    mx=e.clientX; my=e.clientY; cursor.style.opacity='1';
  });
  function loop(){
    cx+=(mx-cx)*.18; cy+=(my-cy)*.18;
    cursor.style.left=cx+'px'; cursor.style.top=cy+'px';
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a,button,.skills>div,.work').forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('cursor-hover'));
  });
  addEventListener('mouseout',e=>{ if(!e.relatedTarget) cursor.style.opacity='0'; });
}
