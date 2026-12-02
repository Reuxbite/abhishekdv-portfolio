// ASCII Magic is MIT licensed; see vendor/ascii-magic-art/LICENSE.
import { play } from './vendor/ascii-magic-art/runtime/player.js';
import * as summit from './vendor/ascii-magic-art/pieces/summit-cloud-sea.js';
import * as mobius from './vendor/ascii-magic-art/pieces/mobius-strip.js';
import * as galaxy from './vendor/ascii-magic-art/pieces/spiral-galaxy.js';
import * as typewriter from './vendor/ascii-magic-art/pieces/typewriter.js';
import * as goldfish from './vendor/ascii-magic-art/pieces/goldfish-tank.js';

const works={summit,mobius,galaxy,typewriter,goldfish};
const pause=document.querySelector('.motion-toggle');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scenes=new Map();let paused=false;
function mount(pre){
  const piece=works[pre.dataset.scene];if(!piece)return;
  const current=scenes.get(pre);if(current)current();
  const look=pre.dataset.scene==='summit'?{look:'dots',all:true}:{};
  const stop=play(pre,piece,{speed:.6,maxFps:12,still:paused||reduced.matches,t0:pre.dataset.scene==='typewriter'?2.5:0,look});
  scenes.set(pre,stop);
}
const art=document.querySelectorAll('pre[data-scene]');
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.isIntersecting){if(!scenes.has(entry.target))mount(entry.target)}
      else if(scenes.has(entry.target)){scenes.get(entry.target)();scenes.delete(entry.target)}
    }
  },{rootMargin:'150px'});
  art.forEach(pre=>observer.observe(pre));
}else art.forEach(mount);
function refresh(){for(const pre of scenes.keys())mount(pre)}
pause?.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'Play animations':'Pause animations';refresh()});
document.querySelector('.hero')?.addEventListener('pointerdown',event=>{
  if(paused||reduced.matches||event.target.closest('a,button'))return;
  const hero=event.currentTarget,rect=hero.getBoundingClientRect(),y=event.clientY-rect.top;
  if(y<rect.height*.48||y>rect.height*.9)return;
  const ripple=document.createElement('span');ripple.className='ascii-ripple';ripple.setAttribute('aria-hidden','true');ripple.textContent='·  .  ·';
  ripple.style.left=`${event.clientX-rect.left}px`;ripple.style.top=`${y}px`;hero.append(ripple);ripple.addEventListener('animationend',()=>ripple.remove(),{once:true});
});
function motionChanged(){if(pause)pause.hidden=reduced.matches;refresh()}
if(reduced.addEventListener)reduced.addEventListener('change',motionChanged);else reduced.addListener(motionChanged);
motionChanged();
