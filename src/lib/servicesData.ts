export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceOptionItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  categorySlug: string;
  categoryName: string;
  subcategory: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  problemSolved: string;
  benefits: string[];
  included: string[];
  optionsTitle?: string;
  options?: ServiceOptionItem[];
  referenceLevels?: ServiceOptionItem[];
  whoIsItFor: string[];
  process: string[];
  clientRequirements: string[];
  limitations: string[];
  estimatedTimeline: string;
  pricingNote: string;
  faqs: ServiceFaq[];
  relatedSlugs: string[];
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

// Pool de 12 imagens editoriais distintas verificadas no projecto
const IMG_HERO = '/src/assets/images/hero_cj_studio_1798410244518.jpg';
const IMG_ABOUT = '/src/assets/images/about_institutional_cj_1798410247537.jpg';
const IMG_DESIGN = '/src/assets/images/service_design_comunicacao_1798410245609.jpg';
const IMG_DIGITAL = '/src/assets/images/service_digital_web_1798410246192.jpg';
const IMG_TECH = '/src/assets/images/service_tech_software_1798410247101.jpg';
const IMG_AUTOMATION = '/src/assets/images/service_automation_it_1798410246207.jpg';

const IMG_ECOMMERCE = '/src/assets/images/catalog_ecommerce_web_1798466720906.jpg';
const IMG_BRANDING_PRINT = '/src/assets/images/catalog_branding_print_1798466722205.jpg';
const IMG_MARKETING_SOCIAL = '/src/assets/images/catalog_marketing_social_1798466721112.jpg';
const IMG_DOCUMENTS_CV = '/src/assets/images/catalog_documents_cv_1798466721765.jpg';
const IMG_TRAVEL_DESK = '/src/assets/images/catalog_travel_reservations_1798466723155.jpg';
const IMG_IT_PRINTER = '/src/assets/images/catalog_it_printer_support_1798466722279.jpg';

const PRICING_NOTE = 'Sob consulta';

const TRAVEL_PROCESS = [
  'O cliente apresenta a necessidade de viagem ou apoio documental.',
  'A CJ analisa o pedido e identifica os requisitos ou entidades aplicáveis.',
  'A CJ pesquisa opções disponíveis junto de fontes e fornecedores.',
  'O cliente recebe a informação organizada e a respectiva proposta.',
  'O cliente aprova as condições e eventuais custos de terceiros.',
  'O serviço é encaminhado ou reservado conforme as condições do fornecedor.',
  'O cliente recebe a confirmação quando esta for emitida pela entidade ou fornecedor.',
];

