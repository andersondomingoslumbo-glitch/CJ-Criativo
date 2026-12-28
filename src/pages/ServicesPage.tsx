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
      'Explore os serviços da CJ Criativo organizados em Tecnologia, Design e Gráfica, Marketing Digital, Documentos e Emprego, Viagens e Reservas, e Informática e Suporte Técnico.',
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
            Soluções organizadas por categoria.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Selecione uma categoria para explorar as subcategorias e os serviços disponíveis, ou
            aceda diretamente à página individual de cada solução.
          </p>
        </div>

        {/* Barra de filtros interativos */}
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
                    <span>Abrir página da categoria</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.services.map((service) => (
                <article
                  key={service.slug}
                  className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2.5">
                    <p className="text-xs text-neutral-500">{service.subcategory}</p>
                    <h3 className="text-lg font-bold text-[#0B0B0B]">{service.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200/70">
                    <Link
                      to={`/servicos/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                    >
                      <span>Ver serviço</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={`/solicitar-proposta?servico=${encodeURIComponent(service.title)}`}
                      className="text-sm font-semibold text-[#FF6A00] hover:text-[#E05D00] transition-colors"
                    >
                      Solicitar
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
