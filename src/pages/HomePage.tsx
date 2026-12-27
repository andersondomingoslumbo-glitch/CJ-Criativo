import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, FolderOpen, FileText, UserRound } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { DEMO_PROJECTS } from '../lib/projectsData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

const QUICK_ACTIONS = [
  {
    label: 'Serviços',
    title: 'Explorar serviços',
    to: '/servicos',
    icon: Compass,
  },
  {
    label: 'Portefólio',
    title: 'Conhecer projetos',
    to: '/projetos',
    icon: FolderOpen,
  },
  {
    label: 'Orçamento',
    title: 'Solicitar uma proposta',
    to: '/solicitar-proposta',
    icon: FileText,
  },
  {
    label: 'Acesso privado',
    title: 'Aceder à área de cliente',
    to: '/area-cliente',
    icon: UserRound,
  },
];

const WORK_PROCESS = [
  {
    step: '01',
    title: 'Apresentação da necessidade',
    description: 'O cliente apresenta a sua necessidade, desafio ou objetivo inicial.',
  },
  {
    step: '02',
    title: 'Análise e proposta',
    description: 'A CJ analisa o contexto e propõe uma solução clara e ajustada.',
  },
  {
    step: '03',
    title: 'Desenvolvimento',
    description: 'O projeto é desenvolvido com rigor criativo, técnico e estratégico.',
  },
  {
    step: '04',
    title: 'Entrega da solução',
    description: 'A solução é entregue organizada e pronta para utilização real.',
  },
  {
    step: '05',
    title: 'Acompanhamento',
    description: 'É prestado o acompanhamento necessário para consolidar resultados.',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'CJ Criativo — Soluções Criativas, Digitais e Tecnológicas',
    description:
      'Criamos soluções para si. Soluções criativas, digitais e tecnológicas para transformar ideias em resultados em Angola.',
    path: '/',
  });

  const primaryCategories = SERVICE_CATEGORIES.slice(0, 3);
  const secondaryCategories = SERVICE_CATEGORIES.slice(3, 5);
  const featuredProjects = DEMO_PROJECTS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Secção 1 — Hero principal cinematográfico */}
      <section className="relative bg-[#0B0B0B] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.heroImage}
            alt="Estúdio moderno da CJ Criativo com arquitetura em vidro e iluminação quente"
            className="w-full h-full object-cover object-center"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/70 to-[#0B0B0B]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-transparent to-[#0B0B0B]/40"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-32 md:pt-44 md:pb-40 lg:pt-48 lg:pb-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-white">
              Criamos soluções para si.
            </h1>
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl">
              Soluções criativas, digitais e tecnológicas para transformar ideias em resultados.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/servicos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
              >
                <span>Conhecer os nossos serviços</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contactos"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
              >
                Falar com a CJ
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Secção 2 — Painel de acesso rápido flutuante */}
      <section aria-label="Acesso rápido" className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 md:-mt-14">
        <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(11,11,11,0.10)] border border-neutral-100 p-2 sm:p-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-neutral-200/80">
            {QUICK_ACTIONS.map((action, index) => {
              const Icon = action.icon;
              const isPrimary = index === 2;
              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className={`group flex items-center justify-between gap-4 px-5 py-4 rounded-xl transition-colors ${
                    isPrimary
                      ? 'bg-[#0B0B0B] text-white hover:bg-[#FF6A00] sm:mx-1 lg:mx-2 my-1 sm:my-0'
                      : 'hover:bg-neutral-50 text-[#0B0B0B]'
                  }`}
                >
                  <div className="min-w-0">
                    <span
                      className={`block text-xs font-medium ${
                        isPrimary ? 'text-neutral-300 group-hover:text-white/90' : 'text-neutral-500'
                      }`}
                    >
                      {action.label}
                    </span>
                    <span className="block text-sm font-semibold mt-0.5 truncate">
                      {action.title}
                    </span>
                  </div>
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      isPrimary ? 'text-white' : 'text-[#FF6A00]'
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secção 3 — Soluções em destaque */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 lg:pt-28 lg:pb-24">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            O que podemos criar para si?
          </h2>
          <p className="text-neutral-600 text-base leading-relaxed">
            Integramos criatividade, tecnologia e execução para apoiar pessoas, empreendedores e
            organizações com soluções completas e escaláveis.
          </p>
        </div>

        {/* Grelha principal de 3 categorias */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {primaryCategories.map((category) => (
            <article
              key={category.slug}
              className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
            >
              <div className="p-3 pb-0">
                <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-medium text-neutral-500 tabular-nums">
                  {category.index} · Solução integrada
                </p>
                <h3 className="text-xl font-bold text-[#0B0B0B] mt-2">{category.name}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-2.5 flex-1">
                  {category.shortDescription}
                </p>
                <div className="pt-5 mt-5 border-t border-neutral-100">
                  <Link
                    to={`/servicos?area=${category.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                  >
                    <span>Ver serviços</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Segunda linha assimétrica de 2 categorias */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {secondaryCategories.map((category) => (
            <article
              key={category.slug}
              className="group flex flex-col sm:flex-row bg-neutral-50 rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
            >
              <div className="sm:w-2/5 p-3 sm:pr-0">
                <div className="h-48 sm:h-full overflow-hidden rounded-xl bg-neutral-200">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="sm:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-neutral-500 tabular-nums">
                    {category.index} · Solução integrada
                  </p>
                  <h3 className="text-xl font-bold text-[#0B0B0B] mt-2">{category.name}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-2.5">
                    {category.shortDescription}
                  </p>
                </div>
                <div className="pt-5 mt-5 border-t border-neutral-200/70">
                  <Link
                    to={`/servicos?area=${category.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                  >
                    <span>Ver serviços</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Secção 4 — Apresentação institucional */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Equipa CJ Criativo em reunião de estratégia e arquitetura de soluções"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-semibold text-[#FF6A00]">Sobre a CJ Criativo</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
              Mais do que criatividade, criamos soluções.
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
              A CJ Criativo evoluiu para responder às exigências reais de quem constrói negócios,
              instituições e projetos ambiciosos. Não atuamos apenas na superfície visual:
              combinamos design, presença digital, tecnologia e organização de processos para
              resolver problemas concretos.
            </p>
            <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
              Com base em Angola e visão preparada para expansão internacional, o nosso compromisso
              é oferecer clareza, rigor técnico e proximidade em cada etapa do trabalho.
            </p>
            <div className="pt-2">
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
              >
                <span>Conhecer a CJ</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Secção 5 — Como trabalhamos */}
      <section className="bg-neutral-50 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#FF6A00]">Processo de atendimento</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
              Como trabalhamos
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              Um percurso simples, transparente e estruturado desde o primeiro contacto até ao
              acompanhamento da solução entregue.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col pt-6 border-t-2 border-neutral-200 hover:border-[#FF6A00] transition-colors"
              >
                <span className="font-mono text-sm font-semibold text-[#FF6A00] tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-[#0B0B0B] mt-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secção 6 — Projetos em destaque */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl space-y-3">
            <p className="text-sm font-semibold text-[#FF6A00]">Portefólio</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
              Projetos em destaque
            </h2>
            <p className="text-neutral-600 text-base leading-relaxed">
              Seleção demonstrativa da nossa abordagem visual e técnica enquanto os casos reais
              são preparados para publicação oficial.
            </p>
          </div>
          <Link
            to="/projetos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Ver todos os projetos</span>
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
                  <span>Projeto demonstrativo</span>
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

      {/* Secção 7 — Chamada para ação */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-[#0B0B0B] text-white rounded-3xl px-8 py-16 sm:px-14 sm:py-20 lg:px-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Tem uma ideia ou precisa de uma solução?
            </h2>
            <p className="text-neutral-300 text-base leading-relaxed max-w-xl">
              Estamos preparados para ouvir a sua necessidade e encontrar a melhor forma de a
              transformar numa solução.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contactos"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
            >
              <span>Falar com a CJ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/solicitar-proposta"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-neutral-700 text-white text-sm font-semibold hover:border-white transition-colors whitespace-nowrap"
            >
              Solicitar proposta
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
