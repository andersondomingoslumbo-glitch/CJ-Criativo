import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Bell,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { formatAuthError, useAuth } from '../context/AuthContext';
import { sanitizeText } from '../lib/validation';
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../lib/servicesData';
import { DEMO_PROJECTS } from '../lib/projectsData';
import { usePageSeo } from '../hooks/usePageSeo';

interface AdminUserDoc {
  id: string;
  uid: string;
  name: string;
  email: string;
  company: string;
  phone: string;
}

interface AdminContactDoc {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
}

interface AdminPublicProposalDoc {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  attachmentName: string;
  status: string;
}

interface AdminClientProposalDoc {
  id: string;
  ownerId: string;
  reference: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  attachmentName: string;
  status: string;
  adminNote: string;
}

interface AdminProjectDoc {
  id: string;
  ownerId: string;
  title: string;
  category: string;
  status: string;
  progressPercent: number;
  summary: string;
  nextStep: string;
}

interface AdminDocumentDoc {
  id: string;
  ownerId: string;
  title: string;
  docType: string;
  fileUrl: string;
  note: string;
}

interface AdminNotificationDoc {
  id: string;
  ownerId: string;
  title: string;
  message: string;
  read: boolean;
}

interface AdminTicketDoc {
  id: string;
  ownerId: string;
  subject: string;
  message: string;
  status: string;
  adminReply: string;
}

type AdminTab =
  | 'painel'
  | 'clientes'
  | 'contactos'
  | 'propostas'
  | 'projectos'
  | 'documentos'
  | 'notificacoes'
  | 'suporte'
  | 'conteudos';

const STATUS_LABELS: Record<string, string> = {
  novo: 'Novo',
  em_analise: 'Em análise',
  respondido: 'Respondido',
  recebido: 'Recebido',
  proposta_enviada: 'Proposta enviada',
  aprovado: 'Aprovado',
  cancelado: 'Cancelado',
  concluido: 'Concluído',
  em_planeamento: 'Em planeamento',
  em_execucao: 'Em execução',
  em_revisao: 'Em revisão',
  aberto: 'Aberto',
  em_atendimento: 'Em atendimento',
  fechado: 'Fechado',
};

