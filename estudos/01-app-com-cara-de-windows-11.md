# Meu PC V2: um explorador de arquivos com alma de Windows 11

Dados de 27/12/2026. Modo Profunda.

## Resposta em 60 segundos

Mantenha o mapa e troque a casca. A pesquisa apoia três partes do esqueleto: as pessoas acham os próprios arquivos navegando, preferem lugares a etiquetas, e o lugar só ajuda se não mudar sozinho [S162] [S110] [S025]. Ela não prova que um mapa com zoom é melhor que uma lista. Por isso a busca ficou sempre à vista, e as pastas comuns continuam a um clique.

Sete decisões saem daqui:

1. **Mapa fixo.** Nada se reorganiza sozinho. O app aprende e sugere, mas não troca as coisas de lugar.
2. **Mesma base, janela nova.** Python com a tela web embutida do Windows, numa janela nativa própria. Reescrever em linguagem nativa não cabia: este PC não tem as ferramentas, e a V1 já funcionava.
3. **Segoe UI Variable no PC, letra do sistema no iPhone.** A fonte da Apple não pode ir para o Windows.
4. **Abas na barra de título**, com o nome do app, sem divisória e com área livre para arrastar.
5. **Cofre com três portas:** senha, código longo de recuperação e, se você quiser, o app Senhas do iPhone. A terceira é a mais fraca.
6. **iPhone por conexão direta entre os seus aparelhos**, nunca aberta à internet.
7. **Modo console com foco por direção nas listas e mira livre no mapa.**

Confiança: alta nas regras da Microsoft, da Apple e do Tailscale; média em psicologia e aprendizado; baixa nas opiniões sobre "cara de IA".

## Achados

Só entra aqui afirmação que passou pela auditoria independente.

### O que uma V2 corrige (P1)
- O Raycast reescreveu tudo por vários motivos somados: ir para o Windows, base que limitava, compilação lenta e falta de especialistas (grau A) [S180] (C265). É a empresa falando de si; há usuário que achou a versão nova pior.

### Parecer Windows 11 (P2)
- Com abas como peça principal, elas ocupam a barra de título e os botões ficam à direita (grau A) [S042] (C057).
- O menu de encaixe do Windows só aparece se a janela responder do jeito certo sobre o botão maximizar (grau A) [S131] (C186).
- A cor de destaque do Windows não chega com segurança à tela web (grau B) [S133] (C188). A V2 lê a cor direto do sistema.

### Letras (P3)
- O mínimo no Windows 11 é 12 px normal e 14 px seminegrito (grau A) [S054] (C074).
- A licença da fonte San Francisco não permite usá-la em software fora dos sistemas da Apple (grau A) [S055] (C075). No iPhone, pedir a letra do sistema mostra a própria San Francisco (grau B) [S056] (C078).

### Achar e organizar (P4, P8, P9)
- Para achar arquivos próprios, as pessoas estimam navegar por pastas em 56 a 68% das vezes e buscar em 4 a 15% (grau B) [S162] (C234).
- Quando havia pastas e etiquetas, os usuários preferiram pastas (grau B) [S110] (C213).
- Memória de lugar pede tela estável e uso repetido (grau B) [S025] (C037).
- Dá para adaptar o menu à pessoa sem mover nada de lugar (grau B) [S163] (C236).
- No Dropbox, a sugestão automática precisava deixar aprovar, editar ou recusar, e só as 20% mais certas apareciam em destaque (grau A) [S113] (C214, C215).
- Segurar um arquivo sobre uma pasta para ela abrir é um gesto antigo do Mac (grau C) [S065] (C088). A V2 adaptou às abas.
- Uma meta-análise de 38 estudos achou déficit moderado de memória de trabalho em adultos com TDAH (grau B) [S164] (C237), que não aparece igual em todos os trabalhos [S164] (C238). Inferência de desenho: o app lembra por você onde parou.
- A lei de Hick não sustenta "menos opções é sempre melhor" (grau B) [S034] (C048).

