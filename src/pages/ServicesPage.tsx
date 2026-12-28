import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialArea = searchParams.get('area') || 'todas';
  const [activeArea, setActiveArea] = useState(initialArea);

  useEffect(() => {
    const param = searchParams.get('area') || 'todas';
    setActiveArea(param);
  }, [searchParams]);

  usePageSeo({
    title: 'Serviços — CJ Criativo',
    description:
      'Explore o catálogo completo da CJ Criativo: Tecnologia, Design & Gráfica, Marketing Digital, Documentos, Viagens & Reservas, Informática e Soluções Personalizadas.',
    path: '/servicos',
  });

  const handleSelectArea = (slug: string) => {
    setActiveArea(slug);
    if (slug === 'todas') {
      setSearchParams({});
    } else {
      setSearchParams({ area: slug });
    }
  };

  const visibleCategories =
    activeArea === 'todas'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.slug === activeArea);

  return (
    <div className="bg-white pt-28 md:pt-36">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Serviços</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Catálogo completo de soluções.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Cada serviço dispõe de página própria com âmbito, condições, limitações e perguntas
            frequentes. Todos os valores são apresentados sob consulta após análise do pedido.
          </p>
        </div>

        {/* Filtros interativos */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-6">
          <button
            type="button"
            onClick={() => handleSelectArea('todas')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              activeArea === 'todas'
                ? 'bg-[#0B0B0B] text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Todas as categorias
          </button>
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleSelectArea(category.slug)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeArea === category.slug
                  ? 'bg-[#0B0B0B] text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {category.name}
            </button>
          ))}
          <Link
            to="/solucoes-personalizadas"
            className="px-4 py-2 rounded-lg text-sm font-medium bg-neutral-100 text-[#FF6A00] hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Soluções Personalizadas
          </Link>
        </div>
      </section>

      {/* Categorias e serviços */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-20">
        {visibleCategories.map((category) => (
          <div key={category.slug} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[250px] rounded-2xl overflow-hidden bg-neutral-100">
                  <SafeImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-[#0B0B0B]">
                  {category.name}
                </h2>
                <p className="text-base text-neutral-600 leading-relaxed max-w-2xl">
                  {category.description}
                </p>
                <p className="text-sm text-neutral-500">
                  {category.subcategories.join(' · ')}
                </p>
                <div className="pt-1">
                  <Link
                    to={`/servicos/categoria/${category.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00] hover:text-[#E05D00] transition-colors"
                  >
                    <span>Explorar categoria</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.services.map((service) => (
                <article
                  key={service.slug}
                  className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
                >
                  <div className="p-3 pb-0">
                    <div className="aspect-[4/3] overflow-hidden cj-media-frame bg-neutral-100">
                      <SafeImage
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#0B0B0B]">{service.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mt-2 flex-1">
                      {service.shortDescription}
                    </p>
                    <div className="pt-5 mt-5 border-t border-neutral-100">
                      <Link
                        to={`/servicos/${service.slug}`}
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
          </div>
        ))}

        {/* Bloco Soluções Personalizadas */}
        <div className="cj-surface-dark-gradient text-white rounded-3xl px-8 py-14 sm:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#FF6A00]">Soluções Personalizadas</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Tem uma necessidade diferente? Vamos encontrar uma solução.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Apresente-nos o seu pedido específico para avaliarmos possibilidades e preparar uma
              proposta adequada.
            </p>
          </div>
          <Link
            to="/solucoes-personalizadas"
            className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>Ver mais</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
