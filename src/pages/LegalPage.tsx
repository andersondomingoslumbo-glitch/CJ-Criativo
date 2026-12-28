import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../lib/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';

export type LegalDocType = 'privacidade' | 'termos' | 'cookies';

const DOC_META: Record<
  LegalDocType,
  { title: string; seoTitle: string; description: string; path: string }
> = {
  privacidade: {
    title: 'Política de Privacidade',
    seoTitle: 'Política de Privacidade — CJ Criativo',
    description:
      'Saiba como a CJ Criativo recolhe, trata e protege os dados submetidos através dos formulários e da Área de Cliente.',
    path: '/privacidade',
  },
  termos: {
    title: 'Termos e Condições',
    seoTitle: 'Termos e Condições — CJ Criativo',
    description:
      'Condições gerais de utilização do website institucional, dos formulários e da Área de Cliente da CJ Criativo.',
    path: '/termos',
  },
  cookies: {
    title: 'Política de Cookies',
    seoTitle: 'Política de Cookies — CJ Criativo',
    description:
      'Informação clara sobre os cookies e mecanismos técnicos essenciais utilizados no website da CJ Criativo.',
    path: '/cookies',
  },
};

export function LegalPage({ type }: { type: LegalDocType }) {
  const meta = DOC_META[type];

  usePageSeo({
    title: meta.seoTitle,
    description: meta.description,
    path: meta.path,
  });

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-neutral-200 pb-6">
          <p className="text-sm font-semibold text-[#FF6A00]">Documentação legal</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#0B0B0B]">{meta.title}</h1>
          <p className="text-sm text-neutral-500">
            {SITE_CONFIG.brandName} · Versão institucional {SITE_CONFIG.copyrightYear}
          </p>
        </div>

        {type === 'privacidade' && (
          <div className="space-y-6 text-neutral-700 leading-relaxed text-base">
            <p>
              A {SITE_CONFIG.brandName} respeita a privacidade de todos os visitantes e clientes. Os
              dados submetidos voluntariamente nos formulários de contacto, nos pedidos de proposta
              e na Área de Cliente são tratados de forma responsável e exclusivamente para dar
              resposta às solicitações apresentadas.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">1. Dados recolhidos</h2>
            <p>
              Consoante a interacção do utilizador, podemos recolher nome completo, empresa,
              endereço de email, número de telefone ou WhatsApp, serviço pretendido, orçamento
              indicativo, descrição do pedido e nome de eventuais ficheiros indicados.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">2. Finalidade do tratamento</h2>
            <p>
              Os dados são utilizados apenas para análise técnica e comercial, resposta a contactos,
              elaboração de propostas e acompanhamento dos pedidos na Área de Cliente. A{' '}
              {SITE_CONFIG.brandName} não vende nem cede dados pessoais a terceiros para fins
              publicitários.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">3. Armazenamento e protecção</h2>
            <p>
              Os formulários e a Área de Cliente utilizam infraestrutura Firebase (Authentication e
              Cloud Firestore) com regras de segurança que isolam os registos de cada cliente: um
              utilizador autenticado acede exclusivamente aos seus próprios pedidos, projectos,
              documentos e notificações.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">4. Direitos e contacto</h2>
            <p>
              Para solicitar consulta, correcção ou eliminação dos seus dados, entre em contacto
              através do email{' '}
              <a
                href={`mailto:${SITE_CONFIG.email.address}`}
                className="text-[#FF6A00] font-semibold hover:underline"
              >
                {SITE_CONFIG.email.display}
              </a>{' '}
              ou pelo WhatsApp oficial {SITE_CONFIG.whatsapp.display}.
            </p>
          </div>
        )}

        {type === 'termos' && (
          <div className="space-y-6 text-neutral-700 leading-relaxed text-base">
            <p>
              Ao aceder e utilizar o website oficial da {SITE_CONFIG.brandName}, o utilizador
              concorda com os presentes termos e condições de utilização.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">
              1. Natureza dos conteúdos e portefólio
            </h2>
            <p>
              As informações apresentadas têm carácter institucional e informativo. No portefólio,
              distinguimos explicitamente entre trabalhos realizados e demonstrações conceptuais,
              sem atribuir demonstrações a clientes ou empresas reais.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">
              2. Condições de utilização dos formulários e propostas
            </h2>
            <p>
              O utilizador compromete-se a fornecer informações verídicas e actualizadas nos
              formulários de contacto e de pedido de proposta. O envio de um pedido não constitui
              contratação automática. Todos os serviços estão actualmente sob consulta e os valores
              finais, prazos e eventuais dependências de parceiros ou entidades externas são
              formalizados numa proposta posterior.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">
              3. Serviços com parceiros ou entidades externas
            </h2>
            <p>
              Sempre que um serviço depender de fornecedores, plataformas ou entidades externas
              (como reservas, agendamentos ou registos oficiais), essa condição é comunicada de
              forma transparente durante a análise e proposta.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">4. Área de Cliente</h2>
            <p>
              O utilizador é responsável por proteger os seus meios de autenticação (Google ou email
              e palavra-passe) e por não partilhar credenciais de acesso com terceiros.
            </p>
          </div>
        )}

        {type === 'cookies' && (
          <div className="space-y-6 text-neutral-700 leading-relaxed text-base">
            <p>
              A presente Política de Cookies descreve de forma transparente os mecanismos de
              armazenamento utilizados pelo website oficial da {SITE_CONFIG.brandName}.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">1. Cookies estritamente essenciais</h2>
            <p>
              Este website não utiliza cookies de publicidade, remarketing ou rastreamento comercial
              de terceiros. São utilizados apenas mecanismos técnicos essenciais fornecidos pelo
              Firebase Authentication para manter a sessão segura do utilizador quando inicia sessão
              na Área de Cliente.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">2. Recursos externos</h2>
            <p>
              Ao carregar fontes tipográficas ou ao seguir ligações externas para WhatsApp, Facebook
              ou YouTube, aplicam-se igualmente as políticas de privacidade e cookies desses
              fornecedores.
            </p>

            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">3. Gestão pelo navegador</h2>
            <p>
              Pode gerir ou eliminar cookies e armazenamento local a qualquer momento nas definições
              do seu navegador. A desactivação do armazenamento essencial pode impedir o início de
              sessão na Área de Cliente.
            </p>

            <p className="text-sm text-neutral-500 pt-2">
              Consulte também a nossa{' '}
              <Link to="/privacidade" className="text-[#FF6A00] font-semibold hover:underline">
                Política de Privacidade
              </Link>{' '}
              e os{' '}
              <Link to="/termos" className="text-[#FF6A00] font-semibold hover:underline">
                Termos e Condições
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
