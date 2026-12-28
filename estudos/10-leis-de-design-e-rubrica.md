# Leis de design com evidência e rubrica de nota

Força da evidência: **[F]** forte (norma, estudo controlado) · **[M]** média (estudo único, prática consolidada) · **[O]** opinião qualificada. Nasceu para um site de campanha; troque os exemplos pelo seu produto.

## 1. Contraste (texto × fundo)

**Regras**
- **WCAG 2.2 AA** [F]: texto normal ≥ **4,5:1**; texto grande (≥ 24px, ou ≥ 18,7px bold) ≥ **3:1**; elementos não-texto (bordas de campo, ícones que informam, foco) ≥ **3:1** (critério 1.4.11).
- **APCA** (base do futuro WCAG 3) [M]: mede contraste percebido levando em conta tamanho e peso. Referências: **Lc 90** preferido para texto corrido; **Lc 75** mínimo para corpo ≥ 18px/400; **Lc 60** mínimo para texto que precisa ser lido mas não é corpo (≥ 24px/400 ou 16px/700); **Lc 45** títulos grandes; **Lc 15** limite de invisibilidade. WCAG 2 superestima o contraste de cores escuras → em seções escuras, conferir pelo APCA. (APCA in a Nutshell; ARC/Readtech)
- **Texto sobre foto** [M]: legibilidade melhor com **scrim** (camada semitransparente) ou desfoque atrás do texto; entre os efeitos localizados, **sombra no texto** é o que mais ajuda (Sawyer et al., *Ergonomics*, 2020). Material Design pede 4,5:1 mesmo sobre imagem, medido no ponto mais claro da foto.
- **Não depender só de cor** para informar (WCAG 1.4.1) [F]: a barra de progresso precisa do número escrito, não só a cor preenchida.
- Excesso de contraste também cansa: fundo branco puro + preto puro em telas grandes; off-white + quase-preto é o padrão de Apple, Airbnb, Stripe [M].

---

## 2. Tipografia e legibilidade

- **Tamanho do corpo** [F/M]: GOV.UK usa **19px** como corpo e proibiu < 16px, inclusive no celular (2022, após pesquisa de acessibilidade). Revisão sistemática para idosos em celular (Frontiers in Psychology, 2022): idosos preferem fontes maiores, com um ponto ótimo a partir do qual não melhora mais. Bernard et al. (idosos 62–83 anos): 14pt preferido a 12pt. → **18–19px no celular** é a faixa certa para este público.
- **Altura-x** importa mais que o "tamanho nominal" [M]: fontes com x-height grande (Atkinson Hyperlegible, Inter, Verdana) leem maior no mesmo px (Wallace et al., *ACM TOCHI*, 2022).
- **Largura da linha** [M]: 45–75 caracteres, ideal ~60 (Baymard; Material). No celular isso se resolve sozinho; no desktop, o texto **não pode** esticar na largura toda.
- **Entrelinha** [F]: ≥ **1,5×** no corpo (WCAG 1.4.12); títulos 1,1–1,25.
- **Caixa-alta** [M]: ajuda em 1–2 palavras isoladas (rótulo, botão curto), atrapalha em frase/título longo (NN/g, *Glanceable fonts*; Tinker). Letra condensada e fina perde legibilidade (Sawyer et al., "The Cost of Cool", 2017).
- **Script / cursiva** [M/O]: reconhecimento de palavra mais lento; serve para **identidade em poucas palavras** grandes, nunca para informação. Regra prática do próprio DS: até ~6 palavras.
- **Hierarquia por poucos tamanhos** [M]: Material e GOV.UK usam escala curta (5–7 tamanhos). Muitos tamanhos parecidos = ruído.
- **Alinhamento à esquerda** no corpo [M]: GOV.UK; texto centralizado só em 1–2 linhas (títulos/CTA). Parágrafo centralizado é marca de template.
- **Par de fontes**: no máximo 2 famílias, mais a fonte da marca, que não vira título de seção.

---

## 3. Cor: teoria, psicologia e o que a evidência sustenta

