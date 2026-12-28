// Tela do painel: toca o áudio (streaming por Web Audio ou arquivo por <audio>) e acende a legenda palavra a palavra.
'use strict';
const $ = (s) => document.querySelector(s);
let E = null;               // último estado do main
let vozes = [];

// ---------- legenda ----------
// Tempo por palavra: peso por sílabas + pausa na pontuação, ancorado nas pausas reais do áudio (silêncios vindos do main).
const L = { id: null, palavras: [], tempos: [], el: [], frasesEl: [], duracao: 0, inicio: 0, fim: 0, silencios: [], estimada: true };
function silabas(w) { const m = w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[aeiouy]+/g); return Math.max(1, m ? m.length : 1); }
function montarLegenda(id, texto, projeto) {
  L.id = id; L.palavras = []; L.el = []; L.frasesEl = [];
  const main = $('#legenda'); main.innerHTML = '';
  if (projeto) { const p = document.createElement('p'); p.className = 'projeto'; p.textContent = projeto; main.appendChild(p); }
  const frases = texto.split(/(?<=[.!?…])\s+/).filter(Boolean);
  frases.forEach((fr, fi) => {
    const p = document.createElement('p'); p.className = 'frase'; L.frasesEl.push(p);
    fr.split(/\s+/).filter(Boolean).forEach((w, k, arr) => {
      const s = document.createElement('span'); s.className = 'p'; s.textContent = w; p.appendChild(s);
      if (k < arr.length - 1) p.appendChild(document.createTextNode(' '));
      L.palavras.push({ w, frase: fi, fimFrase: k === arr.length - 1, virgula: /[,;:]$/.test(w) });
      L.el.push(s);
    });
    main.appendChild(p);
  });
  L.duracao = estimarDuracao(texto); L.inicio = 0.15; L.fim = L.duracao; L.silencios = []; L.estimada = true;
  calcularTempos();
}
const estimarDuracao = (t) => t.length / 14.5 + (t.match(/[.!?…]/g) || []).length * 0.35 + 0.3;
function pesos() { return L.palavras.map((p) => silabas(p.w) + 0.35); }
function calcularTempos() {
  const n = L.palavras.length; if (!n) return;
  const ps = pesos();
  // fronteiras candidatas (depois da palavra i): fim de frase pesa mais que vírgula
  const fronteiras = [];
  L.palavras.forEach((p, i) => { if (i < n - 1 && (p.fimFrase || p.virgula)) fronteiras.push(i); });
  // estimativa sem âncoras: distribui pela fala útil, com pausa extra nas fronteiras
  const pausa = (i) => (L.palavras[i].fimFrase ? 1.6 : L.palavras[i].virgula ? 0.8 : 0);
  const unid = ps.map((w, i) => w + pausa(i));
  const total = unid.reduce((a, b) => a + b, 0);
  const util = Math.max(0.5, L.fim - L.inicio);
  let t = L.inicio; const est = [];
  for (let i = 0; i < n; i++) { const d = (unid[i] / total) * util; est.push([t, t + d * (ps[i] / unid[i])]); t += d; }
  // âncoras: cada silêncio real vai para a fronteira estimada mais próxima, em ordem
  const anc = []; let f0 = 0;
  for (const [a, b] of L.silencios) {
    let melhor = -1, dist = 1e9;
    for (let k = f0; k < fronteiras.length; k++) { const dd = Math.abs(est[fronteiras[k]][1] - a); if (dd < dist) { dist = dd; melhor = k; } }
    if (melhor >= 0 && dist < 1.5) { anc.push({ i: fronteiras[melhor], ini: a, fim: b }); f0 = melhor + 1; }
  }
  // distribui entre âncoras
  const tempos = new Array(n);
  let iA = 0, tA = L.inicio;
  const blocos = [...anc, { i: n - 1, ini: L.fim, fim: L.fim }];
  for (const bl of blocos) {
    const seg = ps.slice(iA, bl.i + 1), soma = seg.reduce((a, b) => a + b, 0) || 1;
    let tt = tA; const dur = Math.max(0.1, bl.ini - tA);
    for (let k = iA; k <= bl.i; k++) { const d = (ps[k] / soma) * dur; tempos[k] = [tt, tt + d]; tt += d; }
    iA = bl.i + 1; tA = bl.fim;
    if (iA >= n) break;
  }
  L.tempos = tempos;
}
let ultimoIdx = -1;
function acender(pos) {
  if (!L.tempos.length) return;
  let idx = -1;
  for (let i = 0; i < L.tempos.length; i++) { if (pos >= L.tempos[i][0]) idx = i; else break; }
  if (idx === ultimoIdx) return;
  if (ultimoIdx >= 0 && L.el[ultimoIdx]) L.el[ultimoIdx].classList.remove('agora');
  ultimoIdx = idx;
  if (idx < 0) return;
  L.el[idx].classList.add('agora');
  const fr = L.palavras[idx].frase;
  L.frasesEl.forEach((p, k) => { p.classList.toggle('dita', k < fr); p.classList.toggle('atual', k === fr); });
  const alvo = L.frasesEl[fr];
  if (alvo) { const m = $('#legenda'); const top = alvo.offsetTop - m.offsetTop - 8; if (Math.abs(m.scrollTop - top) > 4) m.scrollTop = top; }
}
function legendaInteira() { if (ultimoIdx >= 0 && L.el[ultimoIdx]) L.el[ultimoIdx].classList.remove('agora'); ultimoIdx = -1; L.frasesEl.forEach((p) => { p.classList.remove('dita'); p.classList.add('atual'); }); }