const TRAVEL_LIMITATIONS = [
  'A CJ Criativo não emite passaportes nem vistos.',
  'A CJ não garante agendamentos em entidades oficiais.',
  'A disponibilidade e os valores dependem exclusivamente das entidades e fornecedores.',
  'As reservas só são consideradas confirmadas após confirmação efectiva do fornecedor.',
  'Serviços que exijam licença específica são encaminhados para operadores devidamente habilitados.',
  'Não recolhemos números de BI, passaporte ou dados bancários em formulários comuns do website.',
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  // ===========================================================================
  // 1. TECNOLOGIA
  // ===========================================================================
  {
    slug: 'tecnologia',
    code: '1',
    name: 'Tecnologia',
    shortDescription:
      'Websites profissionais, lojas virtuais, suporte a equipamentos, impressoras, email corporativo, domínios e assistência digital.',
    description:
      'Desenvolvemos soluções digitais e prestamos apoio técnico orientado à fiabilidade, organização operacional e presença digital de empresas, empreendedores e particulares.',
    subcategories: [
      'Websites e Lojas Virtuais',
      'Equipamentos e Impressoras',
      'Infraestrutura Digital',
      'Assistência em Contas Digitais',
    ],
    image: IMG_DIGITAL,
    services: [
      {
        slug: 'criacao-de-sites-profissionais',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Websites e Lojas Virtuais',
        title: 'Criação de Sites Profissionais',
        shortDescription:
          'Websites modernos, responsivos e organizados para apresentar negócios, serviços, marcas e projectos.',
        detailedDescription:
          'Desenvolvemos websites profissionais adaptados à identidade, aos objectivos e às necessidades de cada cliente. Criamos experiências digitais modernas, responsivas e organizadas para apresentar negócios, serviços, marcas e projectos.',
        problemSolved:
          'Muitos negócios perdem credibilidade e oportunidades comerciais por dependerem apenas de redes sociais desorganizadas ou por possuírem websites lentos, desactualizados e difíceis de utilizar no telemóvel.',
        benefits: [
          'Presença digital profissional acessível 24 horas por dia.',
          'Estrutura pensada para facilitar o contacto por formulário, email e WhatsApp.',
          'Adaptação fluida a telemóveis, tablets e computadores.',
          'Organização clara de serviços, portefólio e informações institucionais.',
        ],
        included: [
          'Design personalizado alinhado à identidade visual do cliente.',
          'Adaptação a telemóveis, tablets e computadores.',
          'Possibilidade de integração de domínio, hospedagem e certificado SSL.',
          'Possibilidade de configuração de email corporativo.',
          'Formulários de contacto, orçamento e integração com WhatsApp.',
          'Galerias, catálogos digitais, SEO básico e funcionalidades adicionais conforme proposta.',
        ],
        optionsTitle: 'Tipos de websites que desenvolvemos',
        options: [
          { title: 'Websites institucionais', description: 'Apresentação completa da empresa, missão, áreas de actuação e canais de contacto.' },
          { title: 'Websites empresariais', description: 'Estruturas comerciais orientadas à geração de pedidos de proposta e confiança.' },
          { title: 'Landing pages', description: 'Páginas focadas numa campanha, lançamento ou serviço específico.' },
          { title: 'Websites profissionais e portefólios', description: 'Apresentação cuidada de profissionais independentes, estudos e trabalhos.' },
          { title: 'Catálogos digitais', description: 'Organização de produtos ou serviços por categoria sem carrinho de checkout obrigatório.' },
          { title: 'Lojas virtuais', description: 'Plataformas preparadas para venda online de produtos e serviços.' },
          { title: 'Websites especializados', description: 'Projectos à medida com áreas privadas ou requisitos específicos.' },
        ],
        referenceLevels: [
          {
            title: 'CJ Start',
            description:
              'Enquadramento de referência para presenças digitais iniciais e páginas essenciais de apresentação. A composição exacta depende da análise dos requisitos.',
          },
          {
            title: 'CJ Business',
            description:
              'Enquadramento de referência para empresas que precisam de várias secções, catálogo de serviços e canais estruturados de captação de contactos.',
          },
          {
            title: 'CJ Premium',
            description:
              'Enquadramento de referência para projectos mais amplos, com funcionalidades adicionais, área privada ou integrações definidas em proposta.',
          },
        ],
        whoIsItFor: [
          'Pequenas e médias empresas que querem fortalecer a credibilidade online.',
          'Profissionais liberais, consultores e prestadores de serviços.',
          'Empreendedores que pretendem lançar um novo projecto ou marca.',
          'Instituições e organizações que precisam de informar com clareza.',
        ],
        process: [
          'Levantamento da necessidade, objectivos e referências visuais.',
          'Definição da estrutura de páginas e apresentação da proposta formal.',
          'Desenvolvimento do layout responsivo e configuração das funcionalidades acordadas.',
          'Revisão em conjunto, testes de utilização e publicação após aprovação.',
        ],
        clientRequirements: [
          'Logótipo e elementos de identidade visual (caso existam).',
          'Informações oficiais do negócio, serviços e contactos.',
          'Textos ou tópicos base, bem como fotografias próprias autorizadas.',
          'Preferência de domínio e eventuais referências de websites.',
        ],
        limitations: [
          'Nem todos os recursos técnicos listados estão incluídos automaticamente em qualquer proposta; o âmbito exacto é definido por escrito.',
          'Custos de registo e renovação de domínio, hospedagem ou licenças de terceiros são discriminados separadamente quando aplicável.',
          'Todos os projectos estão sob consulta; os níveis CJ Start, CJ Business e CJ Premium servem apenas como enquadramento de referência.',
        ],
        estimatedTimeline: 'Definido em proposta consoante a dimensão do projecto',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O domínio e a hospedagem já vêm incluídos?',
            answer:
              'Depende da proposta escolhida. Podemos tratar da aquisição e configuração, discriminando sempre os custos de registo, hospedagem e renovação.',
          },
          {
            question: 'O website funciona bem no telemóvel?',
            answer:
              'Sim. Todos os websites são desenvolvidos com adaptação responsiva para telemóveis, tablets e computadores.',
          },
          {
            question: 'Os níveis CJ Start, Business e Premium têm preço fixo?',
            answer:
              'Não. São níveis de enquadramento de referência. O valor final é sempre sob consulta e depende dos requisitos definidos para o seu projecto.',
          },
        ],
        relatedSlugs: [
          'loja-virtual-com-pagamentos',
          'email-corporativo',
          'dominios-e-hospedagem',
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'loja-virtual-com-pagamentos',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Websites e Lojas Virtuais',
        title: 'Loja Virtual com Pagamentos',
        shortDescription:
          'Soluções de e-commerce para empresas que desejam organizar catálogos e vender produtos ou serviços online.',
        detailedDescription:
          'Estruturamos lojas virtuais profissionais pensadas para apresentar produtos por categoria, organizar encomendas e facilitar a gestão comercial do negócio em ambiente digital.',
        problemSolved:
          'Vender apenas por mensagens manuais gera confusão de preços, perda de encomendas e dificuldade em controlar clientes e disponibilidade de produtos.',
        benefits: [
          'Apresentação organizada de produtos com categorias e detalhes.',
          'Experiência de compra simples em telemóveis e computadores.',
          'Gestão centralizada de encomendas e contactos de clientes.',
          'Base segura preparada para crescimento comercial gradual.',
        ],
        included: [
          'Catálogo de produtos e organização por categorias.',
          'Carrinho de compras e registo estruturado de encomendas.',
          'Gestão de clientes e notificações configuradas conforme plataforma.',
          'Gestão de conteúdo para actualização de produtos.',
          'Design responsivo e medidas base de segurança.',
          'Estudo e configuração de métodos de pagamento compatíveis.',
        ],
        whoIsItFor: [
          'Comercios físicos que querem iniciar vendas online.',
          'Marcas próprias e distribuidores com catálogo estruturado.',
          'Empresas de serviços com pedidos online padronizados.',
        ],
        process: [
          'Análise do catálogo, fluxo de entrega e métodos de pagamento pretendidos.',
          'Apresentação da proposta técnica e confirmação de compatibilidade.',
          'Configuração da loja, categorias, layout e testes de encomenda.',
          'Orientação básica de gestão antes da entrada em funcionamento.',
        ],
        clientRequirements: [
          'Lista de produtos ou serviços com descrições e imagens autorizadas.',
          'Política de entregas, trocas e condições comerciais.',
          'Informação dos métodos de pagamento pretendidos e contas habilitadas pelo titular.',
        ],
        limitations: [
          'Não prometemos integração com bancos, carteiras digitais ou gateways de pagamento sem confirmar previamente compatibilidade técnica, requisitos legais e disponibilidade do fornecedor.',
          'Taxas de transacção e aprovações de contas comerciais dependem exclusivamente das entidades financeiras.',
        ],
        estimatedTimeline: 'Definido após levantamento técnico do catálogo',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso aceitar pagamentos locais automaticamente?',
            answer:
              'Apenas após confirmarmos a compatibilidade técnica do gateway escolhido e a aprovação da conta comercial pela entidade financeira ou operadora.',
          },
          {
            question: 'É possível começar recebendo pedidos por confirmação manual?',
            answer:
              'Sim. É uma abordagem comum enquanto se valida a compatibilidade de gateways automáticos.',
          },
        ],
        relatedSlugs: [
          'criacao-de-sites-profissionais',
          'dominios-e-hospedagem',
          'publicidade-e-links-patrocinados',
        ],
        image: IMG_ECOMMERCE,
      },
      {
        slug: 'instalacao-windows-formatacao-optimizacao',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Equipamentos e Impressoras',
        title: 'Instalação de Windows, Formatação e Optimização',
        shortDescription:
          'Formatação segura, instalação de drivers, programas autorizados e optimização de desempenho do equipamento.',
        detailedDescription:
          'Realizamos intervenção técnica em computadores pessoais e empresariais para recuperar fluidez, organizar o sistema operativo e configurar programas essenciais autorizados.',
        problemSolved:
          'Computadores lentos, instáveis ou com falhas de sistema prejudicam a produtividade diária e atrasam tarefas profissionais ou académicas.',
        benefits: [
          'Sistema limpo, organizado e mais estável para o trabalho diário.',
          'Drivers correctamente instalados para melhor funcionamento do hardware.',
          'Verificação básica do estado geral do equipamento.',
          'Orientação prática sobre cópias de segurança e boas práticas.',
        ],
        included: [
          'Instalação e configuração do sistema operativo.',
          'Formatação quando necessária e autorizada pelo cliente.',
          'Instalação de drivers compatíveis.',
          'Configuração de programas autorizados indicados pelo cliente.',
          'Optimização de desempenho e verificação básica do equipamento.',
          'Orientação para cópia de segurança prévia.',
        ],
        whoIsItFor: [
          'Particulares com computadores lentos ou a precisar de reinstalação.',
          'Estudantes e profissionais que precisam do equipamento organizado.',
          'Empresas a preparar computadores para utilização diária.',
        ],
        process: [
          'Diagnóstico inicial e confirmação das necessidades do utilizador.',
          'Validação expressa da cópia de segurança de ficheiros importantes.',
          'Formatação, instalação do sistema, drivers e programas autorizados.',
          'Testes de funcionamento e entrega com orientação de conservação.',
        ],
        clientRequirements: [
          'Equipamento funcional e respectivo carregador (em portáteis).',
          'Confirmação de backup prévio dos ficheiros importantes.',
          'Licenças oficiais de software pago, caso pretenda instalação.',
        ],
        limitations: [
          'A formatação pode eliminar todos os dados armazenados no disco; o cliente deve confirmar previamente a salvaguarda dos ficheiros.',
          'A CJ Criativo não instala nem promove software pirateado ou activadores não autorizados.',
          'Avarias físicas de hardware podem exigir substituição de peças ou encaminhamento técnico específico.',
        ],
        estimatedTimeline: 'Conforme diagnóstico e estado do equipamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Perco os meus ficheiros durante a formatação?',
            answer:
              'A formatação apaga os dados da unidade seleccionada. Recomendamos sempre realizar ou confirmar uma cópia de segurança antes de iniciar o serviço.',
          },
          {
            question: 'Instalam programas pagos sem licença?',
            answer:
              'Não. Trabalhamos apenas com software gratuito legítimo ou com licenças oficiais fornecidas pelo cliente.',
          },
        ],
        relatedSlugs: [
          'instalacao-configuracao-manutencao-impressoras',
          'assistencia-informatica',
          'redes-e-equipamentos',
        ],
        image: IMG_AUTOMATION,
      },
      {
        slug: 'instalacao-configuracao-manutencao-impressoras',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Equipamentos e Impressoras',
        title: 'Instalação, Configuração e Manutenção de Impressoras',
        shortDescription:
          'Instalação, ligação a computadores, configuração de impressão e orientação sobre equipamentos compatíveis e sistemas Bulk Ink.',
        detailedDescription:
          'Apoiamos a colocação em funcionamento, ligação a computadores ou redes e diagnóstico básico de impressoras compatíveis, distinguindo intervenções directas das que exigem assistência externa.',
        problemSolved:
          'Impressoras mal configuradas, falhas de reconhecimento no computador e erros recorrentes de impressão interrompem rotinas de escritório e atendimento.',
        benefits: [
          'Impressão operacional e configurada nos computadores indicados.',
          'Orientação clara sobre utilização correcta e sistemas Bulk Ink.',
          'Diagnóstico objectivo antes de assumir custos de reparação.',
        ],
        included: [
          'Instalação e configuração inicial de impressoras compatíveis.',
          'Ligação a computadores (USB ou rede local, conforme modelo).',
          'Configuração de preferências e testes de impressão.',
          'Orientação sobre sistemas Bulk Ink e cuidados de conservação.',
          'Manutenção e diagnóstico básico conforme o equipamento.',
        ],
        whoIsItFor: [
          'Escritórios, lojas e pequenos negócios.',
          'Profissionais em regime remoto ou doméstico.',
          'Estudantes e utilizadores que adquiriram novo equipamento.',
        ],
        process: [
          'Identificação da marca, modelo e problema ou necessidade.',
          'Verificação da intervenção aplicável (directa ou encaminhamento externo).',
          'Instalação, configuração e testes práticos de impressão.',
          'Recomendações de utilização para prolongar a vida útil do equipamento.',
        ],
        clientRequirements: [
          'Modelo exacto da impressora e cabos/acessórios disponíveis.',
          'Acesso aos computadores onde a impressora será configurada.',
          'Consumíveis compatíveis disponíveis para teste.',
        ],
        limitations: [
          'Serviços de instalação lógica, configuração e orientação são realizados directamente pela CJ; reparações electrónicas complexas ou substituição de peças específicas podem depender de assistência técnica externa.',
          'Não garantimos recuperação de cabeças de impressão com dano físico irreversível.',
        ],
        estimatedTimeline: 'Conforme tipo de intervenção e modelo do equipamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A CJ repara qualquer modelo de impressora?',
            answer:
              'Realizamos instalação, configuração, diagnóstico e manutenção compatível. Quando o problema exige peças ou laboratório especializado, informamos previamente e indicamos encaminhamento externo.',
          },
        ],
        relatedSlugs: [
          'instalacao-windows-formatacao-optimizacao',
          'redes-e-equipamentos',
          'assistencia-informatica',
        ],
        image: IMG_IT_PRINTER,
      },
      {
        slug: 'email-corporativo',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Infraestrutura Digital',
        title: 'Email Corporativo',
        shortDescription:
          'Criação e configuração de contas de email com domínio empresarial para computadores e telemóveis.',
        detailedDescription:
          'Substitua endereços genéricos por contas profissionais associadas ao domínio da sua empresa, com configuração orientada para segurança e facilidade de utilização.',
        problemSolved:
          'Utilizar emails pessoais na comunicação empresarial reduz a credibilidade institucional perante clientes, parceiros e fornecedores.',
        benefits: [
          'Maior profissionalismo em propostas, facturas e mensagens oficiais.',
          'Acesso organizado em computadores e telemóveis.',
          'Orientação clara sobre gestão diária das contas.',
        ],
        included: [
          'Criação de contas de email com domínio empresarial.',
          'Configuração DNS necessária (MX, SPF e registos suportados pelo fornecedor).',
          'Configuração em clientes de email no computador e telemóvel.',
          'Orientação básica sobre utilização e segurança de acessos.',
          'Apoio na gestão de contas conforme o plano contratado.',
        ],
        whoIsItFor: [
          'Empresas e empreendedores que já possuem ou pretendem registar domínio.',
          'Equipas comerciais e administrativas.',
          'Profissionais independentes que desejam reforçar a sua imagem.',
        ],
        process: [
          'Verificação do domínio e escolha do fornecedor/plano adequado.',
          'Configuração técnica das contas e registos DNS.',
          'Testes de envio e recepção em dispositivos do cliente.',
          'Entrega das instruções de acesso e recomendações de segurança.',
        ],
        clientRequirements: [
          'Domínio registado ou pedido de registo paralelo.',
          'Lista de endereços pretendidos (ex.: geral@, comercial@).',
          'Dispositivos onde deseja configurar o acesso.',
        ],
        limitations: [
          'Não garantimos espaço ilimitado nem disponibilidade contínua além das condições oferecidas pelo fornecedor de email contratado.',
          'A renovação periódica do serviço depende do plano escolhido junto do fornecedor.',
        ],
        estimatedTimeline: 'Conforme propagação de DNS e número de contas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O espaço de armazenamento é ilimitado?',
            answer:
              'Não. O espaço disponível, limites de envio e recursos variam consoante o plano contratado junto do fornecedor de email.',
          },
        ],
        relatedSlugs: [
          'dominios-e-hospedagem',
          'criacao-de-sites-profissionais',
          'whatsapp-business-e-google-business',
        ],
        image: IMG_TECH,
      },
      {
        slug: 'dominios-e-hospedagem',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Infraestrutura Digital',
        title: 'Domínios e Hospedagem',
        shortDescription:
          'Apoio no registo de domínio, escolha de extensão, hospedagem, certificado SSL, DNS, backup e migração.',
        detailedDescription:
          'Orientamos e configuramos toda a base técnica que mantém o website e o email empresarial acessíveis online, com transparência total sobre custos de registo e renovação.',
        problemSolved:
          'Erros de configuração DNS, certificados SSL em falta ou perda de acesso ao domínio podem tirar um website ou email do ar inesperadamente.',
        benefits: [
          'Apoio técnico na escolha da extensão e do plano adequado.',
          'Configuração organizada de DNS e certificado SSL.',
          'Clareza sobre datas e responsabilidades de renovação.',
        ],
        included: [
          'Apoio no registo de domínio e escolha de extensão.',
          'Configuração de hospedagem compatível com o projecto.',
          'Configuração de certificado SSL e registos DNS.',
          'Orientação sobre renovação e cópias de segurança (backup).',
          'Apoio em migração, quando tecnicamente possível.',
        ],
        whoIsItFor: [
          'Empresas a lançar o seu primeiro website ou email empresarial.',
          'Organizações que pretendem reorganizar ou migrar o alojamento actual.',
        ],
        process: [
          'Verificação de disponibilidade do nome e levantamento do tráfego estimado.',
          'Apresentação discriminada de custos de registo, hospedagem e gestão.',
          'Aquisição em condições acordadas, configuração de DNS e SSL.',
          'Validação de acesso e partilha do resumo técnico.',
        ],
        clientRequirements: [
          'Sugestões de nome de domínio pretendido.',
          'Dados do titular responsável pelo registo.',
          'Acessos actuais, apenas em caso de migração.',
        ],
        limitations: [
          'Custos de registo, renovação e hospedagem são distintos dos serviços de configuração e design.',
          'Não prometemos domínio gratuito sem que conste expressamente numa proposta aprovada.',
          'Migrações dependem da compatibilidade técnica do fornecedor de origem e de destino.',
        ],
        estimatedTimeline: 'Conforme disponibilidade do registo e propagação DNS',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O domínio é gratuito?',
            answer:
              'Não. O registo e a renovação anual têm custos próprios definidos pelo registrador, salvo se uma proposta específica indicar expressamente essa inclusão.',
          },
        ],
        relatedSlugs: [
          'email-corporativo',
          'criacao-de-sites-profissionais',
          'loja-virtual-com-pagamentos',
        ],
        image: IMG_HERO,
      },
      {
        slug: 'assistencia-contas-digitais-paypal-redotpay',
        categorySlug: 'tecnologia',
        categoryName: 'Tecnologia',
        subcategory: 'Assistência em Contas Digitais',
        title: 'Assistência em Contas Digitais — PayPal e RedotPay',
        shortDescription:
          'Orientação e apoio na configuração, navegação e boas práticas de segurança em plataformas digitais.',
        detailedDescription:
          'Prestamos apoio consultivo e de orientação na utilização de contas PayPal e RedotPay, sempre dentro das regras permitidas pelas próprias plataformas e sem nunca solicitar credenciais privadas.',
        problemSolved:
          'Dúvidas sobre configuração inicial, funcionalidades e segurança levam utilizadores a cometer erros evitáveis ou a expor os seus dados.',
        benefits: [
          'Explicação clara e acessível das funcionalidades principais.',
          'Orientação prática para reforçar a segurança da conta.',
          'Atendimento responsável que respeita a privacidade do titular.',
        ],
        included: [
          'Orientação sobre configuração inicial realizada pelo próprio titular.',
          'Apoio na compreensão das funcionalidades da plataforma.',
          'Orientação sobre boas práticas de segurança e autenticação.',
          'Ajuda na navegação e esclarecimento de dúvidas frequentes.',
        ],
        whoIsItFor: [
          'Particulares e profissionais que estão a começar a utilizar estas plataformas.',
          'Empreendedores que procuram compreender melhor o funcionamento e regras básicas.',
        ],
        process: [
          'Cliente descreve a dúvida ou necessidade de orientação.',
          'Confirmamos se o pedido está dentro das regras permitidas pelas plataformas.',
          'Sessão de orientação passo a passo, mantendo o controlo total com o titular.',
        ],
        clientRequirements: [
          'Descrição geral da dúvida (sem enviar dados sensíveis).',
          'Acesso pessoal realizado exclusivamente pelo titular no seu próprio dispositivo.',
        ],
        limitations: [
          'A CJ Criativo nunca solicita palavras-passe, códigos de autenticação (2FA), PINs ou chaves privadas.',
          'Não prometemos desbloqueio de contas, aprovação de documentos ou decisões que dependam exclusivamente das plataformas.',
          'A criação e verificação de conta devem ser feitas sempre pelo titular real, cumprindo os termos da plataforma.',
        ],
        estimatedTimeline: 'Sessão de orientação mediante agendamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Preciso de partilhar a minha palavra-passe?',
            answer:
              'Nunca. A assistência é feita apenas por orientação. Em nenhuma circunstância deve partilhar palavras-passe, PINs, códigos SMS ou chaves privadas.',
          },
          {
            question: 'Conseguem desbloquear uma conta suspensa?',
            answer:
              'Não. A análise, desbloqueio e aprovação documental dependem exclusivamente dos critérios internos da PayPal ou RedotPay.',
          },
        ],
        relatedSlugs: [
          'email-corporativo',
          'whatsapp-business-e-google-business',
          'criacao-de-sites-profissionais',
        ],
        image: IMG_ABOUT,
      },
    ],
  },

  // ===========================================================================
  // 2. DESIGN & GRÁFICA
  // ===========================================================================
  {
    slug: 'design-grafica',
    code: '2',
    name: 'Design & Gráfica',
    shortDescription:
      'Logótipos, identidade visual, flyers, banners, cartões de visita laminados, lonas, vinil e personalização promocional.',
    description:
      'Criamos sistemas visuais e peças gráficas coerentes para reforçar a apresentação de marcas, campanhas e materiais empresariais.',
    subcategories: [
      'Identidade Visual e Branding',
      'Comunicação e Materiais Comerciais',
      'Impressão e Publicidade Exterior',
      'Personalização Promocional',
    ],
    image: IMG_BRANDING_PRINT,
    services: [
      {
        slug: 'criacao-de-logotipo-e-identidade-visual',
        categorySlug: 'design-grafica',
        categoryName: 'Design & Gráfica',
        subcategory: 'Identidade Visual e Branding',
        title: 'Criação de Logotipo e Identidade Visual',
        shortDescription:
          'Desenvolvimento de conceito, logótipo, cores, tipografia, versões da marca e manual básico.',
        detailedDescription:
          'Construímos uma identidade visual coerente para que a sua marca seja reconhecida com clareza em suportes digitais e físicos, desde as redes sociais até à papelaria institucional.',
        problemSolved:
          'Marcas sem identidade definida ou com peças visuais inconsistentes transmitem improviso e dificultam o reconhecimento pelos clientes.',
        benefits: [
          'Apresentação consistente e profissional em todos os pontos de contacto.',
          'Versões organizadas para utilização em fundos claros, escuros e formatos digitais.',
          'Guia objectivo de cores e tipografia para facilitar futuras criações.',
        ],
        included: [
          'Desenvolvimento do conceito visual.',
          'Criação de logótipo original adaptado ao posicionamento.',
          'Escolha de paleta de cores e tipografia de apoio.',
          'Versões da marca e aplicações visuais de referência.',
          'Manual básico de utilização, conforme o âmbito da proposta.',
        ],
        whoIsItFor: [
          'Novos negócios e projectos em fase de lançamento.',
          'Empresas que desejam modernizar ou organizar a sua imagem.',
          'Profissionais e marcas pessoais.',
        ],
        process: [
          'Briefing para compreender o público, sector e personalidade desejada.',
          'Desenvolvimento e apresentação de propostas de conceito.',
          'Ajustes e refinamento dentro do limite definido na proposta.',
          'Entrega organizada dos ficheiros finais acordados.',
        ],
        clientRequirements: [
          'Nome oficial da marca e slogan (caso exista).',
          'Resumo da actividade, público-alvo e referências estéticas.',
        ],
        limitations: [
          'O registo jurídico de marca junto de entidades oficiais não faz parte do serviço de design.',
          'Número de propostas iniciais, rondas de revisão e ficheiros finais são definidos na proposta comercial.',
        ],
        estimatedTimeline: 'Definido conforme complexidade e rondas de revisão',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O manual de identidade está sempre incluído?',
            answer:
              'Pode ser incluído na versão básica ou expandida conforme a proposta aprovada.',
          },
        ],
        relatedSlugs: [
          'cartoes-de-visita-laminados',
          'flyers-banners-panfletos-artes-comerciais',
          'criacao-de-sites-profissionais',
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'flyers-banners-panfletos-artes-comerciais',
        categorySlug: 'design-grafica',
        categoryName: 'Design & Gráfica',
        subcategory: 'Comunicação e Materiais Comerciais',
        title: 'Flyers, Banners, Panfletos e Artes Comerciais',
        shortDescription:
          'Criação de peças digitais e promocionais para campanhas, redes sociais, eventos e divulgação comercial.',
        detailedDescription:
          'Produzimos peças gráficas com hierarquia clara e apelo visual profissional para divulgar promoções, eventos, produtos e serviços em formatos digitais ou preparados para impressão.',
        problemSolved:
          'Divulgações com excesso de texto, má legibilidade ou aspecto amador reduzem o interesse do público e prejudicam a imagem da marca.',
        benefits: [
          'Comunicação directa, legível e alinhada à identidade da marca.',
          'Formatos adequados ao canal de publicação ou impressão.',
          'Agilidade na organização visual de campanhas.',
        ],
        included: [
          'Flyers promocionais e panfletos.',
          'Banners digitais e cartazes.',
          'Artes para redes sociais e materiais de divulgação.',
          'Peças publicitárias adaptadas às dimensões acordadas.',
        ],
        whoIsItFor: [
          'Lojas, empresas, restaurantes e prestadores de serviços.',
          'Organizadores de eventos e campanhas promocionais.',
        ],
        process: [
          'Recepção do texto, dimensões, logótipo e objectivo da peça.',
          'Criação do layout com foco em legibilidade e impacto visual.',
          'Revisão e entrega dos ficheiros no formato acordado.',
        ],
        clientRequirements: [
          'Texto definitivo revisto pelo cliente.',
          'Logótipo e imagens que pretenda incluir.',
          'Dimensões pretendidas e indicação se o destino é digital ou impressão.',
        ],
        limitations: [
          'A criação gráfica digital é distinta da produção física (impressão e acabamento).',
          'Quando o cliente solicita impressão, os custos de produção e disponibilidade de parceiros são apresentados separadamente.',
        ],
        estimatedTimeline: 'Conforme número de peças e complexidade',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O valor do design inclui a impressão?',
            answer:
              'Não. Design e produção física são etapas separadas e discriminadas na proposta.',
          },
        ],
        relatedSlugs: [
          'criacao-de-logotipo-e-identidade-visual',
          'cartoes-de-visita-laminados',
          'gestao-profissional-de-redes-sociais',
        ],
        image: IMG_BRANDING_PRINT,
      },
      {
        slug: 'cartoes-de-visita-laminados',
        categorySlug: 'design-grafica',
        categoryName: 'Design & Gráfica',
        subcategory: 'Comunicação e Materiais Comerciais',
        title: 'Cartões de Visita Laminados',
        shortDescription:
          'Design personalizado, organização de informações e preparação técnica para impressão com acabamentos.',
        detailedDescription:
          'Desenvolvemos cartões de visita elegantes, com organização precisa dos dados profissionais e ficheiros devidamente preparados para impressão e acabamento laminado conforme disponibilidade.',
        problemSolved:
          'Um cartão mal estruturado ou com baixa qualidade gráfica compromete a primeira impressão em reuniões e contactos presenciais.',
        benefits: [
          'Hierarquia limpa que facilita a leitura rápida de nome e contactos.',
          'Apresentação consistente com a identidade visual da empresa.',
          'Preparação técnica correcta de margens, sangria e resolução.',
        ],
        included: [
          'Design personalizado (frente e verso, conforme proposta).',
          'Organização das informações de contacto e eventuais QR Codes.',
          'Preparação de arte final pronta para impressão.',
          'Orientação sobre opções de acabamento conforme disponibilidade.',
        ],
        whoIsItFor: [
          'Directores, consultores, comerciais e empreendedores.',
          'Equipas empresariais que participam em reuniões e eventos.',
        ],
        process: [
          'Recolha de dados exactos, logótipo e preferência de estilo.',
          'Criação e revisão do layout com validação ortográfica final.',
          'Preparação do ficheiro de impressão e encaminhamento para produção quando contratada.',
        ],
        clientRequirements: [
          'Nome, função, contactos oficiais e logótipo.',
          'Quantidade pretendida, caso inclua produção física.',
        ],
        limitations: [
          'Tipos de laminação, gramagem e prazos de impressão dependem da disponibilidade dos fornecedores no momento do pedido.',
          'O cliente deve validar rigorosamente todos os contactos antes da aprovação final para impressão.',
        ],
        estimatedTimeline: 'Conforme quantidade e disponibilidade de acabamento',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso contratar apenas a arte para imprimir noutro local?',
            answer:
              'Sim. Entregamos o ficheiro pronto para impressão conforme as especificações da gráfica.',
          },
        ],
        relatedSlugs: [
          'criacao-de-logotipo-e-identidade-visual',
          'lonas-vinil-publicidade-exterior',
          'flyers-banners-panfletos-artes-comerciais',
        ],
        image: IMG_BRANDING_PRINT,
      },
      {
        slug: 'lonas-vinil-publicidade-exterior',
        categorySlug: 'design-grafica',
        categoryName: 'Design & Gráfica',
        subcategory: 'Impressão e Publicidade Exterior',
        title: 'Lonas, Vinil e Publicidade Exterior',
        shortDescription:
          'Design de lonas, vinil publicitário e preparação rigorosa de ficheiros para produção exterior.',
        detailedDescription:
          'Criamos artes de grande formato pensadas para leitura à distância e resistência visual, assegurando a preparação técnica correcta dos ficheiros e o apoio na produção através de parceiros quando contratado.',
        problemSolved:
          'Falta de proporção, imagens pixelizadas ou mau contraste arruínam materiais de grande formato e geram desperdício de impressão.',
        benefits: [
          'Composição equilibrada com boa leitura a médias e longas distâncias.',
          'Preparação de ficheiros nas medidas e resoluções indicadas.',
          'Apoio organizado na especificação dos materiais.',
        ],
        included: [
          'Design de lonas promocionais e institucionais.',
          'Design de vinil publicitário para montras ou superfícies compatíveis.',
          'Preparação de ficheiros em grande formato.',
          'Apoio na coordenação de produção conforme especificações aprovadas.',
        ],
        whoIsItFor: [
          'Estabelecimentos comerciais, eventos, feiras e campanhas locais.',
          'Empresas a sinalizar espaços ou promoções temporárias.',
        ],
        process: [
          'Levantamento das medidas exactas do espaço e finalidade da peça.',
          'Criação gráfica e revisão antes da exportação técnica.',
          'Apoio na produção junto de fornecedor parceiro, se solicitado.',
        ],
        clientRequirements: [
          'Medidas exactas (largura e altura) confirmadas pelo cliente.',
          'Logótipo em boa resolução e conteúdo textual final.',
        ],
        limitations: [
          'A CJ Criativo não afirma possuir máquinas industriais próprias de impressão de grande formato; a produção física pode depender de fornecedores ou parceiros especializados.',
          'Instalação física e licenciamento municipal de publicidade exterior, quando aplicáveis, são analisados separadamente.',
        ],
        estimatedTimeline: 'Conforme dimensão, revisão e agenda de produção',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A CJ imprime as lonas internamente?',
            answer:
              'Realizamos o design e a preparação técnica dos ficheiros. Quando inclui produção física, coordenamos com fornecedores/parceiros qualificados conforme o tipo de material.',
          },
        ],
        relatedSlugs: [
          'flyers-banners-panfletos-artes-comerciais',
          'vestuario-e-personalizacao-promocional',
          'criacao-de-logotipo-e-identidade-visual',
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'vestuario-e-personalizacao-promocional',
        categorySlug: 'design-grafica',
        categoryName: 'Design & Gráfica',
        subcategory: 'Personalização Promocional',
        title: 'Vestuário e Personalização Promocional',
        shortDescription:
          'Design e apoio na personalização de t-shirts, uniformes e materiais promocionais para empresas e eventos.',
        detailedDescription:
          'Estruturamos a arte gráfica e organizamos as especificações de aplicação para vestuário corporativo e acções promocionais, distinguindo claramente criação, fornecimento das peças e personalização.',
        problemSolved:
          'Equipas e eventos sem identidade visual no vestuário perdem visibilidade e unidade de apresentação.',
        benefits: [
          'Aplicação proporcional e legível da marca nas peças.',
          'Definição clara das técnicas e materiais adequados ao uso.',
          'Separação transparente entre design, peças base e estamparia/bordado.',
        ],
        included: [
          'Design e maquete digital para t-shirts, uniformes e vestuário promocional.',
          'Preparação de ficheiros adequados à técnica escolhida.',
          'Apoio no fornecimento de peças e personalização via parceiros, quando solicitado.',
        ],
        whoIsItFor: [
          'Empresas que desejam uniformizar equipas.',
          'Eventos corporativos, acções de activação e campanhas promocionais.',
        ],
        process: [
          'Definição do tipo de peça, cores, tamanhos e locais de aplicação.',
          'Apresentação da maquete digital para aprovação.',
          'Encaminhamento para personalização conforme disponibilidade de fornecedor.',
        ],
        clientRequirements: [
          'Logótipo em boa qualidade e indicação de quantidades/tamanhos.',
          'Informação se já possui as peças ou se pretende orçamento com fornecimento.',
        ],
        limitations: [
          'Criação do design, fornecimento das peças e processo de personalização são itens distintos e discriminados na proposta.',
          'Stocks de cores, tamanhos e prazos de produção dependem dos fornecedores parceiros.',
        ],
        estimatedTimeline: 'Conforme quantidade, técnica e disponibilidade de stock',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso fornecer as minhas próprias t-shirts?',
            answer:
              'Sim, desde que o tecido seja compatível com a técnica de personalização seleccionada.',
          },
        ],
        relatedSlugs: [
          'lonas-vinil-publicidade-exterior',
          'criacao-de-logotipo-e-identidade-visual',
          'flyers-banners-panfletos-artes-comerciais',
        ],
        image: IMG_BRANDING_PRINT,
      },
    ],
  },

  // ===========================================================================
  // 3. MARKETING DIGITAL
  // ===========================================================================
  {
    slug: 'marketing-digital',
    code: '3',
    name: 'Marketing Digital',
    shortDescription:
      'Publicidade patrocinada no Facebook e Instagram, gestão de redes sociais, WhatsApp Business e Google Business.',
    description:
      'Apoiamos a organização e visibilidade digital de marcas e negócios com planeamento claro, comunicação consistente e transparência nos investimentos.',
    subcategories: [
      'Publicidade Paga',
      'Redes Sociais',
      'Canais Comerciais e Presença Local',
    ],
    image: IMG_MARKETING_SOCIAL,
    services: [
      {
        slug: 'publicidade-e-links-patrocinados',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Publicidade Paga',
        title: 'Publicidade e Links Patrocinados — Facebook e Instagram',
        shortDescription:
          'Planeamento, configuração, acompanhamento e optimização de campanhas pagas no Facebook e Instagram.',
        detailedDescription:
          'Estruturamos campanhas de publicidade digital com objectivos claros, segmentação de público e criativos alinhados à marca, mantendo separação absoluta entre honorários de gestão e verba publicitária.',
        problemSolved:
          'Impulsionar publicações ao acaso costuma desperdiçar orçamento sem gerar contactos relevantes para o negócio.',
        benefits: [
          'Planeamento estratégico alinhado ao objectivo da campanha.',
          'Separação clara entre gestão técnica e investimento nas plataformas.',
          'Acompanhamento contínuo e ajustes conforme desempenho observado.',
        ],
        included: [
          'Planeamento da campanha e definição de público-alvo.',
          'Preparação ou orientação dos criativos.',
          'Configuração técnica dos anúncios no Facebook e Instagram.',
          'Acompanhamento, optimização e relatórios conforme proposta.',
        ],
        whoIsItFor: [
          'Empresas que desejam alcançar mais pessoas relevantes para os seus produtos ou serviços.',
          'Projectos em fase de divulgação de ofertas ou eventos.',
        ],
        process: [
          'Definição do objectivo, público e orçamento de mídia do cliente.',
          'Preparação dos criativos e textos para aprovação.',
          'Configuração da campanha e acompanhamento dos resultados.',
          'Ajustes e síntese final conforme acordado.',
        ],
        clientRequirements: [
          'Página/conta empresarial activa e em conformidade com as políticas da Meta.',
          'Meio de pagamento do próprio cliente para a verba de anúncios.',
          'Informações reais da oferta, produto ou serviço a promover.',
        ],
        limitations: [
          'Honorários da CJ (serviço de gestão) e investimento publicitário (verba paga directamente pelo cliente à plataforma) são sempre separados.',
          'Não prometemos número garantido de vendas, seguidores ou resultados comerciais.',
          'Aprovação de anúncios e eventuais restrições de conta dependem exclusivamente das políticas da Meta.',
        ],
        estimatedTimeline: 'Conforme duração da campanha definida em proposta',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O valor dos anúncios está incluído no serviço da CJ?',
            answer:
              'Não. Os honorários da CJ referem-se apenas ao planeamento e gestão. O investimento publicitário é pago directamente à plataforma pelo cliente.',
          },
          {
            question: 'Garantem um número mínimo de vendas?',
            answer:
              'Não. Nenhuma campanha séria pode garantir vendas, pois os resultados dependem de oferta, preço, atendimento, mercado e concorrência.',
          },
        ],
        relatedSlugs: [
          'gestao-profissional-de-redes-sociais',
          'whatsapp-business-e-google-business',
          'flyers-banners-panfletos-artes-comerciais',
        ],
        image: IMG_MARKETING_SOCIAL,
      },
      {
        slug: 'gestao-profissional-de-redes-sociais',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Redes Sociais',
        title: 'Gestão Profissional de Redes Sociais',
        shortDescription:
          'Planeamento editorial, criação de conteúdos, artes gráficas, legendas e organização da presença digital.',
        detailedDescription:
          'Cuidamos da comunicação visual e editorial da sua marca nas redes sociais para manter consistência, profissionalismo e diálogo organizado com o público.',
        problemSolved:
          'Perfis abandonados, publicações irregulares e falta de coesão visual afastam potenciais clientes e enfraquecem a confiança.',
        benefits: [
          'Calendário editorial organizado e alinhado aos objectivos do negócio.',
          'Artes gráficas e legendas coerentes com a identidade da marca.',
          'Acompanhamento estruturado e relatórios quando incluídos na proposta.',
        ],
        included: [
          'Planeamento de conteúdos e calendário editorial.',
          'Criação de publicações, artes gráficas e legendas.',
          'Organização da apresentação do perfil digital.',
          'Acompanhamento e relatórios, quando incluídos na proposta.',
        ],
        whoIsItFor: [
          'Empresas que desejam manter presença constante sem sobrecarregar a equipa.',
          'Marcas e profissionais que procuram elevar a qualidade visual do perfil.',
        ],
        process: [
          'Análise do perfil actual e alinhamento de temas e tom de comunicação.',
          'Construção do calendário editorial e das peças para aprovação.',
          'Publicação conforme plano acordado e acompanhamento.',
        ],
        clientRequirements: [
          'Informações sobre produtos, serviços e novidades do negócio.',
          'Fotografias ou materiais reais quando aplicável.',
          'Aprovação atempada dos conteúdos preparados.',
        ],
        limitations: [
          'A frequência e quantidade de publicações não são padronizadas à partida; são definidas especificamente na proposta aprovada pelo cliente.',
          'Não prometemos crescimento artificial ou compra de seguidores.',
        ],
        estimatedTimeline: 'Conforme plano mensal aprovado em proposta',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Quantas publicações fazem por mês?',
            answer:
              'A frequência e o volume de publicações dependem do plano desenhado e aprovado na proposta para o seu negócio.',
          },
        ],
        relatedSlugs: [
          'publicidade-e-links-patrocinados',
          'whatsapp-business-e-google-business',
          'criacao-de-logotipo-e-identidade-visual',
        ],
        image: IMG_DIGITAL,
      },
      {
        slug: 'whatsapp-business-e-google-business',
        categorySlug: 'marketing-digital',
        categoryName: 'Marketing Digital',
        subcategory: 'Canais Comerciais e Presença Local',
        title: 'WhatsApp Business e Google Business',
        shortDescription:
          'Organização do WhatsApp Business (catálogo, mensagens automáticas, perfil) e apoio no Google Business Profile.',
        detailedDescription:
          'Estruturamos os principais canais de atendimento directo e pesquisa local para facilitar que os clientes encontrem, contactem e compreendam os serviços do seu negócio.',
        problemSolved:
          'Atendimentos lentos e perfis comerciais incompletos fazem clientes desistirem antes mesmo de pedir informações.',
        benefits: [
          'Perfil profissional organizado com catálogo e respostas rápidas.',
          'Atendimento inicial mais ágil e coerente.',
          'Melhor apresentação quando clientes pesquisam pela empresa.',
        ],
        included: [
          'Configuração e organização do perfil WhatsApp Business.',
          'Estruturação do catálogo e mensagens automáticas.',
          'Organização de etiquetas/contactos e orientação de atendimento.',
          'Apoio na criação ou optimização do Google Business Profile, quando elegível.',
        ],
        whoIsItFor: [
          'Comércios, prestadores de serviços e pequenas empresas.',
          'Equipas comerciais que atendem diariamente por WhatsApp.',
        ],
        process: [
          'Recolha de informações oficiais do negócio, horários e serviços.',
          'Configuração guiada do WhatsApp Business e revisão do perfil Google.',
          'Testes de mensagens automáticas e orientação prática de uso.',
        ],
        clientRequirements: [
          'Número comercial para WhatsApp Business.',
          'Descrição real dos serviços, horários e fotografias oficiais.',
          'Acesso do titular à conta Google, quando aplicável.',
        ],
        limitations: [
          'A elegibilidade, verificação e aprovação de fichas no Google Business Profile dependem exclusivamente das políticas do Google.',
          'Não prometemos posicionamento fixo no topo das pesquisas locais.',
        ],
        estimatedTimeline: 'Conforme volume de catálogo e estado do perfil',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Garantem a verificação do perfil no Google?',
            answer:
              'Não. Apoiamos na preparação e preenchimento correcto da ficha quando elegível, mas a verificação e aprovação dependem exclusivamente do Google.',
          },
        ],
        relatedSlugs: [
          'publicidade-e-links-patrocinados',
          'gestao-profissional-de-redes-sociais',
          'criacao-de-sites-profissionais',
        ],
        image: IMG_MARKETING_SOCIAL,
      },
    ],
  },

  // ===========================================================================
  // 4. DOCUMENTOS
  // ===========================================================================
  {
    slug: 'documentos-emprego',
    code: '4',
    name: 'Documentos',
    shortDescription:
      'Currículos profissionais, cartas de apresentação, estágio, NIF, noivado, trabalhos escolares estruturados e planilhas Excel.',
    description:
      'Criamos, organizamos, editamos e preparamos documentos pessoais, académicos e administrativos com confidencialidade, rigor e respeito pelos dados de cada cliente.',
    subcategories: [
      'Currículos e Candidaturas',
      'Cartas Formais e Personalizadas',
      'Apoio Académico e Administrativo',
    ],
    image: IMG_DOCUMENTS_CV,
    services: [
      {
        slug: 'curriculos-profissionais',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Currículos e Candidaturas',
        title: 'Currículos Profissionais',
        shortDescription:
          'CV simples, personalizado, optimizado para ATS e modelo europeu em português, inglês ou francês.',
        detailedDescription:
          'Organizamos a sua experiência, formação e competências num currículo claro, elegante e adequado ao tipo de vaga ou instituição pretendida, sempre com base exclusivamente em factos reais.',
        problemSolved:
          'Currículos desorganizados, com erros ou incompatíveis com sistemas de leitura automática (ATS) dificultam a valorização do perfil do candidato.',
        benefits: [
          'Apresentação limpa, coerente e de leitura imediata.',
          'Versões ajustadas a candidaturas nacionais ou internacionais.',
          'Tradução ou adaptação em diferentes línguas mediante disponibilidade.',
        ],
        included: [
          'CV simples ou personalizado conforme necessidade.',
          'Opção optimizada para ATS ou formato europeu (Europass), quando adequado.',
          'Elaboração em português, inglês, francês ou outras línguas mediante disponibilidade.',
          'Entrega em PDF pronto para envio.',
        ],
        whoIsItFor: [
          'Candidatos ao primeiro emprego ou transição de carreira.',
          'Profissionais experientes e quadros técnicos.',
          'Candidatos a oportunidades no estrangeiro ou bolsas.',
        ],
        process: [
          'Recepção das informações reais de formação, experiência e objectivo.',
          'Organização editorial, design e revisão linguística.',
          'Validação pelo cliente antes da entrega final.',
        ],
        clientRequirements: [
          'Histórico real de experiências, formação, competências e contactos.',
          'Indicação do modelo pretendido e língua.',
        ],
        limitations: [
          'A CJ Criativo não inventa experiências, formações, datas ou qualificações dos clientes.',
          'O serviço não garante convocatória para entrevistas ou contratação.',
          'Dados pessoais fornecidos são tratados com confidencialidade.',
        ],
        estimatedTimeline: 'Conforme modelo e língua seleccionada',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Fazem currículo optimizado para ATS?',
            answer:
              'Sim. Estruturamos o texto com hierarquia simples e limpa, sem elementos gráficos que prejudiquem a leitura por sistemas de recrutamento.',
          },
          {
            question: 'Criam experiências para melhorar o CV?',
            answer:
              'Não. Trabalhamos exclusivamente com informações verídicas fornecidas pelo cliente.',
          },
        ],
        relatedSlugs: [
          'carta-de-apresentacao',
          'carta-de-pedido-de-estagio',
          'planilhas-excel-e-apoio-administrativo',
        ],
        image: IMG_DOCUMENTS_CV,
      },
      {
        slug: 'carta-de-apresentacao',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Currículos e Candidaturas',
        title: 'Carta de Apresentação',
        shortDescription:
          'Elaboração de cartas formais e objectivas adaptadas a candidaturas, empresas e oportunidades específicas.',
        detailedDescription:
          'Redigimos e formatamos cartas de apresentação alinhadas ao seu currículo e à vaga pretendida, destacando a sua motivação e adequação real de forma profissional.',
        problemSolved:
          'Textos genéricos copiados da internet não demonstram interesse genuíno nem diferenciam a candidatura.',
        benefits: [
          'Linguagem formal, clara e adaptada à entidade destinatária.',
          'Coerência visual com o currículo profissional.',
          'Confidencialidade total dos dados do candidato.',
        ],
        included: [
          'Adaptação da carta à empresa e vaga indicada.',
          'Revisão ortográfica e estruturação formal.',
          'Formatação profissional e entrega pronta para envio.',
        ],
        whoIsItFor: [
          'Candidatos a vagas que exigem carta de motivação ou apresentação.',
          'Profissionais em candidaturas espontâneas.',
        ],
        process: [
          'Recolha do currículo ou resumo real + dados da oportunidade.',
          'Redacção e revisão cuidada do texto.',
          'Aprovação pelo cliente e entrega em PDF ou formato editável acordado.',
        ],
        clientRequirements: [
          'Resumo das qualificações reais e área de candidatura.',
          'Nome da empresa ou descrição da vaga (quando disponível).',
        ],
        limitations: [
          'Baseamos toda a carta em informações verdadeiras fornecidas pelo cliente.',
          'A decisão de selecção pertence exclusivamente à entidade recrutadora.',
        ],
        estimatedTimeline: 'Conforme complexidade e língua',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Pode ser feita em inglês ou francês?',
            answer: 'Sim, mediante disponibilidade confirmada no momento do pedido.',
          },
        ],
        relatedSlugs: [
          'curriculos-profissionais',
          'carta-de-pedido-de-estagio',
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'carta-de-pedido-de-estagio',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Cartas Formais e Personalizadas',
        title: 'Carta de Pedido de Estágio',
        shortDescription:
          'Preparação e organização de cartas formais para solicitação de estágio académico ou profissional.',
        detailedDescription:
          'Estruturamos cartas formais de pedido de estágio com linguagem respeitosa, objectiva e bem apresentada para entrega junto de empresas e instituições.',
        problemSolved:
          'Estudantes e recém-formados frequentemente têm dificuldade em redigir um pedido formal que transmita seriedade e clareza.',
        benefits: [
          'Estrutura formal adequada ao contexto institucional angolano.',
          'Clareza sobre o curso, área pretendida e disponibilidade.',
          'Revisão ortográfica e apresentação cuidada.',
        ],
        included: [
          'Redacção personalizada com os dados do candidato e instituição.',
          'Formatação limpa e revisão gramatical.',
          'Entrega em formato pronto para imprimir ou enviar por email.',
        ],
        whoIsItFor: [
          'Estudantes universitários e do ensino técnico-profissional.',
          'Recém-formados à procura da primeira experiência prática.',
        ],
        process: [
          'Recepção dos dados do curso, instituição e empresa destinatária.',
          'Elaboração do documento formal.',
          'Validação pelo cliente e entrega final.',
        ],
        clientRequirements: [
          'Nome completo, curso, instituição de ensino e área pretendida.',
          'Nome da empresa ou departamento destinatário (se conhecido).',
        ],
        limitations: [
          'O serviço limita-se à preparação documental e não garante aceitação do estágio pela empresa.',
        ],
        estimatedTimeline: 'Conforme volume e urgência analisada',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso adaptar a mesma carta para várias empresas?',
            answer:
              'Sim, quando solicitado entregamos o modelo organizado para que possa actualizar apenas o destinatário.',
          },
        ],
        relatedSlugs: [
          'curriculos-profissionais',
          'carta-de-apresentacao',
          'trabalhos-escolares-estruturados',
        ],
        image: IMG_DOCUMENTS_CV,
      },
      {
        slug: 'carta-de-contribuicao-nif',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Cartas Formais e Personalizadas',
        title: 'Carta de Contribuição — NIF',
        shortDescription:
          'Apoio na organização e elaboração formal de carta de contribuição relacionada com NIF, conforme dados do cliente.',
        detailedDescription:
          'Apoiamos a redacção e formatação clara de cartas de contribuição associadas ao NIF, de acordo com a finalidade descrita e informações fornecidas pelo próprio cliente.',
        problemSolved:
          'Dificuldade em estruturar um pedido ou declaração formal com linguagem objectiva e apresentação adequada.',
        benefits: [
          'Documento bem estruturado e revisto.',
          'Linguagem formal adequada à finalidade indicada.',
          'Tratamento confidencial das informações submetidas.',
        ],
        included: [
          'Organização da informação fornecida pelo cliente.',
          'Redacção e formatação formal do documento.',
          'Revisão ortográfica e entrega final.',
        ],
        whoIsItFor: [
          'Particulares e pequenos negócios que necessitam de redigir e organizar esta carta formal.',
        ],
        process: [
          'Esclarecimento da finalidade e recolha das informações necessárias.',
          'Redacção e formatação da carta.',
          'Revisão pelo cliente e entrega final.',
        ],
        clientRequirements: [
          'Finalidade exacta da carta e dados oficiais necessários para constar no texto (enviados apenas por canal acordado, não em formulários públicos abertos).',
        ],
        limitations: [
          'Este documento não substitui a emissão, validação ou qualquer acto oficial realizado pelas entidades fiscais ou administrativas competentes.',
          'Evite enviar números de identificação sensíveis nos formulários públicos do website.',
        ],
        estimatedTimeline: 'Conforme análise da finalidade',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Esta carta substitui o documento oficial do NIF?',
            answer:
              'Não. Trata-se exclusivamente de apoio na redacção e formatação do texto formal. A emissão e validação cabem apenas às entidades oficiais.',
          },
        ],
        relatedSlugs: [
          'carta-de-apresentacao',
          'planilhas-excel-e-apoio-administrativo',
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'carta-de-pedido-de-noivado-personalizada',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Cartas Formais e Personalizadas',
        title: 'Carta de Pedido de Noivado Personalizada',
        shortDescription:
          'Escrita e design personalizado de cartas de pedido de noivado, cuidando da linguagem, apresentação e intenção.',
        detailedDescription:
          'Criamos cartas de pedido de noivado pensadas à medida da história e do tom de cada família ou casal, combinando redacção cuidada com paginação elegante.',
        problemSolved:
          'Encontrar as palavras certas e apresentá-las num documento digno de um momento familiar importante.',
        benefits: [
          'Texto respeitoso, autêntico e alinhado às tradições e intenção do cliente.',
          'Paginação visual elegante pronta para entrega ou impressão.',
          'Privacidade absoluta do conteúdo.',
        ],
        included: [
          'Redacção personalizada com base nas informações do cliente.',
          'Design e formatação cuidada da carta.',
          'Revisão linguística e ajustes finos.',
        ],
        whoIsItFor: [
          'Famílias e casais a preparar um pedido formal de noivado.',
        ],
        process: [
          'Recolha do contexto, tom desejado e nomes envolvidos.',
          'Redacção e composição visual.',
          'Aprovação pelo cliente e entrega em PDF pronto para impressão.',
        ],
        clientRequirements: [
          'Nomes e orientações sobre o estilo pretendido (mais tradicional, formal ou emotivo).',
        ],
        limitations: [
          'A impressão física em papel especial não está incluída por defeito, salvo indicação expressa na proposta.',
        ],
        estimatedTimeline: 'Conforme personalização e revisões',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O texto é totalmente exclusivo?',
            answer: 'Sim, cada carta é escrita a partir das informações e intenção do cliente.',
          },
        ],
        relatedSlugs: [
          'flyers-banners-panfletos-artes-comerciais',
          'carta-de-apresentacao',
        ],
        image: IMG_DESIGN,
      },
      {
        slug: 'trabalhos-escolares-estruturados',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Apoio Académico e Administrativo',
        title: 'Trabalhos Escolares Estruturados',
        shortDescription:
          'Organização de conteúdos, formatação, estruturação, revisão linguística e bibliográfica.',
        detailedDescription:
          'Apoiamos estudantes na organização formal, formatação técnica, revisão de texto e estruturação bibliográfica dos seus próprios trabalhos académicos, respeitando integralmente a ética escolar.',
        problemSolved:
          'Conteúdos bem pesquisados muitas vezes perdem valor pela falta de formatação, organização lógica e revisão linguística.',
        benefits: [
          'Estrutura académica clara (capa, índice, secções e referências).',
          'Melhor legibilidade e correcção gramatical.',
          'Respeito total pela autoria do estudante.',
        ],
        included: [
          'Organização de conteúdos fornecidos pelo estudante.',
          'Formatação e estruturação conforme regras indicadas.',
          'Revisão linguística e organização bibliográfica.',
          'Preparação final do documento para entrega.',
        ],
        whoIsItFor: [
          'Estudantes que já produziram o seu texto e precisam de formatação, organização e revisão rigorosa.',
        ],
        process: [
          'Recepção do rascunho/conteúdo do estudante e normas da instituição.',
          'Estruturação, formatação e revisão ortográfica.',
          'Entrega para leitura e validação final pelo autor.',
        ],
        clientRequirements: [
          'Texto base elaborado pelo próprio estudante.',
          'Normas de formatação exigidas pela escola ou universidade.',
        ],
        limitations: [
          'O serviço respeita rigorosamente a integridade académica: não incentivamos fraude nem a apresentação de trabalhos alheios como produção própria.',
        ],
        estimatedTimeline: 'Conforme extensão do documento e regras exigidas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Fazem o trabalho completo sem texto do aluno?',
            answer:
              'Não. Actuamos na organização, estruturação, formatação, revisão linguística e bibliográfica de conteúdos elaborados pelo próprio estudante.',
          },
        ],
        relatedSlugs: [
          'carta-de-pedido-de-estagio',
          'planilhas-excel-e-apoio-administrativo',
        ],
        image: IMG_DOCUMENTS_CV,
      },
      {
        slug: 'planilhas-excel-e-apoio-administrativo',
        categorySlug: 'documentos-emprego',
        categoryName: 'Documentos',
        subcategory: 'Apoio Académico e Administrativo',
        title: 'Planilhas Excel e Apoio Administrativo',
        shortDescription:
          'Organização de dados, tabelas, fórmulas, controlo de despesas, registos e mapas administrativos.',
        detailedDescription:
          'Desenvolvemos planilhas funcionais e fáceis de utilizar para apoiar o controlo diário de despesas, registos de vendas, inventários simples e acompanhamento administrativo.',
        problemSolved:
          'Anotações dispersas em papel ou mensagens dificultam saber quanto entrou, quanto saiu e o que precisa de atenção.',
        benefits: [
          'Visão organizada dos dados e registos do negócio.',
          'Fórmulas práticas que reduzem erros de cálculo manual.',
          'Modelos simples de actualizar pela própria equipa.',
        ],
        included: [
          'Organização de dados e criação de tabelas claras.',
          'Aplicação de fórmulas e resumos automáticos.',
          'Controlo de despesas, registos e mapas administrativos.',
          'Modelos de acompanhamento e automatizações simples quando adequadas.',
        ],
        whoIsItFor: [
          'Pequenos negócios, lojas e empreendedores.',
          'Equipas administrativas e profissionais independentes.',
        ],
        process: [
          'Levantamento do que precisa de registar, calcular ou acompanhar.',
          'Construção da estrutura, fórmulas e formatação clara.',
          'Testes com dados de exemplo e orientação breve de utilização.',
        ],
        clientRequirements: [
          'Descrição das colunas, indicadores ou registos desejados.',
          'Ficheiros actuais a reorganizar, se existirem.',
        ],
        limitations: [
          'Planilhas não substituem software contabilístico certificado ou facturação electrónica legalmente exigida.',
        ],
        estimatedTimeline: 'Conforme número de folhas e complexidade das fórmulas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Posso continuar a editar a planilha depois?',
            answer:
              'Sim. Entregamos o ficheiro editável organizado e pronto para uso contínuo.',
          },
        ],
        relatedSlugs: [
          'trabalhos-escolares-estruturados',
          'curriculos-profissionais',
          'criacao-de-sites-profissionais',
        ],
        image: IMG_DOCUMENTS_CV,
      },
    ],
  },

  // ===========================================================================
  // 5. VIAGENS & RESERVAS
  // ===========================================================================
  {
    slug: 'viagens-reservas',
    code: '5',
    name: 'Viagens & Reservas',
    shortDescription:
      'Assistência administrativa, orientação documental, pesquisa de hotéis, voos, seguros, transporte e organização de itinerários.',
    description:
      'Prestamos assistência, pesquisa, orientação e apoio administrativo para facilitar o planeamento de viagens. Não actuamos como entidade oficial de emissão de passaportes ou vistos.',
    subcategories: [
      'Orientação e Apoio Documental',
      'Hospedagem, Voos e Seguros',
      'Transporte e Planeamento de Itinerários',
    ],
    image: IMG_TRAVEL_DESK,
    services: [
      {
        slug: 'assistencia-passaportes-e-orientacao-documental',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Orientação e Apoio Documental',
        title: 'Assistência Administrativa e Orientação para Passaportes',
        shortDescription:
          'Apoio administrativo na organização do processo e orientação sobre os requisitos publicados pelas entidades oficiais.',
        detailedDescription:
          'Ajudamos a organizar a lista de documentos, esclarecer etapas administrativas e orientar o requerente no acompanhamento do pedido junto das entidades competentes.',
        problemSolved:
          'Falta de clareza sobre documentos exigidos e etapas administrativas atrasa preparativos de viagem.',
        benefits: [
          'Checklist organizado dos requisitos necessários.',
          'Orientação clara sobre o percurso administrativo.',
          'Atendimento transparente sem promessas indevidas.',
        ],
        included: [
          'Orientação administrativa e organização de checklist documental.',
          'Apoio na compreensão das etapas oficiais.',
          'Acompanhamento consultivo do processo pelo cliente.',
        ],
        whoIsItFor: [
          'Pessoas que estão a preparar o primeiro passaporte ou renovação e pretendem apoio organizativo.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Informação geral sobre o tipo de pedido (emissão ou renovação).',
          'Não envie números de BI, passaporte ou dados bancários nos formulários públicos.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Apoio administrativo conforme disponibilidade; prazos oficiais dependem das entidades',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A CJ Criativo emite passaportes ou garante data de agendamento?',
            answer:
              'Não. A CJ presta apenas assistência administrativa e orientação. A emissão e disponibilidade de agendamentos dependem exclusivamente das entidades oficiais.',
          },
        ],
        relatedSlugs: [
          'orientacao-documental-para-vistos',
          'pesquisa-e-reserva-de-hoteis',
          'organizacao-de-itinerarios',
        ],
        image: IMG_TRAVEL_DESK,
      },
      {
        slug: 'orientacao-documental-para-vistos',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Orientação e Apoio Documental',
        title: 'Orientação Documental para Vistos',
        shortDescription:
          'Organização de listas de documentos e orientação administrativa conforme informações oficiais de cada destino.',
        detailedDescription:
          'Apoiamos na verificação e organização da documentação necessária para submissão de pedidos de visto, reduzindo esquecimentos e desorganização.',
        problemSolved:
          'Processos de visto exigem atenção a vários comprovativos e detalhes formais que variam consoante o destino.',
        benefits: [
          'Lista clara de documentos organizada por prioridade.',
          'Orientação objectiva sobre prazos e preparação.',
          'Maior organização antes da marcação pelo titular.',
        ],
        included: [
          'Pesquisa de requisitos públicos divulgados pela entidade consular aplicável.',
          'Organização de checklist documental personalizado.',
          'Apoio administrativo na organização de dossiês.',
        ],
        whoIsItFor: [
          'Viajantes particulares e profissionais a preparar pedidos de visto.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'País de destino e motivo geral da viagem.',
          'Não enviar documentos de identificação ou dados bancários em formulários abertos.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme destino e análise do pedido',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Garantem a aprovação do visto?',
            answer:
              'Não. A decisão de concessão ou recusa pertence exclusivamente às autoridades consulares e migratórias.',
          },
        ],
        relatedSlugs: [
          'assistencia-passaportes-e-orientacao-documental',
          'orientacao-seguros-de-viagem',
          'pesquisa-e-reserva-de-hoteis',
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'pesquisa-e-reserva-de-hoteis',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Hospedagem, Voos e Seguros',
        title: 'Pesquisa e Reserva de Hotéis',
        shortDescription:
          'Pesquisa comparativa de alojamentos e apoio na solicitação de reserva conforme preferências e orçamento.',
        detailedDescription:
          'Pesquisamos opções de hospedagem alinhadas às datas, localização pretendida e condições desejadas, apresentando alternativas claras para aprovação antes de qualquer encaminhamento.',
        problemSolved:
          'Comparar dezenas de plataformas, políticas de cancelamento e localizações consome tempo e pode levar a escolhas desadequadas.',
        benefits: [
          'Selecção organizada de opções comparáveis.',
          'Clareza nas políticas de alteração e cancelamento do alojamento.',
          'Apoio na coordenação até à confirmação do fornecedor.',
        ],
        included: [
          'Pesquisa de hotéis e alojamentos conforme critérios do cliente.',
          'Comparação objectiva de localização e condições.',
          'Apoio no encaminhamento ou reserva após aprovação.',
        ],
        whoIsItFor: [
          'Viajantes em lazer, negócios ou deslocações familiares.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Cidade/zona de destino, datas previstas e número de hóspedes.',
          'Preferências gerais de alojamento e faixa pretendida.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme resposta dos fornecedores e datas pretendidas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A reserva fica garantida assim que envio o pedido?',
            answer:
              'Não. A reserva só é considerada confirmada após aprovação do cliente e confirmação efectiva emitida pelo alojamento ou fornecedor.',
          },
        ],
        relatedSlugs: [
          'pesquisa-e-comparacao-de-passagens-aereas',
          'pesquisa-transporte-e-transfer',
          'organizacao-de-itinerarios',
        ],
        image: IMG_TRAVEL_DESK,
      },
      {
        slug: 'pesquisa-e-comparacao-de-passagens-aereas',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Hospedagem, Voos e Seguros',
        title: 'Pesquisa e Comparação de Passagens Aéreas',
        shortDescription:
          'Levantamento e comparação de rotas, horários, escalas e condições de bagagem disponíveis.',
        detailedDescription:
          'Pesquisamos alternativas de voos para ajudar o cliente a comparar escalas, duração, regras de bagagem e opções junto de companhias ou operadores habilitados.',
        problemSolved:
          'Diferenças subtis de bagagem, escalas e taxas tornam difícil comparar passagens aéreas sem atenção técnica.',
        benefits: [
          'Comparação transparente entre horários, escalas e condições.',
          'Poupança de tempo na triagem de rotas.',
          'Encaminhamento responsável para operadores habilitados quando exigido.',
        ],
        included: [
          'Pesquisa de rotas e opções disponíveis nas datas indicadas.',
          'Quadro comparativo de horários, escalas e regras básicas.',
          'Orientação de encaminhamento após aprovação do cliente.',
        ],
        whoIsItFor: [
          'Particulares, famílias e empresas a planear deslocações aéreas.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Origem, destino, datas de ida/regresso e número de passageiros.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme disponibilidade de voos e horários',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Os preços pesquisados mantêm-se fixos?',
            answer:
              'Não. Tarifas e lugares em voos alteram-se dinamicamente e dependem exclusivamente das companhias aéreas e fornecedores.',
          },
        ],
        relatedSlugs: [
          'pesquisa-e-reserva-de-hoteis',
          'orientacao-seguros-de-viagem',
          'organizacao-de-viagens-familiares-e-profissionais',
        ],
        image: IMG_HERO,
      },
      {
        slug: 'orientacao-seguros-de-viagem',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Hospedagem, Voos e Seguros',
        title: 'Orientação sobre Seguros de Viagem',
        shortDescription:
          'Apoio informativo na compreensão de coberturas essenciais e encaminhamento para seguradoras habilitadas.',
        detailedDescription:
          'Explicamos os critérios frequentemente exigidos em viagens internacionais e auxiliamos na comparação informativa de opções disponíveis junto de seguradoras ou mediadores autorizados.',
        problemSolved:
          'Dúvidas sobre coberturas exigidas para determinados destinos levam a contratações incompletas.',
        benefits: [
          'Esclarecimento claro das coberturas básicas a verificar.',
          'Apoio organizado antes da contratação junto de entidade licenciada.',
        ],
        included: [
          'Orientação sobre aspectos essenciais a comparar em apólices.',
          'Apoio na organização de critérios para cotação junto de entidades habilitadas.',
        ],
        whoIsItFor: [
          'Viajantes que precisam de cumprir requisitos de visto ou viajar com maior precaução.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Destino, duração prevista e tipo de viagem.',
        ],
        limitations: [
          ...TRAVEL_LIMITATIONS,
          'A CJ Criativo não actua como seguradora nem emite apólices.',
        ],
        estimatedTimeline: 'Conforme disponibilidade das seguradoras',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A CJ emite a apólice do seguro?',
            answer:
              'Não. A emissão da apólice é feita exclusivamente por seguradoras ou operadores devidamente licenciados.',
          },
        ],
        relatedSlugs: [
          'orientacao-documental-para-vistos',
          'pesquisa-e-comparacao-de-passagens-aereas',
        ],
        image: IMG_ABOUT,
      },
      {
        slug: 'pesquisa-transporte-e-transfer',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Transporte e Planeamento de Itinerários',
        title: 'Pesquisa de Transporte e Transfer',
        shortDescription:
          'Pesquisa de alternativas de transporte local e transfer aeroporto-alojamento junto de fornecedores.',
        detailedDescription:
          'Levantamos opções disponíveis de transporte e transfer compatíveis com os horários de chegada e partida para facilitar deslocações organizadas.',
        problemSolved:
          'Chegar a um destino desconhecido sem planeamento de transporte gera atrasos e custos imprevistos.',
        benefits: [
          'Comparação de opções de deslocação e horários.',
          'Organização integrada com o itinerário e alojamento.',
        ],
        included: [
          'Pesquisa de alternativas de transfer e transporte.',
          'Apresentação de opções disponíveis para aprovação do cliente.',
        ],
        whoIsItFor: [
          'Viajantes individuais, famílias e equipas em viagem de trabalho.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Local de partida/chegada, datas e número de pessoas.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme disponibilidade dos operadores',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'A CJ opera frota própria de transporte?',
            answer:
              'Não. Prestamos pesquisa, organização e encaminhamento junto de fornecedores disponíveis.',
          },
        ],
        relatedSlugs: [
          'pesquisa-e-reserva-de-hoteis',
          'organizacao-de-itinerarios',
        ],
        image: IMG_TRAVEL_DESK,
      },
      {
        slug: 'organizacao-de-itinerarios',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Transporte e Planeamento de Itinerários',
        title: 'Organização de Itinerários',
        shortDescription:
          'Estruturação diária de horários, deslocações, reservas e pontos de interesse num documento claro.',
        detailedDescription:
          'Reunimos todas as informações de voos, alojamento, deslocações e actividades num roteiro prático, organizado dia a dia para consulta fácil durante a viagem.',
        problemSolved:
          'Emails soltos e informações fragmentadas criam confusão de horários e endereços durante uma viagem.',
        benefits: [
          'Documento único com sequência lógica de dias e horários.',
          'Maior tranquilidade no cumprimento de ligações e compromissos.',
        ],
        included: [
          'Roteiro organizado por dia e período.',
          'Integração de informações fornecidas pelo cliente.',
          'Entrega em formato digital fácil de consultar no telemóvel.',
        ],
        whoIsItFor: [
          'Viajantes em lazer ou trabalho com múltiplas paragens ou compromissos.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Datas, destino, preferências e detalhes já confirmados pelo cliente.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme duração da viagem e número de etapas',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'O itinerário inclui reservas confirmadas?',
            answer:
              'Não. O itinerário organiza as informações e planos; cada reserva depende de confirmação efectiva do respectivo fornecedor.',
          },
        ],
        relatedSlugs: [
          'organizacao-de-viagens-familiares-e-profissionais',
          'pesquisa-e-reserva-de-hoteis',
          'pesquisa-transporte-e-transfer',
        ],
        image: IMG_TRAVEL_DESK,
      },
      {
        slug: 'organizacao-de-viagens-familiares-e-profissionais',
        categorySlug: 'viagens-reservas',
        categoryName: 'Viagens & Reservas',
        subcategory: 'Transporte e Planeamento de Itinerários',
        title: 'Organização de Viagens Familiares e Profissionais',
        shortDescription:
          'Apoio coordenado no planeamento logístico de deslocações de famílias, equipas ou profissionais.',
        detailedDescription:
          'Consolidamos orientação documental, pesquisa de alojamento, comparação de voos, transfer e roteiro num único processo estruturado, respeitando o ritmo e orçamento de cada grupo.',
        problemSolved:
          'Coordenar viagens para várias pessoas multiplica tarefas administrativas e risco de desencontros.',
        benefits: [
          'Centralização da pesquisa e organização numa única interlocução.',
          'Apresentação clara das opções para validação conjunta.',
        ],
        included: [
          'Apoio coordenado em pesquisa de opções, checklist e itinerário.',
          'Organização logística adaptada a viagens familiares ou de trabalho.',
        ],
        whoIsItFor: [
          'Famílias a planear férias ou visitas.',
          'Empresas e profissionais a organizar deslocações.',
        ],
        process: TRAVEL_PROCESS,
        clientRequirements: [
          'Objectivo da viagem, destino, datas e número de viajantes.',
        ],
        limitations: TRAVEL_LIMITATIONS,
        estimatedTimeline: 'Conforme dimensão do grupo e destino',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Atendem grupos pequenos e deslocações profissionais?',
            answer:
              'Sim, analisamos cada pedido conforme o número de participantes e requisitos específicos.',
          },
        ],
        relatedSlugs: [
          'organizacao-de-itinerarios',
          'pesquisa-e-reserva-de-hoteis',
          'pesquisa-e-comparacao-de-passagens-aereas',
        ],
        image: IMG_HERO,
      },
    ],
  },

  // ===========================================================================
  // 6. INFORMÁTICA E SUPORTE TÉCNICO (preservada do catálogo existente)
  // ===========================================================================
  {
    slug: 'informatica-suporte-tecnico',
    code: '6',
    name: 'Informática e Suporte Técnico',
    shortDescription:
      'Assistência informática, configuração de redes, equipamentos e suporte técnico contínuo.',
    description:
      'Apoiamos particulares e empresas na manutenção lógica, configuração de redes locais e continuidade operacional dos seus equipamentos informáticos.',
    subcategories: [
      'Assistência e Manutenção',
      'Redes e Infraestrutura Local',
    ],
    image: IMG_IT_PRINTER,
    services: [
      {
        slug: 'assistencia-informatica',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Assistência e Manutenção',
        title: 'Assistência Informática',
        shortDescription:
          'Diagnóstico e apoio técnico para resolver falhas comuns em computadores e ambientes de trabalho.',
        detailedDescription:
          'Avaliamos problemas de desempenho, software ou configuração para restaurar o funcionamento estável dos seus equipamentos com comunicação transparente sobre eventuais peças ou encaminhamentos.',
        problemSolved:
          'Falhas técnicas inesperadas travam actividades diárias e atrasam entregas importantes.',
        benefits: [
          'Diagnóstico objectivo antes de recomendar intervenções.',
          'Orientação prática para prevenir falhas recorrentes.',
        ],
        included: [
          'Verificação básica de sistema e programas.',
          'Remoção de conflitos de configuração.',
          'Recomendações de segurança e backup.',
        ],
        whoIsItFor: ['Particulares, profissionais e pequenos escritórios.'],
        process: [
          'Registo dos sintomas apresentados.',
          'Avaliação técnica e alinhamento da intervenção.',
          'Execução, testes e entrega.',
        ],
        clientRequirements: ['Descrição do problema e acesso ao equipamento.'],
        limitations: [
          'Não instalamos software pirateado. Reparações electrónicas complexas podem depender de laboratório externo.',
        ],
        estimatedTimeline: 'Conforme diagnóstico inicial',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Fazem assistência remota ou presencial?',
            answer:
              'Conforme o tipo de problema, orientamos se o apoio pode ser digital ou presencial mediante agendamento.',
          },
        ],
        relatedSlugs: [
          'instalacao-windows-formatacao-optimizacao',
          'redes-e-equipamentos',
          'instalacao-configuracao-manutencao-impressoras',
        ],
        image: IMG_AUTOMATION,
      },
      {
        slug: 'redes-e-equipamentos',
        categorySlug: 'informatica-suporte-tecnico',
        categoryName: 'Informática e Suporte Técnico',
        subcategory: 'Redes e Infraestrutura Local',
        title: 'Redes e Equipamentos',
        shortDescription:
          'Apoio na configuração de routers, Wi-Fi, partilha de impressoras e ligação de equipamentos.',
        detailedDescription:
          'Organizamos redes locais básicas de escritórios e residências para melhorar a estabilidade de ligação entre computadores, internet e impressoras partilhadas.',
        problemSolved:
          'Sinais fracos, falhas de partilha e equipamentos desconectados atrapalham a rotina de equipa.',
        benefits: [
          'Ligação mais organizada entre computadores e periféricos.',
          'Boas práticas de segurança básica da rede local.',
        ],
        included: [
          'Configuração básica de routers e acesso Wi-Fi.',
          'Ligação de computadores e partilha de impressoras compatíveis.',
          'Testes de estabilidade.',
        ],
        whoIsItFor: ['Pequenos escritórios, lojas e ambientes domésticos de trabalho.'],
        process: [
          'Levantamento dos equipamentos existentes.',
          'Configuração e testes de ligação.',
          'Orientação básica de utilização.',
        ],
        clientRequirements: ['Equipamentos funcionais e credenciais administrativas da rede local.'],
        limitations: [
          'A qualidade e velocidade da internet dependem exclusivamente do operador de telecomunicações.',
        ],
        estimatedTimeline: 'Conforme número de equipamentos',
        pricingNote: PRICING_NOTE,
        faqs: [
          {
            question: 'Fornecem routers ou cablagem estruturada?',
            answer:
              'Eventual fornecimento de material é orçamentado separadamente conforme disponibilidade.',
          },
        ],
        relatedSlugs: [
          'assistencia-informatica',
          'instalacao-configuracao-manutencao-impressoras',
        ],
        image: IMG_IT_PRINTER,
      },
    ],
  },
];

