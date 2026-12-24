/* Decorative one-time entrance. No motion when reduced motion is requested. */
(() => {
  const hero=document.querySelector('.hero--bee-entrance');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || reducedMotion.matches) return;
  const w=hero.clientWidth,h=hero.clientHeight, phone=w<761;
  const word=hero.querySelector('.busy-bee span').getBoundingClientRect();
  const origin=hero.getBoundingClientRect();
  const startX=phone?Math.min(w*.69,word.right-origin.left+17):word.right-origin.left+29;
  const startY=(word.top+word.height/2)-origin.top;
  const endX=phone?w*.74:w*.82, endY=phone?h*.78:h*.25;
  const d=phone
    ? `M ${startX},${startY} C ${w*.92},${startY-30} ${w*.96},${h*.55} ${endX},${endY}`
    : `M ${startX},${startY} C ${w*.50},${startY-13} ${w*.55},${h*.04} ${w*.70},${h*.13} S ${w*.78},${h*.15} ${endX},${endY}`;
  const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
  overlay.setAttribute('viewBox',`0 0 ${w} ${h}`);
  overlay.setAttribute('aria-hidden','true');
  overlay.setAttribute('focusable','false');
  overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;overflow:hidden';
  overlay.innerHTML=`
  <defs>
    <linearGradient id="flight-gold" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#9f5f0d"/><stop offset=".22" stop-color="#e9ac37"/><stop offset=".48" stop-color="#fff3ae"/><stop offset=".66" stop-color="#f6bd46"/><stop offset="1" stop-color="#ffdf76"/></linearGradient>
    <radialGradient id="flight-glow"><stop stop-color="#ffd367" stop-opacity=".55"/><stop offset="1" stop-color="#fac452" stop-opacity="0"/></radialGradient>
    <linearGradient id="flight-wing"><stop stop-color="#fff5ca" stop-opacity=".26"/><stop offset=".65" stop-color="#ffda7e" stop-opacity=".72"/><stop offset="1" stop-color="#8be2d2" stop-opacity=".31"/></linearGradient>
  </defs>
  <path data-route d="${d}" fill="none" stroke="none"/>
  <g data-trail></g>
  <g data-landing transform="translate(${endX},${endY})" opacity="0">
    <circle r="32" fill="url(#flight-glow)"/>
    <path d="M0-18 15-9 15 9 0 18-15 9-15-9Z" fill="none" stroke="#f9d17d" stroke-width="1.5" />
  </g>
  <g data-bee opacity="0">
    <circle r="29" fill="url(#flight-glow)" opacity=".48"/>
    <g data-wings fill="url(#flight-wing)" stroke="#ffdf8b" stroke-width="1.2">
      <path d="M0-3C-11-27-29-25-27-14-26-8-13-3 0-2Z"/>
      <path d="M-1 2C-14 2-28 9-25 15-19 23-7 12-1 3Z"/>
      <path d="M-1-3C-12-12-20-15-25-15M-2 3C-12 8-18 13-23 13" fill="none" stroke-opacity=".68" stroke-width=".75"/>
    </g>
    <path d="M5 5l-4 8m9-8 2 7m1-16 4-5m-1 5 6-3" fill="none" stroke="#e8ae4c" stroke-width="1.45" stroke-linecap="round"/>
    <path d="M-13 1C-12-5-3-8 4-6 10-4 8 7 1 8-5 9-10 5-13 1Z" fill="url(#flight-gold)" stroke="#ffe59b" stroke-width="1"/>
    <path d="M-7-4q-4 3-3 7m7-8q-4 6-3 11m8-11q-4 6-3 12" fill="none" stroke="#392306" stroke-width="2.25"/>
    <ellipse cx="7" cy="0" rx="6" ry="6.6" fill="url(#flight-gold)" stroke="#f4c66d" stroke-width="1"/>
    <ellipse cx="13" cy="-1.7" rx="4.8" ry="4.7" fill="url(#flight-gold)"/>
    <ellipse cx="14.6" cy="-2.1" rx="1.55" ry="1.93" fill="#2d220b"/>
  </g>`;
  hero.append(overlay);
  const path=overlay.querySelector('[data-route]'), sprite=overlay.querySelector('[data-bee]'), wings=overlay.querySelector('[data-wings]'), ring=overlay.querySelector('[data-landing]');
  const trail=overlay.querySelector('[data-trail]');
  const points=Array.from({length:12},(_,i)=>{
    const dot=document.createElementNS(overlay.namespaceURI,'circle');
    dot.setAttribute('fill',i%3===0?'#fff4bd':'#efb549');
    trail.append(dot);return dot;
  });
  const length=path.getTotalLength();
  const clamp=x=>Math.max(0,Math.min(1,x));
  function paint(ms){
    const time=phone?1150:1520;
    const travel=clamp((ms-180)/time);
    const ease=travel*travel*(3-2*travel);
    const at=path.getPointAtLength(ease*length);
    const ahead=path.getPointAtLength(Math.min(length,ease*length+1));
    const angle=travel<.995?Math.atan2(ahead.y-at.y,ahead.x-at.x)*180/Math.PI:16;
    const fading=clamp((ms-time-210)/440);
    const size=(phone ? .69 : .92)*(1+.06*Math.sin(Math.PI*travel))*(1-.36*fading);
    sprite.setAttribute('transform',`translate(${at.x},${at.y}) rotate(${angle}) scale(${size})`);
    sprite.setAttribute('opacity',String(clamp((ms-150)/240)*(1-fading)));
    wings.setAttribute('transform',`scale(1,${.58+.39*Math.cos(ms*.069)})`);
    const landing=clamp((ms-time-70)/600);
    ring.setAttribute('opacity',String(.82*Math.sin(Math.PI*landing)));
    points.forEach((dot,i)=>{
      const offset=(i+1)*(phone?3.3:5.6);
      const pos=path.getPointAtLength(Math.max(0,ease*length-offset));
      dot.setAttribute('cx',pos.x);
      dot.setAttribute('cy',pos.y+Math.sin(i*1.8)*2.3);
      dot.setAttribute('r',Math.max(.7,2.35-i*.14));
      dot.setAttribute('opacity',String((ease*length>offset?1:0)*(.73-i*.048)*(1-fading)));
    });
  }
  const zero=performance.now();
  function tick(now){
    if (reducedMotion.matches || hero.clientWidth !== w || now-zero >= 2450) {
      overlay.remove();
      return;
    }
    paint(now-zero);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
