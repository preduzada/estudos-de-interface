# Tema escuro tirado de uma imagem

Método: k-means nas imagens de referência (retrato em tinta a óleo: vinho, vermelho, ouro, osso), depois tokens e contraste calculados por script (WCAG 2 e APCA). Copie o método e a estrutura dos tokens, não as cores.

## 3. Tokens (tema escuro, valores finais calculados)
```css
:root {
  color-scheme: dark;
  /* superficies (60%): preto-vinho quente, 3 niveis + 1 base */
  --bg-0: #120b0c;      /* janela / fundo da conversa */
  --bg-1: #1a1011;      /* painel lateral, barra superior */
  --bg-2: #241618;      /* cartoes, campo de digitacao, bolha de amigo base */
  --bg-3: #2f1d20;      /* hover, menu, tooltip */
  --bolha-lilith: #3a1a1e;  /* bolha dela: vinho */
  --bolha-amigo:  #2a2024;  /* bolha dos amigos: neutro quente */

  /* texto (30%: osso quente, nunca branco puro) */
  --text-1: #f1e7d6;    /* corpo e titulos */
  --text-2: #cdbdae;    /* metadados, hora, nome do amigo */
  --text-off: #85746b;  /* desabilitado (isento de contraste) */

  /* bordas */
  --border: #4a2e31;        /* divisoria decorativa */
  --border-strong: #98686f; /* contorno de campo e botao (>=3:1) */

  /* acentos (10%) */
  --accent: #e0493d;        /* vermelho sangue: a personagem. icones, anel, indicadores */
  --accent-hover: #ec6054;
  --accent-2: #e5bc4f;      /* ouro: destaques, titulo, selo */
  --btn-primary-bg: #7a2230;/* vinho */
  --btn-primary-fg: #f1e7d6;
  --btn-primary-border: #e0493d;
  --on-accent: #140a0a;     /* texto sobre --accent ou --accent-2 */

  /* estados (sempre com icone/forma, nao so cor) */
  --ok: #8fb583;      /* verde-musgo, sem neon */
  --warn: #e8923a;    /* ambar queimado */
  --err: #ff8a7a;     /* coral claro, distinto do vermelho da marca */
  --speaking: #f0c75a;/* "falando agora": anel dourado pulsando no avatar */
  --focus: #f6dc8c;   /* anel de foco 2px + offset 2px */

  /* forma e textura */
  --radius: 10px;
  --shadow: 0 1px 0 #00000066, 0 8px 24px -12px #000000cc;
}
```
Textura opcional: ruido granulado SVG a 4-6% sobre --bg-0 (lembra carvao/papel), nao gradiente.

## 4. Regra 60-30-10
- 60% superficies: --bg-0/1/2 (preto-vinho). 
- 30% texto e estrutura: --text-1/2, bordas, bolhas, rosto dela (as cores fortes vem das fotos dos avatares e do icone, o que ja dispensa decoracao).
- 10% acento: vermelho (--accent) so em marca, anel, botao primario (borda) e indicadores; ouro (--accent-2) so em 1 destaque por tela (titulo, "falando", selo). Nunca os dois grandes juntos.
- Proibido: gradiente roxo/azul, neon, glassmorphism, brilho em tudo, emoji decorativo. Evita cara de IA: contraste sobrio, cantos 8-10px, uma cor de destaque por area.

## 5. Tabela de contraste (calculada; tema escuro)
Alvos: texto corpo >= 4.5:1 (meta 7:1) e Lc >= 75; secundario >= 4.5:1 (script ainda exige Lc >= 60); nao-texto e foco >= 3:1. Coluna "alvo" = razao WCAG minima do par.

