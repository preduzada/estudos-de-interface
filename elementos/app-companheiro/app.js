// Tela do app da Lady Lilith. Só fala com o main pelo window.lady (preload); todo texto entra por textContent.
'use strict';
const $ = (s) => document.querySelector(s);
const NOMES_ESTADO = { desligada: 'Desligada', conectando: 'Conectando…', ligada: 'Ligada, fora da call', na_call: 'Na call', ouvindo: 'Ouvindo', falando: 'Falando', silenciada: 'Silenciada' };
const AGRUPAR_MS = 5 * 60_000;
let cfg = {}, ultimo = {}, membros = [], lat = null, ultimaMsg = null, teveHistorico = false, abaAtual = 'aovivo';
const PREVIA = new URLSearchParams(location.search).get('previa'); // dados falsos (previa.js); o estado real do main é ignorado

// ---------- abas ----------
function abrirAba(id) {
  abaAtual = id;
  document.querySelectorAll('.aba').forEach((b) => b.classList.toggle('ativa', b.dataset.aba === id));
  document.querySelectorAll('.painel').forEach((p) => p.classList.toggle('ativo', p.id === id));
  if (id === 'memoria') carregarDoc();
  if (id === 'ajustes') carregarAjustes();
}
document.querySelectorAll('.aba').forEach((b) => { b.onclick = () => abrirAba(b.dataset.aba); });
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && !e.altKey && ['1', '2', '3'].includes(e.key)) { abrirAba(['aovivo', 'call', 'memoria'][+e.key - 1]); e.preventDefault(); }
  if (e.ctrlKey && e.key === ',') { abrirAba('ajustes'); e.preventDefault(); }
  if (e.key === 'Escape' && !$('#log').hidden) alternarDetalhes(false);
});

// ---------- topo ----------
$('#btn-ligar').onclick = () => { Sons.tocar('clique'); lady.alternar(); };
const alternarPapo = () => { Sons.tocar('clique'); lady.papo(!cfg.papo).then((c) => { cfg = c; ultimo.papo = c.papo; pintarTopo(); }); };
const alternarSilencio = () => { Sons.tocar('clique'); const on = !(ultimo.silencioAte > Date.now()); lady.silenciar(on); if (PREVIA) { ultimo.silencioAte = on ? Date.now() + 180000 : 0; pintarTopo(); } };
$('#btn-papo').onclick = alternarPapo;
$('#btn-silencio').onclick = alternarSilencio;
$('#j-papo').onclick = alternarPapo;
$('#j-silencio').onclick = alternarSilencio;

