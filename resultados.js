(()=>{'use strict';
const app=document.querySelector('.rx-app');if(!app)return;
// Manifesto. mês: [período, faturamento, pedidos, ads, roas, título, contexto]
const CASES=[
{name:'Gestão e sustentabilidade',big:'R$ 98,6 mil',per:'Parceria desde o fim de set/2025',title:'De R$ 14 mil a quase R$ 100 mil mensais: gestão em todas as fases do negócio.',
sum:'Operação de cliente da Value. Outubro de 2025 foi o primeiro mês completo de gestão, em mais de um ano de acompanhamento. Somente os períodos documentados aparecem.',
ind:[['+560%','do primeiro mês de gestão ao recorde'],['R$ 98.670,05','melhor mês apresentado'],['+55,1%','no ticket médio, de agosto a dezembro parcial']],
m:[['2025-10',14954.76,345,null,null,'Início da gestão','Primeiro mês completo de acompanhamento, com R$ 14.954,76 em faturamento.'],
['2026-08',98670.05,1600,null,null,'Recorde de vendas','R$ 98.670,05 no mês, aproximadamente 560% acima do primeiro mês efetivo de gestão.'],
['2026-09',95226.04,1458,null,null,'Desafios operacionais','A cliente enfrentou dificuldades de disponibilidade de produtos. Por volta dos dias 22 a 24, o gráfico de visitantes mostra queda acentuada, compatível com o período de pausa informado pela cliente.'],
['2026-10',71225.91,956,null,null,'Impacto da falta de estoque','Segundo o contexto informado, os produtos ficaram indisponíveis por aproximadamente 15 dias. A queda de visitantes mostra o impacto na atividade da loja; sozinha, não comprova a situação do estoque.'],
['2026-11',69564.39,839,null,null,'Reestruturação comercial','Estabilização da operação e revisão dos preços de venda em conjunto com a cliente, buscando melhorar a rentabilidade.'],
['2026-12',28311.98,296,null,null,'Novo posicionamento','Após os reajustes, o ticket médio chegou a R$ 95,65, cerca de 55,1% acima de agosto. O foco é retomar o crescimento com sustentabilidade financeira. O efeito na margem depende da análise dos custos.']],
extra:'<div class="rx-pil"><div><h4>Value</h4><ul><li>Estratégia comercial</li><li>Gestão de publicidade</li><li>Otimização de anúncios</li><li>Análise de dados</li><li>Precificação estratégica</li></ul></div><span>50/50</span><div><h4>Lojista</h4><ul><li>Estoque</li><li>Produção</li><li>Logística</li><li>Estrutura de custos</li><li>Disponibilidade de produtos</li></ul></div></div><p class="rx-msg">Uma gestão preparada precisa caminhar junto de uma operação preparada.</p><p class="rx-hint">50/50 representa responsabilidade compartilhada, não uma divisão medida dos resultados.</p>'},
{name:'Escala de uma segunda operação',big:'R$ 502 mil',per:'Gestão desde mai/2026',title:'De R$ 11 mil a mais de R$ 500 mil em faturamento mensal.',
sum:'Conta secundária do mesmo empresário do Case 03. A Value assumiu em maio de 2026; junho foi o primeiro mês completo.',
ind:[['43,5×','o faturamento de maio, no mês de pico'],['R$ 502.839,79','melhor mês'],['+41%','de novembro a dezembro parcial']],
m:[['2026-05',11567.6,214,null,null,'Início do acompanhamento','Mês em que a Value assumiu a operação.'],
['2026-06',55766.09,901,null,null,'Primeiro mês completo','Faturamento superior a R$ 55 mil.'],
['2026-07',51785.53,890,null,null,'Construção','Construção e evolução da operação.'],
['2026-08',68393.71,1197,4501.76,14.7,'Evolução','Construção e evolução da operação.'],
['2026-09',157803.01,1969,6562.71,21.28,'Acima de R$ 150 mil','Superação da marca de R$ 150 mil.'],
['2026-10',502839.79,5474,21144.3,21.13,'Recorde','Recorde de R$ 502.839,79.'],
['2026-11',300093.11,3081,13255.87,24.17,'Retração','Retração após mudanças simultâneas nas diretrizes de ROAS, TACOS e ticket médio, solicitadas pelo empresário.'],
['2026-12',423432.76,4604,null,null,'Recuperação','Retomada das estratégias e recuperação ainda na parcial do mês.']]},
{name:'Operação milionária',big:'R$ 1,49 milhão',per:'Gestão desde 27/mai/2026',title:'De R$ 587 mil a quase R$ 1,5 milhão mensais.',
sum:'Conta principal do mesmo empresário do Case 02. A gestão começou em 27 de maio de 2026; junho foi o primeiro mês completo.',
ind:[['+154%','de maio ao recorde de setembro'],['+61%','de novembro a dezembro parcial'],['26,89x','de ROAS em dezembro, até 24/12']],
m:[['2026-05',587463.34,9612,null,null,'Entrada da Value','A Value entrou na operação em 27/05.'],
['2026-06',903795.79,13881,null,null,'Primeiro mês completo','Aproximadamente R$ 904 mil.'],
['2026-07',955024.74,14126,35114.5,20.3,'Evolução','Evolução para R$ 955 mil.'],
['2026-08',1309198.26,19594,54765.39,20.92,'Acima de R$ 1,3 milhão','Superação da marca de R$ 1,3 milhão.'],
['2026-09',1489739.18,21194,61949.6,20.67,'Recorde','Recorde de R$ 1.489.739,18.'],
['2026-10',1192142.28,16446,34876.02,23.24,'Primeiro mês de redução','Após mudanças simultâneas nas metas de TACOS, ROAS e ticket médio, o faturamento começou a cair.'],
['2026-11',870049.08,10951,32194.87,24.08,'Segundo mês de redução','Segundo mês consecutivo de queda após as mudanças nas metas.'],
['2026-12',1402155.98,18351,35685.1,26.89,'Retomada','Com autorização do empresário, a Value retomou as estratégias, e a operação recuperou o patamar de R$ 1,4 milhão ainda na parcial.']],
extra:'<p class="rx-msg">Uma operação saudável equilibra faturamento, investimento, posicionamento comercial e rentabilidade. A eficiência publicitária não deve ser analisada isoladamente.</p>'},
{name:'Crescimento em três meses',big:'R$ 130 mil',per:'Gestão desde out/2026',title:'De R$ 17 mil a R$ 130 mil nos primeiros três meses de gestão.',
sum:'Setembro, marcado com borda tracejada, é o período anterior à gestão da Value.',
ind:[['+650%','sobre o mês anterior à gestão'],['4,62x → 12,70x','de ROAS'],['3.127','pedidos na parcial de dezembro']],
m:[['2026-09',17365.93,458,1173.77,4.62,'Antes da Value','Faturamento de R$ 17.365,93 e ROAS de 4,62x.'],
['2026-10',44714.46,1075,3548.94,11.86,'Primeiro mês de gestão','Faturamento de R$ 44.714,46 e ROAS de 11,86x.'],
['2026-11',85031.62,2188,8606.94,10.6,'Segundo mês de gestão','Faturamento de R$ 85.031,62, com crescimento no volume de pedidos.'],
['2026-12',130174.63,3127,8793,12.7,'Terceiro mês de gestão','Faturamento parcial de R$ 130.174,63, com mais de 3.100 pedidos e ROAS de 12,70x.']]}];
const NOMES=['','Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const mes=p=>`${NOMES[+p.slice(5)]}/${p.slice(2,4)}`,partial=p=>p==='2026-12';
const br=(n,d=2)=>n.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const path=(c,p,t)=>`assets/resultados/case-0${c+1}/${p}${partial(p)?'-parcial':''}-${t}.jpeg`;
const label=(c,i,t)=>`Case 0${c+1}, ${mes(CASES[c].m[i][0])}, painel de ${t==='ads'?'Ads':'faturamento'} da Shopee`;
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const btn=(html,cls,fn,aria)=>{const b=el('button',cls,html);b.type='button';b.onclick=fn;if(aria)b.setAttribute('aria-label',aria);return b};
let c=0,i=0,t='faturamento',near=false;
const cases=el('div','rx-cases'),head=el('div','rx-head'),time=el('div','rx-time'),types=el('div','rx-type'),stage=el('div','rx-stage'),nav=el('div','rx-nav'),cap=el('div','rx-cap'),extra=el('div');
const img=el('img');img.decoding='async';
const shot=btn('','rx-shot',()=>open(),'Ampliar captura');shot.append(img);stage.append(shot);
const prev=btn('‹','',()=>go(i-1),'Mês anterior'),next=btn('›','',()=>go(i+1),'Próximo mês'),count=el('span');nav.append(prev,count,next);
cap.setAttribute('aria-live','polite');
app.append(cases,head,time,types,stage,nav,cap,extra);
CASES.forEach((k,n)=>cases.append(btn(`<span>Case 0${n+1} · ${k.name}</span><b>${k.big}</b><small>${k.per}</small>`,'rx-case',()=>pick(n))));
function pick(n){c=n;i=0;t='faturamento';const k=CASES[c];
 [...cases.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===c));
 head.innerHTML=`<h3>${k.title}</h3><p>${k.sum}</p><div class="rx-ind">${k.ind.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
 time.replaceChildren(...k.m.map((m,j)=>btn(mes(m[0])+(partial(m[0])?' (parcial)':''),c===3&&j===0?'before':'',()=>go(j))));
 extra.innerHTML=k.extra||'';show()}
function go(n){if(n<0||n>=CASES[c].m.length)return;i=n;show()}
function preload(){if(!near)return;[i-1,i+1].forEach(j=>{const m=CASES[c].m[j];if(m)new Image().src=path(c,m[0],t==='ads'&&m[3]!=null?'ads':'faturamento')})}
function show(){const k=CASES[c],[p,fat,ped,ads,roas,tit,txt]=k.m[i];if(ads==null)t='faturamento';
 [...time.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 types.replaceChildren();if(k.m.some(m=>m[3]!=null))['faturamento','ads'].forEach(x=>{const off=x==='ads'&&ads==null,b=btn(x==='ads'?(off?'Ads (sem captura neste mês)':'Ads'):'Faturamento','',()=>{t=x;show()});b.disabled=off;b.setAttribute('aria-pressed',x===t);types.append(b)});
 img.alt=label(c,i,t);if(near){img.src=path(c,p,t);preload()}
 prev.disabled=!i;next.disabled=i===k.m.length-1;count.textContent=`${i+1} de ${k.m.length} · toque na imagem para ampliar`;
 const facts=t==='ads'?`Investimento em Ads: R$ ${br(ads)} · ROAS ${br(roas)}x`:`Faturamento: R$ ${br(fat)} · ${br(ped,0)} pedidos${c===0?` · Ticket médio: R$ ${br(fat/ped)}`:''}`;
 const note=(partial(p)?`Dezembro é parcial: ${t==='ads'?'Ads até 24/12':'faturamento até 23/12'}. `:'')+(t==='ads'?'“Vendas” neste painel são as atribuídas aos anúncios pela Shopee, não as vendas totais da loja. ROAS não é margem de lucro.':'Faturamento não é lucro.');
 cap.innerHTML=`<h4>${mes(p)}: ${tit}</h4><p class="rx-facts">${facts}</p><p>${txt}</p><p class="rx-hint">${note}</p>`}
function swipe(area,fn,ok){let x,y;area.addEventListener('touchstart',e=>{x=e.touches.length===1&&ok()?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true});
 area.addEventListener('touchend',e=>{if(x==null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>1.5*Math.abs(dy))fn(dx<0?1:-1)},{passive:true})}
swipe(stage,d=>go(i+d),()=>true);
// Visualizador
const d=el('dialog','rx-dlg rx-view'),body=el('div');
body.innerHTML='<h3 class="rx-report-title" id="rx-vt"></h3><div class="rx-tools"></div><p class="rx-resolution"></p><div class="rx-scroll" tabindex="0"><img></div>';
d.setAttribute('aria-labelledby','rx-vt');d.append(btn('Fechar ✕','rx-x',()=>d.close()),body);document.body.append(d);
const [title,tools,res,scroll]=body.children,big=scroll.firstChild,zoom=el('output','rx-zoom'),link=el('a','','Abrir original ↗');
link.target='_blank';link.rel='noopener';
let list=[],pos=0,scale=1,fit=true;
function render(s){if(!big.naturalWidth)return;scale=fit?Math.min(1,scroll.clientWidth/big.naturalWidth):Math.max(.2,Math.min(4,s));
 big.style.width=Math.floor(big.naturalWidth*scale)+'px';zoom.textContent=Math.round(scale*100)+'%';
 res.textContent=`${big.naturalWidth} × ${big.naturalHeight} px${scale>1?' · ampliação digital, sem detalhes novos':''}`}
const z=f=>{const s=scale*f;fit=false;render(s)};
const back=btn('‹','',()=>view(pos-1),'Captura anterior'),fwd=btn('›','',()=>view(pos+1),'Próxima captura');
tools.append(back,fwd,btn('−','',()=>z(.8),'Reduzir'),zoom,btn('+','',()=>z(1.25),'Ampliar'),btn('Ajustar','',()=>{fit=true;render()}),btn('100%','',()=>{fit=false;render(1)}),link);
function view(n){if(n<0||n>=list.length)return;pos=n;const [j,x]=list[n],src=path(c,CASES[c].m[j][0],x);i=j;t=x;show();
 fit=true;title.textContent=`${label(c,j,x)} (${n+1}/${list.length})`;big.alt=label(c,j,x);res.textContent='Carregando…';big.removeAttribute('style');big.src=src;link.href=src;scroll.scrollTo(0,0);back.disabled=!n;fwd.disabled=n===list.length-1}
big.onload=()=>render(scale);big.onerror=()=>res.textContent='Não foi possível carregar a imagem.';
function open(){list=CASES[c].m.flatMap((m,j)=>m[3]!=null?[[j,'faturamento'],[j,'ads']]:[[j,'faturamento']]);d.showModal();document.documentElement.classList.add('rx-lock');view(list.findIndex(([j,x])=>j===i&&x===t))}
d.addEventListener('close',()=>document.documentElement.classList.remove('rx-lock'));
d.addEventListener('keydown',e=>{e.stopPropagation();const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(s&&fit){e.preventDefault();view(pos+s)}});
swipe(scroll,s=>view(pos+s),()=>fit);
new ResizeObserver(()=>{if(d.open&&fit)render()}).observe(scroll);
pick(0);
new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();near=true;show()}},{rootMargin:'400px'}).observe(app);
})();
