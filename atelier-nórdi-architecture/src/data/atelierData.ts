export type ProjectCategory = 'all' | 'architecture' | 'interiors' | 'full-build';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  locationLabel: string;
  shortDescription: string;
  monographSummary: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  specifications: {
    area: string;
    concept: string;
    materials: string[];
  };
}

export interface MethodStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  mappedPlanId: PlanId;
  deliverables: string[];
  idealFor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  monogram: string;
  portraitVariant: 'gabriel' | 'helena' | 'rafael';
  portraitImage?: string;
  portraitAlt?: string;
}

export type PlanId = 'essential' | 'complete' | 'full';

export interface PlanOption {
  id: PlanId;
  name: string;
  subtitle: string;
  highlighted: boolean;
  recommendedLabel?: string;
  scopeSummary: string;
  items: string[];
  mappedProjectType: string;
}

export interface TestimonialExample {
  id: string;
  quote: string;
  authorLabel: string;
  contextLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/nordi_hero_villa_1797032002891.jpg';
export const INTERIOR_LIVING_IMAGE = '/src/assets/images/nordi_interior_living_1797032004574.jpg';
export const ARCHITECTURAL_DETAILS_IMAGE =
  '/src/assets/images/nordi_architectural_details_1797032004932.jpg';
export const FINAL_CTA_IMAGE = '/src/assets/images/nordi_exterior_sunset_1797032004714.jpg';

export const NAV_LINKS = [
  { label: 'Estúdio', href: '#experience' },
  { label: 'Método', href: '#method' },
  { label: 'Serviços', href: '#services' },
  { label: 'Projetos', href: '#portfolio' },
  { label: 'Planos', href: '#plans' },
] as const;

export const EXPERIENCE_PILLARS = [
  {
    title: 'Arquitetura Personalizada.',
    description:
      'Cada residência nasce da escuta atenta ao terreno, à incidência solar e ao ritmo de vida de quem vai habitá-la.',
  },
  {
    title: 'Design Inteligente.',
    description:
      'Integração estrutural, conforto térmico natural e seleção criteriosa de superfícies pensadas para atravessar décadas.',
  },
  {
    title: 'Gestão Completa de Projetos.',
    description:
      'Coordenação multidisciplinar entre desenho executivo, fornecedores e canteiro para preservar cada milímetro da concepção.',
  },
] as const;

export const METHOD_STAGES: MethodStage[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'Descoberta',
    subtitle: 'Escuta & Diagnóstico',
    description:
      'Entendimento das necessidades, expectativas e características do projeto, incluindo topografia, insolação e programa residencial.',
    deliverable: 'Estudo de viabilidade e programa de necessidades',
  },
  {
    id: 'concept',
    step: '02',
    title: 'Conceito',
    subtitle: 'Partido & Identidade',
    description:
      'Desenvolvimento do conceito arquitetônico e identidade visual da residência, definindo volumetria, fluxos e atmosfera material.',
    deliverable: 'Anteprojeto arquitetônico e estudos volumétricos',
  },
  {
    id: 'development',
    step: '03',
    title: 'Desenvolvimento',
    subtitle: 'Rigor Executivo',
    description:
      'Detalhamento técnico, planejamento de materiais e desenvolvimento do projeto compatibilizado com estrutura, luminotécnica e instalações.',
    deliverable: 'Caderno executivo completo e memorial descritivo',
  },
  {
    id: 'construction',
    step: '04',
    title: 'Construção',
    subtitle: 'Materialização',
    description:
      'Acompanhamento e execução da obra conforme o escopo contratado, garantindo fidelidade estética, técnica e controle de acabamentos.',
    deliverable: 'Gestão técnica de obra e entrega residencial',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'architecture',
    number: '01',
    title: 'Arquitetura',
    tagline: 'Concepção Estrutural & Volumetria',
    description:
      'Projetos arquitetônicos residenciais personalizados, concebidos com precisão construtiva, luz natural e diálogo orgânico com o entorno.',
    image: '/src/assets/images/nordi_architecture_nature_1797032004698.jpg',
    imageAlt:
      'Residência minimalista em concreto aparente e vidro integrada à encosta arborizada ao pôr do sol',
    mappedPlanId: 'complete',
    idealFor: 'Terrenos urbanos, encostas, casas de campo ou projetos residenciais autorais.',
    deliverables: [
      'Levantamento de programa e estudo preliminar personalizado',
      'Anteprojeto arquitetônico com estudos de insolação e ventilação',
      'Visualizações 3D fotorrealistas e revisão de materiais',
      'Projeto executivo completo e compatibilização multidisciplinar',
    ],
  },
  {
    id: 'interior-design',
    number: '02',
    title: 'Design de Interiores',
    tagline: 'Atmosfera, Mobiliário & Luz',
    description:
      'Ambientes internos planejados com atenção aos materiais, iluminação e funcionalidade, traduzindo serenidade tátil em cada espaço.',
    image: INTERIOR_LIVING_IMAGE,
    imageAlt:
      'Sala de estar contemporânea com lareira monolítica em travertino, forro de madeira e janelas do piso ao teto',
    mappedPlanId: 'full',
    idealFor: 'Residências novas ou reformas integrais que exigem curadoria de interiores sob medida.',
    deliverables: [
      'Layout de interiores e ergonomia de circulação',
      'Detalhamento completo de marcenaria e marmoraria sob medida',
      'Projeto luminotécnico cênico e especificação de revestimentos',
      'Curadoria de mobiliário solto, têxteis e objetos autorais',
    ],
  },
  {
    id: 'construction-management',
    number: '03',
    title: 'Gestão de Obras',
    tagline: 'Planejamento & Direção Técnica',
    description:
      'Planejamento e acompanhamento da execução de projetos, assegurando rigor técnico, alinhamento estético e transparência em cada fase.',
    image: ARCHITECTURAL_DETAILS_IMAGE,
    imageAlt:
      'Detalhe construtivo de encontro entre pedra travertino, marcenaria em nogueira, iluminação linear e corrimão em bronze',
    mappedPlanId: 'full',
    idealFor: 'Proprietários que buscam tranquilidade e fidelidade absoluta do canteiro ao projeto.',
    deliverables: [
      'Cronograma físico-financeiro e mapa de concorrência de fornecedores',
      'Visitas técnicas periódicas e conferência de alinhamento construtivo',
      'Coordenação de equipes especializadas e controle de qualidade',
      'Recebimento técnico de acabamentos e vistoria final de entrega',
    ],
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'casa-horizonte',
    index: '01',
    name: 'Casa Horizonte',
    category: 'architecture',
    categoryLabel: 'Arquitetura · Portfólio Fictício',
    locationLabel: 'Estudo Conceitual · Encosta Atlântica',
    shortDescription:
      'Residência contemporânea com integração entre arquitetura e paisagem.',
    monographSummary:
      'Projeto demonstrativo concebido para dialogar com a topografia inclinada por meio de um grande plano horizontal em balanço, permitindo continuidade visual entre a área social e a linha do vale.',
    image: '/src/assets/images/nordi_architecture_nature_1797032004698.jpg',
    imageAlt:
      'Casa Horizonte — residência minimalista em concreto e vidro integrada à encosta natural ao pôr do sol',
    aspectClass: 'md:col-span-7',
    specifications: {
      area: '640 m² (Demonstrativo)',
      concept: 'Volume horizontal em concreto aparente e panos de vidro contínuos',
      materials: ['Concreto ripado', 'Vidro insulado baixo emissivo', 'Pedra natural escovada'],
    },
  },
  {
    id: 'villa-serena',
    index: '02',
    name: 'Villa Serena',
    category: 'full-build',
    categoryLabel: 'Arquitetura & Interiores · Portfólio Fictício',
    locationLabel: 'Estudo Conceitual · Pátio Contemporâneo',
    shortDescription:
      'Casa de alto padrão com grandes superfícies de vidro e materiais naturais.',
    monographSummary:
      'Conceito demonstrativo articulado em L ao redor de um espelho d’água silencioso. A composição equilibra calcário claro, madeira carbonizada e esquadrias de pé-direito duplo que diluem o limite entre jardim e estar.',
    image: '/src/assets/images/nordi_portfolio_pavilion_1797032006295.jpg',
    imageAlt:
      'Villa Serena — residência em pedra natural, madeira escura e átrio envidraçado diante de espelho d’água',
    aspectClass: 'md:col-span-5',
    specifications: {
      area: '780 m² (Demonstrativo)',
      concept: 'Implantação em pátio com átrio duplo e espelho d’água central',
      materials: ['Calcário travertino bruto', 'Madeira carbonizada', 'Aço anodizado escuro'],
    },
  },
  {
    id: 'casa-elemento',
    index: '03',
    name: 'Casa Elemento',
    category: 'interiors',
    categoryLabel: 'Interiores & Luz · Portfólio Fictício',
    locationLabel: 'Estudo Conceitual · Pavilhão Urbano',
    shortDescription:
      'Arquitetura minimalista com concreto, madeira e iluminação natural.',
    monographSummary:
      'Exercício demonstrativo de atmosfera tátil e precisão geométrica. Brises de nogueira filtram a luz zenital ao longo do dia, desenhando sombras dinâmicas sobre planos de concreto arquitetônico e pedra fosca.',
    image: '/src/assets/images/portfolio_casa_elemento_1797031399991.jpg',
    imageAlt: 'Casa Elemento — galeria minimalista de concreto com pérgola de madeira e luz natural',
    aspectClass: 'md:col-span-5',
    specifications: {
      area: '490 m² (Demonstrativo)',
      concept: 'Galeria axial guiada por iluminação zenital e ritmo estrutural aparente',
      materials: ['Concreto liso pigmentado', 'Nogueira americana', 'Basalto flameado'],
    },
  },
  {
    id: 'residence-aurora',
    index: '04',
    name: 'Residência Aurora',
    category: 'full-build',
    categoryLabel: 'Experiência Completa · Portfólio Fictício',
    locationLabel: 'Estudo Conceitual · Refúgio Contemporâneo',
    shortDescription:
      'Residência contemporânea com piscina e espaços externos integrados.',
    monographSummary:
      'Proposta demonstrativa voltada ao convívio ao ar livre. O pavilhão social abre-se integralmente por meio de folhas de vidro retráteis, unindo sala, lareira externa e piscina de borda infinita refletindo o pôr do sol.',
    image: '/src/assets/images/nordi_exterior_sunset_1797032004714.jpg',
    imageAlt:
      'Residência Aurora — residência contemporânea com piscina de borda infinita refletindo o pôr do sol',
    aspectClass: 'md:col-span-7',
    specifications: {
      area: '850 m² (Demonstrativo)',
      concept: 'Pavilhão permeável com cobertura esbelta e terraço integrado',
      materials: ['Pedra natural escura', 'Carvalho europeu', 'Perfis metálicos em preto fosco'],
    },
  },
];

