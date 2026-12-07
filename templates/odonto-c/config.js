// Tudo o que muda de um cliente para outro fica aqui. O index.html é montado a partir deste arquivo.
// Texto entre colchetes, como [NOME DA CLÍNICA], é placeholder: troque pelo dado real.
// Campos com { clinica: '...', profissional: '...' } mudam sozinhos conforme o "tipo".
window.SITE_CONFIG = {
  // "clinica": nome da clínica em destaque, textos no plural.
  // "profissional": nome do dentista em destaque, com especialidade e CRO, textos no singular.
  tipo: 'profissional',

  nome: '[NOME DA CLÍNICA]',
  profissional: {
    nome: '[NOME DO PROFISSIONAL]',
    especialidade: '[ESPECIALIDADE]',
    cro: 'CRO-[UF] [NÚMERO]'
  },
  // Obrigatório pelo CFO: aparece no rodapé e no cartão da seção Sobre.
  responsavelTecnico: {
    nome: '[NOME DO RESPONSÁVEL TÉCNICO]',
    cro: 'CRO-[UF] [NÚMERO]'
  },

  cidade: '[CIDADE]',
  endereco: '[ENDEREÇO COMPLETO]',
  // Opcional: link de incorporação do Google Maps. Vazio: o mapa sai do endereço acima.
  mapa: '',
  telefone: '[TELEFONE]',
  // Só números, com 55 e DDD. Ex.: 5511999999999
  whatsapp: '55[DDD+NUMERO]',
  // Sem e-mail neste modelo: o contato é pelo WhatsApp.
  email: '',
  redes: {
    instagram: '', // ex.: https://instagram.com/perfil
    facebook: '' // ex.: https://facebook.com/pagina
  },

  // Horários de atendimento (fuso America/Sao_Paulo). Usados no selo "Aberto agora" e no contato.
  // Cada dia é uma lista de faixas ["início", "fim"]. Dia sem faixas = fechado.
  horarios: {
    seg: [['08:00', '18:00']],
    ter: [['08:00', '18:00']],
    qua: [['08:00', '18:00']],
    qui: [['08:00', '18:00']],
    sex: [['08:00', '18:00']],
    sab: [['08:00', '12:00']],
    dom: []
  },

  cores: {
    // A cor da marca. Todas as outras (marinho, azul claro, fundos) saem dela.
    primaria: '#1f5aa6'
  },

  // Imagens em assets/ com nomes fixos: troque só os arquivos. Imagem que não existe vira [FOTO].
  imagens: {
    logo: '', // vazio: mostra um dente desenhado e o nome
    hero: 'assets/hero.jpg',
    // Foto do topo usada quando não houver foto do cliente: o topo nunca fica sem foto.
    // Foto: Unsplash (licença livre para uso comercial).
    // ?v=3: troque o número quando trocar a foto, para o navegador não mostrar a antiga.
    heroPadrao: 'assets/hero.jpg?v=1',
    sobre: 'assets/sobre.jpg',
    espaco: ['assets/espaco-1.jpg', 'assets/espaco-2.jpg', 'assets/espaco-3.jpg', 'assets/espaco-4.jpg', 'assets/espaco-5.jpg'],
    compartilhar: 'assets/compartilhar.jpg', // [IMAGEM DE COMPARTILHAMENTO], 1200 × 630
    favicon: 'assets/favicon.svg'
  },

  // Ligue ou desligue seções. Sem fotos do espaço, deixe espaco: false.
  secoes: {
    sobre: true,
    tratamentos: true,
    espaco: true,
    depoimentos: true,
    faq: true,
    contato: true
  },

  // Textos dos botões (dá para testar versões diferentes aqui).
  botoes: {
    agendar: 'Agendar avaliação',
    verTratamentos: 'Ver tratamentos',
    enviar: 'Agendar avaliação pelo WhatsApp'
  },

  mensagemWhatsApp: 'Olá, vim pelo site e gostaria de agendar uma avaliação.',

  textos: {
    // *palavra* fica em destaque (cor clara) no título; | quebra a linha.
    heroTitulo: {
      clinica: 'Seu sorriso|em *boas mãos*',
      profissional: 'Cuidado próximo|para o seu *sorriso*'
    },
    heroTexto: {
      clinica: 'Atendimento odontológico em {cidade}, com calma e cada etapa explicada.',
      profissional: 'Atendimento odontológico em {cidade}, com calma e cada etapa explicada.'
    },
    sobreTitulo: {
      clinica: 'Seu sorriso, *nossa prioridade*',
      profissional: 'Um cuidado *próximo* e atento'
    },
    sobreTexto: {
      clinica: 'Na {nome}, cada atendimento começa com uma conversa. Nossa equipe escuta o que você precisa, apresenta as opções com clareza e acompanha você em todas as etapas do tratamento.',
      profissional: 'Gosto de atender com tempo. Antes de qualquer procedimento, ouço o que você sente, explico as opções com calma e acompanho você em cada etapa, do primeiro dia ao retorno.'
    },
    diferenciais: [
      { icone: 'coracao', titulo: 'Acolhimento', texto: { clinica: 'Escutamos você antes de qualquer procedimento', profissional: 'Escuto você antes de qualquer procedimento' } },
      { icone: 'conversa', titulo: 'Clareza', texto: 'Plano e etapas explicados sem pressa' },
      { icone: 'escudo', titulo: 'Biossegurança', texto: 'Materiais esterilizados e ambiente higienizado' }
    ],
    tratamentosTitulo: 'Cuidado completo para cada *sorriso*',
    tratamentosTexto: {
      clinica: 'Da prevenção aos tratamentos especializados. O plano de cada paciente é definido na avaliação.',
      profissional: 'Da prevenção aos tratamentos especializados. Defino o plano de cada paciente na avaliação.'
    },
    espacoTitulo: {
      clinica: 'Um espaço pensado para o seu *conforto*',
      profissional: 'Um consultório pensado para o seu *conforto*'
    },
    espacoTexto: 'Ambiente tranquilo, limpo e preparado para receber você e sua família.',
    depoimentosTitulo: 'Quem já passou por *aqui*',
    depoimentosTexto: 'O que os pacientes contam sobre o atendimento.',
    faqTitulo: 'Perguntas *frequentes*',
    faqTexto: { clinica: 'Ainda com dúvida? Fale pelo WhatsApp e respondemos com calma.', profissional: 'Ainda com dúvida? Fale comigo pelo WhatsApp.' },
    contatoTitulo: 'Agende sua *avaliação*',
    contatoTexto: 'Preencha o que quiser e a mensagem já sai pronta no WhatsApp. Se preferir, é só tocar no botão.',
    aviso: 'Este site tem caráter informativo e não substitui a consulta com o cirurgião-dentista.'
  },

  // Tratamentos (6 cartões). Ícones: avaliacao, limpeza, clareamento, ortodontia, implante, infantil, dente.
  // [CONFIRMAR COM O CLIENTE] quais tratamentos são oferecidos. Sem preço e sem prometer resultado.
  tratamentos: [
    { icone: 'avaliacao', nome: 'Avaliação e prevenção', texto: 'Consulta completa e orientação para cuidar da saúde bucal. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'limpeza', nome: 'Limpeza', texto: 'Remoção de placa e tártaro com orientação de higiene. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'clareamento', nome: 'Clareamento', texto: 'Indicado após avaliação e acompanhado de perto. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'ortodontia', nome: 'Ortodontia', texto: 'Aparelhos e alinhadores para a posição dos dentes. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'implante', nome: 'Implantes', texto: 'Reposição de dentes perdidos, planejada caso a caso. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'infantil', nome: 'Odontopediatria', texto: 'Atendimento para crianças com paciência e cuidado. [CONFIRMAR COM O CLIENTE]' }
  ],

  // EXEMPLOS FICTÍCIOS: servem só para a prévia mostrar como a seção fica.
  // Antes de publicar, troque por depoimentos reais com autorização POR ESCRITO
  // de cada paciente (regra do CFO). Sem autorização, deixe secoes.depoimentos: false.
  // nota: estrelas de 1 a 5. info: opcional, aparece embaixo do nome.
  depoimentos: [
    { texto: 'Cheguei com medo de dentista e saí tranquila. Explicaram cada etapa antes de começar e respeitaram o meu tempo.', nome: 'Mariana S.', info: 'Avaliação', nota: 5 },
    { texto: 'Ambiente limpo e atendimento no horário marcado. Gostei de entender o plano do tratamento antes de decidir.', nome: 'Ricardo A.', info: 'Limpeza', nota: 5 },
    { texto: 'Levei meu filho de 6 anos pela primeira vez. Tiveram paciência com ele do começo ao fim.', nome: 'Fernanda L.', info: 'Odontopediatria', nota: 5 },
    { texto: 'Fiz a avaliação para o aparelho e tiraram todas as minhas dúvidas, sem pressa e sem pressão para fechar nada.', nome: 'Carlos M.', info: 'Ortodontia', nota: 5 },
    { texto: 'Marcar pelo WhatsApp foi simples. No consultório, tudo explicado com calma, inclusive os cuidados em casa.', nome: 'Juliana P.', info: 'Clareamento', nota: 5 },
    { texto: 'Me senti ouvido desde a primeira conversa. No retorno, a mesma atenção da primeira consulta.', nome: 'Paulo R.', info: 'Limpeza', nota: 5 }
  ],

  // Mínimo de 4 perguntas, com respostas concretas. {endereco}, {cidade} e {horario} são preenchidos sozinhos.
  // Na prévia, pergunta com dado faltando ou com [PLACEHOLDER] não aparece.
  faq: [
    { pergunta: { clinica: 'Como agendo uma consulta?', profissional: 'Como agendo uma consulta?' }, resposta: { clinica: 'Pelo WhatsApp: toque em “Agendar avaliação” ou preencha o formulário no fim da página. A mensagem já sai pronta e respondemos com os horários livres.', profissional: 'Pelo WhatsApp: toque em “Agendar avaliação” ou preencha o formulário no fim da página. A mensagem já sai pronta e eu respondo com os horários livres.' } },
    { pergunta: { clinica: 'Onde fica a clínica?', profissional: 'Onde fica o consultório?' }, resposta: 'Na {endereco}, em {cidade}. O mapa no fim da página mostra a localização.' },
    { pergunta: 'Qual é o horário de atendimento?', resposta: { clinica: 'Atendemos de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e ela é respondida no próximo atendimento.', profissional: 'Atendo de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e eu respondo no próximo atendimento.' } },
    { pergunta: 'Como funciona a primeira consulta?', resposta: { clinica: 'Conversamos sobre o que você sente, fazemos o exame clínico e explicamos as opções de tratamento antes de começar qualquer procedimento. [CONFIRMAR COM O CLIENTE]', profissional: 'Converso com você sobre o que sente, faço o exame clínico e explico as opções de tratamento antes de começar qualquer procedimento. [CONFIRMAR COM O CLIENTE]' } },
    { pergunta: { clinica: 'Vocês atendem crianças?', profissional: 'Você atende crianças?' }, resposta: 'Sim. A primeira visita é indicada quando nascem os primeiros dentes, e o atendimento é adaptado para cada idade. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês atendem urgências?', profissional: 'Você atende urgências?' }, resposta: { clinica: 'Em caso de dor, fale pelo WhatsApp e informamos o primeiro horário disponível no mesmo dia, quando houver. [CONFIRMAR COM O CLIENTE]', profissional: 'Em caso de dor, fale comigo pelo WhatsApp e informo o primeiro horário disponível no mesmo dia, quando houver. [CONFIRMAR COM O CLIENTE]' } },
    { pergunta: 'Quais são as formas de pagamento?', resposta: '[FORMAS DE PAGAMENTO]. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês aceitam convênio?', profissional: 'Você aceita convênio?' }, resposta: '[CONVÊNIOS ACEITOS]. [CONFIRMAR COM O CLIENTE]' }
  ],

  // Endereço público do site (para o Open Graph e o JSON-LD). Ex.: https://www.clinica.com.br/
  url: '',

  // true: esconde as marcas [CONFIRMAR COM O CLIENTE] dos textos (usado na prévia).
  esconderMarcas: false
};
