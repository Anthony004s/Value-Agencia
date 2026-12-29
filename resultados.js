(()=>{'use strict';
const app=document.querySelector('.rx-app');if(!app)return;
// Manifesto. mês: [período, faturamento, pedidos, ads, roas, título, contexto]
const SHOPEE=[
{name:'Crescimento consistente',big:'R$ 283 mil',per:'Abr a set/2026',title:'De R$ 53 mil a R$ 283 mil em faturamento mensal.',
sum:'Seis meses apresentados, de abril a setembro de 2026, incluindo o mês de entrada do cliente. A operação saiu de R$ 53.166,26 em abril para R$ 283.626,06 em setembro.',
ind:[['+433,47%','de faturamento de abril a setembro (5,33×)'],['+205,28%','em pedidos, chegando a 3.758 em setembro'],['15,38x','de ROAS em setembro']],
m:[['2026-04',53166.26,1231,null,null,'Início da parceria','Faturamento de R$ 53.166,26 no mês de entrada da operação.'],
['2026-05',74031.77,1163,null,null,'Primeira evolução','Crescimento de 39,25% no faturamento em relação a abril.'],
['2026-06',109702.76,1406,null,null,'Superação dos R$ 100 mil','A operação atingiu R$ 109.702,76, 48,18% acima de maio.'],
['2026-07',118832.03,1540,7072.16,14.88,'Continuidade do crescimento','Faturamento de R$ 118.832,03 (+8,32%), acompanhado de ROAS de 14,88x.'],
['2026-08',204753.56,2609,8190.82,16.16,'Aceleração comercial','Crescimento de 72,31% sobre julho, superando R$ 200 mil e alcançando ROAS de 16,16x.'],
['2026-09',283626.06,3758,11986.12,15.38,'Maior faturamento do período apresentado','R$ 283.626,06 em faturamento (+38,52%), 3.758 pedidos e ROAS de 15,38x.']]},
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
{before:true,name:'Crescimento em três meses',big:'R$ 130 mil',per:'Gestão desde out/2026',title:'De R$ 17 mil a R$ 130 mil nos primeiros três meses de gestão.',
sum:'Setembro, marcado com borda tracejada, é o período anterior à gestão da Value.',
ind:[['+650%','sobre o mês anterior à gestão'],['4,62x → 12,70x','de ROAS'],['3.127','pedidos na parcial de dezembro']],
m:[['2026-09',17365.93,458,1173.77,4.62,'Antes da Value','Faturamento de R$ 17.365,93 e ROAS de 4,62x.'],
['2026-10',44714.46,1075,3548.94,11.86,'Primeiro mês de gestão','Faturamento de R$ 44.714,46 e ROAS de 11,86x.'],
['2026-11',85031.62,2188,8606.94,10.6,'Segundo mês de gestão','Faturamento de R$ 85.031,62, com crescimento no volume de pedidos.'],
['2026-12',130174.63,3127,8793,12.7,'Terceiro mês de gestão','Faturamento parcial de R$ 130.174,63, com mais de 3.100 pedidos e ROAS de 12,70x.']]}];
// Mercado Livre e TikTok Shop. período: [arquivo, rótulo, vendas brutas, unidades, vendas, visitas, título, contexto]
const ML=[
{name:'Operação milionária',big:'R$ 1.007.162',per:'Mai/26 a 01/10/26',title:'De R$ 525 mil a mais de R$ 1 milhão em vendas brutas.',sum:'Evolução expressiva nos períodos analisados, com retração em julho e mais de R$ 1 milhão no último período documentado.',
m:[['2026-05','Mai/26',525217,2179,1610,61883,'Primeiro período apresentado'],['2026-06','Jun/26',708573,2262,1579,76965,'Alta nas vendas brutas'],['2026-07','Jul/26',608993,1652,1282,61466,'Retração no período'],['2026-08','Ago/26',640999,2350,1785,94556,'Retomada da alta'],['2026-09-01-a-10-01','01/09 a 01/10',1007162,3726,2800,106170,'Acima de R$ 1 milhão']]},
{name:'Crescimento consistente',big:'R$ 321.573',per:'01/05 a set/26',title:'De R$ 131 mil a mais de R$ 320 mil em vendas brutas.',sum:'Crescimento consecutivo de vendas brutas nos períodos documentados, superando R$ 320 mil em setembro.',
m:[['2026-05-01-a-06-01','01/05 a 01/06',131120,1168,828,18819,'Primeiro período apresentado'],['2026-06','Jun/26',195697,1186,850,22888,'Alta nas vendas brutas'],['2026-07','Jul/26',221808,1466,1059,30032,'Nova alta'],['2026-08','Ago/26',224907,1805,1226,32953,'Leve alta'],['2026-09','Set/26',321573,1738,1245,45191,'Acima de R$ 320 mil']]},
{name:'Desenvolvimento comercial',big:'R$ 75.274',per:'Set a 27/12/26',title:'De R$ 16 mil a mais de R$ 75 mil em vendas brutas.',sum:'Aceleração comercial nos últimos meses do ano, com mais de R$ 75 mil até 27 de dezembro.',
m:[['2026-09','Set/26',16143,266,160,13307,'Primeiro período apresentado'],['2026-10','Out/26',17485,218,157,14776,'Alta nas vendas brutas'],['2026-11','Nov/26',41230,481,332,25166,'Aceleração'],['2026-12-parcial','Dez/26 (até 27/12)',75274,891,617,33586,'Parcial de dezembro']]},
{name:'Escala acelerada',big:'R$ 104.907',per:'Jul a 22/12/26',title:'De R$ 7 mil a mais de R$ 100 mil em vendas brutas.',sum:'De R$ 7.626 em julho a mais de R$ 100 mil ainda na parcial de dezembro.',
m:[['2026-07','Jul/26',7626,113,111,7748,'Primeiro período apresentado'],['2026-08','Ago/26',35095,511,505,24020,'Alta nas vendas brutas'],['2026-09','Set/26',41891,606,605,38669,'Nova alta'],['2026-10','Out/26',55148,793,784,42865,'Acima de R$ 55 mil'],['2026-11','Nov/26',64653,984,976,51388,'Acima de R$ 64 mil'],['2026-12-parcial','Dez/26 (até 22/12)',104907,1410,1402,63007,'Acima de R$ 100 mil']]}];
ML.forEach(k=>{const u=k.m[k.m.length-1],n=v=>v.toLocaleString('pt-BR');k.ind=[['R$ '+n(u[2]),'em vendas brutas no último período'],[n(u[3]),'unidades vendidas'],[n(u[4]),'vendas'],[n(u[5]),'visitas']]});
// TikTok Shop. período: [arquivo, rótulo, GMV, itens, pedidos, ads, título, contexto]
// ads: [investimento, receita atribuída, ROI] ou null. GMV em texto quando o painel abrevia.
// Para incluir Ads depois: preencher o 6º campo e salvar <pasta>/case-0N/<arquivo>-ads.jpeg
const TIKTOK=[
{before:true,name:'Escala comercial',big:'R$ 489,6 mil',per:'Set a nov/26',title:'De R$ 317 mil para R$ 489 mil em vendas mensais.',sum:'Uma operação com volume expressivo de vendas, com evolução comercial e ganhos de eficiência nos anúncios. Setembro (borda tracejada) é o cenário de chegada da conta, não o primeiro mês completo de gestão.',
ind:[['+54,1%','de crescimento no GMV'],['R$ 489,6 mil','de GMV em novembro'],['15.374','pedidos em novembro'],['29,52x','maior ROI nos relatórios de Ads']],
m:[['2026-09','Set/26','R$ 317.615,85',10985,10442,[9988.92,213217.79,21.35],'Chegada da conta','Cenário da operação na chegada à Value.'],
['2026-10','Out/26','R$ 403,8 mil',13440,12849,[8326.8,245797.89,29.52],'Evolução comercial','GMV acima de setembro, com o maior ROI do período.'],
['2026-11','Nov/26','R$ 489,6 mil',16167,15374,[9927.97,270168.41,27.21],'Maior GMV do período','R$ 489,6 mil de GMV e 15.374 pedidos.']]},
{badge:'Sem Ads',name:'Crescimento sem Ads',big:'R$ 37.487,71',per:'Ago a nov/26',title:'De R$ 1 mil para R$ 37 mil em vendas mensais, sem Ads.',sum:'Crescimento comercial no TikTok Shop sem investimento em anúncios pagos, com evolução expressiva no volume de vendas.',
ind:[['+3.343,2%','de crescimento no GMV'],['34,4×','o GMV de agosto'],['535','pedidos em novembro'],['Sem Ads','sem investimento em anúncios']],
m:[['2026-08','Ago/26','R$ 1.088,76',17,14,null,'Primeiro período apresentado','Ponto de partida dos relatórios.'],
['2026-09','Set/26','R$ 9.687,74',179,158,null,'Alta nas vendas','158 pedidos no mês.'],
['2026-10','Out/26','R$ 19.285,43',362,311,null,'Nova alta','311 pedidos no mês.'],
['2026-11','Nov/26','R$ 37.487,71',646,535,null,'Maior GMV do período','535 pedidos sem investimento em Ads.']]},
{name:'Evolução consistente e eficiência em Ads',big:'R$ 45.863,75',per:'Set a nov/26',title:'GMV mais que dobrou, com ROI chegando a 37,61x.',sum:'Uma operação que apresentou crescimento consecutivo no TikTok Shop, ampliando seu volume de vendas enquanto evoluía na eficiência dos anúncios. Entre setembro e novembro, o GMV mais que dobrou e o ROI registrado pela plataforma passou de 11,51x para 37,61x.',
ind:[['+113,8%','de crescimento no GMV'],['R$ 45.863,75','de GMV em novembro'],['653','pedidos em novembro'],['37,61x','de ROI em novembro']],
m:[['2026-09','Set/26','R$ 21.449,78',248,230,[850.20,9788.51,11.51],'Primeiro período apresentado','Nos anúncios, foram 106 pedidos de SKU atribuídos, a um custo de R$ 8,02 por pedido de SKU.'],
['2026-10','Out/26','R$ 35.306,98',483,460,[790.68,28042.78,35.47],'Alta nas vendas','Nos anúncios, o custo por pedido de SKU caiu para R$ 2,19, com 361 pedidos de SKU atribuídos.'],
['2026-11','Nov/26','R$ 45.863,75',674,653,[1070.56,40266.33,37.61],'Maior GMV do período','O custo por pedido de SKU chegou a R$ 1,89 (eram R$ 8,02 em setembro), com 565 pedidos de SKU atribuídos aos anúncios.']]}];
const NOMES=['','Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const mes=p=>`${NOMES[+p.slice(5)]}/${p.slice(2,4)}`,partial=p=>p==='2026-12';
const br=(n,d=2)=>n.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const shopee={name:'Shopee Ads',store:'Shopee',icon:'sh',cases:SHOPEE,
 per:m=>mes(m[0])+(partial(m[0])?' (parcial)':''),
 has:(m,t)=>t!=='ads'||m[3]!=null,types:{faturamento:'Faturamento',ads:'Ads'},
 file:(m,t)=>`assets/resultados/case-0${c+1}/${m[0]}${partial(m[0])?'-parcial':''}-${t}.jpeg`,
 text:([p,fat,ped,ads,roas,tit,txt],t)=>[tit,t==='ads'?`Investimento em Ads: R$ ${br(ads)} · ROAS ${br(roas)}x`:`Faturamento: R$ ${br(fat)} · ${br(ped,0)} pedidos`,txt,(partial(p)?`Dezembro é parcial: ${t==='ads'?'Ads até 24/12':'faturamento até 23/12'}. `:'')+(t==='ads'?'“Vendas” neste painel são as atribuídas aos anúncios pela Shopee, não as vendas totais da loja. ROAS não é margem de lucro.':'Faturamento não é lucro.')]};
// Mercados de vendas brutas: para novos cases, basta o manifesto e as imagens em <pasta>/case-0N/<arquivo>-vendas.jpeg
const gross=(name,icon,dir,list)=>({name,store:name,icon,cases:list,per:m=>m[1],has:()=>true,types:{vendas:'Vendas brutas'},
 file:(m,t)=>`assets/resultados/${dir}/case-0${c+1}/${m[0]}-${t}.jpeg`,
 text:m=>[m[6],`Vendas brutas: R$ ${br(m[2],0)} · ${br(m[3],0)} unidades · ${br(m[4],0)} vendas · ${br(m[5],0)} visitas`,m[7]||'',`Período do painel: ${m[1]}. Vendas brutas não são lucro nem vendas atribuídas a publicidade.`]});
const MARKETS={shopee,mercadoLivre:gross('Mercado Livre','ml','mercado-livre',ML),tiktokShop:{name:'TikTok Shop',store:'TikTok Shop',icon:'tt',unit:'Loja',cases:TIKTOK,per:m=>m[1],
 has:(m,t)=>t!=='ads'||!!m[5],types:{vendas:'Vendas',ads:'Ads'},
 file:(m,t)=>`assets/resultados/tiktok-shop/case-0${c+1}/${m[0]}-${t}.jpeg`,
 text:([k,l,gmv,itens,ped,ads,tit,txt],t)=>t==='ads'?[tit,`GMV Max · Investimento: R$ ${br(ads[0])} · Receita bruta atribuída: R$ ${br(ads[1])} · ROI ${br(ads[2])}x`,txt,'A receita atribuída aos anúncios não é uma receita adicional ao GMV. ROI é o exibido pelo painel do TikTok, não lucro líquido.']:[tit,`GMV: ${gmv} · ${br(itens,0)} itens vendidos · ${br(ped,0)} pedidos`,txt,'GMV não é lucro.']}};
let mk='shopee',M=shopee,CASES=M.cases;
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const btn=(html,cls,fn,aria)=>{const b=el('button',cls,html);b.type='button';b.onclick=fn;if(aria)b.setAttribute('aria-label',aria);return b};
let c=0,i=0,t='faturamento',near=false;
const cases=el('div','rx-cases'),head=el('div','rx-head'),time=el('div','rx-time'),types=el('div','rx-type'),stage=el('div','rx-stage'),nav=el('div','rx-nav'),cap=el('div','rx-cap'),extra=el('div');
const img=el('img');img.decoding='async';
const shot=btn('','rx-shot',()=>open(),'Ampliar captura');shot.append(img);stage.append(shot);
const prev=btn('‹','',()=>go(i-1),'Mês anterior'),next=btn('›','',()=>go(i+1),'Próximo mês'),count=el('span');nav.append(prev,count,next);
cap.setAttribute('aria-live','polite');
const sw=el('div','rx-mk'),empty=el('div','rx-empty','<h3>Novos cases em breve.</h3><p>Em breve, você poderá acompanhar os resultados de operações no TikTok Shop.</p>');
sw.setAttribute('role','group');sw.setAttribute('aria-label','Marketplace');
const section=app.closest('section'),obs=section.querySelector('.rx-obs'),panels=[cases,head,time,types,stage,nav,cap,extra];
Object.entries(MARKETS).forEach(([id,x])=>{const b=btn(`<img src="assets/ic-${x.icon}.webp" alt="" width="28" height="28"><span>${x.name}</span>`,'',()=>market(id));b.dataset.id=id;sw.append(b)});
app.append(sw,...panels,empty);
const label=(n,j,t)=>`${M.store}, ${M.unit||'Case'} 0${n+1}, ${M.per(CASES[n].m[j])}, painel de ${(t==='ads'?'Ads':M.types[t].toLowerCase())}`;
function market(id){mk=id;M=MARKETS[id];CASES=M.cases;c=i=0;section.dataset.mk=d.dataset.mk=id;
 [...sw.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
 img.removeAttribute('src');img.alt='';
 const none=!CASES.length;panels.forEach(e=>e.hidden=none);empty.hidden=!none;obs.hidden=none;
 cases.replaceChildren(...CASES.map((k,n)=>btn(`<span>${M.unit||'Case'} 0${n+1} · ${k.name}</span><b>${k.big}</b><small>${k.per}</small>`,'rx-case',()=>pick(n))));
 if(!none)pick(0)}
function pick(n){c=n;i=0;const k=CASES[c];t=Object.keys(M.types)[0];
 [...cases.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===c));
 head.innerHTML=`${k.badge?`<span class="rx-badge">${k.badge}</span>`:''}<h3>${k.title}</h3><p>${k.sum}</p><div class="rx-ind">${k.ind.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
 time.replaceChildren(...k.m.map((m,j)=>btn(M.per(m),k.before&&j===0?'before':'',()=>go(j))));
 extra.innerHTML=k.extra||'';show()}
function go(n){if(n<0||n>=CASES[c].m.length)return;i=n;show()}
const kinds=m=>Object.keys(M.types).filter(x=>M.has(m,x));
function preload(){if(!near)return;[i-1,i+1].forEach(j=>{const m=CASES[c].m[j];if(m)new Image().src=M.file(m,M.has(m,t)?t:kinds(m)[0])})}
function show(){const k=CASES[c];if(!k)return;const m=k.m[i];if(!M.has(m,t))t=kinds(m)[0];
 [...time.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 types.replaceChildren();if(M.types.ads&&k.m.some(x=>M.has(x,'ads')))Object.entries(M.types).forEach(([x,name])=>{const off=!M.has(m,x),b=btn(off?name+' (sem captura neste mês)':name,'',()=>{t=x;show()});b.disabled=off;b.setAttribute('aria-pressed',x===t);types.append(b)});
 img.alt=label(c,i,t);if(near){img.src=M.file(m,t);preload()}
 prev.disabled=!i;next.disabled=i===k.m.length-1;count.textContent=`${i+1} de ${k.m.length} · toque na imagem para ampliar`;
 const [tit,facts,txt,note]=M.text(m,t);
 cap.innerHTML=`<h4>${mk==='shopee'?mes(m[0]):M.per(m)}: ${tit}</h4><p class="rx-facts">${facts}</p><p>${txt}</p><p class="rx-hint">${note}</p>`}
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
function view(n){if(n<0||n>=list.length)return;pos=n;const [j,x]=list[n],src=M.file(CASES[c].m[j],x);i=j;t=x;show();
 fit=true;title.textContent=`${label(c,j,x)} (${n+1}/${list.length})`;big.alt=label(c,j,x);res.textContent='Carregando…';big.removeAttribute('style');big.src=src;link.href=src;scroll.scrollTo(0,0);back.disabled=!n;fwd.disabled=n===list.length-1}
big.onload=()=>render(scale);big.onerror=()=>res.textContent='Não foi possível carregar a imagem.';
function open(){list=CASES[c].m.flatMap((m,j)=>kinds(m).map(x=>[j,x]));d.showModal();document.documentElement.classList.add('rx-lock');view(list.findIndex(([j,x])=>j===i&&x===t))}
d.addEventListener('close',()=>document.documentElement.classList.remove('rx-lock'));
d.addEventListener('keydown',e=>{e.stopPropagation();const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(s&&fit){e.preventDefault();view(pos+s)}});
swipe(scroll,s=>view(pos+s),()=>fit);
new ResizeObserver(()=>{if(d.open&&fit)render()}).observe(scroll);
market('shopee');
new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();near=true;show()}},{rootMargin:'400px'}).observe(app);
})();
