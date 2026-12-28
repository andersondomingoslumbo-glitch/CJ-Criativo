import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Check } from 'lucide-react';
import { getServiceBySlug } from '../lib/servicesData';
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
      : 'Conheça os serviços da CJ Criativo.',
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

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-500 mb-8">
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
        </div>

        {/* Cabeçalho do serviço */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pb-16 border-b border-neutral-200">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#FF6A00]">
              {service.categoryName} · {service.subcategory}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              {service.detailedDescription}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-neutral-500">
              <span>Prazo: {service.estimatedTimeline}</span>
              <span aria-hidden="true">·</span>
              <span>{service.pricingNote}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                to={`/solicitar-proposta?servico=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
              >
                <span>Solicitar serviço</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton
                variant="outline"
                label="Tirar dúvida no WhatsApp"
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
              />
            </div>
          </div>
        </div>

        {/* Benefícios e O que está incluído */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 py-16 border-b border-neutral-200">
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
            <h2 className="text-2xl font-bold text-[#0B0B0B]">O que está incluído</h2>
            <ul className="space-y-4">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-neutral-700 leading-relaxed">
                  <Check className="w-5 h-5 text-[#0B0B0B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Processo */}
        <div className="py-16 border-b border-neutral-200 space-y-10">
          <h2 className="text-2xl font-bold text-[#0B0B0B]">Processo de execução</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, idx) => (
              <div key={step} className="pt-5 border-t-2 border-neutral-200 space-y-2">
                <span className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-sm text-neutral-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pacotes e FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Pacotes e orçamento</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Os valores e eventuais pacotes são apresentados de forma transparente mediante
              análise do pedido e definição exata do âmbito pretendido.
            </p>
            <Link
              to={`/solicitar-proposta?servico=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00] hover:text-[#E05D00] transition-colors pt-2"
            >
              <span>Pedir orçamento personalizado</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-[#0B0B0B] mb-2">Perguntas frequentes</h2>
            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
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
          </div>
        </div>
      </div>
    </div>
  );
}
