import { Link } from 'react-router-dom';
import { Lock, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../lib/siteConfig';
import { WhatsAppIcon } from './WhatsAppButton';
import { FacebookIcon, YouTubeIcon } from './SocialIcons';

const FOOTER_NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Sobre Nós', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Portefólio', to: '/projetos' },
  { label: 'Contactos', to: '/contactos' },
  { label: 'Área de Cliente', to: '/area-cliente' },
];

const FOOTER_SERVICE_LINKS = [
  { label: 'Tecnologia', to: '/servicos/categoria/tecnologia' },
  { label: 'Design & Gráfica', to: '/servicos/categoria/design-grafica' },
  { label: 'Marketing Digital', to: '/servicos/categoria/marketing-digital' },
  { label: 'Documentos', to: '/servicos/categoria/documentos-emprego' },
  { label: 'Viagens & Reservas', to: '/servicos/categoria/viagens-reservas' },
  { label: 'Soluções Personalizadas', to: '/solucoes-personalizadas' },
];

export function Footer() {
  return (
    <footer className="cj-surface-dark-gradient text-white relative overflow-hidden">
      {/* Linha institucional laranja */}
      <div className="h-[2px] w-full cj-divider-orange" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 lg:pt-18 lg:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* COLUNA 1 — IDENTIDADE */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <Link to="/" className="inline-block" aria-label="CJ Criativo — Página inicial">
              <img
                src={SITE_CONFIG.logos.darkBg}
                alt="CJ Criativo"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <div className="space-y-1">
              <p className="text-white text-sm font-bold">{SITE_CONFIG.brandName}</p>
              <p className="text-[#FF6A00] text-sm font-semibold">{SITE_CONFIG.slogan}</p>
              <p className="text-neutral-300 text-xs">{SITE_CONFIG.description}</p>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed max-w-xs">
              A CJ Criativo desenvolve soluções criativas, digitais e tecnológicas para particulares,
              profissionais, empresas e organizações.
            </p>
          </div>

          {/* COLUNA 2 — NAVEGAÇÃO */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">Navegação</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 3 — SERVIÇOS */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">Serviços</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUNA 4 — CONTACTOS */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Contactos</h3>
            <ul className="space-y-3 text-sm text-neutral-300">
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
                  className="inline-flex items-center gap-2.5 text-neutral-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span>{SITE_CONFIG.email.display}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-neutral-400 text-xs leading-relaxed">
                <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neutral-200 font-medium">
                    {SITE_CONFIG.location.display}
                  </strong>
                  <span className="block mt-0.5">{SITE_CONFIG.location.note}</span>
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} oficial da CJ Criativo`}
                  className="inline-flex items-center gap-2 py-1 text-xs font-medium text-neutral-300 hover:text-[#FF6A00] transition-colors"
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

          {/* COLUNA 5 — ÁREA INSTITUCIONAL E ACESSOS */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white">Institucional</h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <Link
                  to="/privacidade"
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/termos"
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  Termos e Condições
                </Link>
              </li>
              <li>
                <Link
                  to="/cookies"
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  Política de Cookies
                </Link>
              </li>
              <li>
                <Link
                  to="/area-cliente"
                  className="inline-block py-0.5 hover:text-white transition-colors"
                >
                  Área de Cliente
                </Link>
              </li>
            </ul>

            <div className="pt-2 border-t border-neutral-800">
              <Link
                to="/admin"
                className="group inline-flex items-start gap-2 text-xs font-medium text-neutral-300 hover:text-[#FF6A00] transition-colors py-1"
              >
                <Lock className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                <span>
                  <span className="block font-semibold text-white group-hover:text-[#FF6A00] transition-colors">
                    Área Administrativa
                  </span>
                  <span className="block text-[11px] text-neutral-400">Acesso Restrito</span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Parte inferior do rodapé */}
        <div className="mt-12 pt-7 border-t border-neutral-800/90 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="space-y-1">
            <p className="text-neutral-300">
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. Todos os direitos reservados.
            </p>
            <p className="text-neutral-500">{SITE_CONFIG.fullSignature}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacidade" className="hover:text-white transition-colors">
              Privacidade
            </Link>
            <Link to="/termos" className="hover:text-white transition-colors">
              Termos
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#FF6A00] transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Área Administrativa — Acesso Restrito</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