function pintarTopo() {
  const e = ultimo;
  const sil = e.silencioAte > Date.now();
  const est = sil && e.ligada ? 'silenciada' : (e.estado || 'desligada');
  $('#estado').dataset.e = est;
  let txt = est === 'na_call' && e.canal ? `Na call · ${e.canal}` : (NOMES_ESTADO[est] || est);
  if (sil) { const s = Math.ceil((e.silencioAte - Date.now()) / 1000); txt = `Silenciada · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  $('#estado-txt').textContent = txt;
  $('#topo-av').classList.toggle('falando', est === 'falando');
  $('#ligar-txt').textContent = e.ligada ? 'Desligar' : 'Ligar';
  $('#btn-ligar').classList.toggle('ligada', !!e.ligada);
  $('#btn-papo').setAttribute('aria-pressed', String(!!e.papo));
  $('#btn-papo').title = e.papoSuspenso ? 'Papo pausado durante a partida (volta no fim). Clique para forçar.' : 'Modo papo: tudo o que você fala vai para ela, sem chamar pelo nome';
  $('#btn-silencio').setAttribute('aria-pressed', String(sil));
  $('#silencio-txt').textContent = sil ? 'Voltar a falar' : 'Silenciar';
  $('#j-papo').setAttribute('aria-pressed', String(!!e.papo));
  $('#j-silencio').setAttribute('aria-pressed', String(sil));
  $('#j-silencio-txt').textContent = sil ? `Voltar a falar · ${txt.split('· ')[1] || ''}` : 'Silenciar 3 min';
  $('#fala-av').classList.toggle('falando', est === 'falando');
  cfg.papo = e.papo;
  const partes = [];
  if (lat) partes.push(`Resposta em ${(lat.ultimo / 1000).toFixed(1).replace('.', ',')} s (média recente ${(lat.mediana / 1000).toFixed(1).replace('.', ',')} s)`);
  if (e.fase && (e.ligada || e.sobreposicao) && e.fase !== 'FORA') partes.push(`Jogo: ${e.fase.toLowerCase()}`);
  $('#rodape-info').textContent = partes.join(' · ');
  const vz = $('#vazio-txt');
  if (vz) vz.textContent = !e.ligada ? (e.sobreposicao ? 'Painel ligado, sem voz: seleção, itens e calls aparecem aqui. Ligue a Lady para ela falar na call.' : 'Ligue a Lady para ela entrar na sua call.') : (e.canal ? 'Ela está ouvindo. Fale "Lady" ou "Lili" para chamar.' : 'Entre numa call do Discord para ela te achar.');
}

// ---------- detalhes técnicos ----------
function alternarDetalhes(abrir = $('#log').hidden) {
  $('#log').hidden = !abrir; $('#btn-detalhes').setAttribute('aria-expanded', String(abrir));
  if (abrir) $('#log').scrollTop = 1e9;
}
$('#btn-detalhes').onclick = () => alternarDetalhes();
function addLog(t) { const l = $('#log'); l.textContent += t + '\n'; if (l.textContent.length > 30000) l.textContent = l.textContent.slice(-18000); if (!l.hidden) l.scrollTop = 1e9; }

// ---------- avatares ----------
const CORES_INI = ['#e5bc4f', '#8fb583', '#e8923a', '#cdbdae', '#ff8a7a'];
function avatar(p, cls = '') {
  if (p.lilith) { const i = document.createElement('img'); i.className = `av av-lilith ${cls}`; i.src = 'lilith-96.png'; i.alt = ''; return i; }
  const m = membros.find((x) => (p.userId && x.userId === p.userId) || (p.dono && x.dono));
  const url = p.avatar || m?.avatar;
  if (url) { const i = document.createElement('img'); i.className = `av ${cls}`; i.src = url; i.alt = ''; i.referrerPolicy = 'no-referrer'; i.onerror = () => i.replaceWith(inicial(p, cls)); return i; }
  return inicial(p, cls);
}
function inicial(p, cls) {
  const s = document.createElement('span'); const n = p.falado || p.nome || '?';
  s.className = `av av-ini ${cls}`; s.textContent = n.trim()[0]?.toUpperCase() || '?';
  let h = 0; for (const c of String(p.dono ? 'dono' : (p.userId || n))) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  s.style.background = CORES_INI[h % CORES_INI.length];
  return s;
}

// ---------- conversa ----------
const hora = (ts) => new Date(ts || Date.now()).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
function chaveDe(m) { return m.lilith ? 'lilith' : (m.userId || (m.dono ? 'dono' : m.nome)); }
function mensagem(m) {
  $('#vazio')?.remove();
  const lista = $('#conversa');
  if (!m.antigo && teveHistorico && !lista.querySelector('.divisor.agora')) {
    const d = document.createElement('li'); d.className = 'divisor agora'; d.textContent = 'Agora'; lista.appendChild(d); ultimaMsg = null;
  }
  const ts = m.ts ? Date.parse(m.ts) : Date.now();
  const inicio = !ultimaMsg || ultimaMsg.chave !== chaveDe(m) || ts - ultimaMsg.ts > AGRUPAR_MS;
  const li = document.createElement('li');
  li.className = `msg${m.lilith ? ' lilith' : ''}${inicio ? ' inicio' : ''}${m.antigo ? ' antiga' : ''}`;
  li.appendChild(avatar(m));
  const cab = document.createElement('div'); cab.className = 'cab';
  const b = document.createElement('b'); b.textContent = m.lilith ? 'Lady Lilith' : (m.dono ? 'Você' : (m.falado || m.nome || 'Alguém'));
  const t = document.createElement('time'); t.dateTime = new Date(ts).toISOString(); t.textContent = hora(ts);
  cab.append(b, t);
  if (m.lilith && m.ms != null) { const l = document.createElement('span'); l.className = 'lat'; l.textContent = `· ${(m.ms / 1000).toFixed(1).replace('.', ',')} s`; l.title = 'Tempo do fim da fala até ela começar a responder'; cab.appendChild(l); }
  const txt = document.createElement('div'); txt.className = 'txt'; txt.textContent = m.texto;
  li.append(cab, txt);
  const area = $('.conversa-area');
  const noFim = area.scrollHeight - area.scrollTop - area.clientHeight < 80;
  lista.appendChild(li);
  ultimaMsg = { chave: chaveDe(m), ts };
  while (lista.children.length > 300) lista.firstElementChild.remove();
  if (noFim || !m.antigo) area.scrollTop = area.scrollHeight;
  if (!m.lilith && m.userId) piscarFalando(m.userId);
  if (m.lilith) destacarFala(m);
}

// ---------- membros ----------
const falandoAte = new Map();
function piscarFalando(id) { falandoAte.set(id, Date.now() + 2500); pintarMembros(); setTimeout(pintarMembros, 2600); }
function itemMembro(p) {
  const li = document.createElement('li'); li.className = 'membro';
  li.appendChild(avatar(p, (falandoAte.get(p.userId) || 0) > Date.now() ? 'falando' : ''));
  const q = document.createElement('div'); q.className = 'quem';
  const n = document.createElement('span'); n.textContent = p.lilith ? 'Lady Lilith' : (p.dono ? `${p.falado} (você)` : p.falado || p.nome);
  q.appendChild(n);
  if (!p.lilith && p.nome && p.nome !== p.falado) { const s = document.createElement('small'); s.textContent = `Discord: ${p.nome}`; q.appendChild(s); }
  if (p.lilith) { const s = document.createElement('small'); s.textContent = NOMES_ESTADO[ultimo.estado] || ''; q.appendChild(s); }
  li.appendChild(q);
  return li;
}
function pintarMembros() {
  const lista = ultimo.canal ? [{ lilith: true }, ...membros] : [];
  for (const sel of ['#membros', '#membros-lateral']) $(sel).replaceChildren(...lista.map(itemMembro));
  for (const sel of ['#canal-nome', '#canal-nome-2']) $(sel).textContent = ultimo.canal ? `· ${ultimo.canal}` : '';
}

// ---------- memória (markdown simples e seguro: só textContent) ----------
function md(txt) {
  const raiz = document.createDocumentFragment(); let ul = null, tab = null;
  const inline = (el, s) => s.split(/(\*\*[^*]+\*\*|`[^`]+`)/).forEach((p) => {
    if (/^\*\*.+\*\*$/.test(p)) { const b = document.createElement('b'); b.textContent = p.slice(2, -2); el.appendChild(b); }
    else if (/^`.+`$/.test(p)) { const c = document.createElement('code'); c.textContent = p.slice(1, -1); el.appendChild(c); }
    else el.appendChild(document.createTextNode(p));
  });
  for (const l0 of String(txt).replace(/\r\n/g, '\n').replace(/^---[\s\S]*?\n---\n/, '').replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)) {
    const l = l0.trimEnd(); let m;
    if (/^\|/.test(l)) {
      if (/^\|[\s:|-]+\|$/.test(l)) continue;
      const cels = l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (!tab) { tab = document.createElement('table'); raiz.appendChild(tab); const tr = tab.insertRow(); cels.forEach((c) => { const th = document.createElement('th'); inline(th, c); tr.appendChild(th); }); }
      else { const tr = tab.insertRow(); cels.forEach((c) => inline(tr.insertCell(), c)); }
      ul = null; continue;
    }
    tab = null;
    if (!l.trim()) { ul = null; continue; }
    if ((m = l.match(/^(#{1,3})\s+(.*)/))) { ul = null; const h = document.createElement('h' + m[1].length); inline(h, m[2]); raiz.appendChild(h); }
    else if ((m = l.match(/^\s*[-*]\s+(.*)/))) { if (!ul) { ul = document.createElement('ul'); raiz.appendChild(ul); } const li = document.createElement('li'); inline(li, m[1]); ul.appendChild(li); }
    else { ul = null; const p = document.createElement('p'); inline(p, l); raiz.appendChild(p); }
  }
  return raiz;
}
let docAtual = 'viva';
async function carregarDoc() {
  const d = $('#doc');
  const r = await lady.memoria(docAtual);
  if (docAtual === 'partidas') {
    const frag = document.createDocumentFragment();
    if (!r.partidas.length) { const p = document.createElement('p'); p.textContent = 'Nenhuma partida gravada ainda.'; frag.appendChild(p); }
    for (const p of r.partidas) {
      const linha = document.createElement('div'); linha.className = 'partida';
      const esq = document.createElement('div'); const t = document.createElement('div'); t.textContent = p.titulo; const s = document.createElement('small'); s.textContent = p.detalhe; esq.append(t, s);
      const b = document.createElement('button'); b.className = 'btn-link'; b.textContent = 'Abrir'; b.onclick = () => lady.abrirNota(p.arquivo);
      linha.append(esq, b); frag.appendChild(linha);
    }
    d.replaceChildren(frag);
  } else d.replaceChildren(md(r.texto || 'Ainda vazio.'));
  d.scrollTop = 0;
}
document.querySelectorAll('#memoria .seg').forEach((b) => { b.onclick = () => { document.querySelectorAll('#memoria .seg').forEach((x) => x.classList.toggle('ativo', x === b)); docAtual = b.dataset.doc; carregarDoc(); }; });
$('#btn-obsidian').onclick = () => lady.obsidian();

// ---------- ajustes ----------
function aplicarEscala(v) {
  document.documentElement.style.setProperty('--escala', String(v));
  document.querySelectorAll('#escala .seg').forEach((b) => b.classList.toggle('ativo', +b.dataset.escala === +v));
}
document.querySelectorAll('#escala .seg').forEach((b) => { b.onclick = () => { aplicarEscala(b.dataset.escala); lady.config({ escala: +b.dataset.escala }).then((c) => { cfg = c; }); }; });
$('#chave-nuvem').onclick = () => lady.config({ sttNuvemAmigos: !cfg.sttNuvemAmigos }).then((c) => { cfg = c; $('#chave-nuvem').setAttribute('aria-checked', String(!!cfg.sttNuvemAmigos)); });
$('#chave-sons').onclick = () => lady.config({ sons: !cfg.sons }).then((c) => { cfg = c; aplicarSons(); if (cfg.sons) Sons.tocar('clique'); });
function aplicarSons() { Sons.ligar(cfg.sons !== false); $('#chave-sons').setAttribute('aria-checked', String(cfg.sons !== false)); }
function aplicarModo() { for (const b of document.querySelectorAll('[data-modo]')) { const on = b.dataset.modo === (cfg.modo || 'coach'); b.classList.toggle('ativo', on); if (b.getAttribute('role') === 'radio') b.setAttribute('aria-checked', String(on)); } }
document.querySelectorAll('[data-modo]').forEach((b) => { b.onclick = () => { Sons.tocar('clique'); lady.config({ modo: b.dataset.modo }).then((c) => { cfg = c; aplicarModo(); }); }; });
$('#voz').onchange = (e) => lady.config({ voz: e.target.value }).then((c) => { cfg = c; });
async function carregarAjustes() {
  $('#chave-nuvem').setAttribute('aria-checked', String(!!cfg.sttNuvemAmigos));
  const a = await lady.amostras();
  const vozes = [...new Set([cfg.voz, ...a.vozes].filter(Boolean))];
  $('#voz').replaceChildren(...vozes.map((v) => { const o = document.createElement('option'); o.value = v; o.textContent = v; o.selected = v === cfg.voz; return o; }));
  const player = $('#player');
  $('#amostras').replaceChildren(...a.arquivos.map((f) => {
    const li = document.createElement('li'); const b = document.createElement('button');
    b.textContent = f.nome.replace(/\.wav$/i, ''); b.title = f.nome; b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      const tocando = b.getAttribute('aria-pressed') === 'true';
      document.querySelectorAll('#amostras button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      if (tocando) { player.pause(); return; }
      player.src = f.url; player.play(); b.setAttribute('aria-pressed', 'true'); player.onended = () => b.setAttribute('aria-pressed', 'false');
    };
    li.appendChild(b); return li;
  }));
  const s = await lady.sobre();
  $('#sobre').textContent = `Lady Lilith ${s.versao} · Electron ${s.electron} · Memória em ${s.cerebro}`;
}


// ================= partida (fase 2): lousa da seleção, painel em jogo, feedback do fim =================
// A ponte manda {tipo:'lousa'|'partida'|'fim_partida'} (docs/contrato-fase2.md, seção 4); o main saneia e repassa.
// Uma vista por vez no palco. Movimento só em transform/opacity: entra 400 ms (desacelera), sai 200 ms (acelera).
const JG = { lousa: null, partida: null, fim: null };
let modoPartida = null;
const el = (tag, cls, texto) => { const e = document.createElement(tag); if (cls) e.className = cls; if (texto != null) e.textContent = texto; return e; };
const ROTA_PT = { top: 'Topo', jungle: 'Selva', mid: 'Meio', adc: 'Atirador', support: 'Suporte' };
const ETAPA_PT = { planejamento: 'Planejamento', bans: 'Bans', picks: 'Picks', finalizacao: 'Finalização' };
const fmtNum = (n, casas = 0) => (n == null ? '—' : Number(n).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }));
const mmss = (s) => (s == null ? '' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`);

// ---------- 18/12: ícones do Data Dragon (como no Blitz/Porofessor) ----------
// O catálogo vem do main (app/ddragon.js); Icones (icones.js) resolve nome -> imagem lady-img://. Sem catálogo ou imagem que falhou:
// cai no quadradinho com as iniciais de antes. O nome em pt-BR aparece ao passar o mouse (title).
let IC = null;
function aoCatalogo(c) {
  const novo = window.Icones?.criarIcones(c) || null; if (!novo) return;
  IC = novo; ultSugest = ''; ultProxIc = null;
  if (JG.lousa) aoLousa(JG.lousa); if (JG.partida) aoPartida(JG.partida);
}
const letras = (n) => String(n || '').replace(/[^A-Za-zÀ-ú]/g, '').slice(0, 2);
/** <img> do ícone com o nome no title; sem url (ou se a imagem falhar) vira o quadradinho com as iniciais. */
function icone(info, cls, nome) {
  const titulo = info?.nome || nome || '';
  const reserva = () => { const t = el('span', `${cls} sem-ic`, letras(titulo)); t.title = titulo; return t; };
  if (!info?.url) return reserva();
  const i = document.createElement('img'); i.className = `${cls} ic`; i.src = info.url; i.alt = titulo; i.title = titulo; i.draggable = false;
  i.onerror = () => i.replaceWith(reserva());
  return i;
}
const retrato = (nome, cls = 'tile') => icone(IC?.campeao(nome), cls, nome);

const timersSaida = new WeakMap();
function mostrarVista(v) {
  clearTimeout(timersSaida.get(v));
  v.hidden = false; v.classList.remove('sai');
  void v.offsetWidth; // força o estado inicial antes da transição
  v.classList.add('entra');
}
function esconderVista(v) {
  if (v.hidden) return;
  v.classList.remove('entra'); v.classList.add('sai');
  timersSaida.set(v, setTimeout(() => { v.hidden = true; v.classList.remove('sai'); }, 220));
}
function trocarModo(novo) {
  if (novo === modoPartida) return;
  modoPartida = novo;
  const app = $('.app');
  if (novo) app.dataset.partida = novo; else delete app.dataset.partida;
  $('#palco').hidden = !novo;
  for (const v of ['selecao', 'jogo', 'fim']) { const vista = $('#vista-' + v); if (v === novo) mostrarVista(vista); else esconderVista(vista); }
  if (novo && abaAtual !== 'aovivo') abrirAba('aovivo');
  if (novo === 'selecao' || novo === 'jogo') Sons.tocar('abrir'); else if (novo === 'fim') Sons.tocar('fim');
}
const modoAtual = () => (JG.fim ? 'fim' : JG.partida ? 'jogo' : JG.lousa ? 'selecao' : null);

// ---------- fala dela em destaque ----------
function destacarFala(m) {
  const p = $('#fala-texto');
  p.textContent = m.texto; p.title = m.texto || ''; // 19/12: em pouca altura a fala corta em 2 linhas
  $('#fala-hora').textContent = m.ts ? `· ${hora(Date.parse(m.ts))}` : '';
  if (!m.antigo) { p.classList.remove('nova'); void p.offsetWidth; p.classList.add('nova'); }
}

// ---------- seleção: a lousa ----------
let fimTimer = null, totalTimer = 1, ultMomento = null, ultSugest = '', ultProxIc = null;
function deixaDe(l) {
  const acao = l.timer?.acao === 'ban' ? 'banir' : 'escolher';
  if (l.momento === 'travado') return 'Escolha travada';
  if (l.momento === 'decidir') return `Sua vez de ${acao}`;
  if (l.momento === 'mostrar_opcoes') return 'Opções na mesa';
  return l.timer?.minhaVez ? `Sua vez de ${acao}` : 'Aguardando a vez';
}
function itemTime(c, deles, oponente) {
  const li = el('li', 'cel');
  const nome = c.campeao || (!deles && c.intencao) || null;
  if (c.eu) li.classList.add('eu');
  if (!c.campeao && c.intencao) li.classList.add('intencao');
  if (deles && oponente && c.campeao && c.campeao === oponente) li.classList.add('alvo');
  const tile = nome ? retrato(nome) : el('span', 'tile sem', ''); // 18/12: retrato do campeão (iniciais se não houver)
  const txt = el('span', 'cel-txt');
  txt.appendChild(el('b', null, nome || (deles ? 'Escondido' : 'Escolhendo…')));
  const meta = [];
  if (!deles && c.rota) meta.push(ROTA_PT[c.rota]);
  if (c.eu) meta.push('você');
  if (!c.campeao && c.intencao) meta.push('intenção');
  if (deles && oponente && c.campeao === oponente) meta.push('oponente de rota');
  if (meta.length) txt.appendChild(el('small', null, meta.join(' · ')));
  li.append(tile, txt);
  return li;
}
function pintarOponente(o) {
  const box = $('#oponente'); const f = document.createDocumentFragment();
  if (o.campeao) {
    const certo = o.certeza >= 0.95;
    const linha = el('div', 'op-linha');
    linha.append(retrato(o.campeao, 'tile op-ic'), el('strong', 'grande', o.campeao), el('span', `selo ${certo ? 'certo' : 'provavel'}`, certo ? 'certo' : 'provável'));
    f.appendChild(linha);
  } else f.appendChild(el('strong', 'grande apagado', 'Ainda não picou'));
  const outros = (o.provaveis || []).filter((p) => p.campeao && p.campeao !== o.campeao);
  if (outros.length) f.appendChild(el('p', 'motivo', `${o.campeao ? 'Também pode ser' : 'Provável'}: ${outros.map((p) => p.campeao).join(', ')}`));
  const ordem = o.picaAntes === true ? 'Ele pica antes de você: dá para responder.' : o.picaAntes === false ? 'Ele pica depois de você: cuidado com counter.' : 'Ordem de pick ainda incerta.';
  f.appendChild(el('p', `ordem${o.picaAntes === false ? ' alerta' : ''}`, ordem));
  box.replaceChildren(f);
}
// 18/12: página de runas como no cliente (primária com keystone + 3 linhas, secundária, fragmentos); escolhida acesa, resto em cinza
function linhaRunas(linha, cls) {
  const d = el('div', `linha-runa${cls ? ' ' + cls : ''}`);
  for (const x of linha) { const s = el('span', `runa ${x.ativa ? 'ativa' : 'apagada'}`); s.appendChild(icone(x, 'runa-ic', x.nome)); s.title = x.nome; d.appendChild(s); }
  return d;
}
function arvoreRunas(a, rotulo, cls) {
  const box = el('div', `arvore ${cls}`);
  const cab = el('div', 'arvore-cab');
  if (a.url) cab.appendChild(icone(a, 'estilo-ic', a.nome));
  cab.append(el('span', 'rotulo', rotulo), el('b', null, a.nome || ''));
  box.appendChild(cab);
  a.linhas.forEach((l, i) => box.appendChild(linhaRunas(l, cls === 'pri' && i === 0 ? 'chave' : '')));
  return box;
}
function paginaRunas(m) {
  const f = document.createDocumentFragment();
  const pag = el('div', 'pagina-runas');
  const pri = arvoreRunas(m.primaria, 'Primária', 'pri');
  const chave = m.primaria.linhas[0]?.find((x) => x.ativa);
  if (chave) pri.insertBefore(el('strong', 'chave-nome', chave.nome), pri.children[2] || null);
  pag.appendChild(pri);
  const lado = el('div', 'arvores-lado');
  if (m.secundaria) lado.appendChild(arvoreRunas(m.secundaria, 'Secundária', 'sec'));
  const fr = el('div', 'arvore frag');
  fr.appendChild(el('div', 'arvore-cab', null)).append(el('span', 'rotulo', 'Fragmentos'));
  m.fragmentos.forEach((l) => fr.appendChild(linhaRunas(l, 'mini')));
  if (m.semFragmentos) fr.appendChild(el('small', 'nota', 'A fonte não trouxe os fragmentos: escolha livre.'));
  lado.appendChild(fr);
  pag.appendChild(lado);
  // leitor de tela: as escolhidas em texto
  const escolhidas = [m.primaria, m.secundaria].filter(Boolean).flatMap((a) => a.linhas.flat().filter((x) => x.ativa).map((x) => x.nome));
  pag.setAttribute('aria-label', `Runas: ${m.primaria.nome}${m.secundaria ? ' + ' + m.secundaria.nome : ''}. ${escolhidas.join(', ')}`);
  pag.setAttribute('role', 'img');
  f.appendChild(pag);
  if (m.soltas.length) f.appendChild(el('p', 'motivo', `Também citadas: ${m.soltas.join(', ')}`));
  if (m.motivo) f.appendChild(el('p', 'motivo', m.motivo));
  return f;
}
function pintarRunas(r) {
  const box = $('#lousa-runas');
  box.hidden = !r;
  if (!r) return;
  const m = window.Icones?.montarRunas(r, IC);
  if (m) { $('#runas').replaceChildren(paginaRunas(m)); return; }
  const f = document.createDocumentFragment();
  const cab = [r.chave, r.principal, r.secundaria && `+ ${r.secundaria}`].filter(Boolean).join('  ·  ');
  if (cab) f.appendChild(el('strong', 'runas-cab', cab));
  if (r.lista?.length) { const ul = el('ul', 'runas-lista'); r.lista.forEach((x) => ul.appendChild(el('li', null, x))); f.appendChild(ul); }
  if (r.texto) f.appendChild(el('p', 'motivo', r.texto));
  if (r.motivo) f.appendChild(el('p', 'motivo', r.motivo));
  $('#runas').replaceChildren(f);
}
function aoLousa(l) {
  JG.lousa = l || null;
  if (l) { JG.partida = null; JG.fim = null; }
  trocarModo(modoAtual());
  if (!l) return;
  const v = $('#vista-selecao');
  v.dataset.momento = l.momento; v.dataset.vez = String(!!l.timer?.minhaVez);
  $('#lousa-etapa').textContent = ETAPA_PT[l.etapa] || 'Seleção';
  $('#lousa-deixa').textContent = deixaDe(l);
  // timer: fimEm (epoch ms) já corrigido pelo módulo da seleção; a barra mede o que sobrou desde que esse fimEm apareceu
  if (l.timer?.fimEm !== fimTimer) { fimTimer = l.timer?.fimEm ?? null; totalTimer = fimTimer ? Math.max(1000, fimTimer - Date.now()) : 1; }
  $('#relogio-acao').textContent = l.timer?.acao === 'ban' ? 'Ban' : l.timer?.acao === 'pick' ? 'Pick' : '';
  pintarRelogio();
  const op = l.oponente?.campeao;
  $('#meu-time').replaceChildren(...(l.meuTime || []).map((c) => itemTime(c, false)));
  $('#inimigos').replaceChildren(...(l.inimigos || []).map((c) => itemTime(c, true, op)));
  // 18/12: bans com retrato pequeno (iniciais se não houver catálogo)
  for (const [sel, lst] of [['#bans-meu', l.bans?.meu], ['#bans-deles', l.bans?.deles]]) {
    if (!lst?.length) { $(sel).textContent = '—'; continue; }
    $(sel).replaceChildren(...lst.map((b) => (IC?.campeao(b) ? retrato(b, 'ban-ic') : el('span', 'ban-txt', b))));
  }
  // opções: 2-3 com motivo; nada de botão que escolha
  const chave = (l.sugestoes || []).map((s) => s.campeao).join('|');
  if (chave !== ultSugest) {
    $('#sugestoes').replaceChildren(...(l.sugestoes || []).map((s, i) => {
      const li = el('li', 'opcao novo'); li.dataset.n = String(i + 1);
      li.appendChild(el('span', 'opcao-n', String(i + 1)));
      const corpo = el('div', 'opcao-corpo');
      const cab = el('div', 'opcao-cab'); cab.append(retrato(s.campeao, 'tile opcao-ic'), el('strong', null, s.campeao)); corpo.appendChild(cab);
      const ul = el('ul', 'motivos'); s.motivos.forEach((m) => ul.appendChild(el('li', null, m))); corpo.appendChild(ul);
      if (s.confianca != null && s.confianca < 0.4) corpo.appendChild(el('small', 'pouco-dado', 'poucos dados'));
      li.appendChild(corpo); return li;
    }));
    ultSugest = chave;
  }
  if (!(l.sugestoes || []).length) $('#sugestoes').replaceChildren(el('li', 'opcao-vazia', 'As opções aparecem quando der para pensar no pick.'));
  const eu = (l.meuTime || []).find((c) => c.eu);
  const trav = l.momento === 'travado' && eu?.campeao;
  $('#travado').hidden = !trav; $('#travado').textContent = trav ? `Você travou ${eu.campeao}.` : '';
  pintarOponente(l.oponente || {});
  pintarRunas(l.runas);
  pintarBuildSel(l.build, l.runas?.feiticos);
  if (l.momento !== ultMomento) {
    if (l.momento === 'decidir' && ultMomento) Sons.tocar('vez');
    else if (l.momento === 'travado' && ultMomento) Sons.tocar('travado');
    ultMomento = l.momento;
  }
}
// 18/12: build do confronto como no Blitz: feitiços, inicial, botas, núcleo com setas e 4º/5º/6º item com "OU" (vitória e jogos se vierem)
const fmtJogos = (n) => (n >= 1000 ? `${fmtNum(n / 1000, n >= 10000 ? 0 : 1)} mil` : fmtNum(n));
function itemIc(x, cls = 'it') {
  const fig = el('figure', cls);
  fig.appendChild(icone(x.url ? x : null, 'item-ic', x.nome)); fig.title = x.nome;
  if (!x.url) fig.appendChild(el('span', 'it-nome', x.nome));
  if (x.vitoria != null || x.jogos != null) {
    const cap = el('figcaption');
    if (x.vitoria != null) cap.appendChild(el('b', x.vitoria >= 50 ? 'wr bom' : 'wr', `${fmtNum(x.vitoria, 1)}%`));
    if (x.jogos != null) cap.appendChild(el('small', null, `${fmtJogos(x.jogos)} jogos`));
    fig.appendChild(cap);
  }
  return fig;
}
function grupoBuild(rotulo, itens, sep) {
  const g = el('div', 'grupo-build');
  g.appendChild(el('span', 'rotulo', rotulo));
  const fila = el('div', 'fila-itens');
  itens.forEach((x, i) => { if (i && sep) fila.appendChild(el('span', sep === '→' ? 'seta' : 'ou', sep)); fila.appendChild(itemIc(x)); });
  g.appendChild(fila);
  return g;
}
function pintarBuildSel(b, feiticosRunas) {
  const m = window.Icones?.montarBuild(b ? { ...b, feiticos: b.feiticos?.length ? b.feiticos : feiticosRunas } : (feiticosRunas?.length ? { feiticos: feiticosRunas } : null), IC);
  $('#lousa-build').hidden = !m;
  if (!m) return;
  const f = document.createDocumentFragment();
  const topo = el('div', 'build-topo');
  if (m.feiticos.length) { const g = el('div', 'grupo-build'); g.appendChild(el('span', 'rotulo', 'Feitiços')); const fila = el('div', 'fila-itens'); m.feiticos.forEach((x) => fila.appendChild(itemIc(x, 'it feitico'))); g.appendChild(fila); topo.appendChild(g); }
  if (m.inicial.length) topo.appendChild(grupoBuild('Inicial', m.inicial, null));
  if (m.botas.length) topo.appendChild(grupoBuild('Botas', m.botas, 'ou'));
  if (topo.children.length) f.appendChild(topo);
  if (m.nucleo.length) f.appendChild(grupoBuild('Núcleo', m.nucleo, '→'));
  if (m.opcoes.length) { const op = el('div', 'build-opcoes'); m.opcoes.forEach((o) => op.appendChild(grupoBuild(o.rotulo, o.itens, 'ou'))); f.appendChild(op); }
  $('#build-sel').replaceChildren(f);
}
function pintarRelogio() {
  if (modoPartida !== 'selecao') return;
  const resta = fimTimer ? Math.max(0, fimTimer - Date.now()) : null;
  const s = resta == null ? null : Math.ceil(resta / 1000);
  $('#relogio-num').textContent = s == null ? '--' : (s >= 60 ? mmss(s) : String(s));
  $('#relogio').classList.toggle('pouco', s != null && s <= 10 && !!JG.lousa?.timer?.minhaVez);
  $('#relogio-barra').style.transform = `scaleX(${resta == null ? 0 : Math.min(1, resta / totalTimer)})`;
}
setInterval(pintarRelogio, 200);

// ---------- em jogo ----------
let ultProximo = null, ultObjetivo = null, ultArvore = null;
function stat(rotulo, valor, sub, cls) {
  const d = el('div', `stat${cls ? ' ' + cls : ''}`);
  d.append(el('dt', null, rotulo), el('dd', null, valor));
  if (sub) d.appendChild(sub);
  return d;
}
function aoPartida(p) {
  JG.partida = p || null;
  if (p) { JG.lousa = null; JG.fim = null; }
  trocarModo(modoAtual());
  if (!p) return;
  $('#jogo-tempo').textContent = p.tempo != null ? `· ${mmss(p.tempo)}` : '';
  const b = p.build || {};
  const prox = $('#build-proximo');
  prox.textContent = b.proximo || 'Build completa';
  $('#build-motivo').textContent = b.motivo || '';
  const chaveIc = `${b.proximo || ''}|${!!IC}`; // 18/12: ícone do próximo item (só redesenha se mudou)
  if (chaveIc !== ultProxIc) { ultProxIc = chaveIc; const inf = b.proximo ? IC?.item(b.proximo) : null; $('#build-proximo-ic').replaceChildren(...(inf ? [icone(inf, 'item-ic grande', b.proximo)] : [])); }
  // 19/12 (workflow, UI-1): null x '' fazia o som tocar a cada painel (1 s) quando ele ficava sem ouro: era o tique contínuo
  const px = b.proximo || '';
  if (px !== ultProximo) { if (ultProximo !== null && px) { prox.classList.remove('nova'); void prox.offsetWidth; prox.classList.add('nova'); Sons.tocar('objetivo'); } ultProximo = px; }
  // M5 (16/12): o próximo pode ser uma PEÇA; o destaque vai no item do plano que ela fecha (b.alvo), senão no próprio nome
  const alvoProx = b.alvo || b.proximo || null;
  let marcou = false; // só o primeiro item não feito com esse nome
  $('#build-itens').replaceChildren(...(b.itens || []).map((i) => {
    const eProx = !marcou && !i.feito && !!alvoProx && i.nome === alvoProx; if (eProx) marcou = true;
    const li = el('li', `item${i.feito ? ' feito' : ''}${eProx ? ' proximo' : ''}${i.montando ? ' montando' : ''}`);
    const info = IC?.item(i.id ?? i.nome); // 18/12: ícone do item; o nome fica no title
    if (info) { li.classList.add('com-ic'); li.appendChild(icone(info, 'item-ic', i.nome)); }
    li.appendChild(el('span', 'item-nome', i.nome));
    li.title = `${i.nome}: ${i.feito ? 'já tem' : i.montando ? 'montando agora' : (eProx ? 'próximo' : 'depois')}`;
    return li;
  }));
  // 19/12: árvore do item que ele está fechando (ou do próximo do plano): peças que já tem acesas, o que falta apagado, com o preço
  const arv = b.arvore; const chaveArv = JSON.stringify(arv || null) + !!IC;
  if (chaveArv !== ultArvore) {
    ultArvore = chaveArv;
    const no = (n, raiz) => {
      const d = el('div', `no${n.tem ? ' tem' : ''}${raiz ? ' raiz' : ''}`);
      const c = el('div', 'no-item'); const inf = IC?.item(n.id ?? n.nome);
      c.appendChild(inf ? icone(inf, 'item-ic', n.nome) : el('span', 'item-ic sem-ic', letras(n.nome)));
      c.appendChild(el('span', 'no-preco', n.tem ? 'tem' : String(raiz ? n.falta ?? n.custo ?? '' : n.custo ?? '')));
      c.title = `${n.nome}${n.tem ? ' (já tem)' : raiz && n.falta != null ? ` (faltam ${n.falta} de ouro)` : ''}`;
      d.appendChild(c);
      if (n.pecas?.length) { const f = el('div', 'filhos'); f.append(...n.pecas.map((x) => no(x, false))); d.appendChild(f); }
      return d;
    };
    $('#build-arvore').hidden = !arv;
    $('#build-arvore').replaceChildren(...(arv ? [el('span', 'rotulo-meta', `Árvore: ${arv.nome}`), no(arv, true)] : []));
  }
  const ru = p.runas; $('#jogo-runas').hidden = !ru?.chave; // 19/12: runas atuais (fixas na partida)
  $('#jogo-runas').textContent = ru?.chave ? `Runas: ${ru.chave}${ru.principal ? ` (${ru.principal}` : ''}${ru.secundaria ? ` + ${ru.secundaria})` : ru.principal ? ')' : ''} · fixas até a próxima seleção` : '';
  $('#build-troca').hidden = !b.troca;
  $('#build-troca').textContent = b.troca ? `Pelo jogo: ${b.troca.nome}${b.troca.motivo ? ` (${b.troca.motivo})` : ''}` : '';
  const o = p.objetivo;
  $('#obj-texto').textContent = o?.texto || 'Nada urgente agora';
  $('#obj-texto').classList.toggle('apagado', !o?.texto);
  $('#obj-motivo').textContent = o?.motivo || 'Ela avisa quando surgir uma boa opção.';
  const chaveObj = o?.objetivo ? `${o.objetivo}@${o.nasceEm ?? ''}` : (o?.texto || ''); // 19/12: o texto tem a contagem (muda todo segundo): som só quando o OBJETIVO muda (era o "tique")
  if (chaveObj !== ultObjetivo) { if (ultObjetivo !== null && chaveObj) { const t = $('#obj-texto'); t.classList.remove('nova'); void t.offsetWidth; t.classList.add('nova'); Sons.tocar('objetivo'); } ultObjetivo = chaveObj; }
  const r = p.rota || {};
  const d = r.comparacao?.csMin;
  const sub = el('span', 'stat-sub');
  if (r.csMin != null) sub.appendChild(el('span', null, `${fmtNum(r.csMin, 1)}/min`));
  if (d != null) sub.appendChild(el('span', `delta ${d >= 0 ? 'mais' : 'menos'}`, `${d >= 0 ? '+' : '−'}${fmtNum(Math.abs(d), 1)} vs média do elo`));
  $('#stats').replaceChildren(
    stat('CS', fmtNum(r.cs), sub, 'principal'),
    stat('Ouro', fmtNum(r.ouro)), stat('KDA', r.kda || '—'), stat('Visão', fmtNum(r.visao)), stat('Nível', fmtNum(r.nivel)),
  );
}

// ---------- fim ----------
function aoFim(f) {
  JG.fim = f || null;
  if (f) { JG.lousa = null; JG.partida = null; }
  trocarModo(modoAtual());
  if (!f) return;
  // N5: crash/remake não tem feedback: "Partida encerrada." em vez de "montando o feedback" para sempre
  $('#fim-texto').textContent = f.feedback || (f.semResumo ? 'Partida encerrada.' : 'Ela está montando o feedback da partida…');
  $('#fim-texto').classList.toggle('apagado', !f.feedback);
}
$('#fim-fechar').onclick = () => { Sons.tocar('clique'); JG.fim = null; trocarModo(modoAtual()); };

// ---------- ligação com o main ----------
function aoEstado(e) { const mudouCanal = e.canal !== ultimo.canal; ultimo = e; pintarTopo(); if (mudouCanal) pintarMembros(); }
const aoMembros = (m) => { membros = m.membros || []; pintarMembros(); };
lady.onEstado((e) => { if (!PREVIA) aoEstado(e); });
lady.onMsg(mensagem);
lady.onMembros(aoMembros);
lady.onLousa(aoLousa); lady.onPartida(aoPartida); lady.onFimPartida(aoFim);
lady.onDdragon?.(aoCatalogo); lady.ddragon?.().then(aoCatalogo).catch(() => {}); // 18/12: ícones (sem rede e sem cache: iniciais)
window.ladyUI = { estado: aoEstado, msg: mensagem, membros: aoMembros, lousa: aoLousa, partida: aoPartida, fim: aoFim, catalogo: aoCatalogo }; // usado pela prévia
lady.onLog(addLog);
lady.onLatencia((l) => { lat = l; pintarTopo(); });
lady.onAtalho((a) => { if (a === 'ajustes') abrirAba('ajustes'); });
setInterval(() => { if (ultimo.silencioAte > Date.now()) pintarTopo(); }, 1000);
(async () => {
  const i = await lady.init();
  cfg = i.cfg; aplicarEscala(cfg.escala || 1); aplicarSons(); aplicarModo();
  membros = i.membros || [];
  i.log.forEach(addLog);
  if (i.historico.length && !PREVIA) {
    teveHistorico = true;
    const d = document.createElement('li'); d.className = 'divisor'; d.textContent = 'Conversa anterior'; $('#vazio')?.remove(); $('#conversa').appendChild(d);
    i.historico.forEach(mensagem);
  }
  pintarMembros();
  const j = i.jogo || {}; // janela reaberta no meio da partida
  if (j.fim) aoFim(j.fim); else if (j.partida) aoPartida(j.partida); else if (j.lousa) aoLousa(j.lousa);
})();
