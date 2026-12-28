import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  collection,
  query,
  where,
  limit,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  LogOut,
  FileText,
  FolderKanban,
  Bell,
  LifeBuoy,
  UserRound,
  LayoutDashboard,
  ShieldCheck,
  ExternalLink,
  Check,
  ArrowRight,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { formatAuthError, useAuth } from '../context/AuthContext';
import { FIELD_LIMITS, isValidEmailFormat, sanitizeText } from '../lib/validation';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { usePageSeo } from '../hooks/usePageSeo';

interface ClientProposalDoc {
  id: string;
  ownerId: string;
  reference: string;
  service: string;
  description: string;
  budget: string;
  attachmentName?: string;
  status: string;
  adminNote: string;
  createdAt?: { toDate?: () => Date };
}

interface ClientProjectDoc {
  id: string;
  ownerId: string;
  title: string;
  category: string;
  status: string;
  progressPercent: number;
  summary: string;
  nextStep: string;
}

interface ClientDocumentDoc {
  id: string;
  title: string;
  docType: string;
  fileUrl: string;
  note: string;
}

interface ClientNotificationDoc {
  id: string;
  title: string;
  message: string;
  read: boolean;
}

interface SupportTicketDoc {
  id: string;
  ownerId: string;
  subject: string;
  message: string;
  status: string;
  adminReply: string;
}

interface ContactMessageAdminDoc {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
}

interface PublicProposalAdminDoc {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  status: string;
}

type PortalTab =
  | 'resumo'
  | 'propostas'
  | 'projetos'
  | 'documentos'
  | 'notificacoes'
  | 'suporte'
  | 'conta'
  | 'gestao';

const STATUS_LABELS: Record<string, string> = {
  recebido: 'Recebido',
  em_analise: 'Em análise',
  proposta_enviada: 'Proposta enviada',
  aprovado: 'Aprovado',
  cancelado: 'Cancelado',
  em_planeamento: 'Em planeamento',
  em_execucao: 'Em execução',
  em_revisao: 'Em revisão',
  concluido: 'Concluído',
  aberto: 'Aberto',
  em_atendimento: 'Em atendimento',
  fechado: 'Fechado',
  novo: 'Novo',
  respondido: 'Respondido',
};

