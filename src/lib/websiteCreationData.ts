export interface WebsiteTypeItem {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
}

export interface WebsiteGalleryProject {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  imagem: string;
  url: string;
  ativo: boolean;
}

export interface WebsitePackage {
  id: 'cj-start' | 'cj-business' | 'cj-premium';
  codigo: string;
  nome: string;
  precoKz: string;
  destaque?: boolean;
  selo?: string;
  resumo: string;
  publicoAlvo: string;
  introLista?: string;
  paginas: string;
  dominio: string;
  hospedagem: string;
  emailsCorporativos: string;
  certificadoSsl: string;
  backups: string;
  manutencao: string;
  suporte: string;
  revisoes: string;
  prazoEstimado: string;
  funcionalidades: string[];
  condicoesComerciais: string[];
  ctaLabel: string;
}

export interface WebsiteAddonItem {
  id: string;
  nome: string;
  precoKz: string;
  descricao: string;
  observacao: string;
}

export interface WebsiteComparisonRow {
  criterio: string;
  cjStart: string;
  cjBusiness: string;
  cjPremium: string;
}

export interface WebsiteProcessStep {
  numero: string;
  titulo: string;
  descricao: string;
}

export interface WebsiteFaqItem {
  tema: string;
  pergunta: string;
  resposta: string;
}

export const JANICE_HERO_IMAGE = 'https://iili.io/2jq4aCgf.jpg';

export const WEBSITE_BENEFITS = [
  {
    numero: '01',
    titulo: 'Credibilidade empresarial',
    descricao:
      'Um endereço próprio na internet reforça a confiança de clientes, parceiros e instituições desde o primeiro contacto.',
  },
  {
    numero: '02',
    titulo: 'Presença digital',
    descricao:
      'A tua marca deixa de depender apenas de redes sociais e mantém uma base oficial acessível a qualquer hora.',
  },
  {
    numero: '03',
    titulo: 'Divulgação de produtos e serviços',
    descricao:
      'Apresenta ofertas, características, imagens e diferenciais de forma organizada e fácil de consultar.',
  },
  {
    numero: '04',
    titulo: 'Captação de clientes',
    descricao:
      'Estrutura pensada para facilitar pedidos de orçamento, formulários de contacto e conversa directa no WhatsApp.',
  },
  {
    numero: '05',
    titulo: 'Acesso em computadores e telemóveis',
    descricao:
      'Design responsivo preparado para funcionar com fluidez em Android, iPhone, tablets e computadores.',
  },
  {
    numero: '06',
    titulo: 'Melhor apresentação da marca',
    descricao:
      'Identidade visual consistente, navegação clara e comunicação alinhada ao posicionamento do teu negócio.',
  },
] as const;

export const WEBSITE_TYPES: WebsiteTypeItem[] = [
  {
    id: 'websites-institucionais',
    nome: 'Websites institucionais',
    descricao:
      'Apresentação oficial de empresas, organizações e marcas com história, missão, serviços, equipa e canais de contacto.',
    imagem: '/src/assets/images/service_digital_web_1798410246192.jpg',
  },
  {
    id: 'websites-empresariais',
    nome: 'Websites empresariais',
    descricao:
      'Estruturas comerciais completas orientadas à credibilidade, exposição de serviços e geração de oportunidades de negócio.',
    imagem: '/src/assets/images/hero_cj_studio_1798410244518.jpg',
  },
  {
    id: 'lojas-online',
    nome: 'Lojas online',
    descricao:
      'Plataformas de comércio electrónico com catálogo por categorias, carrinho de compras, gestão de pedidos e pagamentos compatíveis.',
    imagem: '/src/assets/images/catalog_ecommerce_web_1798466720906.jpg',
  },
  {
    id: 'landing-pages',
    nome: 'Landing pages',
    descricao:
      'Páginas focadas numa campanha, lançamento ou serviço específico, pensadas para converter visitantes em contactos.',
    imagem: '/src/assets/images/web_type_landing_page_1798585519531.jpg',
  },
  {
    id: 'portefolios-profissionais',
    nome: 'Portefólios profissionais',
    descricao:
      'Espaços cuidados para profissionais, criadores e especialistas apresentarem trabalhos, competências e formas de contratação.',
    imagem: '/src/assets/images/service_design_comunicacao_1798410245609.jpg',
  },
  {
    id: 'restaurantes-e-hoteis',
    nome: 'Websites para restaurantes e hotéis',
    descricao:
      'Apresentação visual de espaços, menus, galerias de pratos ou quartos, localização e canais directos para reservas.',
    imagem: '/src/assets/images/web_type_hospitality_1798585519899.jpg',
  },
  {
    id: 'websites-para-escolas',
    nome: 'Websites para escolas',
    descricao:
      'Portais informativos para instituições de ensino com cursos, calendários, comunicados e canais de contacto para encarregados e alunos.',
    imagem: '/src/assets/images/web_type_education_1798585519647.jpg',
  },
  {
    id: 'plataformas-e-sistemas-web',
    nome: 'Plataformas e sistemas web personalizados',
    descricao:
      'Projectos à medida com áreas privadas, painéis administrativos, fluxos internos e integrações específicas conforme proposta.',
    imagem: '/src/assets/images/web_type_custom_platform_1798585519959.jpg',
  },
];

