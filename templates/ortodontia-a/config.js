// Tudo o que muda de um cliente para outro fica aqui. O index.html é montado a partir deste arquivo.
// Texto entre colchetes, como [NOME DA CLÍNICA], é placeholder: troque pelo dado real.
// Campos com { clinica: '...', profissional: '...' } mudam sozinhos conforme o "tipo".
window.SITE_CONFIG = {
  // "clinica": nome da clínica em destaque, textos no plural.
  // "profissional": nome do ortodontista em destaque, com especialidade e CRO, textos no singular.
  tipo: 'clinica',

  // Área do site: nomes que aparecem na marca, no rodapé e no título da página.
  area: { rotulo: 'Ortodontia', clinica: 'Clínica de ortodontia', icone: 'ortodontia', ld: ['Dentist', 'MedicalClinic'], resp: 'Responsável técnico', fotoAlt: 'Modelos de arcada dentária com e sem aparelho ortodôntico' },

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

  mensagemWhatsApp: 'Olá, vim pelo site e gostaria de agendar uma avaliação ortodôntica.',

  textos: {
    // *palavra* fica em destaque (cor clara) no título; | quebra a linha.
    heroTitulo: 'Seu sorriso|no *lugar certo*',
    heroTexto: 'Aparelhos e alinhadores em {cidade}, com o plano explicado do começo ao fim.',
    sobreTitulo: 'Ortodontia com *acompanhamento* de perto',
    sobreTexto: {
      clinica: 'Na {nome}, o tratamento começa com uma avaliação completa e uma conversa sobre o que você espera. Antes de decidir, você entende cada fase, o tempo estimado e os cuidados em casa.',
      profissional: 'O tratamento começa com uma avaliação completa e uma conversa sobre o que você espera. Antes de decidir, explico cada fase, o tempo estimado e os cuidados em casa.'
    },
    diferenciais: [
      { icone: 'avaliacao', titulo: 'Planejamento', texto: 'Plano e prazos explicados antes de começar' },
      { icone: 'conversa', titulo: 'Acompanhamento', texto: 'Manutenções marcadas e dúvidas respondidas' },
      { icone: 'alinhador', titulo: 'Opções', texto: 'Aparelho fixo ou alinhador, conforme o caso' }
    ],
    tratamentosTitulo: 'Tratamentos para *alinhar* o sorriso',
    tratamentosTexto: {
      clinica: 'O tipo de aparelho e o tempo de tratamento são definidos na avaliação.',
      profissional: 'Defino o tipo de aparelho e o tempo de tratamento na avaliação.'
    },
    espacoTitulo: {
      clinica: 'Um espaço pensado para o seu *conforto*',
      profissional: 'Um consultório pensado para o seu *conforto*'
    },
    espacoTexto: 'Ambiente tranquilo, limpo e preparado para receber você e sua família.',
    depoimentosTitulo: 'Quem já passou por *aqui*',
    depoimentosTexto: 'O que os pacientes contam sobre o tratamento.',
    faqTitulo: 'Perguntas *frequentes*',
    faqTexto: { clinica: 'Ainda com dúvida? Fale pelo WhatsApp e respondemos com calma.', profissional: 'Ainda com dúvida? Fale comigo pelo WhatsApp.' },
    contatoTitulo: 'Agende sua *avaliação*',
    contatoTexto: 'Preencha o que quiser e a mensagem já sai pronta no WhatsApp. Se preferir, é só tocar no botão.',
    aviso: 'Este site tem caráter informativo e não substitui a consulta com o cirurgião-dentista.'
  },

  // Tratamentos (6 cartões). Ícones: avaliacao, ortodontia, alinhador, infantil, contencao, relogio, dente.
  // [CONFIRMAR COM O CLIENTE] quais tratamentos são oferecidos. Sem preço e sem prometer resultado.
  tratamentos: [
    { icone: 'avaliacao', nome: 'Avaliação ortodôntica', texto: 'Exame, conversa e explicação das opções para o seu caso. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'ortodontia', nome: 'Aparelho fixo', texto: 'Metálico ou estético, com manutenções acompanhadas. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'alinhador', nome: 'Alinhadores transparentes', texto: 'Placas removíveis trocadas por etapas, quando indicadas. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'infantil', nome: 'Ortodontia infantil', texto: 'Acompanhamento do crescimento e da troca dos dentes. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'contencao', nome: 'Contenção', texto: 'Ajuda a manter os dentes na posição depois do aparelho. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'relogio', nome: 'Manutenção', texto: 'Consultas periódicas para ajustar e acompanhar o tratamento. [CONFIRMAR COM O CLIENTE]' }
  ],

  // EXEMPLOS FICTÍCIOS: servem só para a prévia mostrar como a seção fica.
  // Antes de publicar, troque por depoimentos reais com autorização POR ESCRITO
  // de cada paciente (regra do CFO). Sem autorização, deixe secoes.depoimentos: false.
  // nota: estrelas de 1 a 5. info: opcional, aparece embaixo do nome.
  depoimentos: [
    { texto: 'Na avaliação mostraram as opções e o tempo de cada uma. Escolhi sabendo exatamente o que ia acontecer.', nome: 'Mariana S.', info: 'Alinhadores', nota: 5 },
    { texto: 'As manutenções sempre no horário e com explicação do que foi ajustado. Isso fez diferença para mim.', nome: 'Ricardo A.', info: 'Aparelho fixo', nota: 5 },
    { texto: 'Minha filha tinha medo e foi recebida com muita paciência. Hoje ela vai tranquila às consultas.', nome: 'Fernanda L.', info: 'Ortodontia infantil', nota: 5 },
    { texto: 'Tirei todas as dúvidas antes de começar, sem pressão para fechar nada.', nome: 'Carlos M.', info: 'Avaliação', nota: 5 },
    { texto: 'Marcar pelo WhatsApp foi simples e sempre respondem rápido quando tenho alguma dúvida.', nome: 'Juliana P.', info: 'Manutenção', nota: 5 },
    { texto: 'Me explicaram bem os cuidados com a contenção. Atendimento atencioso do começo ao fim.', nome: 'Paulo R.', info: 'Contenção', nota: 5 }
  ],

  // Mínimo de 4 perguntas, com respostas concretas. {endereco}, {cidade} e {horario} são preenchidos sozinhos.
  // Na prévia, pergunta com dado faltando ou com [PLACEHOLDER] não aparece.
  faq: [
    { pergunta: 'Como agendo uma avaliação?', resposta: { clinica: 'Pelo WhatsApp: toque em “Agendar avaliação” ou preencha o formulário no fim da página. A mensagem já sai pronta e respondemos com os horários livres.', profissional: 'Pelo WhatsApp: toque em “Agendar avaliação” ou preencha o formulário no fim da página. A mensagem já sai pronta e eu respondo com os horários livres.' } },
    { pergunta: { clinica: 'Onde fica a clínica?', profissional: 'Onde fica o consultório?' }, resposta: 'Na {endereco}, em {cidade}. O mapa no fim da página mostra a localização.' },
    { pergunta: 'Qual é o horário de atendimento?', resposta: { clinica: 'Atendemos de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e ela é respondida no próximo atendimento.', profissional: 'Atendo de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e eu respondo no próximo atendimento.' } },
    { pergunta: 'Qual a idade certa para começar?', resposta: 'A primeira avaliação costuma ser indicada por volta dos 7 anos, mas adultos também podem fazer tratamento ortodôntico. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: 'Quanto tempo dura o tratamento?', resposta: 'Depende de cada caso. O tempo estimado é explicado na avaliação, antes de começar. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: 'Aparelho fixo ou alinhador: qual é melhor?', resposta: 'Os dois funcionam bem quando bem indicados. Na avaliação você vê as opções possíveis para o seu caso. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: 'Quais são as formas de pagamento?', resposta: '[FORMAS DE PAGAMENTO]. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês aceitam convênio?', profissional: 'Você aceita convênio?' }, resposta: '[CONVÊNIOS ACEITOS]. [CONFIRMAR COM O CLIENTE]' }
  ],

  // Endereço público do site (para o Open Graph e o JSON-LD). Ex.: https://www.clinica.com.br/
  url: '',

  // true: esconde as marcas [CONFIRMAR COM O CLIENTE] dos textos (usado na prévia).
  esconderMarcas: false
};
