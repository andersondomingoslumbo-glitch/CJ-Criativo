import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

const VALUES = [
  {
    number: '01',
    title: 'Clareza e propósito',
    description: 'Cada projeto parte de um problema real e é desenvolvido com objetivos bem definidos.',
  },
  {
    number: '02',
    title: 'Rigor técnico',
    description: 'Valorizamos qualidade de execução, organização, segurança e sustentabilidade das soluções.',
  },
  {
    number: '03',
    title: 'Proximidade e confiança',
    description: 'Acompanhamos os clientes com comunicação direta, transparente e focada em resultados.',
  },
  {
    number: '04',
    title: 'Inovação prática',
    description: 'Aplicamos criatividade e tecnologia de forma útil, acessível e orientada ao crescimento.',
  },
];

export function AboutPage() {
  usePageSeo({
    title: 'Sobre nós — CJ Criativo',
    description:
      'Conheça a história, missão, visão e valores da CJ Criativo — uma empresa integrada de soluções criativas, digitais e tecnológicas em Angola.',
    path: '/sobre',
  });

  return (
    <div className="bg-white pt-28 md:pt-36">
      {/* Cabeçalho institucional */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Sobre nós</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Uma empresa integrada de soluções criativas, digitais e tecnológicas.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            A CJ Criativo existe para apoiar pessoas, profissionais, empreendedores e organizações
            a transformar necessidades concretas em soluções estruturadas e duradouras.
          </p>
        </div>
      </section>

      {/* Imagem e origem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-7">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Equipa CJ Criativo em sessão de planeamento estratégico"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0B]">
              A nossa origem e evolução
            </h2>
            <p className="text-neutral-600 leading-relaxed">
              Ao longo do seu percurso, a CJ Criativo evoluiu além da comunicação visual tradicional.
              Percebemos que os desafios dos nossos clientes exigem uma visão integrada, onde
              identidade, presença digital, tecnologia e organização caminham lado a lado.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Hoje construímos o ecossistema digital CJ Criativo 2027 com foco em Angola e visão
              preparada para expansão internacional — mantendo uma abordagem objetiva, moderna e
              centrada no cliente.
            </p>
            <div className="pt-4 border-t border-neutral-200">
              <p className="text-sm font-semibold text-[#0B0B0B]">{SITE_CONFIG.leadership.name}</p>
              <p className="text-sm text-neutral-500">{SITE_CONFIG.leadership.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Missão e Visão */}
      <section className="bg-neutral-50 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Missão</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0B]">
                Resolver necessidades reais com criatividade e tecnologia.
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Ajudar pessoas, empreendedores e organizações a crescer através de soluções
                criativas, digitais e tecnológicas bem pensadas, funcionais e acessíveis.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Visão</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0B]">
                Ser referência em soluções integradas em Angola.
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                Consolidar a CJ Criativo como parceiro tecnológico e criativo de confiança no
                mercado angolano, com padrões de qualidade preparados para atuar além-fronteiras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-xl space-y-3 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Valores</p>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B0B0B]">
            Princípios que orientam cada decisão
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((value) => (
            <div key={value.number} className="pt-6 border-t-2 border-neutral-200 space-y-3">
              <span className="font-mono text-sm font-semibold text-[#FF6A00] tabular-nums">
                {value.number}
              </span>
              <h3 className="text-lg font-bold text-[#0B0B0B]">{value.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Compromisso e abordagem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-[#0B0B0B] text-white rounded-3xl px-8 py-14 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">
              Compromisso com a evolução do seu projeto
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              Ouvimos antes de propor, estruturamos antes de executar e acompanhamos após a
              entrega. Descubra como podemos apoiar a sua organização.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
            >
              <span>Ver soluções</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contactos"
              className="inline-flex items-center px-6 py-3.5 rounded-lg border border-neutral-700 text-white text-sm font-semibold hover:border-white transition-colors whitespace-nowrap"
            >
              Falar com a CJ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
