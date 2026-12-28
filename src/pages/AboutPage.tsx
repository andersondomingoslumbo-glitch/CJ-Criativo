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
  'Criatividade',
  'Inovação',
  'Compromisso',
  'Qualidade',
  'Seriedade',
  'Orientação para o cliente',
];

export function AboutPage() {
  usePageSeo({
    title: 'Sobre nós — CJ Criativo',
    description:
      'Conheça a identidade, missão, visão, valores e forma de trabalhar da CJ Criativo — soluções criativas, digitais e tecnológicas em Angola.',
    path: '/sobre',
  });

  return (
    <div className="bg-white pt-28 md:pt-36">
      {/* Quem somos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Sobre nós</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Quem somos
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            A CJ Criativo é uma empresa de soluções criativas, digitais e tecnológicas.
          </p>
          <p className="text-base text-neutral-600 leading-relaxed max-w-2xl">
            Trabalhamos para ajudar pessoas, profissionais, empreendedores e organizações a
            transformar necessidades e ideias em soluções práticas. Integramos criatividade,
            tecnologia e execução para desenvolver soluções que contribuem para o crescimento e a
            organização dos nossos clientes.
          </p>
        </div>
      </section>

      {/* Identidade + Imagem */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-7">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden bg-neutral-100">
              <SafeImage
                src={SITE_CONFIG.aboutImage}
                alt="Equipa CJ Criativo em reunião de trabalho"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-center space-y-7">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0B0B]">
                Identidade
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                O nosso nome traduz o espírito que orienta a empresa em cada projeto:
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
              Sob a liderança de Andrade Lumbo (CEO), a empresa evolui de forma contínua, mantendo
              foco na responsabilidade, na qualidade de entrega e na confiança construída com cada
              cliente.
            </p>
          </div>
        </div>
      </section>

      {/* Missão e Visão */}
      <section className="bg-neutral-50 border-y border-neutral-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Missão</p>
              <p className="text-lg sm:text-xl font-medium text-[#0B0B0B] leading-relaxed">
                Criar e disponibilizar soluções criativas, digitais e tecnológicas que respondam às
                necessidades dos nossos clientes, contribuindo para o desenvolvimento de pessoas,
                negócios e organizações.
              </p>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#FF6A00]">Visão</p>
              <p className="text-lg sm:text-xl font-medium text-[#0B0B0B] leading-relaxed">
                Ser uma referência em soluções criativas, digitais e tecnológicas em Angola,
                reconhecida pela qualidade, responsabilidade, inovação e capacidade de transformar
                ideias em resultados.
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
              Os princípios que orientam o nosso trabalho
            </h2>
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

      {/* Como trabalhamos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-[#0B0B0B] text-white rounded-3xl px-8 py-14 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold text-[#FF6A00]">Como trabalhamos</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
              A CJ procura compreender cada necessidade antes de apresentar uma solução.
            </h2>
            <p className="text-neutral-300 leading-relaxed">
              O nosso compromisso é trabalhar com responsabilidade, procurar soluções adequadas e
              entregar serviços com qualidade.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
            >
              <span>Ver serviços</span>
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
