# Enxergar e gerir o PC inteiro com IA (dezembro de 2026)

## Resposta em 60 segundos
Não achei programa pronto que faça tudo o que foi pedido. O mais perto é o Raven, grátis e de outubro de 2026: tem mapa por assunto, vizinhos e busca por significado. **Grau B** [S140] (C156) Ele é beta, não tem assinatura e pede uns 6 GB de modelos. **Grau A** [S140] (C157) Não encontrei nele a explicação dos programas instalados em português. A recomendação é **montar um painel próprio, local**, com quatro coisas na mesma janela: um mapa com zoom e lugares fixos, uma ficha em português para cada pasta e programa, uma busca que entende o assunto e uma tela do que entrou, saiu e precisa de decisão.

O mesmo banco de dados alimenta a janela e a IA. O grafo "neural" entra pequeno, só com os vizinhos do arquivo aberto, porque o grafo gigante é bonito e pouco útil.

**Confiança:** média para lugar fixo no mapa, porque há estudo contra. Alta para os limites dos programas prontos. Baixa para o que é específico de TDAH. **Dados de 27/12/2026.**

## Achados

### 1. Como mostrar
- Navegar por pastas usa regiões do cérebro ligadas à navegação em lugares reais. **Grau B** [S080] (C091) Buscar pesa mais na memória verbal. **Grau B** [S080] (C092)
- Lugar que não muda ajuda a voltar ao que já se viu. **Grau C** [S082] (C095) Por isso o mapa tem posições fixas.
- O mapa de quadradinhos por tamanho (treemap) foi o melhor de cinco visualizadores, mas não superou o Windows Explorer. **Grau B** [S022] (C028)
- Faixas empilhadas mostraram melhor a hierarquia que caixas dentro de caixas. **Grau C** [S081] (C094)
- Em 3D, as pessoas gostaram mais, mas não foram mais rápidas. **Grau B** [S025] (C031)
- Num teste com 18 estudantes de computação, símbolo que junta três informações precisou ser explicado. **Grau B** [S082] (C098) Texto simples vale mais que código de cor.
- **Contra:** numa ida e volta entre dois lugares conhecidos, o Explorer comum foi mais rápido. **Grau B** [S082] (C097) O painel complementa a janela de pastas, não a proíbe.

### 2. O grafo "neural"
- O grafo do Obsidian desenha notas e seus links, não o conteúdo dos arquivos do PC. **Grau B** [S097] (C115)
- Um usuário que o defende elogia o grafo local, dos vizinhos. O global, para ele, só serve depois de filtrado e colorido. **Grau D, fonte única** [S098] (C116)
- Num cofre de 130 mil notas, o grafo global travou. **Grau B, fonte única** [S099] (C117)

### 3. Programas prontos
| Programa | O que se achou | Aqui |
|---|---|---|
| Raven | Mapa por assunto, vizinhos, busca e desfazer **Grau B** [S140] (C156); beta sem assinatura e pesado **Grau A** [S140] (C157) | O melhor concorrente. Não testei |
| Embedding Atlas | Peça grátis da Apple para mapa por significado **Grau A** [S142] (C159) | Pede dados prontos, não lê pastas |
| Digger Solo | Tem mapa por assunto **Grau C** [S092] (C109), mas o teste dura 14 dias e depois é pago **Grau B** [S029] (C036) | Fora |
| Spacedrive 2 | O teste para Windows avisa que muito não funciona e faltam miniaturas **Grau B** [S091] [S138] (C108) | Acompanhar |
| Hyperlink | Saiu dos canais oficiais **Grau C, fonte única** [S090] (C107) | Fora |
| Eagle | Copia tudo para a biblioteca dele **Grau B** [S093] (C111) e é pago **Grau B** [S094] [S139] (C112) | Fora |
| TagStudio | Ainda em fase alfa **Grau B** [S032] [S133] (C040) | Fora |
| DigUp | Busca por significado, sem administrador **Grau B** [S036] (C044); no Windows ainda não lê texto de captura **Grau B** [S036] (C046) | Alternativa |
| Kensaku | Deixa a IA pesquisar só para leitura **Grau B** [S038] (C048) | Alternativa |

