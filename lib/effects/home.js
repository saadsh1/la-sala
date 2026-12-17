import { IMG } from "../images";
import { D } from "../dishes";

export default function init({ gsap, ScrollTrigger, listen, createObserver, signal }) {

const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

const HAS_GSAP=!RM;
if(HAS_GSAP){gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
listen(window,'load',()=>ScrollTrigger.refresh());
document.fonts?.ready.then(()=>{if(!signal.aborted)ScrollTrigger.refresh()});}
const tt=document.getElementById('totop');
const onS=()=>{const v=scrollY>innerHeight*.8;tt.classList.toggle('show',v);tt.tabIndex=v?0:-1};
listen(window,'scroll',onS,{passive:true});onS();
listen(tt,'click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));


const SL=[{x:-6,y:2,s:30,r:-18},{x:74,y:-3,s:27,r:14},{x:78,y:64,s:29,r:28},{x:-3,y:67,s:25,r:-32}];
const list=document.getElementById('list'),plate=document.getElementById('plate'),ings=[...document.querySelectorAll('.ing')],dd=document.getElementById('dd'),dp=document.getElementById('dp'),info=document.getElementById('info');
Array.from(list.children).forEach((b,k)=>{listen(b,'click',()=>show(k));listen(b,'mouseenter',()=>matchMedia('(hover:hover)').matches&&show(k));listen(b,'focus',()=>show(k));});
let cur=-1,tl;
function show(k){
  if(k===cur)return;const first=cur<0;cur=k;const d=D[k];
  [...list.children].forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',String(j===k))});
  if(!HAS_GSAP){plate.src=IMG[d.pl];plate.alt=d.n;dd.textContent=d.d;dp.textContent="$"+d.p;ings.forEach((g,j)=>{const n=d.i[j];g.style.display=n?"":"none";if(n){g.src=IMG[n];const s=SL[j];Object.assign(g.style,{left:s.x+"%",top:s.y+"%",width:s.s+"%",transform:"rotate("+s.r+"deg)"})}});return;}
  tl&&tl.kill();
  tl=gsap.timeline();
  if(!first)tl.to([plate,...ings],{scale:.55,opacity:0,rotation:'+=50',duration:.3,ease:'power2.in'});
  tl.add(()=>{
    plate.src=IMG[d.pl];plate.alt=d.n;dd.textContent=d.d;dp.textContent='$'+d.p;
    ings.forEach((g,j)=>{const n=d.i[j];g.style.display=n?'':'none';if(n){g.src=IMG[n];const s=SL[j];gsap.set(g,{left:s.x+'%',top:s.y+'%',width:s.s+'%',rotation:s.r})}});
  });
  tl.fromTo(plate,{rotation:-100,scale:.6,opacity:0},{rotation:0,scale:1,opacity:1,duration:.9,ease:'expo.out'})
    .fromTo(ings.slice(0,d.i.length),{scale:0,opacity:0},{scale:1,opacity:1,duration:.7,stagger:.08,ease:'back.out(2)'},'<.15')
    .fromTo(info,{y:18,opacity:0},{y:0,opacity:1,duration:.5},'<');
}
show(0);

if(!RM&&HAS_GSAP){
  // hero intro
  gsap.timeline({defaults:{ease:'expo.out'}})
    .from('.hero .c',{yPercent:115,duration:1.3,stagger:.06})
    .from('.hplate',{rotation:-170,scale:.25,opacity:0,duration:1.8},'<.1')
    .from('.hing',{scale:0,opacity:0,rotation:()=>gsap.utils.random(-120,120),duration:1.1,stagger:.1,ease:'back.out(1.8)'},'<.5')
    .from('.hfoot',{y:24,opacity:0,duration:.9},'<.3');
  gsap.utils.toArray('.hing').forEach(el=>{
    gsap.to(el.firstElementChild,{y:'+=14',rotation:gsap.utils.random(-6,6),duration:gsap.utils.random(2.2,3.4),yoyo:true,repeat:-1,ease:'sine.inOut'});
    gsap.to(el,{y:()=>-innerHeight*el.dataset.d,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  });
  gsap.to('.hplate img',{rotation:140,scale:.82,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero h1',{scale:1.12,opacity:.4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  // marquee
  const m=document.querySelector('.mq-in');if(!m.dataset.duplicated){m.innerHTML+=m.innerHTML;m.dataset.duplicated='true';}
  gsap.to(m,{xPercent:-50,ease:'none',duration:28,repeat:-1});
  // headings
  document.querySelectorAll('.split').forEach(el=>{
    if(el.closest('.hero'))return;
    gsap.from(el.querySelectorAll('.c'),{yPercent:115,duration:1.1,stagger:.025,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}});
  });
  // room
  gsap.fromTo('.room .pic',{clipPath:'inset(22% 14% 22% 14% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:'.room',start:'top 85%',end:'top 10%',scrub:true}});
  gsap.fromTo('.room .pic img',{yPercent:-8},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.room',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.r1',{xPercent:16},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.room',start:'top 75%',end:'top 25%',scrub:true}});
  gsap.fromTo('.r2',{xPercent:-16},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.room',start:'top 75%',end:'top 25%',scrub:true}});
  // board
  gsap.fromTo('.bw .bd',{rotation:-60},{rotation:100,ease:'none',scrollTrigger:{trigger:'.share',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.utils.toArray('.si').forEach((el,i)=>gsap.fromTo(el,{y:60*(i+1),rotation:-20},{y:-40*(i+1),rotation:20,ease:'none',scrollTrigger:{trigger:'.share',start:'top bottom',end:'bottom top',scrub:true}}));
  // kitchen pin
  gsap.timeline({scrollTrigger:{trigger:'.make',start:'top top',end:'+=130%',scrub:true,pin:true,refreshPriority:1}})
    .fromTo('.mpic img',{scale:1.35},{scale:1,ease:'none',duration:3.4},0)
    .from('.mt span',{y:90,opacity:0,stagger:.9,duration:1,ease:'power3.out'},.2)
    .from('.mp',{opacity:0,y:30,duration:1},2.4);
  // also
  gsap.utils.toArray('.ac').forEach(c=>{
    gsap.from(c.querySelector('.aw'),{y:70,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 85%'}});
    gsap.fromTo(c.querySelector('img'),{rotation:-25,y:80,scale:.8},{rotation:15,y:-30,scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top 90%',end:'bottom 30%',scrub:true}});
  });
  // chef
  gsap.from('.arch',{clipPath:'inset(100% 0 0 0)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.arch',start:'top 80%'}});
  gsap.fromTo('.arch img',{yPercent:-8},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.arch',start:'top bottom',end:'bottom top',scrub:true}});
  // gather
  gsap.fromTo('.gpic img',{yPercent:-8,scale:1.12},{yPercent:0,scale:1,ease:'none',scrollTrigger:{trigger:'.gpic',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.gt span:first-child',{xPercent:-12},{xPercent:6,ease:'none',scrollTrigger:{trigger:'.gather',start:'top 70%',end:'bottom 60%',scrub:true}});
  gsap.fromTo('.gt span:last-child',{xPercent:12},{xPercent:-4,ease:'none',scrollTrigger:{trigger:'.gather',start:'top 70%',end:'bottom 60%',scrub:true}});
  // feast
  gsap.timeline({scrollTrigger:{trigger:'.feast',start:'top top',end:'+=120%',scrub:true,pin:true,refreshPriority:1}})
    .fromTo('.fpic',{clipPath:'circle(13% at 50% 50%)'},{clipPath:'circle(80% at 50% 50%)',ease:'none'});
}
}
