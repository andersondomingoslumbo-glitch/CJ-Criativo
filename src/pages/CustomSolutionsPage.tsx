import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Paperclip, Mail } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { SERVICE_CATEGORIES } from '../lib/servicesData';
import { SITE_CONFIG } from '../lib/siteConfig';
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

const RELATED_AREAS = [
  ...SERVICE_CATEGORIES.map((c) => c.name),
  'Outra necessidade / Combinação de áreas',
];

const CONTACT_PREFERENCES = ['WhatsApp', 'Email', 'Chamada telefónica'] as const;

export function CustomSolutionsPage() {
  const { user, profile } = useAuth();

  usePageSeo({
    title: 'Soluções Personalizadas — CJ Criativo',
    description:
      'Tem uma necessidade diferente? Apresente o seu pedido específico à CJ Criativo para analisarmos possibilidades e apresentarmos uma solução adequada.',
    path: '/solucoes-personalizadas',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentError, setAttachmentError] = useState('');
  const [contactPreference, setContactPreference] = useState<string>('WhatsApp');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setName((prev) => prev || profile.name);
      setEmail((prev) => prev || profile.email);
      setPhone((prev) => prev || profile.phone);
    }
  }, [profile]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanName = sanitizeText(name, FIELD_LIMITS.name.max);
    const cleanEmail = sanitizeText(email, FIELD_LIMITS.email.max);
    const cleanPhone = sanitizeText(phone, FIELD_LIMITS.phone.max);
    const cleanArea = sanitizeText(area || 'Soluções Personalizadas', FIELD_LIMITS.service.max);
    const rawDesc = sanitizeText(description, 3600);

    if (cleanName.length < FIELD_LIMITS.name.min) {
      setError('Indique o seu nome completo.');
      return;
    }
    if (!isValidEmailFormat(cleanEmail)) {
      setError('Indique um endereço de email válido.');
      return;
    }
    if (cleanPhone.length < FIELD_LIMITS.phone.min) {
      setError('Indique um telefone ou WhatsApp válido.');
      return;
    }
    if (!area) {
      setError('Seleccione a área mais relacionada com o seu pedido.');
      return;
    }
    if (rawDesc.length < FIELD_LIMITS.proposalDescription.min) {
      setError('Descreva a sua necessidade com pelo menos 10 caracteres.');
      return;
    }
    if (!consent) {
      setError('Confirme o consentimento para tratamento dos dados submetidos.');
      return;
    }
    if (attachmentError) {
      setError(attachmentError);
      return;
    }

    const fullDescription = sanitizeText(
      `[Soluções Personalizadas · Área: ${cleanArea} · Preferência de contacto: ${contactPreference} · Consentimento de dados: Confirmado]\n\n${rawDesc}`,
      FIELD_LIMITS.proposalDescription.max
    );

    setSubmitting(true);
    try {
      if (user) {
        const reference = generateProposalReference();
        await addDoc(collection(db, 'proposals'), {
          ownerId: user.uid,
          reference,
          name: cleanName,
          company: sanitizeText(profile?.company || '', FIELD_LIMITS.company.max),
          email: cleanEmail,
          phone: cleanPhone,
          service: 'Soluções Personalizadas',
          budget: 'Sob consulta',
          description: fullDescription,
          attachmentName: sanitizeText(attachmentName, FIELD_LIMITS.attachmentName.max),
          status: 'recebido',
          adminNote: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setConfirmationRef(reference);
      } else {
        await addDoc(collection(db, 'public_proposals'), {
          name: cleanName,
          company: '',
          email: cleanEmail,
          phone: cleanPhone,
          service: 'Soluções Personalizadas',
          budget: 'Sob consulta',
          description: fullDescription,
          attachmentName: sanitizeText(attachmentName, FIELD_LIMITS.attachmentName.max),
          status: 'recebido',
          createdAt: serverTimestamp(),
        });
        setConfirmationRef('SUBMETIDO');
      }

      setDescription('');
      setAttachmentName('');
      setConsent(false);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, user ? 'proposals' : 'public_proposals');
      } catch {
        setError(
          'Não foi possível registar o seu pedido neste momento. Verifique a ligação ou fale connosco directamente pelo WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Coluna institucional */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-semibold text-[#FF6A00]">Soluções Personalizadas</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
              Tem uma necessidade diferente? Vamos encontrar uma solução.
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Nem todas as necessidades cabem num catálogo. Na CJ Criativo, analisamos pedidos
              específicos para identificar possibilidades de execução, apresentar alternativas e
              propor soluções adequadas.
            </p>
            <div className="pt-4 border-t border-neutral-200 space-y-4">
              <p className="text-sm font-semibold text-[#0B0B0B]">Outros canais directos</p>
              <div className="flex flex-wrap gap-3">
                <WhatsAppButton
                  label="Falar pelo WhatsApp"
                  message="Olá CJ Criativo, tenho uma necessidade específica que não está no catálogo e gostaria de conversar."
                />
                <a
                  href={`mailto:${SITE_CONFIG.email.address}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neutral-300 text-[#0B0B0B] text-sm font-semibold hover:border-[#0B0B0B] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{SITE_CONFIG.email.display}</span>
                </a>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed pt-1">
                Não inclua palavras-passe, PINs, números de BI, passaporte ou dados bancários no
                formulário.
              </p>
            </div>
          </div>

          {/* Formulário */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-2xl bg-white border border-neutral-200">
              {confirmationRef ? (
                <div className="py-10 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                  <h2 className="text-2xl font-bold text-[#0B0B0B]">Pedido recebido</h2>
                  {confirmationRef !== 'SUBMETIDO' && (
                    <p className="font-mono text-sm font-semibold text-[#0B0B0B] tabular-nums">
                      Referência: {confirmationRef}
                    </p>
                  )}
                  <p className="text-neutral-600 max-w-md mx-auto leading-relaxed">
                    O seu pedido foi registado com sucesso. A equipa CJ Criativo irá analisar os
                    detalhes e responder através da preferência de contacto escolhida.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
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
                        Enviar outro pedido
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="cs-hp">Website</label>
                    <input
                      id="cs-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="cs-name" className="text-sm font-medium text-[#0B0B0B]">
                        Nome completo *
                      </label>
                      <input
                        id="cs-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name.max}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="O seu nome completo"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cs-email" className="text-sm font-medium text-[#0B0B0B]">
                        Email *
                      </label>
                      <input
                        id="cs-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email.max}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@exemplo.ao"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="cs-phone" className="text-sm font-medium text-[#0B0B0B]">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        id="cs-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone.max}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+244 900 000 000"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cs-area" className="text-sm font-medium text-[#0B0B0B]">
                        Área relacionada *
                      </label>
                      <select
                        id="cs-area"
                        required
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm bg-white focus:border-[#0B0B0B] focus:outline-none"
                      >
                        <option value="">Seleccione uma área</option>
                        {RELATED_AREAS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cs-description" className="text-sm font-medium text-[#0B0B0B]">
                      Descrição detalhada *
                    </label>
                    <textarea
                      id="cs-description"
                      rows={5}
                      required
                      maxLength={3600}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Explique o que precisa, o contexto do pedido e eventuais objectivos."
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none resize-y"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cs-file" className="text-sm font-medium text-[#0B0B0B]">
                      Anexo opcional (referência)
                    </label>
                    <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed border-neutral-300 bg-neutral-50">
                      <Paperclip className="w-4 h-4 text-neutral-500 shrink-0" />
                      <input
                        id="cs-file"
                        type="file"
                        accept={ALLOWED_ATTACHMENT_EXTENSIONS.join(',')}
                        onChange={handleFileChange}
                        className="text-xs text-neutral-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#0B0B0B] file:text-white hover:file:bg-neutral-800"
                      />
                    </div>
                    {attachmentError ? (
                      <p role="alert" className="text-xs text-red-700">
                        {attachmentError}
                      </p>
                    ) : (
                      <p className="text-xs text-neutral-500">
                        Formatos aceites: PDF, Office, TXT, PNG, JPG ou WebP (máx. 10 MB). Apenas o
                        nome validado é registado como referência; o envio do ficheiro é combinado
                        após o contacto inicial.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <span className="block text-sm font-medium text-[#0B0B0B]">
                      Preferência de contacto
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {CONTACT_PREFERENCES.map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setContactPreference(pref)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                            contactPreference === pref
                              ? 'bg-[#0B0B0B] text-white border-[#0B0B0B]'
                              : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#0B0B0B]'
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex items-start gap-3 text-sm text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#FF6A00]"
                    />
                    <span>
                      Autorizo o tratamento dos dados submetidos apenas para análise e resposta a
                      este pedido, conforme a{' '}
                      <Link to="/privacidade" className="text-[#FF6A00] font-semibold hover:underline">
                        Política de Privacidade
                      </Link>
                      . *
                    </span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cj-btn-gradient w-full sm:w-auto px-8 py-3.5 rounded-lg text-white text-sm font-semibold disabled:opacity-60"
                  >
                    {submitting ? 'A enviar pedido...' : 'Enviar pedido para análise'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
