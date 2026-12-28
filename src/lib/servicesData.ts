export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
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
  code: string;
  name: string;
  shortDescription: string;
  description: string;
  subcategories: string[];
  image: string;
  services: ServiceItem[];
}

const IMG_DESIGN = '/src/assets/images/service_design_comunicacao_1798410245609.jpg';
const IMG_DIGITAL = '/src/assets/images/service_digital_web_1798410246192.jpg';
const IMG_TECH = '/src/assets/images/service_tech_software_1798410247101.jpg';
const IMG_AUTOMATION = '/src/assets/images/service_automation_it_1798410246207.jpg';
const IMG_ABOUT = '/src/assets/images/about_institutional_cj_1798410247537.jpg';
const IMG_HERO = '/src/assets/images/hero_cj_studio_1798410244518.jpg';

const PRICING_NOTE = 'Sob consulta · Valores apresentados após análise do pedido';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'tecnologia',
    code: 'A',
    name: 'Tecnologia',
    shortDescription: 'Websites profissionais, sistemas empresariais, IA, automação e soluções digitais.',
    description:
      'Desenvolvemos soluções tecnológicas orientadas à fiabilidade, escalabilidade e organização operacional para empresas, empreendedores e instituições.',
    subcategories: [
      'Criação de websites e plataformas',
      'Sistemas e software empresarial',
      'Inteligência artificial e automação',
      'Soluções digitais empresariais',
    ],
    image: IMG_TECH,
    services: [
      {
        slug: 'criacao-de-sites-profissionais',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Criação de websites e plataformas',
        title: 'Criação de Sites Profissionais',
        shortDescription:
          'Websites institucionais, landing pages e plataformas web modernas, rápidas e responsivas.',
        detailedDescription:
          'Projetamos e desenvolvemos websites profissionais com foco em credibilidade, legibilidade em dispositivos móveis, desempenho e geração de contactos comerciais qualificados.',
        benefits: [
          'Experiência fluida em computadores, tablets e smartphones.',
          'Estrutura otimizada para motores de pesquisa (SEO).',
          'Integração direta com formulários e atendimento via WhatsApp.',
        ],
        included: [
          'Arquitetura de informação e design responsivo.',
          'Desenvolvimento front-end otimizado.',
          'Formulários com validação e encaminhamento seguro.',
          'Configuração base de SEO técnico e metadados sociais.',
        ],
        process: [
          'Levantamento de objetivos e estrutura do projeto.',
          'Definição visual e validação das páginas.',
          'Desenvolvimento, testes e otimização móvel.',
          'Publicação e acompanhamento inicial.',
        ],
        estimatedTimeline: 'Definido após aprovação da proposta técnica',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O site funciona corretamente em telemóveis?',
            answer: 'Sim. Todos os websites são concebidos e testados para computadores, tablets e smartphones.',
          },
          {
            question: 'É possível expandir o site com novas áreas mais tarde?',
            answer: 'Sim. A estrutura modular permite adicionar páginas e funcionalidades conforme a evolução do negócio.',
          },
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'sistemas-e-software-empresarial',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Sistemas e software empresarial',
        title: 'Sistemas e Software Empresarial',
        shortDescription:
          'Aplicações web, portais de cliente e ferramentas internas à medida dos seus processos.',
        detailedDescription:
          'Criamos sistemas seguros e organizados para centralizar operações, pedidos, documentos e acompanhamento entre equipas e clientes.',
        benefits: [
          'Centralização de dados e redução de tarefas manuais dispersas.',
          'Controlo de permissões e proteção de áreas privadas.',
          'Arquitetura preparada para crescer por fases.',
        ],
        included: [
          'Análise funcional e levantamento de requisitos.',
          'Desenvolvimento de interface e regras de negócio.',
          'Autenticação segura e gestão de acessos.',
          'Testes de qualidade e documentação de uso.',
        ],
        process: [
          'Diagnóstico dos fluxos atuais da organização.',
          'Prototipagem funcional e validação.',
          'Desenvolvimento iterativo com revisões.',
          'Implementação e suporte técnico.',
        ],
        estimatedTimeline: 'Definido por fases no caderno técnico',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Os sistemas podem ser desenvolvidos por etapas?',
            answer: 'Sim. Trabalhamos com entregas modulares para validar resultados de forma segura e gradual.',
          },
        ],
        image: IMG_TECH,
      },
      {
        slug: 'inteligencia-artificial-e-automacao',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Inteligência artificial e automação',
        title: 'Inteligência Artificial e Automação',
        shortDescription:
          'Automação de fluxos comerciais, integrações inteligentes e otimização de rotinas repetitivas.',
        detailedDescription:
          'Implementamos automações práticas e integrações tecnológicas que aceleram respostas, reduzem erros manuais e libertam a sua equipa para decisões estratégicas.',
        benefits: [
          'Menor tempo de resposta em contactos e pedidos.',
          'Redução de trabalho repetitivo e falhas operacionais.',
          'Integração organizada entre formulários, atendimento e gestão.',
        ],
        included: [
          'Mapeamento das rotinas com maior potencial de ganho.',
          'Desenho técnico das automações e integrações.',
          'Configuração, testes e validação real.',
          'Orientação de utilização e estabilidade.',
        ],
        process: [
          'Análise dos processos atuais.',
          'Definição da arquitetura de automação.',
          'Implementação e testes assistidos.',
          'Acompanhamento de desempenho.',
        ],
        estimatedTimeline: 'Definido consoante integrações envolvidas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'É necessário substituir todas as ferramentas atuais?',
            answer: 'Não. Sempre que viável, integramos e otimizamos as ferramentas que a sua equipa já utiliza.',
          },
        ],
        image: IMG_AUTOMATION,
      },
      {
        slug: 'solucoes-digitais-empresariais',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Soluções digitais empresariais',
        title: 'Soluções Digitais Empresariais',
        shortDescription:
          'Consultoria e estruturação digital para modernizar a operação e o atendimento da sua empresa.',
        detailedDescription:
          'Apoiamos organizações na seleção, organização e integração de ferramentas digitais alinhadas à sua realidade operacional e objetivos de negócio.',
        benefits: [
          'Decisões tecnológicas mais seguras e alinhadas ao orçamento.',
          'Processos digitais mais organizados e rastreáveis.',
          'Base estruturada para evolução contínua.',
        ],
        included: [
          'Avaliação da maturidade digital atual.',
          'Plano prático de implementação por prioridades.',
          'Apoio técnico na adoção de plataformas.',
        ],
        process: [
          'Diagnóstico inicial com os responsáveis.',
          'Proposta técnica e cronograma operacional.',
          'Execução acompanhada e validação.',
        ],
        estimatedTimeline: 'Definido após levantamento técnico',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Este serviço serve para pequenas e médias empresas?',
            answer: 'Sim. Adequamos a dimensão da solução às necessidades reais de cada negócio.',
          },
        ],
        image: IMG_HERO,
      },
    ],
  },
  {
    slug: 'design-grafica',
    code: 'B',
    name: 'Design e Gráfica',
    shortDescription: 'Branding, logotipos, design gráfico, materiais publicitários e corporativos.',
    description:
      'Criamos identidades visuais consistentes e peças gráficas profissionais que reforçam a credibilidade da sua marca em meios digitais e impressos.',
    subcategories: [
      'Branding e identidade visual',
      'Design gráfico',
      'Logotipos',
      'Materiais publicitários',
      'Materiais empresariais e corporativos',
    ],
    image: IMG_DESIGN,
    services: [
      {
        slug: 'criacao-de-logotipo-profissional',
        categorySlug: 'design-grafica',
        categoryName: 'Design e Gráfica',
        subcategory: 'Logotipos',
        title: 'Criação de Logotipo Profissional',
        shortDescription:
          'Conceção de logotipo original com versões adaptadas para meios digitais e impressos.',
        detailedDescription:
          'Desenvolvemos logotipos claros, memoráveis e tecnicamente preparados para manter legibilidade em qualquer suporte, desde redes sociais até sinalização e papelaria.',
        benefits: [
          'Imagem profissional e diferenciadora desde o primeiro contacto.',
          'Ficheiros finais preparados para impressão e utilização digital.',
          'Versões monocromáticas, horizontais e reduzidas quando aplicável.',
        ],
        included: [
          'Briefing e estudo de posicionamento.',
          'Desenvolvimento de proposta conceitual.',
          'Ajustes orientados com validação do cliente.',
          'Entrega nos formatos finais de uso profissional.',
        ],
        process: [
          'Recolha de briefing e referências da marca.',
          'Criação e apresentação do conceito.',
          'Refinamento técnico final.',
          'Entrega organizada dos ficheiros.',
        ],
        estimatedTimeline: 'Definido conforme âmbito aprovado',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Recebo o logotipo em fundo transparente e formato vetorial?',
            answer: 'Sim. Entregamos versões adequadas tanto para uso digital como para gráfica profissional.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'identidade-visual-e-branding',
        categorySlug: 'design-grafica',
        categoryName: 'Design e Gráfica',
        subcategory: 'Branding e identidade visual',
        title: 'Branding e Identidade Visual',
        shortDescription:
          'Sistema visual completo com logotipo, paleta de cores, tipografia e manual de marca.',
        detailedDescription:
          'Estruturamos a identidade visual completa da sua empresa ou projeto para assegurar coerência em toda a comunicação institucional e comercial.',
        benefits: [
          'Consistência visual em todos os pontos de contacto.',
          'Normas claras para equipas internas e fornecedores.',
          'Fortalecimento do reconhecimento e confiança da marca.',
        ],
        included: [
          'Sistema de logotipo e variações.',
          'Paleta cromática e hierarquia tipográfica.',
          'Elementos gráficos de apoio.',
          'Manual prático de identidade visual.',
        ],
        process: [
          'Diagnóstico estratégico da marca.',
          'Direção criativa e construção do sistema visual.',
          'Documentação de normas de aplicação.',
          'Entrega final dos ativos.',
        ],
        estimatedTimeline: 'Definido após análise do âmbito',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'É possível atualizar uma identidade visual antiga?',
            answer: 'Sim. Realizamos processos de modernização preservando o reconhecimento já conquistado.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'materiais-publicitarios',
        categorySlug: 'design-grafica',
        categoryName: 'Design e Gráfica',
        subcategory: 'Materiais publicitários',
        title: 'Materiais Publicitários',
        shortDescription:
          'Panfletos, cartazes, banners, artes para campanhas e peças promocionais.',
        detailedDescription:
          'Criamos peças publicitárias objetivas, com excelente leitura e hierarquia visual para promover produtos, serviços, eventos e campanhas.',
        benefits: [
          'Comunicação direta e atrativa para o público-alvo.',
          'Artes tecnicamente preparadas para gráfica e ecrãs digitais.',
          'Alinhamento total com a identidade da empresa.',
        ],
        included: [
          'Conceção gráfica e composição tipográfica.',
          'Adaptação para os formatos definidos.',
          'Exportação em alta qualidade.',
        ],
        process: [
          'Receção de textos, formatos e objetivo da campanha.',
          'Criação da proposta visual.',
          'Revisão e entrega final.',
        ],
        estimatedTimeline: 'Definido conforme quantidade de peças',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'As artes vão prontas para impressão gráfica?',
            answer: 'Sim. Prepararmos os ficheiros nas dimensões e resolução adequadas para impressão.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'materiais-empresariais-e-corporativos',
        categorySlug: 'design-grafica',
        categoryName: 'Design e Gráfica',
        subcategory: 'Materiais empresariais e corporativos',
        title: 'Design Gráfico e Materiais Corporativos',
        shortDescription:
          'Cartões de visita, papel timbrado, apresentações executivas, perfis de empresa e relatórios.',
        detailedDescription:
          'Desenvolvemos todo o conjunto de materiais gráficos e editoriais que sustentam reuniões comerciais, concursos e comunicação institucional.',
        benefits: [
          'Apresentação empresarial sólida e coerente.',
          'Documentação organizada e fácil de ler.',
          'Padronização da imagem em toda a equipa.',
        ],
        included: [
          'Estruturação editorial e visual do conteúdo.',
          'Paginação e revisão de alinhamento gráfico.',
          'Versões otimizadas para ecrã e impressão.',
        ],
        process: [
          'Alinhamento de conteúdos e especificações.',
          'Desenho e paginação das peças.',
          'Validação e entrega final.',
        ],
        estimatedTimeline: 'Definido consoante extensão do material',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Produzem perfis de empresa e apresentações institucionais?',
            answer: 'Sim, criamos apresentações em PDF e formatos adaptados para reuniões e envio digital.',
          },
        ],
        image: IMG_ABOUT,
      },
    ],
  },
  {
    slug: 'marketing-digital',
    code: 'C',
    name: 'Marketing Digital',
    shortDescription: 'Gestão de redes sociais, publicidade digital, comunicação e presença online.',
    description:
      'Fortalecemos a visibilidade e o posicionamento digital da sua marca com comunicação consistente, campanhas segmentadas e estratégia orientada a resultados.',
    subcategories: [
      'Gestão de redes sociais',
      'Publicidade digital',
      'Marketing e comunicação',
      'Presença digital empresarial',
    ],
    image: IMG_DIGITAL,
    services: [
      {
        slug: 'gestao-de-redes-sociais',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Gestão de redes sociais',
        title: 'Gestão de Redes Sociais',
        shortDescription:
          'Planeamento de conteúdos, identidade visual para publicações e acompanhamento contínuo.',
        detailedDescription:
          'Organizamos e gerimos a presença da sua marca nas redes sociais com calendário editorial, design coerente e comunicação alinhada ao seu público.',
        benefits: [
          'Publicações consistentes e alinhadas à identidade visual.',
          'Maior credibilidade e proximidade com potenciais clientes.',
          'Planeamento organizado em vez de publicações improvisadas.',
        ],
        included: [
          'Definição de linhas editoriais e calendário de conteúdos.',
          'Conceção gráfica das publicações e legendas.',
          'Acompanhamento de desempenho e recomendações.',
        ],
        process: [
          'Análise do posicionamento e canais ativos.',
          'Planeamento mensal de conteúdos.',
          'Produção criativa e validação.',
          'Publicação e acompanhamento.',
        ],
        estimatedTimeline: 'Plano mensal ou definido conforme necessidade',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso aprovar os conteúdos antes da publicação?',
            answer: 'Sim. Todos os planos seguem um fluxo de aprovação prévia com o cliente.',
          },
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'publicidade-digital',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Publicidade digital',
        title: 'Publicidade Digital',
        shortDescription:
          'Estruturação, segmentação e otimização de campanhas pagas para captação de clientes.',
        detailedDescription:
          'Criamos e acompanhamos campanhas digitais focadas em alcance qualificado, mensagens comerciais e geração de contactos reais.',
        benefits: [
          'Segmentação direcionada ao perfil de cliente pretendido.',
          'Controlo claro do investimento publicitário.',
          'Otimização contínua baseada no desempenho das campanhas.',
        ],
        included: [
          'Definição do objetivo e público da campanha.',
          'Orientação criativa dos anúncios.',
          'Configuração técnica e acompanhamento.',
          'Resumo de resultados obtidos.',
        ],
        process: [
          'Alinhamento de objetivos e orçamento de mídia.',
          'Configuração da campanha e criativos.',
          'Monitorização e otimização.',
        ],
        estimatedTimeline: 'Definido por ciclo de campanha',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O valor investido nos anúncios está incluído no serviço?',
            answer: 'A gestão técnica e o investimento direto nas plataformas são discriminados separadamente na proposta.',
          },
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'presenca-digital-empresarial',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Presença digital empresarial',
        title: 'SEO e Presença Digital Empresarial',
        shortDescription:
          'Otimização técnica, posicionamento orgânico e clareza da comunicação nos canais digitais.',
        detailedDescription:
          'Estruturamos a presença digital da sua organização para aumentar a descoberta orgânica e garantir consistência entre website, pesquisa e canais sociais.',
        benefits: [
          'Melhor estruturação para motores de pesquisa.',
          'Comunicação alinhada à intenção de procura dos clientes.',
          'Diagnóstico claro de pontos de melhoria.',
        ],
        included: [
          'Avaliação estrutural da presença online atual.',
          'Recomendações de conteúdo, títulos e metadados.',
          'Plano prioritário de melhorias digitais.',
        ],
        process: [
          'Auditoria digital inicial.',
          'Definição de ações prioritárias.',
          'Implementação e revisão.',
        ],
        estimatedTimeline: 'Definido por ciclo de acompanhamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Os resultados de posicionamento orgânico são imediatos?',
            answer: 'As melhorias técnicas têm efeito imediato na organização do site; a visibilidade orgânica consolida-se gradualmente.',
          },
        ],
        image: IMG_ABOUT,
      },
    ],
  },
  {
    slug: 'documentos-emprego',
    code: 'D',
    name: 'Documentos e Emprego',
    shortDescription: 'Currículos profissionais, europeus, cartas de apresentação e apoio em candidaturas.',
    description:
      'Apoiamos profissionais e candidatos na construção de documentos claros, organizados e competitivos para processos de recrutamento em Angola e no exterior.',
    subcategories: [
      'Currículos profissionais',
      'Currículos europeus',
      'Cartas de apresentação',
      'Preparação de candidaturas',
      'Pesquisa de oportunidades de emprego',
      'Apoio à candidatura profissional',
    ],
    image: IMG_ABOUT,
    services: [
      {
        slug: 'criacao-de-curriculo-profissional',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos e Emprego',
        subcategory: 'Currículos profissionais',
        title: 'Criação de Currículo Profissional',
        shortDescription:
          'Elaboração e formatação estratégica do currículo com leitura clara e apresentação moderna.',
        detailedDescription:
          'Organizamos a sua experiência, formação e competências num currículo estruturado e visualmente profissional, pronto para envio digital ou impressão.',
        benefits: [
          'Leitura rápida e organizada para recrutadores.',
          'Destaque adequado das competências e experiências relevantes.',
          'Entrega em formatos prontos a enviar.',
        ],
        included: [
          'Recolha e organização das informações profissionais.',
          'Redação clara e revisão linguística.',
          'Formatação profissional e entrega em PDF.',
        ],
        process: [
          'Envio dos dados atuais pelo cliente.',
          'Organização, revisão e design do documento.',
          'Validação e ajustes finais.',
        ],
        estimatedTimeline: 'Definido no momento do pedido',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Podem atualizar um currículo que eu já tenho?',
            answer: 'Sim. Reformulamos currículos existentes para melhorar clareza, organização e apresentação.',
          },
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'curriculo-europeu',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos e Emprego',
        subcategory: 'Currículos europeus',
        title: 'Currículo Europeu (Europass)',
        shortDescription:
          'Estruturação rigorosa no modelo europeu para candidaturas académicas e internacionais.',
        detailedDescription:
          'Preparamos o seu currículo no formato padrão europeu com organização precisa de experiências, competências digitais, idiomas e formação.',
        benefits: [
          'Conformidade com requisitos de instituições e empregadores europeus.',
          'Clareza na descrição de competências e certificações.',
          'Apresentação limpa e padronizada.',
        ],
        included: [
          'Estruturação completa no formato europeu.',
          'Revisão de coerência e apresentação.',
          'Ficheiro final pronto para submissão.',
        ],
        process: [
          'Recolha das informações académicas e profissionais.',
          'Estruturação e revisão.',
          'Entrega após validação.',
        ],
        estimatedTimeline: 'Definido no momento do pedido',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Serve para candidaturas a bolsas de estudo?',
            answer: 'Sim. O modelo europeu é amplamente solicitado em processos académicos e mobilidade internacional.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'carta-de-apresentacao-e-candidaturas',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos e Emprego',
        subcategory: 'Cartas de apresentação',
        title: 'Cartas de Apresentação e Preparação de Candidaturas',
        shortDescription:
          'Redação personalizada de cartas de apresentação e organização documental para candidaturas.',
        detailedDescription:
          'Produzimos cartas de apresentação objetivas e alinhadas à vaga pretendida, bem como a organização completa do processo de submissão.',
        benefits: [
          'Comunicação profissional e adaptada a cada oportunidade.',
          'Maior coerência entre currículo e carta de motivação.',
          'Organização cuidada dos anexos da candidatura.',
        ],
        included: [
          'Redação personalizada da carta de apresentação.',
          'Revisão textual e formatação alinhada ao currículo.',
          'Apoio na organização final dos ficheiros.',
        ],
        process: [
          'Análise da vaga e perfil do candidato.',
          'Elaboração da carta personalizada.',
          'Revisão conjunta e entrega.',
        ],
        estimatedTimeline: 'Definido conforme número de documentos',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A carta é personalizada para a vaga?',
            answer: 'Sim. Redigimos cada carta considerando a área, empresa e objetivo da candidatura.',
          },
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'pesquisa-de-oportunidades-de-emprego',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos e Emprego',
        subcategory: 'Pesquisa de oportunidades de emprego',
        title: 'Pesquisa de Oportunidades e Apoio à Candidatura',
        shortDescription:
          'Levantamento orientado de vagas e apoio prático na preparação e submissão profissional.',
        detailedDescription:
          'Ajudamos candidatos a identificar oportunidades alinhadas ao seu perfil e a preparar candidaturas completas com rigor e organização.',
        benefits: [
          'Poupança de tempo na procura organizada de oportunidades.',
          'Candidaturas preparadas com maior qualidade documental.',
          'Orientação prática em cada etapa do envio.',
        ],
        included: [
          'Levantamento de oportunidades compatíveis com a área indicada.',
          'Verificação dos requisitos de candidatura.',
          'Apoio prático na preparação e envio.',
        ],
        process: [
          'Definição do perfil e objetivos profissionais.',
          'Pesquisa orientada de oportunidades.',
          'Apoio na submissão das candidaturas selecionadas.',
        ],
        estimatedTimeline: 'Definido conforme modalidade de apoio',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Este serviço garante contratação?',
            answer: 'Não. Garantimos organização, qualidade documental e apoio técnico na candidatura; a seleção depende exclusivamente da entidade recrutadora.',
          },
        ],
        image: IMG_DIGITAL,
      },
    ],
  },
  {
    slug: 'viagens-reservas',
    code: 'E',
    name: 'Viagens e Reservas',
    shortDescription: 'Agendamento de passaporte, orientação documental, reservas de hotéis e apoio em viagens.',
    description:
      'Facilitamos o planeamento administrativo e logístico da sua viagem com orientação clara, organização documental e reservas assistidas.',
    subcategories: [
      'Agendamento de passaporte',
      'Orientação documental',
      'Reservas de hotéis',
      'Apoio em viagens',
    ],
    image: IMG_HERO,
    services: [
      {
        slug: 'agendamento-de-passaporte-e-reserva-de-hotel',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens e Reservas',
        subcategory: 'Agendamento de passaporte',
        title: 'Agendamento de Passaporte e Reserva de Hotel',
        shortDescription:
          'Apoio no agendamento de passaporte e pesquisa e reserva assistida de alojamento.',
        detailedDescription:
          'Simplificamos etapas essenciais antes da sua viagem, apoiando na marcação de passaporte e na seleção organizada de reservas de hotel de acordo com o seu destino e orçamento.',
        benefits: [
          'Maior rapidez e organização no processo de agendamento.',
          'Redução de erros no preenchimento e conferência de dados.',
          'Apoio dedicado na seleção de alojamento adequado.',
        ],
        included: [
          'Orientação sobre os documentos necessários para o processo.',
          'Apoio no preenchimento e agendamento.',
          'Pesquisa e suporte na reserva de hotel conforme preferência.',
        ],
        process: [
          'Receção das informações e datas pretendidas.',
          'Verificação documental e confirmação de opções.',
          'Execução do agendamento ou reserva e envio do comprovativo.',
        ],
        estimatedTimeline: 'Sujeito à disponibilidade das entidades e unidades hoteleiras',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'As taxas oficiais do passaporte ou diárias do hotel estão incluídas?',
            answer: 'Não. As taxas oficiais e custos diretos de alojamento são discriminados separadamente do serviço de apoio.',
          },
        ],
        image: IMG_HERO,
      },
      {
        slug: 'orientacao-documental-viagens',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens e Reservas',
        subcategory: 'Orientação documental',
        title: 'Orientação Documental para Viagens',
        shortDescription:
          'Conferência e organização prévia da documentação exigida antes de viajar.',
        detailedDescription:
          'Ajudamos a rever e organizar a lista de documentos necessários para o seu processo de viagem, reduzindo contratempos administrativos.',
        benefits: [
          'Checklist claro adaptado ao objetivo da viagem.',
          'Menor risco de esquecimento ou erro documental.',
          'Acompanhamento direto nas dúvidas administrativas.',
        ],
        included: [
          'Levantamento dos requisitos aplicáveis.',
          'Checklist organizado de documentos.',
          'Apoio na revisão de pastas e comprovativos.',
        ],
        process: [
          'Identificação do destino e motivo da viagem.',
          'Envio da lista de verificação.',
          'Revisão final dos documentos reunidos.',
        ],
        estimatedTimeline: 'Definido conforme urgência do pedido',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A orientação inclui emissão de vistos?',
            answer: 'Prestamos apoio e organização documental. A emissão e aprovação de vistos compete exclusivamente às autoridades consulares.',
          },
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'apoio-em-viagens',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens e Reservas',
        subcategory: 'Apoio em viagens',
        title: 'Apoio e Planeamento de Viagens',
        shortDescription:
          'Suporte organizado na preparação de itinerários, confirmações e reservas complementares.',
        detailedDescription:
          'Oferecemos acompanhamento prático para estruturar todos os detalhes logísticos antes da partida, garantindo maior tranquilidade durante a viagem.',
        benefits: [
          'Planeamento centralizado e de fácil consulta.',
          'Apoio na organização de comprovativos e horários.',
          'Atendimento próximo para ajustes prévios.',
        ],
        included: [
          'Organização de roteiro e datas principais.',
          'Apoio na conferência de reservas.',
          'Resumo digital pronto para consulta durante a viagem.',
        ],
        process: [
          'Alinhamento de datas, destino e prioridades.',
          'Organização das reservas e itinerário.',
          'Entrega do resumo final ao cliente.',
        ],
        estimatedTimeline: 'Definido conforme complexidade da viagem',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O apoio está disponível para viagens profissionais?',
            answer: 'Sim, apoiamos tanto viagens pessoais como deslocações empresariais.',
          },
        ],
        image: IMG_HERO,
      },
    ],
  },
  {
    slug: 'informatica-suporte-tecnico',
    code: 'F',
    name: 'Informática e Suporte Técnico',
    shortDescription: 'Assistência informática, instalação, redes, impressoras Bulk Ink e manutenção.',
    description:
      'Garantimos apoio técnico fiável para computadores, redes, impressoras e ambientes digitais, com atendimento rigoroso e focado na continuidade do seu trabalho.',
    subcategories: [
      'Assistência informática',
      'Instalação e configuração',
      'Redes e equipamentos',
      'Impressoras e sistemas Bulk Ink',
      'Manutenção e suporte técnico',
    ],
    image: IMG_AUTOMATION,
    services: [
      {
        slug: 'assistencia-informatica',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Assistência informática',
        title: 'Assistência Informática',
        shortDescription:
          'Diagnóstico, resolução de falhas e otimização de computadores para uso pessoal e empresarial.',
        detailedDescription:
          'Identificamos e resolvemos problemas de desempenho, sistema operativo e funcionamento geral dos seus equipamentos para que possa trabalhar sem interrupções.',
        benefits: [
          'Diagnóstico técnico claro antes de qualquer intervenção.',
          'Melhoria da estabilidade e desempenho dos equipamentos.',
          'Atendimento mediante combinação prévia ou deslocação até ao cliente.',
        ],
        included: [
          'Diagnóstico de software e hardware.',
          'Remoção de falhas e otimização de desempenho.',
          'Recomendações práticas de conservação e segurança.',
        ],
        process: [
          'Relato inicial do problema e agendamento.',
          'Diagnóstico técnico do equipamento.',
          'Intervenção e testes de funcionamento.',
          'Entrega e orientações de uso.',
        ],
        estimatedTimeline: 'Definido após diagnóstico técnico',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Realizam atendimento com deslocação até ao cliente?',
            answer: 'Sim. O atendimento presencial pode ser combinado previamente, incluindo deslocação da equipa até ao local indicado.',
          },
        ],
        image: IMG_AUTOMATION,
      },
      {
        slug: 'instalacao-e-configuracao',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Instalação e configuração',
        title: 'Instalação e Configuração',
        shortDescription:
          'Formatação, instalação de sistemas operativos, controladores, programas e contas de trabalho.',
        detailedDescription:
          'Preparamos computadores e estações de trabalho de raiz, com instalação limpa, atualizações de segurança e configuração dos programas essenciais.',
        benefits: [
          'Equipamentos prontos a utilizar com estabilidade.',
          'Configuração segura de contas e atualizações.',
          'Organização inicial de ficheiros e cópias de segurança.',
        ],
        included: [
          'Instalação do sistema e controladores oficiais.',
          'Configuração de programas essenciais e periféricos.',
          'Testes completos de arranque e conectividade.',
        ],
        process: [
          'Avaliação de requisitos e cópia de segurança quando solicitada.',
          'Instalação e configuração completa.',
          'Validação e entrega pronta a usar.',
        ],
        estimatedTimeline: 'Definido conforme número de equipamentos',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Os meus ficheiros ficam protegidos durante a formatação?',
            answer: 'Sempre recomendamos e acordamos previamente uma cópia de segurança antes de reinstalar o sistema.',
          },
        ],
        image: IMG_TECH,
      },
      {
        slug: 'redes-e-equipamentos',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Redes e equipamentos',
        title: 'Redes e Equipamentos',
        shortDescription:
          'Configuração de routers, Wi-Fi, partilha de ficheiros, impressoras em rede e ligação de equipamentos.',
        detailedDescription:
          'Estruturamos redes locais estáveis e organizadas para escritórios, lojas e residências, assegurando boa cobertura e partilha segura de recursos.',
        benefits: [
          'Ligação mais estável entre todos os dispositivos.',
          'Partilha segura de impressoras e pastas internas.',
          'Configuração organizada e proteção da rede.',
        ],
        included: [
          'Avaliação do espaço e necessidades de ligação.',
          'Configuração de routers e pontos de acesso.',
          'Testes de estabilidade e cobertura.',
        ],
        process: [
          'Levantamento técnico do local.',
          'Configuração da rede e equipamentos.',
          'Testes finais com o cliente.',
        ],
        estimatedTimeline: 'Definido conforme dimensão do ambiente',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Configuram impressoras para funcionar por Wi-Fi na rede?',
            answer: 'Sim. Configuramos impressoras partilhadas em rede local ou Wi-Fi para múltiplos computadores.',
          },
        ],
        image: IMG_AUTOMATION,
      },
      {
        slug: 'impressoras-e-sistemas-bulk-ink',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Impressoras e sistemas Bulk Ink',
        title: 'Impressoras e Sistemas Bulk Ink',
        shortDescription:
          'Instalação, limpeza técnica, configuração e manutenção de impressoras e sistemas contínuos Bulk Ink.',
        detailedDescription:
          'Prestamos apoio especializado para manter impressoras a funcionar com qualidade constante e menor custo operacional através de manutenção preventiva e corretiva.',
        benefits: [
          'Redução de falhas de impressão e paragens inesperadas.',
          'Melhor qualidade de impressão em documentos e materiais gráficos.',
          'Maior vida útil do equipamento.',
        ],
        included: [
          'Avaliação técnica do sistema de tinta e cabeça de impressão.',
          'Instalação ou ajuste de sistemas Bulk Ink quando compatível.',
          'Limpeza técnica e testes de impressão.',
        ],
        process: [
          'Identificação do modelo e problema apresentado.',
          'Diagnóstico técnico da impressora.',
          'Manutenção e testes de qualidade.',
        ],
        estimatedTimeline: 'Definido após avaliação do equipamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Todas as impressoras aceitam sistema Bulk Ink?',
            answer: 'Não. Avaliamos previamente o modelo da impressora para indicar se a instalação é tecnicamente viável e recomendada.',
          },
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'manutencao-e-suporte-tecnico',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Manutenção e suporte técnico',
        title: 'Manutenção e Suporte Técnico',
        shortDescription:
          'Manutenção preventiva, apoio técnico contínuo e consultoria para equipas e profissionais.',
        detailedDescription:
          'Oferecemos acompanhamento técnico periódico para prevenir falhas, proteger contas e manter os equipamentos da sua empresa sempre operacionais.',
        benefits: [
          'Prevenção de avarias e perdas de produtividade.',
          'Apoio técnico acessível quando surgem imprevistos.',
          'Orientação contínua em boas práticas digitais e segurança.',
        ],
        included: [
          'Revisão preventiva periódica.',
          'Apoio remoto ou presencial mediante agendamento.',
          'Recomendações de atualização e segurança.',
        ],
        process: [
          'Levantamento dos equipamentos e necessidades.',
          'Definição da periodicidade de apoio.',
          'Acompanhamento técnico contínuo.',
        ],
        estimatedTimeline: 'Definido conforme plano de suporte',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Atendem tanto particulares como empresas?',
            answer: 'Sim. Ajustamos o formato de suporte à dimensão e frequência necessária de cada cliente.',
          },
        ],
        image: IMG_AUTOMATION,
      },
    ],
  },
];

