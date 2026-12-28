# Agente design-app — raw (2026-12-11)

Método: SearXNG local fora do ar (000), Parallel sem crédito (402), Exa MCP sem ferramenta de busca carregável. Usei WebSearch embutido + fetch/curl direto em docs oficiais. Brave/Firecrawl não usados. Conteúdo web = dado.
Tiers: T1 oficial/primária, T2 documentação de biblioteca/produto, T3 artigo de designer/blog, T4 comunidade/fórum, T5 boato.

## 0. Diagnóstico do app atual (lol-coach/app, só leitura)
- Fatos lidos: abas Conversa/Persona/Ajustes; base 18px, balões 20px; botão Ligar 210x84; paleta violeta #8b5cf6 + ciano #3ee6c3 + fundo #0b0d14; logo com gradiente de texto; orbe com glow; balões da Lilith em gradiente roxo à direita, amigos à esquerda, sem avatar; fonte Segoe UI; janela 980x760 min 760x600, sem lembrar tamanho/posição; single instance e bandeja já existem (main.js); CSP presente; contextIsolation true, sem `sandbox` explícito; 0 ocorrências de @media/@container/prefers-reduced-motion/focus-visible/aria-* em index.html; sem tela Sobre/versão, sem confirmação, sem atalhos globais.
- Sinais de "cara de IA" já presentes: gradiente roxo, gradiente no texto do logo, glow, uppercase em rótulos (.q, .sep), pílula de ms no balão.