export const DIFFERENTIALS = [
  {
    number: '01',
    title: 'Design personalizado',
    description: 'Soluções desenhadas do zero para o seu estilo de vida, sem fórmulas repetidas.',
  },
  {
    number: '02',
    title: 'Planejamento inteligente',
    description: 'Compatibilização rigorosa que antecipa decisões técnicas antes do início da obra.',
  },
  {
    number: '03',
    title: 'Seleção criteriosa de materiais',
    description: 'Pedras naturais, madeiras certificadas e metais nobres com envelhecimento elegante.',
  },
  {
    number: '04',
    title: 'Integração entre estética e funcionalidade',
    description: 'Beleza atemporal sustentada por circulação fluida, acústica e eficiência térmica.',
  },
  {
    number: '05',
    title: 'Atenção aos detalhes',
    description: 'Encontros de materiais, iluminação indireta e marcenaria resolvidos em escala milimétrica.',
  },
  {
    number: '06',
    title: 'Acompanhamento profissional',
    description: 'Presença técnica contínua para assegurar que a obra reflita fielmente o conceito aprovado.',
  },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'gabriel-martins',
    name: 'Gabriel Martins',
    role: 'Diretor Criativo',
    focus: 'Conceito Arquitetônico & Direção Criativa',
    bio: 'Perfil fictício demonstrativo. Lidera a visão conceitual do estúdio, conduzindo a relação entre geometria estrutural, paisagem e proporção espacial.',
    monogram: 'GM',
    portraitVariant: 'gabriel',
    portraitImage: '/src/assets/images/gabriel_martins_portrait_1797032788397.jpg',
    portraitAlt:
      'Retrato editorial de Gabriel Martins, Diretor Criativo fictício do ATELIER NÓRDI, em camisa preta minimalista no estúdio de arquitetura',
  },
  {
    id: 'helena-duarte',
    name: 'Helena Duarte',
    role: 'Arquiteta Sênior',
    focus: 'Desenvolvimento Executivo & Tecnologia Construtiva',
    bio: 'Perfil fictício demonstrativo. Coordena o detalhamento técnico, a compatibilização de engenharia e o acompanhamento de execução em obra.',
    monogram: 'HD',
    portraitVariant: 'helena',
    portraitImage: '/src/assets/images/helena_duarte_portrait_1797032866535.jpg',
    portraitAlt:
      'Retrato editorial de Helena Duarte, Arquiteta Sênior fictícia do ATELIER NÓRDI, em blazer bege sobre blusa marfim em estúdio de arquitetura minimalista',
  },
  {
    id: 'rafael-costa',
    name: 'Rafael Costa',
    role: 'Designer de Interiores',
    focus: 'Design de Interiores, Iluminação & Materialidade',
    bio: 'Perfil fictício demonstrativo. Assina a curadoria de superfícies naturais, marcenaria autoral e composição luminotécnica dos ambientes.',
    monogram: 'RC',
    portraitVariant: 'rafael',
    portraitImage: '/src/assets/images/rafael_costa_portrait_1797032947795.jpg',
    portraitAlt:
      'Retrato editorial de Rafael Costa, Designer de Interiores fictício do ATELIER NÓRDI, em suéter bordô minimalista em estúdio de arquitetura contemporânea',
  },
];

