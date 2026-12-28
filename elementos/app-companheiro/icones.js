// 18/12: monta o que a tela desenha com ícone (campeão, feitiço, item, runa) a partir do catálogo do Data Dragon que o main manda.
// Funções puras, sem DOM: rodam na página (window.Icones) e no Node (testes/icones-app-unit.mjs).
// A imagem sai de "lady-img://dd/<caminho>", que o main serve do cache em disco (app/ddragon.js). Sem catálogo: tudo null e a tela
// cai nas iniciais de sempre.
'use strict';
(function (raiz) {
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const BASE = 'lady-img://dd/';
  const img = (rel) => BASE + encodeURI(rel);

  /** resolvedor de nomes -> {id, nome (pt-BR), url}; aceita nome em pt-BR ou inglês, id do Data Dragon ou número. */
  function criarIcones(cat) {
    if (!cat || !cat.versao) return null;
    const v = cat.versao;
    // runas: índice nome/apelido/id -> {runa, estilo, linha}
    const runaIdx = new Map(); const estiloIdx = new Map();
    for (const e of cat.estilos || []) {
      for (const kk of [norm(e.nome), norm(e.en), String(e.id)]) if (kk) estiloIdx.set(kk, e);
      (e.linhas || []).forEach((linha, li) => linha.forEach((r) => { for (const kk of [norm(r.nome), norm(r.en), String(r.id)]) if (kk && !runaIdx.has(kk)) runaIdx.set(kk, { runa: r, estilo: e, linha: li }); }));
    }
    const campeao = (x) => {
      if (x == null || x === '') return null;
      const id = cat.campeoes?.[norm(x)] || cat.campeoes?.[String(x)];
      return id ? { id, nome: cat.campeaoNome?.[id] || String(x), url: img(`${v}/img/champion/${id}.png`) } : null;
    };
    const item = (x) => {
      if (x == null || x === '') return null;
      const s = String(typeof x === 'object' ? (x.id ?? x.nome ?? '') : x);
      const id = /^\d+$/.test(s) && cat.itens?.[s] ? s : cat.itemPorNome?.[norm(s)];
      return id ? { id, nome: cat.itens[id] || s, url: img(`${v}/img/item/${id}.png`) } : null;
    };
    const feitico = (x) => {
      if (x == null || x === '') return null;
      const id = cat.feiticoPorNome?.[norm(x)] || cat.feiticoPorNome?.[String(x)];
      const f = id && cat.feiticos?.[id];
      return f ? { id, nome: f.nome, url: img(`${v}/img/spell/${f.arquivo}`) } : null;
    };
    const runa = (x) => { const r = x == null ? null : runaIdx.get(norm(x)) || runaIdx.get(String(x)); return r || null; };
    const estilo = (x) => (x == null ? null : estiloIdx.get(norm(x)) || estiloIdx.get(String(x)) || null);
    const urlRuna = (icone) => img(`img/${icone}`);
    return { versao: v, campeao, item, feitico, runa, estilo, urlRuna, fragmentos: cat.fragmentos || [] };
  }

  const nomeDe = (x) => (x && typeof x === 'object' ? (x.nome ?? x.runa ?? x.id ?? '') : x);

  /**
   * Página de runas como no cliente: árvore primária (keystone + 3 linhas), secundária (3 linhas, 2 acesas) e 3 linhas de fragmentos.
   * r (da lousa): { chave, principal?, secundaria?, primarias?, secundarias?, lista?, fragmentos?, motivo? }. lista = primarias
   * sem a chave + secundarias (formato de src/jogo/lousa.js em 17/12). null se não der para achar a árvore (a tela usa o texto).
   */
  function montarRunas(r, ic) {
    if (!r || !ic) return null;
    const nomes = [r.chave, ...(r.primarias || []), ...(r.secundarias || []), ...(r.lista || [])].map(nomeDe).filter(Boolean);
    const achadas = nomes.map((n) => ({ n, a: ic.runa(n) }));
    let pri = ic.estilo(r.principal) || ic.runa(r.chave)?.estilo || null;
    if (!pri) { // sem nome da árvore nem keystone: a árvore com mais runas citadas
      const conta = new Map(); for (const { a } of achadas) if (a) conta.set(a.estilo, (conta.get(a.estilo) || 0) + 1);
      pri = [...conta.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] || null;
    }
    if (!pri) return null;
    let sec = ic.estilo(r.secundaria);
    if (!sec || sec === pri) sec = achadas.find(({ a }) => a && a.estilo !== pri)?.a.estilo || null;
    const escolhidas = new Set(achadas.filter(({ a }) => a).map(({ a }) => a.runa.id));
    const soltas = achadas.filter(({ a }) => !a || (a.estilo !== pri && a.estilo !== sec)).map(({ n }) => n);
    const linhas = (e, de) => e.linhas.slice(de).map((l) => l.map((x) => ({ id: x.id, nome: x.nome, url: ic.urlRuna(x.icone), ativa: escolhidas.has(x.id) })));
    // fragmentos: ids ou nomes, um por linha, na ordem; sem dado = linhas todas apagadas
    const fr = Array.isArray(r.fragmentos) ? r.fragmentos.map(nomeDe) : [];
    const fragmentos = (ic.fragmentos || []).map((linha, i) => linha.map((x) => ({ id: x.id, nome: x.nome, url: ic.urlRuna(x.icone),
      ativa: fr[i] != null && (String(fr[i]) === String(x.id) || norm(fr[i]) === norm(x.nome)) })));
    return {
      primaria: { id: pri.id, nome: pri.nome, url: ic.urlRuna(pri.icone), linhas: linhas(pri, 0) },
      secundaria: sec ? { id: sec.id, nome: sec.nome, url: ic.urlRuna(sec.icone), linhas: linhas(sec, 1) } : null,
      fragmentos, semFragmentos: !fragmentos.some((l) => l.some((x) => x.ativa)),
      soltas, motivo: r.motivo || null,
    };
  }

  // vitória em % (51 ou 0,51 viram 51); fração <= 1 é proporção, acima disso já é porcentagem
  const pct = (v) => (v == null || v === '' || !Number.isFinite(+v) ? null : Math.round((+v <= 1 ? +v * 100 : +v) * 10) / 10);
  /** item da build: string (nome), número/"3157" (id) ou {nome|id, vitoria, jogos}. Mantém o nome mesmo sem ícone. */
  function itemDaBuild(x, ic) {
    const o = x && typeof x === 'object' ? x : { nome: x };
    const achado = ic ? ic.item(o.id ?? o.nome) : null;
    const nome = achado?.nome || (o.nome != null ? String(o.nome) : (o.id != null ? String(o.id) : ''));
    return { id: achado?.id || (o.id != null ? String(o.id) : null), nome, url: achado?.url || null, vitoria: pct(o.vitoria), jogos: Number.isFinite(+o.jogos) && o.jogos != null ? Math.round(+o.jogos) : null };
  }

  /**
   * Build da seleção como no Blitz: inicial, botas, núcleo em sequência (setas) e 4º/5º/6º item com "OU".
   * b: { inicial, botas, nucleo, opcoes4, opcoes5, opcoes6, feiticos } (listas de nomes, ids ou {nome|id, vitoria, jogos}).
   */
  function montarBuild(b, ic) {
    if (!b || typeof b !== 'object') return null;
    const L = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]).map((x) => itemDaBuild(x, ic)).filter((x) => x.nome);
    const r = {
      inicial: L(b.inicial), botas: L(b.botas), nucleo: L(b.nucleo),
      opcoes: [['4º item', b.opcoes4], ['5º item', b.opcoes5], ['6º item', b.opcoes6]].map(([rotulo, v]) => ({ rotulo, itens: L(v) })).filter((o) => o.itens.length),
      feiticos: (Array.isArray(b.feiticos) ? b.feiticos : []).map((f) => { const n = nomeDe(f); const a = ic ? ic.feitico(n) : null; return { nome: a?.nome || String(n || ''), url: a?.url || null }; }).filter((f) => f.nome),
    };
    return r.inicial.length || r.botas.length || r.nucleo.length || r.opcoes.length || r.feiticos.length ? r : null;
  }

  const api = { criarIcones, montarRunas, montarBuild, itemDaBuild, norm };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Icones = api;
})(typeof window !== 'undefined' ? window : globalThis);