### Cofre (P5)
- No código de seis dígitos, os dois lados guardam o mesmo segredo (grau A) [S080] (C108). Ele não gera chave. Por isso só abre o cofre neste PC e não substitui o código longo.
- O Cryptomator embrulha chaves aleatórias com uma chave tirada da senha, então trocar a senha não refaz os arquivos (grau A) [S174] (C251). Ele também oferece um código de recuperação independente da senha (grau A) [S081] (C109). A V2 copia as duas ideias.
- No formato age, cada arquivo tem chave própria (grau A) [S173] (C250). A V2 também.
- Passkey como único caminho é risco: quem a apaga pode perder os dados (grau C) [S077] (C104). Como porta extra, é promessa para depois.

### Consoles (P6, P7)
- No menu do PS3, a navegação move os ícones, não o cursor (grau C) [S089] (C120). A fila de lugares do modo console faz igual.
- Para mapas, a Microsoft indica um ponteiro livre pelo controle em vez de foco por direções (grau A) [S099] (C191).
- Na TV, o texto principal deve ter pelo menos 15 (grau A) [S098] (C193).

### Fluidez e peso (P10)
- A Apple recomenda molas sem balanço (grau A) [S050] (C066).
- O modo de memória baixa da tela web alivia o PC, mas o app precisa voltar ao normal sozinho (grau A) [S176] (C256). A V2 faz isso ao minimizar.
- **Medido neste PC em 27/12/2026:** 230 MB com a janela aberta e 0,9% de processador parada. A V1 usava uns 570 MB.

### Mostrar informação (P11)
- Barras são lidas com mais precisão que áreas (grau B) [S060] (C082). Vale para poucos itens. Por isso o Panorama mostra só os oito maiores.

### Riscar e anotar (P12)
- O Zotero guarda as anotações fora do PDF, no próprio banco (grau A) [S137] (C200). A V2 faz igual: o original nunca muda.
- O preço desse modelo é a anotação se perder quando o arquivo anda. A auditoria apontou isso, o defeito existia na V2 e foi corrigido e testado.

### iPhone (P13)
- O serviço atrás do Tailscale deve escutar só neste PC, senão alguém forja a identidade (grau A) [S084] (C114). A V2 ainda exige um código próprio de cada aparelho.
- Trocar "serve" por "funnel" expõe tudo à internet (grau A) [S084] (C116).
- O compartilhamento de pastas do próprio Tailscale ainda é versão de teste (grau B) [S022] (C032). Ficou de fora.

### Higgsfield (P14)
- O Muse Image 2 entrou em 16/12/2026 (grau B) [S093] (C128). Pedido curto dá resultado chapado, com cara de anúncio (grau C) [S094] (C131).
- **Usado aqui:** oito imagens por uns 2 créditos, com pedidos longos no estilo de fotografia documental. Seis viraram fundo do modo console. O ícone foi redesenhado à mão a partir de um rascunho.

### Busca e Windows (P15, P16)
- A busca de texto do SQLite pode ignorar acentos (grau A) [S102] (C144).
- Se o aviso de mudanças de pasta transborda, o conteúdo se perde e o app precisa reler tudo (grau A) [S117] (C161). A V2 relê.
- Entrar no menu novo do botão direito do Windows exige pacote com identidade e uma peça nativa (grau A) [S119] (C163). Ficou de fora.

### O que funciona sem internet

| Parte | Sem internet |
|---|---|
| Mapa, pastas, abas, espiar, riscar, busca, cofre, Panorama, modo console | Sim |
| Sugestão de onde guardar | Sim. O Jev só desempata, quando há internet |
| iPhone | Não testado sem internet |

O Jev recebe nome, pasta e um trecho curto. Nunca foto, arquivo inteiro, cofre, item oculto ou senha.

### O que muda para você
Você continua abrindo no mesmo mapa, onde parou. Ganhou abas, pastas, espiar com Espaço, riscar, cofre, modo console e iPhone. O app aprende onde você guarda as coisas, sugere, e você decide.

