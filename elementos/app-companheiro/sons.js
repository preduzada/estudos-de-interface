// Sons da interface, sintetizados na hora com Web Audio (nenhum arquivo, nenhuma amostra copiada; mesma ideia do
// voz-app/ui/sons/gerar.mjs: seno + 2 parciais de sino, ataque de 6 ms, decaimento exponencial, passa-baixa).
// Regras: curtos (<= 0,35 s), volume baixo (mestre -24 dB, clique -32 dB), no máximo 1 aviso a cada 1,2 s,
// nada em loop. Saem só no PC (o bot não captura o áudio do app). Desligáveis em Ajustes (cfg.sons).
'use strict';
const Sons = (() => {
  let ctx = null, ultimoAviso = 0, ligado = true;
  // [frequência Hz, início s, duração s]; intervalos consonantes (quinta, quarta, oitava), sem nada agudo demais
  const NOTAS = {
    abrir:    { g: 0.063, n: [[659.25, 0, 0.18], [987.77, 0.07, 0.26]] },     // a lousa ou o painel apareceu
    vez:      { g: 0.07,  n: [[783.99, 0, 0.16], [1046.5, 0.09, 0.3]] },      // sua vez de banir/escolher
    travado:  { g: 0.056, n: [[523.25, 0, 0.14], [783.99, 0.06, 0.32]] },     // pick travado
    objetivo: { g: 0.05,  n: [[880, 0, 0.22]] },                              // objetivo novo ou próximo item mudou
    fim:      { g: 0.056, n: [[783.99, 0, 0.18], [587.33, 0.09, 0.34]] },     // fim de partida (descendente)
    clique:   { g: 0.025, n: [[1760, 0, 0.035]], clique: true },               // botão principal
  };
  const PARCIAIS = [[1, 1], [2.01, 0.18], [3.02, 0.05]];
  function tocar(nome) {
    const s = NOTAS[nome]; if (!s || !ligado) return;
    const agora = performance.now();
    if (!s.clique) { if (agora - ultimoAviso < 1200) return; ultimoAviso = agora; }
    try {
      ctx = ctx || new AudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      const mestre = ctx.createGain(); mestre.gain.value = s.g;
      const filtro = ctx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 3400;
      mestre.connect(filtro); filtro.connect(ctx.destination);
      const t0 = ctx.currentTime + 0.01;
      for (const [f, ini, dur] of s.n) {
        for (const [mult, amp] of PARCIAIS) {
          const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * mult;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0 + ini);
          g.gain.exponentialRampToValueAtTime(amp, t0 + ini + 0.006);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + ini + dur);
          o.connect(g); g.connect(mestre); o.start(t0 + ini); o.stop(t0 + ini + dur + 0.03);
        }
      }
    } catch { /* sem áudio: segue sem som */ }
  }
  return { tocar, ligar: (v) => { ligado = !!v; } };
})();
