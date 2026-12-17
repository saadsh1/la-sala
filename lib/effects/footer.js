export default function init({listen,signal}) {

(()=>{const footer=document.querySelector('.site-footer'),mark=footer?.querySelector('.site-footer__wordmark');if(!mark)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)');let scheduled=false;
function paint(){scheduled=false;if(signal.aborted)return;if(reduce.matches){mark.style.setProperty('--footer-x','0px');mark.style.setProperty('--footer-y','0px');mark.style.setProperty('--footer-opacity','1');return}const r=mark.getBoundingClientRect(),vh=innerHeight,range=Math.max(85,Math.min(r.height*.85,vh*.52));let progress=Math.max(0,Math.min(1,(vh-r.top)/range));if(document.documentElement.scrollHeight-vh-scrollY<=3)progress=1;const eased=1-Math.pow(1-progress,2);mark.style.setProperty('--footer-x',(-Math.min(r.width*.09,110)*(1-eased))+'px');mark.style.setProperty('--footer-y',((1-eased)*110)+'%');mark.style.setProperty('--footer-opacity',String(Math.min(1,.35+progress*1.25)));}
function queue(){if(signal.aborted)return;if(!scheduled){scheduled=true;requestAnimationFrame(paint)}}listen(window,'scroll',queue,{passive:true});listen(window,'resize',queue,{passive:true});listen(window,'load',queue);if(document.fonts)document.fonts.ready.then(queue);listen(reduce,'change',queue);queue();})();

}
