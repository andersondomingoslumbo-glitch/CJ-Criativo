import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../lib/siteConfig';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { useAuth } from '../context/AuthContext';

export function Header() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isHomeHero = pathname === '/';
  const useLightHeader = !isHomeHero || scrolled || mobileOpen || servicesOpen;
  const isServicesActive = pathname.startsWith('/servicos');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const logoSrc = useLightHeader ? SITE_CONFIG.logos.lightBg : SITE_CONFIG.logos.darkBg;

  const linkClass = (isActive: boolean) =>
    `relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
      useLightHeader
        ? isActive
          ? 'text-[#FF6A00]'
          : 'text-neutral-700 hover:text-[#0B0B0B]'
        : isActive
          ? 'text-white'
          : 'text-white/80 hover:text-white'
    }`;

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
          <NavLink to="/" end className={({ isActive }) => linkClass(isActive)}>
            {({ isActive }) => (
              <>
                Início
                {isActive && <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />}
              </>
            )}
          </NavLink>

          <NavLink to="/sobre" className={({ isActive }) => linkClass(isActive)}>
            {({ isActive }) => (
              <>
                Sobre Nós
                {isActive && <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />}
              </>
            )}
          </NavLink>

          {/* Dropdown de Serviços */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 ${linkClass(isServicesActive)}`}
            >
              <span>Serviços</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              {isServicesActive && (
                <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />
              )}
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[620px]">
                <div className="bg-white text-[#0B0B0B] rounded-2xl border border-neutral-200 shadow-[0_24px_60px_rgba(11,11,11,0.14)] p-4">
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICE_CATEGORIES.map((category) => (
                      <Link
                        key={category.slug}
                        to={`/servicos/categoria/${category.slug}`}
                        className="group p-3.5 rounded-xl hover:bg-neutral-50 transition-colors block"
                      >
                        <p className="text-sm font-semibold text-[#0B0B0B] group-hover:text-[#FF6A00] transition-colors">
                          {category.name}
                        </p>
                        <p className="text-xs text-neutral-500 leading-relaxed mt-1 line-clamp-2">
                          {category.shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-neutral-100 px-3.5 flex items-center justify-between gap-4">
                    <Link
                      to="/solucoes-personalizadas"
                      className="text-xs text-neutral-600 hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
                    >
                      Soluções Personalizadas
                    </Link>
                    <Link
                      to="/servicos"
                      className="text-xs font-semibold text-[#FF6A00] hover:text-[#E05D00] transition-colors whitespace-nowrap"
                    >
                      Ver todos os serviços
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/projetos" className={({ isActive }) => linkClass(isActive)}>
            {({ isActive }) => (
              <>
                Portefólio
                {isActive && <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />}
              </>
            )}
          </NavLink>

          <NavLink to="/contactos" className={({ isActive }) => linkClass(isActive)}>
            {({ isActive }) => (
              <>
                Contactos
                {isActive && <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6A00]" />}
              </>
            )}
          </NavLink>

          <NavLink to="/area-cliente" className={({ isActive }) => linkClass(isActive)}>
            {user ? 'Painel' : 'Área de Cliente'}
          </NavLink>
        </nav>

        {/* Ação principal desktop */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            to="/solicitar-proposta"
            className="cj-btn-gradient px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 text-white"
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
        <div className="lg:hidden bg-white border-b border-neutral-200 shadow-lg max-h-[82vh] overflow-y-auto">
          <nav
            aria-label="Navegação móvel"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-1"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
                }`
              }
            >
              Início
            </NavLink>
            <NavLink
              to="/sobre"
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
                }`
              }
            >
              Sobre Nós
            </NavLink>

            {/* Submenu móvel de Serviços */}
            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isServicesActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
                }`}
              >
                <span>Serviços</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1">
                  <Link
                    to="/servicos"
                    className="block px-3 py-2 text-sm font-semibold text-[#FF6A00]"
                  >
                    Ver todas as categorias
                  </Link>
                  {SERVICE_CATEGORIES.map((category) => (
                    <Link
                      key={category.slug}
                      to={`/servicos/categoria/${category.slug}`}
                      className="block px-3 py-2.5 rounded-lg text-sm text-neutral-700 hover:bg-neutral-50"
                    >
                      <span className="block font-medium text-[#0B0B0B]">{category.name}</span>
                      <span className="block text-xs text-neutral-500 mt-0.5">
                        {category.shortDescription}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/projetos"
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
                }`
              }
            >
              Portefólio
            </NavLink>
            <NavLink
              to="/contactos"
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
                }`
              }
            >
              Contactos
            </NavLink>
            <NavLink
              to="/area-cliente"
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#FF6A00] bg-neutral-50' : 'text-neutral-800 hover:bg-neutral-50'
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
