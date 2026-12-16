export const pillars = [
  {
    id: "acolhedor",
    title: "Mais Acolhedor",
    description:
      "Ambiente pensado para o conforto desde o primeiro contato, com escuta ativa e cuidado genuíno.",
  },
  {
    id: "individualizado",
    title: "Mais Individualizado",
    description:
      "Profissionais de referência e foco no processo de individuação: uma jornada de autoconhecimento que respeita a sua autonomia.",
  },
  {
    id: "continuo",
    title: "Mais Contínuo",
    description:
      "Vínculo terapêutico duradouro, sem rotatividade de profissionais. O mesmo terapeuta do início ao fim.",
  },
] as const;

export const painMoments = [
  {
    slug: "ansiedade",
    title: "Ansiedade que não dá trégua",
    href: "/atendimentos/adultos#ansiedade",
    image: "/images/placeholders/moment-ansiedade.svg",
    alt: "Ambiente sereno de sala de atendimento, luz natural suave",
  },
  {
    slug: "burnout",
    title: "Burnout e esgotamento",
    href: "/atendimentos/adultos#burnout",
    image: "/images/placeholders/moment-burnout.svg",
    alt: "Detalhe de madeira e plantas no casarão da Ubari",
  },
  {
    slug: "sobrecarga",
    title: "Sobrecarga da dupla jornada",
    href: "/atendimentos/adultos#sobrecarga",
    image: "/images/placeholders/moment-sobrecarga.svg",
    alt: "Recepção acolhedora com poltronas e luz quente",
  },
  {
    slug: "reconstrucao",
    title: "Fim de um relacionamento / reconstrução",
    href: "/atendimentos/adultos#reconstrucao",
    image: "/images/placeholders/moment-reconstrucao.svg",
    alt: "Jardim e detalhes do espaço Ubari",
  },
  {
    slug: "familia",
    title: "Conflitos na família",
    href: "/atendimentos/adultos#familia",
    image: "/images/placeholders/moment-familia.svg",
    alt: "Sala de atendimento com atmosfera calma",
  },
  {
    slug: "infantil",
    title: "Meu filho precisa de apoio",
    href: "/atendimentos/infantil-e-familia",
    image: "/images/placeholders/moment-infantil.svg",
    alt: "Sala infantil lúdica e segura da Ubari",
  },
  {
    slug: "exterior",
    title: "Morando fora do Brasil",
    href: "/atendimentos/online",
    image: "/images/placeholders/moment-exterior.svg",
    alt: "Espaço preparado para atendimento online",
  },
] as const;

export const history = {
  title: "Conheça um pouco da nossa história",
  body: [
    "UBARI, é um espaço onde o bem-estar se transforma em uma experiência única.",
    "Nasceu do desejo de criar um ambiente onde o cuidado com o ser humano fosse tratado de forma integral, acolhedora e livre de julgamentos.",
    "Fundado em 2012 por Tâmara Guimarães Nascimento Schioser, o consultório surgiu em Campinas com a proposta de oferecer um verdadeiro refúgio de escuta qualificada em meio às demandas aceleradas da vida moderna.",
    "Ao longo da nossa trajetória, compreendemos que a saúde emocional não caminha isolada. Por isso, o UBARI evoluiu de um espaço focado na psicoterapia clínica para um centro de saúde multidisciplinar, integrando especialidades essenciais como Psicologia, Nutrição e Psicopedagogia. Essa união permite olhar para cada pessoa em sua totalidade — mente, corpo, comportamento e aprendizagem — garantindo um atendimento personalizado e de excelência, tanto na modalidade presencial quanto online.",
  ],
  image: "/images/ubari/home-historia-recepcao.jpg",
  alt: "Recepção acolhedora da Ubari",
} as const;

export const team = {
  title: "Nossa Equipe",
  body: [
    "Cuidar da mente, do corpo e do aprendizado exige mais do que técnica; exige escuta atenta, respeito e uma entrega genuína. Na Ubari, reunimos um time de excelência — psicólogos, nutricionista e psicopedagogo — unidos por um único propósito: transformar vidas com segurança, ética e profunda sensibilidade.",
    "Nossos profissionais combinam anos de experiência de mercado com uma abordagem acolhedora, onde cada atendimento é conduzido com a máxima responsabilidade técnica e uma gentileza que aquece desde o primeiro instante.",
    "Sabemos que cada história é única, e é por isso que aqui você encontra um espaço livre de julgamentos, estruturado para oferecer o suporte completo que você e sua família merecem para se desenvolver.",
  ],
  image: "/images/ubari/home-equipe.jpg",
  alt: "Equipe da Ubari reunida na recepção",
  href: "/agendar",
  cta: "Agendar consulta",
} as const;

export const objectives = {
  title: "Nossos Objetivos e Compromissos",
  intro:
    "A existência do UBARI Espaço de Psicologia e Saúde é guiada por pilares fundamentais que orientam cada atendimento:",
  items: [
    {
      title: "Promover a Saúde Mental e o Bem-Estar Emocional",
      description:
        "Oferecer psicoterapia ética e embasada cientificamente (com abordagens como TCC, Gestalt-terapia e Psicanálise) para o tratamento de ansiedade, depressão, estresse e busca por autoconhecimento.",
    },
    {
      title: "Oferecer Cuidado Integrado e Multidisciplinar",
      description:
        "Conectar o suporte psicológico ao acompanhamento nutricional (focado em comportamento alimentar e qualidade de vida) e à intervenção psicopedagógica (voltada para o desenvolvimento cognitivo e autonomia nos estudos).",
    },
    {
      title: "Garantir Acolhimento e Ética Profissional",
      description:
        "Manter um espaço seguro, inclusivo e humanizado, respeitando a individualidade, a história e o tempo de cada paciente — crianças, adolescentes e adultos.",
    },
    {
      title: "Facilitar o Acesso à Saúde de Qualidade",
      description:
        "Disponibilizar atendimento clínico presencial e online, levando suporte especializado com flexibilidade, sigilo e comprometimento.",
    },
  ],
} as const;