| par (texto/fg sobre fundo) | fg | bg | WCAG | APCA Lc | alvo | ok |
|---|---|---|---|---|---|---|
| text-1 / bg-0 | #f1e7d6 | #120b0c | 15.89:1 | 93 | 7 (texto) | sim |
| text-2 / bg-0 | #cdbdae | #120b0c | 10.65:1 | 68 | 4.5 (texto) | sim |
| text-off / bg-0 | #85746b | #120b0c | 4.36:1 | 30 | n/a (inativo) (texto) | sim |
| text-1 / bg-1 | #f1e7d6 | #1a1011 | 15.22:1 | 92 | 7 (texto) | sim |
| text-2 / bg-1 | #cdbdae | #1a1011 | 10.20:1 | 68 | 4.5 (texto) | sim |
| text-off / bg-1 | #85746b | #1a1011 | 4.18:1 | 30 | n/a (inativo) (texto) | sim |
| text-1 / bg-2 | #f1e7d6 | #241618 | 14.25:1 | 92 | 7 (texto) | sim |
| text-2 / bg-2 | #cdbdae | #241618 | 9.55:1 | 67 | 4.5 (texto) | sim |
| text-off / bg-2 | #85746b | #241618 | 3.91:1 | 29 | n/a (inativo) (texto) | sim |
| text-1 / bg-3 | #f1e7d6 | #2f1d20 | 13.01:1 | 90 | 7 (texto) | sim |
| text-2 / bg-3 | #cdbdae | #2f1d20 | 8.72:1 | 66 | 4.5 (texto) | sim |
| text-off / bg-3 | #85746b | #2f1d20 | 3.57:1 | 28 | n/a (inativo) (texto) | sim |
| accent-2 / bg-0 | #e5bc4f | #120b0c | 10.79:1 | 69 | 4.5 (texto/icone) | sim |
| accent / bg-0 | #e0493d | #120b0c | 4.81:1 | 35 | 3 (nao-texto) | sim |
| err / bg-0 | #ff8a7a | #120b0c | 8.50:1 | 57 | 4.5 (texto/icone) | sim |
| ok / bg-0 | #8fb583 | #120b0c | 8.44:1 | 56 | 4.5 (texto/icone) | sim |
| warn / bg-0 | #e8923a | #120b0c | 7.97:1 | 54 | 4.5 (texto/icone) | sim |
| speak / bg-0 | #f0c75a | #120b0c | 12.07:1 | 75 | 3 (nao-texto) | sim |
| focus / bg-0 | #f6dc8c | #120b0c | 14.40:1 | 86 | 3 (nao-texto) | sim |
| border-strong / bg-0 | #98686f | #120b0c | 4.21:1 | 29 | 3 (nao-texto) | sim |
| accent-2 / bg-1 | #e5bc4f | #1a1011 | 10.33:1 | 69 | 4.5 (texto/icone) | sim |
| accent / bg-1 | #e0493d | #1a1011 | 4.61:1 | 34 | 3 (nao-texto) | sim |
| err / bg-1 | #ff8a7a | #1a1011 | 8.14:1 | 57 | 4.5 (texto/icone) | sim |
| ok / bg-1 | #8fb583 | #1a1011 | 8.09:1 | 56 | 4.5 (texto/icone) | sim |
| warn / bg-1 | #e8923a | #1a1011 | 7.64:1 | 54 | 4.5 (texto/icone) | sim |
| speak / bg-1 | #f0c75a | #1a1011 | 11.56:1 | 75 | 3 (nao-texto) | sim |
| focus / bg-1 | #f6dc8c | #1a1011 | 13.79:1 | 86 | 3 (nao-texto) | sim |
| border-strong / bg-1 | #98686f | #1a1011 | 4.04:1 | 29 | 3 (nao-texto) | sim |
| accent-2 / bg-2 | #e5bc4f | #241618 | 9.67:1 | 68 | 4.5 (texto/icone) | sim |
| accent / bg-2 | #e0493d | #241618 | 4.31:1 | 34 | 3 (nao-texto) | sim |
| err / bg-2 | #ff8a7a | #241618 | 7.62:1 | 56 | 4.5 (texto/icone) | sim |
| ok / bg-2 | #8fb583 | #241618 | 7.57:1 | 55 | 4.5 (texto/icone) | sim |
| warn / bg-2 | #e8923a | #241618 | 7.15:1 | 53 | 4.5 (texto/icone) | sim |
| speak / bg-2 | #f0c75a | #241618 | 10.82:1 | 74 | 3 (nao-texto) | sim |
| focus / bg-2 | #f6dc8c | #241618 | 12.91:1 | 85 | 3 (nao-texto) | sim |
| border-strong / bg-2 | #98686f | #241618 | 3.78:1 | 28 | 3 (nao-texto) | sim |
| text-1 / bolha-lilith | #f1e7d6 | #3a1a1e | 12.73:1 | 90 | 7 (texto) | sim |
| text-1 / bolha-amigo | #f1e7d6 | #2a2024 | 12.88:1 | 90 | 7 (texto) | sim |
| text-2 / bolha-lilith | #cdbdae | #3a1a1e | 8.53:1 | 66 | 4.5 (texto) | sim |
| text-2 / bolha-amigo | #cdbdae | #2a2024 | 8.63:1 | 66 | 4.5 (texto) | sim |
| on-accent / accent | #140a0a | #e0493d | 4.82:1 | 37 | 4.5 (texto) | sim |
| on-accent / accent-hover | #140a0a | #ec6054 | 5.91:1 | 44 | 4.5 (texto) | sim |
| on-accent2 / accent-2 | #140a0a | #e5bc4f | 10.80:1 | 70 | 4.5 (texto) | sim |
| accent / bolha-lilith | #e0493d | #3a1a1e | 3.85:1 | 32 | 3 (nao-texto) | sim |
| speak / bg-2 | #f0c75a | #241618 | 10.82:1 | 74 | 3 (nao-texto) | sim |
| focus / bolha-lilith | #f6dc8c | #3a1a1e | 11.54:1 | 84 | 3 (nao-texto) | sim |

