---
tipo: pesquisa aplicada (design de apresentações e motion graphics)
leitor: IA (quem mexer em ui-src/palco ou escrever aulas sophia-aula/1)
data: 2026-12-18
escopo: só o palco; avatar, conversa e vídeos enviados pelo dono ficam em outras pesquisas
---

# Design das apresentações da S✰phia

Como ler as marcas: **[F]** = está na fonte citada. **[D]** = número meu, derivado da fonte ou medido no projeto; é ponto de partida, teste na tela. Códigos como S4 apontam para a lista da parte 2. "q" = quadro a 30 fps.

## 1. Por que o palco parece simples (medido no projeto)

Rodei `ui-src/palco/teste/render-prova.cjs` em 18/12/2026 (janela 1100×760, 17 fotos, sem erro de console) e li `tokens.js`, `comum.jsx`, `composicao.jsx` e partes de `desenhos.jsx` e das cenas.

| # | O que se vê | Causa no código | Regra que corrige |
|---|---|---|---|
| 1 | Tudo é um plano só, quase preto | `tela #211C25`; as superfícies quase somem nela: `face` 1,12:1, `ceuClaro` 1,43:1, `gramaLuz` 1,59:1, `bordaLuna` 1,77:1 | 13, 14, 15 |
| 2 | O tema não aparece dentro da cena: nada de céu, vidro, água ou grama | `Camera` pinta o fundo com cor chapada; "Paint sobre o Bliss" só existe na moldura | 13, 15 |
| 3 | Desenho pequeno e muito vazio sem função | desenhos de 84 a 120 px em várias cenas, num quadro de 1280×720; `lista` e `palavra` deixam a maior parte da área vazia | 5, 6, 7 |
| 4 | Tamanhos de letra parecidos | 28, 30, 34, 44 e 64 convivem; quase nenhum salto de 2× | 8, 9 |
| 5 | Toda cena entra igual | `Camera` faz fade de 6 q e deriva de 1,00 a 1,04 em todas; corte entre cenas sem ligação | 23, 26, 28 |
| 6 | A metáfora é tabela (desenho, seta, palavra) | `CenaMetafora` põe coisa e conceito em colunas; nada se transforma | 23, ideia 2 |
| 7 | As caixas se repetem | `diagrama`, `versus`, `pergunta`, `recap`, `linha_tempo` e `mapa_mental` são retângulos com contorno | 4, 16 |
| 8 | No fim da cena, quase tudo está apagado | `APAGADO = 0.45` sobre fundo escuro (3,53:1). Não sobra uma imagem final inteira | 20, 30 |

O que já está certo e não se mexe: áudio como relógio, entrada 3 q antes da palavra, curvas em tokens, `reduz` previsto, um elemento ativo por vez, legenda curta.

**Limite técnico medido:** o Electron 45.7.0 do projeto usa Chromium 156.0.8078.129 e, na configuração padrão, **não expõe HTML-in-canvas** (`drawElementImage` e `layoutSubtree` ausentes, testado numa janela escondida). Logo, NÃO use no palco: `<HtmlInCanvas>`, `HtmlInCanvasMotionBlur`, nem as transições `blurSlide bookFlip crosswarp crossZoom dissolve dreamyZoom filmBurn linearBlur ripple swap zoomBlur zoomInOut`, que dependem disso (S25, S27). Não testei ligar por flag.

## 2. Fontes

Acesso em 18/12/2026. "s/d" = a página não mostra data. Li trechos extraídos das páginas, não os livros inteiros.

