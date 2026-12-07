// Tudo o que muda de um cliente para outro fica aqui. O index.html é montado a partir deste arquivo.
// Texto entre colchetes, como [NOME DA CLÍNICA], é placeholder: troque pelo dado real.
// Campos com { clinica: '...', profissional: '...' } mudam sozinhos conforme o "tipo".
window.SITE_CONFIG = {
  // "clinica": nome da clínica em destaque, textos no plural.
  // "profissional": nome do médico em destaque, com especialidade, CRM e RQE, textos no singular.
  tipo: 'clinica',

  // Área do site: nomes que aparecem na marca, no rodapé e no título da página.
  area: { rotulo: 'Ortopedia', clinica: 'Clínica de ortopedia', icone: 'osso', ld: ['Physician', 'MedicalClinic'], resp: 'Diretor técnico', fotoAlt: 'Ortopedista examinando a perna de um paciente' },

  nome: '[NOME DA CLÍNICA]',
  profissional: {
    nome: '[NOME DO PROFISSIONAL]',
    especialidade: '[ESPECIALIDADE]',
    cro: 'CRM-[UF] [NÚMERO] · RQE [NÚMERO]'
  },
  // Obrigatório pelo CFM: diretor técnico com CRM e RQE, no rodapé e no cartão da seção Sobre.
  responsavelTecnico: {
    nome: '[NOME DO DIRETOR TÉCNICO]',
    cro: 'CRM-[UF] [NÚMERO] · RQE [NÚMERO]'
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
    agendar: 'Agendar consulta',
    verTratamentos: 'Ver tratamentos',
    enviar: 'Agendar consulta pelo WhatsApp'
  },

  mensagemWhatsApp: 'Olá, vim pelo site e gostaria de agendar uma consulta.',

  textos: {
    // *palavra* fica em destaque (cor clara) no título; | quebra a linha.
    heroTitulo: 'Ortopedia feita|com *atenção*',
    heroTexto: 'Atendimento ortopédico em {cidade}, com exame cuidadoso e cada etapa explicada.',
    sobreTitulo: 'Um cuidado *próximo* e atento',
    sobreTexto: {
      clinica: 'Na {nome}, cada consulta começa com uma conversa sobre o que você sente e como isso afeta a sua rotina. Depois do exame, explicamos o diagnóstico e as opções de tratamento com calma.',
      profissional: 'Cada consulta começa com uma conversa sobre o que você sente e como isso afeta a sua rotina. Depois do exame, explico o diagnóstico e as opções de tratamento com calma.'
    },
    diferenciais: [
      { icone: 'coracao', titulo: 'Escuta', texto: { clinica: 'Ouvimos você antes de qualquer conduta', profissional: 'Ouço você antes de qualquer conduta' } },
      { icone: 'conversa', titulo: 'Clareza', texto: 'Diagnóstico e opções explicados sem pressa' },
      { icone: 'escudo', titulo: 'Acompanhamento', texto: 'Retornos para ver a evolução do tratamento' }
    ],
    tratamentosTitulo: 'Cuidado para *cada articulação*',
    tratamentosTexto: {
      clinica: 'Da primeira consulta ao acompanhamento. O tratamento de cada paciente é definido depois do exame.',
      profissional: 'Da primeira consulta ao acompanhamento. Defino o tratamento de cada paciente depois do exame.'
    },
    espacoTitulo: {
      clinica: 'Uma clínica pensada para o seu *conforto*',
      profissional: 'Um consultório pensado para o seu *conforto*'
    },
    espacoTexto: 'Ambiente acessível, tranquilo e preparado para receber você.',
    depoimentosTitulo: 'Quem já passou por *aqui*',
    depoimentosTexto: 'O que os pacientes contam sobre o atendimento.',
    faqTitulo: 'Perguntas *frequentes*',
    faqTexto: { clinica: 'Ainda com dúvida? Fale pelo WhatsApp e respondemos com calma.', profissional: 'Ainda com dúvida? Fale comigo pelo WhatsApp.' },
    contatoTitulo: 'Agende sua *consulta*',
    contatoTexto: 'Preencha o que quiser e a mensagem já sai pronta no WhatsApp. Se preferir, é só tocar no botão.',
    aviso: 'Este site tem caráter informativo e não substitui a consulta médica.'
  },

  // Tratamentos (6 cartões). Ícones: avaliacao, joelho, coluna, osso, esporte, infiltracao, fisio, raiox.
  // [CONFIRMAR COM O CLIENTE] o que é atendido. Sem preço, sem antes e depois e sem prometer resultado (regras do CFM).
  tratamentos: [
    { icone: 'avaliacao', nome: 'Consulta ortopédica', texto: 'Conversa, exame físico e explicação do diagnóstico. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'joelho', nome: 'Joelho e quadril', texto: 'Dores, desgaste e lesões das articulações. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'coluna', nome: 'Coluna', texto: 'Dor lombar, cervical e problemas de postura. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'osso', nome: 'Ombro, cotovelo e mão', texto: 'Tendinites, lesões e dores por esforço repetitivo. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'esporte', nome: 'Lesões do esporte', texto: 'Entorses, distensões e retorno seguro à atividade. [CONFIRMAR COM O CLIENTE]' },
    { icone: 'infiltracao', nome: 'Infiltrações', texto: 'Procedimento no consultório, quando indicado após avaliação. [CONFIRMAR COM O CLIENTE]' }
  ],

  // EXEMPLOS FICTÍCIOS: servem só para a prévia mostrar como a seção fica.
  // Antes de publicar, confira as regras do CFM sobre depoimentos com o cliente e só use
  // depoimentos reais com autorização POR ESCRITO de cada paciente. Na dúvida, deixe secoes.depoimentos: false.
  // nota: estrelas de 1 a 5. info: opcional, aparece embaixo do nome.
  depoimentos: [
    { texto: 'Fui ouvida com calma e saí entendendo o que eu tinha e quais eram as opções. Isso me deixou muito mais tranquila.', nome: 'Mariana S.', info: 'Joelho', nota: 5 },
    { texto: 'Atendimento no horário marcado e explicação clara do exame. Gostei de não sair com dúvida.', nome: 'Ricardo A.', info: 'Coluna', nota: 5 },
    { texto: 'Levei meu filho depois de uma lesão no futebol. Explicaram tudo para ele também, com paciência.', nome: 'Fernanda L.', info: 'Lesões do esporte', nota: 5 },
    { texto: 'Me explicaram cada etapa do tratamento e o que eu podia fazer em casa. Atenção do começo ao fim.', nome: 'Carlos M.', info: 'Ombro', nota: 5 },
    { texto: 'Marcar pelo WhatsApp foi simples e a recepção foi muito atenciosa.', nome: 'Juliana P.', info: 'Consulta', nota: 5 },
    { texto: 'No retorno, a mesma atenção da primeira consulta. Me senti acompanhado.', nome: 'Paulo R.', info: 'Joelho', nota: 5 }
  ],

  // Mínimo de 4 perguntas, com respostas concretas. {endereco}, {cidade} e {horario} são preenchidos sozinhos.
  // Na prévia, pergunta com dado faltando ou com [PLACEHOLDER] não aparece.
  faq: [
    { pergunta: 'Como agendo uma consulta?', resposta: { clinica: 'Pelo WhatsApp: toque em “Agendar consulta” ou preencha o formulário no fim da página. A mensagem já sai pronta e respondemos com os horários livres.', profissional: 'Pelo WhatsApp: toque em “Agendar consulta” ou preencha o formulário no fim da página. A mensagem já sai pronta e eu respondo com os horários livres.' } },
    { pergunta: { clinica: 'Onde fica a clínica?', profissional: 'Onde fica o consultório?' }, resposta: 'Na {endereco}, em {cidade}. O mapa no fim da página mostra a localização.' },
    { pergunta: 'Qual é o horário de atendimento?', resposta: { clinica: 'Atendemos de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e ela é respondida no próximo atendimento.', profissional: 'Atendo de {horario}. Fora desse horário, mande sua mensagem pelo WhatsApp e eu respondo no próximo atendimento.' } },
    { pergunta: 'Como funciona a primeira consulta?', resposta: { clinica: 'Conversamos sobre o que você sente, fazemos o exame físico e, se for preciso, pedimos exames de imagem. Depois explicamos o diagnóstico e as opções. [CONFIRMAR COM O CLIENTE]', profissional: 'Converso com você sobre o que sente, faço o exame físico e, se for preciso, peço exames de imagem. Depois explico o diagnóstico e as opções. [CONFIRMAR COM O CLIENTE]' } },
    { pergunta: 'Preciso levar exames?', resposta: 'Se você tiver raio-x, ressonância ou outros exames recentes, traga. Eles ajudam no diagnóstico.' },
    { pergunta: { clinica: 'Vocês atendem lesões do esporte?', profissional: 'Você atende lesões do esporte?' }, resposta: 'Sim. Entorses, distensões e dores ligadas ao treino são avaliadas com atenção ao retorno à atividade. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: 'Quais são as formas de pagamento?', resposta: '[FORMAS DE PAGAMENTO]. [CONFIRMAR COM O CLIENTE]' },
    { pergunta: { clinica: 'Vocês aceitam convênio?', profissional: 'Você aceita convênio?' }, resposta: '[CONVÊNIOS ACEITOS]. [CONFIRMAR COM O CLIENTE]' }
  ],

  // Endereço público do site (para o Open Graph e o JSON-LD). Ex.: https://www.clinica.com.br/
  url: '',

  // true: esconde as marcas [CONFIRMAR COM O CLIENTE] dos textos (usado na prévia).
  esconderMarcas: false
};
