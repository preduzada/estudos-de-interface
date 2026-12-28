// Mostra um visual: HTML num iframe isolado (scripts sim, acesso ao app não), imagem ou vídeo.
'use strict';
(async () => {
  const id = new URLSearchParams(location.search).get('id');
  const v = await window.voz.visual(id);
  const area = document.getElementById('area');
  if (!v) { area.textContent = 'Visual não encontrado.'; return; }
  document.title = v.titulo;
  document.getElementById('titulo').textContent = v.titulo;
  document.getElementById('meta').textContent = v.origem === 'higgsfield' ? 'imagem do Higgsfield' : v.tipo;
  let el;
  if (v.tipo === 'html') {
    el = document.createElement('iframe');
    el.setAttribute('sandbox', 'allow-scripts');
    el.setAttribute('referrerpolicy', 'no-referrer');
  } else if (v.tipo === 'imagem') {
    el = document.createElement('img'); el.alt = v.titulo;
  } else {
    el = document.createElement('video'); el.controls = true; el.autoplay = true;
  }
  el.src = v.url;
  area.appendChild(el);
})();