- **Psicologia das cores "pop" não se sustenta** [F]: revisão de Elliot & Maier (*Annual Review of Psychology*, 2014) e scoping review de 2026 (MDPI, 299 estudos): efeitos existem mas dependem de contexto, saturação e luminosidade, não de "vermelho = urgência". Labrecque & Milne (*JAMS*, 2012): o que conta é **coerência entre cor e personalidade da marca**.
- → A paleta é certa quando **vem da marca**, não porque "laranja vende".
- **Cor do CTA** [M]: não existe "cor campeã" de botão; o que prevê clique é **contraste com o entorno e exclusividade**: a cor do botão principal não aparece em mais nada (efeito de isolamento/Von Restorff; MeasuringU mostra que diferença sozinha não garante preferência, ou seja, precisa contraste + clareza do rótulo).
- **Proporção 60-30-10** [O, regra prática]: ~60% neutro, ~30% secundária, ~10% destaque. Se o destaque aparece em tudo, perde força.
- **Saturação** [M]: mais saturado = mais ativação. Reservar saturação alta para a ação principal; o resto, mais calmo.
- **Cores de categoria** = sistema de codificação: cada categoria sempre com a mesma cor. Não use essas cores para outra coisa (ex.: o vermelho de uma categoria parecido com o de erro).

---

## 4. Teorias de design que regem a avaliação

- **Gestalt** [F]: *proximidade* (o que está junto é do mesmo grupo: título mais perto do seu texto do que do bloco anterior), *semelhança* (mesma função = mesma aparência), *figura-fundo*, *continuidade* (linhas conduzem o olhar), *região comum* (cards/fundos agrupam).
- **Hierarquia visual** [M]: tamanho, peso, cor, espaço e posição dizem a ordem de leitura. Teste: desfocar a tela (squint test): devem sobrar **título, imagem e 1 botão**.
- **Padrão de leitura** [M]: NN/g mostra que o **"bolo em camadas"** (olhos pulam de título em título) é o padrão mais eficiente; o "F" acontece quando faltam subtítulos. → Cada seção com subtítulo informativo, começando pelas palavras que carregam sentido.
- **Lei de Fitts** [F]: alvo maior e mais perto = mais rápido. Botões ≥ 44–48px (Apple 44pt, Material 48dp, BBC 7–10mm), espaço entre alvos ≥ 8px. CTA fixo embaixo = na zona do polegar.
- **Lei de Hick** [F]: mais opções = decisão mais lenta. Hero com 1 ação principal + no máximo 2 secundárias.
- **Lei de Jakob** [M]: usuário espera que o site funcione como os outros que ele usa (menu ☰ no canto, logo leva ao início, link sublinhado/colorido).
- **Efeito estética-usabilidade** [M]: interfaces bonitas parecem mais fáceis (Kurosu & Kashimura, CHI 1995; Tractinsky 2000), mas estudos posteriores mostram que a usabilidade ruim derruba a percepção de beleza depois do uso → beleza não compensa falha funcional.
- **Espaço em branco** [M]: separa grupos e dá respiro; densidade baixa melhora compreensão para idosos.
- **Consistência** [F]: mesma ação, mesmo componente, mesmo lugar, em todas as páginas.

---

## 5. Marketing aplicado ao design (e o limite ético)

- **AIDA** (Atenção → Interesse → Desejo → Ação): a página inicial segue essa ordem e repete a ação no fim.
- **Gradiente de meta** [F]: as pessoas aceleram perto da meta (Kivetz et al., *JMR* 2006). Em doação: informar que a campanha está a **85%** da meta **mais que dobrou** a taxa de doação; 10% e 66% não mudaram nada (Cryder, Loewenstein & Seltman, 2013). → Termômetro ajuda mais **perto do fim**; no início, mostrar **marcos curtos** em vez da meta distante. NextAfter: termômetro com marcos aumentou receita 30%; meta gigante e distante chegou a reduzir o valor médio.
- **Progresso inicial** [F]: quem já "começou" persiste mais (Nunes & Drèze, *JCR* 2006: 34% × 19% de conclusão). → O progresso nunca deve parecer vazio; mostrar o que já foi alcançado.
- **Vítima identificável** [M]: uma pessoa com nome e rosto mobiliza mais que estatística; funciona melhor **junto** do quadro geral e de números reais (Cryder et al. 2013: informação específica aumenta impacto percebido).
- **Prova social e autoridade** [F, Cialdini]: quantos já usam, quem responde pelo produto, transparência. **Só com dado real.**
- **Ancoragem / valores sugeridos** [M]: valores sugeridos ancoram o valor médio; NextAfter achou caso em que campo livre converteu mais (7,4% × 3,3%) → testar, não presumir.
- **Ética (linha vermelha)** [F]: Mathur et al. (Princeton, CSCW 2019, 11 mil sites): contador falso, "X pessoas estão vendo", escassez inventada são **padrões enganosos (dark patterns)**. → Nada de número inventado sem a etiqueta "exemplo", nada de contagem regressiva falsa.