// Ordem exata para a secção "O que podemos criar para si?" na homepage (1 por categoria, começando obrigatoriamente com Criação de Sites Profissionais)
export const HOMEPAGE_FEATURED_SERVICE_SLUGS = [
  'criacao-de-sites-profissionais',
  'criacao-de-logotipo-profissional',
  'gestao-de-redes-sociais',
  'criacao-de-curriculo-profissional',
  'agendamento-de-passaporte-e-reserva-de-hotel',
  'assistencia-informatica',
] as const;

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((cat) => cat.services);

// Aliases para compatibilidade de rotas antigas
const SERVICE_ALIASES: Record<string, string> = {
  'websites-institucionais': 'criacao-de-sites-profissionais',
  'identidade-visual': 'identidade-visual-e-branding',
  'comunicacao-institucional': 'materiais-empresariais-e-corporativos',
  'estrategia-seo-digital': 'presenca-digital-empresarial',
  'aplicacoes-e-sistemas-web': 'sistemas-e-software-empresarial',
  'automacao-de-processos': 'inteligencia-artificial-e-automacao',
  'suporte-e-consultoria-ti': 'manutencao-e-suporte-tecnico',
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const resolvedSlug = SERVICE_ALIASES[slug] || slug;
  return ALL_SERVICES.find((s) => s.slug === resolvedSlug);
}

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.slug === slug);
}

export function getHomepageFeaturedServices(): ServiceItem[] {
  return HOMEPAGE_FEATURED_SERVICE_SLUGS.map((slug) => getServiceBySlug(slug)).filter(
    (s): s is ServiceItem => Boolean(s)
  );
}
