import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { DEMO_PROJECTS } from '../lib/projectsData';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

const AREAS_DE_ACTUACAO = [
  {
    name: 'Tecnologia',
    description:
      'Websites profissionais, lojas virtuais, suporte técnico, impressoras, email corporativo, domínios e assistência digital.',
    to: '/servicos/categoria/tecnologia',
    image: '/src/assets/images/catalog_ecommerce_web_1798466720906.jpg',
    actionLabel: 'Ver mais',
  },
  {
    name: 'Design & Gráfica',
    description:
      'Logótipos, identidade visual, flyers, banners, cartões de visita laminados, lonas, vinil e personalização promocional.',
    to: '/servicos/categoria/design-grafica',
    image: '/src/assets/images/catalog_branding_print_1798466722205.jpg',
    actionLabel: 'Ver mais',
  },
  {
    name: 'Marketing Digital',
    description:
      'Publicidade patrocinada no Facebook e Instagram, gestão de redes sociais, WhatsApp Business e Google Business.',
    to: '/servicos/categoria/marketing-digital',
    image: '/src/assets/images/catalog_marketing_social_1798466721112.jpg',
    actionLabel: 'Ver mais',
  },
  {
    name: 'Documentos',
    description:
      'Currículos profissionais, cartas de apresentação, estágio, NIF, noivado, trabalhos escolares estruturados e planilhas Excel.',
    to: '/servicos/categoria/documentos-emprego',
    image: '/src/assets/images/catalog_documents_cv_1798466721765.jpg',
    actionLabel: 'Ver mais',
  },
  {
    name: 'Viagens & Reservas',
    description:
      'Assistência administrativa, orientação documental, pesquisa de hotéis, voos, seguros, transporte e itinerários.',
    to: '/servicos/categoria/viagens-reservas',
    image: '/src/assets/images/catalog_travel_reservations_1798466723155.jpg',
    actionLabel: 'Ver mais',
  },
  {
    name: 'Soluções Personalizadas',
    description:
      'Análise de necessidades específicas que exigem combinação de serviços, acompanhamento dedicado ou integração de parceiros.',
    to: '/solucoes-personalizadas',
    image: '/src/assets/images/catalog_it_printer_support_1798466722279.jpg',
    actionLabel: 'Ver mais',
  },
];

const WHY_CHOOSE_CJ = [
  {
    number: '01',
    title: 'Soluções orientadas às necessidades',
    description: 'Cada proposta nasce da compreensão concreta do desafio ou objectivo apresentado.',
  },
  {
    number: '02',
    title: 'Atendimento próximo',
    description: 'Comunicação directa através de canais digitais e reuniões presenciais por agendamento.',
  },
  {
    number: '03',
    title: 'Criatividade e tecnologia',
    description: 'Ligamos visão criativa, ferramentas digitais e execução técnica num só espaço.',
  },
  {
    number: '04',
    title: 'Comunicação transparente',
    description: 'Esclarecemos prazos, âmbito e serviços que dependem de parceiros ou entidades externas.',
  },
  {
    number: '05',
    title: 'Compromisso com a qualidade',
    description: 'Rigor estético e funcional em cada etapa do desenvolvimento e da entrega.',
  },
  {
    number: '06',
    title: 'Diferentes áreas de competência',
    description: 'Apoio integrado em tecnologia, design, marketing digital, documentos, viagens e suporte técnico.',
  },
  {
    number: '07',
    title: 'Acompanhamento dos pedidos',
    description: 'Área de Cliente privada para seguir propostas, evolução dos projectos e documentos.',
  },
];

