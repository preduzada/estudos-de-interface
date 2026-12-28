# Escrita na interface e revisão de telas

Regras e defeitos encontrados revisando protótipos reais em 360, 390, 768, 1024, 1280, 1440 e 1920 px (outubro de 2026).

## Escrita
- Ordem direta, frases de até 20 palavras, palavras comuns, o mais importante primeiro (GOV.UK).
- Conciso, escaneável e objetivo: +58%, +47% e +27% de usabilidade; juntos, +124% (NN/g, Morkes e Nielsen).
- Título diz o que há na seção. Título "esperto" falha para quem só lê títulos.
- Botão: verbo + objeto, até 3 palavras, uma linha, mesmo verbo para a mesma ação. Um primário por área (Atlassian, Polaris).
- Link diz o destino, nunca "ver mais".
- O mesmo nome para a mesma coisa, sempre (Mailchimp).
- Não explique o técnico ao usuário ("só carrega quando você tocar").
- Número de exemplo leva a marca "exemplo". Número sem prova não entra.

## Defeitos que mais aparecem
1. A mesma ação repetida três vezes na primeira tela: topo, destaque e barra fixa.
2. Botão principal com estilos diferentes em telas diferentes.
3. Ação principal abaixo da dobra em 360×740.
4. Um único ponto de quebra por JavaScript: entre 768 e 1079 px sobra o layout de celular esticado. Use media queries: celular <640, tablet 640–1023, desktop ≥1024, largo ≥1440.
5. Menu ou painel aberto com a página rolando por trás.
6. Carrossel com seta que não desativa no fim e passo diferente da largura do cartão.
7. Número desalinhado da primeira linha do texto: use `align-items: baseline`.
8. Palavra órfã no título: `text-wrap: balance`.
9. Botão que quebra em duas linhas.
10. Seções com espaçamentos sem regra. Escala única entre seções: 64 / 88 / 120 px; dentro dos blocos: 8 / 16 / 24 / 32 / 48.
11. Cor solta em hex pelo código. Tudo em variável.
12. Fio divisório claro demais usado como borda de campo, que precisa de 3:1.
13. Falta de foco visível para teclado: contorno de 3 px com 2 px de distância.
14. Imagem sem `width` e `height`: a página pula ao carregar.
15. Fontes carregadas com pesos que ninguém usa.

## Animação que ficou
- Botão: 150 ms ease-out; ao apertar, `scale(.98)`.
- Aviso de "copiado": aparece em 150 ms, some depois de 3 s.
- Acordeão 200 ms; painel lateral 250 ms, da direita no desktop e de baixo no celular; menu 200 ms.
- Nada de fade em toda seção ao rolar. `prefers-reduced-motion` desliga tudo, menos mudança de estado.
