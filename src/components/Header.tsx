import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'Início', to: '/' },
  { label: 'Sobre nós', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Projetos', to: '/projetos' },
  { label: 'Contactos', to: '/contactos' },
];

export function Header() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = pathname === '/';
  const useLightHeader = !isHomeHero || scrolled || mobileOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const logoSrc = useLightHeader ? SITE_CONFIG.logos.lightBg : SITE_CONFIG.logos.darkBg;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        useLightHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200/80 text-[#0B0B0B]'
          : 'bg-gradient-to-b from-[#0B0B0B]/70 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Logótipo oficial */}
        <Link
          to="/"
          className="inline-flex items-center shrink-0 focus-visible:outline-offset-4"
          aria-label="CJ Criativo — Página inicial"
        >
          <img
            src={logoSrc}
            alt="CJ Criativo"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </Link>

        {/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                  useLightHeader
                    ? isActive
                      ? 'text-[#FF6A00]'
                      : 'text-neutral-700 hover:text-[#0B0B0B]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <NavLink
            to="/area-cliente"
            className={({ isActive }) =>
              `relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                useLightHeader
                  ? isActive
                    ? 'text-[#FF6A00]'
                    : 'text-neutral-700 hover:text-[#0B0B0B]'
                  : isActive
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
              }`
            }
          >
            {user ? 'Painel' : 'Área de Cliente'}
          </NavLink>
        </nav>

        {/* Ação principal desktop */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/solicitar-proposta"
            className="px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors bg-[#FF6A00] text-white hover:bg-[#E05D00]"
          >
            Solicitar proposta
          </Link>
        </div>

        {/* Botão menu mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors shrink-0 ${
            useLightHeader
              ? 'text-[#0B0B0B] hover:bg-neutral-100'
              : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu móvel */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 shadow-lg">
          <nav
            aria-label="Navegação móvel"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#FF6A00] bg-neutral-50'
                      : 'text-neutral-800 hover:bg-neutral-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/area-cliente"
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'text-[#FF6A00] bg-neutral-50'
                    : 'text-neutral-800 hover:bg-neutral-50'
                }`
              }
            >
              Área de Cliente
            </NavLink>
            <div className="pt-4 mt-2 border-t border-neutral-200">
              <Link
                to="/solicitar-proposta"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors"
              >
                Solicitar proposta
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