const WORK_PROCESS = [
  {
    step: '01',
    title: 'Conhecemos a necessidade',
    description: 'Ouvimos o contexto, os objectivos e o problema que precisa de resolver.',
  },
  {
    step: '02',
    title: 'Analisamos o pedido',
    description: 'Avaliamos a viabilidade técnica, o âmbito e eventuais dependências externas.',
  },
  {
    step: '03',
    title: 'Apresentamos uma proposta',
    description: 'Enviamos uma proposta clara com a solução recomendada e orçamento sob consulta.',
  },
  {
    step: '04',
    title: 'O cliente aprova',
    description: 'Confirmamos todos os detalhes em conjunto antes de iniciar a execução.',
  },
  {
    step: '05',
    title: 'Desenvolvemos a solução',
    description: 'Executamos o trabalho com organização, criatividade e rigor técnico.',
  },
  {
    step: '06',
    title: 'Entregamos e acompanhamos',
    description: 'Concluímos a entrega e prestamos o acompanhamento previsto para a solução.',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'CJ Criativo — Soluções Criativas, Digitais e Tecnológicas em Angola',
    description:
      'Criamos soluções para si. Soluções criativas, digitais e tecnológicas para pessoas, empresas e organizações em Angola. Explore os nossos serviços.',
    path: '/',
  });

  const featuredProjects = DEMO_PROJECTS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* SECÇÃO 1 — Hero principal */}
      <section className="relative bg-[#0B0B0B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.heroImage}
            alt="Ambiente criativo e tecnológico da CJ Criativo"
            className="w-full h-full object-cover object-center"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/75 to-[#0B0B0B]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-[#0B0B0B]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,106,0,0.22),transparent_42%)]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 md:pt-44 md:pb-32 lg:pt-48 lg:pb-36">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-white">
              Criamos soluções{' '}
              <span className="cj-text-orange-gradient">para si.</span>
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
              Soluções criativas, digitais e tecnológicas para pessoas, empresas e organizações que
              procuram transformar ideias em resultados.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/servicos"
                className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
              >
                <span>Explorar serviços</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contactos"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
              >
                Falar connosco
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECÇÃO 2 — Apresentação da CJ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Equipa CJ Criativo em sessão de planeamento de soluções"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="w-16 h-0.5 cj-divider-orange" aria-hidden="true" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
              Mais do que serviços, desenvolvemos soluções.
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
              A CJ Criativo é uma empresa de soluções criativas, digitais e tecnológicas, dedicada a
              ajudar particulares, profissionais, empresas e organizações a responder às suas
              necessidades através de serviços pensados para cada realidade.
            </p>
            <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
              Combinamos criatividade, tecnologia e visão prática para desenvolver soluções que
              contribuem para a apresentação, organização e evolução dos nossos clientes.
            </p>
            <div className="pt-2">
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
              >
                <span>Conheça a CJ Criativo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECÇÃO 3 — Áreas de actuação */}
      <section className="cj-surface-soft-gradient border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#FF6A00]">Áreas de actuação</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
                Competências integradas para diferentes necessidades
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Cada área reúne serviços próprios e, quando necessário, articulamos parceiros ou
                entidades externas com total transparência.
              </p>
            </div>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AREAS_DE_ACTUACAO.map((area) => (
              <article
                key={area.name}
                className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
              >
                <div className="p-3 pb-0">
                  <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                    <SafeImage
                      src={area.image}
                      alt={area.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-[#0B0B0B]">{area.name}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-2.5 flex-1">
                    {area.description}
                  </p>
                  <div className="pt-5 mt-5 border-t border-neutral-100">
                    <Link
                      to={area.to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                    >
                      <span>{area.actionLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECÇÃO 4 — Serviço em destaque */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="cj-surface-accent-dark rounded-3xl overflow-hidden text-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6">
            <p className="text-sm font-semibold text-[#FF6A00]">Serviço em destaque</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
              Criação de Sites Profissionais
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed max-w-lg">
              Desenvolvemos websites modernos, responsivos e adaptados às necessidades de empresas,
              profissionais e projectos que pretendem fortalecer a sua presença digital.
            </p>
            <p className="text-sm text-neutral-400">
              Valor: <span className="text-white font-medium">Sob consulta</span>
            </p>
            <div className="pt-2">
              <Link
                to="/servicos/criacao-de-sites-profissionais"
                className="cj-btn-gradient inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
              >
                <span>Conhecer o serviço</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[300px] lg:min-h-[420px] relative">
            <SafeImage
              src="/src/assets/images/service_digital_web_1798410246192.jpg"
              alt="Desenvolvimento de websites profissionais responsivos"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0B0B0B] to-transparent"
            />
          </div>
        </div>
      </section>

      {/* SECÇÃO 5 — Portefólio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#FF6A00]">Portefólio</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
              Trabalhos realizados e demonstrações
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              Distinguimos com transparência o que é trabalho realizado e o que é demonstração
              conceptual. Não atribuímos demonstrações a clientes reais.
            </p>
          </div>
          <Link
            to="/projetos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ver portefólio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projetos/${project.slug}`}
              className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
            >
              <div className="p-3 pb-0">
                <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#0B0B0B]">
                    {project.isDemo ? 'Demonstração' : 'Trabalho realizado'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B0B0B] mt-2 group-hover:text-[#FF6A00] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-2 flex-1">
                  {project.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0B] mt-5">
                  Ver detalhes
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECÇÃO 6 — Porquê escolher a CJ */}
      <section className="cj-surface-soft-gradient border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Porquê escolher a CJ</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
                Princípios que sustentam cada entrega
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Trabalhamos com clareza, responsabilidade e acompanhamento real em vez de promessas
                exageradas.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
                {WHY_CHOOSE_CJ.map((item) => (
                  <div
                    key={item.number}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-1 font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="sm:col-span-5 text-base font-bold text-[#0B0B0B]">
                      {item.title}
                    </h3>
                    <p className="sm:col-span-6 text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECÇÃO 7 — Como trabalhamos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Processo de trabalho</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            Como trabalhamos
          </h2>
          <p className="text-neutral-600 text-base leading-relaxed">
            Um percurso simples e transparente desde o primeiro contacto até ao acompanhamento final.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {WORK_PROCESS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col pt-6 border-t-2 border-neutral-200 hover:border-[#FF6A00] transition-colors"
            >
              <span className="font-mono text-sm font-semibold text-[#FF6A00] tabular-nums">
                {item.step}
              </span>
              <h3 className="text-lg font-bold text-[#0B0B0B] mt-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECÇÃO 8 — Soluções personalizadas */}
      <section className="bg-neutral-50 border-y border-neutral-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center space-y-6">
          <p className="text-sm font-semibold text-[#FF6A00]">Soluções personalizadas</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            Não encontrou exactamente o que procura?
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            Cada necessidade é diferente. Se não encontrou o serviço que procura no nosso catálogo,
            apresente-nos a sua ideia. A nossa equipa irá analisar o pedido e verificar a melhor
            forma de o ajudar.
          </p>
          <div className="pt-2">
            <Link
              to="/solucoes-personalizadas"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              <span>Solicitar uma solução personalizada</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECÇÃO 9 — Chamada final */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="cj-surface-dark-gradient text-white rounded-3xl px-8 py-16 sm:px-14 sm:py-20 lg:px-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_90%_50%,rgba(255,106,0,0.22),transparent_65%)] pointer-events-none"
          />
          <div className="relative max-w-2xl space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              A sua próxima solução começa aqui.
            </h2>
            <p className="text-neutral-300 text-base leading-relaxed max-w-xl">
              Conte-nos o que precisa. Estamos preparados para compreender a sua necessidade e
              apresentar uma solução adequada.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-4 shrink-0">
            <WhatsAppButton
              label="Falar pelo WhatsApp"
              message="Olá CJ Criativo, gostaria de apresentar uma necessidade e saber como podem ajudar."
            />
            <Link
              to="/servicos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-neutral-600 text-white text-sm font-semibold hover:border-white transition-colors whitespace-nowrap"
            >
              <span>Explorar serviços</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
