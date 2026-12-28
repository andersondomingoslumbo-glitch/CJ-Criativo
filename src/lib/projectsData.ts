export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  isDemo: boolean;
  shortDescription: string;
  description: string;
  scope: string[];
  outcomes: string[];
  image: string;
  gallery?: string[];
}

export const DEMO_PROJECTS: ProjectItem[] = [
  {
    slug: 'conceito-website-consultoria-juridica',
    title: 'Conceito de Website — Consultoria Jurídica',
    category: 'Tecnologia',
    categorySlug: 'tecnologia',
    isDemo: true,
    shortDescription:
      'Demonstração de website institucional estruturado para credibilidade, áreas de actuação e contacto directo.',
    description:
      'Modelo demonstrativo concebido para ilustrar como estruturamos websites institucionais de serviços especializados, priorizando leitura clara, confiança visual e adaptação móvel.',
    scope: [
      'Arquitetura institucional limpa e hierarquia tipográfica clara.',
      'Secções dedicadas a áreas de actuação e pedido de contacto.',
      'Adaptação responsiva a telemóveis, tablets e computadores.',
    ],
    outcomes: [
      'Demonstração conceptual — não representa cliente real contratado.',
      'Sem métricas comerciais declaradas.',
    ],
    image: '/src/assets/images/service_digital_web_1798410246192.jpg',
    gallery: [
      '/src/assets/images/catalog_ecommerce_web_1798466720906.jpg',
    ],
  },
  {
    slug: 'sistema-identidade-visual-corporativa',
    title: 'Sistema de Identidade Visual Corporativa',
    category: 'Design & Gráfica',
    categorySlug: 'design-grafica',
    isDemo: true,
    shortDescription:
      'Demonstração de arquitectura visual corporativa com logótipo, paleta de cores e papelaria executiva.',
    description:
      'Estudo demonstrativo focado na consistência visual entre logótipo, cartões de visita, materiais institucionais e comunicação digital.',
    scope: [
      'Definição cromática de alto contraste e tipografia de apoio.',
      'Aplicações em cartões de visita e documentos institucionais.',
      'Orientações básicas de coerência visual.',
    ],
    outcomes: [
      'Demonstração conceptual — não atribuída a nenhuma empresa real.',
      'Ilustra o padrão visual aplicado pela CJ Criativo.',
    ],
    image: '/src/assets/images/catalog_branding_print_1798466722205.jpg',
  },
  {
    slug: 'sistema-marca-comercial-ponto-venda',
    title: 'Sistema de Marca Comercial e Ponto de Venda',
    category: 'Design & Gráfica',
    categorySlug: 'design-grafica',
    isDemo: true,
    shortDescription:
      'Demonstração de peças promocionais, banners e sinalética comercial integradas para divulgação local.',
    description:
      'Conceito demonstrativo desenvolvido para exemplificar como diferentes materiais comerciais — flyers, cartazes, lonas e artes digitais — comunicam em conjunto.',
    scope: [
      'Sistema gráfico para materiais promocionais e ponto de venda.',
      'Adaptação para formatos digitais e impressão de grande formato.',
      'Hierarquia pensada para leitura rápida à distância.',
    ],
    outcomes: [
      'Demonstração conceptual — sem associação a cliente real.',
    ],
    image: '/src/assets/images/service_design_comunicacao_1798410245609.jpg',
  },
  {
    slug: 'identidade-institucional-manual-basico',
    title: 'Identidade Institucional e Manual Básico',
    category: 'Design & Gráfica',
    categorySlug: 'design-grafica',
    isDemo: true,
    shortDescription:
      'Demonstração de manual básico de marca reunindo regras de aplicação, margens e versões do logótipo.',
    description:
      'Apresentação demonstrativa da documentação visual que apoia equipas internas e fornecedores a utilizar uma identidade de forma correcta.',
    scope: [
      'Versões principais e monocromáticas da marca.',
      'Regras básicas de cor, contraste e tipografia.',
      'Exemplos práticos de aplicação correcta.',
    ],
    outcomes: [
      'Demonstração conceptual — não representa trabalho contratado.',
    ],
    image: '/src/assets/images/hero_cj_studio_1798410244518.jpg',
  },
  {
    slug: 'conceito-logotipo-geometrico',
    title: 'Conceito de Logotipo Geométrico',
    category: 'Design & Gráfica',
    categorySlug: 'design-grafica',
    isDemo: true,
    shortDescription:
      'Estudo visual demonstrativo baseado em construção geométrica limpa e elevada versatilidade.',
    description:
      'Demonstração de processo criativo focado em formas simples, boa leitura em tamanhos reduzidos e adaptabilidade entre ecrãs e suportes impressos.',
    scope: [
      'Construção simbólica minimalista e equilibrada.',
      'Validação de legibilidade em fundos claros e escuros.',
    ],
    outcomes: [
      'Demonstração conceptual — não atribuída a nenhuma marca existente.',
    ],
    image: '/src/assets/images/service_tech_software_1798410247101.jpg',
  },
  {
    slug: 'conceito-logotipo-tecnologico',
    title: 'Conceito de Logotipo Tecnológico',
    category: 'Tecnologia',
    categorySlug: 'tecnologia',
    isDemo: true,
    shortDescription:
      'Estudo visual demonstrativo orientado para projectos digitais, plataformas e iniciativas tecnológicas.',
    description:
      'Conceito demonstrativo que explora tipografia contemporânea e contraste marcado para ambientes digitais e interfaces modernas.',
    scope: [
      'Direcção visual alinhada ao sector tecnológico.',
      'Versões adequadas a ícones, avatares e cabeçalhos web.',
    ],
    outcomes: [
      'Demonstração conceptual — utilizada apenas para ilustração.',
    ],
    image: '/src/assets/images/catalog_marketing_social_1798466721112.jpg',
  },
  {
    slug: 'modelo-curriculo-editorial',
    title: 'Modelo de Currículo Editorial',
    category: 'Documentos',
    categorySlug: 'documentos-emprego',
    isDemo: true,
    shortDescription:
      'Demonstração de currículo limpo e estruturado com foco em clareza editorial e leitura rápida.',
    description:
      'Modelo demonstrativo concebido para ilustrar a organização de formação, experiências reais e competências sem poluição visual.',
    scope: [
      'Hierarquia tipográfica clara e espaçamento equilibrado.',
      'Adequado a envio digital em PDF ou impressão.',
    ],
    outcomes: [
      'Demonstração conceptual — sem dados de candidatos reais.',
    ],
    image: '/src/assets/images/catalog_documents_cv_1798466721765.jpg',
  },
  {
    slug: 'modelo-curriculo-corporativo',
    title: 'Modelo de Currículo Corporativo',
    category: 'Documentos',
    categorySlug: 'documentos-emprego',
    isDemo: true,
    shortDescription:
      'Demonstração de currículo formal preparado para candidaturas empresariais e compatibilidade ATS.',
    description:
      'Exemplo demonstrativo focado em sobriedade, leitura directa por recrutadores e estrutura compatível com triagem digital.',
    scope: [
      'Secções padronizadas e objectivas.',
      'Foco em leitura limpa sem elementos gráficos desnecessários.',
    ],
    outcomes: [
      'Demonstração conceptual — sem associação a cliente real.',
    ],
    image: '/src/assets/images/about_institutional_cj_1798410247537.jpg',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return DEMO_PROJECTS.find((p) => p.slug === slug);
}