**Grid, tipografia e design gráfico**
- S1. Josef Müller-Brockmann, *Grid Systems in Graphic Design* (1981), Internet Archive (s/d): https://archive.org/stream/GridSystemsInGraphicDesignJosefMullerBrockmann/Grid%20systems%20in%20graphic%20design%20-%20Josef%20Muller-Brockmann_djvu.txt . 7 a 10 palavras por linha; campos separados por linhas vazias inteiras; grids de 8, 20 e 32 campos; mais campos exigem mais disciplina.
- S2. Massimo Vignelli, *The Vignelli Canon* (2010), RIT: https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf . 1 ou 2 tamanhos por página; o maior costuma ter o dobro; cor para significar; espaço branco como silêncio; módulo pequeno demais ajuda menos.
- S3. Paul Rand, "Ideas About Ideas" (1955, revisto em 1985): https://www.paulrand.design/writing/articles/1955-ideas-about-ideas.html . Contraste de tamanho, cor e técnica; repetição rítmica une imagens soltas.
- S4. Paul Rand, entrevista a Steven Heller (1998): https://www.paulrand.design/life/interviews/1998-Paul-Rand-on-the-Play-Instinct.html . Começa sempre por uma ideia; tirar a coisa do contexto gera sentido e humor.
- S5. W. A. Dwiggins, "New Kind of Printing Calls for New Design" (29/08/1922), reproduzido por Paul Shaw em 14/01/2018: https://www.paulshawletterdesign.com/2018/01/the-definitive-dwiggins-no-56-new-kind-of-printing-needs-new-design/ . Simplicidade; o importante na frente e o menor sem sumir; pouco ornamento; planejar os brancos.
- S6. Paul Shaw, "Graphic Design: a brief terminological history" (04/06/2014): https://www.paulshawletterdesign.com/2014/06/graphic-design-a-brief-terminological-history/ . **Contesta a lenda:** Dwiggins usou "graphic design" uma vez no texto de 1922, sem intenção aparente de batizar a área. Creditar a ele o nome é tradição, não fato fechado.
- S7. Edward Tufte, *Envisioning Information* (1990): https://www.stat.cmu.edu/~brian/zach-00/765-2019/764-2016/week04/graphs%20and%20tables/tufte,%20edward%20-%20envisioning%20information.pdf . Camadas e separação; 1+1=3 (linhas vizinhas criam ruído); múltiplos pequenos com moldura constante. Razão dado-tinta: https://websites.umich.edu/jpboyd/eng403_chap2_tuftegospel.pdf (s/d). "Menor diferença eficaz": https://blas.com/wp-content/uploads/2020/03/On-Edward-Tufte.pdf (2020, pela URL).
- S8. Gestalt, NN/g: proximidade (02/08/2020) https://www.nngroup.com/articles/gestalt-proximity/ ; região comum (12/07/2020) https://www.nngroup.com/articles/common-region/ ; similaridade (06/09/2020) https://www.nngroup.com/articles/gestalt-similarity/ ; destino comum, conexão e figura/fundo (17/05/2024) https://www.nngroup.com/articles/visual-design-cheat-sheet/ . Região comum pode vencer proximidade, que pode vencer similaridade; borda demais vira entulho.

**Publicidade e marketing**
- S9. David Ogilvy, *Ogilvy on Advertising* (1983; edição de 1985): https://ogilvy.relayto.com/e/ogilvy-on-advertising-dq85bunnm5ady.md . 5 vezes mais gente lê o título que o corpo; ordem do olho: ilustração, título, texto; título abaixo da imagem é lido por 10% mais gente; toda imagem com legenda; texto claro em fundo escuro é mais difícil. São dados de anúncio impresso, não de vídeo.
- S10. Bill Bernbach: frases da DDB (11/04/2014) https://brainblaze.com/bill-said-william-bernbach-quotes-ddb/ e Advertising Hall of Fame (30/03/2026) https://advertisinghalloffame.org/inductee/william-bernbach/ . Arrancar o que não tem relação; cada traço serve ao tema; dizer a verdade de um jeito novo.
- S11. Philip Kotler e Kevin Keller, *Marketing Management*, 14ª ed. (2012), cap. 10: https://nscpolteksby.ac.id/ebook/files/Ebook/Business%20Administration/Kotler%20and%20Keller%20Marketing%20Management%2014th%20Edition%20%282012%29/Chapter%2010%20-%20Crafting%20the%20Brand%20Positioning..pdf . Posicionar é ocupar um lugar distinto na mente do público.

**Apresentações**
- S12. Nancy Duarte, "Do Your Slides Pass the Glance Test?", HBR (22/10/2012): https://hbr.org/2012/10/do-your-slides-pass-the-glance-test ; Duarte, 4 dicas (14/03/2017): https://www.duarte.com/blog/perfect-your-slide-design/ . Entender em cerca de 3 s; uma ideia por slide.
- S13. Nancy Duarte, *slide:ology* (2008), prévia (s/d): https://api.pageplace.de/preview/DT0400.9780596154714_A23629133/preview-9780596154714_A23629133.pdf . Mais de 75 palavras é documento; umas 50, teleprompter.
- S14. Nancy Duarte, *Resonate* (2010), cap. 2 (s/d): https://www.resonatebook.com/chapter-2/ . Alternar "o que é" e "o que poderia ser"; criar e resolver tensão.
- S15. Garr Reynolds, "Design tips" (s/d): https://www.garrreynolds.com/design-tips . Sinal sobre ruído, imagem grande ou sangrada, regra dos terços, um elemento dominante, espaço vazio.
- S16. Apple: Guy Kawasaki sobre a Macworld (11/01/2006) https://guykawasaki.com/lessons_from_st/ ; Carmine Gallo sobre a WWDC 2020 (30/06/2020) https://www.carminegallo.com/auto-draft-21/ (média de 3 palavras nos 21 slides só de texto que ele contou); Inc. (22/02/2019) https://www.inc.com/carmine-gallo/why-steve-jobs-used-190-point-text-for-presentations-according-to-apple-evangelist-guy-kawasaki.html (letra de 190 pt). Observação de autores, não estudo.

