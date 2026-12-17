
export default function init({ gsap, ScrollTrigger, listen, createObserver, signal }) {
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const b=document.querySelector('.top');function update(){const show=scrollY>500;b.classList.toggle('show',show);b.tabIndex=show?0:-1}listen(window,'scroll',update,{passive:true});update();listen(b,'click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));if(!reduced&&'IntersectionObserver' in window){const obs=createObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');obs.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');obs.observe(el)}})}
}
