import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, ExternalLink } from 'lucide-react';
import {
  JANICE_HERO_IMAGE,
  WEBSITE_ADDONS,
  WEBSITE_BENEFITS,
  WEBSITE_COMPARISON_ROWS,
  WEBSITE_FAQS,
  WEBSITE_GALLERY_PROJECTS,
  WEBSITE_PACKAGES,
  WEBSITE_PROCESS_STEPS,
  WEBSITE_TYPES,
} from '../lib/websiteCreationData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

export function WebsiteCreationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  usePageSeo({
    title: 'Criação de Sites Profissionais em Angola | CJ Criativo',
    description:
      'A CJ Criativo desenvolve websites profissionais, modernos e responsivos para empresas, empreendedores e organizações em Angola.',
    path: '/servicos/criacao-de-sites-profissionais',
  });

  const activeProjects = WEBSITE_GALLERY_PROJECTS.filter(
    (project) => project.ativo && project.url.startsWith('https://')
  );

  return (
    <div className="bg-white text-[#0B0B0B]">
      {/* HERO — APRESENTAÇÃO COM IMAGEM DA JANICE */}
      <section className="relative bg-[#0B0B0B] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Conteúdo textual */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#FF6A00]">
                Criação de Sites Profissionais · Angola
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-white">
                O TEU NEGÓCIO MERECE UM WEBSITE{' '}
                <span className="cj-text-orange-gradient">PROFISSIONAL.</span>
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                Desenvolvemos websites modernos, rápidos e responsivos para empresas, empreendedores
                e profissionais que desejam apresentar os seus serviços, conquistar clientes e
                fortalecer a sua presença digital.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/solicitar-website"
                  className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
                >
                  <span>SOLICITAR UM WEBSITE</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <a
                  href="#pacotes"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-white/10 border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
                >
                  CONHECER OS PACOTES
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 text-xs sm:text-sm text-neutral-400">
                <span>Design responsivo</span>
                <span aria-hidden="true">·</span>
                <span>Domínio e hospedagem 12 meses</span>
                <span aria-hidden="true">·</span>
                <span>Certificado SSL</span>
              </div>
            </div>

            {/* Imagem obrigatória da Janice */}
            <div className="lg:col-span-5 flex items-center">
              <div className="relative w-full aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
                {!heroImgFailed ? (
                  <img
                    src={JANICE_HERO_IMAGE}
                    alt="Janice em campanha promocional do serviço de Criação de Sites Profissionais da CJ Criativo"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full cj-surface-accent-dark flex flex-col items-center justify-center p-8 text-center">
                    <p className="text-lg font-bold text-white">CJ Criativo</p>
                    <p className="text-sm text-neutral-300 mt-1">
                      Criação de Sites Profissionais em Angola
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0B]/80 to-transparent pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Benefícios</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            Porque investir num website profissional
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Estruturas pensadas para valorizar a imagem do negócio e facilitar o contacto com
            potenciais clientes em Angola e no exterior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {WEBSITE_BENEFITS.map((item) => (
            <div
              key={item.numero}
              className="pt-6 border-t border-neutral-200 space-y-2.5"
            >
              <span className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                {item.numero}
              </span>
              <h3 className="text-xl font-bold text-[#0B0B0B]">{item.titulo}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIPOS DE WEBSITES */}
      <section className="cj-surface-soft-gradient border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-sm font-semibold text-[#FF6A00]">Tipos de websites</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
              Soluções web adaptadas a cada área de negócio
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Desde páginas institucionais directas até lojas online e sistemas web à medida.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {WEBSITE_TYPES.map((type) => (
              <article
                key={type.id}
                className="group bg-white rounded-2xl border border-neutral-200/80 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(11,11,11,0.06)]"
              >
                <div className="p-2.5 pb-0">
                  <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                    <SafeImage
                      src={type.imagem}
                      alt={type.nome}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 space-y-2">
                  <h3 className="text-base font-bold text-[#0B0B0B] leading-snug">{type.nome}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    {type.descricao}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA DE WEBSITES REAIS */}
      <section id="galeria" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Galeria de websites</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            Projectos reais publicados pela CJ Criativo
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Explore os websites verdadeiros publicados pela CJ Criativo. Cada botão abre o endereço
            real numa nova aba.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {activeProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.07)]"
            >
              <div className="p-3 pb-0">
                <div className="aspect-[16/10] overflow-hidden cj-media-frame bg-neutral-100">
                  <SafeImage
                    src={project.imagem}
                    alt={project.nome}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1 space-y-4">
                <div className="space-y-1.5 flex-1">
                  <p className="text-xs font-medium text-neutral-500">{project.categoria}</p>
                  <h3 className="text-xl font-bold text-[#0B0B0B]">{project.nome}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed pt-1">
                    {project.descricao}
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B0B0B] text-white text-xs sm:text-sm font-semibold hover:bg-[#FF6A00] transition-colors whitespace-nowrap"
                  >
                    <span>VER ESTE MODELO</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="text-xs text-neutral-500 mt-6 leading-relaxed">
          Apresentamos apenas endereços reais e activos da CJ Criativo. Não incluímos websites
          fictícios nem duplicamos ligações; novos projectos de clientes são adicionados mediante
          publicação e autorização.
        </p>
      </section>

      {/* PACOTES E PREÇOS */}
      <section
        id="pacotes"
        className="cj-surface-soft-gradient border-y border-neutral-200/80 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#FF6A00]">Pacotes e preços</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
              Escolhe o pacote ideal para o teu website
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              Valores recuperados directamente da tabela comercial de criação de sites da CJ
              Criativo, em Kwanzas (Kz). Condições não especificadas na referência estão assinaladas
              como pendentes de confirmação.
            </p>
          </div>

          {/* Cartões comparativos dos 3 pacotes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {WEBSITE_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-8 ${
                  pkg.destaque
                    ? 'cj-surface-dark-gradient text-white border-2 border-[#FF6A00]'
                    : 'bg-white text-[#0B0B0B] border border-neutral-200'
                }`}
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          pkg.destaque ? 'text-[#FF6A00]' : 'text-neutral-500'
                        }`}
                      >
                        {pkg.codigo}
                      </span>
                      {pkg.selo && (
                        <span className="font-semibold text-[#FF6A00]">{pkg.selo}</span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight">{pkg.nome}</h3>
                    <p
                      className={`text-3xl sm:text-4xl font-bold tabular-nums pt-1 ${
                        pkg.destaque ? 'text-white' : 'text-[#0B0B0B]'
                      }`}
                    >
                      {pkg.precoKz}
                    </p>
                    <p
                      className={`text-sm leading-relaxed pt-1 ${
                        pkg.destaque ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {pkg.resumo}
                    </p>
                    <p
                      className={`text-xs leading-relaxed ${
                        pkg.destaque ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {pkg.publicoAlvo}
                    </p>
                  </div>

                  {/* Ficha técnica do pacote */}
                  <dl
                    className={`divide-y text-xs border-y ${
                      pkg.destaque
                        ? 'divide-neutral-800 border-neutral-800'
                        : 'divide-neutral-100 border-neutral-200'
                    }`}
                  >
                    {[
                      { label: 'Páginas', value: pkg.paginas },
                      { label: 'Domínio', value: pkg.dominio },
                      { label: 'Hospedagem', value: pkg.hospedagem },
                      { label: 'Emails corporativos', value: pkg.emailsCorporativos },
                      { label: 'Certificado SSL', value: pkg.certificadoSsl },
                      { label: 'Backups', value: pkg.backups },
                      { label: 'Manutenção', value: pkg.manutencao },
                      { label: 'Suporte', value: pkg.suporte },
                      { label: 'Revisões', value: pkg.revisoes },
                      { label: 'Prazo estimado', value: pkg.prazoEstimado },
                    ].map((row) => (
                      <div key={row.label} className="py-2.5 grid grid-cols-12 gap-2">
                        <dt
                          className={`col-span-5 font-medium ${
                            pkg.destaque ? 'text-neutral-400' : 'text-neutral-500'
                          }`}
                        >
                          {row.label}
                        </dt>
                        <dd
                          className={`col-span-7 text-right ${
                            pkg.destaque ? 'text-neutral-100' : 'text-[#0B0B0B]'
                          }`}
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Funcionalidades incluídas */}
                  <div className="space-y-3">
                    {pkg.introLista && (
                      <p
                        className={`text-xs font-semibold ${
                          pkg.destaque ? 'text-[#FF6A00]' : 'text-[#0B0B0B]'
                        }`}
                      >
                        {pkg.introLista}
                      </p>
                    )}
                    <ul className="space-y-2.5 text-sm">
                      {pkg.funcionalidades.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 leading-snug">
                          <Check className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                          <span className={pkg.destaque ? 'text-neutral-200' : 'text-neutral-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Condições comerciais */}
                  <div
                    className={`pt-4 border-t text-xs space-y-1.5 leading-relaxed ${
                      pkg.destaque
                        ? 'border-neutral-800 text-neutral-400'
                        : 'border-neutral-200 text-neutral-500'
                    }`}
                  >
                    <p
                      className={`font-semibold ${
                        pkg.destaque ? 'text-neutral-200' : 'text-neutral-700'
                      }`}
                    >
                      Condições comerciais
                    </p>
                    {pkg.condicoesComerciais.map((cond) => (
                      <p key={cond}>· {cond}</p>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/solicitar-website?pacote=${pkg.id}`}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    pkg.destaque
                      ? 'cj-btn-gradient text-white'
                      : 'bg-[#0B0B0B] text-white hover:bg-[#FF6A00]'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </article>
            ))}
          </div>

          {/* Tabela comparativa */}
          <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
            <div className="p-6 sm:p-7 border-b border-neutral-200">
              <h3 className="text-xl font-bold text-[#0B0B0B]">Comparação rápida dos pacotes</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold text-[#0B0B0B]">
                    <th className="py-3.5 px-6">Critério</th>
                    <th className="py-3.5 px-5">CJ START</th>
                    <th className="py-3.5 px-5 text-[#FF6A00]">CJ BUSINESS</th>
                    <th className="py-3.5 px-5">CJ PREMIUM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {WEBSITE_COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterio}>
                      <td className="py-3.5 px-6 font-medium text-[#0B0B0B]">{row.criterio}</td>
                      <td className="py-3.5 px-5 text-neutral-600 tabular-nums">{row.cjStart}</td>
                      <td className="py-3.5 px-5 font-medium text-[#0B0B0B] tabular-nums bg-[#FF6A00]/[0.03]">
                        {row.cjBusiness}
                      </td>
                      <td className="py-3.5 px-5 text-neutral-600 tabular-nums">{row.cjPremium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Serviços adicionais comerciais do serviço de websites */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEBSITE_ADDONS.map((addon) => (
              <div
                key={addon.id}
                className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#0B0B0B]">{addon.nome}</h3>
                  <span className="text-lg font-bold text-[#FF6A00] tabular-nums">
                    {addon.precoKz}
                  </span>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">{addon.descricao}</p>
                <p className="text-xs text-neutral-500 leading-relaxed">{addon.observacao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESSO DE CONTRATAÇÃO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Processo de contratação</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B0B]">
            Como funciona do pedido à publicação
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            Sete etapas claras para acompanhar cada fase do desenvolvimento do teu website.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {WEBSITE_PROCESS_STEPS.map((step) => (
            <div key={step.numero} className="pt-5 border-t-2 border-neutral-200 space-y-2">
              <span className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                {step.numero}
              </span>
              <h3 className="text-lg font-bold text-[#0B0B0B]">{step.titulo}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section className="cj-surface-soft-gradient border-y border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm font-semibold text-[#FF6A00]">Perguntas frequentes</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B0B0B]">
              Esclarecimentos antes de contratar
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Todas as respostas respeitam as condições comerciais reais do serviço de criação de
              sites.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {WEBSITE_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.pergunta} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left py-1"
                  >
                    <span className="space-y-0.5">
                      <span className="block text-xs text-[#FF6A00] font-medium">{faq.tema}</span>
                      <span className="block text-base font-semibold text-[#0B0B0B]">
                        {faq.pergunta}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-neutral-600 leading-relaxed mt-3 pr-6">
                      {faq.resposta}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="cj-surface-accent-dark text-white rounded-3xl px-8 py-14 sm:px-14 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
              ESTÁ NA HORA DE DAR MAIS VISIBILIDADE AO TEU NEGÓCIO.
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed max-w-xl">
              Vamos transformar a tua ideia num website profissional, moderno e preparado para
              apresentar o teu negócio ao mundo.
            </p>
          </div>
          <Link
            to="/solicitar-website"
            className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>SOLICITAR O MEU WEBSITE</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
