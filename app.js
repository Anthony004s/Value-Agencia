const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],C=window.VALUE_CONFIG,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=$('nav'),menu=$('#menu');menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>nav.classList.remove('open');
addEventListener('scroll',()=>$('#bar').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%',{passive:true});
$$('[data-wa]').forEach(a=>{if(C.whatsapp){a.href=`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(C[a.dataset.wa])}`;a.target='_blank';a.rel='noopener'}else{a.href='#contato';a.addEventListener('click',()=>{const t=$('#toast');t.textContent='O número de WhatsApp ainda será configurado.';t.style.display='block';setTimeout(()=>t.style.display='none',3500)})}});
if(!calm){$$('[data-depth]').forEach(e=>e.style.setProperty('--d',e.dataset.depth+'px'));addEventListener('pointermove',e=>{const s=document.documentElement.style;s.setProperty('--x',e.clientX/innerWidth-.5);s.setProperty('--y',e.clientY/innerHeight-.5)});
const rv=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('rv');rv.unobserve(x.target)}}));$$('section:not(.hero)>*').forEach(e=>{e.classList.add('rv');rv.observe(e)});
const co=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const n=+x.target.dataset.n,t0=performance.now(),f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1500));x.target.textContent=Math.round(n*k).toLocaleString('pt-BR');k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}));$$('[data-n]').forEach(e=>co.observe(e))}
const tabs=(s,fn)=>{const l=$$(s);l.forEach((b,i)=>b.onclick=()=>{l.forEach(x=>x.classList.toggle('on',x==b));fn(b,i)});l[0].click()};
tabs('.pil .tabs button',(b,i)=>$$('.pil .pane').forEach((p,n)=>p.hidden=n!=i));
tabs('.win button',b=>$('#shot').src=`assets/studio-${b.dataset.s}${b.dataset.s=='anuncios'?'':'-v2'}.webp`);
