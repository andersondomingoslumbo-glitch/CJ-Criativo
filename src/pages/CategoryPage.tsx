import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getCategoryBySlug } from '../lib/servicesData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

export function CategoryPage() {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);
  const [selectedSub, setSelectedSub] = useState('todas');

  usePageSeo({
    title: category ? `${category.name} — Serviços CJ Criativo` : 'Categoria não encontrada — CJ Criativo',
    description: category
      ? category.shortDescription
      : 'Conheça as categorias de serviços da CJ Criativo.',
    path: `/servicos/categoria/${slug}`,
  });

  if (!category) {
    return (
      <div className="bg-white pt-36 pb-24 px-4 text-center max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-[#0B0B0B]">Categoria não encontrada</h1>
        <p className="text-neutral-600">
          A categoria que procura não está disponível no catálogo público.
        </p>
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Ver todos os serviços
        </Link>
      </div>
    );
  }

  const visibleServices =
    selectedSub === 'todas'
      ? category.services
      : category.services.filter((s) => s.subcategory === selectedSub);

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/servicos"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#0B0B0B] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos serviços
        </Link>

        {/* Cabeçalho da categoria */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pb-14 border-b border-neutral-200">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#FF6A00]">Categoria de serviços</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
              {category.name}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              {category.description}
            </p>
            <div className="pt-1 text-sm text-neutral-500">
              <span>{category.subcategories.length} subcategorias</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{category.services.length} serviços disponíveis</span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Subcategorias (filtro interativo) */}
        <div className="pt-10 pb-10 space-y-4">
          <h2 className="text-sm font-semibold text-[#0B0B0B]">Subcategorias</h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSub('todas')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedSub === 'todas'
                  ? 'bg-[#0B0B0B] text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              Todos os serviços
            </button>
            {category.subcategories.map((sub) => {
              const hasService = category.services.some((s) => s.subcategory === sub);
              if (!hasService) {
                return (
                  <span
                    key={sub}
                    className="px-3.5 py-2 text-sm text-neutral-500"
                  >
                    {sub}
                  </span>
                );
              }
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSub(sub)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    selectedSub === sub
                      ? 'bg-[#0B0B0B] text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grelha de serviços da categoria */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleServices.map((service) => (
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
                <p className="text-xs text-neutral-500">{service.subcategory}</p>
                <h3 className="text-xl font-bold text-[#0B0B0B] mt-1.5">{service.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-2.5 flex-1">
                  {service.shortDescription}
                </p>
                <div className="pt-5 mt-5 border-t border-neutral-100 flex items-center justify-between gap-4">
                  <Link
                    to={`/servicos/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] hover:text-[#FF6A00] transition-colors"
                  >
                    <span>Ver serviço</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={`/solicitar-proposta?servico=${encodeURIComponent(service.title)}`}
                    className="text-sm font-medium text-[#FF6A00] hover:text-[#E05D00] transition-colors whitespace-nowrap"
                  >
                    Solicitar
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