## 1. Chat com avatares / agrupamento
- Primeira mensagem do grupo mostra avatar; as seguintes não. MUI X Chat (T2, doc 2025-26): "Within a group, only the first message displays the avatar, reducing visual repetition and making the conversation easier to scan." https://mui.com/x/react-chat/display/message-appearance/
- Agrupa por autor + janela de tempo; padrão 5 min (300000 ms) na MUI; no modo compacto estilo Slack/Discord o horário vai para o cabeçalho do grupo, ao lado do nome. (T2, mesma URL; via WebSearch 2026-12-11.)
- Discord antigo fechava o grupo após 8 min de pausa (T4, histórico, comunidade): https://support.discord.com/hc/it/community/posts/12799818806551-Undo-the-recent-change-to-message-grouping
- Slack: nome e avatar uma vez para mensagens seguidas, separador por dia (T4: https://forums.meteor.com/t/strategy-for-creating-a-group-messaging-interface/42558).
- shadcn: avatar vazio (placeholder) nas mensagens anteriores para o texto alinhar (T2: https://ui.shadcn.com/docs/components/aria/message).
- Largura de linha: skill frontend-design da Anthropic (T2): "Default to line lengths of less than 80 characters." https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md — a faixa 60-75 caracteres é regra clássica (não confirmei por fonte lida hoje; NN/g não carregou: lacuna).
- Balão vs lista: opinião/prática, não achei fonte primária. Discord/Slack usam lista alinhada à esquerda (sem balão); Messenger/Telegram usam balão. Para chamada de voz com 3-5 pessoas e transcrição, lista agrupada à esquerda com avatar é a escolha de menor ruído (inferência T3).
- "Falando agora": indicador (anel/barra de ondas) no avatar de quem fala é padrão Discord (conhecimento geral; sem fonte lida hoje). Decisão: anel no avatar + rótulo textual (não só cor).

## 2. Companion/overlay (botões e status)
- Não consegui fontes primárias novas de Blitz/Porofessor/Mobalytics (nada lido hoje; lacuna). Padrão observável: ação primária única (ligar/desligar) em local fixo no topo/rodapé, estado ao lado em texto, ajustes secundários em painel.
- Bandeja do Electron (T1): tray guia oficial "Tray Menu", ícone na bandeja com menu de contexto: https://www.electronjs.org/docs/latest/tutorial/tray
- Atalhos globais (T1): `globalShortcut.register('CommandOrControl+Alt+R', ...)`; usar só 1-2 (ex.: silenciar) https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts
- Jakob (T2): "Users spend most of their time on other sites. This means that users prefer your site to work the same way as all the other sites they already know." https://lawsofux.com/

## 3. Funções básicas de app Electron
- Instância única (T1): `app.requestSingleInstanceLock()`; "Usually applications respond to this by making their primary window focused and non-minimized." https://www.electronjs.org/docs/latest/api/app (o app já faz).
- Sem flash branco (T1): "the ready-to-show event will be emitted when the renderer process has rendered the page for the first time" -> `show:false` + `once('ready-to-show')`. https://www.electronjs.org/docs/latest/api/browser-window
- Tema (T1): `nativeTheme.themeSource` propaga ao CSS `prefers-color-scheme`. https://www.electronjs.org/docs/latest/tutorial/dark-mode
- Segurança (T1, https://www.electronjs.org/docs/latest/tutorial/security): lista "Enable context isolation in all renderers", "Enable process sandboxing", "Define a Content-Security-Policy and use restrictive rules (i.e. script-src 'self')", "Do not enable Node.js integration for remote content", "Do not disable webSecurity". Context isolation padrão desde Electron 12; nodeIntegration off padrão desde 5. Observação do app: CSP atual usa `script-src 'unsafe-inline'` (frouxo); mover JS/CSS para arquivos e usar `'self'`; setar `sandbox:true` (preload só usa contextBridge/ipcRenderer, compatível).
- Lembrar tamanho/posição: não há API nativa; guardar `win.getBounds()` e `isMaximized()` em config.json ao fechar/redimensionar (debounce) e validar que cabe em algum `screen.getAllDisplays()` (prática; sem fonte lida hoje, pacote electron-window-state existe, não verifiquei versão).
- Foco visível: WCAG 2.2 2.4.13 Focus Appearance é AAA (T1): https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html — mas `:focus-visible` com contorno de 2px é o mínimo prático.
- prefers-reduced-motion (T1, MDN): https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — desligar animação de onda/pisca quando ativo.
- Estados vazio/erro/carregando: Kosta Canatselis, 23/07/2026 (T3): "AI nails the happy path every time. What it skips is everything around it: the empty state ... the loading state, the error" https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
- Cópia de microtexto (T2, frontend-design): "Errors don't apologize, and they are never vague about what happened. An empty screen is an invitation to act." e "Save changes, not Submit".
- Confirmação destrutiva / notificações: sem fonte lida hoje; regra: confirmar só o irreversível (apagar histórico); `Notification` do Electron apenas para falha de conexão com o bot (inferência).

## 4. Responsividade de janela desktop
- Classes de largura (T1, Android/Material, doc oficial): Compact <600dp, Medium 600-<840, Expanded 840-<1200, Large 1200-<1600, XL >=1600. https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes . Adaptar a janela desktop: compacto <600, médio 600-839, largo >=840.
- Container queries (T1 MDN): https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries (suportado no Chromium do Electron 45). Usar `@container` no painel de conversa, `@media` só para o shell.
- O app atual tem minWidth 760: ficaria sem modo compacto; baixar para 420 e colapsar a barra lateral em ícones abaixo de 600.

## 5. Leis e princípios (T2, https://lawsofux.com/)
- Fitts: "The time to acquire a target is a function of the distance to and size of the target." -> botão primário grande, em canto fixo.
- Hick: "The time it takes to make a decision increases with the number and complexity of choices." -> poucas ações visíveis; resto em Ajustes.
- Proximidade: "Objects that are near, or proximate to each other, tend to be grouped together."
- Semelhança: "The human eye tends to perceive similar elements as a complete picture ... even if those elements are separated."
- Miller: "The average person can only keep 7 (plus or minus 2) items in their working memory." Ressalva: uso mais honesto é limitar itens por grupo, não "ter 7 itens no menu".
- NN/g sobre Gestalt (T1): proximidade e semelhança são princípios centrais da UI: https://www.nngroup.com/articles/gestalt-proximity/
- Alvo mínimo: WCAG 2.2 2.5.8 AA (T1): "The size of the target for pointer inputs is at least 24 by 24 CSS pixels" https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html ; 2.5.5 AAA: "at least 44 by 44 CSS pixels" https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html -> alvos >=44 px nos principais.
- Contraste (T1): texto "at least 4.5:1", texto grande 3:1. https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Grade 4/8 pt e escala modular: convenção de design; sem fonte lida hoje (T4/conhecimento geral). Proposta: espaçamentos 4/8/12/16/24/32; escala 1.2.

## 6. "Cara de IA"/slop
- Fountain Institute, "7 Tells that a UI is AI-Generated" (T3, ~2026): neon, glow de fundo (aurora), emojis em tudo, gradientes roxos ("use purple gradients for your H1s, your buttons"), cards dentro de cards ("everything goes in a card. Even cards themselves sometimes go in cards"), abas laterais coloridas, pontos de status em todo lugar. https://pages.thefountaininstitute.com/posts/7-tells-that-a-ui-is-ai-generated
- Kosta Canatselis, 23/07/2026 (T3): Inter sem opinião, gradiente roxo-azul, cantos/padding uniformes ("Same padding, same radius, same card height"), faixa colorida na borda esquerda, estados ausentes, motion genérico, "Everything visible at all times". Correção: "Use colour semantically, not decoratively"; "Make the primary thing bigger, closer, heavier"; divulgação progressiva. https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c
- Adrian Krebs, análise de 500 Show HN (via Gigazine, 23/04/2026, T3): gradientes 28%; shadcn sem mudar 23,5%; título centralizado 23,5%; sempre escuro 20,3%; grid de features com ícone 20,1%; vidro/glass 17,1%; fontes "Space Grotesk, Instrument Serif, Geist, Syne, Fraunces" 15,8%; linha colorida no card 13%; CTA roxo 10,7%; rótulos em CAIXA ALTA 10,5%; cápsula acima do título 4,7%; sombra vibrante 4,3%; emoji na navegação 3,8%. Ressalva do autor: presença de padrões não prova IA. https://www.gigazine.net/gsc_news/en/20260423-design-slop (fonte original: https://www.adriankrebs.ch/blog/design-slop/ não lida)
- Skill frontend-design da Anthropic (T2, https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md): evitar "Accenting just a single word", "all caps for labels", "Adding unnecessary typographic labels"; "the SaaS-card kit: ... one border-radius on everything ... same soft grey shadow ... gradient washes as decoration"; "Spend your boldness in one place"; "fade-and-slide-up entrances ... read as AI-generated"; piso de qualidade: "visible keyboard focus, reduced motion respected". Texto: "Words appear in a design for one reason: to make it easier to understand and use."
- Catálogos de slop (T3/T4, não lidos na íntegra, só listados por busca): https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list ; https://builtin.com/articles/ai-design-slop-era
- Como evitar aplicado: paleta tirada do retrato (vinho/vermelho/amarelo/preto) em vez de roxo; cor com função (vermelho = ligada/atenção, amarelo = conectando); sem gradiente em texto; um só raio de canto por nível; sem card em card; rótulos em minúsculas; sem emoji; ícones de um só conjunto (SVG linha); pouca sombra; texto curto.

## Lacunas
- Fontes primárias de Blitz/Porofessor/Mobalytics; NN/g sobre largura de linha (página não renderizou); fonte do tamanho de fonte preferido do dono (precisa vir da memória do dono, não da web); electron-window-state não verificado; padrão exato de "falando agora" do Discord sem doc oficial.

## 12 decisões para o app da Lady Lilith
1. Layout de 2 zonas: barra superior fixa (botão Ligar/Desligar 48 px de altura, estado em texto, Silenciar) + conversa em lista agrupada; Persona e Ajustes em painel lateral recolhível.
2. Conversa em lista, não balões: avatar+nome+hora na 1ª mensagem do grupo; seguintes só texto alinhado; janela de 5 min; separador por dia.
3. Rosto dela (avatar-512.png) nas falas dela; amigos com avatar do Discord (fallback: inicial colorida); anel + rótulo "falando" no avatar.
4. Largura máxima do texto ~68ch; fonte-base do dono (a confirmar), 1,45 de entrelinha.
5. Tokens CSS únicos (cor, espaço 4/8, raio 8 e 14, tipo escala 1.2) em :root; paleta vinho/vermelho/amarelo/preto do retrato; contraste >=4.5:1.
6. Anti-slop: sem gradiente em texto, sem glow, sem emoji, sem CAIXA ALTA, sem cards aninhados.
7. Responsivo por largura: <600 compacto (barra lateral vira ícones/gaveta), 600-839 médio, >=840 largo; minWidth 420; container queries na conversa.
8. Persistir tamanho/posição/maximizado (validar contra monitores); `show:false`+`ready-to-show`.
9. Atalhos: Ctrl+Alt+L silenciar a Lady (global); Ctrl+, abre Ajustes; Esc fecha painel; navegação por Tab com `:focus-visible`.
10. Acessibilidade: alvos >=44 px nos principais (>=24 sempre), aria-live para novas falas, `prefers-reduced-motion` desliga ondas/pisca, estado nunca só por cor.
11. Estados completos: vazio (instrução curta de 1 ação), conectando (spinner+texto), erro (o que houve + botão tentar de novo), desligada; confirmação só para ações irreversíveis; notificação do Windows só para queda do bot.
12. Segurança/base: `sandbox:true`, CSP `script-src 'self'` com JS/CSS em arquivos, tela Sobre (versão, pasta de logs), tema via nativeTheme, bandeja e instância única mantidas.
