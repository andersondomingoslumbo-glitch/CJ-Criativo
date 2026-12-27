import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const pageLabel =
    pathname === '/'
      ? 'página inicial'
      : pathname.replace('/', '').replace(/-/g, ' ');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0B0B]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton
        variant="floating"
        message={`Olá CJ Criativo, estou a consultar o website (${pageLabel}) e gostaria de falar convosco.`}
      />
    </div>
  );
}