/**
 * Estrutura preparada para adicionar novos websites reais desenvolvidos pela CJ Criativo.
 * Para publicar um novo projecto, adicione um registo com URL real única e `ativo: true`.
 */
export const WEBSITE_GALLERY_PROJECTS: WebsiteGalleryProject[] = [
  {
    id: 'cj-criativo-website-oficial',
    nome: 'CJ Criativo — Website Oficial',
    categoria: 'Website Institucional',
    descricao:
      'Portal institucional e comercial oficial da CJ Criativo, com catálogo estruturado, Área de Cliente privada, Área Administrativa e formulários integrados.',
    imagem: '/src/assets/images/service_digital_web_1798410246192.jpg',
    url: 'https://cj-criativo.cjcriativo.workers.dev/',
    ativo: true,
  },
  {
    id: 'cj-criativo-plataforma-comercial',
    nome: 'CJ Criativo — Edição Comercial de Serviços',
    categoria: 'Website Empresarial',
    descricao:
      'Modelo comercial real da CJ Criativo dedicado à apresentação detalhada de serviços, pacotes comparativos e captação de pedidos.',
    imagem: '/src/assets/images/web_type_landing_page_1798585519531.jpg',
    url: 'https://cjcriativo-website01.cjcriativo.workers.dev/',
    ativo: true,
  },
];

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'cj-start',
    codigo: 'PACOTE 01',
    nome: 'CJ START',
    precoKz: '150.000 Kz',
    resumo:
      'Uma solução essencial para pequenos negócios, profissionais e empreendedores que precisam de uma presença digital profissional.',
    publicoAlvo: 'Ideal para quem deseja começar a apresentar o seu negócio na Internet.',
    paginas: 'Até 5 páginas',
    dominio: 'Incluído durante 12 meses',
    hospedagem: 'Incluída durante 12 meses',
    emailsCorporativos: 'Até 2 contas de e-mail profissional',
    certificadoSsl: 'Sim (navegação segura HTTPS)',
    backups: 'Backup incluído',
    manutencao: 'Não incluída (condições mensais pendentes de confirmação)',
    suporte: 'Apoio durante o desenvolvimento; suporte contínuo pós-entrega sob consulta',
    revisoes: 'Até 2 revisões',
    prazoEstimado: '7 a 12 dias úteis após entrega dos conteúdos (confirmado em proposta)',
    funcionalidades: [
      'Até 5 páginas.',
      'Design moderno e responsivo.',
      'Domínio e alojamento durante 12 meses.',
      'Certificado SSL.',
      'Até 2 contas de e-mail profissional.',
      'Formulário de contacto.',
      'Integração com WhatsApp.',
      'Configuração básica de SEO.',
      'Backup.',
      'Até 2 revisões.',
    ],
    condicoesComerciais: [
      'Após 12 meses, aplicam-se os custos anuais de renovação de domínio e alojamento.',
      'O cliente fornece logótipo, textos e imagens (ou contrata estes materiais à parte).',
      'Pagamento faseado combinado antes do início (percentual exacto pendente de confirmação na proposta).',
    ],
    ctaLabel: 'ESCOLHER ESTE PACOTE',
  },
  {
    id: 'cj-business',
    codigo: 'PACOTE 02',
    nome: 'CJ BUSINESS',
    precoKz: '250.000 Kz',
    destaque: true,
    selo: 'Recomendado',
    resumo:
      'Uma solução mais completa para empresas e negócios que precisam de apresentar mais informações, produtos e serviços.',
    publicoAlvo:
      'Ideal para negócios que pretendem fortalecer a sua presença digital e captar mais clientes.',
    introLista: 'Inclui tudo do CJ START, mais:',
    paginas: 'Até 8 páginas',
    dominio: 'Incluído durante 12 meses',
    hospedagem: 'Incluída durante 12 meses',
    emailsCorporativos: 'Até 5 contas de e-mail profissional',
    certificadoSsl: 'Sim (navegação segura HTTPS)',
    backups: 'Backup diário, quando suportado pelo alojamento',
    manutencao: 'Não incluída (condições mensais pendentes de confirmação)',
    suporte: 'Apoio durante o desenvolvimento; suporte contínuo pós-entrega sob consulta',
    revisoes: 'Até 3 revisões',
    prazoEstimado: '10 a 16 dias úteis após entrega dos conteúdos (confirmado em proposta)',
    funcionalidades: [
      'Até 8 páginas.',
      'Catálogo de produtos ou serviços.',
      'Galeria de imagens.',
      'Formulários avançados.',
      'Integração com Google Maps.',
      'Secção de notícias ou blog.',
      'SEO mais completo.',
      'Até 5 contas de e-mail profissional.',
      'Backup diário, quando suportado pelo alojamento.',
      'Até 3 revisões.',
    ],
    condicoesComerciais: [
      'Após 12 meses, aplicam-se os custos anuais de renovação de domínio e alojamento.',
      'O cliente fornece logótipo, textos e imagens (ou contrata estes materiais à parte).',
      'Pagamento faseado combinado antes do início (percentual exacto pendente de confirmação na proposta).',
    ],
    ctaLabel: 'ESCOLHER ESTE PACOTE',
  },
  {
    id: 'cj-premium',
    codigo: 'PACOTE 03',
    nome: 'CJ PREMIUM',
    precoKz: '400.000 Kz',
    resumo:
      'Uma solução avançada para empresas que precisam de uma presença digital robusta, personalizada e preparada para crescer.',
    publicoAlvo: 'Ideal para empresas que procuram uma solução digital mais completa.',
    introLista: 'Inclui tudo do CJ BUSINESS, mais:',
    paginas: 'Até 12 páginas',
    dominio: 'Incluído durante 12 meses',
    hospedagem: 'Incluída durante 12 meses',
    emailsCorporativos: 'Até 10 contas de e-mail profissional',
    certificadoSsl: 'Sim (navegação segura HTTPS)',
    backups: 'Backup diário, quando suportado pelo alojamento',
    manutencao: 'Acompanhamento durante 30 dias após a entrega (após esse período, pendente de confirmação)',
    suporte: 'Acompanhamento prioritário durante 30 dias após a entrega',
    revisoes: 'Até 5 revisões',
    prazoEstimado: '15 a 25 dias úteis conforme escopo aprovado (confirmado em proposta)',
    funcionalidades: [
      'Até 12 páginas.',
      'Catálogo até 50 produtos ou itens.',
      'Pesquisa e filtros, quando aplicáveis.',
      'Integrações adicionais conforme necessidade.',
      'Até 10 contas de e-mail profissional.',
      'Otimização de desempenho.',
      'SEO técnico.',
      'Integração com ferramentas de análise, como Google Analytics.',
      'Até 5 revisões.',
      'Acompanhamento durante 30 dias após a entrega.',
    ],
    condicoesComerciais: [
      'Após 12 meses, aplicam-se os custos anuais de renovação de domínio e alojamento.',
      'Funcionalidades fora do escopo são avaliadas e orçamentadas previamente com transparência.',
      'Pagamento faseado combinado antes do início (percentual exacto pendente de confirmação na proposta).',
    ],
    ctaLabel: 'ESCOLHER ESTE PACOTE',
  },
];

