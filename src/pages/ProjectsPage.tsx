import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DEMO_PROJECTS } from '../lib/projectsData';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('todos');

  usePageSeo({
    title: 'Portefólio — CJ Criativo',
    description:
      'Explore os trabalhos realizados e demonstrações conceptuais da CJ Criativo em Angola, com distinção transparente.',
    path: '/projetos',
  });

  const filtered =
    selectedCategory === 'todos'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((project) => project.categorySlug === selectedCategory);

  const filterCategories = SERVICE_CATEGORIES.filter((cat) =>
    DEMO_PROJECTS.some((p) => p.categorySlug === cat.slug)
  );

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Portefólio</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Trabalhos realizados e demonstrações.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Cada item identifica com clareza se corresponde a um trabalho realizado ou a uma
            demonstração conceptual. Não atribuímos demonstrações a clientes reais.
          </p>
        </div>

        {/* Filtros por categoria */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-6">
          <button
            type="button"
            onClick={() => setSelectedCategory('todos')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'todos'
                ? 'bg-[#0B0B0B] text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Todos
          </button>
          {filterCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat.slug
                  ? 'bg-[#0B0B0B] text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Galeria */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              to={`/projetos/${project.slug}`}
              className="group flex flex-col bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(11,11,11,0.06)]"
            >
              <div className="p-3 pb-0">
                <div className="aspect-[16/10] overflow-hidden cj-media-frame bg-neutral-100">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="p-7 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#0B0B0B]">
                    {project.isDemo ? 'Demonstração' : 'Trabalho realizado'}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#0B0B0B] mt-2 group-hover:text-[#FF6A00] transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed mt-3 flex-1">
                  {project.shortDescription}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B0B0B] mt-6">
                  <span>Consultar detalhes</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
