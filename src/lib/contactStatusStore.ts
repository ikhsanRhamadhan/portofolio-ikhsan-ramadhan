export type ContactAttemptStatus = 'sent' | 'failed';

export type ContactAttemptStage = 'validation' | 'configuration' | 'provider' | 'unexpected';

export type ContactAttempt = {
  id: string;
  createdAt: string;
  status: ContactAttemptStatus;
  stage: ContactAttemptStage;
  message: string;
  errors: Record<string, string>;
  providerId: string;
};

const MAX_ATTEMPTS = 100;
const ATTEMPT_TTL_MS = 60 * 60 * 1000;

// Kept in process memory so no database is needed; attempts may be lost on serverless cold starts.
const attempts = new Map<string, { record: ContactAttempt; expiresAt: number }>();

function pruneExpired(now: number): void {
  for (const [id, entry] of attempts.entries()) {
    if (entry.expiresAt <= now) {
      attempts.delete(id);
    }
  }
}

export function recordContactAttempt(record: ContactAttempt): void {
  const now = Date.now();
  pruneExpired(now);
  attempts.set(record.id, { record, expiresAt: now + ATTEMPT_TTL_MS });

  while (attempts.size > MAX_ATTEMPTS) {
    const oldestId = attempts.keys().next().value;
    if (oldestId === undefined) {
      break;
    }
    attempts.delete(oldestId);
  }
}

export function findContactAttempt(id: string): ContactAttempt | undefined {
  const now = Date.now();
  pruneExpired(now);
  return attempts.get(id)?.record;
}