export const PLAN_OPTIONS: PlanOption[] = [
  {
    id: 'essential',
    name: 'PROJETO ESSENCIAL',
    subtitle: 'Direção Conceitual',
    highlighted: false,
    scopeSummary: 'Ideal para quem deseja validar o partido arquitetônico e o potencial do terreno.',
    items: [
      'Estudo preliminar.',
      'Conceito arquitetônico.',
      'Desenvolvimento inicial.',
    ],
    mappedProjectType: 'Projeto Essencial',
  },
  {
    id: 'complete',
    name: 'ARQUITETURA COMPLETA',
    subtitle: 'Escopo Arquitetônico Integral',
    highlighted: true,
    recommendedLabel: 'Escopo Recomendado',
    scopeSummary: 'Documentação completa para aprovar, orçar e construir com clareza técnica absoluta.',
    items: [
      'Projeto arquitetônico.',
      'Projeto executivo.',
      'Visualizações 3D.',
      'Detalhamento técnico.',
    ],
    mappedProjectType: 'Arquitetura Completa',
  },
  {
    id: 'full',
    name: 'EXPERIÊNCIA COMPLETA',
    subtitle: 'Arquitetura, Interiores & Obra',
    highlighted: false,
    scopeSummary: 'Experiência contínua do primeiro esboço à ambientação final e direção executiva.',
    items: [
      'Projeto arquitetônico.',
      'Design de interiores.',
      'Planejamento.',
      'Acompanhamento de execução.',
    ],
    mappedProjectType: 'Experiência Completa',
  },
];

