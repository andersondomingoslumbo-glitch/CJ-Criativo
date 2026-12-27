import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../lib/siteConfig';
import { usePageSeo } from '../hooks/usePageSeo';

export function LegalPage({ type }: { type: 'privacidade' | 'termos' }) {
  const isPrivacy = type === 'privacidade';

  usePageSeo({
    title: isPrivacy
      ? 'Política de privacidade — CJ Criativo'
      : 'Termos de utilização — CJ Criativo',
    description: isPrivacy
      ? 'Saiba como a CJ Criativo recolhe, utiliza e protege os dados submetidos através do website.'
      : 'Condições gerais de utilização do website institucional e Área de Cliente da CJ Criativo.',
    path: isPrivacy ? '/privacidade' : '/termos',
  });

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-neutral-200 pb-6">
          <p className="text-sm font-semibold text-[#FF6A00]">Documentação legal</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#0B0B0B]">
            {isPrivacy ? 'Política de privacidade' : 'Termos de utilização'}
          </h1>
          <p className="text-sm text-neutral-500">
            Última atualização institucional: {SITE_CONFIG.year} · {SITE_CONFIG.brandName}
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-6 text-neutral-700 leading-relaxed text-base">
            <p>
              A {SITE_CONFIG.brandName} respeita a privacidade de todos os visitantes e clientes.
              Os dados fornecidos nos formulários de contacto, pedidos de proposta e Área de
              Cliente são utilizados exclusivamente para análise, resposta comercial e prestação dos
              serviços solicitados.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">1. Dados recolhidos</h2>
            <p>
              Podemos recolher nome, nome da empresa, endereço de e-mail, número de telefone ou
              WhatsApp e descrição das necessidades submetidas voluntariamente pelo utilizador.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">2. Proteção e acesso</h2>
            <p>
              Na Área de Cliente, os dados pessoais e registos de pedidos são protegidos por
              autenticação segura e regras de acesso estritas: cada cliente acede apenas às suas
              próprias informações.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">3. Contacto</h2>
            <p>
              Para solicitar atualização ou remoção dos seus dados, contacte-nos através do
              WhatsApp oficial {SITE_CONFIG.whatsapp.display} ou da página de{' '}
              <Link to="/contactos" className="text-[#FF6A00] font-semibold hover:underline">
                Contactos
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-6 text-neutral-700 leading-relaxed text-base">
            <p>
              Ao aceder e utilizar o website institucional da {SITE_CONFIG.brandName}, o utilizador
              concorda com os presentes termos de utilização.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">1. Conteúdo informativo</h2>
            <p>
              Os conteúdos apresentados têm caráter informativo e institucional. Itens de
              portefólio identificados como demonstrativos destinam-se apenas a ilustrar a
              abordagem da empresa enquanto casos reais aprovados não são publicados.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">2. Propostas e orçamentos</h2>
            <p>
              O envio de um pedido através do website não constitui contratação imediata. Os
              valores comerciais e condições de execução são definidos em proposta formal após
              análise técnica.
            </p>
            <h2 className="text-xl font-bold text-[#0B0B0B] pt-2">3. Área de Cliente</h2>
            <p>
              O utilizador é responsável por manter a confidencialidade dos seus meios de acesso à
              Área de Cliente e por fornecer informações verídicas nos seus pedidos.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