export const WEBSITE_ADDONS: WebsiteAddonItem[] = [
  {
    id: 'loja-virtual-pagamentos',
    nome: 'Loja Virtual com Pagamentos',
    precoKz: '450.000 Kz',
    descricao:
      'Catálogo completo por categorias, carrinho de compras, gestão de pedidos e integração de métodos de pagamento compatíveis.',
    observacao:
      'Inclui até 20 produtos cadastrados na entrega, domínio e hospedagem 12 meses e SSL. Aprovações e taxas de gateways bancários externos são tratadas à parte.',
  },
  {
    id: 'email-corporativo-adicional',
    nome: 'E-mail corporativo adicional',
    precoKz: '5.000 Kz',
    descricao: 'Conta de e-mail profissional adicional com domínio empresarial.',
    observacao: 'Periodicidade exacta de renovação anual pendente de confirmação na proposta.',
  },
];

export const WEBSITE_COMPARISON_ROWS: WebsiteComparisonRow[] = [
  { criterio: 'Preço', cjStart: '150.000 Kz', cjBusiness: '250.000 Kz', cjPremium: '400.000 Kz' },
  { criterio: 'Número de páginas', cjStart: 'Até 5', cjBusiness: 'Até 8', cjPremium: 'Até 12' },
  { criterio: 'Domínio e alojamento', cjStart: '12 meses', cjBusiness: '12 meses', cjPremium: '12 meses' },
  { criterio: 'Certificado SSL', cjStart: 'Sim', cjBusiness: 'Sim', cjPremium: 'Sim' },
  { criterio: 'E-mails profissionais', cjStart: 'Até 2', cjBusiness: 'Até 5', cjPremium: 'Até 10' },
  { criterio: 'Integração WhatsApp', cjStart: 'Sim', cjBusiness: 'Sim', cjPremium: 'Sim' },
  { criterio: 'Catálogo', cjStart: 'Não', cjBusiness: 'Sim', cjPremium: 'Até 50 itens' },
  { criterio: 'Galeria de imagens', cjStart: 'Não', cjBusiness: 'Sim', cjPremium: 'Sim' },
  { criterio: 'Notícias ou blog', cjStart: 'Não', cjBusiness: 'Sim', cjPremium: 'Sim' },
  { criterio: 'Google Maps', cjStart: 'Não', cjBusiness: 'Sim', cjPremium: 'Sim' },
  { criterio: 'Backups', cjStart: 'Backup incluído', cjBusiness: 'Diário (quando suportado)', cjPremium: 'Diário (quando suportado)' },
  { criterio: 'SEO', cjStart: 'Básico', cjBusiness: 'Mais completo', cjPremium: 'Técnico' },
  { criterio: 'Google Analytics', cjStart: 'Não', cjBusiness: 'Não', cjPremium: 'Sim' },
  { criterio: 'Revisões incluídas', cjStart: 'Até 2', cjBusiness: 'Até 3', cjPremium: 'Até 5' },
  { criterio: 'Acompanhamento pós-entrega', cjStart: 'Não incluído', cjBusiness: 'Não incluído', cjPremium: '30 dias' },
];