export const TESTIMONIAL_EXAMPLES: TestimonialExample[] = [
  {
    id: 'demo-testimonial-1',
    quote:
      'Espaço reservado para depoimento real de cliente sobre a clareza do processo criativo, precisão dos estudos 3D e tranquilidade durante a etapa executiva.',
    authorLabel: 'Depoimento Demonstrativo 01',
    contextLabel: 'Exemplo ilustrativo de portfólio · Residência Contemporânea',
  },
  {
    id: 'demo-testimonial-2',
    quote:
      'Área preparada para relato autêntico destacando a curadoria de materiais naturais, a iluminação equilibrada e o rigor técnico no acompanhamento de obra.',
    authorLabel: 'Depoimento Demonstrativo 02',
    contextLabel: 'Exemplo ilustrativo de portfólio · Arquitetura & Interiores',
  },
  {
    id: 'demo-testimonial-3',
    quote:
      'Modelo demonstrativo destinado a avaliações futuras sobre comunicação transparente, cumprimento de etapas planejadas e cuidado em cada detalhe construtivo.',
    authorLabel: 'Depoimento Demonstrativo 03',
    contextLabel: 'Exemplo ilustrativo de portfólio · Gestão Completa',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Como funciona o desenvolvimento de um projeto arquitetônico?',
    answer:
      'O trabalho segue quatro etapas estruturadas: Descoberta (entrevista inicial e análise do terreno), Conceito (partido arquitetônico e volumetria em 3D), Desenvolvimento (projeto executivo e caderno de detalhamento) e Construção (acompanhamento técnico conforme o escopo escolhido).',
  },
  {
    id: 'faq-2',
    question: 'Vocês desenvolvem projetos personalizados?',
    answer:
      'Sim. Todo projeto do ATELIER NÓRDI é concebido exclusivamente para o terreno, a orientação solar e a rotina de cada família ou investidor, sem modelos pré-prontos.',
  },
  {
    id: 'faq-3',
    question: 'É possível contratar apenas o projeto de interiores?',
    answer:
      'Sim. Nosso núcleo de Design de Interiores atua tanto em residências desenvolvidas pelo estúdio quanto em imóveis já construídos que buscam nova linguagem material, marcenaria sob medida e luminotécnica.',
  },
  {
    id: 'faq-4',
    question: 'Como funciona o orçamento?',
    answer:
      'Os valores são apresentados sob proposta personalizada após uma reunião inicial de diagnóstico, considerando metragem estimada, complexidade do terreno e nível de acompanhamento desejado.',
  },
  {
    id: 'faq-5',
    question: 'O escritório acompanha a execução da obra?',
    answer:
      'Sim. Nos escopos que incluem Gestão de Obras ou Experiência Completa, realizamos planejamento de etapas, compatibilização com fornecedores e visitas técnicas periódicas para resguardar o projeto.',
  },
  {
    id: 'faq-6',
    question: 'Como posso começar meu projeto?',
    answer:
      'Basta preencher o formulário de solicitação abaixo informando o tipo de escopo desejado e uma breve descrição da sua ideia ou terreno. Nossa equipe retorna para agendar uma conversa inicial.',
  },
];

export const PROJECT_TYPE_OPTIONS = [
  'Projeto Essencial',
  'Arquitetura Completa',
  'Experiência Completa',
  'Design de Interiores',
  'Gestão de Obras',
] as const;

export const DEMO_CONTACT_INFO = {
  notice: 'Dados de contato fictícios para demonstração de portfólio.',
  studioAddress: 'Av. Europa, 420 — Jardins, São Paulo · SP (Endereço Fictício)',
  email: 'estudio@ateliernordi.demo',
  phone: '+55 (11) 0000-0000 (Demonstrativo)',
  hours: 'Segunda a Sexta · 09h às 18h',
} as const;