export const services = [
  {
    slug: "adultos",
    title: "Terapia para Adultos",
    href: "/atendimentos/adultos",
    image: "/images/placeholders/servico-adultos.svg",
    alt: "Sala de atendimento adulto com poltronas e luz natural",
    summary:
      "Sessões semanais com escuta ética e sem julgamentos. Pontualidade, privacidade e um espaço para desacelerar.",
    highlights: [
      "Ansiedade, burnout e sobrecarga",
      "Conflitos relacionais e familiares",
      "Autoestima e reconstrução de vida",
      "Depressão, luto e vícios",
    ],
  },
  {
    slug: "infantil-e-familia",
    title: "Infantil & Família",
    href: "/atendimentos/infantil-e-familia",
    image: "/images/placeholders/servico-infantil.svg",
    alt: "Sala infantil com materiais lúdicos e ambiente seguro",
    summary:
      "De 3 a 9 anos: arte, ludicidade e protagonismo da criança. Orientação aos pais a cada 4 encontros.",
    highlights: [
      "Ambiente lúdico e seguro",
      "Protagonismo da criança",
      "Retorno aos pais a cada 4 sessões",
      "Apoio em adaptação escolar e ansiedade",
    ],
  },
  {
    slug: "online",
    title: "Online no Brasil e no Exterior",
    href: "/atendimentos/online",
    image: "/images/placeholders/servico-online.svg",
    alt: "Ambiente preparado para sessão de terapia online",
    summary:
      "Terapia em português com quem entende sua cultura. Horários compatíveis com o seu fuso (EUA, Canadá, Europa).",
    highlights: [
      "Atendimento em português",
      "Fusos dos EUA, Canadá e Europa",
      "Agendamento e pagamento simples",
      "Vantagem de pagar em reais",
    ],
  },
] as const;

export const differentials = [
  {
    title: "Psicologia",
    summary: "TDAH, TEA, ansiedade, depressão, traumas e relações.",
    description:
      "TDAH, TEA, ansiedade, depressão, pânico, traumas, problemas de relacionamento, relacionamentos abusivos, ciúmes, gaslighting, criação de filhos (maternidade e paternidade), medos e fobias, raivas e agressão, violência (física, sexual e psicológica), culpa, problemas no trabalho, burnout, transtorno alimentar e dores crônicas.",
    image: "/images/ubari/servico-psicologia.jpg",
    alt: "Atendimento de psicologia na Ubari",
    href: "/psicologia",
  },
  {
    title: "Nutrição",
    summary: "Emagrecimento, comportamento alimentar e acompanhamento clínico.",
    description:
      "Emagrecimento e dietas, transtorno alimentar, comportamento alimentar, nutrição, orientação e nutrição em atividades físicas e esportivas, acompanhamento pré e pós bariátrica, diabetes, hipertensão, dislipidemia e alteração no colesterol, nutrição vegetariana e vegana.",
    image: "/images/ubari/servico-nutricao.jpg",
    alt: "Plantas no ambiente da Ubari",
    href: "/nutricao",
  },
  {
    title: "Psicopedagogia",
    summary: "Aprendizagem, atenção e apoio escolar à família.",
    description:
      "Dificuldades e transtornos de aprendizagem (dislexia, discalculia, disgrafia), TDAH e TEA no contexto escolar, problemas de atenção e concentração, ansiedade escolar, recusa escolar, problemas de memória, falhas no método ou organização de estudos, orientação parental sobre rotina e dever de casa, atrasos no desenvolvimento infantil, apoio à alfabetização, inclusão escolar e orientação pedagógica para escolas e famílias.",
    image: "/images/ubari/servico-psicopedagogia.jpg",
    alt: "Materiais lúdicos usados na psicopedagogia",
    href: "/psicopedagogia",
  },
  {
    title: "Avaliação psicológica — Neuropsicologia",
    summary: "Diagnóstico, avaliação cognitiva e laudos especializados.",
    description:
      "Investigação e diagnóstico de TDAH e TEA, diagnóstico diferencial, avaliação de declínio cognitivo e demências (como Alzheimer), dificuldades de aprendizagem, avaliação cognitiva global (memória, atenção, funções executivas e linguagem), transtornos de humor e ansiedade, transtornos de personalidade, avaliação para cirurgia bariátrica, concursos públicos, orientação vocacional e profissional e emissão de laudos técnicos especializados.",
    image: "/images/ubari/servico-avaliacao.jpg",
    alt: "Livros e materiais de avaliação na Ubari",
    href: "/avaliacao-psicologica",
  },
] as const;

export const spacePhotos = [
  { title: "Fachada", image: "/images/ubari/galeria-fachada.jpg", alt: "Fachada do casarão da Ubari no Taquaral" },
  { title: "Recepção", image: "/images/ubari/galeria-recepcao.jpg", alt: "Recepção acolhedora da Ubari" },
  { title: "Sacada e jardim", image: "/images/ubari/galeria-sacada-jardim.jpg", alt: "Sacada e área externa da Ubari" },
  { title: "Casarão", image: "/images/ubari/galeria-casarao-placa.jpg", alt: "Detalhe da fachada Ubari com a placa da marca" },
  { title: "Ambiente interno", image: "/images/ubari/galeria-ambiente-interno.jpg", alt: "Ambiente interno da recepção" },
  { title: "Área externa", image: "/images/ubari/galeria-area-externa.jpg", alt: "Vista da sacada do casarão" },
] as const;