**Aprendizagem e TDAH**
- S17. Richard Mayer, "The Future of Multimedia Learning" (2022): https://doi.org/10.59668/423.10349 . Efeito mediano (d): contiguidade temporal 1,31; modalidade 1,00; coerência 0,86; contiguidade espacial 0,82; pré-treino 0,78; sinalização 0,69; segmentação 0,67; redundância 0,10.
- S18. Cromley e Chen (13/09/2025), meta-análise dos estudos do próprio Mayer: https://doi.org/10.1016/j.edurev.2025.100730 . Média geral menor, g = 0,37; tirar detalhe sedutor está entre os maiores efeitos. Use S17 como ordem de prioridade, não como promessa.
- S19. Noetel et al. (23/10/2021), 1.189 estudos: https://journals.sagepub.com/doi/10.3102/00346543211052329 . Contiguidade e sinalização entre os maiores ganhos; o design pesa mais em conteúdo complexo e em ritmo ditado pelo sistema.
- S20. Pink e Newton (06/07/2020): https://journals.physiology.org/doi/full/10.1152/advan.00102.2019 . Animação decorativa piorou a lembrança contra imagem parada (d = −0,73 no conjunto).
- S21. Forster et al. (2014), 17 adultos com TDAH: https://pmc.ncbi.nlm.nih.gov/articles/PMC3906797/ . Distrator colorido atrapalhou mais quem tem TDAH (p = 0,005); tela com mais trabalho relevante reduziu isso. Zhang et al. (23/08/2024), 36 adultos com TDAH: https://pmc.ncbi.nlm.nih.gov/articles/PMC12330872/ . Foram capturados igual aos outros, mas demoraram mais para largar o distrator. São tarefas de busca visual, não aulas.
- S22. Sinalização: Alpizar et al. (27/02/2020), d = 0,38: https://link.springer.com/article/10.1007/s11423-020-09748-7 . Ma et al. (24/03/2026): https://pmc.ncbi.nlm.nih.gov/articles/PMC13055605/ . Pista social g = 0,634; visual g = 0,261; as duas juntas g = −0,635, com só 5 efeitos e intervalo que cruza o zero (−1,286 a 0,016): indício, não prova.

**Movimento**
- S23. NN/g, duração (09/02/2020): https://www.nngroup.com/articles/animation-duration/ . 100 a 400 ms; 500 ms já arrasta; entrada um pouco mais longa que saída; ease-out para entrar, ease-in para sair. IBM Carbon (12/08/2026): https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview (70, 110, 150, 240, 400, 700 ms; movimento expressivo só em momento importante). Material (s/d): https://m1.material.io/motion/duration-easing.html .
- S24. Os 12 princípios da Disney em motion: IBM (14/12/2026) https://www.ibm.com/design/language/animation/classic-principles/ ; School of Motion: follow-through (19/03/2020) https://schoolofmotion.com/blog/animation-tricks-follow-through-after-effects (partes defasadas 1 a 2 q), tipografia cinética (05/01/2018) https://schoolofmotion.com/blog/kinetic-typography-after-effects-part-2 (no exemplo, 6 q de chegada e 2 de acomodação), seis transições (09/09/2019) https://schoolofmotion.com/blog/six-essential-motion-design-transitions-tutorial , match cut (23/04/2019) https://schoolofmotion.com/blog/match-cuts , eye trace (17/06/2019) https://schoolofmotion.com/blog/eye-tracing-animation .
- S25. Remotion: transições (17/12/2026) https://www.remotion.dev/docs/transitions/ e https://www.remotion.dev/docs/transitions/transitionseries ; caminhos SVG (s/d) https://www.remotion.dev/docs/paths .
- S26. Remotion rough-notation (16/12/2026), MIT, desde a 4.0.490: https://www.remotion.dev/docs/rough-notation/api .
- S27. Remotion HTML-in-canvas (16/12/2026): https://www.remotion.dev/docs/html-in-canvas .

