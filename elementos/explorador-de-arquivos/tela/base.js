'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const api=async(n,b={})=>{let r;try{r=await fetch(n,{method:'POST',headers:{'X-Meupc':'1'},body:JSON.stringify(b)})}catch{throw Error('O app parou de responder. Feche e abra de novo.')}const j=await r.json();if(!r.ok)throw Error(j.erro||'Não deu certo.');return j};
const gb=b=>b>=1e9?(b/1e9).toFixed(1).replace('.',',')+' GB':b>=1e6?Math.round(b/1e6)+' MB':b>=1e3?Math.round(b/1e3)+' KB':(b||0)+' bytes';
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const data=d=>{if(!d)return'';const[a,m,g]=d.split('-');return g?`${+g} de ${MES[m-1]} de ${a}`:m?`${MES[m-1]} de ${a}`:a};
const quando=t=>{const d=new Date(t*1e3),h=new Date();h.setHours(0,0,0,0);const n=Math.round((h-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);return n<=0?'hoje':n==1?'ontem':n<7?`há ${n} dias`:d.toLocaleDateString('pt-BR')};
const nItens=(n,a='arquivo',b='arquivos')=>n.toLocaleString('pt-BR')+' '+(n==1?a:b);
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ic=(c,cl='')=>`<i class="ic ${cl}" aria-hidden="true">&#x${c};</i>`,url=p=>p.split('/').map(encodeURIComponent).join('/');
const IT={pasta:'E8B7',imagem:'E8B9',video:'E714',audio:'E8D6',documento:'E8A5',planilha:'E9F9',compactado:'F012',prog:'E71D'},icT=t=>IT[t]||'E7C3';
const IM={voce:'E77B',trabalho:'E821',projetos:'E943',jogos:'E7FC',programas:'E71D',sistema:'E950',saida:'F3B1'};
const IA_={fotos:'E8B9',financas:'E8C7',estudos:'E7BE',livros:'E736',notas:'E70B',downloads:'E896',ferramentas:'E90F',revisar:'E9D5',quarentena:'E74D','p:Internet':'E774','p:Conversa':'E8BD','p:Jogos':'E7FC','p:Hardware':'E950','p:Windows':'E782','p:Nuvem':'E753','p:Não reconhecido':'E9CE'};
const icA=a=>a.icone||IA_[a.id]||IM[a.mundo]||'E8B7';
const CORES={vermelho:'#ff6b6b',laranja:'#ff9f43',amarelo:'#f5c944',verde:'#5bc27a',azul:'#4aa3ff',roxo:'#b48cf2'};
/* ponte com a janela do Windows */
const W=window.chrome?.webview,diz=(t,o={})=>W&&W.postMessage({t,...o}),ouvintes={};
W?.addEventListener('message',e=>ouvintes[e.data.t]?.(e.data));
let CV={};function cores(){const s=getComputedStyle(document.documentElement),g=n=>s.getPropertyValue(n).trim();CV={t1:g('--t1'),t2:g('--t2'),t3:g('--t3'),cartao:g('--cartao'),cartao2:g('--cartao2'),fio:g('--fio'),voo:g('--voo'),ac:g('--ac'),solido:g('--solido'),claro:document.documentElement.classList.contains('claro')}}
function tema(t){const r=document.documentElement;r.classList.toggle('claro',!!t.claro);r.classList.toggle('mica',!!t.mica&&!!W);if(t.tons?.length>5){const h=t.tons[t.claro?4:1];r.style.setProperty('--ac',h);const n=parseInt(h.slice(1),16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255));r.style.setProperty('--sac',l>140?'#000':'#fff')}cores();window.desenha?.()}
ouvintes.tema=m=>tema(m.tema);if(!W){const m=matchMedia('(prefers-color-scheme:light)');addEventListener('DOMContentLoaded',()=>tema({claro:m.matches}));m.onchange=()=>tema({claro:m.matches})}
/* movimento: tudo que se mexe sai de um lugar e chega em outro. Entra freando, sai mais rapido */
const MOLA='cubic-bezier(.1,.9,.2,1)',CAI='cubic-bezier(.5,0,.9,.4)';
/* uma copia do item voa de um retangulo a outro */
function voador(h,de,para,ms=280,cai=0){if(calma||!de||!para)return Promise.resolve();const n=document.createElement('div');n.className='voador';n.innerHTML=h;n.style.width=de.w+'px';n.style.height=de.h+'px';document.body.append(n);const f=r=>`translate(${r.x}px,${r.y}px) scale(${r.w/de.w},${r.h/de.h})`,d=Math.hypot(para.x-de.x,para.y-de.y);n.style.transformOrigin='0 0';return n.animate([{transform:f(de),opacity:1},{opacity:1,offset:.7},{transform:f(para),opacity:0}],{duration:Math.min(420,ms+d*.08),easing:cai?CAI:MOLA,fill:'forwards'}).finished.catch(()=>0).then(()=>n.remove())}
/* aviso com desfazer, dialogo e menu */
/* o aviso fica o tempo de perceber e ler com folga (150 palavras por minuto). Com o mouse em cima, espera */
let avT;const feitos=[],leitura=(t,min=0)=>Math.max(min,3000+t.split(/\s+/).length*400);
function aviso(t,desf){const a=$('#aviso'),ja=!a.hidden;a.innerHTML=`<span>${esc(t)}</span>`+(desf?'<button class="b">Desfazer</button>':'');a.hidden=false;if(ja&&!calma)a.animate?.([{opacity:.4},{opacity:1}],{duration:160});clearTimeout(avT);const some=()=>{clearTimeout(avT);avT=setTimeout(()=>a.hidden=true,leitura(t,desf?9000:0))};some();a.onpointerenter=()=>clearTimeout(avT);a.onpointerleave=some;if(desf)$('button',a).onclick=()=>{a.hidden=true;desfaz()}}
const faz=(n,b)=>api(n,b).catch(e=>aviso(e.message));
function dialogo(corpo,pes,ok){const d=$('#dlg');d.innerHTML=`<form method="dialog"><div class="corpo">${corpo}</div><div class="pes">${pes}</div></form>`;d.onclose=()=>{const r=d.returnValue;d.returnValue='';if(r)ok?.(r,d)};d.onclick=e=>{if(e.target==d)d.close('')};d.showModal();const i=$('input,textarea,select',d);if(i){i.focus();i.select?.()}return d}
const PES=(t,cl='forte')=>`<button class="b ${cl}" value="ok">${t}</button><button class="b" value="" formnovalidate>Cancelar</button>`;
let menuFim=null;function menu(x,y,L,volta){const m=$('#menu');L=L.filter(Boolean);m.innerHTML=L.map((o,k)=>o=='-'?'<hr>':`<button role="menuitem" data-k="${k}" class="${o.perigo?'perigo':''}">${ic(o.ic||'0020')}<span>${esc(o.t)}</span>${o.k?`<kbd>${o.k}</kbd>`:''}${o.on?ic('E73E'):''}</button>`).join('');m.hidden=false;const r=m.getBoundingClientRect();m.style.left=Math.max(4,Math.min(x,innerWidth-r.width-8))+'px';m.style.top=Math.max(4,y+r.height>innerHeight-8?Math.max(4,y-r.height):y)+'px';menuFim=volta;
 m.onclick=e=>{const b=e.target.closest('button');if(!b)return;fechaMenu();L[b.dataset.k].f()}}
function fechaMenu(){const m=$('#menu');if(m.hidden)return 0;m.hidden=true;return 1}
addEventListener('pointerdown',e=>{if(!e.target.closest('#menu'))fechaMenu();document.documentElement.classList.remove('tecla')},true);addEventListener('blur',fechaMenu);
addEventListener('keydown',e=>{document.documentElement.classList.add('tecla');const m=$('#menu');if(m.hidden)return;const B=$$('button',m),i=B.findIndex(b=>b.classList.contains('foco'));if(['ArrowDown','ArrowUp'].includes(e.key)){B[i]?.classList.remove('foco');B[(i+(e.key=='ArrowDown'?1:-1)+B.length)%B.length].classList.add('foco')}else if(e.key=='Enter')B[i]?.click();else if(e.key=='Escape')fechaMenu();else return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('contextmenu',e=>e.preventDefault());
