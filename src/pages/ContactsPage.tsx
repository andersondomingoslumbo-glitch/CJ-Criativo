import { FormEvent, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Mail, Clock, Share2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { SITE_CONFIG } from '../lib/siteConfig';
import { FIELD_LIMITS, isValidEmailFormat, sanitizeText } from '../lib/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

export function ContactsPage() {
  usePageSeo({
    title: 'Contactos — CJ Criativo',
    description:
      'Entre em contacto com a CJ Criativo através do nosso formulário ou pelo WhatsApp oficial (+244 945 351 717).',
    path: '/contactos',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Proteção básica contra spam (honeypot)
    if (websiteHoneypot.trim().length > 0) {
      setSubmitted(true);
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
      setError('Indique um endereço de e-mail válido.');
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
      setError('Descreva a sua necessidade com pelo menos 10 caracteres.');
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
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'contact_messages');
      } catch {
        setError(
          'Não foi possível registar a sua mensagem neste momento. Tente novamente ou fale connosco pelo WhatsApp.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-5 mb-14">
          <p className="text-sm font-semibold text-[#FF6A00]">Contactos</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Fale connosco.
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            Envie a sua dúvida ou necessidade através do formulário abaixo, ou inicie uma conversa
            direta pelo nosso WhatsApp oficial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Canais oficiais */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-7 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Atendimento direto</h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Para respostas mais rápidas, utilize o nosso canal oficial de WhatsApp.
              </p>
              <div className="pt-1">
                <WhatsAppButton
                  label={`WhatsApp · ${SITE_CONFIG.whatsapp.display}`}
                  message="Olá CJ Criativo, gostaria de falar com a equipa sobre uma necessidade."
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#0B0B0B]">E-mail institucional</h3>
                  <p className="text-neutral-600 mt-1">{SITE_CONFIG.email.display}</p>
                </div>
              </div>
              <div className="py-5 flex items-start gap-4">
                <Share2 className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#0B0B0B]">Redes sociais oficiais</h3>
                  <p className="text-neutral-600 mt-1">
                    {SITE_CONFIG.socialLinks.length > 0
                      ? 'Siga os nossos perfis oficiais.'
                      : 'As ligações oficiais serão disponibilizadas após atualização institucional.'}
                  </p>
                </div>
              </div>
              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#0B0B0B]">Horário de atendimento</h3>
                  <p className="text-neutral-600 mt-1">
                    A definir conforme calendário operacional 2027. Pedidos recebidos ficam
                    registados para resposta.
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
                      label="Reforçar no WhatsApp"
                      message="Olá CJ Criativo, acabei de enviar uma mensagem através do website."
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div>
                    <h2 className="text-2xl font-bold text-[#0B0B0B]">Envie uma mensagem</h2>
                    <p className="text-sm text-neutral-500 mt-1">
                      Todos os campos são obrigatórios para facilitar o nosso retorno.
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
                        Nome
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
                        E-mail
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
                        Telefone / WhatsApp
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
                        Assunto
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
                      Descrição da necessidade
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={FIELD_LIMITS.message.max}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte-nos brevemente como podemos ajudar."
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 text-sm text-[#0B0B0B] focus:border-[#0B0B0B] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'A enviar mensagem...' : 'Enviar mensagem'}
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
