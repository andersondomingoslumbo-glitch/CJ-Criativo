import { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    let readable = 'Ocorreu um erro inesperado ao apresentar esta secção.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed?.error?.includes('permission')) {
        readable = 'Não tem permissão para aceder ou modificar estes dados.';
      }
    } catch {
      if (error.message && error.message.length < 180) {
        readable = error.message;
      }
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro capturado pelo ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-6 py-24 bg-white text-[#0B0B0B]">
          <div className="max-w-lg w-full text-center space-y-6">
            <p className="text-sm font-medium text-[#FF6A00]">Aviso da plataforma</p>
            <h1 className="text-3xl font-bold tracking-tight">Algo não correu como esperado</h1>
            <p className="text-neutral-600 leading-relaxed">{this.state.message}</p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 rounded-lg bg-[#0B0B0B] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                Recarregar página
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-6 py-3 rounded-lg border border-neutral-300 text-[#0B0B0B] text-sm font-semibold hover:border-[#0B0B0B] transition-colors whitespace-nowrap"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