function AdminAuthView({
  deniedEmail,
  onSignOut,
}: {
  deniedEmail?: string | null;
  onSignOut?: () => Promise<void>;
}) {
  const { signInWithGoogle, signInWithEmail } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Indique o email e a palavra-passe do proprietário.');
      return;
    }
    setBusy(true);
    try {
      await signInWithEmail(email, password);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="cj-surface-dark-gradient min-h-screen text-white pt-28 md:pt-36 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg mx-auto space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar ao website</span>
        </Link>

        <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-7 sm:p-9 space-y-6">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF6A00]/15 border border-[#FF6A00]/40 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#FF6A00]" />
            </div>
            <p className="text-xs font-semibold text-[#FF6A00]">Acesso Restrito</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Área Administrativa
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Espaço exclusivo do proprietário autorizado da CJ Criativo. Não existe registo público
              de administradores nem acesso para contas de cliente.
            </p>
          </div>

          {deniedEmail ? (
            <div className="space-y-5 pt-2">
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-950/60 border border-red-800/80 text-sm text-red-100 space-y-2"
              >
                <div className="flex items-center gap-2 font-semibold text-red-200">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Acesso não autorizado</span>
                </div>
                <p className="text-red-200/90 leading-relaxed">
                  A sessão iniciada (<span className="font-medium break-all">{deniedEmail}</span>)
                  não corresponde à conta verificada do proprietário. As permissões são validadas
                  nas regras de segurança do servidor.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/area-cliente"
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white text-[#0B0B0B] text-sm font-semibold hover:bg-neutral-200 transition-colors"
                >
                  Ir para Área de Cliente
                </Link>
                {onSignOut && (
                  <button
                    type="button"
                    onClick={() => void onSignOut()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-neutral-700 text-neutral-200 text-sm font-medium hover:border-white hover:text-white transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Terminar sessão</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <button
                type="button"
                onClick={handleGoogle}
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-lg bg-white text-[#0B0B0B] text-sm font-semibold hover:bg-neutral-200 disabled:opacity-60 transition-colors"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#0B0B0B"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#0B0B0B"
                    fillOpacity="0.8"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#0B0B0B"
                    fillOpacity="0.65"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#0B0B0B"
                    fillOpacity="0.9"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Entrar com conta Google autorizada</span>
              </button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-neutral-800" />
                <span className="shrink-0 mx-4 text-xs text-neutral-500">ou com credenciais</span>
                <div className="flex-grow border-t border-neutral-800" />
              </div>

              <form onSubmit={handleEmailLogin} className="space-y-4" noValidate>
                <div className="space-y-1.5">
                  <label htmlFor="admin-email" className="text-xs font-medium text-neutral-300">
                    Email do proprietário
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email autorizado"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-neutral-700 text-sm text-white placeholder:text-neutral-600 focus:border-[#FF6A00] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-password" className="text-xs font-medium text-neutral-300">
                    Palavra-passe
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Palavra-passe da conta"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-neutral-700 text-sm text-white placeholder:text-neutral-600 focus:border-[#FF6A00] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm text-red-200 bg-red-950/60 border border-red-800/80 rounded-lg px-4 py-3"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="cj-btn-gradient w-full px-6 py-3 rounded-lg text-white text-sm font-semibold disabled:opacity-60"
                >
                  {busy ? 'A autenticar...' : 'Iniciar sessão administrativa'}
                </button>
              </form>

              <p className="text-xs text-neutral-500 text-center leading-relaxed pt-1">
                É cliente da CJ Criativo?{' '}
                <Link to="/area-cliente" className="text-[#FF6A00] hover:underline font-medium">
                  Aceda à Área de Cliente
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AdminPage() {
  usePageSeo({
    title: 'Área Administrativa — CJ Criativo',
    description: 'Acesso restrito ao proprietário autorizado da CJ Criativo.',
    path: '/admin',
    noIndex: true,
  });

  const { user, authReady, isAdmin, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('painel');

  const [usersList, setUsersList] = useState<AdminUserDoc[]>([]);
  const [messages, setMessages] = useState<AdminContactDoc[]>([]);
  const [publicProposals, setPublicProposals] = useState<AdminPublicProposalDoc[]>([]);
  const [clientProposals, setClientProposals] = useState<AdminClientProposalDoc[]>([]);
  const [projects, setProjects] = useState<AdminProjectDoc[]>([]);
  const [documents, setDocuments] = useState<AdminDocumentDoc[]>([]);
  const [notifications, setNotifications] = useState<AdminNotificationDoc[]>([]);
  const [tickets, setTickets] = useState<AdminTicketDoc[]>([]);

  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [actionFeedback, setActionFeedback] = useState('');
  const [actionError, setActionError] = useState('');

  // Rascunhos de notas/respostas
  const [proposalNotes, setProposalNotes] = useState<Record<string, string>>({});
  const [ticketReplies, setTicketReplies] = useState<Record<string, string>>({});

  // Criar projecto
  const [projOwnerId, setProjOwnerId] = useState('');
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState(SERVICE_CATEGORIES[0].name);
  const [projStatus, setProjStatus] = useState('em_planeamento');
  const [projProgress, setProjProgress] = useState(0);
  const [projSummary, setProjSummary] = useState('');
  const [projNextStep, setProjNextStep] = useState('');

  // Publicar documento (ligação HTTPS)
  const [docOwnerId, setDocOwnerId] = useState('');
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState<'proposta' | 'contrato' | 'entregavel' | 'guia'>('proposta');
  const [docUrl, setDocUrl] = useState('');
  const [docNote, setDocNote] = useState('');

  // Enviar notificação
  const [notifOwnerId, setNotifOwnerId] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');

  const loadAdminData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setLoadError('');
    try {
      const [
        usersSnap,
        msgSnap,
        pubSnap,
        propSnap,
        projSnap,
        docSnap,
        notifSnap,
        tickSnap,
      ] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(100))),
        getDocs(query(collection(db, 'contact_messages'), limit(100))),
        getDocs(query(collection(db, 'public_proposals'), limit(100))),
        getDocs(query(collection(db, 'proposals'), limit(100))),
        getDocs(query(collection(db, 'client_projects'), limit(100))),
        getDocs(query(collection(db, 'client_documents'), limit(100))),
        getDocs(query(collection(db, 'client_notifications'), limit(100))),
        getDocs(query(collection(db, 'support_tickets'), limit(100))),
      ]);

      const mapDocs = <T extends { id: string }>(
        docs: { id: string; data: () => unknown }[]
      ): T[] =>
        docs.map((d) => ({ ...(d.data() as Omit<T, 'id'>), id: d.id } as T));

      const loadedUsers = mapDocs<AdminUserDoc>(usersSnap.docs);
      const loadedProposals = mapDocs<AdminClientProposalDoc>(propSnap.docs);
      const loadedTickets = mapDocs<AdminTicketDoc>(tickSnap.docs);

      setUsersList(loadedUsers);
      setMessages(mapDocs<AdminContactDoc>(msgSnap.docs));
      setPublicProposals(mapDocs<AdminPublicProposalDoc>(pubSnap.docs));
      setClientProposals(loadedProposals);
      setProjects(mapDocs<AdminProjectDoc>(projSnap.docs));
      setDocuments(mapDocs<AdminDocumentDoc>(docSnap.docs));
      setNotifications(mapDocs<AdminNotificationDoc>(notifSnap.docs));
      setTickets(loadedTickets);

      setProposalNotes(
        Object.fromEntries(loadedProposals.map((p) => [p.id, p.adminNote || '']))
      );
      setTicketReplies(
        Object.fromEntries(loadedTickets.map((t) => [t.id, t.adminReply || '']))
      );
      if (loadedUsers.length > 0) {
        setProjOwnerId((prev) => prev || loadedUsers[0].uid);
        setDocOwnerId((prev) => prev || loadedUsers[0].uid);
        setNotifOwnerId((prev) => prev || loadedUsers[0].uid);
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'admin_console');
      } catch {
        setLoadError(
          'Não foi possível carregar os registos administrativos. Confirme que a sessão pertence à conta verificada do proprietário.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  const showFeedback = (msg: string) => {
    setActionError('');
    setActionFeedback(msg);
  };

  const showError = (msg: string) => {
    setActionFeedback('');
    setActionError(msg);
  };

  const updateContactStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'contact_messages', id), { status });
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      showFeedback('Estado da mensagem actualizado.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `contact_messages/${id}`);
      } catch {
        showError('Não foi possível actualizar o estado da mensagem.');
      }
    }
  };

  const updatePublicProposalStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, 'public_proposals', id), { status });
      setPublicProposals((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
      showFeedback('Estado da proposta pública actualizado.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `public_proposals/${id}`);
      } catch {
        showError('Não foi possível actualizar o estado da proposta pública.');
      }
    }
  };

  const updateClientProposal = async (id: string, status: string) => {
    const adminNote = sanitizeText(proposalNotes[id] ?? '', 2000);
    try {
      await updateDoc(doc(db, 'proposals', id), {
        status,
        adminNote,
        updatedAt: serverTimestamp(),
      });
      setClientProposals((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status, adminNote } : p))
      );
      showFeedback('Proposta do cliente actualizada.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `proposals/${id}`);
      } catch {
        showError('Não foi possível actualizar a proposta do cliente.');
      }
    }
  };

  const updateTicket = async (id: string, status: string) => {
    const adminReply = sanitizeText(ticketReplies[id] ?? '', 2000);
    try {
      await updateDoc(doc(db, 'support_tickets', id), {
        status,
        adminReply,
        updatedAt: serverTimestamp(),
      });
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status, adminReply } : t))
      );
      showFeedback('Pedido de suporte actualizado.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `support_tickets/${id}`);
      } catch {
        showError('Não foi possível actualizar o pedido de suporte.');
      }
    }
  };

  const handleCreateProject = async (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = sanitizeText(projTitle, 160);
    const cleanCategory = sanitizeText(projCategory, 100);
    const cleanSummary = sanitizeText(projSummary, 1000);
    const cleanNext = sanitizeText(projNextStep, 300);
    const clampedProgress = Math.min(100, Math.max(0, Number(projProgress) || 0));

    if (!projOwnerId || cleanTitle.length < 2 || cleanCategory.length < 2) {
      showError('Seleccione o cliente e indique o título e categoria do projecto.');
      return;
    }

    try {
      const ref = await addDoc(collection(db, 'client_projects'), {
        ownerId: projOwnerId,
        title: cleanTitle,
        category: cleanCategory,
        status: projStatus,
        progressPercent: clampedProgress,
        summary: cleanSummary,
        nextStep: cleanNext,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setProjects((prev) => [
        {
          id: ref.id,
          ownerId: projOwnerId,
          title: cleanTitle,
          category: cleanCategory,
          status: projStatus,
          progressPercent: clampedProgress,
          summary: cleanSummary,
          nextStep: cleanNext,
        },
        ...prev,
      ]);
      setProjTitle('');
      setProjSummary('');
      setProjNextStep('');
      setProjProgress(0);
      showFeedback('Projecto criado e associado ao cliente.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'client_projects');
      } catch {
        showError('Não foi possível criar o projecto.');
      }
    }
  };

  const handleUpdateProjectProgress = async (proj: AdminProjectDoc, status: string, progress: number) => {
    const clamped = Math.min(100, Math.max(0, Number(progress) || 0));
    try {
      await updateDoc(doc(db, 'client_projects', proj.id), {
        status,
        progressPercent: clamped,
        updatedAt: serverTimestamp(),
      });
      setProjects((prev) =>
        prev.map((p) => (p.id === proj.id ? { ...p, status, progressPercent: clamped } : p))
      );
      showFeedback('Estado do projecto actualizado.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `client_projects/${proj.id}`);
      } catch {
        showError('Não foi possível actualizar o projecto.');
      }
    }
  };

  const handleCreateDocument = async (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = sanitizeText(docTitle, 160);
    const cleanUrl = sanitizeText(docUrl, 600);
    const cleanNote = sanitizeText(docNote, 400);

    if (!docOwnerId || cleanTitle.length < 2) {
      showError('Seleccione o cliente e indique o título do documento.');
      return;
    }
    if (!cleanUrl.startsWith('https://')) {
      showError('O link do documento deve começar obrigatoriamente por https://.');
      return;
    }

    try {
      const ref = await addDoc(collection(db, 'client_documents'), {
        ownerId: docOwnerId,
        title: cleanTitle,
        docType,
        fileUrl: cleanUrl,
        note: cleanNote,
        createdAt: serverTimestamp(),
      });
      setDocuments((prev) => [
        {
          id: ref.id,
          ownerId: docOwnerId,
          title: cleanTitle,
          docType,
          fileUrl: cleanUrl,
          note: cleanNote,
        },
        ...prev,
      ]);
      setDocTitle('');
      setDocUrl('');
      setDocNote('');
      showFeedback('Documento disponibilizado ao cliente.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'client_documents');
      } catch {
        showError('Não foi possível disponibilizar o documento.');
      }
    }
  };

  const handleCreateNotification = async (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = sanitizeText(notifTitle, 140);
    const cleanMessage = sanitizeText(notifMessage, 600);

    if (!notifOwnerId || cleanTitle.length < 2 || cleanMessage.length < 2) {
      showError('Seleccione o cliente e preencha o título e a mensagem.');
      return;
    }

    try {
      const ref = await addDoc(collection(db, 'client_notifications'), {
        ownerId: notifOwnerId,
        title: cleanTitle,
        message: cleanMessage,
        read: false,
        createdAt: serverTimestamp(),
      });
      setNotifications((prev) => [
        {
          id: ref.id,
          ownerId: notifOwnerId,
          title: cleanTitle,
          message: cleanMessage,
          read: false,
        },
        ...prev,
      ]);
      setNotifTitle('');
      setNotifMessage('');
      showFeedback('Notificação enviada ao cliente.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'client_notifications');
      } catch {
        showError('Não foi possível enviar a notificação.');
      }
    }
  };

  if (!authReady) {
    return (
      <div className="cj-surface-dark-gradient min-h-screen text-neutral-300 pt-40 pb-32 text-center">
        A verificar permissões...
      </div>
    );
  }

  if (!user) {
    return <AdminAuthView />;
  }

  if (!isAdmin) {
    return <AdminAuthView deniedEmail={user.email} onSignOut={signOut} />;
  }

  const clientNameFor = (uid: string) => {
    const found = usersList.find((u) => u.uid === uid);
    return found ? `${found.name} (${found.email})` : uid;
  };

  const tabs: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'painel', label: 'Painel geral', icon: LayoutDashboard },
    { id: 'clientes', label: `Clientes (${usersList.length})`, icon: Users },
    { id: 'contactos', label: `Mensagens (${messages.length})`, icon: Mail },
    {
      id: 'propostas',
      label: `Propostas (${publicProposals.length + clientProposals.length})`,
      icon: FileText,
    },
    { id: 'projectos', label: `Projectos (${projects.length})`, icon: FolderKanban },
    { id: 'documentos', label: `Documentos (${documents.length})`, icon: FileText },
    { id: 'notificacoes', label: `Notificações (${notifications.length})`, icon: Bell },
    { id: 'suporte', label: `Suporte (${tickets.length})`, icon: LifeBuoy },
    { id: 'conteudos', label: 'Catálogo & conteúdos', icon: Layers },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen pt-24 md:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Topo administrativo */}
        <div className="cj-surface-dark-gradient text-white rounded-2xl px-6 py-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF6A00]">
              <ShieldCheck className="w-4 h-4" />
              <span>Área Administrativa — Acesso Restrito</span>
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Painel do proprietário</h1>
            <p className="text-xs sm:text-sm text-neutral-400">{user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAdminData()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-colors whitespace-nowrap disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Actualizar</span>
            </button>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-600 text-neutral-200 text-sm font-medium hover:border-white hover:text-white transition-colors whitespace-nowrap"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>

        {/* Separadores */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setActionFeedback('');
                  setActionError('');
                }}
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

        {loadError && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {loadError}
          </p>
        )}
        {actionError && (
          <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            {actionError}
          </p>
        )}
        {actionFeedback && (
          <p role="status" className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
            {actionFeedback}
          </p>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center text-neutral-500">
            A carregar registos administrativos...
          </div>
        ) : activeTab === 'painel' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Clientes registados</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {usersList.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Mensagens de contacto</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {messages.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Propostas totais</p>
                <p className="text-3xl font-bold text-[#FF6A00] mt-2 tabular-nums">
                  {publicProposals.length + clientProposals.length}
                </p>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <p className="text-xs font-medium text-neutral-500">Pedidos de suporte</p>
                <p className="text-3xl font-bold text-[#0B0B0B] mt-2 tabular-nums">
                  {tickets.length}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-3 text-sm text-neutral-600 leading-relaxed">
              <h2 className="text-lg font-bold text-[#0B0B0B]">Âmbito operacional actual</h2>
              <p>
                Os separadores <strong>Clientes</strong>, <strong>Mensagens</strong>,{' '}
                <strong>Propostas</strong>, <strong>Projectos</strong>,{' '}
                <strong>Documentos</strong>, <strong>Notificações</strong> e{' '}
                <strong>Suporte</strong> comunicam directamente com o Cloud Firestore sob validação
                estrita das regras de segurança da conta proprietária.
              </p>
              <p>
                A edição dinâmica de serviços, categorias, portefólio e páginas institucionais ainda
                não está ligada a uma colecção editável na base de dados; esses conteúdos são
                mantidos no código-fonte.
              </p>
            </div>
          </div>
        ) : activeTab === 'clientes' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Clientes registados</h2>
            {usersList.length === 0 ? (
              <p className="text-sm text-neutral-600 py-4">Sem clientes registados até ao momento.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs text-neutral-500">
                      <th className="py-3 pr-4 font-medium">Nome</th>
                      <th className="py-3 pr-4 font-medium">Email</th>
                      <th className="py-3 pr-4 font-medium">Empresa</th>
                      <th className="py-3 font-medium">Telefone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {usersList.map((u) => (
                      <tr key={u.id}>
                        <td className="py-3.5 pr-4 font-medium text-[#0B0B0B]">{u.name}</td>
                        <td className="py-3.5 pr-4 text-neutral-600">{u.email}</td>
                        <td className="py-3.5 pr-4 text-neutral-600">{u.company || '—'}</td>
                        <td className="py-3.5 text-neutral-600 tabular-nums">{u.phone || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : activeTab === 'contactos' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Mensagens de contacto</h2>
            {messages.length === 0 ? (
              <p className="text-sm text-neutral-600 py-4">Sem mensagens recebidas.</p>
            ) : (
              <div className="divide-y divide-neutral-200">
                {messages.map((m) => (
                  <div key={m.id} className="py-5 space-y-2.5 text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#0B0B0B]">
                          {m.subject} · <span className="font-normal text-neutral-600">{m.name}</span>
                        </p>
                        <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                          {m.email} · {m.phone}
                        </p>
                      </div>
                      <select
                        value={m.status}
                        aria-label={`Estado da mensagem de ${m.name}`}
                        onChange={(e) => void updateContactStatus(m.id, e.target.value)}
                        className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                      >
                        <option value="novo">Novo</option>
                        <option value="em_analise">Em análise</option>
                        <option value="respondido">Respondido</option>
                      </select>
                    </div>
                    <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{m.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'propostas' ? (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Propostas de clientes autenticados ({clientProposals.length})
              </h2>
              {clientProposals.length === 0 ? (
                <p className="text-sm text-neutral-600 py-4">Sem propostas de clientes.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {clientProposals.map((p) => (
                    <div key={p.id} className="py-5 space-y-3 text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-mono text-xs text-neutral-500 tabular-nums">{p.reference}</p>
                          <p className="font-bold text-[#0B0B0B]">
                            {p.service} · <span className="font-normal text-neutral-600">{p.name}</span>
                          </p>
                          <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                            {p.email} · {p.phone} {p.company ? `· ${p.company}` : ''}
                            {p.attachmentName ? ` · Anexo ref.: ${p.attachmentName}` : ''}
                          </p>
                        </div>
                        <select
                          value={p.status}
                          aria-label={`Estado da proposta ${p.reference}`}
                          onChange={(e) => void updateClientProposal(p.id, e.target.value)}
                          className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                        >
                          <option value="recebido">Recebido</option>
                          <option value="em_analise">Em análise</option>
                          <option value="proposta_enviada">Proposta enviada</option>
                          <option value="aprovado">Aprovado</option>
                          <option value="cancelado">Cancelado</option>
                        </select>
                      </div>
                      <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{p.description}</p>
                      <div className="flex flex-col sm:flex-row gap-2 pt-1">
                        <input
                          type="text"
                          value={proposalNotes[p.id] ?? ''}
                          onChange={(e) =>
                            setProposalNotes((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          placeholder="Nota visível para o cliente na Área de Cliente"
                          maxLength={2000}
                          className="flex-1 px-3.5 py-2 rounded-lg border border-neutral-300 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => void updateClientProposal(p.id, p.status)}
                          className="px-4 py-2 rounded-lg bg-[#0B0B0B] text-white text-xs font-semibold hover:bg-neutral-800 whitespace-nowrap"
                        >
                          Guardar nota
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Propostas públicas sem sessão ({publicProposals.length})
              </h2>
              {publicProposals.length === 0 ? (
                <p className="text-sm text-neutral-600 py-4">Sem propostas públicas recebidas.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {publicProposals.map((p) => (
                    <div key={p.id} className="py-5 space-y-2 text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-[#0B0B0B]">
                            {p.service} · <span className="font-normal text-neutral-600">{p.name}</span>
                          </p>
                          <p className="text-xs text-neutral-500 mt-0.5 tabular-nums">
                            {p.email} · {p.phone} {p.company ? `· ${p.company}` : ''}
                            {p.attachmentName ? ` · Anexo ref.: ${p.attachmentName}` : ''}
                          </p>
                        </div>
                        <select
                          value={p.status}
                          aria-label={`Estado da proposta pública de ${p.name}`}
                          onChange={(e) => void updatePublicProposalStatus(p.id, e.target.value)}
                          className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                        >
                          <option value="recebido">Recebido</option>
                          <option value="em_analise">Em análise</option>
                          <option value="proposta_enviada">Proposta enviada</option>
                          <option value="concluido">Concluído</option>
                        </select>
                      </div>
                      <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'projectos' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateProject}
              className="lg:col-span-5 bg-white rounded-2xl border border-neutral-200 p-7 space-y-4 h-fit"
            >
              <h2 className="text-xl font-bold text-[#0B0B0B]">Associar novo projecto</h2>
              <div className="space-y-1.5">
                <label htmlFor="admin-proj-client" className="text-xs font-medium text-[#0B0B0B]">
                  Cliente
                </label>
                <select
                  id="admin-proj-client"
                  value={projOwnerId}
                  onChange={(e) => setProjOwnerId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                  required
                >
                  <option value="">Seleccione um cliente</option>
                  {usersList.map((u) => (
                    <option key={u.uid} value={u.uid}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-proj-title" className="text-xs font-medium text-[#0B0B0B]">
                  Título
                </label>
                <input
                  id="admin-proj-title"
                  type="text"
                  required
                  maxLength={160}
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="admin-proj-cat" className="text-xs font-medium text-[#0B0B0B]">
                    Categoria
                  </label>
                  <select
                    id="admin-proj-cat"
                    value={projCategory}
                    onChange={(e) => setProjCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="admin-proj-status" className="text-xs font-medium text-[#0B0B0B]">
                    Estado
                  </label>
                  <select
                    id="admin-proj-status"
                    value={projStatus}
                    onChange={(e) => setProjStatus(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                  >
                    <option value="em_planeamento">Em planeamento</option>
                    <option value="em_execucao">Em execução</option>
                    <option value="em_revisao">Em revisão</option>
                    <option value="concluido">Concluído</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-proj-prog" className="text-xs font-medium text-[#0B0B0B]">
                  Progresso ({projProgress}%)
                </label>
                <input
                  id="admin-proj-prog"
                  type="range"
                  min={0}
                  max={100}
                  value={projProgress}
                  onChange={(e) => setProjProgress(Number(e.target.value))}
                  className="w-full accent-[#FF6A00]"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-proj-sum" className="text-xs font-medium text-[#0B0B0B]">
                  Resumo
                </label>
                <textarea
                  id="admin-proj-sum"
                  rows={3}
                  maxLength={1000}
                  value={projSummary}
                  onChange={(e) => setProjSummary(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-proj-next" className="text-xs font-medium text-[#0B0B0B]">
                  Próximo passo
                </label>
                <input
                  id="admin-proj-next"
                  type="text"
                  maxLength={300}
                  value={projNextStep}
                  onChange={(e) => setProjNextStep(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="cj-btn-gradient w-full px-5 py-3 rounded-lg text-white text-sm font-semibold"
              >
                Criar projecto
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Projectos activos</h2>
              {projects.length === 0 ? (
                <p className="text-sm text-neutral-600 py-4">Sem projectos registados.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {projects.map((proj) => (
                    <div key={proj.id} className="py-5 space-y-2.5 text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-neutral-500">
                            {proj.category} · {clientNameFor(proj.ownerId)}
                          </p>
                          <p className="font-bold text-[#0B0B0B]">{proj.title}</p>
                        </div>
                        <select
                          value={proj.status}
                          aria-label={`Estado do projecto ${proj.title}`}
                          onChange={(e) =>
                            void handleUpdateProjectProgress(proj, e.target.value, proj.progressPercent)
                          }
                          className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                        >
                          <option value="em_planeamento">Em planeamento</option>
                          <option value="em_execucao">Em execução</option>
                          <option value="em_revisao">Em revisão</option>
                          <option value="concluido">Concluído</option>
                        </select>
                      </div>
                      {proj.summary && <p className="text-neutral-600">{proj.summary}</p>}
                      <p className="text-xs font-mono text-[#FF6A00] tabular-nums">
                        {STATUS_LABELS[proj.status] || proj.status} · {proj.progressPercent}%
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'documentos' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateDocument}
              className="lg:col-span-5 bg-white rounded-2xl border border-neutral-200 p-7 space-y-4 h-fit"
            >
              <h2 className="text-xl font-bold text-[#0B0B0B]">Disponibilizar documento</h2>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Publica uma ligação HTTPS segura na Área de Cliente correspondente.
              </p>
              <div className="space-y-1.5">
                <label htmlFor="admin-doc-client" className="text-xs font-medium text-[#0B0B0B]">
                  Cliente
                </label>
                <select
                  id="admin-doc-client"
                  value={docOwnerId}
                  onChange={(e) => setDocOwnerId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                  required
                >
                  <option value="">Seleccione um cliente</option>
                  {usersList.map((u) => (
                    <option key={u.uid} value={u.uid}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-doc-title" className="text-xs font-medium text-[#0B0B0B]">
                  Título
                </label>
                <input
                  id="admin-doc-title"
                  type="text"
                  required
                  maxLength={160}
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-doc-type" className="text-xs font-medium text-[#0B0B0B]">
                  Tipo
                </label>
                <select
                  id="admin-doc-type"
                  value={docType}
                  onChange={(e) =>
                    setDocType(e.target.value as 'proposta' | 'contrato' | 'entregavel' | 'guia')
                  }
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                >
                  <option value="proposta">Proposta</option>
                  <option value="contrato">Contrato</option>
                  <option value="entregavel">Entregável</option>
                  <option value="guia">Guia</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-doc-url" className="text-xs font-medium text-[#0B0B0B]">
                  URL segura (https://)
                </label>
                <input
                  id="admin-doc-url"
                  type="url"
                  required
                  maxLength={600}
                  value={docUrl}
                  onChange={(e) => setDocUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-doc-note" className="text-xs font-medium text-[#0B0B0B]">
                  Nota (opcional)
                </label>
                <input
                  id="admin-doc-note"
                  type="text"
                  maxLength={400}
                  value={docNote}
                  onChange={(e) => setDocNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="cj-btn-gradient w-full px-5 py-3 rounded-lg text-white text-sm font-semibold"
              >
                Publicar documento
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Documentos partilhados</h2>
              {documents.length === 0 ? (
                <p className="text-sm text-neutral-600 py-4">Sem documentos publicados.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {documents.map((d) => (
                    <div key={d.id} className="py-4 space-y-1 text-sm">
                      <p className="font-bold text-[#0B0B0B]">{d.title}</p>
                      <p className="text-xs text-neutral-500">
                        {d.docType} · {clientNameFor(d.ownerId)}
                      </p>
                      {d.note && <p className="text-neutral-600">{d.note}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'notificacoes' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateNotification}
              className="lg:col-span-5 bg-white rounded-2xl border border-neutral-200 p-7 space-y-4 h-fit"
            >
              <h2 className="text-xl font-bold text-[#0B0B0B]">Enviar notificação</h2>
              <div className="space-y-1.5">
                <label htmlFor="admin-notif-client" className="text-xs font-medium text-[#0B0B0B]">
                  Cliente
                </label>
                <select
                  id="admin-notif-client"
                  value={notifOwnerId}
                  onChange={(e) => setNotifOwnerId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm bg-white"
                  required
                >
                  <option value="">Seleccione um cliente</option>
                  {usersList.map((u) => (
                    <option key={u.uid} value={u.uid}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-notif-title" className="text-xs font-medium text-[#0B0B0B]">
                  Título
                </label>
                <input
                  id="admin-notif-title"
                  type="text"
                  required
                  maxLength={140}
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="admin-notif-msg" className="text-xs font-medium text-[#0B0B0B]">
                  Mensagem
                </label>
                <textarea
                  id="admin-notif-msg"
                  rows={3}
                  required
                  maxLength={600}
                  value={notifMessage}
                  onChange={(e) => setNotifMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm"
                />
              </div>
              <button
                type="submit"
                className="cj-btn-gradient w-full px-5 py-3 rounded-lg text-white text-sm font-semibold"
              >
                Enviar notificação
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#0B0B0B]">Notificações enviadas</h2>
              {notifications.length === 0 ? (
                <p className="text-sm text-neutral-600 py-4">Sem notificações enviadas.</p>
              ) : (
                <div className="divide-y divide-neutral-200">
                  {notifications.map((n) => (
                    <div key={n.id} className="py-4 space-y-1 text-sm">
                      <p className="font-bold text-[#0B0B0B]">
                        {n.title}{' '}
                        <span className="font-normal text-xs text-neutral-500">
                          · {n.read ? 'Lida' : 'Por ler'}
                        </span>
                      </p>
                      <p className="text-xs text-neutral-500">{clientNameFor(n.ownerId)}</p>
                      <p className="text-neutral-700">{n.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'suporte' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
            <h2 className="text-xl font-bold text-[#0B0B0B]">Pedidos de suporte</h2>
            {tickets.length === 0 ? (
              <p className="text-sm text-neutral-600 py-4">Sem pedidos de suporte registados.</p>
            ) : (
              <div className="divide-y divide-neutral-200">
                {tickets.map((t) => (
                  <div key={t.id} className="py-5 space-y-3 text-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#0B0B0B]">{t.subject}</p>
                        <p className="text-xs text-neutral-500">{clientNameFor(t.ownerId)}</p>
                      </div>
                      <select
                        value={t.status}
                        aria-label={`Estado do pedido ${t.subject}`}
                        onChange={(e) => void updateTicket(t.id, e.target.value)}
                        className="px-3 py-2 rounded-lg border border-neutral-300 text-xs font-medium bg-white"
                      >
                        <option value="aberto">Aberto</option>
                        <option value="em_atendimento">Em atendimento</option>
                        <option value="fechado">Fechado</option>
                      </select>
                    </div>
                    <p className="text-neutral-700 leading-relaxed">{t.message}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={ticketReplies[t.id] ?? ''}
                        onChange={(e) =>
                          setTicketReplies((prev) => ({ ...prev, [t.id]: e.target.value }))
                        }
                        placeholder="Resposta visível ao cliente"
                        maxLength={2000}
                        className="flex-1 px-3.5 py-2 rounded-lg border border-neutral-300 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => void updateTicket(t.id, t.status)}
                        className="px-4 py-2 rounded-lg bg-[#0B0B0B] text-white text-xs font-semibold hover:bg-neutral-800 whitespace-nowrap"
                      >
                        Guardar resposta
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'conteudos' ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-7 space-y-5">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#0B0B0B]">
                Catálogo, portefólio e conteúdos institucionais
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-2xl">
                Nesta versão do website, os serviços, categorias, itens de portefólio e textos
                institucionais são geridos directamente no código-fonte e não possuem edição remota
                na base de dados. Abaixo apresenta-se o resumo actual publicado:
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                <p className="text-xs text-neutral-500">Categorias activas</p>
                <p className="text-2xl font-bold text-[#0B0B0B] mt-1 tabular-nums">
                  {SERVICE_CATEGORIES.length}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                <p className="text-xs text-neutral-500">Serviços detalhados</p>
                <p className="text-2xl font-bold text-[#0B0B0B] mt-1 tabular-nums">
                  {ALL_SERVICES.length}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200">
                <p className="text-xs text-neutral-500">Itens no portefólio</p>
                <p className="text-2xl font-bold text-[#0B0B0B] mt-1 tabular-nums">
                  {DEMO_PROJECTS.length}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/servicos"
                className="px-4 py-2.5 rounded-lg border border-neutral-300 text-sm font-medium text-[#0B0B0B] hover:border-[#0B0B0B]"
              >
                Ver catálogo público
              </Link>
              <Link
                to="/projetos"
                className="px-4 py-2.5 rounded-lg border border-neutral-300 text-sm font-medium text-[#0B0B0B] hover:border-[#0B0B0B]"
              >
                Ver portefólio público
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