// ---------- reprodução ----------
const P = { modo: null, ctx: null, ganho: null, segs: [], proximo: 0, audio: null, raf: 0, fimStream: false, id: null, seq: 0, timerFim: 0 };
function volume() { return (E?.cfg.volume ?? 100) / 100; }
function pararTudo() {
  cancelAnimationFrame(P.raf); clearTimeout(P.timerFim);
  if (P.ctx) { try { P.ctx.close(); } catch {} }
  if (P.audio) { const a = P.audio; P.audio = null; a.onended = a.onerror = null; a.pause(); a.removeAttribute('src'); a.load(); }
  Object.assign(P, { modo: null, ctx: null, ganho: null, segs: [], proximo: 0, audio: null, fimStream: false, id: null, seq: 0, timerFim: 0 });
  legendaInteira();
}
function posicao() {
  if (P.modo === 'arquivo' && P.audio) return P.audio.currentTime;
  if (P.modo === 'stream' && P.ctx) {
    const agora = P.ctx.currentTime - (P.ctx.outputLatency || 0);
    let pos = 0; for (const s of P.segs) { if (agora < s.t0) break; pos = s.off + Math.min(agora - s.t0, s.dur); }
    return pos;
  }
  return 0;
}
function laco() {
  acender(posicao());
  if (P.modo === 'stream' && P.fimStream && P.ctx && P.ctx.currentTime > P.proximo + 0.2) { terminou(); return; }
  P.raf = requestAnimationFrame(laco);
}
function terminou() { const seq = P.seq; pararTudo(); window.voz.ctl({ acao: 'terminou', seq }); }
function iniciarStream(d) {
  pararTudo();
  P.modo = 'stream'; P.id = d.id; P.seq = d.seq;
  P.ctx = new AudioContext({ sampleRate: d.taxa || 24000 });
  P.ganho = P.ctx.createGain(); P.ganho.gain.value = volume(); P.ganho.connect(P.ctx.destination);
  P.proximo = P.ctx.currentTime + 0.15; // pequena folga contra picote
  laco();
}
function pedacoPcm(d) {
  if (P.modo !== 'stream' || d.seq !== P.seq) return;
  const b = d.pcm, n = Math.floor(b.byteLength / 2), dv = new DataView(b.buffer, b.byteOffset, n * 2);
  const buf = P.ctx.createBuffer(1, n, P.ctx.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = dv.getInt16(i * 2, true) / 32768;
  const src = P.ctx.createBufferSource(); src.buffer = buf; src.connect(P.ganho);
  const t0 = Math.max(P.proximo, P.ctx.currentTime + 0.02);
  const off = P.segs.length ? P.segs[P.segs.length - 1].off + P.segs[P.segs.length - 1].dur : 0;
  src.start(t0); P.segs.push({ t0, off, dur: buf.duration }); P.proximo = t0 + buf.duration;
  // enquanto não sabemos a duração final, a estimativa cresce se o áudio passar dela
  if (L.estimada && off + buf.duration > L.fim) { L.fim = off + buf.duration + 0.8; L.duracao = L.fim; calcularTempos(); }
}
function tocarArquivo(d) {
  pararTudo();
  P.modo = 'arquivo'; P.id = d.id; P.seq = d.seq;
  const a = new Audio(d.url); a.preservesPitch = true; a.playbackRate = Number(E?.cfg.velocidade || 1); a.volume = volume();
  a.onended = () => terminou();
  a.onerror = () => { if (P.audio === a) { aviso('Não consegui tocar o áudio.'); terminou(); } };
  a.onloadedmetadata = () => { if (!d.duracao && isFinite(a.duration)) { L.fim = a.duration - 0.25; L.duracao = a.duration; calcularTempos(); } };
  a.onplaying = () => console.log(`tocando: duracao ${a.duration}`);
  P.audio = a; a.play().catch(() => { if (P.audio === a) { aviso('Não consegui tocar o áudio.'); terminou(); } });
  laco();
}
function aplicarAnalise(d) {
  if (!d || !d.duracao) return;
  L.duracao = d.duracao; L.inicio = d.inicio ?? 0.1; L.fim = d.fim ?? d.duracao; L.silencios = d.silencios || []; L.estimada = false;
  calcularTempos();
}

// ---------- tela ----------
function aviso(t) { const a = $('#aviso'); a.textContent = t; a.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => (a.hidden = true), 6000); }
const NOME_MOTOR = { expressiva: 'Expressiva', rapida: 'Rápida', edge: 'Reserva', cache: 'Guardada', auto: 'Automático' };
function render() {
  if (!E) return;
  document.documentElement.style.setProperty('--px', `${E.cfg.legenda_px || 16}px`);
  const fase = E.tocando ? E.tocando.fase : 'pronta';
  const est = $('#estado'); est.dataset.fase = fase;
  est.textContent = fase === 'gerando' ? 'Gerando a voz' : fase === 'tocando' ? 'Falando' : 'Pronta';
  const m = E.tocando?.motor || E.cfg.motor;
  $('#motor').textContent = `${NOME_MOTOR[m] || m} · expressiva ${E.cota.restantes}/${E.cota.total} hoje`;
  $('#bTocar').textContent = E.tocando ? 'Parar' : 'Tocar';
  $('#volume').value = E.cfg.volume; $('#velocidade').value = String(E.cfg.velocidade);
  if (document.activeElement !== $('#cMotor')) $('#cMotor').value = E.cfg.motor;
  if (document.activeElement !== $('#cVoz') && vozes.length) $('#cVoz').value = E.cfg.voz;
  if (document.activeElement !== $('#cEstilo')) $('#cEstilo').value = E.cfg.estilo_voz;
  $('#cSozinho').checked = E.cfg.tocar_sozinho;
  document.querySelectorAll('.tam').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.px) === E.cfg.legenda_px)));
  const vd = vozes.find((v) => v.id === E.cfg.voz); $('#vozDesc').textContent = vd ? vd.desc : '';
  lista('#sessoes', E.sessoes, (s) => [`${s.projeto || 'sessão'} · ${s.sid.slice(0, 8)}`, s.ligada ? 'voz ligada' : 'modo normal',
    s.ligada ? 'Desligar' : 'Ligar', () => window.voz.ctl({ acao: 'sessao', sid: s.sid, ligada: !s.ligada }).then(atualizar)], 'Nenhuma sessão ainda.');
  lista('#historico', E.falas, (f) => [f.texto, hora(f.t), 'Tocar', () => window.voz.ctl({ acao: 'tocar', id: f.id, alternar: false })], 'Nenhuma fala ainda.');
  lista('#visuais', E.visuais, (v) => [v.titulo, v.tipo, 'Ver', () => window.voz.ctl({ acao: 'visual', id: v.id })], 'Nenhum visual ainda.');
  // primeira abertura: mostra a última fala
  if (!L.id && E.falas[0]) montarLegenda(E.falas[0].id, E.falas[0].texto, E.falas[0].projeto);
}
function hora(t) { try { return new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); } catch { return ''; } }
function lista(sel, itens, fn, vazio) {
  const ul = $(sel); ul.innerHTML = '';
  if (!itens.length) { const li = document.createElement('li'); li.innerHTML = '<span class="meta"></span>'; li.firstChild.textContent = vazio; ul.appendChild(li); return; }
  for (const it of itens) {
    const [txt, meta, rot, acao] = fn(it);
    const li = document.createElement('li');
    const a = document.createElement('span'); a.className = 'txt'; a.textContent = txt; a.title = txt;
    const b = document.createElement('span'); b.className = 'meta'; b.textContent = meta;
    const c = document.createElement('button'); c.textContent = rot; c.onclick = acao;
    li.append(a, b, c); ul.appendChild(li);
  }
}
async function atualizar() { E = await window.voz.estado(); render(); }