**Benchmarks**
- S28. Kurzgesagt, "How to Make a Kurzgesagt Video in 1200 Hours" (16/02/2020): https://www.youtube.com/watch?v=uFk0mgljtns . Cerca de 200 painéis por vídeo; antes de ilustrar, esboçam metáforas visuais e passagens entre ideias. A narração dá o tempo da animação: https://kurzgesagt.org/what-we-do?visit=videos (s/d).
- S29. Vox, Joss Fong (06/06/2022): https://opinionscipod.buzzsprout.com/981667/episodes/10682097-scicomm-summer-1-joss-fong-producing-science-videos . O visual explica, não ilustra; sem "visual âncora" não há vídeo; camadas transparentes para comparar.
- S30. 3Blue1Brown: demo do Manim (12/10/2024) https://www.youtube.com/watch?v=rbu7Zu5X1zI ; David Perell (28/09/2020) https://perell.com/podcast/grant-sanderson-math-for-the-masses/ ; taxonomia com entrevista (27/04/2024) https://doi.org/10.1093/teamat/hrae007 . Um objeto pode virar outro; levar um até o outro mostra a ligação; tudo é variação de um visual central. O próprio autor duvida que o movimento importe tanto para a intuição.
- S31. Linear (28/03/2024) https://linear.app/now/how-we-redesigned-the-linear-ui e (12/03/2026) https://linear.app/now/behind-the-latest-design-refresh . Cor em LCH; navegação mais apagada que o conteúdo; estrutura sentida, não vista.
- S32. Stripe: Sessions 2024 (25/04/2024) https://stripe.com/sessions/2024/craft-and-beauty-the-business-value-of-form-in-function ; cores acessíveis (15/10/2019) https://stripe.com/blog/accessible-color-systems . Hierarquia primeiro; escala de cor perceptual em que a distância entre degraus garante contraste.

**Acessibilidade e tema**
- S33. WCAG 2.2: contraste (16/11/2026) https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html ; flashes (17/09/2025) https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold ; animação (16/09/2025) https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions .
- S34. NN/g, modo escuro (02/02/2020): https://www.nngroup.com/articles/dark-mode/ . Fundo claro rende mais leitura em visão normal, sobretudo em letra pequena; sem diferença medida de cansaço.
- S35. Frutiger Aero: CARI (s/d) https://cari.institute/aesthetics/frutiger-aero e Icons8 (01/10/2026) https://icons8.com/blog/articles/what-is-frutiger-aero/ . Brilho, vidro, água, bokeh, aurora, céu, grama, sans humanista.

**O que não consegui:** Reddit (timeout nas 2 buscas) e SearXNG (fora do ar). Não achei medidas de movimento publicadas pela Stripe Sessions nem pela Apple: S16 e S32 servem para hierarquia e densidade, não para tempo. Não achei estudo de design de slide feito com adultos com TDAH.

## 3. Guia de aplicação ao palco

### 3.1 Decisão de cor que precisa ser tomada antes

O código usa a pele "Aero Black + rosé" e cita `docs/design-escuro.md`, que **não existe** nesta pasta. O tema pedido na tarefa é Aero / XP / Bliss em tons um pouco mais escuros. São coisas diferentes: hoje é quase preto com rosa. Proponho **"Bliss no fim da tarde"**: janela e ambiente escuros, e a folha do Paint como papel azulado fosco, nunca branco puro. Confirme com o dono por uma imagem lado a lado antes de trocar tudo.

| Papel | Hex | Contraste calculado (WCAG) |
|---|---|---|
| papel (folha) | `#DCE5E6` | base |
| papel2 (superfície) | `#C9D6D9` | tinta sobre ela 10,36:1 |
| tinta | `#14272F` | 12,05:1 no papel |
| tinta suave | `#40565F` | 6,04:1 no papel |
| azul (estrutura) | `#17588F` | 5,79:1 no papel; branco sobre ele 7,42:1 |
| verde (certo) | `#2C5E1F` | 6,01:1 no papel |
| perigo (errado) | `#A32A22` | 5,63:1 no papel |
| âmbar (foco) | `#F0B53A` | 1,44:1 no papel: só preenchimento, com tinta por cima (8,36:1) ou contorno de tinta |
| noite (cena de impacto) | `#17303A` | texto `#EAF3F4` 12,25:1; âmbar 7,48:1; aqua `#7FD0DC` 7,87:1 |