Botao primario (fundo vinho #7a2230, texto osso, borda --accent):
| par | fg | bg | WCAG | APCA Lc | alvo |
|---|---|---|---|---|---|
| texto / botao vinho | #f1e7d6 | #7a2230 | 8.17:1 | 82 | 7 ok |
| borda accent / bg-1 | #e0493d | #1a1011 | 4.61:1 | 34 | 3 ok |

Resultado: 0 falhas nos pares testados. Observacoes honestas:
- text-1 chega a 13 a 16:1 e Lc 90 a 93 (acima do alvo 7:1 e Lc 75), mesmo sobre bolhas.
- text-2 fica em 8,5 a 10,7:1 e Lc 66 a 68: passa WCAG com folga, mas APCA abaixo de 75; use so em metadados >= 13 px peso 500, nunca em frase de corpo.
- --accent como TEXTO fica em Lc ~35: nao use vermelho para texto. Texto de destaque = --accent-2 (ouro, 10,8:1, Lc 69, usar em >= 16 px ou 600).
- Primeira versao falhou em 10 pares (text-2 Lc baixo, border-strong 2.9:1, texto escuro no vermelho 4.48:1); ajustei text-2, border-strong, accent e o botao.
- --text-off e inativo: WCAG isenta, e fica entre 3,6 e 4,4:1.

## 6. Versao clara (opcional)
```css
:root[data-theme="light"] {
  --bg-0:#f6efe4; --bg-1:#fbf6ee; --bg-2:#ece2d3;
  --text-1:#241517; --text-2:#5c4a46;
  --accent:#a3231f; --accent-2:#7a5a00; --border-strong:#8a6d68; --focus:#7a1f2b;
  --ok:#3f6b3a; --warn:#8a4b00; --err:#a3231f; --on-accent:#fbf6ee;
}
```
Contraste claro (calculado):
| par | fg | bg | WCAG | APCA Lc | alvo |
|---|---|---|---|---|---|
| text-1 / bg-0 | #241517 | #f6efe4 | 15.39:1 | 95 | 7 |
| text-1 / bg-1 | #241517 | #fbf6ee | 16.34:1 | 99 | 7 |
| text-1 / bg-2 | #241517 | #ece2d3 | 13.72:1 | 88 | 7 |
| text-2 / bg-0 | #5c4a46 | #f6efe4 | 7.29:1 | 80 | 4.5 |
| text-2 / bg-2 | #5c4a46 | #ece2d3 | 6.49:1 | 72 | 4.5 |
| accent / bg-0 | #a3231f | #f6efe4 | 6.53:1 | 75 | 4.5 |
| accent-2 / bg-0 | #7a5a00 | #f6efe4 | 5.59:1 | 72 | 4.5 |
| border-strong / bg-0 | #8a6d68 | #f6efe4 | 4.11:1 | 64 | 3 |
| focus / bg-0 | #7a1f2b | #f6efe4 | 8.93:1 | 84 | 3 |
| ok / bg-0 | #3f6b3a | #f6efe4 | 5.45:1 | 72 | 4.5 |
| warn / bg-0 | #8a4b00 | #f6efe4 | 5.96:1 | 74 | 4.5 |
| err / bg-0 | #a3231f | #f6efe4 | 6.53:1 | 75 | 4.5 |
| on-accent / accent | #fbf6ee | #a3231f | 6.93:1 | 84 | 4.5 |

Passa tudo (texto 1 em 13,7 a 16,3:1; texto 2 em 6,5 a 7,3:1).

Vale a pena? Nao agora. O app e usado durante partida, em quarto/PC gamer, tela ao lado do jogo: tema escuro reduz brilho e combina com as referencias (fundos quase pretos). Clara dobra a superficie de teste e foge da identidade gotica. Entregar so se o dono pedir; os tokens acima bastam para ligar com data-theme e prefers-color-scheme sem retrabalho. Dica de custo zero: a estrutura de tokens ja permite.

## 7. Justificativa resumida
- Fundo preto-vinho vem dos fundos das referencias (#191213, #3d2623, #582f37); nunca preto puro (#000) nem cinza azulado.
- Osso quente (#f1e7d6) vem de #e5d5b2/#eae2dd das pele-marfim; evita branco puro que estoura no escuro.
- Vermelho #e0493d: carmim do cabelo/labios clareado ate >=4,3:1 sobre qualquer superficie, para ser usado como anel/icone.
- Ouro #e5bc4f: faixa amarela do icone; "falando agora" usa ouro mais claro (#f0c75a), ja que o rosto dela e o ouro.
- Verde-musgo (#8fb583) vem do toque verde-agua dos olhos, dessaturado para nao virar neon; erro em coral claro para nao se confundir com a marca vermelha.
- Foco em ouro claro (#f6dc8c): 13 a 14:1, visivel sobre bolhas e botoes; 2px + offset.