let visualPendente = null;
window.voz.on('estado', (d) => { E = d; render(); });
window.voz.on('fala:nova', (d) => { if (!P.modo) montarLegenda(d.id, d.texto, d.projeto); });
window.voz.on('audio:inicio', (d) => {
  montarLegenda(d.id, d.legenda, null);
  if (d.modo === 'stream') iniciarStream(d); else { aplicarAnalise(d); tocarArquivo(d); }
});
window.voz.on('audio:pcm', pedacoPcm);
window.voz.on('audio:fim', (d) => {
  if (d.seq !== P.seq || P.modo !== 'stream') return;
  aplicarAnalise(d); P.fimStream = true;
  // relógio de reserva: com a janela escondida o requestAnimationFrame para
  const falta = Math.max(0, P.proximo - P.ctx.currentTime) + 0.3;
  P.timerFim = setTimeout(() => { if (P.seq === d.seq) terminou(); }, falta * 1000);
});
window.voz.on('parar', () => pararTudo());
window.voz.on('aviso', aviso);
window.voz.on('visual:novo', (d) => { visualPendente = d.id; $('#cartaoTitulo').textContent = d.titulo; $('#cartao').hidden = false; });

$('#bTocar').onclick = () => window.voz.ctl({ acao: E?.tocando ? 'parar' : 'tocar' });
$('#bRepetir').onclick = () => window.voz.ctl({ acao: 'tocar', id: L.id, alternar: false });
$('#volume').oninput = (e) => { const v = Number(e.target.value); if (P.ganho) P.ganho.gain.value = v / 100; if (P.audio) P.audio.volume = v / 100; };
$('#volume').onchange = (e) => window.voz.ctl({ acao: 'config', volume: Number(e.target.value) });
$('#velocidade').onchange = (e) => { const v = Number(e.target.value); if (P.audio) P.audio.playbackRate = v; window.voz.ctl({ acao: 'config', velocidade: v }); };
$('#cMotor').onchange = (e) => window.voz.ctl({ acao: 'config', motor: e.target.value });
$('#cVoz').onchange = (e) => window.voz.ctl({ acao: 'config', voz: e.target.value });
$('#cEstilo').onchange = (e) => window.voz.ctl({ acao: 'config', estilo_voz: e.target.value });
$('#cSozinho').onchange = (e) => window.voz.ctl({ acao: 'config', tocar_sozinho: e.target.checked });
document.querySelectorAll('.tam').forEach((b) => (b.onclick = () => window.voz.ctl({ acao: 'config', legenda_px: Number(b.dataset.px) })));
$('#bAjustes').onclick = () => {
  const s = $('#ajustes'); s.hidden = !s.hidden; $('#bAjustes').setAttribute('aria-expanded', String(!s.hidden));
  document.body.classList.toggle('ajustes-abertos', !s.hidden);
};
$('#cartaoVer').onclick = () => { $('#cartao').hidden = true; if (visualPendente) window.voz.ctl({ acao: 'visual', id: visualPendente }); };
$('#cartaoDepois').onclick = () => { $('#cartao').hidden = true; };
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select')) return;
  if (e.key === ' ') { e.preventDefault(); $('#bTocar').click(); }
  if (e.key === 'Escape') window.voz.ctl({ acao: 'esconder' });
});

(async () => {
  vozes = await window.voz.vozes();
  const sel = $('#cVoz');
  for (const v of vozes) { const o = document.createElement('option'); o.value = v.id; o.textContent = v.nome; sel.appendChild(o); }
  await atualizar();
})();