Se o dono preferir continuar no escuro, valem as mesmas regras; só garanta que cada superfície tenha pelo menos 1,6:1 sobre a tela [D].

### 3.2 Regras numeradas

**Composição**
1. **Uma ideia por cena.** Escreva "nesta cena ele entende que ___". Duas frases = duas cenas. [F: S12, S10] *Verificar:* campo `ideia` em cada cena, até 12 palavras.
2. **Teste dos 3 segundos.** Um print do fim da cena, visto por 3 s, entrega a ideia. [F: S12] *Verificar:* mostrar a foto a um auditor sem contexto e pedir a frase.
3. **Grid 12×6.** Quadro 1280×720, margens 64 (lados) e 48 (topo e base), calha 24, coluna 74, linha 84. Fecha exato: 12×74 + 11×24 + 128 = 1280 e 6×84 + 5×24 + 96 = 720. [D, pela lógica de S1 e S2] *Verificar:* posição e tamanho de bloco saem de `grade(col, lin, nCol, nLin)`.
4. **Espaço agrupa antes da caixa.** Dentro do grupo até 24 px; entre grupos 72 px ou mais. Contorno só quando a caixa É o objeto (janela, pasta, chip). [F: S8; D: medidas] *Verificar:* até 3 contornos fechados por cena, fora `pergunta`.
5. **Um dominante.** O maior elemento tem pelo menos 2,5× a área do segundo; exceção: comparação, com os dois lados iguais. [F: S15; D: 2,5]
6. **Desenho herói.** Cena com desenho tem um de 320 px ou mais, ou sangrando pela borda. Desenho de apoio: 120 px ou mais. [F: S15; D: medidas]
7. **Vazio com função.** De 35 a 55% da área livre, junta num lado só; assunto num ponto dos terços (x 427 ou 853, y 240 ou 480). Centro só para número e palavra. [F: S15, S2; D: faixa]

**Tipografia**
8. **Escala de razão 2: 32 / 64 / 128**, mais 200 só para número e 28 para fonte/rodapé. Entrelinhas 42 / 66 / 126 (módulo de 6). Substitui 30, 34, 44, 64, 72, 96. [F: S2, o dobro; D: valores] *Verificar:* nenhum outro `fontSize` nas cenas.
9. **Dois tamanhos por cena**, mais o herói se houver. Diferença extra só por peso (600 e 800). [F: S2] *Verificar:* contar tamanhos distintos no DOM: até 3.
10. **Piso real de 16 px na tela.** Letra de 28 na composição pede Player com 732 px ou mais de largura; abaixo disso, aumente a letra. Na janela de 1100, a folha ficou com ~977 px (escala 0,76): 28 vira ~21 px. [D] *Verificar:* `28 × largura / 1280 ≥ 16`.
11. **Até 12 palavras visíveis por cena** (fora legenda, código e pergunta); alvo 3 a 6. Linha com até 7 palavras. [F: S16, S1; D: teto 12] *Verificar:* contador no teste de aula.
12. **Texto na tela não repete a frase falada.** A legenda já faz isso. Na tela fica o termo, o número ou o rótulo, a até 24 px do desenho que nomeia. [F: S17, contiguidade e coerência; a redundância em si é fraca, d 0,10] *Verificar:* nenhuma sequência de 4 palavras iguais à fala.

**Cor, profundidade e tema**
13. **Três planos sempre:** fundo (ambiente Aero, contraste baixo), meio (conteúdo), frente (foco, caneta). [F: S7, S8] *Verificar:* 3 camadas nomeadas por cena.
14. **Fundo não compete:** luminosidade varia até 8 pontos de L (LCH), sem detalhe nítido atrás de texto. [F: S31, S7; D: 8] *Verificar:* desfocar o print em 20 px: o assunto continua dominando.
15. **Material Aero com física única:** luz de cima à esquerda; brilho na metade de cima (branco de 35% a 5%), borda interna clara de 1 px, sombra `0 10px 24px` a 22%. Só em objeto-herói e janela, até 3 por cena; texto nunca leva brilho. [F: S35; D: valores]
16. **Traço com hierarquia:** 6 px no objeto ativo, 4 no normal, 2 na linha de apoio. Hoje quase tudo é 4. [F: S7; D: valores]
17. **Cor é código fixo na aula toda:** âmbar = olhe aqui; azul = estrutura; verde = certo; vermelho = errado. [F: S2, S8] *Verificar:* a mesma cor nunca tem dois sentidos na aula.
18. **Âmbar em 1 lugar por vez** e em até 10% da área. [D, por S15 e S24] *Verificar:* contar elementos âmbar em 5 quadros por cena.
19. **Contraste:** 4,5:1 em texto; 3:1 só a partir de 24 px reais, ou 18,5 px em negrito. Certo e errado levam também ícone e palavra, nunca só cor. [F: S33] *Verificar:* script de contraste sobre os tokens.
20. **Apagar sem sumir:** já explicado em 60% no papel claro (3,84:1, só letra grande); nunca abaixo de 3:1. [D, calculado]

