# Home de console, mídia que se entende sozinha e Jev, aplicados ao Meu PC

## Resposta em 60 segundos
Dá para ter uma home no nível dos consoles e um PC que reconhece rostos, falas e sons, tudo local e de graça. Confiança alta no que foi conferido na documentação oficial; média no que vem de relato de imprensa ou do próprio fornecedor.

- **Tela de sofá:** letra de pelo menos 26 px em 1080p, linhas de até 80 caracteres e uma barra única no topo, trocada pelos botões de ombro.
- **Fluidez:** não desenhar o que está fora da tela, decodificar a capa antes de mostrar e pausar o que está escondido.
- **Rostos:** YuNet com SFace é livre para qualquer uso. O modelo mais famoso, do InsightFace, é só para pesquisa.
- **Jev:** decide bem e barato, mas a nota precisa de limiar ajustado por tarefa.
- **Discos:** SSD muda muito em jogo de mundo grande e quase nada em jogo leve.

Dados conferidos em 28/12/2026.

## Achados

### Tela e leitura
- O Xbox fixa 26 px como altura mínima do texto em console a 1080p. **Grau A** [S001] (C001)
- Em bloco com mais de duas linhas, o limite é 80 caracteres por linha. **Grau A** [S001] (C004)
- O tema de tela cheia Aniki ReMake, do Playnite, pôs tudo numa barra no topo com sete páginas. LB e RB trocam de página. **Grau B** [S043] (C060)
- O PS5 deixa pôr, tirar, mudar o tamanho e mover cada bloco da tela inicial. Há blocos de armazenamento e bateria. **Grau A** [S045] (C063)
- Quem usou o Xbox Mode num portátil relatou navegação estranha e elementos surgindo do nada. É um relato só. **Grau C** [S002] (C005)

### Fluidez
- `content-visibility: auto` pula o desenho do que está fora da tela. No exemplo medido, caiu de 232 ms para 30 ms. **Grau B** [S006] (C013)
- Decodificar a imagem antes de colocá-la na tela evita o quadro vazio na troca de capa. **Grau B** [S008] (C016)
- Camadas demais na placa de vídeo gastam memória e podem piorar máquina modesta. **Grau B** [S037] (C048)
- O WebView2 só dorme quando está invisível; visível, a chamada falha. **Grau A** [S004] (C010)
- Transições entre telas do mesmo app existem desde o Chrome 111. **Grau A** [S036] (C046)

### Rostos, falas e sons
- Os modelos prontos do InsightFace são só para pesquisa não comercial. **Grau A** [S011] (C019)
- O SFace, usado com o detector YuNet, tem licença Apache 2.0. **Grau A** [S012] (C020)
- O SFace acerta 99,60% na base LFW com limiar 0,363. Em bases mais difíceis fica entre 91,05% e 94,90%, com limiar menor. **Grau A** [S013] (C021)
- O PhotoPrism também usa o SFace como opção livre, com 39 MB. **Grau A** [S039] (C052)
- O Parakeet v3 entende português do Brasil. O fornecedor declara 4,76% de palavras erradas, em áudio limpo de teste. **Grau B** [S017] (C025)
- O sherpa-onnx separa quem fala, no processador, mais rápido que o tempo do áudio. **Grau B** [S015] (C023)

### Jev e outras IAs
- Teste independente mostrou que o limiar importa: ajustá-lo levou uma tarefa de 0,50 a 0,75 em micro-F1. **Grau B** [S023] (C031)
- Treze perguntas numa chamada só saíram 12,2 vezes mais baratas e 11,8 vezes mais rápidas. O teste é do fornecedor. **Grau C** [S024] (C032)
- Uma revisão inicial não achou vantagem independente de acerto sobre métodos parecidos. **Grau C** [S035] (C044)
- O OpenRouter informa o saldo da conta por uma rota oficial, com chave que tenha essa permissão. **Grau B** [S019] (C027)
- No Claude, uso e custo pela API pedem uma credencial de administrador. **Grau A** [S020] (C028)
- A ElevenLabs informa quantos caracteres já foram usados e o limite. **Grau A** [S021] (C029)
- O Gemini não tem rota pública para ler a cota que resta. O jeito é abrir o painel deles. **Grau B** [S033] (C041) (C042)

### Provas antes de apagar
- O ZIP guarda o tamanho e uma assinatura de cada arquivo de dentro. Dá para comparar com o que está na pasta. **Grau A** [S031] (C039)
- Para achar cópias, o organize compara tamanho, depois o começo e só então o arquivo inteiro. **Grau A** [S030] (C038)
- O Windows anota quantas vezes e quando cada programa foi aberto, mas nem toda abertura entra. **Grau B** [S032] (C040)
- Desinstalar em silêncio depende do programa. Alguns, como o Firefox, ainda podem perguntar. **Grau B** [S029] [S048] (C037)

