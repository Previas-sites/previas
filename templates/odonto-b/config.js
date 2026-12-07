// Tudo o que muda de um cliente para outro fica aqui. O index.html é montado a partir deste arquivo.
// Texto entre colchetes, como [NOME DA CLÍNICA], é placeholder: troque pelo dado real.
// Campos com { clinica: '...', profissional: '...' } mudam sozinhos conforme o "tipo".
window.SITE_CONFIG = {
  // "clinica": nome da clínica em destaque, textos no plural.
  // "profissional": nome do dentista em destaque, com especialidade e CRO, textos no singular.
  tipo: 'clinica',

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
  email: '[E-MAIL]',
  redes: {
    instagram: '', // ex.: https://instagram.com/perfil
    facebook: ''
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
    heroPadrao: 'assets/hero.jpg?v=3',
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
      clinica: 'Atendimento odontológico acolhedor em {cidade}, com escuta atenta e cada etapa explicada com clareza.',
      profissional: 'Sou {profissional}, {especialidade} em {cidade}. Atendo com calma e explico cada etapa do seu cuidado.'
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
    depoimentosTexto: 'Relatos de pacientes, publicados com autorização.',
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

  // ATENÇÃO: só publique depoimentos com autorização POR ESCRITO de cada paciente
  // (regra do CFO). Sem autorização, deixe secoes.depoimentos: false.
  depoimentos: [
    { texto: '[DEPOIMENTO]', nome: '[NOME]' },
    { texto: '[DEPOIMENTO]', nome: '[NOME]' },
    { texto: '[DEPOIMENTO]', nome: '[NOME]' }
  ],

  faq: [
    { pergunta: 'Como funciona a primeira consulta?', resposta: { clinica: 'Conversamos sobre o que você sente, fazemos a avaliação e explicamos as opções antes de qualquer tratamento. [CONFIRMAR COM O CLIENTE]', profissional: 'Converso com você sobre o que sente, faço a avaliação e explico as opções antes de qualquer tratamento. [CONFIRMAR COM O CLIENTE]' } },
    { pergunta: 'Quais são as formas de pagamento?', resposta: '[FORMAS DE PAGAMENTO]. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês atendem crianças?', profissional: 'Você atende crianças?' }, resposta: 'Sim, com atendimento adaptado para cada idade. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês atendem urgências?', profissional: 'Você atende urgências?' }, resposta: { clinica: 'Fale pelo WhatsApp e informamos o primeiro horário disponível. [CONFIRMAR COM O CLIENTE]', profissional: 'Fale comigo pelo WhatsApp e informo o primeiro horário disponível. [CONFIRMAR COM O CLIENTE]' } },
    { pergunta: 'Onde fica e como chego?', resposta: 'O endereço é {endereco}. [CONFIRMAR COM O CLIENTE]' }
  ],

  // Endereço público do site (para o Open Graph e o JSON-LD). Ex.: https://www.clinica.com.br/
  url: '',

  // Animações (detalhes no DESIGN.md). Quem pede movimento reduzido no sistema vê tudo parado.
  movimento: {
    // true: no desktop a seção Tratamentos fica fixa e o destaque passa de um cartão a outro.
    tratamentosFixos: true
  },

  // true: esconde as marcas [CONFIRMAR COM O CLIENTE] dos textos (usado na prévia).
  esconderMarcas: false
};
