export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  categorySlug: string;
  categoryName: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  benefits: string[];
  included: string[];
  process: string[];
  estimatedTimeline: string;
  pricingNote: string;
  faqs: ServiceFaq[];
  image: string;
}

export interface ServiceCategory {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  shortDescription: string;
  description: string;
  image: string;
  services: ServiceItem[];
}

const IMG_DESIGN = '/src/assets/images/service_design_comunicacao_1798410245609.jpg';
const IMG_DIGITAL = '/src/assets/images/service_digital_web_1798410246192.jpg';
const IMG_TECH = '/src/assets/images/service_tech_software_1798410247101.jpg';
const IMG_AUTOMATION = '/src/assets/images/service_automation_it_1798410246207.jpg';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'design-comunicacao',
    index: '01',
    name: 'Design e Comunicação',
    tagline: 'Identidade consistente e comunicação com propósito.',
    shortDescription: 'Identidade visual, direção gráfica e materiais institucionais que fortalecem a credibilidade da sua marca.',
    description:
      'Criamos sistemas visuais sólidos e comunicação clara para empresas, empreendedores e instituições que pretendem posicionar-se com profissionalismo no mercado angolano e internacional.',
    image: IMG_DESIGN,
    services: [
      {
        slug: 'identidade-visual',
        categorySlug: 'design-comunicacao',
        categoryName: 'Design e Comunicação',
        title: 'Identidade Visual e Branding',
        shortDescription: 'Construção completa da marca, logótipo, paleta, tipografia e manual de normas.',
        detailedDescription:
          'Desenvolvemos identidades visuais estratégicas pensadas para escalar em meios digitais, impressos e institucionais. Cada decisão visual responde aos objetivos de posicionamento e clareza da sua organização.',
        benefits: [
          'Reconhecimento imediato e consistência em todos os canais.',
          'Documentação organizada para equipas e fornecedores.',
          'Base visual preparada para crescimento e expansão.',
        ],
        included: [
          'Diagnóstico inicial e direção criativa.',
          'Logótipo principal, variações e versões cromáticas.',
          'Sistema tipográfico, paleta de cores e elementos de apoio.',
          'Manual de identidade visual em formato digital.',
          'Ficheiros finais preparados para impressão e meios digitais.',
        ],
        process: [
          'Reunião de briefing e análise do contexto da marca.',
          'Definição da direção criativa e proposta conceitual.',
          'Refinamento técnico com validação do cliente.',
          'Entrega organizada de todos os ficheiros e manual.',
        ],
        estimatedTimeline: 'Definido após análise do âmbito',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'Recebo os ficheiros editáveis da marca?',
            answer: 'Sim. Todos os ficheiros finais são entregues nos formatos vetoriais e digitais adequados à utilização profissional.',
          },
          {
            question: 'É possível renovar uma marca já existente?',
            answer: 'Sim. Realizamos tanto criação de raiz como processos de evolução e rebranding de marcas existentes.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'comunicacao-institucional',
        categorySlug: 'design-comunicacao',
        categoryName: 'Design e Comunicação',
        title: 'Design Editorial e Comunicação Institucional',
        shortDescription: 'Apresentações executivas, perfis de empresa, relatórios e peças de campanha.',
        detailedDescription:
          'Transformamos informação técnica e empresarial em apresentações e publicações claras, organizadas e alinhadas com a identidade da sua organização.',
        benefits: [
          'Maior clareza na apresentação de propostas e relatórios.',
          'Imagem profissional em reuniões, concursos e eventos.',
          'Padronização de comunicação interna e externa.',
        ],
        included: [
          'Estruturação hierárquica da informação.',
          'Paginação e direção de arte alinhadas à marca.',
          'Versões otimizadas para ecrã e impressão.',
          'Revisões orientadas à precisão editorial.',
        ],
        process: [
          'Receção de conteúdos e objetivos de comunicação.',
          'Proposta de estrutura visual e ritmo editorial.',
          'Desenvolvimento completo das peças.',
          'Revisão final e exportação nos formatos acordados.',
        ],
        estimatedTimeline: 'Definido conforme extensão do material',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'Podem criar apresentações comerciais editáveis?',
            answer: 'Sim, preparamos versões apresentáveis e editáveis consoante a necessidade da equipa.',
          },
        ],
        image: IMG_DESIGN,
      },
    ],
  },
  {
    slug: 'cj-digital',
    index: '02',
    name: 'CJ Digital',
    tagline: 'Presença digital estruturada para converter e crescer.',
    shortDescription: 'Websites institucionais, experiências digitais, posicionamento em motores de busca e estratégia digital.',
    description:
      'Construímos plataformas digitais rápidas, responsivas e orientadas a resultados reais, preparando a sua empresa para receber clientes e escalar no ambiente online.',
    image: IMG_DIGITAL,
    services: [
      {
        slug: 'websites-institucionais',
        categorySlug: 'cj-digital',
        categoryName: 'CJ Digital',
        title: 'Websites Institucionais e Portais',
        shortDescription: 'Sites modernos, responsivos, otimizados para SEO e preparados para integração futura.',
        detailedDescription:
          'Projetamos e desenvolvemos websites com foco em credibilidade, legibilidade em dispositivos móveis, desempenho e geração de contactos comerciais qualificados.',
        benefits: [
          'Experiência fluida em computadores, tablets e smartphones.',
          'Estrutura preparada para SEO e expansão de módulos.',
          'Integração direta com canais de atendimento como WhatsApp.',
        ],
        included: [
          'Arquitetura de informação e design UI/UX responsivo.',
          'Desenvolvimento front-end otimizado.',
          'Formulários validados e integração com contacto direto.',
          'Configuração base de SEO técnico e metadados sociais.',
        ],
        process: [
          'Levantamento de requisitos e definição de estrutura.',
          'Desenho das interfaces e validação visual.',
          'Desenvolvimento, testes de responsividade e otimização.',
          'Publicação e acompanhamento pós-lançamento.',
        ],
        estimatedTimeline: 'Definido após aprovação da proposta técnica',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'O website funciona bem em telemóveis?',
            answer: 'Sim. Todos os projetos são concebidos e testados com foco prioritário em experiência móvel e redes mais lentas.',
          },
          {
            question: 'Posso adicionar novas áreas no futuro?',
            answer: 'Sim. A arquitetura é modular para permitir evolução gradual sem reconstruir o website.',
          },
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'estrategia-seo-digital',
        categorySlug: 'cj-digital',
        categoryName: 'CJ Digital',
        title: 'SEO e Estratégia de Presença Digital',
        shortDescription: 'Otimização técnica, arquitetura de conteúdos e orientação para visibilidade digital.',
        detailedDescription:
          'Estruturamos a presença digital da sua marca para melhorar a descoberta orgânica, a clareza da oferta e a conversão de visitantes em oportunidades reais.',
        benefits: [
          'Maior clareza de posicionamento nos motores de pesquisa.',
          'Comunicação digital alinhada ao público-alvo.',
          'Acompanhamento estruturado de melhorias contínuas.',
        ],
        included: [
          'Diagnóstico técnico e estrutural da presença atual.',
          'Recomendações práticas de conteúdo e experiência.',
          'Otimização de títulos, descrições e dados estruturados.',
          'Plano de ações prioritárias.',
        ],
        process: [
          'Auditoria inicial da presença digital.',
          'Priorização de oportunidades com maior impacto.',
          'Implementação orientada e acompanhamento.',
        ],
        estimatedTimeline: 'Definido por ciclo de acompanhamento',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'Os resultados de SEO são imediatos?',
            answer: 'As melhorias técnicas têm impacto estrutural rápido; o crescimento orgânico consolida-se ao longo do tempo.',
          },
        ],
        image: IMG_DIGITAL,
      },
    ],
  },
  {
    slug: 'cj-tech',
    index: '03',
    name: 'CJ Tech',
    tagline: 'Engenharia e soluções tecnológicas à medida do negócio.',
    shortDescription: 'Aplicações web, portais de cliente, sistemas internos e desenvolvimento de software personalizado.',
    description:
      'Criamos aplicações fiáveis e seguras para resolver desafios operacionais reais, ligar equipas e oferecer melhores experiências aos seus clientes.',
    image: IMG_TECH,
    services: [
      {
        slug: 'aplicacoes-e-sistemas-web',
        categorySlug: 'cj-tech',
        categoryName: 'CJ Tech',
        title: 'Aplicações Web e Sistemas à Medida',
        shortDescription: 'Portais de cliente, plataformas de gestão e ferramentas internas desenhadas para o seu fluxo.',
        detailedDescription:
          'Transformamos processos dispersos em plataformas digitais organizadas, seguras e acessíveis a partir de qualquer dispositivo, com controlo de permissões e escalabilidade.',
        benefits: [
          'Centralização de pedidos, documentos e acompanhamento.',
          'Segurança e separação rigorosa de dados por utilizador.',
          'Arquitetura preparada para evoluir com a empresa.',
        ],
        included: [
          'Análise funcional e arquitetura do sistema.',
          'Desenvolvimento de interface e regras de negócio.',
          'Autenticação segura e proteção de rotas privadas.',
          'Testes de qualidade e documentação de utilização.',
        ],
        process: [
          'Mapeamento do processo e definição de requisitos.',
          'Prototipagem funcional e validação com o cliente.',
          'Desenvolvimento iterativo com demonstrações.',
          'Implementação, formação e suporte técnico.',
        ],
        estimatedTimeline: 'Definido por fases no caderno técnico',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'Os sistemas podem crescer por fases?',
            answer: 'Sim. Trabalhamos com entregas modulares para validar valor rapidamente e evoluir com segurança.',
          },
        ],
        image: IMG_TECH,
      },
    ],
  },
  {
    slug: 'cj-automation',
    index: '04',
    name: 'CJ Automation',
    tagline: 'Menos tarefas repetitivas, mais tempo para decisões estratégicas.',
    shortDescription: 'Automação de fluxos comerciais, integração entre ferramentas e otimização de processos internos.',
    description:
      'Desenhamos fluxos automatizados que ligam formulários, comunicação, atendimento e gestão interna para reduzir erros manuais e acelerar o tempo de resposta.',
    image: IMG_AUTOMATION,
    services: [
      {
        slug: 'automacao-de-processos',
        categorySlug: 'cj-automation',
        categoryName: 'CJ Automation',
        title: 'Automação de Fluxos e Integrações',
        shortDescription: 'Ligação inteligente entre formulários, atendimento, CRM, e-mail e relatórios.',
        detailedDescription:
          'Identificamos gargalos operacionais no dia a dia da empresa e implementamos automações fiáveis que asseguram consistência no atendimento e na organização da informação.',
        benefits: [
          'Redução de trabalho manual repetitivo.',
          'Respostas mais rápidas a pedidos de clientes.',
          'Maior rastreabilidade entre equipa comercial e operação.',
        ],
        included: [
          'Diagnóstico dos fluxos atuais.',
          'Desenho técnico das integrações necessárias.',
          'Configuração, testes e validação com casos reais.',
          'Documentação simples de operação e manutenção.',
        ],
        process: [
          'Identificação das rotinas críticas.',
          'Desenho da solução de automação.',
          'Implementação e validação assistida.',
          'Acompanhamento de estabilidade.',
        ],
        estimatedTimeline: 'Definido consoante integrações envolvidas',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'É preciso mudar todas as ferramentas atuais?',
            answer: 'Não. Sempre que possível integramos e otimizamos as ferramentas que a sua equipa já utiliza.',
          },
        ],
        image: IMG_AUTOMATION,
      },
    ],
  },
  {
    slug: 'cj-it-solutions',
    index: '05',
    name: 'CJ IT Solutions',
    tagline: 'Infraestrutura digital organizada, segura e estável.',
    shortDescription: 'Apoio técnico especializado, configuração de ambientes digitais, segurança e continuidade operacional.',
    description:
      'Apoiamos empresas e profissionais na organização técnica dos seus ambientes de trabalho digitais, garantindo maior estabilidade, proteção e eficiência operacional.',
    image: IMG_AUTOMATION,
    services: [
      {
        slug: 'suporte-e-consultoria-ti',
        categorySlug: 'cj-it-solutions',
        categoryName: 'CJ IT Solutions',
        title: 'Consultoria e Apoio Técnico em TI',
        shortDescription: 'Orientação técnica para modernização digital, segurança de contas e estrutura tecnológica.',
        detailedDescription:
          'Prestamos apoio consultivo e técnico para ajudar organizações a tomar decisões seguras na adoção de ferramentas digitais, organização de acessos e boas práticas tecnológicas.',
        benefits: [
          'Decisões tecnológicas alinhadas ao orçamento e objetivo.',
          'Organização de acessos e boas práticas de segurança.',
          'Apoio próximo para resolução de necessidades técnicas.',
        ],
        included: [
          'Avaliação técnica da estrutura atual.',
          'Recomendações práticas de segurança e organização.',
          'Plano de suporte e acompanhamento conforme necessidade.',
        ],
        process: [
          'Levantamento técnico inicial.',
          'Plano de ação e priorização.',
          'Execução assistida e suporte contínuo.',
        ],
        estimatedTimeline: 'Definido conforme plano de apoio',
        pricingNote: 'Sob consulta · Tabela comercial 2027 em definição',
        faqs: [
          {
            question: 'Atendem pequenas empresas e empreendedores?',
            answer: 'Sim. As soluções são ajustadas à dimensão e fase de maturidade de cada organização.',
          },
        ],
        image: IMG_AUTOMATION,
      },
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((cat) => cat.services);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.slug === slug);
}
