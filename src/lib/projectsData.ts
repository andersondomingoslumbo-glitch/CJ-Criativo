export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  year: string;
  isDemo: true;
  shortDescription: string;
  description: string;
  scope: string[];
  outcomes: string[];
  image: string;
}

export const DEMO_PROJECTS: ProjectItem[] = [
  {
    slug: 'conceito-identidade-corporativa',
    title: 'Sistema de Identidade Corporativa',
    category: 'Design e Gráfica',
    categorySlug: 'design-grafica',
    year: 'Demonstrativo',
    isDemo: true,
    shortDescription:
      'Conceito demonstrativo de arquitetura de marca, papelaria executiva e manual visual.',
    description:
      'Este estudo demonstrativo ilustra a abordagem da CJ Criativo na construção de sistemas de identidade visual preparados para aplicação consistente em suportes físicos e digitais.',
    scope: [
      'Arquitetura visual e regras tipográficas.',
      'Definição cromática de alto contraste.',
      'Aplicações institucionais e guias de uso.',
    ],
    outcomes: [
      'Item demonstrativo — sem métricas reais associadas.',
      'Apresenta o padrão visual adotado pela CJ Criativo em projetos de marca.',
    ],
    image: '/src/assets/images/service_design_comunicacao_1798410245609.jpg',
  },
  {
    slug: 'conceito-plataforma-institucional',
    title: 'Plataforma Web Institucional',
    category: 'Tecnologia',
    categorySlug: 'tecnologia',
    year: 'Demonstrativo',
    isDemo: true,
    shortDescription:
      'Exemplo demonstrativo de website responsivo orientado à conversão e clareza editorial.',
    description:
      'Modelo demonstrativo concebido para mostrar como estruturamos websites institucionais rápidos, responsivos e preparados para captação de propostas comerciais.',
    scope: [
      'Interface modular adaptada a dispositivos móveis.',
      'Arquitetura orientada a SEO técnico.',
      'Integração direta com canais de atendimento.',
    ],
    outcomes: [
      'Item demonstrativo — sem resultados comerciais declarados.',
      'Demonstra o padrão de engenharia e design aplicado pela CJ Criativo.',
    ],
    image: '/src/assets/images/service_digital_web_1798410246192.jpg',
  },
  {
    slug: 'conceito-portal-gestao-cliente',
    title: 'Portal de Acompanhamento de Cliente',
    category: 'Tecnologia',
    categorySlug: 'tecnologia',
    year: 'Demonstrativo',
    isDemo: true,
    shortDescription:
      'Protótipo demonstrativo de área privada para gestão de pedidos, propostas e documentos.',
    description:
      'Apresentação demonstrativa da estrutura tecnológica utilizada para oferecer acompanhamento transparente entre equipa e cliente em ambientes seguros.',
    scope: [
      'Autenticação e controlo de acesso por utilizador.',
      'Painel de acompanhamento de pedidos e projetos.',
      'Centralização de documentos e histórico de suporte.',
    ],
    outcomes: [
      'Item demonstrativo — utilizado apenas para ilustração visual.',
      'Reflete a arquitetura implementada no próprio ecossistema da CJ Criativo.',
    ],
    image: '/src/assets/images/service_tech_software_1798410247101.jpg',
  },
  {
    slug: 'conceito-automacao-operacional',
    title: 'Infraestrutura e Suporte Técnico',
    category: 'Informática e Suporte Técnico',
    categorySlug: 'informatica-suporte-tecnico',
    year: 'Demonstrativo',
    isDemo: true,
    shortDescription:
      'Estudo demonstrativo de organização de redes, equipamentos e continuidade técnica.',
    description:
      'Exemplo demonstrativo focado na organização de infraestrutura tecnológica, redes e suporte operacional para ambientes profissionais.',
    scope: [
      'Mapeamento de redes e equipamentos.',
      'Organização de rotinas digitais e suporte.',
      'Boas práticas de segurança e continuidade.',
    ],
    outcomes: [
      'Item demonstrativo — aguarda publicação de casos reais aprovados.',
      'Ilustra a capacidade técnica integrada da CJ Criativo.',
    ],
    image: '/src/assets/images/service_automation_it_1798410246207.jpg',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return DEMO_PROJECTS.find((p) => p.slug === slug);
}