---

## 6. Erros típicos de design gerado por IA ("AI slop")

Fontes: It's Nice That ("The great sameness", 2025), Design Week ("Design must not get sucked into the age of average", 2025; pesquisa: 78–81% dos designers sentem que IA deixa o trabalho "sem alma"), Creative Bloq (estudo na *Patterns*: IA converge para ~12 motivos visuais, "música de elevador visual"), críticas de designers (925studios, Kosta C., pols.dev, Foundey).

**Sinais clássicos (checar um por um):**
1. Fonte **Inter / Roboto / Space Grotesk** "porque sim"; serifa fina de luxo com uma palavra em itálico.
2. **Gradiente azul→roxo / índigo** (padrão do Tailwind; o próprio criador pediu desculpas pela cor padrão).
3. **Três cards iguais com ícone** em linha, todos com o mesmo canto arredondado e sombra 0,1.
4. **Card com faixa colorida só na borda esquerda.**
5. **Tudo centralizado**, inclusive parágrafos.
6. **Pílulas/badges** com ícone + texto em caixa-alta em todo lugar.
7. **Emoji como ícone.**
8. **Ícones de linha genéricos** que não dizem nada (coração, mãos, estrela) repetidos.
9. **Números redondos inventados** ("+10.000 vidas") e depoimentos sem dono.
10. **Texto genérico de efeito** que serviria para qualquer empresa.
11. **Seções demais**, todas com o mesmo peso → nada se destaca.
12. **Espaçamento inconsistente** e coisas "quase" centralizadas (número fora do centro do círculo, ícone desalinhado na pílula).
13. **Cinza claro** em texto secundário.
14. **Imagem de banco ou de IA** com cara genérica.
15. **Glassmorphism/brilho/blur** decorativo sem função.

**Antídoto:** decisões que só esta marca tomaria: lugares, gente, objetos e frases reais dela.

---

## 7. Celular e performance

- Alvos ≥ 48px, espaço ≥ 8px; CTA na zona do polegar; nada essencial atrás da barra fixa.
- **Performance é design** [F]: Core Web Vitals: LCP ≤ 2,5s, INP ≤ 200ms, CLS ≤ 0,1. +0,1s ≈ +8–10% conversão (Google/Deloitte). Foto do hero leve (≤ 150–200 KB, AVIF/WebP), vídeo só no clique, fontes com `font-display: swap` e no máximo 3 arquivos de fonte.
- **Movimento**: respeitar "reduzir movimento"; animação nunca atrasa o conteúdo.

---

## 8. Referências de marca (o que aprender com cada uma)

- **GOV.UK**: corpo 19px, nada < 16px, texto à esquerda, uma ação por tela. Referência de legibilidade para público amplo e idoso.
- **Apple HIG**: alvos 44pt, hierarquia por tamanho/peso, muito respiro, off-white e quase-preto.
- **Material Design (Google)**: 48dp, 4,5:1 (7:1 preferido), escala tipográfica curta, ~60 caracteres por linha, regras de texto sobre imagem.
- **Airbnb / Mailchimp**: fotografia real e calorosa, voz humana consistente, ilustração própria em vez de genérica.
- **Stripe**: hierarquia impecável e números com fonte tabular; mostra que "limpo" ≠ "genérico" quando cada detalhe é escolhido.
- **Duolingo**: personalidade forte por cor + personagem; prova que uma marca pode fugir do padrão e ainda ser clara.

---

## 9. RUBRICA DE AVALIAÇÃO (usar no protótipo antes de desenhar o resto)

Nota de 0 a 2 por item (0 = falha, 1 = parcial, 2 = ok). Itens com ★ são eliminatórios: se der 0, corrigir antes de seguir.

**A. Clareza e conversão (AIDA, Hick, Fitts)**
1. ★ Em 5 segundos, no celular, dá para saber **o que é, de quem é e o que fazer**?
2. ★ Existe **uma** ação principal visualmente dominante, com cor exclusiva?
3. Hero com no máximo 1 principal + 2 secundárias.
4. A ação principal aparece de novo no meio e no fim da página.
5. Na tela da ação, o essencial está visível **sem rolar** no celular.
6. Barra fixa não cobre conteúdo, rodapé nem aviso de "Copiado".

