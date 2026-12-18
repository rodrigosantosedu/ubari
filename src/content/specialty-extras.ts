import { faq } from "@/content/faq";

type Fact = { value: string; label: string };

export type SpecialtyExtras = {
  heroPosition?: string;
  storyPosition?: string;
  eyebrow: string;
  facts: { title: string; lead?: string; items: readonly Fact[] };
  storyItems?: readonly string[];
  themesTitle?: string;
  faq: readonly number[];
  cta: { title: string; body: string; image: string; alt: string; position?: string };
};

export const specialtyExtras: Record<string, SpecialtyExtras> = {
  psicologia: {
    eyebrow: "Atendimentos",
    heroPosition: "center 55%",
    facts: {
      title: "Escuta atenta, sem julgamentos",
      lead: "Um ambiente para organizar pensamentos, harmonizar emoções e reconstruir a relação consigo mesma — o caminho de transformação começa aqui.",
      items: [
        { value: "+10", label: "anos de dedicação à escuta ética, humanizada e acolhedora" },
        { value: "+25 Mil", label: "vidas transformadas a partir da experiência da UBARI" },
        { value: "+98,7%", label: "de satisfação entre clientes que reconhecem nossa excelência" },
      ],
    },
    themesTitle: "Temas que acolhemos",
    faq: [0, 1, 2, 3, 6],
    cta: {
      title: "Comece a escrever um novo capítulo",
      body: "Agende sua consulta presencial ou online e dê o primeiro passo rumo a uma vida mais equilibrada.",
      image: "/images/ubari/galeria-sacada-jardim.jpg",
      alt: "Sacada e jardim do casarão da Ubari",
      position: "center 60%",
    },
  },
  nutricao: {
    eyebrow: "Atendimentos",
    heroPosition: "center 70%",
    facts: {
      title: "Nutrição com leveza e sem culpa",
      lead: "Atendimento personalizado que respeita a sua rotina e constrói hábitos sustentáveis.",
      items: [
        { value: "4", label: "focos de cuidado: emagrecimento, massa muscular, comportamento alimentar e inclusão" },
        { value: "2", label: "modalidades: presencial em Campinas e online" },
        { value: "Sem culpa", label: "hábitos sustentáveis, sem restrições extremas" },
      ],
    },
    themesTitle: "O que acompanhamos",
    faq: [0, 1, 2, 3],
    cta: {
      title: "Nutra o corpo com cuidado",
      body: "Converse com a nossa equipe e descubra o acompanhamento nutricional ideal para você.",
      image: "/images/ubari/home-banner-sacada.jpg",
      alt: "Recepção da Ubari",
    },
  },
  psicopedagogia: {
    eyebrow: "Atendimentos",
    facts: {
      title: "Aprender com autonomia e prazer",
      lead: "Avaliação e intervenção para estimular o potencial de aprendizagem, com orientação à família e parceria com a escola.",
      items: [
        { value: "4", label: "frentes de atuação: alfabetização, coordenação, acompanhamento escolar e dificuldades" },
        { value: "Presencial", label: "atendimento individual no casarão da Ubari" },
        { value: "Família", label: "orientação e trabalho em conjunto com escola e equipe" },
      ],
    },
    faq: [4, 5, 0, 1, 2],
    cta: {
      title: "Cultive o prazer de aprender",
      body: "Fale com a equipe e conheça como a psicopedagogia pode apoiar a sua família.",
      image: "/images/ubari/home-historia-recepcao.jpg",
      alt: "Sala acolhedora da Ubari",
    },
  },
  "avaliacao-psicologica": {
    eyebrow: "Neuropsicologia",
    heroPosition: "center 55%",
    facts: {
      title: "Investigação clínica com método",
      lead: "Cada avaliação combina entrevista, instrumentos reconhecidos e análise clínica, com laudos claros e éticos.",
      items: [
        { value: "3", label: "etapas: entrevista, instrumentos reconhecidos e análise clínica" },
        { value: "8", label: "áreas e demandas avaliadas, de TDAH e TEA a declínio cognitivo" },
        { value: "Laudo", label: "documento claro, ético e útil para o seu próximo passo" },
      ],
    },
    themesTitle: "O que a avaliação investiga",
    faq: [2, 0, 1],
    cta: {
      title: "Entenda melhor o seu funcionamento",
      body: "Agende uma conversa e saiba qual avaliação faz sentido para o seu momento.",
      image: "/images/ubari/psicologia-hero.jpg",
      alt: "Recepção da Ubari com mural",
      position: "center 55%",
    },
  },
};

export function pickFaq(indexes: readonly number[]) {
  return indexes.map((i) => faq[i]).filter(Boolean);
}