## O escondido, raro e novo

- No modo Xbox do Windows, só uma janela aparece por vez [S135] (C196). O modo console da V2 é uma tela só, então cabe nele. Não testado.
- O endereço que o Tailscale dá ao seu PC conta como site separado para o navegador [S150] (C220). Isso ajuda a isolar o acesso do iPhone.
- Num fórum, um usuário relatou que o Windows já devolvia o segredo da passkey, mas os navegadores não avisavam [S175] (C253). Crível, de um só relato. É o motivo de a passkey ficar para depois.

## Divergências e incertezas

- **Mapa com zoom:** a literatura é mista. Num experimento, 80% preferiram ter uma visão geral junto, mesmo quando iam mais rápido sem ela ([Hornbæk e colegas, 2002](https://doi.org/10.1145/586081.586086)). A V2 resolve com a barra de mundos e o botão "Tudo".
- **Lembrar só pela posição** piora rápido quando há muitos itens ([Jones e Dumais, 1986](https://doi.org/10.1145/5401.5405)). Por isso todo lugar mostra nome e miniaturas.
- **Tela web ou nativo:** em 2026 a Microsoft passou a defender apps nativos. A V2 responde com peso medido, não com promessa.
- **A porta do iPhone no cofre:** um vírus na sua conta do Windows poderia usá-la sem o iPhone. O app avisa na hora de ligar.
- **Excesso de escolha:** uma meta-análise achou efeito médio quase zero; outra achou efeito em certas condições [S193] (C286).
- **Fontes com cara de IA:** só opinião de designers [S143] [S142]. Nenhuma pesquisa mede isso.
- **Vibração do DualSense** pelo navegador no Windows é incerta [S188] (C279). O app tenta e segue sem ela.

Lido na fonte, mas fora da amostra auditada:

- A Nintendo contou, numa palestra no Japão, que os desenhos do menu do Switch ocupam menos de 200 KB [S127] (C173). Também encurtou as animações ao mínimo [S127] (C174).
- O navegador embutido do Windows perde o controle de videogame num modo de hospedagem específico [S003] (C006). A V2 usa outro modo.
- Quem discorda de reescrever: a Sonos lançou um app novo sem funções do antigo e teve de repor tudo [S029] (C042).
- Em app com tela web, cursor de mãozinha e piscada ao trocar de tela denunciam o truque [S180] (C267, C268).

## Não resolvido

- Se o iPhone leva o acesso ao virar ícone na Tela de Início: não testado no aparelho. É provável que não leve. O app tem um código próprio e, se falhar, pede oito números.
- Passkey do iPhone como quarta porta do cofre: precisa de teste neste PC.
- Brasil, mercado, periferia e fronteira ficaram sem fonte. O Reddit ficou fora do ar durante a varredura; ACM, Springer e Nature bloquearam a leitura.

## Fontes

As 207 fontes da varredura e as que a auditoria somou estão em `sources.jsonl`. Para acompanhar: notas do WebView2, blog do Tailscale, notas do Higgsfield e o app Files.

## Método

Modo Profunda. Dezenove arquivos de batedores em três ondas mais um caçador; 308 afirmações importadas. Conferência automática: 288 bateram com a página, 18 não bateram e 2 não puderam ser lidas. Auditoria independente de 64 afirmações, as mais importantes: 55 confirmadas, 9 corrigidas, nenhuma refutada. As outras 244 ficaram sem auditoria e só aparecem fora dos Achados. O advogado do diabo fez 23 ataques: nenhum derrubou uma decisão, 17 pediram ressalva. O crítico apontou 25 faltas; as que ficaram abertas estão em `gaps.md`. Agentes sem Brave nem Firecrawl. Nenhuma tentativa de injeção notada. AS_OF 2026-12-27. Premissas: o mapa fica; nada pago; sem administrador; as funções de outros exploradores são inspiração, não cópia.
