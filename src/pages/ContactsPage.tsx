import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CalendarCheck, CheckCircle2, Clock, ExternalLink, Globe, Mail, MapPin } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SITE_CONFIG } from '../lib/siteConfig';
import { FIELD_LIMITS, isValidEmailFormat, sanitizeText } from '../lib/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { FacebookIcon, YouTubeIcon } from '../components/SocialIcons';
import { usePageSeo } from '../hooks/usePageSeo';

export function ContactsPage() {
  usePageSeo({
    title: 'Contactos — CJ Criativo',
    description:
      'Contacte a CJ Criativo em Luanda, Angola através do WhatsApp (+244 945 351 717), email cjcriativo4@gmail.com, Facebook, YouTube ou formulário de contacto.',
    path: '/contactos',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (websiteHoneypot.trim().length > 0) {
      return;
    }

    const cleanName = sanitizeText(name, FIELD_LIMITS.name.max);
    const cleanEmail = sanitizeText(email, FIELD_LIMITS.email.max);
    const cleanPhone = sanitizeText(phone, FIELD_LIMITS.phone.max);
    const cleanSubject = sanitizeText(subject, FIELD_LIMITS.subject.max);
    const cleanMessage = sanitizeText(message, FIELD_LIMITS.message.max);

    if (cleanName.length < FIELD_LIMITS.name.min) {
      setError('Indique o seu nome completo.');
      return;
    }
    if (!isValidEmailFormat(cleanEmail)) {
      setError('Indique um endereço de email válido.');
      return;
    }
    if (cleanPhone.length < FIELD_LIMITS.phone.min) {
      setError('Indique um número de telefone ou WhatsApp válido.');
      return;
    }
    if (cleanSubject.length < FIELD_LIMITS.subject.min) {
      setError('Indique o assunto do seu contacto.');
      return;
    }
    if (cleanMessage.length < FIELD_LIMITS.message.min) {
      setError('Escreva a sua mensagem com pelo menos 10 caracteres.');
      return;
    }
    if (!consent) {
      setError('Confirme o consentimento para tratamento dos dados antes de enviar.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'contact_messages'), {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        subject: cleanSubject,
        message: cleanMessage,
        status: 'novo',
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setConsent(false);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'contact_messages');
      } catch {
        setError(
          'Não foi possível enviar a sua mensagem neste momento. Verifique a ligação ou fale connosco directamente pelo WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Cabeçalho */}
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Contactos</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Fale connosco.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            {SITE_CONFIG.attendanceNote}
          </p>
        </div>

        {/* Canais e Formulário */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Canais oficiais */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-7 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-5">
              <div className="space-y-1.5">
                <h2 className="text-xl font-bold text-[#0B0B0B]">Atendimento directo</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  WhatsApp oficial <span className="tabular-nums font-medium text-[#0B0B0B]">{SITE_CONFIG.whatsapp.display}</span>{' '}
                  ou email <span className="font-medium text-[#0B0B0B]">{SITE_CONFIG.email.display}</span>.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-1">
                <WhatsAppButton
                  label="Falar pelo WhatsApp"
                  message="Olá CJ Criativo, gostaria de falar com a equipa sobre uma necessidade."
                  className="w-full"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email.address}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-white border border-neutral-300 text-[#0B0B0B] text-sm font-semibold hover:border-[#0B0B0B] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#0B0B0B]" />
                  <span>Enviar email</span>
                </a>
              </div>
            </div>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
              <div className="py-5 space-y-3">
                <h3 className="font-semibold text-[#0B0B0B]">Redes sociais oficiais</h3>
                <div className="flex flex-col gap-2.5">
                  {SITE_CONFIG.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-3 py-1.5 text-neutral-700 hover:text-[#FF6A00] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5 font-medium">
                        {social.name === 'Facebook' ? (
                          <FacebookIcon className="w-4 h-4 text-[#0B0B0B]" />
                        ) : (
                          <YouTubeIcon className="w-4 h-4 text-[#0B0B0B]" />
                        )}
                        <span>{social.name}</span>
                        <span className="text-neutral-400 font-normal">· {social.handle}</span>
                      </span>
                      <ExternalLink className="w-4 h-4 text-neutral-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                <div className="w-full">
                  <h3 className="font-semibold text-[#0B0B0B]">Horário de atendimento</h3>
                  <p className="text-xs text-neutral-500 mt-0.5 mb-3">Hora local de Angola</p>
                  <dl className="space-y-1.5">
                    {SITE_CONFIG.openingHours.map((entry) => (
                      <div
                        key={entry.day}
                        className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <dt className="text-neutral-600">{entry.day}</dt>
                        <dd
                          className={`font-medium tabular-nums ${
                            entry.hours === 'Encerrado' ? 'text-neutral-400' : 'text-[#0B0B0B]'
                          }`}
                        >
                          {entry.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
                    O horário refere-se apenas ao atendimento e resposta a contactos, não ao prazo
                    de execução de cada serviço.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-2xl bg-white border border-neutral-200">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                  <h2 className="text-2xl font-bold text-[#0B0B0B]">Mensagem enviada</h2>
                  <p className="text-neutral-600 max-w-md mx-auto leading-relaxed">
                    A sua mensagem foi registada com sucesso na nossa plataforma. A equipa CJ
                    Criativo analisará o seu contacto e responderá assim que possível.
                  </p>
                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                    >
                      Enviar nova mensagem
                    </button>
                    <WhatsAppButton
                      variant="outline"
                      label="Falar pelo WhatsApp"
                      message="Olá CJ Criativo, acabei de enviar uma mensagem através do website."
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Envie uma mensagem</h2>
                    <p className="text-sm text-neutral-500 mt-1">
                      Preencha todos os campos para facilitar o nosso retorno.
                    </p>
                  </div>

                  {/* Honeypot invisível */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteHoneypot}
                      onChange={(e) => setWebsiteHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-medium text-[#0B0B0B]">
                        Nome completo *
                      </label>
                      <input
                        id="contact-name"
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
                      <label htmlFor="contact-email" className="text-sm font-medium text-[#0B0B0B]">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email.max}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@empresa.ao"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-sm font-medium text-[#0B0B0B]">
                        Número de telefone/WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        maxLength={FIELD_LIMITS.phone.max}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+244 900 000 000"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-subject" className="text-sm font-medium text-[#0B0B0B]">
                        Assunto *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.subject.max}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Motivo do contacto"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-sm font-medium text-[#0B0B0B]">
                      Mensagem *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={FIELD_LIMITS.message.max}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Descreva a sua necessidade."
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-sm text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#FF6A00] shrink-0"
                    />
                    <span>
                      Autorizo o tratamento dos dados submetidos apenas para resposta a este
                      contacto, conforme a{' '}
                      <Link
                        to="/privacidade"
                        className="text-[#FF6A00] font-semibold hover:underline"
                      >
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

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="cj-btn-gradient w-full sm:w-auto px-8 py-3.5 rounded-lg text-white text-sm font-semibold disabled:opacity-60"
                    >
                      {submitting ? 'A enviar mensagem...' : 'Enviar mensagem'}
                    </button>
                    <WhatsAppButton
                      variant="outline"
                      label="Falar pelo WhatsApp"
                      message="Olá CJ Criativo, prefiro iniciar o contacto através do WhatsApp."
                      className="w-full sm:w-auto"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Secção Localização e Atendimento (sem endereço físico ou coordenadas) */}
        <section
          aria-labelledby="localizacao-atendimento-titulo"
          className="cj-surface-dark-gradient text-white rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#FF6A00]">Localização e atendimento</p>
              <h2
                id="localizacao-atendimento-titulo"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                {SITE_CONFIG.location.display}
              </h2>
            </div>
            <p className="text-base text-neutral-300 leading-relaxed max-w-2xl">
              {SITE_CONFIG.location.note} {SITE_CONFIG.location.officeDisclaimer}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2 border-t border-neutral-800 pt-4">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <Globe className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span>Atendimento digital</span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Contacto rápido por WhatsApp, email e acompanhamento através da Área de Cliente.
                </p>
              </div>
              <div className="space-y-2 border-t border-neutral-800 pt-4">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <CalendarCheck className="w-4 h-4 text-[#FF6A00] shrink-0" />
                  <span>Reuniões presenciais</span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Disponibilizadas exclusivamente mediante agendamento prévio na região de Luanda.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] flex flex-col items-center justify-center p-10 text-center border-t lg:border-t-0 lg:border-l border-neutral-800/80">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,106,0,0.22),transparent_65%)] pointer-events-none"
            />
            <div className="relative space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center mx-auto">
                <MapPin className="w-8 h-8 text-[#FF6A00]" />
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-white">{SITE_CONFIG.location.city}</p>
                <p className="text-sm font-medium text-neutral-300">
                  {SITE_CONFIG.location.country}
                </p>
              </div>
              <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                Área geográfica geral de referência. Sem morada comercial ou atendimento presencial
                sem agendamento.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
