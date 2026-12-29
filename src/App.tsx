import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CategoryPage } from './pages/CategoryPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactsPage } from './pages/ContactsPage';
import { ProposalPage } from './pages/ProposalPage';
import { CustomSolutionsPage } from './pages/CustomSolutionsPage';
import { WebsiteCreationPage } from './pages/WebsiteCreationPage';
import { WebsiteRequestPage } from './pages/WebsiteRequestPage';
import { ClientAreaPage } from './pages/ClientAreaPage';
import { AdminPage } from './pages/AdminPage';
import { LegalPage } from './pages/LegalPage';

function NotFoundPage() {
  return (
    <div className="bg-white pt-40 pb-28 px-4 text-center max-w-xl mx-auto space-y-6">
      <p className="text-sm font-semibold text-[#FF6A00] tabular-nums">404</p>
      <h1 className="text-4xl font-bold text-[#0B0B0B]">Página não encontrada</h1>
      <p className="text-neutral-600">
        O endereço que procura não existe ou foi alterado. Utilize o menu para navegar.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
      >
        Voltar ao início
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/servicos" element={<ServicesPage />} />
              <Route path="/servicos/categoria/:slug" element={<CategoryPage />} />
              <Route path="/servicos/criacao-de-sites-profissionais" element={<WebsiteCreationPage />} />
              <Route path="/servicos/criacao-de-sites" element={<WebsiteCreationPage />} />
              <Route path="/servicos/:slug" element={<ServiceDetailPage />} />
              <Route path="/projetos" element={<ProjectsPage />} />
              <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
              <Route path="/contactos" element={<ContactsPage />} />
              <Route path="/solicitar-proposta" element={<ProposalPage />} />
              <Route path="/solicitar-website" element={<WebsiteRequestPage />} />
              <Route path="/solicitar-orcamento-site" element={<WebsiteRequestPage />} />
              <Route path="/solucoes-personalizadas" element={<CustomSolutionsPage />} />
              <Route path="/area-cliente" element={<ClientAreaPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/privacidade" element={<LegalPage type="privacidade" />} />
              <Route path="/termos" element={<LegalPage type="termos" />} />
              <Route path="/cookies" element={<LegalPage type="cookies" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
