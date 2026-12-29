import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import {
  WEBSITE_ADDONS,
  WEBSITE_PACKAGES,
  WEBSITE_REQUEST_OPTIONS,
  getWebsitePackageById,
} from '../lib/websiteCreationData';
import {
  FIELD_LIMITS,
  generateProposalReference,
  isValidEmailFormat,
  sanitizeText,
} from '../lib/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

type TriState = (typeof WEBSITE_REQUEST_OPTIONS.simNaoDuvida)[number];

const STEP_LABELS = [
  { id: 1, curto: 'Dados', titulo: 'Dados do Cliente' },
  { id: 2, curto: 'Website', titulo: 'Informações do Website' },
  { id: 3, curto: 'Técnico', titulo: 'Requisitos Técnicos' },
  { id: 4, curto: 'Materiais', titulo: 'Materiais' },
  { id: 5, curto: 'Confirmar', titulo: 'Confirmação' },
] as const;

export function WebsiteRequestPage() {
  const [searchParams] = useSearchParams();
  const { user, profile } = useAuth();

  usePageSeo({
    title: 'Solicitar Website Profissional — CJ Criativo',
    description:
      'Formulário por etapas para contratar ou solicitar orçamento de criação de websites profissionais na CJ Criativo em Angola.',
    path: '/solicitar-website',
  });

  const initialPackageId = getWebsitePackageById(searchParams.get('pacote'))?.id ?? '';

  const [step, setStep] = useState<number>(1);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(initialPackageId);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  // Etapa 1 — Dados do cliente
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');

  // Etapa 2 — Informações do website
  const [websiteType, setWebsiteType] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [activityArea, setActivityArea] = useState('');
  const [objective, setObjective] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  // Etapa 3 — Requisitos técnicos
  const [hasDomain, setHasDomain] = useState<TriState>('Ainda não sei');
  const [hasHosting, setHasHosting] = useState<TriState>('Ainda não sei');
  const [needsCorporateEmails, setNeedsCorporateEmails] = useState<TriState>('Sim');
  const [pagesCount, setPagesCount] = useState<string>(
    WEBSITE_REQUEST_OPTIONS.paginasSugeridas[0]
  );
  const [needsWhatsapp, setNeedsWhatsapp] = useState<TriState>('Sim');
  const [needsOnlinePayments, setNeedsOnlinePayments] = useState<TriState>('Não');
  const [needsContactForm, setNeedsContactForm] = useState<TriState>('Sim');
  const [needsAdminPanel, setNeedsAdminPanel] = useState<TriState>('Ainda não sei');
  const [needsCustomFeatures, setNeedsCustomFeatures] = useState<TriState>('Não');
  const [customFeaturesDetail, setCustomFeaturesDetail] = useState('');

  // Etapa 4 — Materiais
  const [hasLogo, setHasLogo] = useState<TriState>('Ainda não sei');
  const [hasTexts, setHasTexts] = useState<TriState>('Ainda não sei');
  const [hasImages, setHasImages] = useState<TriState>('Ainda não sei');
  const [referenceSites, setReferenceSites] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Etapa 5 — Confirmação e proteção anti-spam
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  // Estado de submissão
  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);
  const [submittedSummaryText, setSubmittedSummaryText] = useState('');

  useEffect(() => {
    const paramPkg = getWebsitePackageById(searchParams.get('pacote'));
    if (paramPkg) {
      setSelectedPackageId(paramPkg.id);
    }
  }, [searchParams]);

  useEffect(() => {
    if (profile) {
      setFullName((prev) => prev || profile.name);
      setEmail((prev) => prev || profile.email);
      setCompany((prev) => prev || profile.company);
      setWhatsapp((prev) => prev || profile.phone);
    }
  }, [profile]);

  const selectedPackage = useMemo(
    () => getWebsitePackageById(selectedPackageId),
    [selectedPackageId]
  );

  const selectedAddons = useMemo(
    () => WEBSITE_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id)),
    [selectedAddonIds]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const validateStep = (currentStep: number): string => {
    if (currentStep === 1) {
      if (sanitizeText(fullName, FIELD_LIMITS.name.max).length < FIELD_LIMITS.name.min) {
        return 'Indique o seu nome completo.';
      }
      if (sanitizeText(whatsapp, FIELD_LIMITS.phone.max).length < FIELD_LIMITS.phone.min) {
        return 'Indique um número de WhatsApp válido.';
      }
      if (!isValidEmailFormat(email)) {
        return 'Indique um endereço de e-mail válido.';
      }
      if (city.trim().length < 2) {
        return 'Indique a sua cidade ou província.';
      }
    }

    if (currentStep === 2) {
      if (!websiteType) {
        return 'Seleccione o tipo de website pretendido.';
      }
      if (businessName.trim().length < 2) {
        return 'Indique o nome do negócio ou projecto.';
      }
      if (activityArea.trim().length < 2) {
        return 'Indique a área de actividade.';
      }
      if (!objective) {
        return 'Seleccione o objectivo principal do website.';
      }
      if (projectDescription.trim().length < 15) {
        return 'Descreva o projecto com pelo menos 15 caracteres.';
      }
    }

    if (currentStep === 3) {
      if (needsCustomFeatures === 'Sim' && customFeaturesDetail.trim().length < 5) {
        return 'Descreva brevemente as funcionalidades personalizadas pretendidas.';
      }
    }

    return '';
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setStepError(err);
      return;
    }
    setStepError('');
    setStep((prev) => Math.min(5, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevious = () => {
    setStepError('');
    setSubmitError('');
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildStructuredDescription = () => {
    const pkgLabel = selectedPackage
      ? `${selectedPackage.nome} (${selectedPackage.precoKz})`
      : 'Ainda não escolheu / Sob análise';
    const addonsLabel =
      selectedAddons.length > 0
        ? selectedAddons.map((a) => `${a.nome} (${a.precoKz})`).join(', ')
        : 'Nenhum adicional seleccionado';

    const lines = [
      `[SOLICITAÇÃO DE WEBSITE PROFISSIONAL]`,
      `Pacote: ${pkgLabel}`,
      `Adicionais: ${addonsLabel}`,
      `Cidade/Província: ${city.trim()}`,
      '',
      `-- WEBSITE --`,
      `Tipo: ${websiteType}`,
      `Nome do negócio: ${businessName.trim()}`,
      `Área de actividade: ${activityArea.trim()}`,
      `Objectivo: ${objective}`,
      `Descrição: ${projectDescription.trim()}`,
      '',
      `-- REQUISITOS TÉCNICOS --`,
      `Já possui domínio: ${hasDomain}`,
      `Já possui hospedagem: ${hasHosting}`,
      `Emails corporativos: ${needsCorporateEmails}`,
      `Nº de páginas: ${pagesCount}`,
      `Integração WhatsApp: ${needsWhatsapp}`,
      `Pagamentos online: ${needsOnlinePayments}`,
      `Formulário de contacto: ${needsContactForm}`,
      `Painel administrativo: ${needsAdminPanel}`,
      `Funcionalidades personalizadas: ${needsCustomFeatures}${
        customFeaturesDetail.trim() ? ` (${customFeaturesDetail.trim()})` : ''
      }`,
      '',
      `-- MATERIAIS --`,
      `Já possui logótipo: ${hasLogo}`,
      `Já possui textos: ${hasTexts}`,
      `Já possui imagens: ${hasImages}`,
      `Websites de referência: ${referenceSites.trim() || 'Não indicado'}`,
      `Observações adicionais: ${additionalNotes.trim() || 'Nenhuma'}`,
    ];

    return sanitizeText(lines.join('\n'), FIELD_LIMITS.proposalDescription.max);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStepError('');
    setSubmitError('');

    if (honeypot.trim().length > 0) {
      return;
    }

    for (let s = 1; s <= 4; s += 1) {
      const err = validateStep(s);
      if (err) {
        setStep(s);
        setStepError(err);
        return;
      }
    }

    if (!consentAccepted) {
      setSubmitError(
        'Para enviar a solicitação, confirme o consentimento de tratamento dos dados de contacto.'
      );
      return;
    }

    const cleanName = sanitizeText(fullName, FIELD_LIMITS.name.max);
    const cleanCompany = sanitizeText(company || businessName, FIELD_LIMITS.company.max);
    const cleanEmail = sanitizeText(email, FIELD_LIMITS.email.max);
    const cleanPhone = sanitizeText(whatsapp, FIELD_LIMITS.phone.max);
    const cleanService = sanitizeText(
      `Criação de Sites Profissionais — ${selectedPackage ? selectedPackage.nome : 'Sob análise'}`,
      FIELD_LIMITS.service.max
    );
    const addonsBudgetNote =
      selectedAddons.length > 0 ? ` + ${selectedAddons.length} adicional(is)` : '';
    const cleanBudget = sanitizeText(
      `${selectedPackage ? selectedPackage.precoKz : 'Sob consulta'}${addonsBudgetNote}`,
      FIELD_LIMITS.budget.max
    );
    const cleanDescription = buildStructuredDescription();

    setSubmitting(true);
    try {
      if (user) {
        const reference = generateProposalReference();
        await addDoc(collection(db, 'proposals'), {
          ownerId: user.uid,
          reference,
          name: cleanName,
          company: cleanCompany,
          email: cleanEmail,
          phone: cleanPhone,
          service: cleanService,
          budget: cleanBudget,
          description: cleanDescription,
          attachmentName: '',
          status: 'recebido',
          adminNote: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setConfirmationRef(reference);
      } else {
        await addDoc(collection(db, 'public_proposals'), {
          name: cleanName,
          company: cleanCompany,
          email: cleanEmail,
          phone: cleanPhone,
          service: cleanService,
          budget: cleanBudget,
          description: cleanDescription,
          attachmentName: '',
          status: 'recebido',
          createdAt: serverTimestamp(),
        });
        setConfirmationRef('SUBMETIDO');
      }

      setSubmittedSummaryText(
        `Olá CJ Criativo, enviei uma solicitação de website (${
          selectedPackage ? `${selectedPackage.nome} — ${selectedPackage.precoKz}` : 'Sob análise'
        }) para ${businessName.trim()}.`
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, user ? 'proposals' : 'public_proposals');
      } catch {
        setSubmitError(
          'Não foi possível registar a solicitação neste momento. Verifique a sua ligação à internet ou envie os dados pelo nosso WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const triStateButtons = (
    name: string,
    value: TriState,
    onChange: (val: TriState) => void
  ) => (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
      {WEBSITE_REQUEST_OPTIONS.simNaoDuvida.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option)}
            className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
              active
                ? 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#0B0B0B]'
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="bg-white text-[#0B0B0B] pt-28 md:pt-36 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="space-y-4 mb-10">
          <Link
            to="/servicos/criacao-de-sites-profissionais"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-[#FF6A00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar a Criação de Sites Profissionais</span>
          </Link>
          <p className="text-sm font-semibold text-[#FF6A00]">
            Formulário de contratação · Criação de Sites
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Solicitar o meu website profissional
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Preencha as cinco etapas abaixo com os dados essenciais do seu projecto. A nossa equipa
            analisa cada solicitação de forma individual antes de confirmar o escopo e o início.
          </p>
          {!user && (
            <p className="text-sm text-neutral-500">
              Já tem conta?{' '}
              <Link to="/area-cliente" className="text-[#FF6A00] font-semibold hover:underline">
                Entre na Área de Cliente
              </Link>{' '}
              para acompanhar esta solicitação diretamente no seu painel.
            </p>
          )}
        </div>

        {/* Cartão de pacote seleccionado */}
        {!confirmationRef && (
          <div className="mb-8 p-5 sm:p-6 rounded-2xl cj-surface-dark-gradient text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#FF6A00]">Pacote seleccionado</p>
              <p className="text-xl font-bold tracking-tight">
                {selectedPackage ? selectedPackage.nome : 'Ainda não escolhi / Sob análise'}
              </p>
              <p className="text-sm text-neutral-300 tabular-nums">
                {selectedPackage
                  ? `${selectedPackage.precoKz} · ${selectedPackage.paginas}`
                  : 'Escolha um pacote ao lado ou avance para receber recomendação da equipa.'}
              </p>
            </div>
            <div className="w-full sm:w-auto sm:min-w-[230px]">
              <label htmlFor="pkg-switcher" className="sr-only">
                Alterar pacote seleccionado
              </label>
              <select
                id="pkg-switcher"
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/25 text-white text-sm focus:border-[#FF6A00] focus:outline-none"
              >
                <option value="" className="text-[#0B0B0B]">
                  Sob análise (definir com a equipa)
                </option>
                {WEBSITE_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id} className="text-[#0B0B0B]">
                    {pkg.nome} — {pkg.precoKz}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Indicador visual das 5 etapas */}
        {!confirmationRef && (
          <nav aria-label="Etapas do formulário" className="mb-8">
            <ol className="grid grid-cols-5 gap-2">
              {STEP_LABELS.map((item) => {
                const isActive = item.id === step;
                const isCompleted = item.id < step;
                return (
                  <li key={item.id} className="space-y-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#FF6A00]'
                          : isCompleted
                          ? 'bg-[#0B0B0B]'
                          : 'bg-neutral-200'
                      }`}
                    />
                    <p
                      className={`text-[11px] sm:text-xs font-semibold truncate ${
                        isActive
                          ? 'text-[#FF6A00]'
                          : isCompleted
                          ? 'text-[#0B0B0B]'
                          : 'text-neutral-400'
                      }`}
                    >
                      <span className="font-mono tabular-nums mr-1">{item.id}.</span>
                      <span className="hidden sm:inline">{item.titulo}</span>
                      <span className="sm:hidden">{item.curto}</span>
                    </p>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Conteúdo principal */}
        <div className="p-6 sm:p-10 rounded-2xl bg-white border border-neutral-200">
          {confirmationRef ? (
            <div className="py-8 text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0B]">
                Solicitação registada com sucesso
              </h2>
              {confirmationRef !== 'SUBMETIDO' && (
                <p className="font-mono text-sm font-semibold text-[#0B0B0B] tabular-nums">
                  Referência: {confirmationRef}
                </p>
              )}
              <p className="text-neutral-600 max-w-lg mx-auto leading-relaxed">
                Recebemos os requisitos do seu website para{' '}
                <strong className="text-[#0B0B0B]">{businessName.trim()}</strong>
                {selectedPackage ? (
                  <>
                    {' '}
                    no pacote <strong className="text-[#0B0B0B]">{selectedPackage.nome}</strong> (
                    {selectedPackage.precoKz})
                  </>
                ) : null}
                . A equipa CJ Criativo vai analisar as informações e entrar em contacto através do
                WhatsApp ou e-mail indicados.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                {user ? (
                  <Link
                    to="/area-cliente"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    <span>Acompanhar na Área de Cliente</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <Link
                    to="/servicos/criacao-de-sites-profissionais"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    <span>Voltar à página do serviço</span>
                  </Link>
                )}
                <WhatsAppButton
                  variant="outline"
                  label="Falar no WhatsApp"
                  message={
                    confirmationRef !== 'SUBMETIDO'
                      ? `${submittedSummaryText} Referência: ${confirmationRef}.`
                      : submittedSummaryText
                  }
                />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" noValidate>
              {/* Campo honeypot oculto */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-hp">Empresa secundária</label>
                <input
                  id="website-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* ETAPA 1 — DADOS DO CLIENTE */}
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      ETAPA 1 DE 5
                    </p>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Dados do Cliente</h2>
                    <p className="text-sm text-neutral-600">
                      Como podemos identificar e contactar o responsável pelo projecto.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="wr-name" className="text-sm font-medium text-[#0B0B0B]">
                        Nome completo *
                      </label>
                      <input
                        id="wr-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name.max}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex.: Manuel João"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-company" className="text-sm font-medium text-[#0B0B0B]">
                        Empresa ou marca (opcional)
                      </label>
                      <input
                        id="wr-company"
                        type="text"
                        maxLength={FIELD_LIMITS.company.max}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nome da empresa ou marca"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-whatsapp" className="text-sm font-medium text-[#0B0B0B]">
                        WhatsApp *
                      </label>
                      <input
                        id="wr-whatsapp"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone.max}
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+244 900 000 000"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-email" className="text-sm font-medium text-[#0B0B0B]">
                        Email *
                      </label>
                      <input
                        id="wr-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email.max}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@empresa.ao"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-city" className="text-sm font-medium text-[#0B0B0B]">
                        Cidade ou província *
                      </label>
                      <input
                        id="wr-city"
                        type="text"
                        required
                        maxLength={100}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ex.: Luanda, Benguela, Huíla"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ETAPA 2 — INFORMAÇÕES DO WEBSITE */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      ETAPA 2 DE 5
                    </p>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Informações do Website</h2>
                    <p className="text-sm text-neutral-600">
                      Conte-nos que tipo de website pretende criar e qual é o seu objectivo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="wr-type" className="text-sm font-medium text-[#0B0B0B]">
                        Tipo de website *
                      </label>
                      <select
                        id="wr-type"
                        required
                        value={websiteType}
                        onChange={(e) => setWebsiteType(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] bg-white focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      >
                        <option value="">Seleccione o tipo de website</option>
                        {WEBSITE_REQUEST_OPTIONS.tiposWebsite.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-business" className="text-sm font-medium text-[#0B0B0B]">
                        Nome do negócio *
                      </label>
                      <input
                        id="wr-business"
                        type="text"
                        required
                        maxLength={120}
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Nome que aparecerá no website"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-activity" className="text-sm font-medium text-[#0B0B0B]">
                        Área de actividade *
                      </label>
                      <input
                        id="wr-activity"
                        type="text"
                        required
                        maxLength={120}
                        value={activityArea}
                        onChange={(e) => setActivityArea(e.target.value)}
                        placeholder="Ex.: Saúde, restauração, educação, comércio"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-objective" className="text-sm font-medium text-[#0B0B0B]">
                        Objectivo do website *
                      </label>
                      <select
                        id="wr-objective"
                        required
                        value={objective}
                        onChange={(e) => setObjective(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] bg-white focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      >
                        <option value="">Seleccione o objectivo principal</option>
                        {WEBSITE_REQUEST_OPTIONS.objectivos.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="wr-desc" className="text-sm font-medium text-[#0B0B0B]">
                        Descrição do projecto *
                      </label>
                      <textarea
                        id="wr-desc"
                        rows={5}
                        required
                        maxLength={1200}
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="Explique os serviços ou produtos que vai apresentar, público-alvo e qualquer detalhe importante."
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors resize-y"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ETAPA 3 — REQUISITOS TÉCNICOS */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      ETAPA 3 DE 5
                    </p>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Requisitos Técnicos</h2>
                    <p className="text-sm text-neutral-600">
                      Estas respostas ajudam-nos a confirmar o enquadramento técnico do seu pacote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">Já possui domínio?</p>
                      {triStateButtons('Já possui domínio?', hasDomain, setHasDomain)}
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">Já possui hospedagem?</p>
                      {triStateButtons('Já possui hospedagem?', hasHosting, setHasHosting)}
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de emails corporativos?
                      </p>
                      {triStateButtons(
                        'Precisa de emails corporativos?',
                        needsCorporateEmails,
                        setNeedsCorporateEmails
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="wr-pages" className="block text-sm font-medium text-[#0B0B0B]">
                        Quantas páginas pretende?
                      </label>
                      <select
                        id="wr-pages"
                        value={pagesCount}
                        onChange={(e) => setPagesCount(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] bg-white focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      >
                        {WEBSITE_REQUEST_OPTIONS.paginasSugeridas.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de integração WhatsApp?
                      </p>
                      {triStateButtons(
                        'Precisa de integração WhatsApp?',
                        needsWhatsapp,
                        setNeedsWhatsapp
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de pagamentos online?
                      </p>
                      {triStateButtons(
                        'Precisa de pagamentos online?',
                        needsOnlinePayments,
                        setNeedsOnlinePayments
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de formulário de contacto?
                      </p>
                      {triStateButtons(
                        'Precisa de formulário de contacto?',
                        needsContactForm,
                        setNeedsContactForm
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de painel administrativo?
                      </p>
                      {triStateButtons(
                        'Precisa de painel administrativo?',
                        needsAdminPanel,
                        setNeedsAdminPanel
                      )}
                    </div>

                    <div className="space-y-2 sm:col-span-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">
                        Precisa de funcionalidades personalizadas?
                      </p>
                      {triStateButtons(
                        'Precisa de funcionalidades personalizadas?',
                        needsCustomFeatures,
                        setNeedsCustomFeatures
                      )}
                      {needsCustomFeatures === 'Sim' && (
                        <input
                          type="text"
                          maxLength={400}
                          value={customFeaturesDetail}
                          onChange={(e) => setCustomFeaturesDetail(e.target.value)}
                          placeholder="Descreva as funcionalidades (ex.: reservas, área de clientes, filtros)"
                          className="mt-2 w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                        />
                      )}
                    </div>
                  </div>

                  {/* Serviços adicionais opcionais */}
                  <div className="pt-6 border-t border-neutral-200 space-y-3">
                    <p className="text-sm font-semibold text-[#0B0B0B]">
                      Serviços adicionais opcionais
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {WEBSITE_ADDONS.map((addon) => {
                        const checked = selectedAddonIds.includes(addon.id);
                        return (
                          <label
                            key={addon.id}
                            className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                              checked
                                ? 'border-[#FF6A00] bg-[#FF6A00]/[0.04]'
                                : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleAddon(addon.id)}
                              className="mt-1 accent-[#FF6A00]"
                            />
                            <span className="space-y-0.5 text-sm">
                              <span className="block font-semibold text-[#0B0B0B]">
                                {addon.nome}
                              </span>
                              <span className="block text-xs font-bold text-[#FF6A00] tabular-nums">
                                {addon.precoKz}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ETAPA 4 — MATERIAIS */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      ETAPA 4 DE 5
                    </p>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Materiais</h2>
                    <p className="text-sm text-neutral-600">
                      Indique que conteúdos já tem preparados. Caso ainda não possua, podemos
                      orientar a recolha após a confirmação.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">Já possui logótipo?</p>
                      {triStateButtons('Já possui logótipo?', hasLogo, setHasLogo)}
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">Já possui textos?</p>
                      {triStateButtons('Já possui textos?', hasTexts, setHasTexts)}
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B0B0B]">Já possui imagens?</p>
                      {triStateButtons('Já possui imagens?', hasImages, setHasImages)}
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <label htmlFor="wr-refs" className="text-sm font-medium text-[#0B0B0B]">
                        Tem websites de referência? (opcional)
                      </label>
                      <input
                        id="wr-refs"
                        type="text"
                        maxLength={400}
                        value={referenceSites}
                        onChange={(e) => setReferenceSites(e.target.value)}
                        placeholder="Cole aqui endereços de referência (ex.: https://...)"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="wr-notes" className="text-sm font-medium text-[#0B0B0B]">
                        Observações adicionais (opcional)
                      </label>
                      <textarea
                        id="wr-notes"
                        rows={4}
                        maxLength={600}
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        placeholder="Prazo desejado, preferências visuais ou qualquer nota útil para a nossa equipa."
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors resize-y"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ETAPA 5 — CONFIRMAÇÃO */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-semibold text-[#FF6A00] tabular-nums">
                      ETAPA 5 DE 5
                    </p>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Confirmação do pedido</h2>
                    <p className="text-sm text-neutral-600">
                      Reveja atentamente o resumo antes de enviar a sua solicitação.
                    </p>
                  </div>

                  <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-xl overflow-hidden text-sm">
                    <div className="p-5 bg-neutral-50 flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-[#FF6A00]">Pacote escolhido</p>
                        <p className="text-lg font-bold text-[#0B0B0B]">
                          {selectedPackage
                            ? selectedPackage.nome
                            : 'Ainda não escolhi / Sob análise'}
                        </p>
                      </div>
                      <p className="text-lg font-bold text-[#0B0B0B] tabular-nums">
                        {selectedPackage ? selectedPackage.precoKz : 'Sob consulta'}
                      </p>
                    </div>

                    {selectedAddons.length > 0 && (
                      <div className="p-5 space-y-1.5">
                        <p className="text-xs font-semibold text-neutral-500">
                          Serviços adicionais seleccionados
                        </p>
                        {selectedAddons.map((addon) => (
                          <div key={addon.id} className="flex justify-between gap-2">
                            <span className="text-[#0B0B0B]">{addon.nome}</span>
                            <span className="font-semibold text-[#0B0B0B] tabular-nums">
                              {addon.precoKz}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-semibold text-neutral-500">Cliente</p>
                        <p className="font-medium text-[#0B0B0B]">{fullName}</p>
                        {company && <p className="text-neutral-600">{company}</p>}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-500">Contacto e local</p>
                        <p className="text-[#0B0B0B]">{whatsapp}</p>
                        <p className="text-neutral-600">
                          {email} · {city}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <p className="text-xs font-semibold text-neutral-500">Website pretendido</p>
                      <p className="text-[#0B0B0B]">
                        <strong>{websiteType}</strong> — {businessName} ({activityArea})
                      </p>
                      <p className="text-neutral-600">Objectivo: {objective}</p>
                      <p className="text-neutral-600 whitespace-pre-line">{projectDescription}</p>
                    </div>

                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700">
                      <p>Domínio: <strong>{hasDomain}</strong></p>
                      <p>Hospedagem: <strong>{hasHosting}</strong></p>
                      <p>Emails corporativos: <strong>{needsCorporateEmails}</strong></p>
                      <p>Páginas: <strong>{pagesCount}</strong></p>
                      <p>WhatsApp: <strong>{needsWhatsapp}</strong></p>
                      <p>Pagamentos online: <strong>{needsOnlinePayments}</strong></p>
                      <p>Formulário de contacto: <strong>{needsContactForm}</strong></p>
                      <p>Painel administrativo: <strong>{needsAdminPanel}</strong></p>
                      <p className="sm:col-span-2">
                        Funcionalidades personalizadas: <strong>{needsCustomFeatures}</strong>
                        {customFeaturesDetail.trim() ? ` — ${customFeaturesDetail.trim()}` : ''}
                      </p>
                    </div>

                    <div className="p-5 space-y-1.5 text-xs text-neutral-700">
                      <p className="font-semibold text-neutral-500">Materiais</p>
                      <p>
                        Logótipo: <strong>{hasLogo}</strong> · Textos: <strong>{hasTexts}</strong> ·
                        Imagens: <strong>{hasImages}</strong>
                      </p>
                      {referenceSites.trim() && <p>Referências: {referenceSites.trim()}</p>}
                      {additionalNotes.trim() && <p>Observações: {additionalNotes.trim()}</p>}
                    </div>
                  </div>

                  {/* Aviso de segurança */}
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 leading-relaxed">
                    <ShieldAlert className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                    <p>
                      Por segurança, não inclua palavras-passe, números de Bilhete de Identidade,
                      passaporte ou dados bancários neste formulário. A confirmação de pagamento e o
                      envio seguro de materiais ocorrem apenas após contacto oficial da CJ Criativo.
                    </p>
                  </div>

                  {/* Consentimento obrigatório */}
                  <label className="flex items-start gap-3 text-sm text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-1 accent-[#FF6A00]"
                    />
                    <span>
                      Autorizo a CJ Criativo a utilizar os dados fornecidos exclusivamente para
                      analisar este pedido e preparar a proposta comercial, nos termos da{' '}
                      <Link
                        to="/privacidade"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FF6A00] font-semibold hover:underline"
                      >
                        Política de Privacidade
                      </Link>
                      .
                    </span>
                  </label>
                </div>
              )}

              {/* Mensagens de erro */}
              {(stepError || submitError) && (
                <p
                  role="alert"
                  className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                >
                  {stepError || submitError}
                </p>
              )}

              {/* Navegação entre etapas */}
              <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neutral-300 text-sm font-semibold text-[#0B0B0B] hover:border-[#0B0B0B] disabled:opacity-50 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Etapa anterior</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-[#FF6A00] transition-colors"
                  >
                    <span>Seguinte</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-white text-sm font-semibold disabled:opacity-60 transition-colors"
                  >
                    <span>{submitting ? 'A enviar solicitação...' : 'ENVIAR SOLICITAÇÃO'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