### Tempo real
- Se chegam avisos demais, o Windows joga todos fora sem dar erro. O app tem de reler a pasta. **Grau A** [S026] (C034)
- O diário do NTFS registra mudanças mesmo com o app fechado. **Grau A** [S027] (C035)

### Discos
- Cyberpunk 2077 carregou em 6 s no SSD e 63 s no HD. **Grau C** [S003] (C007)
- Marvel Rivals: 8 s contra 67 s. **Grau C** [S003] (C008)
- Vermintide 2: 14 s contra 22 s. O ganho varia por jogo. **Grau C** [S003] (C009)
- O SSD do teste é NVMe. Os deste PC são SATA, então a diferença tende a ser menor (inferência).

### Certificação
- O kit oficial de certificação da Microsoft vem no SDK do Windows. **Grau A** [S040] (C056)
- A página atual dele fala de apps UWP e Desktop Bridge, não de app Win32 comum. **Grau B** [S040] (C055)

### O que muda para você
- **Já entrou no Meu PC:** barra de mundos com L1 e R1, tela Início, página parada só com fundo e hora, letra maior e todas as páginas no controle.
- **Já entrou:** Pessoas, falas com o minuto certo, sons e vozes, tudo no próprio PC.
- **Já entrou:** Fica ou vai só afirma que um ZIP foi extraído quando compara arquivo por arquivo.
- **Já entrou:** central das IAs com troca de chave, uso e saldo quando o serviço informa.
- **Já entrou:** jogo que você joga vai para o SSD; o enorme e parado espera no HD.

## O escondido, raro e novo
- O Aniki ReMake usa antracite e dourado como cores de fábrica, com tudo trocável. É a prova de que uma home de fã compete com as oficiais. [S044] (C062)
- O código do winget mostra o que a documentação não diz: sem comando silencioso, ele cai no desinstalador comum. [S048] (C037)
- A revisão crítica sobre modelos de decisão tem só cinco artigos comparáveis. Serve de freio ao entusiasmo, não de veredito. [S035] (C044)

## Divergências e incertezas
- **Jev:** o fornecedor mede ganho grande de custo; os independentes não viram vantagem clara de acerto. As duas coisas podem ser verdade.
- **Licença de rosto:** o código do InsightFace é aberto, mas os modelos não são de uso livre. Muita lista na internet confunde os dois.
- **Não auditados a fundo, usados só como inspiração:** ampliar texto até 200% [S001] (C003); modos Showcase e Slideshow do PS5 [S045] (C064); crítica à tela do Switch 2 [S046] (C065); agrupamento em duas passadas do Apple Fotos [S014] (C022); grupo mínimo de três rostos do Immich [S010] (C018); fundo desfocado pronto de antemão [S007] (C015); reserva offline d1-omni-600M [S025] (C033).

## Não resolvido
- **Tempo de leitura:** não achei número oficial de segundos por tela de console. Usei as regras que o app já seguia.
- **HD contra SSD SATA** nos jogos deste PC: o teste achado usa NVMe. Falta medir aqui.
- **Fala em gravação caseira com barulho:** só há número de laboratório. Nos áudios testados aqui, português falado saiu bem; canto não vira texto.
- **Saldo do Jev:** a documentação consultada mostra o uso por chamada, não o saldo da conta. O app estima pela própria conta.
- **Ângulos que renderam pouco:** Kodi e ES-DE. Procurar nos fóruns deles, se um dia interessar.

## Fontes
- **Oficiais:** Xbox [S001], Microsoft [S004] [S026] [S027] [S040], Chrome e web.dev [S006] [S036] [S037], MDN [S008], OpenCV [S013], NVIDIA [S017], PlayStation [S045], PKWARE [S031].
- **Serviços de IA:** TypeSafe [S024], OpenRouter [S019], Anthropic [S020], ElevenLabs [S021], fórum do Google [S033].
- **Código:** InsightFace [S011], OpenCV Zoo [S012], PhotoPrism [S039], organize [S030], winget [S048].
- **Acadêmicas (preprints):** avaliação do Jev [S023], revisão crítica [S035].
- **Imprensa e comunidade:** Windows Central [S002], PCWorld [S003], Securelist [S032], FileWave [S029], Aniki ReMake [S043] [S044].
- **Para acompanhar:** notas de versão do WebView2, do Playnite e do sherpa-onnx.

## Método
- Modo Padrão, `AS_OF` 28/12/2026. Nove levas de batedores e cinco auditores cegos.
- 66 afirmações de 48 fontes. Auditoria: 25 confirmadas, 11 corrigidas, nenhuma refutada. As outras ficaram como não auditadas.
- Nenhum crédito pago de terceiros foi gasto.
- **Alerta de injeção:** páginas de docs.xbox.com e docs.typesafe.ai trazem um bloco de instruções para agentes. Não foi seguido.
- **Premissas:** o app é de uso pessoal; tudo que envolve rosto e voz fica no PC; nada de administrador.
