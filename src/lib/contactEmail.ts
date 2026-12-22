export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ValidationErrors = Record<string, string>;

export class ContactValidationError extends Error {
  public readonly errors: ValidationErrors;

  public constructor(errors: ValidationErrors) {
    super('Validasi kontak gagal.');
    this.name = 'ContactValidationError';
    this.errors = errors;
  }
}

export type EmailDeliveryErrorStage = 'configuration' | 'provider';

export class EmailDeliveryError extends Error {
  public readonly stage: EmailDeliveryErrorStage;

  public constructor(message: string, stage: EmailDeliveryErrorStage = 'provider') {
    super(message);
    this.name = 'EmailDeliveryError';
    this.stage = stage;
  }
}

const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 3000,
  emailMax: 254,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_API_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';
const DEFAULT_TO_EMAIL = 'iksanpribadi90@gmail.com';

function normalizeText(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
}

export function parseContactPayload(input: unknown): ContactPayload {
  const source = typeof input === 'object' && input !== null ? (input as Record<string, unknown>) : {};

  return {
    name: normalizeText(source.name),
    email: normalizeText(source.email),
    subject: normalizeText(source.subject),
    message: normalizeText(source.message),
  };
}

export function validateContactPayload(payload: ContactPayload): ValidationErrors {
  const errors: ValidationErrors = {};

  if (payload.name.length < FIELD_LIMITS.nameMin || payload.name.length > FIELD_LIMITS.nameMax) {
    errors.name = `Nama harus ${FIELD_LIMITS.nameMin}-${FIELD_LIMITS.nameMax} karakter.`;
  }

  if (payload.email.length === 0 || payload.email.length > FIELD_LIMITS.emailMax) {
    errors.email = 'Email wajib diisi dengan format yang benar.';
  } else if (!EMAIL_PATTERN.test(payload.email)) {
    errors.email = 'Format email belum benar.';
  }

  if (payload.subject.length < FIELD_LIMITS.subjectMin || payload.subject.length > FIELD_LIMITS.subjectMax) {
    errors.subject = `Subjek harus ${FIELD_LIMITS.subjectMin}-${FIELD_LIMITS.subjectMax} karakter.`;
  }

  if (payload.message.length < FIELD_LIMITS.messageMin || payload.message.length > FIELD_LIMITS.messageMax) {
    errors.message = `Pesan harus ${FIELD_LIMITS.messageMin}-${FIELD_LIMITS.messageMax} karakter.`;
  }

  return errors;
}

type ContactEnvName = 'RESEND_API_KEY' | 'CONTACT_FROM_EMAIL' | 'CONTACT_TO_EMAIL';

// Read secrets from runtime process.env first (Vercel dashboard env), then fall back
// to import.meta.env (Vite-loaded .env) so local development still works without
// baking secrets into the bundle at build time.
function readRuntimeEnv(name: ContactEnvName): string | undefined {
  const processValue = process.env[name];
  if (typeof processValue === 'string' && processValue.trim().length > 0) {
    return processValue.trim();
  }

  // eslint-disable-next-line no-undef
  const viteValue = typeof import.meta.env !== 'undefined' ? (import.meta.env as Record<string, string | undefined>)[name] : undefined;
  if (typeof viteValue === 'string' && viteValue.trim().length > 0) {
    return viteValue.trim();
  }

  return undefined;
}

function readRequiredEnv(name: 'RESEND_API_KEY'): string {
  const value = readRuntimeEnv(name);
  if (value === undefined) {
    throw new EmailDeliveryError(`Konfigurasi server belum lengkap (${name}).`, 'configuration');
  }
  return value;
}

function readOptionalEnv(name: 'CONTACT_FROM_EMAIL' | 'CONTACT_TO_EMAIL', fallback: string): string {
  return readRuntimeEnv(name) ?? fallback;
}

function buildMessageText(payload: ContactPayload): string {
  return `${payload.message}\n\n---\nNama: ${payload.name}\nEmail: ${payload.email}`;
}

export async function sendContactEmail(payload: ContactPayload): Promise<string> {
  const errors = validateContactPayload(payload);
  if (Object.keys(errors).length > 0) {
    throw new ContactValidationError(errors);
  }

  const apiKey = readRequiredEnv('RESEND_API_KEY');
  const fromEmail = readOptionalEnv('CONTACT_FROM_EMAIL', DEFAULT_FROM_EMAIL);
  const toEmail = readOptionalEnv('CONTACT_TO_EMAIL', DEFAULT_TO_EMAIL);

  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject}`,
      text: buildMessageText(payload),
    }),
  });

  const responseText = await response.text();
  if (!response.ok) {
    // Keep provider details in server logs only so the client never sees raw API errors.
    console.error('Resend API error:', response.status, responseText);
    throw new EmailDeliveryError('Gagal mengirim email. Silakan coba lagi.');
  }

  try {
    const result = JSON.parse(responseText) as { id?: unknown };
    return typeof result.id === 'string' ? result.id : '';
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      return '';
    }
    throw error;
  }
}
