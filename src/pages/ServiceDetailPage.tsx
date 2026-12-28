import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Mail, Info } from 'lucide-react';
import { getServiceBySlug } from '../lib/servicesData';
import { SITE_CONFIG } from '../lib/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = getServiceBySlug(slug);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  usePageSeo({
    title: service ? `${service.title} — CJ Criativo` : 'Serviço não encontrado — CJ Criativo',
    description: service
      ? service.shortDescription
      : 'Conheça os serviços da CJ Criativo em Angola.',
    path: `/servicos/${slug}`,
  });

  if (!service) {
    return (
      <div className="bg-white pt-36 pb-24 px-4 text-center max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-[#0B0B0B]">Serviço não encontrado</h1>
        <p className="text-neutral-600">
          O serviço que procura não está disponível ou foi reorganizado.
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos serviços
        </Link>
      </div>
    );
  }

  const relatedServices = service.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item) && item!.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Caminho de navegação" className="flex flex-wrap items-center gap-2 text-sm text-neutral-500 mb-8">
          <Link to="/servicos" className="hover:text-[#0B0B0B] transition-colors">
            Serviços
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/servicos/categoria/${service.categorySlug}`}
            className="hover:text-[#0B0B0B] transition-colors"
          >
            {service.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0B0B0B] font-medium">{service.title}</span>
        </nav>

        {/* 1–3. Hero do serviço, nome e descrição completa */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pb-16 border-b border-neutral-200">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#FF6A00]">
              {service.categoryName} · {service.subcategory}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0B0B0B] leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              {service.detailedDescription}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-sm text-neutral-500">
              <span>Investimento: <strong className="text-[#0B0B0B]">Sob consulta</strong></span>
              <span aria-hidden="true">·</span>
              <span>{service.estimatedTimeline}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#solicitar-proposta-servico"
                className="cj-btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
              >
                <span>Solicitar proposta</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <WhatsAppButton
                variant="outline"
                label="Falar no WhatsApp"
                message={`Olá CJ Criativo, gostaria de mais informações sobre o serviço: ${service.title}.`}
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* 4. Problema ou necessidade que resolve */}
        <section className="py-14 border-b border-neutral-200 max-w-3xl space-y-3">
          <h2 className="text-2xl font-bold text-[#0B0B0B]">Necessidade que resolvemos</h2>
          <p className="text-base text-neutral-700 leading-relaxed">{service.problemSolved}</p>
        </section>

        {/* 5–6. Benefícios e O que pode incluir */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 py-16 border-b border-neutral-200">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Benefícios principais</h2>
            <ul className="space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-neutral-700 leading-relaxed">
                  <Check className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">O que pode incluir</h2>
            <ul className="space-y-4">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-neutral-700 leading-relaxed">
                  <Check className="w-5 h-5 text-[#0B0B0B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Opções e possibilidades (ex.: tipos de websites) */}
        {service.options && service.options.length > 0 && (
          <section className="py-16 border-b border-neutral-200 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-bold text-[#0B0B0B]">
                {service.optionsTitle || 'Opções e possibilidades'}
              </h2>
              <p className="text-sm text-neutral-600">
                Cada projecto é ajustado à finalidade real definida com o cliente.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.options.map((opt) => (
                <div
                  key={opt.title}
                  className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-2"
                >
                  <h3 className="text-base font-bold text-[#0B0B0B]">{opt.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{opt.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Níveis comerciais de referência (sem preços) */}
        {service.referenceLevels && service.referenceLevels.length > 0 && (
          <section className="py-16 border-b border-neutral-200 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl font-bold text-[#0B0B0B]">Níveis de referência</h2>
              <p className="text-sm text-neutral-600">
                Opções de enquadramento inicial. Os recursos garantidos e o investimento final são
                sempre definidos em proposta após análise dos requisitos.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.referenceLevels.map((lvl) => (
                <div
                  key={lvl.title}
                  className="p-7 rounded-2xl bg-white border border-neutral-200 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-[#0B0B0B]">{lvl.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{lvl.description}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#FF6A00] pt-4 border-t border-neutral-100">
                    Sob consulta
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 8 & 10. Para quem é indicado e O que o cliente deve fornecer */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 py-16 border-b border-neutral-200">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Para quem é indicado</h2>
            <ul className="space-y-3.5 text-neutral-700">
              {service.whoIsItFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#FF6A00] font-semibold mt-1" aria-hidden="true">
                    —
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">O que o cliente deve fornecer</h2>
            <ul className="space-y-3.5 text-neutral-700">
              {service.clientRequirements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#0B0B0B] shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Como funciona (etapas) */}
        <section className="py-16 border-b border-neutral-200 space-y-10">
          <h2 className="text-2xl font-bold text-[#0B0B0B]">Como funciona</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, idx) => (
              <div key={step} className="pt-5 border-t-2 border-neutral-200 space-y-2">
                <span className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-neutral-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. Condições e limitações */}
        <section className="py-14 border-b border-neutral-200">
          <div className="p-7 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0B0B0B]">
              <Info className="w-5 h-5 text-[#FF6A00] shrink-0" />
              <h2 className="text-xl font-bold">Condições e limitações importantes</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-neutral-700 leading-relaxed">
              {service.limitations.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#FF6A00] font-semibold mt-0.5" aria-hidden="true">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 12. Perguntas frequentes */}
        <section className="py-16 border-b border-neutral-200 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Perguntas frequentes</h2>
            <p className="text-sm text-neutral-600">
              Esclarecimentos objectivos antes de solicitar uma proposta.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-semibold text-[#0B0B0B]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-neutral-600 leading-relaxed mt-3 pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 14–15. Investimento e CTA para solicitar proposta (após explicação e condições) */}
        <section id="solicitar-proposta-servico" className="py-16">
          <div className="cj-surface-dark-gradient text-white rounded-3xl px-8 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-xl space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Investimento: Sob consulta</p>
              <h2 className="text-3xl font-bold tracking-tight leading-tight">
                Solicite uma proposta para {service.title}
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                A nova tabela comercial de 2027 encontra-se em aprovação. Apresente a sua
                necessidade e enviaremos uma proposta clara e ajustada ao seu pedido.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
              <Link
                to={`/solicitar-proposta?servico=${encodeURIComponent(service.title)}`}
                className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
              >
                <span>Solicitar proposta</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                label="WhatsApp"
                message={`Olá CJ Criativo, gostaria de solicitar uma proposta para: ${service.title}.`}
              />
              <a
                href={`mailto:${SITE_CONFIG.email.address}?subject=${encodeURIComponent(`Pedido de informação — ${service.title}`)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-neutral-600 text-white text-sm font-semibold hover:border-white transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </section>

        {/* 13. Serviços relacionados */}
        {relatedServices.length > 0 && (
          <section className="pt-8 border-t border-neutral-200 space-y-8">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Serviços relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedServices.map((rel) => (
                <article
                  key={rel.slug}
                  className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
                >
                  <div className="p-3 pb-0">
                    <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                      <SafeImage
                        src={rel.image}
                        alt={rel.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-neutral-500">{rel.categoryName}</p>
                    <h3 className="text-lg font-bold text-[#0B0B0B] mt-1">{rel.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-2 flex-1">
                      {rel.shortDescription}
                    </p>
                    <div className="pt-4 mt-4 border-t border-neutral-100">
                      <Link
                        to={`/servicos/${rel.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                      >
                        <span>Ver mais</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
