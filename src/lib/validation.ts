export const FIELD_LIMITS = {
  name: { min: 2, max: 120 },
  company: { min: 0, max: 140 },
  email: { min: 5, max: 180 },
  phone: { min: 6, max: 40 },
  subject: { min: 2, max: 140 },
  service: { min: 2, max: 140 },
  budget: { min: 0, max: 100 },
  message: { min: 10, max: 3000 },
  proposalDescription: { min: 10, max: 4000 },
  attachmentName: { min: 0, max: 200 },
  ticketSubject: { min: 3, max: 140 },
  ticketMessage: { min: 5, max: 2000 },
} as const;

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  '.pdf',
  '.doc',
  '.docx',
  '.xls',
  '.xlsx',
  '.ppt',
  '.pptx',
  '.txt',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
] as const;

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB

export const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  return (
    trimmed.length >= FIELD_LIMITS.email.min &&
    trimmed.length <= FIELD_LIMITS.email.max &&
    EMAIL_REGEX.test(trimmed)
  );
}

export function validateAttachmentFile(file: File): { valid: boolean; error?: string; safeName?: string } {
  const lower = file.name.toLowerCase();
  const ext = lower.includes('.') ? lower.slice(lower.lastIndexOf('.')) : '';

  if (!(ALLOWED_ATTACHMENT_EXTENSIONS as readonly string[]).includes(ext)) {
    return {
      valid: false,
      error: `Formato não permitido (${ext || 'sem extensão'}). Utilize PDF, Office, TXT ou imagem (PNG, JPG, WebP).`,
    };
  }

  if (file.size > MAX_ATTACHMENT_BYTES) {
    return {
      valid: false,
      error: 'O ficheiro excede o limite máximo de 10 MB.',
    };
  }

  const safeName = sanitizeText(file.name.replace(/[^\w.\-\s()]/g, '_'), FIELD_LIMITS.attachmentName.max);
  return { valid: true, safeName };
}

export function generateProposalReference(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CJ-${year}-${suffix}`;
}