export const WEBSITE_PROCESS_STEPS: WebsiteProcessStep[] = [
  {
    numero: '01',
    titulo: 'Escolha do pacote',
    descricao: 'O cliente compara as características e escolhe o pacote ideal para o seu objectivo.',
  },
  {
    numero: '02',
    titulo: 'Envio da solicitação',
    descricao: 'Preenchimento do formulário por etapas com dados do negócio, requisitos e materiais.',
  },
  {
    numero: '03',
    titulo: 'Análise dos requisitos',
    descricao: 'A equipa CJ Criativo avalia o pedido, integrações pretendidas e enquadramento técnico.',
  },
  {
    numero: '04',
    titulo: 'Confirmação do projeto',
    descricao: 'Alinhamento final do escopo, cronograma, condições comerciais e recepção dos materiais.',
  },
  {
    numero: '05',
    titulo: 'Desenvolvimento',
    descricao: 'Construção do design responsivo, configuração técnica, formulários e integrações acordadas.',
  },
  {
    numero: '06',
    titulo: 'Aprovação',
    descricao: 'O cliente revisa o website e solicita as alterações incluídas nas rondas do pacote.',
  },
  {
    numero: '07',
    titulo: 'Publicação e entrega',
    descricao: 'Testes finais em computador e telemóvel, publicação no domínio e entrega oficial.',
  },
];

