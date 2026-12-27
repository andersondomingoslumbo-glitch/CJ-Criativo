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

export function generateProposalReference(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CJ-${year}-${suffix}`;
}
