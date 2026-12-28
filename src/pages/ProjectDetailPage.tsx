import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getProjectBySlug } from '../lib/projectsData';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = getProjectBySlug(slug);

  usePageSeo({
    title: project ? `${project.title} — CJ Criativo` : 'Projeto não encontrado — CJ Criativo',
    description: project
      ? project.shortDescription
      : 'Portefólio demonstrativo de soluções criativas, digitais e tecnológicas da CJ Criativo.',
    path: `/projetos/${slug}`,
  });

  if (!project) {
    return (
      <div className="bg-white pt-36 pb-24 px-4 text-center max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-[#0B0B0B]">Projeto não encontrado</h1>
        <p className="text-neutral-600">O registo solicitado não existe no portefólio atual.</p>
        <Link
          to="/projetos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar aos projetos
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          to="/projetos"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-[#0B0B0B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao portefólio
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
            <span className="font-semibold text-[#FF6A00]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0B0B0B]">
              {project.isDemo ? 'Demonstração' : 'Trabalho realizado'}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B]">
            {project.title}
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </div>

        <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-100">
          <SafeImage
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((imgUrl, idx) => (
              <div
                key={imgUrl}
                className="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/70"
              >
                <SafeImage
                  src={imgUrl}
                  alt={`${project.title} — imagem complementar ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Âmbito representado</h2>
            <ul className="space-y-3.5">
              {project.scope.map((item) => (
                <li key={item} className="flex items-start gap-3 text-neutral-700">
                  <Check className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <h2 className="text-2xl font-bold text-[#0B0B0B]">Nota de transparência</h2>
            <ul className="space-y-3.5">
              {project.outcomes.map((item) => (
                <li key={item} className="text-neutral-600 leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[#0B0B0B]">
              Precisa de uma solução semelhante?
            </h3>
            <p className="text-sm text-neutral-600 mt-1">
              Descreva a sua necessidade e preparamos uma proposta adequada.
            </p>
          </div>
          <Link
            to={`/solicitar-proposta?servico=${encodeURIComponent(project.category)}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
          >
            <span>Solicitar proposta</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