**B. Contraste e cor**
7. ★ Corpo ≥ 4,5:1 / Lc ≥ 75 em todas as seções (claras e escuras).
8. ★ Nenhum texto nas cores da marca que não passam em contraste.
9. Texto sobre foto com scrim ou sombra; frase cursiva legível em toda a área.
10. Bordas de campo/botão contorno ≥ 3:1.
11. 60-30-10 respeitado: cor de ação não espalhada por tudo.
12. Cores de categoria usadas só para categoria, e vermelho de erro distinguível delas.
13. Barra de progresso com número escrito (não só cor).

**C. Tipografia e leitura**
14. ★ Corpo ≥ 18px no celular; nada informativo < 16px.
15. Entrelinha do corpo ≥ 1,5; linhas ≤ 75 caracteres no desktop.
16. Cursiva só no logo e em frases curtas (≤ 6 palavras), nunca em título de seção ou botão.
17. Sem caixa-alta em frases/títulos longos; sem fonte condensada ou fina em texto.
18. Subtítulos informativos em toda seção (padrão "bolo em camadas").
19. Parágrafos alinhados à esquerda.

**D. Gestalt, layout e consistência**
20. Squint test: sobram título, imagem e 1 botão.
21. Proximidade correta (título colado no seu conteúdo; espaço maior entre seções).
22. Mesmo componente para a mesma função em todas as páginas.
23. Espaçamento em escala consistente; nada "quase" centralizado.
24. Quantidade de seções justificada: cada uma tem um papel no AIDA (cortar o que repete).

**E. Marketing com ética**
25. ★ Nenhum número, depoimento ou contador apresentado como real sem ser real (exemplos rotulados).
26. Termômetro com marcos alcançáveis, não só a meta total distante.
27. Pessoas reais/identificáveis + quadro geral (números) juntos.
28. Sinais de confiança reais: quem responde, contato, o que acontece com o dinheiro ou os dados.
29. Sem urgência falsa, pop-up ou pressão.

**F. Anti-"AI slop"**
30. ★ Passa nos 15 sinais da seção 6 (no máximo 2 ocorrências leves).
31. Os textos só serviriam para este produto.
32. Ícones coerentes entre si e com significado claro; nenhum emoji.
33. Imagens mostram o produto e as pessoas reais, não algo genérico.

**G. Celular, acessibilidade e performance**
34. ★ Alvos de toque ≥ 48px com espaço ≥ 8px.
35. Foco visível em links/botões; "Copiado!" anunciado para leitor de tela.
36. Hero leve (sem vídeo automático; imagem otimizada); poucas fontes.
37. Animações sutis e desligáveis.

**Leitura da nota:** 64–74 → pronto para seguir · 50–63 → ajustes pontuais antes · < 50 ou qualquer ★ com 0 → revisar a base antes de desenhar mais páginas.

---

## Fontes principais
- W3C — WCAG 2.2 (1.4.3, 1.4.11, 1.4.12, 1.4.1, 2.5.8) · APCA in a Nutshell (git.apcacontrast.com) · ARC/Readtech Visual Readability Contrast
- Nielsen Norman Group — Layer-Cake Pattern (2019); Text Scanning Patterns (2019); F-Shaped Pattern (2006/2017); Glanceable Fonts (2017); Usability for Older Adults (2019)
- GOV.UK Design System — Type scale, Paragraphs; Design Notes blog (2022)
- Material Design — Typography (contrast, line length); "Designing text for the people who read it" (2021)
- BBC Mobile Accessibility — touch target size
- Sawyer et al. — "Glanceable, legible typography over complex backgrounds", *Ergonomics* (2020); "The Cost of Cool", HFES (2017)
- Wallace et al. — *ACM TOCHI* (2022); revisão "How to design font size for older adults", *Frontiers in Psychology* (2022)
- Elliot & Maier — *Annual Review of Psychology* (2014); Labrecque & Milne — *JAMS* (2012); scoping review de cor e emoção, *Behavioral Sciences/MDPI* (2026); MeasuringU — Von Restorff
- Kurosu & Kashimura — CHI '95; Tractinsky (2000)
- Nunes & Drèze — *Journal of Consumer Research* (2006); Kivetz, Urminsky & Zheng — *JMR* (2006); Cryder, Loewenstein & Seltman — "Goal gradient in helping behavior" (2013)
- Mathur et al. — "Dark Patterns at Scale", *ACM CSCW* (2019)
- NextAfter — experimentos de termômetro e campo de valor; M+R Benchmarks 2026
- It's Nice That — "The great sameness" (2025); Design Week (2025); Creative Bloq (2025); críticas "AI slop" (925studios, Kosta C./HEY World 2026, pols.dev, Foundey)
- Google/Deloitte — "Milliseconds Make Millions"; web.dev Core Web Vitals
