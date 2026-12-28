import { buildWhatsAppUrl, SITE_CONFIG } from '../lib/siteConfig';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.31-1.95 1.39-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.58.17.29.75 1.23 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.68-.17 1.36z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  className?: string;
  variant?: 'solid' | 'outline' | 'floating';
}

export function WhatsAppButton({
  message,
  label = 'Falar no WhatsApp',
  className = '',
  variant = 'solid',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir conversa no WhatsApp com ${SITE_CONFIG.brandName} (${SITE_CONFIG.whatsapp.display})`}
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1EBE5B] transition-transform duration-200 hover:-translate-y-0.5 ${className}`}
      >
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7" />
      </a>
    );
  }

  if (variant === 'outline') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg border border-[#25D366] text-[#0B0B0B] text-sm font-semibold hover:bg-[#25D366] hover:text-white transition-colors whitespace-nowrap shrink-0 ${className}`}
      >
        <WhatsAppIcon className="w-4.5 h-4.5 text-[#25D366] group-hover:text-white transition-colors" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1EBE5B] transition-colors whitespace-nowrap shrink-0 ${className}`}
    >
      <WhatsAppIcon className="w-5 h-5" />
      <span>{label}</span>
    </a>
  );
}
