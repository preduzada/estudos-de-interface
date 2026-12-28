# Painel de execução de cozinha para TDAH (AS_OF 2026-11-05)

## Resposta em 60 segundos
Tela de execução para notebook: uma etapa grande (Agora), esperas com contagem e barra sempre à vista, poucas próximas etapas, o resto recolhido. Ordem automática: entre as etapas que podem começar, primeiro a que libera a maior espera passiva, respeitando dependência e equipamento único. Confiança média: há pouca evidência medida; a maior parte é prática de produto e opinião.

## Achados
- **Desfazer precisa existir e ser visível.** Square KDS dá 3 s e depois Recall; Toast oferece duplo toque como proteção. Grau A (documentação do produto), acessado em 05/11/2026.
- **Alvo de toque:** WCAG 2.2 pede 24 px e, no nível melhorado, 44 px, em pixels CSS. É piso para web comum, não para cozinha. Grau A. Com luva, guias industriais citam 12 a 20 mm. Grau C.
- **Leitura à distância:** cerca de 20 arcmin por caractere, ou 5,8 mm por metro. Grau C, rebaixado: calculadora de fornecedor, sem norma primária achada. Dá cerca de 32 px a 1 m e 48 px a 1,5 m numa tela de 15,6" (cálculo próprio).
- **Percepção de tempo:** Zheng et al., J Atten Disord 26(2):267-281, mostra déficit em crianças e adolescentes (2.869 participantes). Em adultos a evidência parece mista. Grau B.
- **Planejar quando e onde ajuda a começar:** d=0,65 em Gollwitzer e Sheeran 2006; meta-análise de 2025 achou d=0,36 geral e 0,27 em comportamento. Grau B. Nenhum estudo testou app nem TDAH.
- **Ordem na cozinha:** regra prática de longos primeiro, depois equipamento, faca nos vãos. Grau C. Dinner DAG modela a pessoa como recurso de capacidade 1 e a espera como tarefa sem esse recurso. Grau B.
- **Teoria:** LPT não sustenta a escolha, pois vale para várias máquinas. A base mais próxima é a regra de Jackson, maior tempo de entrega primeiro (inferência). Tarefas acopladas são NP-difíceis, então heurística é o certo.
- **Segurança:** FSIS: aves, peixe, moída e miúdos em 2 dias; outros cortes de boi e porco em 3 a 5; descongelado no micro-ondas cozinha logo e só recongela depois de cozido. Grau B, oficial dos EUA.

## Divergências e riscos
- Recolher o resto ajuda o foco, mas o que some da vista tende a ser esquecido com TDAH (CHADD). Por isso timers ficam sempre visíveis, com aviso antes do fim.
- Espera mais longa primeiro ignora prazo e forno compartilhado. A implementação trata dependência e equipamento, não prazo de perecível.
- Contagem regressiva contra progressiva, vários timers e retomada depois de interrupção: sem estudo achado.

## Lacunas
Reddit bloqueado (403) e SearXNG fora do ar; poucos relatos reais de 2025-2026. Nada sobre meez, Jolt, Apicbase, Tulip. Sem dado medido de alvo com mão suja. Algoritmo não comparado ao ótimo nem validado em lote real.

## Fontes para acompanhar
squareup.com/help (KDS), doc.toasttab.com, w3.org/WAI/WCAG22, w3.org/TR/coga-usable, fsis.usda.gov, github.com/KanadeK/dinner-dag, prepdeckr.com/blog, chadd.org.

## Método
Modo Padrão, sozinha. 3 batedores Sonnet e 1 auditor independente. Sem Firecrawl; Brave 1 chamada. Aplicado no painel outro app.
