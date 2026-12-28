import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../lib/siteConfig';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { WhatsAppIcon } from './WhatsAppButton';
import { FacebookIcon, YouTubeIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Marca */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="CJ Criativo">
              <img
                src={SITE_CONFIG.logos.darkBg}
                alt="CJ Criativo"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-white text-sm font-semibold">
              {SITE_CONFIG.fullSignature}
            </p>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
              Soluções criativas, digitais e tecnológicas para particulares, profissionais,
              empresas e organizações em Angola.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} oficial da CJ Criativo`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-[#FF6A00] transition-colors"
                >
                  {social.name === 'Facebook' ? (
                    <FacebookIcon className="w-4 h-4" />
                  ) : (
                    <YouTubeIcon className="w-4 h-4" />
                  )}
                  <span>{social.name}</span>
                </a>
              ))}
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
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="hover:text-white transition-colors">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/projetos" className="hover:text-white transition-colors">
                  Portefólio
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
              <li>
                <Link
                  to="/solucoes-personalizadas"
                  className="hover:text-white transition-colors"
                >
                  Soluções Personalizadas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contactos oficiais */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Contactos</h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <a
                  href={buildWhatsAppUrl('Olá CJ Criativo, gostaria de iniciar uma conversa.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#25D366] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span className="tabular-nums">{SITE_CONFIG.whatsapp.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email.address}`}
                  className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span>{SITE_CONFIG.email.display}</span>
                </a>
              </li>
              <li className="text-xs text-neutral-500 leading-relaxed pt-1">
                {SITE_CONFIG.attendanceNote}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacidade" className="hover:text-white transition-colors">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="hover:text-white transition-colors">
              Termos e Condições
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Política de Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