export const WEBSITE_FAQS: WebsiteFaqItem[] = [
  {
    tema: 'Preços',
    pergunta: 'Quais são os preços e diferenças entre os pacotes?',
    resposta:
      'Os pacotes principais são: CJ START (150.000 Kz, até 5 páginas essenciais), CJ BUSINESS (250.000 Kz, até 8 páginas com catálogo, galeria, blog, Google Maps e SEO mais completo) e CJ PREMIUM (400.000 Kz, até 12 páginas, catálogo até 50 itens com pesquisa/filtros, SEO técnico, Analytics e 30 dias de acompanhamento). Funcionalidades adicionais como Loja Virtual com Pagamentos (450.000 Kz) são orçamentadas com transparência.',
  },
  {
    tema: 'Prazos',
    pergunta: 'Quanto tempo demora a criação de um website?',
    resposta:
      'Como referência comercial: 7 a 12 dias úteis no CJ START, 10 a 16 dias úteis no CJ BUSINESS e 15 a 25 dias úteis no CJ PREMIUM, sempre contados após aprovação do briefing, confirmação do pagamento inicial e recepção completa dos materiais (logótipo, textos e imagens).',
  },
  {
    tema: 'Domínio',
    pergunta: 'O domínio está incluído?',
    resposta:
      'Sim. Os três pacotes (CJ START, CJ BUSINESS e CJ PREMIUM) incluem domínio durante os primeiros 12 meses, sujeito à disponibilidade real do nome pretendido. Após esse período, aplicam-se os custos anuais de renovação.',
  },
  {
    tema: 'Hospedagem',
    pergunta: 'A hospedagem (alojamento web) está incluída?',
    resposta:
      'Sim. Todos os pacotes incluem hospedagem durante os primeiros 12 meses. A renovação anual a partir do segundo ano é tratada separadamente com aviso prévio.',
  },
  {
    tema: 'Emails profissionais',
    pergunta: 'Quantos emails corporativos vêm incluídos?',
    resposta:
      'O CJ START inclui até 2 contas de e-mail profissional, o CJ BUSINESS inclui até 5 contas e o CJ PREMIUM inclui até 10 contas. Caso precise de mais contas, o serviço adicional de e-mail corporativo está listado a 5.000 Kz (periodicidade de renovação pendente de confirmação na proposta).',
  },
  {
    tema: 'SSL',
    pergunta: 'O certificado SSL (cadeado seguro HTTPS) está incluído?',
    resposta:
      'Sim. Os três pacotes incluem configuração de certificado SSL para navegação segura em computadores e telemóveis.',
  },
  {
    tema: 'Alterações',
    pergunta: 'Posso solicitar alterações antes da publicação?',
    resposta:
      'Sim. Cada pacote inclui rondas de revisão antes da publicação final: até 2 revisões no CJ START, até 3 no CJ BUSINESS e até 5 no CJ PREMIUM. Alterações fora do escopo aprovado são orçamentadas previamente.',
  },
  {
    tema: 'Manutenção',
    pergunta: 'A manutenção contínua está incluída nos pacotes?',
    resposta:
      'A manutenção mensal contínua não está incluída nos pacotes base CJ START e CJ BUSINESS. No CJ PREMIUM está incluído acompanhamento durante 30 dias após a entrega. Planos de manutenção mensal após esse período encontram-se pendentes de confirmação e podem ser solicitados sob consulta.',
  },
  {
    tema: 'Suporte',
    pergunta: 'Como funciona o suporte?',
    resposta:
      'Durante o desenvolvimento, todos os clientes contam com apoio e orientação técnica da equipa CJ Criativo. No pacote CJ PREMIUM, inclui-se acompanhamento pós-entrega durante 30 dias.',
  },
  {
    tema: 'Pagamento',
    pergunta: 'Quais são as condições de pagamento?',
    resposta:
      'O pagamento é faseado e combinado antes do início da execução. A percentagem exacta de entrada e as formas de liquidação finais são confirmadas na proposta comercial (detalhe de parcelas pendente de confirmação).',
  },
  {
    tema: 'Funcionalidades personalizadas',
    pergunta: 'Posso pedir funcionalidades personalizadas ou loja virtual?',
    resposta:
      'Sim. Pode adicionar uma Loja Virtual com Pagamentos (450.000 Kz) ou descrever funcionalidades personalizadas no formulário de solicitação (como áreas privadas, reservas ou integrações específicas). Taxas ou aprovações de serviços externos são sempre informadas antes da aprovação.',
  },
];

export const WEBSITE_REQUEST_OPTIONS = {
  tiposWebsite: [
    'Website institucional',
    'Website empresarial',
    'Loja online (e-commerce)',
    'Landing page',
    'Portefólio profissional',
    'Website para restaurante ou hotel',
    'Website para escola / instituição',
    'Plataforma ou sistema web personalizado',
    'Outro tipo de website',
  ],
  objectivos: [
    'Apresentar a empresa e serviços com credibilidade',
    'Receber pedidos de orçamento e contactos no WhatsApp',
    'Vender produtos ou divulgar catálogo online',
    'Apoiar campanhas de marketing digital',
    'Centralizar portefólio ou projectos',
    'Outro objectivo',
  ],
  paginasSugeridas: [
    'Até 5 páginas (CJ START)',
    '6 a 8 páginas (CJ BUSINESS)',
    '9 a 12 páginas (CJ PREMIUM)',
    'Mais de 12 páginas (personalizado)',
    'Ainda não tenho certeza',
  ],
  simNaoDuvida: ['Sim', 'Não', 'Ainda não sei'] as const,
} as const;

export function getWebsitePackageById(id: string | null): WebsitePackage | undefined {
  if (!id) return undefined;
  const normalized = id.toLowerCase().trim();
  return WEBSITE_PACKAGES.find((p) => p.id === normalized);
}
