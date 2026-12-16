export type SpecialtyStat = {
  value: string;
  label: string;
};

export type SpecialtyApproach = {
  title: string;
  subtitle?: string;
  body: string;
  image: string;
  alt: string;
};

export type SpecialtyServiceCard = {
  title: string;
  body: string;
  bullets?: readonly string[];
};

export type SpecialtyThemeGroup = {
  title?: string;
  items: readonly string[];
};

export type SpecialtyContent = {
  slug: string;
  label: string;
  href: string;
  metaDescription: string;
  hero: {
    title: string;
    body: string;
    image: string;
    alt: string;
  };
  stats?: {
    title: string;
    items: readonly SpecialtyStat[];
  };
  story: {
    eyebrow?: string;
    title: string;
    body: string;
    image: string;
    alt: string;
  };
  approaches?: {
    title: string;
    items: readonly SpecialtyApproach[];
  };
  serviceCards?: {
    title?: string;
    items: readonly SpecialtyServiceCard[];
  };
  themes?: {
    title?: string;
    groups: readonly SpecialtyThemeGroup[];
  };
};

export const specialties: readonly SpecialtyContent[] = [
  {
    slug: "psicologia",
    label: "Psicologia",
    href: "/psicologia",
    metaDescription:
      "Psicologia presencial e online na UBARI: escuta ética, autoconhecimento e bem-estar emocional.",
    hero: {
      title: "PSICOLOGIA PRESENCIAL E ONLINE",
      body: "Seu espaço seguro para cuidar da saúde mental, autoconhecimento e bem-estar emocional.",
      image: "/images/ubari/psicologia-hero.jpg",
      alt: "Fachada do casarão da UBARI no Taquaral",
    },
    stats: {
      title:
        "Se você procura um ambiente de escuta atenta e sem julgamentos para organizar pensamentos, harmonizar emoções e reconstruir a relação consigo mesma, o caminho de transformação começa aqui.",
      items: [
        {
          value: "+10",
          label:
            "anos de dedicação à escuta ética, humanizada e acolhedora na jornada de autoconhecimento e desenvolvimento pessoal",
        },
        {
          value: "+25 Mil",
          label: "vidas transformadas a partir da experiência da UBARI",
        },
        {
          value: "+98,7%",
          label:
            "de satisfação entre clientes que reconhecem nossa excelência",
        },
      ],
    },
    story: {
      eyebrow: "TRADIÇÃO EM DESENVOLVIMENTO E TRANSFORMAÇÃO",
      title: "CADA DIA É UMA PEQUENA VIDA",
      body: "No UBARI Espaço de Psicologia, oferecemos atendimento psicológico individual (presencial e online), fundamentado em uma escuta ética, humanizada e acolhedora. Se você busca uma psicóloga especialista para lidar com ansiedade, estresse, desafios emocionais ou simplesmente deseja iniciar uma jornada de autoconhecimento e desenvolvimento pessoal, nosso consultório está pronto para te acompanhar.",
      image: "/images/ubari/psicologia-consultorio.jpg",
      alt: "Consultório de psicologia da Ubari",
    },
    approaches: {
      title:
        "ABORDAGEM CLÍNICA (PSICOLOGIA/PSICOTERAPIA) - PRESENCIAL E ONLINE",
      items: [
        {
          title: "Terapia Cognitivo-Comportamental (TCC)",
          subtitle: "terapia focada em metas e resultados",
          body: "Seu objetivo principal é identificar pensamentos disfuncionais e comportamentos repetitivos para transformar a forma como você lida com as emoções e com os desafios do dia a dia.",
          image: "/images/equipe/psicologa.jpg",
          alt: "Abordagem TCC na UBARI",
        },
        {
          title: "Gestalt-terapia",
          body: "abordagem humanista e existencial da psicologia que convida o indivíduo a tomar consciência da sua experiência presente (o \"aqui e agora\") através do resgate da percepção corporal, emocional e cognitiva.",
          image: "/images/equipe/membro-1.png",
          alt: "Abordagem Gestalt-terapia na UBARI",
        },
        {
          title: "Psicanálise",
          body: "abordagem clínica da psicologia voltada para a investigação dos processos inconscientes que moldam nossos sentimentos, comportamentos, escolhas e sintomas.",
          image: "/images/equipe/bruno.png",
          alt: "Abordagem Psicanálise na UBARI",
        },
      ],
    },
    themes: {
      groups: [
        {
          items: [
            "TDAH",
            "TEA",
            "Ansiedade",
            "Depressão",
            "Pânico",
            "Traumas",
            "Problemas de relacionamento",
            "Relacionamentos abusivos",
            "Ciúmes",
            "Gaslighting",
            "Criação de filhos (maternidade e paternidade)",
            "Medos e fobias",
            "Raivas e agressão",
            "Violência (física, sexual e psicológica)",
            "Culpa",
            "Problemas no trabalho",
            "Burnout",
            "Transtorno alimentar",
            "Dores crônicas",
          ],
        },
      ],
    },
  },
  {
    slug: "nutricao",
    label: "Nutrição",
    href: "/nutricao",
    metaDescription:
      "Nutrição presencial e online na UBARI: reeducação alimentar, emagrecimento saudável e qualidade de vida.",
    hero: {
      title: "NUTRIÇÃO PRESENCIAL E ONLINE",
      body: "Seu espaço seguro para cuidar da sua saúde. Personalizado para reeducação alimentar, emagrecimento saudável e qualidade de vida.",
      image: "/images/ubari/psicologia-consultorio.jpg",
      alt: "Ambiente da UBARI preparado para atendimento",
    },
    story: {
      title:
        "Seu espaço acolhedor para nutrir o corpo, respeitar sua rotina e construir hábitos saudáveis com leveza e sem culpa.",
      body: "Na UBARI, acolhemos você em atendimento nutricional personalizado (presencial e online). Se você busca reeducação alimentar, melhora da disposição ou quer construir uma rotina mais saudável sem restrições extremas e sem culpa, nosso consultório está pronto para te acompanhar.",
      image: "/images/espaco/sacada.jpg",
      alt: "Sacada e área externa da UBARI",
    },
    serviceCards: {
      items: [
        {
          title: "Quero Emagrecer com Saúde.",
          body: "Para quem busca reduzir gordura corporal de forma consistente, sem recorrer a restrições extremas ou dietas difíceis de sustentar.",
          bullets: [
            "Reeducação alimentar adaptada à sua rotina",
            "Emagrecimento gradual e sustentável",
            "Melhora da composição corporal e disposição",
          ],
        },
        {
          title: "Quero Ganhar Massa Muscular.",
          body: "Para quem deseja otimizar a alimentação e estruturar uma estratégia nutricional compatível com seus objetivos de hipertrofia e desempenho.",
          bullets: [
            "Planejamento alimentar focado em ganho de massa magra",
            "Estratégias nutricionais pré e pós-treino",
            "Otimização de energia, recuperação e performance",
          ],
        },
        {
          title: "Quero Melhorar Minha Relação com a Alimentação.",
          body: "Para quem busca superar o ciclo de culpa e restrição, tratando questões emocionais e clínicas ligadas ao comportamento alimentar.",
          bullets: [
            "Comer emocional e compulsão alimentar",
            "Distorção e insatisfação com a imagem corporal",
            "Acompanhamento nutricional em transtornos alimentares (anorexia, bulimia e quadros não especificados)",
          ],
        },
        {
          title: "Atendimento Inclusivo para a Comunidade LGBTQIAPN+.",
          body: "Para quem procura um espaço seguro, ético e livre de julgamentos, com acompanhamento nutricional especializado para suas necessidades individuais.",
          bullets: [
            "Acompanhamento nutricional para pessoas trans (em hormonização cruzada ou não)",
            "Atendimento especializado para pessoas não-binárias",
            "Cuidado integral e acolhedor para toda a comunidade LGBTQIAPN+",
          ],
        },
      ],
    },
    themes: {
      groups: [
        {
          items: ["Emagrecimento", "Ganho de Massa Muscular"],
        },
        {
          title: "Transtorno Alimentar",
          items: [
            "Comer emocional",
            "Anorexia",
            "Bulimia",
            "Compulsão alimentar",
            "Distorção e insatisfação de imagem corporal",
            "Transtornos alimentares não especificados",
          ],
        },
        {
          title: "Comunidade LGBTQIAPN+",
          items: [
            "População trans em hormonização",
            "Pessoas não-binárias em hormonização",
          ],
        },
      ],
    },
  },
  {
    slug: "psicopedagogia",
    label: "Psicopedagogia",
    href: "/psicopedagogia",
    metaDescription:
      "Psicopedagogia presencial na UBARI: dificuldades escolares, desenvolvimento cognitivo e autonomia nos estudos.",
    hero: {
      title: "PSICOPEDAGOGIA PRESENCIAL",
      body: "Seu espaço seguro para estimular o potencial de aprendizagem. Atendimento personalizado para dificuldades escolares, desenvolvimento cognitivo, autonomia nos estudos e superar barreiras na aprendizagem.",
      image: "/images/ubari/psicopedagogia-caixa-de-areia.jpg",
      alt: "Caixa de areia com miniaturas usada nas sessões",
    },
    story: {
      title:
        "Seu espaço acolhedor para estimular a aprendizagem, desenvolver autonomia e cultivar o prazer de aprender.",
      body: "Atendimento psicopedagógico especializado e personalizado para autonomia escolar, evolução cognitiva e desenvolver o prazer de aprender.",
      image: "/images/ubari/psicopedagogia-lapis.jpg",
      alt: "Lápis de cor e materiais de aprendizagem",
    },
    serviceCards: {
      items: [
        {
          title: "ALFABETIZAÇÃO",
          body: "Avaliação e intervenção psicopedagógica e psicomotora, com foco em alfabetização, leitura, escrita, matemática, atenção, memória, linguagem e funções executivas.",
        },
        {
          title: "COORDENAÇÃO MOTORA",
          body: "Desenvolvimento motor, esquema corporal, lateralidade, orientação espacial e coordenação motora.",
        },
        {
          title: "ACOMPANHAMENTO ESCOLAR",
          body: "Orientação familiar, acompanhamento da evolução e trabalho em parceria com escola e equipe interdisciplinar.",
        },
        {
          title: "DIFICULDADES DE APRENDIZAGEM",
          body: "Intervenção nas dificuldades de aprendizagem, dislexia, discalculia, deficiência intelectual e TDAH.",
        },
      ],
    },
  },
  {
    slug: "avaliacao-psicologica",
    label: "Avaliação psicológica",
    href: "/avaliacao-psicologica",
    metaDescription:
      "Avaliação psicológica e neuropsicologia na UBARI: TDAH, TEA, demências, laudos e avaliação cognitiva especializada.",
    hero: {
      title: "AVALIAÇÃO PSICOLÓGICA",
      body: "Investigação cuidadosa de hipóteses diagnósticas, funcionamento cognitivo e demandas específicas — com laudos claros, éticos e úteis para o seu próximo passo.",
      image: "/images/ubari/avaliacao-livros.jpg",
      alt: "Livros e testes usados nas avaliações",
    },
    story: {
      eyebrow: "NEUROPSICOLOGIA",
      title: "Diagnóstico diferencial com responsabilidade",
      body: "Cada avaliação combina entrevista, instrumentos reconhecidos e análise clínica. O resultado não é só um documento: é um mapa para decisões de cuidado, escola, trabalho ou cirurgia.",
      image: "/images/ubari/hero-recepcao.jpg",
      alt: "Recepção da UBARI",
    },
    themes: {
      groups: [
        {
          items: [
            "TDAH e TEA",
            "Diagnóstico diferencial",
            "Declínio cognitivo",
            "Demências",
            "Funções executivas",
            "Humor e ansiedade",
            "Bariátrica",
            "Laudos especializados",
          ],
        },
      ],
    },
  },
] as const;

export function getSpecialty(slug: string) {
  return specialties.find((item) => item.slug === slug);
}