### 4. Entender o que é cada pasta
- O Windows guarda o nome, o fabricante e às vezes a pasta de cada programa instalado. **Grau B** [S054] (C064) Dá para ligar pasta e dono sem administrador.
- `ProgramData` guarda dados de programas, não arquivos pessoais. **Grau B** [S115] (C139)
- `WindowsApps` guarda os apps da loja e é protegida. **Grau B** [S050] (C060) Só se tira desinstalando.
- `C:\Windows\Installer` não deve ser apagada. **Grau B** [S051] (C061)
- `C:\AMD` guarda pacotes de driver; a AMD passou a limpar os antigos sozinha. **Grau B** [S117] (C141) Um relato diz que apagar a pasta impediu desinstalar o driver de chipset. **Grau B, fonte única** [S052] (C062) Regra: deixar.

### 5. O que entra, sai e precisa sair
- Há três jeitos: varrer, vigiar ou ler o diário do disco. Varrer é o mais bruto; vigiar é mais eficiente, mas exige programa sempre aberto. **Grau A** [S141] (C158)
- Escolha: varrer só as pastas pessoais, por não exigir nada ligado durante o jogo. Aqui essa olhada levou 3,4 segundos (medição própria).
- Por padrão, o Windows não registra se um arquivo foi copiado para fora. **Grau B** [S089] (C106) "Saiu" quer dizer apagado ou movido, nunca enviado.
- O arquivo baixado pode guardar o endereço de onde veio. **Grau B, fonte única** [S001] (C001)
- Em estudantes, sintomas de desatenção previram acúmulo digital. **Grau C** [S061] [S132] (C072)
- Apagar arquivos se associou a pior recuperação e satisfação. **Grau B** [S062] (C073) A tela não pressiona a apagar.
- Grade de miniaturas pequenas venceu a decisão item a item. **Grau C** [S084] [S136] (C100)

### 6. Busca por significado neste PC
- Um modelo de imagem treinado só em inglês vai muito mal em português. **Grau B** [S105] (C125) O SigLIP 2 vai bem, mas chega a 3 GB de memória. **Grau B** [S105] [S126] (C123) A versão reduzida coube aqui: veja as medições abaixo.
- Há modelo de texto em português do Brasil com 229 MB de RAM. **Grau B** [S039] (C049)

### 7. Índice para pessoa e IA
- Num teste do próprio autor, índice e ficha por pasta baixaram a busca de 382 para 79 segundos. **Grau C** [S041] (C051)
- **Contra:** em agentes de código, arquivos de contexto não melhoraram o sucesso de forma significativa e aumentaram o custo. Outro estudo mediu menos tempo com eles. **Grau B** [S042] [S143] (C052)
- Um praticante viu a IA registrar a mudança e deixar o texto velho como atual. **Grau C, fonte única** [S046] (C056) Por isso números e listas saem do inventário por código, não da memória da IA.

### 8. O que deu errado com outros
- Pedir a uma IA para organizar a área de trabalho apagou a pasta de fotos de uma família, segundo o próprio dono. As fotos voltaram pelo iCloud. **Grau C** [S103] (C121)
- A prática mais citada: propor, mover e nunca apagar sozinha. **Grau C, fonte única** [S102] (C120)

### 9. Tecnologia
- O WebView2 já vem no Windows 11. **Grau B** [S075] (C086) Cada controle abre seus próprios processos, então o painel usa um só. **Grau B** [S113] (C136)
- Um app pequeno ficou perto de 140 MB, tanto em Tauri quanto em Electron. **Grau C, fonte única** [S127] (C149) O painel gasta mais, por causa das imagens, mas só enquanto está aberto.

### 10. O que foi montado, e por quê
- **Eixo do mapa:** por função na vida (Você, Trabalho, Projetos, Jogos, Programas, Casa de máquinas, Porta de saída). Não por significado, porque posição calculada muda quando entra arquivo novo.
- **Conversa:** a janela responde sozinha perguntas sobre pastas, programas e arquivos. Conversa livre fica com o Claude, que lê o mapa por uma ponte só de leitura.
- **Fronteira:** a janela não envia nada. Quando você pergunta ao Claude, nomes e caminhos achados vão para a Anthropic; o texto dos documentos não vai por essa ponte.
- **O que pode sair:** Quarentena, instaladores, repetidos, programas cuja pasta sumiu e itens que ninguém reconhece. Critério de desenho, não de estudo.
- **Diferença do que já foi recusado:** a galeria só listava fotos e documentos em um site. O Files troca a janela de pastas, sem explicar nada. O painel mostra o PC inteiro de uma vez e diz o que é cada coisa.