function ClientAuthPanel() {
  const { signInWithGoogle, signInWithEmail, registerWithEmail, resetPassword } = useAuth();
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleGoogle = async () => {
    setError('');
    setInfo('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!isValidEmailFormat(email)) {
      setError('Indique um endereço de e-mail válido.');
      return;
    }

    setBusy(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
      } else if (mode === 'register') {
        if (sanitizeText(name, 120).length < 2) {
          setError('Indique o seu nome completo.');
          setBusy(false);
          return;
        }
        await registerWithEmail(name, email, password, company, phone);
      } else {
        await resetPassword(email);
        setInfo('Enviámos instruções de recuperação para o seu e-mail.');
      }
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white pt-28 md:pt-36 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-sm font-semibold text-[#FF6A00]">Área de Cliente</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#0B0B0B] leading-tight">
            Acompanhe os seus pedidos e projetos em segurança.
          </h1>
          <p className="text-neutral-600 leading-relaxed">
            Aceda ao seu espaço privado para consultar propostas, estado de execução, documentos
            disponibilizados, notificações e histórico de suporte.
          </p>
          <div className="pt-2 space-y-2 text-sm text-neutral-500">
            <p>Acesso protegido por autenticação segura.</p>
            <p>Cada cliente visualiza exclusivamente os seus próprios dados.</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="p-7 sm:p-9 rounded-2xl bg-white border border-neutral-200 space-y-6">
            {/* Botão Google (método principal provisionado) */}
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 disabled:opacity-60 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#ffffff"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#ffffff"
                  fillOpacity="0.8"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#ffffff"
                  fillOpacity="0.7"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#ffffff"
                  fillOpacity="0.9"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Continuar com Google</span>
            </button>
            <p className="text-xs text-neutral-500 text-center -mt-3">
              Permite criar uma nova conta ou iniciar sessão com a sua conta Google.
            </p>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-neutral-200" />
              <span className="shrink-0 mx-4 text-xs text-neutral-500">ou com e-mail</span>
              <div className="flex-grow border-t border-neutral-200" />
            </div>

            {/* Seletores */}
            <div className="flex items-center gap-2 border-b border-neutral-200 pb-3">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setInfo('');
                }}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  mode === 'login' ? 'bg-neutral-100 text-[#0B0B0B]' : 'text-neutral-500 hover:text-[#0B0B0B]'
                }`}
              >
                Iniciar sessão
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                  setInfo('');
                }}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  mode === 'register' ? 'bg-neutral-100 text-[#0B0B0B]' : 'text-neutral-500 hover:text-[#0B0B0B]'
                }`}
              >
                Criar conta
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('reset');
                  setError('');
                  setInfo('');
                }}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  mode === 'reset' ? 'bg-neutral-100 text-[#0B0B0B]' : 'text-neutral-500 hover:text-[#0B0B0B]'
                }`}
              >
                Recuperar acesso
              </button>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
              {mode === 'register' && (
                <>
                  <div className="space-y-1.5">
                    <label htmlFor="auth-name" className="text-sm font-medium text-[#0B0B0B]">
                      Nome completo
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="auth-company" className="text-sm font-medium text-[#0B0B0B]">
                        Empresa (opcional)
                      </label>
                      <input
                        id="auth-company"
                        type="text"
                        maxLength={140}
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="auth-phone" className="text-sm font-medium text-[#0B0B0B]">
                        Telefone (opcional)
                      </label>
                      <input
                        id="auth-phone"
                        type="tel"
                        maxLength={40}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label htmlFor="auth-email" className="text-sm font-medium text-[#0B0B0B]">
                  E-mail
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@empresa.ao"
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                />
              </div>

              {mode !== 'reset' && (
                <div className="space-y-1.5">
                  <label htmlFor="auth-password" className="text-sm font-medium text-[#0B0B0B]">
                    Palavra-passe
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                  />
                </div>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                  {error}
                </p>
              )}
              {info && (
                <p role="status" className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
                  {info}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full px-6 py-3 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] disabled:opacity-60 transition-colors"
              >
                {busy
                  ? 'A processar...'
                  : mode === 'login'
                    ? 'Entrar na Área de Cliente'
                    : mode === 'register'
                      ? 'Criar conta de cliente'
                      : 'Enviar link de recuperação'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ClientAreaPage() {
  usePageSeo({
    title: 'Área de Cliente — CJ Criativo',
    description: 'Painel privado para acompanhamento de pedidos, propostas, projetos e suporte CJ Criativo.',
    path: '/area-cliente',
    noIndex: true,
  });

  const { user, profile, authReady, isAdmin, signOut, updateClientProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<PortalTab>('resumo');

  const [proposals, setProposals] = useState<ClientProposalDoc[]>([]);
  const [projects, setProjects] = useState<ClientProjectDoc[]>([]);
  const [documents, setDocuments] = useState<ClientDocumentDoc[]>([]);
  const [notifications, setNotifications] = useState<ClientNotificationDoc[]>([]);
  const [tickets, setTickets] = useState<SupportTicketDoc[]>([]);
  const [adminMessages, setAdminMessages] = useState<ContactMessageAdminDoc[]>([]);
  const [adminPublicProposals, setAdminPublicProposals] = useState<PublicProposalAdminDoc[]>([]);
  const [adminAllProposals, setAdminAllProposals] = useState<ClientProposalDoc[]>([]);
  const [adminAllTickets, setAdminAllTickets] = useState<SupportTicketDoc[]>([]);

  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  // Formulário de suporte
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSaving, setTicketSaving] = useState(false);
  const [ticketSuccess, setTicketSuccess] = useState('');

  // Perfil
  const [profileName, setProfileName] = useState('');
  const [profileCompany, setProfileCompany] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileSaved, setProfileSaved] = useState('');
  const [profileError, setProfileError] = useState('');
  const [ticketError, setTicketError] = useState('');

  useEffect(() => {
    if (profile) {
      setProfileName(profile.name);
      setProfileCompany(profile.company);
      setProfilePhone(profile.phone);
    }
  }, [profile]);

  const loadClientData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);
    setDataError('');
    try {
      const [propSnap, projSnap, docSnap, notifSnap, tickSnap] = await Promise.all([
        getDocs(query(collection(db, 'proposals'), where('ownerId', '==', user.uid), limit(50))),
        getDocs(query(collection(db, 'client_projects'), where('ownerId', '==', user.uid), limit(50))),
        getDocs(query(collection(db, 'client_documents'), where('ownerId', '==', user.uid), limit(50))),
        getDocs(query(collection(db, 'client_notifications'), where('ownerId', '==', user.uid), limit(50))),
        getDocs(query(collection(db, 'support_tickets'), where('ownerId', '==', user.uid), limit(50))),
      ]);

      setProposals(
        propSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientProposalDoc, 'id'>) }))
      );
      setProjects(
        projSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientProjectDoc, 'id'>) }))
      );
      setDocuments(
        docSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientDocumentDoc, 'id'>) }))
      );
      setNotifications(
        notifSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientNotificationDoc, 'id'>) }))
      );
      setTickets(
        tickSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SupportTicketDoc, 'id'>) }))
      );

      if (isAdmin) {
        const [msgSnap, pubPropSnap, allPropSnap, allTickSnap] = await Promise.all([
          getDocs(query(collection(db, 'contact_messages'), limit(50))),
          getDocs(query(collection(db, 'public_proposals'), limit(50))),
          getDocs(query(collection(db, 'proposals'), limit(50))),
          getDocs(query(collection(db, 'support_tickets'), limit(50))),
        ]);
        setAdminMessages(
          msgSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactMessageAdminDoc, 'id'>) }))
        );
        setAdminPublicProposals(
          pubPropSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PublicProposalAdminDoc, 'id'>) }))
        );
        setAdminAllProposals(
          allPropSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientProposalDoc, 'id'>) }))
        );
        setAdminAllTickets(
          allTickSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SupportTicketDoc, 'id'>) }))
        );
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'client_portal');
      } catch {
        setDataError('Não foi possível carregar os seus registos neste momento.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (authReady && user) {
      void loadClientData();
    }
  }, [authReady, user, loadClientData]);

  const handleMarkNotificationRead = async (notifId: string) => {
    setDataError('');
    try {
      await updateDoc(doc(db, 'client_notifications', notifId), { read: true });
      setNotifications((prev) => prev.map((n) => (n.id === notifId ? { ...n, read: true } : n)));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `client_notifications/${notifId}`);
      } catch {
        setDataError('Não foi possível marcar a notificação como lida.');
      }
    }
  };

  const handleCancelProposal = async (proposalId: string) => {
    setDataError('');
    try {
      await updateDoc(doc(db, 'proposals', proposalId), {
        status: 'cancelado',
        updatedAt: serverTimestamp(),
      });
      setProposals((prev) =>
        prev.map((p) => (p.id === proposalId ? { ...p, status: 'cancelado' } : p))
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `proposals/${proposalId}`);
      } catch {
        setDataError('Não foi possível cancelar o pedido neste momento.');
      }
    }
  };

  const handleCreateTicket = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setTicketSuccess('');
    setTicketError('');

    const cleanSubject = sanitizeText(ticketSubject, FIELD_LIMITS.ticketSubject.max);
    const cleanMessage = sanitizeText(ticketMessage, FIELD_LIMITS.ticketMessage.max);

    if (cleanSubject.length < FIELD_LIMITS.ticketSubject.min || cleanMessage.length < FIELD_LIMITS.ticketMessage.min) {
      setTicketError('Preencha o assunto e a mensagem do pedido de suporte.');
      return;
    }

    setTicketSaving(true);
    try {
      const ref = await addDoc(collection(db, 'support_tickets'), {
        ownerId: user.uid,
        subject: cleanSubject,
        message: cleanMessage,
        status: 'aberto',
        adminReply: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTickets((prev) => [
        {
          id: ref.id,
          ownerId: user.uid,
          subject: cleanSubject,
          message: cleanMessage,
          status: 'aberto',
          adminReply: '',
        },
        ...prev,
      ]);
      setTicketSubject('');
      setTicketMessage('');
      setTicketSuccess('Pedido de suporte registado com sucesso.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'support_tickets');
      } catch {
        setTicketError('Não foi possível registar o pedido de suporte neste momento.');
      }
    } finally {
      setTicketSaving(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setProfileSaved('');
    setProfileError('');
    try {
      await updateClientProfile({
        name: profileName,
        company: profileCompany,
        phone: profilePhone,
      });
      setProfileSaved('Dados da conta atualizados com sucesso.');
    } catch {
      setProfileError('Não foi possível guardar as alterações da sua conta.');
    }
  };

  const handleAdminProposalStatus = async (proposalId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'proposals', proposalId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setAdminAllProposals((prev) =>
        prev.map((p) => (p.id === proposalId ? { ...p, status } : p))
      );
      setProposals((prev) => prev.map((p) => (p.id === proposalId ? { ...p, status } : p)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `proposals/${proposalId}`);
    }
  };

  if (!authReady) {
    return (
      <div className="bg-white pt-40 pb-32 text-center text-neutral-500">
        A verificar sessão...
      </div>
    );
  }

  if (!user) {
    return <ClientAuthPanel />;
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  const tabs: { id: PortalTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'resumo', label: 'Resumo', icon: LayoutDashboard },
    { id: 'propostas', label: 'Propostas', icon: FileText },
    { id: 'projetos', label: 'Projetos', icon: FolderKanban },
    { id: 'documentos', label: 'Documentos', icon: FileText },
    { id: 'notificacoes', label: `Notificações${unreadCount > 0 ? ` (${unreadCount})` : ''}`, icon: Bell },
    { id: 'suporte', label: 'Suporte', icon: LifeBuoy },
    { id: 'conta', label: 'Conta', icon: UserRound },
    ...(isAdmin ? [{ id: 'gestao' as PortalTab, label: 'Gestão interna', icon: ShieldCheck }] : []),
  ];

  return (
    <div className="bg-neutral-50 min-h-screen pt-24 md:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Topo do painel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-neutral-200 px-6 py-6">
          <div>
            <p className="text-xs font-medium text-[#FF6A00]">Área de Cliente</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B0B0B] mt-1">
              Olá, {profile?.name || user.displayName || 'Cliente'}
            </h1>
            <p className="text-sm text-neutral-500 mt-0.5">{user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/solicitar-proposta"
              className="px-5 py-2.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] transition-colors whitespace-nowrap"
            >
              Nova proposta
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 text-sm font-medium text-neutral-700 hover:text-[#0B0B0B] hover:border-[#0B0B0B] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>

        {/* Navegação de tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0B0B0B] text-white'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {dataError && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {dataError}
          </p>
        )}

        {/* Conteúdo das abas */}
        {loadingData ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center text-neutral-500">
            A carregar os seus dados...
          </div>
        ) : activeTab === 'resumo' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Propostas enviadas</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {proposals.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Projetos em acompanhamento</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {projects.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Documentos disponíveis</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {documents.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Notificações por ler</p>
                <p className="text-3xl font-bold text-[#FF6A00] mt-2 tabular-nums">
                  {unreadCount}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
                <h2 className="text-lg font-bold text-[#0B0B0B]">Últimos pedidos de proposta</h2>
                {proposals.length === 0 ? (
                  <div className="py-6 space-y-3">
                    <p className="text-sm text-neutral-600">
                      Ainda não existem pedidos de proposta registados na sua conta.
                    </p>
                    <Link
                      to="/solicitar-proposta"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00]"
                    >
                      Solicitar primeira proposta
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-neutral-100">
                    {proposals.slice(0, 4).map((p) => (
                      <div key={p.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0B0B0B] truncate">{p.service}</p>
                          <p className="text-xs text-neutral-500 font-mono tabular-nums">
                            {p.reference}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-neutral-600 shrink-0">
                          {STATUS_LABELS[p.status] || p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
                <h2 className="text-lg font-bold text-[#0B0B0B]">Apoio rápido</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Precisa de esclarecer uma etapa, enviar informação adicional ou iniciar um novo
                  projeto? Abra um pedido no separador Suporte ou fale connosco pelo WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('suporte')}
                    className="px-5 py-2.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
                  >
                    Abrir suporte
                  </button>
                  <WhatsAppButton
                    variant="outline"
                    label="WhatsApp"
                    message={`Olá CJ Criativo, sou cliente autenticado (${user.email}) e preciso de apoio.`}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'propostas' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Os meus pedidos e propostas</h2>
              <Link
                to="/solicitar-proposta"
                className="text-sm font-semibold text-[#FF6A00] hover:underline"
              >
                Submeter novo pedido
              </Link>
            </div>
            {proposals.length === 0 ? (
              <p className="text-sm text-neutral-600 py-8">
                Ainda não submeteu pedidos de proposta com esta conta.
              </p>
            ) : (
              <div className="divide-y divide-neutral-200">
                {proposals.map((p) => (
                  <div key={p.id} className="py-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs text-neutral-500 tabular-nums">
                          {p.reference}
                        </span>
                        <h3 className="text-base font-bold text-[#0B0B0B]">{p.service}</h3>
                      </div>
                      <span className="text-xs font-semibold text-[#FF6A00]">
                        {STATUS_LABELS[p.status] || p.status}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed">{p.description}</p>
                    {p.budget && (
                      <p className="text-xs text-neutral-500">Orçamento indicado: {p.budget}</p>
                    )}
                    {p.attachmentName && (
                      <p className="text-xs text-neutral-500">
                        Ficheiro de referência: {p.attachmentName}
                      </p>
                    )}
                    {p.adminNote && (
                      <div className="mt-2 p-3.5 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-700">
                        <span className="font-semibold text-[#0B0B0B]">Nota da CJ Criativo: </span>
                        {p.adminNote}
                      </div>
                    )}
                    {p.status !== 'aprovado' && p.status !== 'cancelado' && (
                      <button
                        type="button"
                        onClick={() => void handleCancelProposal(p.id)}
                        className="text-xs font-medium text-neutral-500 hover:text-red-700 underline pt-1"
                      >
                        Cancelar pedido
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'projetos' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-6">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Projetos em andamento</h2>
            {projects.length === 0 ? (
              <p className="text-sm text-neutral-600 py-8">
                Não existem projetos ativos associados à sua conta neste momento.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-neutral-500">{proj.category}</p>
                        <h3 className="text-lg font-bold text-[#0B0B0B] mt-0.5">{proj.title}</h3>
                      </div>
                      <span className="text-xs font-semibold text-[#FF6A00] shrink-0">
                        {STATUS_LABELS[proj.status] || proj.status}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600">{proj.summary}</p>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-neutral-600">
                        <span>Progresso</span>
                        <span className="font-mono tabular-nums">{proj.progressPercent}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-neutral-200 overflow-hidden">
                        <div
                          className="h-full bg-[#FF6A00] rounded-full transition-all"
                          style={{ width: `${Math.min(100, Math.max(0, proj.progressPercent))}%` }}
                        />
                      </div>
                    </div>
                    {proj.nextStep && (
                      <p className="text-xs text-neutral-600">
                        <strong className="text-[#0B0B0B]">Próximo passo:</strong> {proj.nextStep}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'documentos' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-6">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Documentos e ficheiros</h2>
            {documents.length === 0 ? (
              <p className="text-sm text-neutral-600 py-8">
                Ainda não foram disponibilizados documentos nesta conta.
              </p>
            ) : (
              <div className="divide-y divide-neutral-200">
                {documents.map((docItem) => (
                  <div key={docItem.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B0B0B]">{docItem.title}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {docItem.docType} {docItem.note ? `· ${docItem.note}` : ''}
                      </p>
                    </div>
                    {docItem.fileUrl.startsWith('https://') ? (
                      <a
                        href={docItem.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6A00] hover:underline"
                      >
                        <span>Abrir documento</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-xs text-neutral-400">Ligação indisponível</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'notificacoes' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-6">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Notificações</h2>
            {notifications.length === 0 ? (
              <p className="text-sm text-neutral-600 py-8">Não existem notificações no momento.</p>
            ) : (
              <div className="divide-y divide-neutral-200">
                {notifications.map((n) => (
                  <div key={n.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className={`text-sm ${n.read ? 'text-neutral-700' : 'font-bold text-[#0B0B0B]'}`}>
                        {n.title}
                      </p>
                      <p className="text-sm text-neutral-600 mt-1">{n.message}</p>
                    </div>
                    {!n.read && (
                      <button
                        type="button"
                        onClick={() => void handleMarkNotificationRead(n.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] hover:underline shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Marcar lida
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'suporte' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Novo pedido de suporte</h2>
              <form onSubmit={handleCreateTicket} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="tick-subject" className="text-sm font-medium text-[#0B0B0B]">
                    Assunto
                  </label>
                  <input
                    id="tick-subject"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.ticketSubject.max}
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Resumo do pedido"
                    className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="tick-msg" className="text-sm font-medium text-[#0B0B0B]">
                    Mensagem
                  </label>
                  <textarea
                    id="tick-msg"
                    rows={4}
                    required
                    maxLength={FIELD_LIMITS.ticketMessage.max}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Explique em que podemos ajudar."
                    className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm focus:border-[#0B0B0B] focus:outline-none resize-y"
                  />
                </div>
                {ticketError && (
                  <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                    {ticketError}
                  </p>
                )}
                {ticketSuccess && (
                  <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
                    {ticketSuccess}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={ticketSaving}
                  className="px-6 py-2.5 rounded-lg bg-[#FF6A00] text-white text-sm font-semibold hover:bg-[#E05D00] disabled:opacity-60 transition-colors"
                >
                  {ticketSaving ? 'A registar...' : 'Enviar pedido'}
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Histórico de atendimento</h2>
              {tickets.length === 0 ? (
                <p className="text-sm text-neutral-600 py-6">
                  Ainda não abriu pedidos de suporte nesta conta.
                </p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {tickets.map((t) => (
                    <div key={t.id} className="py-4 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-sm font-bold text-[#0B0B0B]">{t.subject}</h3>
                        <span className="text-xs font-medium text-[#FF6A00]">
                          {STATUS_LABELS[t.status] || t.status}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-600">{t.message}</p>
                      {t.adminReply && (
                        <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-700">
                          <strong className="text-[#0B0B0B]">Resposta: </strong>
                          {t.adminReply}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'conta' ? (
          <div className="max-w-xl bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Dados da conta</h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="prof-name" className="text-sm font-medium text-[#0B0B0B]">
                  Nome
                </label>
                <input
                  id="prof-name"
                  type="text"
                  maxLength={120}
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="prof-company" className="text-sm font-medium text-[#0B0B0B]">
                  Empresa
                </label>
                <input
                  id="prof-company"
                  type="text"
                  maxLength={140}
                  value={profileCompany}
                  onChange={(e) => setProfileCompany(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="prof-phone" className="text-sm font-medium text-[#0B0B0B]">
                  Telefone / WhatsApp
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  maxLength={40}
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              {profileError && (
                <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
                  {profileError}
                </p>
              )}
              {profileSaved && (
                <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
                  {profileSaved}
                </p>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors"
              >
                Guardar alterações
              </button>
            </form>
          </div>
        ) : activeTab === 'gestao' && isAdmin ? (
          <div className="space-y-8">
            <div className="cj-surface-dark-gradient text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#FF6A00]">Painel completo</p>
                <p className="text-sm text-neutral-300">
                  Aceda à Área Administrativa dedicada para gerir clientes, projectos, documentos,
                  notificações e suporte.
                </p>
              </div>
              <Link
                to="/admin"
                className="cj-btn-gradient inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>Abrir Área Administrativa</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Mensagens de contacto ({adminMessages.length})
              </h2>
              {adminMessages.length === 0 ? (
                <p className="text-sm text-neutral-600">Sem mensagens recebidas.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {adminMessages.map((m) => (
                    <div key={m.id} className="py-4 space-y-1.5 text-sm">
                      <p className="font-bold text-[#0B0B0B]">
                        {m.subject} · <span className="font-normal text-neutral-600">{m.name}</span>
                      </p>
                      <p className="text-xs text-neutral-500">
                        {m.email} · {m.phone}
                      </p>
                      <p className="text-neutral-700">{m.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Propostas públicas ({adminPublicProposals.length})
              </h2>
              {adminPublicProposals.length === 0 ? (
                <p className="text-sm text-neutral-600">Sem propostas públicas recebidas.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {adminPublicProposals.map((p) => (
                    <div key={p.id} className="py-4 space-y-1.5 text-sm">
                      <p className="font-bold text-[#0B0B0B]">
                        {p.service} · <span className="font-normal text-neutral-600">{p.name}</span>
                      </p>
                      <p className="text-xs text-neutral-500">
                        {p.email} · {p.phone} {p.company ? `· ${p.company}` : ''}
                      </p>
                      <p className="text-neutral-700">{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Propostas de clientes ({adminAllProposals.length})
              </h2>
              {adminAllProposals.length === 0 ? (
                <p className="text-sm text-neutral-600">Sem propostas de clientes registadas.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {adminAllProposals.map((p) => (
                    <div key={p.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-bold text-[#0B0B0B]">
                          {p.reference} — {p.service}
                        </p>
                        <p className="text-neutral-600 mt-0.5">{p.description}</p>
                      </div>
                      <select
                        value={p.status}
                        onChange={(e) => void handleAdminProposalStatus(p.id, e.target.value)}
                        className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                      >
                        <option value="recebido">Recebido</option>
                        <option value="em_analise">Em análise</option>
                        <option value="proposta_enviada">Proposta enviada</option>
                        <option value="aprovado">Aprovado</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-4">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Pedidos de suporte ({adminAllTickets.length})
              </h2>
              {adminAllTickets.length === 0 ? (
                <p className="text-sm text-neutral-600">Sem pedidos de suporte.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {adminAllTickets.map((t) => (
                    <div key={t.id} className="py-4 space-y-1 text-sm">
                      <p className="font-bold text-[#0B0B0B]">
                        {t.subject} · {STATUS_LABELS[t.status] || t.status}
                      </p>
                      <p className="text-neutral-700">{t.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
