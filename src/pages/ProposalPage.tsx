import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Paperclip, ArrowRight } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../lib/servicesData';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  FIELD_LIMITS,
  generateProposalReference,
  isValidEmailFormat,
  sanitizeText,
  validateAttachmentFile,
} from '../lib/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

const SERVICE_OPTIONS = [
  ...SERVICE_CATEGORIES.map((c) => c.name),
  ...ALL_SERVICES.map((s) => s.title),
  'Soluções Personalizadas',
];

export function ProposalPage() {
  const [searchParams] = useSearchParams();
  const { user, profile } = useAuth();

  usePageSeo({
    title: 'Solicitar proposta — CJ Criativo',
    description:
      'Descreva a necessidade do seu projeto e solicite uma proposta personalizada à equipa da CJ Criativo.',
    path: '/solicitar-proposta',
  });

  const initialService = searchParams.get('servico') || '';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(initialService) ? initialService : ''
  );
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentError, setAttachmentError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setName((prev) => prev || profile.name);
      setEmail((prev) => prev || profile.email);
      setCompany((prev) => prev || profile.company);
      setPhone((prev) => prev || profile.phone);
    }
  }, [profile]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanName = sanitizeText(name, FIELD_LIMITS.name.max);
    const cleanCompany = sanitizeText(company, FIELD_LIMITS.company.max);
    const cleanEmail = sanitizeText(email, FIELD_LIMITS.email.max);
    const cleanPhone = sanitizeText(phone, FIELD_LIMITS.phone.max);
    const cleanService = sanitizeText(service, FIELD_LIMITS.service.max);
    const cleanBudget = sanitizeText(budget, FIELD_LIMITS.budget.max);
    const cleanDescription = sanitizeText(description, FIELD_LIMITS.proposalDescription.max);
    const cleanAttachment = sanitizeText(attachmentName, FIELD_LIMITS.attachmentName.max);

    if (cleanName.length < FIELD_LIMITS.name.min) {
      setError('Indique o seu nome completo.');
      return;
    }
    if (!isValidEmailFormat(cleanEmail)) {
      setError('Indique um endereço de e-mail válido.');
      return;
    }
    if (cleanPhone.length < FIELD_LIMITS.phone.min) {
      setError('Indique um telefone ou WhatsApp válido.');
      return;
    }
    if (cleanService.length < FIELD_LIMITS.service.min) {
      setError('Selecione o serviço pretendido.');
      return;
    }
    if (cleanDescription.length < FIELD_LIMITS.proposalDescription.min) {
      setError('Descreva o projeto com pelo menos 10 caracteres.');
      return;
    }
    if (attachmentError) {
      setError(attachmentError);
      return;
    }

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
          attachmentName: cleanAttachment,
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
          attachmentName: cleanAttachment,
          status: 'recebido',
          createdAt: serverTimestamp(),
        });
        setConfirmationRef('SUBMETIDO');
      }

      setDescription('');
      setBudget('');
      setAttachmentName('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, user ? 'proposals' : 'public_proposals');
      } catch {
        setError(
          'Não foi possível submeter o pedido de proposta. Verifique a ligação ou contacte-nos diretamente pelo WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <p className="text-sm font-semibold text-[#FF6A00]">Solicitar proposta</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Descreva a sua necessidade.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Analisamos cada pedido de forma individual e preparamos uma proposta clara e ajustada
            aos seus objetivos.
          </p>
          {!user && (
            <p className="text-sm text-neutral-500 pt-1">
              Já tem conta?{' '}
              <Link to="/area-cliente" className="text-[#FF6A00] font-semibold hover:underline">
                Entre na Área de Cliente
              </Link>{' '}
              para acompanhar este pedido diretamente no seu painel.
            </p>
          )}
        </div>

        <div className="p-7 sm:p-10 rounded-2xl bg-white border border-neutral-200">
          {confirmationRef ? (
            <div className="py-10 text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
              <h2 className="text-2xl font-bold text-[#0B0B0B]">
                Pedido de proposta registado
              </h2>
              {confirmationRef !== 'SUBMETIDO' && confirmationRef !== 'CJ-REGISTADO' && (
                <p className="font-mono text-sm font-semibold text-[#0B0B0B] tabular-nums">
                  Referência: {confirmationRef}
                </p>
              )}
              <p className="text-neutral-600 max-w-lg mx-auto leading-relaxed">
                O seu pedido foi encaminhado para a nossa equipa comercial. Entraremos em contacto
                através dos dados indicados após análise inicial.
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
                  <button
                    type="button"
                    onClick={() => setConfirmationRef(null)}
                    className="px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Novo pedido
                  </button>
                )}
                <WhatsAppButton
                  variant="outline"
                  label="Falar no WhatsApp"
                  message={`Olá CJ Criativo, acabei de submeter um pedido de proposta${
                    confirmationRef !== 'SUBMETIDO' ? ` (Ref: ${confirmationRef})` : ''
                  }.`}
                />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Honeypot invisível */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="proposal-hp">Empresa secundária</label>
                <input
                  id="proposal-hp"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="prop-name" className="text-sm font-medium text-[#0B0B0B]">
                    Nome do cliente *
                  </label>
                  <input
                    id="prop-name"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.name.max}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="O seu nome completo"
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prop-company" className="text-sm font-medium text-[#0B0B0B]">
                    Nome da empresa (opcional)
                  </label>
                  <input
                    id="prop-company"
                    type="text"
                    maxLength={FIELD_LIMITS.company.max}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nome da organização"
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="prop-email" className="text-sm font-medium text-[#0B0B0B]">
                    E-mail *
                  </label>
                  <input
                    id="prop-email"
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
                  <label htmlFor="prop-phone" className="text-sm font-medium text-[#0B0B0B]">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    id="prop-phone"
                    type="tel"
                    required
                    maxLength={FIELD_LIMITS.phone.max}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+244 900 000 000"
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="prop-service" className="text-sm font-medium text-[#0B0B0B]">
                    Serviço pretendido *
                  </label>
                  <select
                    id="prop-service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] bg-white focus:border-[#0B0B0B] focus:outline-none transition-colors"
                  >
                    <option value="">Selecione uma solução</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="prop-budget" className="text-sm font-medium text-[#0B0B0B]">
                    Orçamento disponível (opcional)
                  </label>
                  <input
                    id="prop-budget"
                    type="text"
                    maxLength={FIELD_LIMITS.budget.max}
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Ex.: A definir após proposta"
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="prop-description" className="text-sm font-medium text-[#0B0B0B]">
                  Descrição do projeto *
                </label>
                <textarea
                  id="prop-description"
                  rows={5}
                  required
                  maxLength={FIELD_LIMITS.proposalDescription.max}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explique os objetivos, prazos desejados e contexto da solução pretendida."
                  className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="prop-file" className="text-sm font-medium text-[#0B0B0B]">
                  Anexo de referência (opcional)
                </label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed border-neutral-300 bg-neutral-50">
                  <Paperclip className="w-4 h-4 text-neutral-500 shrink-0" />
                  <input
                    id="prop-file"
                    type="file"
                    accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
                    onChange={(e) => {
                      setAttachmentError('');
                      const file = e.target.files?.[0];
                      if (!file) {
                        setAttachmentName('');
                        return;
                      }
                      const check = validateAttachmentFile(file);
                      if (!check.valid) {
                        setAttachmentName('');
                        setAttachmentError(check.error || 'Ficheiro inválido.');
                        e.target.value = '';
                        return;
                      }
                      setAttachmentName(check.safeName || '');
                    }}
                    className="text-xs text-neutral-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#0B0B0B] file:text-white hover:file:bg-neutral-800"
                  />
                </div>
                {attachmentError ? (
                  <p role="alert" className="text-xs text-red-700">
                    {attachmentError}
                  </p>
                ) : (
                  <p className="text-xs text-neutral-500">
                    Formatos aceites: PDF, Office, TXT, PNG, JPG ou WebP (máx. 10 MB). Apenas o nome
                    validado é registado como referência; o envio direto do ficheiro é realizado
                    posteriormente através da Área de Cliente ou WhatsApp.
                  </p>
                )}
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] disabled:opacity-60 transition-colors"
                >
                  {submitting ? 'A enviar pedido...' : 'Enviar pedido de proposta'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