### Medições neste PC (27/12/2026)
- **Primeira leitura do conteúdo:** cerca de 15 minutos somados, para 1.944 arquivos, com 1.768 imagens. Só acontece uma vez.
- **Depois:** 3 segundos por olhada. Medir os quatro discos levou cerca de 90 segundos, e roda uma vez por semana.
- **Busca:** 0,1 segundo por pergunta; a primeira leva uns 5 segundos.
- **Memória:** cerca de 570 MB com a janela aberta. A busca carrega uns 750 MB a mais e solta depois de três minutos. Com as duas coisas juntas, a estimativa passa de 1,2 GB.
- **Processador parado:** perto de zero. Janela fechada: nada continua rodando.
- **Acerto da busca:** em 10 pedidos de teste, 9 trouxeram resultado útil, no meu julgamento. Os erros vieram de misturar o que tem a palavra com o que só parece. A tela separa o que tem a palavra do que só parece.

### O que muda para você
O painel separa os arquivos do sistema dos arquivos da pessoa, dá nome simples a cada área e mostra miniaturas no lugar de pastas amarelas. Isso é escolha de desenho, apoiada nos itens acima.

## O escondido, raro e novo
- O filescape, do MIT, mostra arquivos pessoais como agrupamentos navegáveis. Roda local por padrão, com opção de nuvem, e só no Mac. **Grau B** [S026] (C032)
- O DiskRoot e o DiskDelta explicam pastas e dizem se pode mexer. **Grau B** [S131] (C155) **Grau B** [S056] (C066) São a melhor referência para as fichas; não testei.
- O WinDirStat voltou com zoom animado em círculos. **Grau B** [S009] [S137] (C011)

## Divergências e incertezas
- **Lugar fixo:** um estudo de 1986 achou que lembrar pelo lugar piora rápido com muitos itens (Jones e Dumais, doi 10.1145/5401.5405). Por isso a busca acende o lugar no mapa, em vez de exigir memória.
- **TDAH:** uma análise de 38 estudos achou dificuldade também na memória visual e espacial de curto prazo (doi 10.1037/a0032371). O mapa aposta em deixar visível, não em decorar.
- **Busca:** pessoas costumam navegar mais do que buscar (doi 10.1145/1402256.1402259). A busca é apoio, o mapa é a entrada.
- **Grafo:** a razão para mostrar só os vizinhos é a leitura, não o peso.
- Treemap: estudos antigos divergem sobre quanto ele perde. Usei áreas grandes com nome, não mosaico de tamanhos.
- Índice para IA: um estudo associa arquivo de contexto a menos tempo, outro a mais custo. Ficou um índice curto e gerado por código.
- Quase toda medição de aplicativo vem do próprio autor.

## Não resolvido
- Estudo que teste mapa de arquivos com pessoas com TDAH: não encontrado.
- Comparação controlada entre mapa com zoom e Explorer atual: não encontrada; os estudos são de 2000 a 2020.
- Reddit fora do ar no arquivo público; faltou a voz de r/datacurator e r/ADHD.
- Transcrição de vídeo: não montada. Vídeos são achados pelo nome e pela imagem de capa.
- Obsidian Bases, Anytype e Logseq: vistos por alto. Organizam notas próprias, não o PC inteiro.
- Everything e WizTree: não comparados a fundo. Acham nome ou tamanho, não explicam.

## Fontes
Lista completa em `sources.jsonl`, com tipo, data e origem. A acompanhar: Spacedrive para Windows, DigUp, filescape, DiskRoot.

## Método
Modo profunda. 25 agentes, cerca de 2,5 milhões de tokens. Conectores: Brave (1 busca), WebSearch, fetch, APIs do GitHub, Hacker News e X. Falharam: Reddit e parte do SearXNG. AS_OF 27/12/2026. Auditoria cega: 87 afirmações em 11 lotes; 67 confirmadas, 20 corrigidas, nenhuma refutada. Advogado do diabo: 25 ataques, 2 derrubaram frases, já refeitas. Crítico: 20 faltas, 11 altas. As demais afirmações tiveram só o trecho conferido por código e aparecem como "trecho conferido". Total: 159 afirmações.

Premissas: uma pessoa usa o PC; arquivos não saem da máquina; grátis; sem administrador; nada é apagado sem o sim do dono.
