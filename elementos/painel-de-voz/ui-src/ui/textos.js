// Todos os textos da tela, na voz da S✰phia (persona.md). Conferidos com o humanizar-pt.
export const NOME = 'S✰phia';

// Ctrl+Alt+M faz as duas coisas; a dica é uma só para o botão nos dois modos
const DICA_MAO = 'Levanta a mão e, quando eu te der a palavra, liga o microfone (Ctrl+Alt+M ou segure o botão)';

export const T = {
  // estado no título
  estado: {
    pronta: 'Pronta',
    gerando: 'Gravando a voz',
    tocando: 'Falando',
    OCIOSO: 'Pronta',
    APRESENTANDO: 'Explicando',
    MAO_LEVANTADA: 'Já vi sua mão',
    DANDO_PALAVRA: 'Sua vez',
    OUVINDO: 'Sua vez',
    RESPONDENDO: 'Respondendo',
    CHECANDO: 'Conferindo',
    RETOMANDO: 'Voltando pra aula',
    PAUSADO: 'Pausada',
    CANCELADO: 'Esperando você',
  },
  legendaVazia: 'Quando o Claude responder, eu leio aqui. Ctrl+Alt+O toca, Ctrl+Alt+S para.',

  // barra
  tocar: 'Tocar', parar: 'Parar', repetir: 'Repetir',
  pausar: 'Pausar', continuar: 'Continuar',
  mao: 'Levantar a mão', maoAtiva: 'Mão levantada',
  ptt: 'Segure pra falar', pttSolte: 'Solte quando terminar',
  escrever: 'Escrever', cancelar: 'Cancelar',
  aulas: 'Aulas', ajustes: 'Ajustes',
  dicaPausar: 'Para na hora (Ctrl+Alt+P)',
  dicaReiniciar: 'Volta pro começo da aula',
  dicaMao: DICA_MAO,
  dicaPtt: DICA_MAO,
  dicaEscrever: 'Pergunta por escrito (Ctrl+Alt+E)',
  dicaCancelar: 'Sair da aula (Ctrl+Alt+X)',

  // caixa de escrever
  caixaRotulo: 'Sua dúvida',
  caixaDica: 'Escreve aqui. Enter manda, Shift+Enter pula linha.',
  enviar: 'Enviar', fechar: 'Fechar',

  // cancelar
  cancelarPergunta: 'Tranquilo. Apago ou guardo pra depois?',
  guardarDepois: 'Guardar pra depois', apagar: 'Apagar', voltarAula: 'Voltar pra aula',
  guardei: 'Guardei. Tá lá em Aulas quando você quiser.',
  apaguei: 'Apaguei essa aula.',
  terminou: 'Fechou a aula! Dá uma revisada amanhã e de novo daqui a uma semana, que fixa.',

  // aula nova e preparo
  aulaNova: (t) => `Chegou aula nova: ${t}. Bora agora?`,
  comecar: 'Começar', depois: 'Depois',
  preparando: (f, t) => `Gravando a aula: cena ${f} de ${t}`,
  preparoFalhou: 'Não consegui gravar essa aula agora. Tenta de novo daqui a pouco?',

  // fila
  filaTitulo: 'Aulas guardadas',
  filaVazia: 'Nada guardado ainda. Quando você cancelar uma aula e escolher guardar, ela aparece aqui.',
  filaEstado: { nova: 'Nova', guardada: 'Parou no meio', vista: 'Já vista' },
  filaAbrir: { nova: 'Começar', guardada: 'Continuar', vista: 'Rever' },
  filaApagar: 'Apagar', filaApagarCerteza: 'Apagar mesmo?',
  filaCarregando: 'Procurando as aulas…',
  filaErro: 'Não consegui ler a lista de aulas.',

  // marcador do ponto da aula
  paramosAqui: 'Paramos aqui',

  // conversa
  liveCaiu: 'A voz caiu do meu lado. Me escreve que eu respondo.',
  micNegado: 'Não consegui abrir o microfone. Me escreve?',
  conversaFalhou: 'Deu ruim pra responder agora. Quer tentar de novo ou seguir a aula?',
  anotei: 'Anotei essa dúvida e mandei pro Claude ver com você depois.',
  ficouClaro: 'Ficou claro?',
  entendi: 'Entendi', explicaDeNovo: 'Explica de novo',
  respostaEntendi: 'entendi', respostaNaoEntendi: 'não entendi, explica de novo',
  respostaDuranteAula: 'O Claude respondeu. Deixei a fala no histórico pra depois da aula.',

  // visuais (cartão antigo, agora no balão)
  visualPronto: (t) => `Fiz um visual: ${t}. Quer ver?`,
  ver: 'Ver',

  // erros gerais
  audioFalhou: 'Não consegui tocar esse áudio.',

  // ajustes
  ajVoz: 'Voz', ajMotor: 'Motor', ajJeito: 'Jeito de falar', ajSozinho: 'Tocar sozinho quando chegar resposta',
  ajLetra: 'Letra da legenda', ajSons: 'Sons da interface', ajCrt: 'Tela antiga no palco (linhas de CRT)',
  ajSessoes: 'Sessões', ajFalas: 'Últimas falas', ajVisuais: 'Visuais',
  semSessao: 'Nenhuma sessão ainda.', semFala: 'Nenhuma fala ainda.', semVisual: 'Nenhum visual ainda.',
  vozLigada: 'voz ligada', modoNormal: 'modo normal', ligar: 'Ligar', desligar: 'Desligar',
  motores: {
    auto: 'Automático: expressiva enquanto tiver cota, depois rápida',
    expressiva: 'Expressiva (Gemini TTS, ri e suspira, ~20 por dia grátis)',
    rapida: 'Rápida (Gemini Live, sem limite, sem expressões)',
    edge: 'Reserva (Microsoft Thalita, sem cota)',
  },
  nomeMotor: { expressiva: 'Expressiva', rapida: 'Rápida', edge: 'Reserva', cache: 'Guardada', auto: 'Automático' },
  cota: (r, t) => `expressiva ${r}/${t} hoje`,
};