**Movimento**
21. **Tempos:** micro 4 q (133 ms), entrada 8 a 10 q, objeto grande ou câmera 12 a 24 q, saída 60% da entrada, escalonamento 1 a 2 q dentro de um objeto e 4 q entre itens. Hoje a entrada padrão é 14 q (467 ms), perto do ponto em que a NN/g diz que arrasta. [F: S23; D: conversão] Câmera que conta história pode passar disso: é cena, não interface.
22. **Curvas:** entra com `saida`, sai com `entrada`, move com `pan`; linear só em fluxo contínuo ou dado em tempo real. `pop` em até 1 objeto por cena. [F: S23, S24, S30] *Verificar:* buscar `interpolate` sem `easing` em posição ou escala.
23. **Transforme em vez de trocar.** O objeto que continua na ideia seguinte muda de lugar, tamanho ou forma; não some para outro nascer. [F: S30] *Verificar:* em cada par de cenas vizinhas, dizer qual objeto atravessa o corte, ou justificar a quebra.
24. **Peso em três tempos** no objeto-herói: antecipa 2 q (3% ao contrário), vai em 8 q, passa 4 a 8% e assenta em 4 q; partes soltas chegam 1 a 2 q depois. Só no herói. [F: S24; D: porcentagens]
25. **Um movimento por vez.** Enquanto ela explica o item ativo, nada mais se move. O que anda junto parece grupo, então só mova junto o que é grupo. [F: S24, S8, S21] *Verificar:* em qualquer quadro, até 1 grupo em movimento.
26. **Acabe com a deriva geral de 1,00 a 1,04.** Mexa a câmera só para apontar algo. Fundo vivo, se houver: até 6 px em 8 s, parado durante texto e pergunta. [F: S20, S21, por analogia; D: 6 px] *Verificar:* em trecho sem gatilho, dois quadros iguais na camada de conteúdo.
27. **Câmera com destino:** escala entre 1,0 e 2,2; 18 a 30 q com `pan`; chega 3 q antes da palavra; fica parada 45 q ou mais; volta ao plano geral antes de trocar de assunto. Até 2 movimentos por cena. [D; função vem de S24, eye trace]
28. **Corte com ponte.** Padrão: corte seco com o olho no mesmo lugar (foco da cena B a até 160 px do foco final da A). Transição visível só em troca de bloco, 10 a 14 q. Até 2 tipos por aula. [F: S24; D: medidas] *Verificar:* registrar o foco de saída e o de entrada.
29. **Tipografia cinética com motivo:** 1 a 3 palavras, 6 q de entrada + 2 q de acomodação; o movimento imita o sentido ("longe" viaja, "rápido" chega antes). Nunca letra por letra em frase. [F: S24, tempos; D: regra do sentido]

**Ritmo, sinal e memória**
30. **Quadro-resumo:** os últimos 30 q da cena mostram tudo a 100%, parado. [D, por S12 e S15] Corrige o final apagado de hoje.
31. **Mudança visual útil a cada 3 a 6 s** de fala, presa a uma palavra. Se não há o que mostrar, encurte a fala. [F: S29; D: intervalo] *Verificar:* maior vão entre entradas até 180 q, fora pergunta.
32. **Contraste de ritmo:** a cada 3 ou 4 cenas, uma cena-impacto em `noite`, com 1 objeto ou 1 número e mais nada. [F: S14, S16, S23; D: frequência]
33. **Uma pista de atenção por vez.** Ela aponta OU a caneta circula, não os dois no mesmo instante; depois da pista, 15 q sem outra mudança. [F: S22, indício fraco; D: 15 q]
34. **Um visual âncora por aula.** Uma imagem (a cozinha, no caso do cache) que volta maior, aberta ou anotada, em metade das cenas ou mais. O recap mostra ela, não cartões novos. [F: S29, S30; S11 para lugar único na memória]
35. **Segurança:** nada pisca mais de 3 vezes por segundo; sem clarão de tela cheia; com `reduz`, câmera vira corte, morph vira troca em 3 q e o fundo congela. [F: S33] *Verificar:* render com `reduzMovimento`: toda a informação continua lá.

