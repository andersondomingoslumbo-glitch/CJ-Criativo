import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { usePageSeo } from '../hooks/usePageSeo';

const IDENTITY_MEANING = [
  { letter: 'C', meaning: 'Criatividade' },
  { letter: 'J', meaning: 'Jovens' },
  { letter: 'C', meaning: 'Criativo' },
];

const VALUES = [
  'Responsabilidade',
  'Compromisso',
  'Criatividade',
  'Qualidade',
  'Confiança',
  'Inovação',
  'Respeito',
];

export function AboutPage() {
  usePageSeo({
    title: 'Sobre Nós — CJ Criativo',
    description:
      'Conheça a CJ Criativo: o significado da sigla, missão, visão, valores, compromisso e forma de trabalhar em Angola.',
    path: '/sobre',
  });

  return (
    <div className="bg-white pt-28 md:pt-36">
      {/* Quem somos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Sobre Nós</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Quem somos
          </h1>
          <p className="text-lg text-neutral-700 leading-relaxed max-w-2xl">
            A CJ Criativo é uma empresa de soluções criativas, digitais e tecnológicas, orientada
            para responder às necessidades de particulares, profissionais, empresas e organizações.
          </p>
          <p className="text-base text-neutral-600 leading-relaxed max-w-2xl">
            A nossa actuação combina criatividade, ferramentas digitais, tecnologia e serviços
            especializados para apoiar diferentes necessidades pessoais e empresariais.
          </p>
        </div>
      </section>

      {/* O significado da CJ + Imagem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-7">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Equipa CJ Criativo em ambiente de colaboração"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center space-y-7">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0B]">
                O significado da CJ
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                O nome representa a importância da criatividade, da juventude de ideias e da
                capacidade de transformar desafios em soluções.
              </p>
            </div>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {IDENTITY_MEANING.map((item, idx) => (
                <div key={`${item.letter}-${idx}`} className="py-4 flex items-center gap-5">
                  <span className="font-display text-2xl font-bold text-[#FF6A00] w-8 shrink-0">
                    {item.letter}
                  </span>
                  <span className="text-base font-medium text-[#0B0B0B]">{item.meaning}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed pt-1">
              Direcção executiva: <span className="font-medium text-[#0B0B0B]">Andrade Lumbo</span> (CEO).
            </p>
          </div>
        </div>
      </section>

      {/* Missão e Visão */}
      <section className="cj-surface-soft-gradient border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Missão</p>
              <p className="text-lg sm:text-xl font-medium text-[#0B0B0B] leading-relaxed">
                Desenvolver e disponibilizar soluções criativas, digitais e tecnológicas de
                qualidade, capazes de responder às necessidades e aos objectivos dos nossos
                clientes.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Visão</p>
              <p className="text-lg sm:text-xl font-medium text-[#0B0B0B] leading-relaxed">
                Ser uma referência em Angola na prestação de soluções criativas, digitais e
                tecnológicas, reconhecida pela qualidade, responsabilidade, inovação e capacidade de
                acompanhar a evolução do mercado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-[#FF6A00]">Valores</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0B0B0B]">
              Princípios que orientam o nosso trabalho
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
              Explicamos com clareza as nossas competências reais e os serviços que dependem de
              fornecedores, parceiros ou entidades externas.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {VALUES.map((value, idx) => (
                <li key={value} className="py-4 flex items-center gap-4">
                  <span className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums w-6">
                    0{idx + 1}
                  </span>
                  <span className="text-base font-medium text-[#0B0B0B]">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* O nosso compromisso e A nossa forma de trabalhar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="cj-surface-dark-gradient text-white rounded-3xl px-8 py-14 sm:px-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#FF6A00]">O nosso compromisso</p>
              <p className="text-neutral-200 leading-relaxed text-sm sm:text-base">
                Procuramos compreender cada necessidade, apresentar propostas claras, trabalhar com
                responsabilidade e respeitar os compromissos assumidos.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#FF6A00]">A nossa forma de trabalhar</p>
              <p className="text-neutral-200 leading-relaxed text-sm sm:text-base">
                Acreditamos que uma boa solução começa com uma boa compreensão do problema. Por
                isso, procuramos conhecer cada pedido antes de recomendar um serviço, apresentar uma
                proposta ou iniciar um trabalho.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
            <Link
              to="/servicos"
              className="cj-btn-gradient inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap"
            >
              <span>Explorar serviços</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contactos"
              className="inline-flex items-center px-6 py-3.5 rounded-lg border border-neutral-600 text-white text-sm font-semibold hover:border-white transition-colors whitespace-nowrap"
            >
              Falar connosco
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
