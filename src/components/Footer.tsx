import { Link } from 'react-router-dom';
import { SITE_CONFIG, buildWhatsAppUrl } from '../lib/siteConfig';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { WhatsAppIcon } from './WhatsAppButton';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Marca */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block" aria-label="CJ Criativo">
              <img
                src={SITE_CONFIG.logos.darkBg}
                alt="CJ Criativo"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Soluções criativas, digitais e tecnológicas para pessoas, profissionais,
              empreendedores e organizações em Angola.
            </p>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl('Olá CJ Criativo, gostaria de iniciar uma conversa.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-white hover:text-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                <span className="tabular-nums">{SITE_CONFIG.whatsapp.display}</span>
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">Navegação</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-white transition-colors">
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="hover:text-white transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/projetos" className="hover:text-white transition-colors">
                  Projetos
                </Link>
              </li>
              <li>
                <Link to="/contactos" className="hover:text-white transition-colors">
                  Contactos
                </Link>
              </li>
              <li>
                <Link to="/area-cliente" className="hover:text-white transition-colors">
                  Área de Cliente
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorias de serviços */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Serviços</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/servicos/categoria/${category.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atendimento */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Atendimento</h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <Link
                  to="/solicitar-proposta"
                  className="text-[#FF6A00] hover:text-orange-400 font-medium transition-colors"
                >
                  Solicitar proposta
                </Link>
              </li>
              <li>
                <span className="block text-neutral-300">WhatsApp oficial</span>
                <span className="tabular-nums">{SITE_CONFIG.whatsapp.display}</span>
              </li>
              <li>
                <span className="block text-neutral-300">E-mail institucional</span>
                <span>{SITE_CONFIG.email.display}</span>
              </li>
              <li>
                <span className="block text-neutral-300">Zona de operação</span>
                <span>{SITE_CONFIG.location.shortLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacidade" className="hover:text-white transition-colors">
              Política de privacidade
            </Link>
            <Link to="/termos" className="hover:text-white transition-colors">
              Termos de utilização
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