### 3.3 Onde as fontes brigam, e o que fazer
- **Ogilvy e NN/g preferem fundo claro; o dono quer tons mais escuros para não cansar.** Saída: papel médio fosco com janela escura. A NN/g não achou diferença de cansaço, então o gosto dele decide.
- **Ogilvy põe o título abaixo da imagem; slides costumam pôr no topo.** Use abaixo só na cena com desenho herói; nas outras, o título no topo serve de âncora para retomar a aula.
- **Kurzgesagt enfeita; Mayer e S20 mandam tirar.** Enriqueça o objeto que explica (material, detalhe, transformação), nunca o que está em volta.
- **Disney pede exagero; IBM pede contenção.** Exagero só no herói (regra 24).

## 4. Dez cenas e efeitos de alto impacto

Pacotes úteis, todos com versão 4.0.550 no npm (conferido em 18/12/2026, **nenhum instalado**): `@remotion/paths`, `@remotion/rough-notation`, `@remotion/layout-utils`, `@remotion/noise` (todos MIT). `@remotion/transitions` segue a licença do Remotion e não é necessário. Trave a versão exata. Tempos relativos à palavra-gatilho, via `useQuadro(id)`. Nada aqui foi prototipado ainda.

**1. Caneta da S✰phia** (circular, sublinhar, isolar ou escrever por cima depois de uma pergunta)
- Camada `Anotacoes` acima da cena, com lista `[{tipo:'circulo'|'sublinha'|'seta'|'isola'|'escreve', alvo, texto?, t0}]`. Estender a ação `mostrar_cena` da conversa para mandar a lista; o palco faz `seekCena` e fica pausado.
- Com o Player pausado, `useCurrentFrame` não anda. A caneta precisa de relógio próprio: `requestAnimationFrame` e estado React fora do Player, num `<svg viewBox="0 0 1280 720">` sobreposto.
- Todo elemento de cena ganha `data-el={id}`; o alvo sai de `getBoundingClientRect()`, menos a origem do Player, dividido pela escala.
- Círculo: elipse "à mão" com 1,15 volta, desvio de 4 a 8 px por semente fixa, traço âmbar de 8 px com contorno de tinta, 14 q. `isola`: véu de tinta a 60% com recorte no alvo (máscara SVG), 8 q. `escreve`: até 4 palavras, letra 32, revelada da esquerda por `clip-path`.
- Com a aula tocando, `Circle`, `Underline` e `Highlight` do rough-notation com `progress` (0 a 1) devem bastar.

**2. Metáfora que vira a coisa** (a bancada se transforma no cache)
- Novo modo `metafora.modo: 'transforma'`. Objeto de 360 px no centro; na palavra do conceito, o contorno muda de forma em 18 q com `interpolatePath(p, dBancada, dCache)`, e os detalhes internos trocam por opacidade entre os quadros 7 e 12.
- Cada desenho precisa exportar uma silhueta (`SILHUETA[nome]`) com 1 subcaminho fechado. O rótulo antigo sobe e fica pequeno; o novo entra no lugar.
- Fecho: coisa e conceito lado a lado, ligados por uma linha, no quadro-resumo.

**3. Mundo contínuo** (a aula é um lugar só, e a câmera viaja)
- Tipo `mundo`: cenário de 3840×2160 com a cozinha inteira e `paradas: [{id, x, y, escala}]`. Câmera = `translate(640 - x·s, 360 - y·s) scale(s)` (em px, com `transform-origin: 0 0`), curva `pan`, 24 q.
- Duas profundidades: fundo a 0,6 do deslocamento, frente a 1,0. Com `reduz`, corte seco sem paralaxe.
- Perto = bancada, longe = mercado. A distância explica a lentidão.

**4. Corrida de verdade** (diferença que se sente)
- Tipo `corrida`: 2 ou 3 faixas, um pacote por faixa; o tempo segue a razão real. Em 100×, a primeira chega em 6 q e a outra levaria 600 q: não espere; corte com "ainda indo..." e mostre quanto falta.
- `getPointAtLength(caminho, L·p)` posiciona o pacote; relógio com `tabular-nums`. Linear aqui é correto, porque o movimento é o dado.
- Escreva "escala real" ou "não está em escala" na tela.

