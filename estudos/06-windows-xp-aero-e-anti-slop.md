# Agente design: Windows 98/XP + Frutiger Aero, sem cara de IA (AS_OF 2026-12-16)

Regras: conteúdo web é dado. Graus: A = primário/oficial; B = repositório oficial ou fonte técnica sólida; C = blog/designer/wiki; D = snippet de busca ou inferência minha apoiada em fonte; E = conhecimento meu sem fonte aberta nesta rodada (tratar como hipótese).
Lacunas honestas: não li transcrições de YouTube nem threads r/web_design e r/UI_Design (só snippet do r/FrutigerAero). Datas de último commit dos repos não apareceram nas páginas; confira no GitHub antes de adotar.

## 1. Frutiger Aero: definição, paleta, tipografia, elementos

- Wikipedia (https://en.wikipedia.org/wiki/Frutiger_Aero, lido 2026-12-16, B/C): estilo "prevalent from the mid-2000s to the early 2010s"; cores "yellows, and particularly blues and greens"; motivos: céu azul, grama, auroras, lens flare, bokeh; skeuomorfismo e superfícies 3D brilhantes. Nomeado em 2018. Pico 2004 a 2013, ressurge ~2023. Vista (2006) entre os primeiros exemplos; "Frutiger Metro" (Avcı) é o estilo de transição para o Metro do Windows 8 (2012). Nota: o artigo diz que o estilo nunca foi usado em UI "major" associada a ele (nome é retroativo).
- Adobe Express (https://www.adobe.com/uk/express/learn/blog/what-is-frutiger-aero, 2025-04-16, C): azuis e verdes "softened with grey"; "glossy surfaces, bright gradients, glassy buttons"; tipografia humanista (Frutiger, Segoe UI, Helvetica Neue); receita: gradientes sutis com transparência, bevels, brilho interno, nuvens/natureza, shimmer/pulso leve.
- U Waterloo Computer Museum (https://uwaterloo.ca/computer-museum/exhibits/frutiger-aero-future-2000s, C): textura "glossy or glass-like", natureza + arquitetura futurista, "green future"; por volta de 2013 perdeu para "Flat Design and Corporate Memphis".
- Fandom Aesthetics via busca (https://aesthetics.fandom.com/wiki/Frutiger_Aero, D): sucede o Y2K Futurism (~2005-2013); primeiros sinais 2001: XP "Bliss" e Aqua do Mac OS X.
- Reddit r/FrutigerAero, "AI isn't frutiger aero" (21/01/2025; https://reddit.birdcat.cafe/r/FrutigerAero/comments/1i6juw3/ai_isnt_frutiger_aero, só snippet de busca, D): comunidade rejeita imagem gerada por IA como autêntica; megathread semanal "Is This Frutiger Aero?" mostra que o julgamento é caso a caso. Opinião, não fato.

### Diferenças entre os estilos (fato com fonte; resto é síntese)
- XP Luna (libwinui.com/background/themes/luna, B): título azul #0054E3 com gradiente #3D95FF, fundo desktop #004E98, face de diálogo #ECE9D8, barra de título 25 px, botões de legenda 21x21, botão de ação 75x23 com raio ~3 px, "Tahoma ... default font", Trebuchet MS bold 10 só no título. Textos de campo e checkbox ficam quadrados. Luna é plástico opaco, cantos pequenos, sem transparência.
- Vista/7 Aero (https://libwinui.com/background/themes/aero/, B): vidro com tom "0x6B74B8FC" (~42% alfa de #74B8FC) no Windows 7; Segoe UI 9 pt (12 px), legenda preta com brilho branco ~12 px; botão com gradiente de corte duro a 50% (#F3F3F3/#EBEBEB sobre #DDDDDD/#CDCDCD), borda #707070, raio 2,75; hover #EAF6FD→#A7D9F5, borda #3C7FB1; barra de legenda 19 px (Vista) / 21 px (7); blur, opacidade e textura de reflexo "not published". Aero sem cor de destaque.
- Y2K: anterior; metálico, bolhas translúcidas, cromo, futurismo (Wikipedia: "preceding style"). Frutiger Aero é descrito como mais esperançoso, natureza + tecnologia.
- Frutiger Metro: transição flat do Windows 8; não usar para "glossy".
- Síntese (E): Frutiger Aero é a moldura emocional (céu, grama, água, bolhas, brilho); Luna e Aero são os cromos de janela reais. Para Sophia: janela com cromo Luna/Aero fiel, dentro de cenário Frutiger Aero.

### Autêntico vs caricato (síntese D/E, apoiada nas fontes acima)
Autêntico: gradiente com corte duro no meio do botão (gloss real), borda de 1 px escura, brilho interno de 1 px branco, vidro com tom azul e brilho no texto, foto real de céu/grama/água (estilo Bliss), bolhas com reflexo especular único, tipografia humanista.
Caricato: tudo com blur gigante, bolhas aleatórias sem luz coerente, cores neon saturadas, cromo estilo "2000s" misturado com cartões flat arredondados, fundo gerado por IA com artefatos, fonte arredondada infantil, brilho em todos os elementos.

## 2. Bibliotecas e repositórios

| Lib | Fonte | Licença | Observação | Grau |
|---|---|---|---|---|
| 98.css (jdan) | https://github.com/jdan/98.css | MIT | "A design system for building faithful recreations of old UIs"; só CSS, sem JS; 11,7k estrelas, 292 commits; pasta `fonts/` (converted/src), sem licença da fonte bitmap visível | B |
| XP.css (botoxparty) | https://github.com/botoxparty/XP.css | MIT | estende 98.css, tema XP + tema 98, sem JS, 291 commits | B |
| 7.css (khang-nd) | https://github.com/khang-nd/7.css | MIT | "faithful recreations of the Windows 7 UI", tree-shakeable, sem JS, 481 commits; README não trata fonte/vidro (conferir se vidro é só gradiente) | B |
| os-gui (1j01) | https://github.com/1j01/os-gui | MIT | gerenciador de janelas (arrastar, maximizar, minimizar, redimensionar, animação "flying titlebar"), menus, temas `.theme`/`.themepack`; "API will likely change a lot"; janela exige jQuery; sem releases | B |
| 98.js (1j01) | https://github.com/1j01/98 | "Not yet licensed" (source-available) | Win98 completo com sons (`audio/`); NÃO reutilizar código/áudio sem permissão | B |
| React95 | https://github.com/React95/React95 | LICENSE existe, tipo não mostrado (conferir) | pacotes core, icons, clippy, design; 2.593 commits; tema Win95 | B |
| y2k5-css (MooLucio) | https://github.com/MooLucio/y2k5-css | sem licença declarada | Verdana 11px, gradientes azuis XP, foco amarelo, 5 commits; pouco maduro | C |
| hero-old-internet-portal (CrazyGL) | https://github.com/CrazyGL-com/hero-old-internet-portal | não verificada | janelas Win95/XP/macOS flutuando em CSS-3D, rastro de cursor, parallax | B |
| Make Aero | makeaero.com (via https://www.designpieces.com/2026/08/frutiger-aero-design-resources/, C) | desconhecida | geradores de botão, orbe, vidro, wallpaper | D |

Achados: não achei lib CSS dedicada e madura de "Aero/Frutiger Aero" nesta rodada (D). Nada claramente novo de 2025-2026 além de forks. Cursores e sons não vêm nessas libs de CSS; sons do Windows são da Microsoft (copyright), então criar sons próprios ou usar licença livre (E). Fonte bitmap "Pixelated MS Sans Serif" do 98.css: origem/licença não confirmada (D).
Recomendação (síntese): usar XP.css/7.css só como referência de medidas e cromo; reescrever CSS próprio com tokens (menos peso, vidro/gloss próprios, tamanho 16 px). 98.css/XP.css fixam fonte de 11 px, abaixo da preferência de 16 px do dono.

## 3. Anti-slop visual

Fontes:
- Kosta Canatselis, "Spot the Slop" (2026-07-23; https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c, C): "Inter paired with a system fallback and nothing else"; gradiente roxo-azul "It's not offensive. It's just meaningless."; "Same padding, same radius, same card height across the whole screen."; estados vazio/carregando/erro ausentes; movimento ausente ou "everything fades in with the same timing"; tudo na tela de uma vez (usar divulgação progressiva). Remédio: cor por função, variação deliberada, micro-interação só em controles primários.
- Lista de banimento (https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list, C): "Default gradient backgrounds", "Glassmorphism overload", "Identical border radius everywhere", "3 equal cards in a row", "Centered hero with everything stacked", "Emoji as decoration", "Emoji icons in UI", "Mixed icon styles", "Linear easing", "Fade-up-on-scroll on every element", "Parallax on every section", "Glow on everything", "Decorative dividers between every element".
- Busca de síntese (D): fontes concordam que Inter e gradiente #667eea→#764ba2 são as marcas mais citadas; sugestão: evitar matiz 240-300°, trocar fonte primeiro, escrever bans no CLAUDE.md. Outras: https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9 , https://builtin.com/articles/ai-design-slop-era , https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look (não lidos, só títulos; D).
- Hick (https://lawsofux.com/hicks-law/, B/C): "The time it takes to make a decision increases with the number and complexity of choices."
- Fitts (https://lawsofux.com/fittss-law/, B/C): "The time to acquire a target is a function of the distance to and size of the target."
- WCAG 2.2 (https://www.w3.org/TR/WCAG22/, A): contraste mínimo 4,5:1 (3:1 texto grande); foco visível; espaçamento de texto: linha 1,5x, parágrafo 2x, letra 0,12x, palavra 0,16x; largura até 80 caracteres.

Grade, escala tipográfica, ritmo vertical, 60-30-10, Gestalt (proximidade, similaridade, figura/fundo): conhecimento de design padrão, grau E, sem fonte lida nesta rodada. Seguem aplicados no guia abaixo.

O que designer real faz e IA pula (síntese C/E): grade de 8 px, hierarquia com 3 tamanhos, contraste proposital, ênfase por tamanho e peso (não por cor), assimetria, estados de erro e vazio, pouca variedade de raio, textura/ruído sutil, cópia específica na voz da persona.

## 4. Perspectiva "dentro do PC" (CSS 3D)

- Técnica base (https://mrrobot.co.il/front-end-design-effects-catalog/Apple-Vision-Pro-Style-UI/SKILL.md, C): `.scene{perspective:1600px}` + `.world{transform-style:preserve-3d; transform: rotateX(..) rotateY(..)}`; cada painel com `translateZ(62px..150px)`; JS só escreve `--rx/--ry` a partir do ponteiro; `transition .5s cubic-bezier(.22,.61,.36,1)`; `@media (prefers-reduced-motion:reduce)` desliga. Aviso: `backdrop-filter` dentro de contexto 3D pode falhar, por isso a camada tem tom base.
- Isométrico em camadas (https://css3dlab.edgarasneverdauskas.com/models/browser/, MIT snippet, C): `rotateX(55deg) rotateZ(-38deg)`, `translateZ(calc(var(--z)*var(--k)*var(--u)))`, atraso `--z*2ms`, sem JS.
- Janelas Win95/XP flutuando em 3D, arrastáveis, rastro de cursor: https://github.com/CrazyGL-com/hero-old-internet-portal (props: `windowStyle` win95/winxp, `Z`, `RotX/RotY`, `parallaxStrength`, `perspectiveDistance`, `ambientFloat`), B.
- Dica de bug (Design Lounge, https://www.designlounge.live/p/spatial-glass-windows, D): "Raise z-index on the forward window, because a negative translateZ does not stop a later sibling painting on top."
- Colagem surreal (síntese E): céu e grama como fundo fotográfico/ilustrado em camadas (planos com translateZ negativo), janelas XP/Aero com leve rotação e sombra projetada mais difusa conforme a altura; 2 a 3 profundidades, não 8. Parallax só no ponteiro, amplitude pequena (2 a 5 graus), nunca durante fala/aula.

## 5. Motion de UI retrô

- Microsoft Learn, Motion in Windows (2026-02-28; https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion, A): entrada direta ease `cubic-bezier(0,0,0,1)` 167/250/333 ms; saída direta 167 ms (sempre com fade); "Bare minimum" fade linear 83 ms; minimizar faz o ícone "bounce"; "These moments are always brief and fleeting".
- Timing and easing (https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing, A): 250 / 167 / 83 ms; saída `cubic-bezier(1,0,1,1)`.
- Fluent 2 motion (https://fluent2.microsoft.design/motion, A): oferecer modo "no motion"; manter movimento restrito ao elemento em foco.
- libwinui Aero motion (B): hover 300 ms, saída 200 ms, press 100 ms; pulso do botão padrão 0 → 1 em 0,5 s, volta a 0 em 2,0 s; "Most animations 100 to 300 ms"; marquee de progresso passo a cada 30 ms; cursor ocupado 18 quadros x 50 ms (ciclo 900 ms).
- Windows 7 abrir/fechar (https://winclassic.net/thread/2310/windows-window-animation-scripts-windowfx, 2024-05-26, C): abrir ~0,234 s, fechar ~0,2 s (nominal 0,3 s) com ease-out; minimizar/maximizar sem easing e adaptado à posição do ícone na barra.
- os-gui implementa "flying titlebar animation" (contorno que voa ao maximizar/minimizar), B, bom detalhe retrô autêntico e barato.
- Síntese E: abrir = escala 0,92→1 + fade, 200 a 250 ms, ease-out; fechar = 150 a 200 ms; minimizar = encolhe em direção ao ícone da Sophia/barra; barra de progresso em blocos verdes (estilo Luna) com passo discreto; sons de sistema curtos, volume baixo, mudos por padrão (ou só por clique), próprios ou licença livre. Para não virar paródia: movimento moderno (ease com física) em coisas novas; retrô só no cromo e nos ícones; sem scanlines, sem erro falso.

## 6. Acessibilidade e TDAH

- WebAIM, Cognitive Disabilities (https://webaim.org/articles/cognitive/design, 2020, A/B): para déficit de atenção "eliminate animation, advertisements"; títulos para guiar atenção; "Avoid background noises or images that distract."
- W3C COGA techniques (https://w3c.github.io/coga/techniques/, B): fonte sem serifa, "Font size is between 14 and 18 pt", "Make important information two font sizes bigger", linha de 60 a 70 caracteres, "Line spacing of 1.5 is preferable", uma ideia por parágrafo, ênfase só em negrito sem itálico/caixa-alta/sublinhado.
- W3C COGA Content Usable (https://www.w3.org/TR/coga-usable/, 2021-04-29, A/B): "Provide users with five or less main choices on each screen"; exemplo "Yuki: A Yoga Teacher who has AD(H)D": quer opção de menos movimento.
- Section508.gov (https://www.section508.gov/design/digital-content-users-with-cognitive-disabilities/, A): se não houver personalização, fonte pelo menos 14 pt; evitar animações distrativas.
- WCAG 2.2 (A): 2.3.3 animação por interação desativável (AAA); técnica C39 `prefers-reduced-motion`; 2.4.7 foco visível; 2.4.11 foco não obscurecido; contraste 4,5:1.
- Conversão (cálculo): 14 pt = ~18,7 px; 16 px = 12 pt. A preferência do dono (16 px) fica abaixo do 14 pt das recomendações; usar 16 px como piso para legenda/aula e 18 px para a legenda principal. Alvo de clique mínimo ~44 px (síntese E, regra comum de toque; WCAG 2.5.8 pede 24 px).

---

# Guia de estilo proposto (Sophia, janela Windows XP/Aero dentro de cenário Frutiger Aero)

Conceito: "janela real em mundo de ar e luz". Cromo de janela fiel (Luna/Aero, medidas reais), dentro de cena de céu/grama/água em camadas. Conteúdo da aula limpo, grande, calmo.

## Paleta (hex)
Valores de Luna e Aero vêm de libwinui (B); o resto é decisão de design (E), conferir contraste na implementação.
- Azul de título (Luna): #0054E3, gradiente superior #3D95FF, base #0043CF. Texto branco sobre #0054E3 ≈ 6,2:1 (cálculo meu, conferir).
- Azul de céu: #87CEEB e #BFE3F5 (topo da cena), aqua #7EC8E3.
- Vidro Aero: tom #74B8FC a ~42% de alfa (valor do Windows 7) sobre fundo de cena.
- Grama: #5BAE2D (meio), #8CD14A (luz), #2E7D1E (sombra). Verde de ação "Iniciar": #3A9B1F com brilho #7BDC4E.
- Água/ciano: #00A9D6, destaque #00FFFF só em brilho especular pequeno.
- Face de janela/diálogo: #ECE9D8 (Luna) ou #F0F0F0 (Aero); texto #0B1B33 (≈ 16:1 sobre #ECE9D8, estimado).
- Aviso/atenção: âmbar #F8B330 (anel de hover do botão Luna).
- Perigo: vermelho #D9381E (botão fechar). Aprovação: verde #2E7D1E.
- Acento de cabelo/Sophia (sugerido): castanho #6B4423 só em detalhes de UI relacionados a ela; presilha em um único acento.
Regra 60-30-10 (E): 60% céu/neutros claros, 30% azul de janela, 10% verde/âmbar de ação.

## Fontes
- UI/legenda: **Nunito Sans** ou **Hind** (humanista, parente do Frutiger; Hind é fonte de interface da ITF, no Google Fonts; licença exata não confirmada na página do repo, em Google Fonts costuma ser OFL, E). Download: https://fonts.google.com (OFL, uso livre local ou self-host).
- Título de janela: **Trebuchet MS** (como Luna) só no sistema local do dono; a licença é da Microsoft e não redistribuível, então embutir não é permitido. Substituto livre: Nunito Sans 700.
- Evitar embutir Frutiger/Segoe UI/Tahoma/Verdana (propriedade Linotype/Microsoft). Frutiger só para mockup (Font.Download via designpieces, C) e exige licença Linotype para uso comercial; Segoe UI e Tahoma já estão no Windows 11 do dono: usar `font-family: "Nunito Sans", "Segoe UI", Tahoma, sans-serif` (a fonte do sistema entra só como reserva no PC dele).
- Mono (código/numeração): Consolas (sistema) ou JetBrains Mono (OFL).
- Pixel/bitmap (opcional, só ícones/relógio): fonte bitmap do 98.css, licença NÃO confirmada; preferir "Press Start 2P" ou "Silkscreen" (OFL, Google Fonts) com parcimônia.

## Escala tipográfica (razão ~1,25; piso 16 px)
- Legenda da aula: 22 px (peso 600, line-height 1,5, até 60 a 70 caracteres por linha).
- Título de janela: 18 px bold.
- Corpo/botões: 16 px (piso), line-height 1,5.
- Rótulos secundários, status: 16 px (não descer para 11 px das libs 98/XP).
- Título de seção: 28 px; título de aula: 36 px.

## Espaçamento e medidas
- Grade de 8 px: 4, 8, 16, 24, 32, 48.
- Barra de título: 32 px (Luna é 25 px, escalado para 16 px de texto), botões de legenda 28x28 (Luna 21x21 escalado), botão de ação mínimo 120x44 px; alvo clicável >= 44 px, espaçamento entre botões >= 12 px (Fitts).
- Poucos elementos por tela: <= 5 ações principais (COGA), 3 botões de controle da aula (pausar, mão, cancelar).
- Margem interna de janela: 24 px; borda 1 px #003C74 (Luna) + realce interno branco 1 px.

## Raios (quando usar e quando não)
- Janela: 6 a 8 px só nos cantos superiores (Luna usa máscara de 5 linhas), cantos de baixo retos.
- Botão: 4 px (Luna ~3 px, Aero 2,75 px) e orbe totalmente redondo só para botões de ícone (Iniciar, pausar).
- Campo de texto, caixa de seleção, lista, tabela: raio 0 (Luna deixa quadrado).
- Cartão arredondado grande (>= 12 px) fora do cromo: proibido; é marca de IA.
- Vidro: raio 8 px, só em barra de tarefas e legenda sobre o cenário.

## Sombras e brilho
- Janela: sombra projetada `0 8px 24px rgba(0,40,100,.35)` + `0 2px 4px rgba(0,0,0,.25)`; maior altura = mais difusa.
- Botão: gradiente com corte duro a 50% (como Aero: topo claro, base mais escura) + anel interno branco 1 px; hover azul-claro #EAF6FD→#A7D9F5.
- Gloss: UMA faixa de brilho especular por elemento, com a luz sempre vindo de cima-esquerda.
- Texto no vidro: brilho branco ~12 px (como Aero).
- Sem glow colorido difuso, sem sombras iguais em tudo.

## Movimento
- Entrada 200 a 250 ms ease `cubic-bezier(0,0,0,1)`; saída 150 a 170 ms (com fade); nada passa de 300 ms em ação rotineira.
- `prefers-reduced-motion`: desligar parallax, flutuação, brilho animado; manter só fade de 83 ms.
- Parallax e flutuação só na tela de abertura; durante a fala, cenário estático.

## 15 regras anti-slop
1. Nenhum gradiente roxo/índigo (evitar matiz 240-300°); todo gradiente tem fonte física (céu, vidro, plástico).
2. Sem Inter como fonte de exibição; Nunito Sans/Hind + fonte de sistema só como reserva.
3. Raios variam por função (0, 4, 8, orbe); nunca o mesmo raio em tudo.
4. Nada de cartões arredondados grandes com sombra suave; a unidade de interface é a janela.
5. Sem glassmorphism genérico: vidro só com tom azul definido, borda de 1 px e brilho no texto, em 2 lugares no máximo.
6. Sem emoji como ícone; ícones desenhados no mesmo estilo e pixel grid.
7. Layout assimétrico: Sophia à direita, janela da aula à esquerda/centro com peso diferente; nada de três cartões iguais.
8. Hierarquia por tamanho: o conteúdo da aula é pelo menos 2 tamanhos maior que a interface (COGA).
9. Até 5 escolhas por tela (Hick); 3 botões de controle visíveis.
10. Alvos >= 44 px e afastados (Fitts); botões primários perto da mão do usuário.
11. Contraste >= 4,5:1 medido, não estimado; foco visível de 2 px.
12. Texto específico e curto, voz da Sophia, sem "Desbloqueie", "Perfeito", "Eleve", "Sem complicação"; passar pelo humanizar-pt.
13. Estados desenhados: vazio ("nada guardado ainda"), carregando (barra Luna em blocos), erro (mensagem simples, sem ícone de perigo vermelho gigante).
14. Movimento com propósito: abrir/fechar/minimizar e feedback de clique; nada de fade-up em tudo nem parallax contínuo.
15. Medidas e cromo reais de Luna/Aero (barra 25 px/21 px, borda #003C74, face #ECE9D8) escaladas para 16 px, em vez de "estilo parecido"; revisar com captura lado a lado do Windows real.

## Pendências para validar
- Licença e commit mais recente de React95, 7.css (fonte/vidro), 98.css (fonte bitmap).
- Licença real de Hind/Nunito Sans no Google Fonts (conferir arquivo OFL).
- Ler transcrições de YouTube sobre Frutiger Aero e design de UI, e threads de r/web_design e r/UI_Design (não cobertos).
- Testar cromo Luna escalado a 16 px em captura real.