export const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap((cat) => cat.services);

// Slugs representativos usados em referências internas
export const HOMEPAGE_FEATURED_SERVICE_SLUGS = [
  'criacao-de-sites-profissionais',
  'criacao-de-logotipo-e-identidade-visual',
  'gestao-profissional-de-redes-sociais',
  'curriculos-profissionais',
  'assistencia-passaportes-e-orientacao-documental',
  'assistencia-informatica',
] as const;

// Aliases para compatibilidade total com URLs antigas
const SERVICE_ALIASES: Record<string, string> = {
  'criacao-de-logotipo-profissional': 'criacao-de-logotipo-e-identidade-visual',
  'identidade-visual-e-branding': 'criacao-de-logotipo-e-identidade-visual',
  'materiais-publicitarios': 'flyers-banners-panfletos-artes-comerciais',
  'materiais-empresariais-e-corporativos': 'cartoes-de-visita-laminados',
  'gestao-de-redes-sociais': 'gestao-profissional-de-redes-sociais',
  'publicidade-digital': 'publicidade-e-links-patrocinados',
  'presenca-digital-empresarial': 'whatsapp-business-e-google-business',
  'criacao-de-curriculo-profissional': 'curriculos-profissionais',
  'curriculo-europeu': 'curriculos-profissionais',
  'carta-de-apresentacao-e-candidaturas': 'carta-de-apresentacao',
  'pesquisa-de-oportunidades-de-emprego': 'curriculos-profissionais',
  'agendamento-de-passaporte-e-reserva-de-hotel': 'assistencia-passaportes-e-orientacao-documental',
  'orientacao-documental-viagens': 'orientacao-documental-para-vistos',
  'apoio-em-viagens': 'organizacao-de-itinerarios',
  'instalacao-e-configuracao': 'instalacao-windows-formatacao-optimizacao',
  'impressoras-e-sistemas-bulk-ink': 'instalacao-configuracao-manutencao-impressoras',
  'manutencao-e-suporte-tecnico': 'assistencia-informatica',
  'sistemas-e-software-empresarial': 'criacao-de-sites-profissionais',
  'inteligencia-artificial-e-automacao': 'criacao-de-sites-profissionais',
  'solucoes-digitais-empresariais': 'criacao-de-sites-profissionais',
};

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const direct = ALL_SERVICES.find((s) => s.slug === slug);
  if (direct) return direct;
  const aliasTarget = SERVICE_ALIASES[slug];
  if (aliasTarget) return ALL_SERVICES.find((s) => s.slug === aliasTarget);
  return undefined;
}

export function getCategoryBySlug(slug: string): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.slug === slug);
}

export function getHomepageFeaturedServices(): ServiceItem[] {
  return HOMEPAGE_FEATURED_SERVICE_SLUGS.map((slug) => getServiceBySlug(slug)).filter(
    (s): s is ServiceItem => Boolean(s)
  );
}
