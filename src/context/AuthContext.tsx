import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { SITE_CONFIG } from '../lib/siteConfig';
import { sanitizeText } from '../lib/validation';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  role: 'client';
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (name: string, email: string, password: string, company?: string, phone?: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateClientProfile: (data: { name: string; company: string; phone: string }) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function ensureUserProfile(
  firebaseUser: User,
  overrides?: { name?: string; company?: string; phone?: string }
): Promise<UserProfile> {
  const path = `users/${firebaseUser.uid}`;
  const ref = doc(db, 'users', firebaseUser.uid);

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: String(data.uid || firebaseUser.uid),
        name: String(data.name || firebaseUser.displayName || 'Cliente CJ'),
        email: String(data.email || firebaseUser.email || ''),
        company: String(data.company || ''),
        phone: String(data.phone || ''),
        role: 'client',
      };
    }

    const email = sanitizeText(firebaseUser.email || '', 180);
    const name = sanitizeText(overrides?.name || firebaseUser.displayName || email.split('@')[0] || 'Cliente CJ', 120);
    const company = sanitizeText(overrides?.company || '', 140);
    const phone = sanitizeText(overrides?.phone || '', 40);

    await setDoc(ref, {
      uid: firebaseUser.uid,
      name,
      email,
      company,
      phone,
      role: 'client',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { uid: firebaseUser.uid, name, email, company, phone, role: 'client' };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const loaded = await ensureUserProfile(firebaseUser);
          setProfile(loaded);
        } catch {
          setProfile({
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || 'Cliente CJ',
            email: firebaseUser.email || '',
            company: '',
            phone: '',
            role: 'client',
          });
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === SITE_CONFIG.adminEmail.toLowerCase()
  );

  const signInWithGoogle = async () => {
    const credential = await signInWithPopup(auth, googleProvider);
    const loaded = await ensureUserProfile(credential.user);
    setProfile(loaded);
  };

  const signInWithEmail = async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    const loaded = await ensureUserProfile(credential.user);
    setProfile(loaded);
  };

  const registerWithEmail = async (
    name: string,
    email: string,
    password: string,
    company = '',
    phone = ''
  ) => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (name.trim()) {
      await updateProfile(credential.user, { displayName: sanitizeText(name, 120) });
    }
    const loaded = await ensureUserProfile(credential.user, { name, company, phone });
    setProfile(loaded);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  };

  const updateClientProfile = async (data: { name: string; company: string; phone: string }) => {
    if (!user) throw new Error('Sessão não iniciada.');
    const path = `users/${user.uid}`;
    const ref = doc(db, 'users', user.uid);
    const name = sanitizeText(data.name, 120) || 'Cliente CJ';
    const company = sanitizeText(data.company, 140);
    const phone = sanitizeText(data.phone, 40);

    try {
      await setDoc(
        ref,
        {
          name,
          company,
          phone,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setProfile((prev) =>
        prev ? { ...prev, name, company, phone } : { uid: user.uid, name, email: user.email || '', company, phone, role: 'client' }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        resetPassword,
        updateClientProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser utilizado dentro de AuthProvider.');
  return ctx;
}

export function formatAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code || '';
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'O início de sessão com Google foi cancelado antes de concluir.';
    case 'auth/popup-blocked':
      return 'A janela de autenticação Google foi bloqueada pelo navegador. Permita pop-ups para este website e tente novamente.';
    case 'auth/unauthorized-domain':
      return 'Este domínio ainda não está autorizado para autenticação Google. Adicione-o em Firebase Console → Authentication → Settings → Authorized domains.';
    case 'auth/account-exists-with-different-credential':
      return 'Já existe uma conta registada com este e-mail através de outro método de início de sessão.';
    case 'auth/operation-not-allowed':
      return 'Este método de autenticação ainda não está ativado na consola do Firebase (Authentication → Sign-in method).';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Credenciais inválidas. Verifique o e-mail e a palavra-passe.';
    case 'auth/email-already-in-use':
      return 'Este endereço de e-mail já está associado a uma conta.';
    case 'auth/weak-password':
      return 'A palavra-passe deve ter pelo menos 6 caracteres.';
    case 'auth/invalid-email':
      return 'O endereço de e-mail indicado não é válido.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente.';
    default:
      return 'Não foi possível concluir a autenticação. Tente novamente.';
  }
}
