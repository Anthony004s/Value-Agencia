(()=>{'use strict';
const M=['Mai','Jun','Jul','Ago','Set','Out','Nov','Dez*'];
// linha: [mês, faturamento, pedidos, ads, roas, fase]
const rows=(v,p,a,r,f)=>v.map((x,i)=>[M[i],x,p[i],a[i],r[i],f(i)]);
const br=(n,d=2)=>n.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const R=n=>'R$ '+br(n), pct=(a,b)=>'+'+br((b/a-1)*100,1)+'%';
const phase=i=>i<5?'g':i<7?'d':'r';
const c1=[['Set',17365.93,458,1173.77,4.62,'n'],['Out',44714.46,1075,3548.94,11.86,'g'],['Nov',85031.62,2188,8606.94,10.60,'g'],['Dez*',130174.63,3127,8793,12.70,'g']];
const c2=rows([587463.34,903795.79,955024.74,1309198.26,1489739.18,1192142.28,870049.08,1402155.98],[9612,13881,14126,19594,21194,16446,10951,18351],[null,null,35114.50,54765.39,61949.60,34876.02,32194.87,35685.10],[null,null,20.30,20.92,20.67,23.24,24.08,26.89],phase);
const c3=rows([11567.60,55766.09,51785.53,68393.71,157803.01,502839.79,300093.11,423432.76],[214,901,890,1197,1969,5474,3081,4604],[null,null,null,4501.76,6562.71,21144.30,13255.87,8729.91],[null,null,null,14.70,21.28,21.13,24.17,25.30],i=>i<6?'g':i<7?'d':'r');
const c4=[['Out/25',14954.76,345],['Ago/26',98670.05,1600],['Set',95226.04,1458],['Out',71225.91,956],['Nov',69564.39,839],['Dez*',28311.98,296]].map((x,i)=>[x[0],x[1],x[2],null,null,i<2?'g':'d']);
const L={n:'Antes da Value',g:'Crescimento',d:'Retração',r:'Recuperação'};
const cases=[
{k:'Crescimento acelerado',t:'De R$ 17 mil a R$ 130 mil nos primeiros 3 meses de gestão.',v:R(c1[3][1]),vl:'Dezembro parcial',g:pct(c1[0][1],c1[3][1]),gl:'setembro → parcial de dezembro',p:'Gestão desde outubro de 2026 (3º mês)',d:c1,l:{n:'Antes da Value',g:'Com a Value'},
 i:[['Crescimento aproximado','650%'],['ROAS','4,62x → 12,70x'],['Pedidos na parcial','3.127']],
 x:['A operação iniciou o acompanhamento da Value em outubro de 2026. A partir da gestão estratégica, apresentou crescimento expressivo no faturamento, volume de pedidos e retorno atribuído aos anúncios.','Setembro, em tom neutro, é o mês anterior ao início da gestão.']},
{k:'Mesmo empresário · conta principal',t:'De R$ 587 mil a uma operação de quase R$ 1,5 milhão mensais.',v:R(c2[4][1]),vl:'Melhor mês: setembro',g:pct(c2[0][1],c2[4][1]),gl:'maio → setembro',p:'Gestão desde maio de 2026 (8 meses)',d:c2,l:L,
 i:[['Melhor mês','R$ 1,48 milhão'],['Recuperação nov → dez parcial',pct(c2[6][1],c2[7][1])],['Dezembro parcial','R$ 1,4 milhão']],
 x:['Após um período de crescimento, o empresário solicitou mudanças simultâneas nas metas de TACOS, ROAS e ticket médio. As mudanças foram acompanhadas por dois meses consecutivos de redução no faturamento.','Com a autorização do empresário, a Value retomou suas estratégias de gestão, e a operação voltou ao patamar de R$ 1,4 milhão ainda na parcial de dezembro.','Decisões estratégicas precisam equilibrar eficiência publicitária, faturamento e posicionamento comercial.']},
{k:'Mesmo empresário · conta secundária',t:'De R$ 11 mil a mais de R$ 500 mil em faturamento mensal.',v:R(c3[5][1]),vl:'Pico: outubro',g:br(c3[5][1]/c3[0][1],1)+'×',gl:'o faturamento de maio, no pico',p:'Gestão desde maio de 2026 (8 meses)',d:c3,l:L,
 i:[['Mês de pico','R$ 502 mil'],['Recuperação nov → dez parcial',pct(c3[6][1],c3[7][1])],['ROAS em dez parcial','25,30x']],
 x:['Além da operação principal, a Value também assumiu o desenvolvimento de uma segunda conta, independente, do mesmo empresário. Ela cresceu de cerca de R$ 11 mil para mais de R$ 500 mil mensais.','Assim como na operação principal, mudanças simultâneas nas diretrizes estratégicas foram acompanhadas por redução de faturamento. Após a retomada das estratégias, a recuperação veio já no mês seguinte.']},
{k:'Gestão e operação',t:'Uma grande estratégia também precisa de uma grande operação.',v:R(c4[1][1]),vl:'Recorde: agosto de 2026',g:pct(c4[0][1],c4[1][1]),gl:'outubro/25 → recorde',p:'Parceria desde o fim de setembro de 2025',d:c4,l:{g:'Até o recorde',d:'Após o recorde'},
 i:[['Recorde mensal','R$ 98,6 mil'],['Ticket médio ago → dez parcial','+55,1%'],['Ticket em dez parcial','R$ 95,65']],
 x:['Outubro de 2025: primeiro mês completo de gestão. Agosto de 2026: recorde de faturamento.','Setembro de 2026: dificuldades de abastecimento e necessidade de zerar o estoque ao final do mês. Outubro de 2026: produtos indisponíveis por aproximadamente 15 dias, impactando o volume de vendas.','Novembro de 2026: revisão de preços em conjunto com a cliente, buscando melhorar a rentabilidade. Dezembro: aumento do ticket médio após os reajustes. Para saber se a margem de lucro aumentou, ainda é preciso analisar os custos.','Somente os períodos documentados aparecem no gráfico.'],
 pil:[['Value Agência',['Gestão estratégica','Gestão de publicidade','Otimização de anúncios','Inteligência de dados','Posicionamento comercial','Acompanhamento de indicadores']],['Operação do cliente',['Disponibilidade de produtos','Gestão de estoque','Capacidade produtiva','Logística e expedição','Qualidade dos produtos','Estrutura de custos']]]}];
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
function chart(c,key,big){const max=Math.max(...c.d.map(r=>r[key])),box=el('div','rx-chart'+(big?' big':''));
 const bars=el('div','rx-bars');const out=el('p','rx-read');out.setAttribute('aria-live','polite');
 c.d.forEach((r,i)=>{const b=el(big?'button':'span','rx-bar '+r[5]+(r[0]==='Dez*'?' part':''),`<i style="height:${r[key]/max*100}%;--i:${i}"></i><small>${r[0]}</small>`);
  if(c===cases[3]&&i===1)b.classList.add('gap');
  if(big){b.type='button';const s=`${r[0].replace('*',' (parcial)')}: ${key===1?R(r[1]):br(r[2],0)+' pedidos'}`;b.setAttribute('aria-label',s);b.onclick=b.onfocus=b.onmouseenter=()=>{out.textContent=s;bars.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on')}}
  bars.append(b)});
 box.append(bars);
 if(big){out.textContent='Toque em uma barra para ver o valor.';box.append(out,el('p','rx-leg',Object.entries(c.l).map(([k,v])=>`<span class="${k}">${v}</span>`).join('')+'<span>* parcial</span>'))}
 else box.setAttribute('aria-hidden','true');
 return box}
function dialog(cls){const d=el('dialog','rx-dlg '+cls),x=el('button','rx-x','Fechar ✕');x.type='button';x.onclick=()=>d.close();const body=el('div');d.append(x,body);document.body.append(d);
 d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('close',()=>{if(!document.querySelector('.rx-dlg[open]'))document.documentElement.classList.remove('rx-lock')});
 return{d,body,open(){d.showModal();d.scrollTop=0;document.documentElement.classList.add('rx-lock')}}}
const info=dialog('rx-info'),view=dialog('rx-view');
function report(n){
 const src=`assets/resultados/case-${n}.webp`;
 view.body.innerHTML=`<h3 class="rx-report-title" id="rx-report-title">Relatório de resultados · Case 0${n}</h3><div class="rx-tools"><button type="button" data-z="-1" aria-label="Reduzir imagem">−</button><output class="rx-zoom" aria-live="polite">—</output><button type="button" data-z="1" aria-label="Ampliar imagem">+</button><button type="button" data-mode="fit">Ajustar</button><button type="button" data-mode="native">100%</button><a href="${src}" target="_blank" rel="noopener">Abrir original ↗</a><button type="button" class="rx-data-toggle" aria-pressed="false">Dados em texto</button></div><p class="rx-resolution" aria-live="polite">Carregando imagem original…</p><div class="rx-scroll" tabindex="0" aria-label="Imagem original, área com rolagem"><img alt="Relatório de resultados do case ${n}, com os painéis da Shopee" decoding="async"></div><div class="rx-report-data" hidden><h4>Histórico mensal</h4>${historyTable(cases[n-1])}</div>`;
 view.d.setAttribute('aria-labelledby','rx-report-title');
 const scroll=view.body.querySelector('.rx-scroll'),img=scroll.querySelector('img'),out=view.body.querySelector('.rx-zoom'),status=view.body.querySelector('.rx-resolution'),data=view.body.querySelector('.rx-report-data'),toggle=view.body.querySelector('.rx-data-toggle');
 const zoomControls=[...view.body.querySelectorAll('[data-z],[data-mode]')];
 let mode='fit',scale=1;
 function render(next,anchor=true){
  if(!img.naturalWidth||scroll.hidden)return;
  const oldW=img.getBoundingClientRect().width,oldH=img.getBoundingClientRect().height;
  const x=oldW>scroll.clientWidth?(scroll.scrollLeft+scroll.clientWidth/2)/oldW:.5;
  const y=oldH?(scroll.scrollTop+scroll.clientHeight/2)/oldH:0;
  scale=Math.max(.1,Math.min(4,next));
  img.style.width=Math.max(1,Math.round(img.naturalWidth*scale))+'px';
  out.textContent=Math.round(scale*100)+'%';
  status.textContent=`${img.naturalWidth} × ${img.naturalHeight} px · ${scale>1?'Ampliação digital: não acrescenta resolução ao original.':'Resolução original preservada.'}`;
  if(anchor){scroll.scrollLeft=x*img.offsetWidth-scroll.clientWidth/2;scroll.scrollTop=y*img.offsetHeight-scroll.clientHeight/2}
  else{scroll.scrollLeft=0;scroll.scrollTop=0}
  zoomControls.forEach(b=>{b.disabled=scroll.hidden||(b.dataset.z==='-1'&&scale<=.10001)||(b.dataset.z==='1'&&scale>=3.9999)});
 }
 const fit=()=>Math.min(1,scroll.clientWidth/img.naturalWidth);
 zoomControls.forEach(b=>{b.disabled=true;b.onclick=()=>{
  mode=b.dataset.mode||'manual';
  if(mode==='fit')render(fit(),false);
  else if(mode==='native')render(1);
  else render(scale*(b.dataset.z==='1'?1.25:.8));
 }});
 toggle.onclick=()=>{
  const reading=data.hidden;
  data.hidden=!reading;scroll.hidden=reading;toggle.setAttribute('aria-pressed',String(reading));toggle.textContent=reading?'Ver imagem':'Dados em texto';
  zoomControls.forEach(b=>b.disabled=reading||!img.naturalWidth);
  out.hidden=reading;status.hidden=reading;
  if(!reading&&img.naturalWidth)render(mode==='fit'?fit():scale,false);
 };
 img.addEventListener('load',()=>{if(view.d.open&&!scroll.hidden)render(fit(),false)},{once:true});
 img.addEventListener('error',()=>{status.textContent='Não foi possível carregar a imagem. Consulte os dados em texto ou tente abrir o original.'},{once:true});
 view.open();
 const ro=new ResizeObserver(()=>{if(mode==='fit'&&img.naturalWidth&&!scroll.hidden)render(fit(),false)});
 ro.observe(scroll);
 view.d.addEventListener('close',()=>ro.disconnect(),{once:true});
 img.src=src;
}

const btn=(t,cls,fn)=>{const b=el('button',cls,t);b.type='button';b.onclick=fn;return b};
function historyTable(c){
 const ads=c!==cases[3],head=['Mês','Faturamento','Pedidos'].concat(ads?['Investimento em Ads','ROAS']:['Ticket médio']);
 const cells=r=>[r[0].replace('*',' (parcial)'),R(r[1]),br(r[2],0)].concat(ads?[r[3]==null?'Não informado':R(r[3]),r[4]==null?'Não informado':br(r[4])+'x']:[R(Math.round(r[1]/r[2]*100)/100)]);
 return `<table><thead><tr>${head.map(t=>`<th>${t}</th>`).join('')}</tr></thead><tbody>${c.d.map(r=>`<tr>${cells(r).map((v,i)=>`<td data-l="${head[i]}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="rx-hint">Parcial de dezembro: faturamento até 23/12${ads?' e Ads até 24/12. ROAS é o valor em vendas atribuído aos anúncios por real investido, não é margem de lucro':''}. Faturamento não é lucro.</p>`;
}
function detail(c,n){const B=info.body;B.innerHTML=`<small class="rx-k">Case 0${n} · ${c.k}</small><h3>${c.t}</h3><p class="rx-per">${c.p}</p><div class="rx-ind">${c.i.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`;
 const tabs=el('div','rx-tabs'),hold=el('div');const set=(k,b)=>{hold.replaceChildren(chart(c,k,true));tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
 [['Faturamento',1],['Pedidos',2]].forEach(([t,k])=>{const b=btn(t,'',()=>set(k,b));tabs.append(b)});B.append(tabs,hold);set(1,tabs.firstChild);
 B.insertAdjacentHTML('beforeend','<h4>Contexto estratégico</h4>'+c.x.map(t=>`<p>${t}</p>`).join(''));
 if(c.pil)B.insertAdjacentHTML('beforeend',`<div class="rx-pil">${c.pil.map(([t,l])=>`<div><h4>${t}</h4><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('<span aria-hidden="true">50<br>50</span>')}</div><p class="rx-msg">O crescimento sustentável acontece quando gestão e operação trabalham na mesma direção.</p><p class="rx-hint">50/50 representa responsabilidade compartilhada, não uma divisão medida dos resultados.</p>`);
 B.insertAdjacentHTML('beforeend','<h4>Histórico mensal</h4>'+historyTable(c));
 B.append(btn('Visualizar relatório de resultados','btn',()=>report(n)));info.open()}
const grid=document.querySelector('.rx-grid');
cases.forEach((c,i)=>{const a=el('article','rx-card'+(i===3?' alt':''),`<small class="rx-k">Case 0${i+1} · ${c.k}</small><h3>${c.t}</h3><div class="rx-num"><div><b>${c.v}</b><span>${c.vl}</span></div><div><b class="up">${c.g}</b><span>${c.gl}</span></div></div><p class="rx-per">${c.p}</p>`);
 const act=el('div','rx-act');act.append(btn('Explorar case','btn',()=>detail(c,i+1)),btn('Visualizar relatório de resultados','btn ghost',()=>report(i+1)));a.append(chart(c,1),act);grid.append(a)});
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('go');io.unobserve(x.target)}}),{threshold:.15});grid.querySelectorAll('.rx-card').forEach(a=>io.observe(a));
})();
