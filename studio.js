(()=>{const tabs=[...document.querySelectorAll('.st-steps button')],scenes=[...document.querySelectorAll('.st-scene')];
const show=n=>{tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===n);t.classList.toggle('done',i<n)});scenes.forEach((s,i)=>s.classList.toggle('on',i===n))};
tabs.forEach((t,i)=>t.addEventListener('click',()=>show(i)));})();