**5. Raio X com lupa de vidro** (abrir o PC sem sair da cena)
- Duas versões alinhadas da mesma cena: por fora e por dentro. A de dentro é recortada por `clip-path: circle(140px at X Y)`; a lupa é um anel SVG com brilho Aero.
- Entra em 10 q, viaja entre 2 ou 3 focos em 18 q e para 45 q em cada. O interior ganha `scale(1.6)` com origem no centro da lupa; ajuste o raio do recorte por causa da escala (140 / 1,6).
- Melhora a cena `zoom`, que hoje só amplia retângulos.

**6. Número no mundo**
- Evolui `numero`: 200 px à esquerda e, à direita, a quantidade visível. Para 100: grade 10×10 de quadradinhos de 28 px, preenchida em 24 q na ordem de leitura, com 1 deles em âmbar.
- Acima de 400 unidades, use área proporcional. Contador e grade usam o mesmo `p`, para parecerem uma coisa só.
- Fundo `noite`: é a cena-impacto da regra 32.

**7. Corte pelo objeto** (match cut entre cenas)
- Cada cena declara `saida` e `entrada` como `{id, x, y, w}`. Uma camada `Ponte` desenha o mesmo objeto por cima do corte, interpolando posição e tamanho em 12 q: 6 antes e 6 depois.
- **Não use `<TransitionSeries.Transition>`**: ela encurta a duração total (S25) e desalinharia o áudio. Faça `<Sequence from={fim - 6} durationInFrames={12}>` irmã das cenas; o original fica invisível nesse trecho.
- Para troca de bloco: cortina circular (`clip-path: circle`) saindo do objeto em foco, 12 q. A cena que sai precisa continuar visível: separe o `<Audio>` do visual e estenda só a `Sequence` do visual.

**8. Fluxo vivo** (diagrama que funciona)
- Evolui `diagrama`: depois que os nós entram, um pedido percorre as setas. Trilha com `evolvePath(p, d)`; bolinha de 22 px em `getPointAtLength`; o nó atingido acende por 6 q e assenta.
- Roteiro por `percurso: [{de, para, resultado: 'falta'|'acerto'}]`. Em "falta" sai um X com a palavra e o pedido segue; em "acerto" ele volta pelo mesmo caminho.
- Nós viram objetos (chip, gaveta, armário) que crescem com a capacidade, no lugar de 4 caixas iguais.

**9. Antes e depois com cortina**
- Evolui `versus`: uma cena só, em dois estados, com divisória vertical de vidro. Estado B recortado por `clip-path: inset(0 0 0 X%)`, X de 100 a 0 em 24 q, na palavra "na real".
- Moldura, posição e escala idênticas nos dois estados: só a diferença muda (S7). Fecha com a divisória no meio, para os dois ficarem visíveis.
- Em pausa, deixar o dono arrastar a divisória com o mouse.

**10. Recap que se desenha**
- Troca os cartões por 1 quadro: a imagem âncora da aula, com 3 ou 4 partes redesenhadas na ordem em que foram aprendidas, 12 q por parte.
- Antes de cada rótulo, espaço tracejado por 45 q com a pergunta falada; depois o rótulo aparece escrito. Aproveita a recuperação que a didática já usa.
- Final parado por 60 q; depois a folha encolhe e vira ícone de arquivo com o título da aula.

## 5. Ordem de execução sugerida

1. o dono escolhe a cor (3.1) por uma imagem lado a lado.
2. Tokens, `grade()`, escala 32/64/128, três planos; tirar a deriva (regras 3, 8, 13, 26).
3. Redesenhar os desenhos que a aula de cache usa, grandes, com material (6, 15) e silhueta exportada.
4. Caneta (ideia 1), porque atende a um pedido direto do dono.
5. Ideias 2, 8 e 7; refazer `aulas/exemplo-cache.json` com uma âncora única.
6. Ideias restantes.

**Pronto quando:** `render-prova.cjs` gera as fotos sem erro; os itens "Verificar" passam; um auditor cego acerta a ideia de 8 em cada 10 fotos em 3 s; a versão com `reduzMovimento` mantém toda a informação; e o dono compara antes e depois.

**Se mudar props ou tipos de cena:** atualizar `docs/aula-formato.md`, `elementos.js` e `teste/sincronia.test.mjs` juntos.
