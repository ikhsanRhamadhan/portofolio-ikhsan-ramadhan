import type { APIRoute } from 'astro';
import { errorResponse, successResponse } from '../../lib/apiResponse';
import {
  ContactValidationError,
  EmailDeliveryError,
  parseContactPayload,
  sendContactEmail,
} from '../../lib/contactEmail';
import { recordContactAttempt } from '../../lib/contactStatusStore';

export const prerender = false;

const REQUEST_ID_HEADER = 'X-Request-Id';
const METHOD_NOT_ALLOWED_STATUS = 405;
const INTERNAL_ERROR_STATUS = 500;

function createRequestId(): string {
  return crypto.randomUUID();
}

function withRequestId(response: Response, requestId: string): Response {
  response.headers.set(REQUEST_ID_HEADER, requestId);
  return response;
}

function isJsonContentType(request: Request): boolean {
  const contentType = request.headers.get('content-type');
  if (contentType === null) {
    return false;
  }
  return contentType.toLowerCase().includes('application/json');
}

async function readRequestPayload(request: Request): Promise<unknown> {
  if (!isJsonContentType(request)) {
    return Object.fromEntries(new URLSearchParams(await request.text()).entries());
  }
  return (await request.json()) as unknown;
}

export const POST: APIRoute = async ({ request }) => {
  const requestId = createRequestId();
  let payload: unknown;

  try {
    payload = await readRequestPayload(request);
  } catch (error: unknown) {
    const message = error instanceof SyntaxError
      ? 'Format data tidak valid.'
      : 'Permintaan tidak bisa diproses.';
    recordContactAttempt({
      id: requestId,
      createdAt: new Date().toISOString(),
      status: 'failed',
      stage: 'validation',
      message,
      errors: { form: error instanceof SyntaxError ? 'Body request harus JSON yang valid.' : 'Data form tidak terbaca.' },
      providerId: '',
    });
    return withRequestId(errorResponse(message, { form: 'Data form tidak valid.' }, 400), requestId);
  }

  const contactPayload = parseContactPayload(payload);

  try {
    const providerId = await sendContactEmail(contactPayload);
    recordContactAttempt({
      id: requestId,
      createdAt: new Date().toISOString(),
      status: 'sent',
      stage: 'provider',
      message: 'Pesan berhasil dikirim.',
      errors: {},
      providerId,
    });
    return withRequestId(
      successResponse('Pesan berhasil dikirim.', { requestId, delivered: true, providerId }, 200),
      requestId,
    );
  } catch (error: unknown) {
    if (error instanceof ContactValidationError) {
      recordContactAttempt({
        id: requestId,
        createdAt: new Date().toISOString(),
        status: 'failed',
        stage: 'validation',
        message: 'Data form belum valid.',
        errors: error.errors,
        providerId: '',
      });
      return withRequestId(errorResponse('Data form belum valid.', error.errors, 400), requestId);
    }

    const isDeliveryFailure = error instanceof EmailDeliveryError;
    const stage = isDeliveryFailure ? error.stage : 'unexpected';
    const message = isDeliveryFailure
      ? error.message
      : 'Terjadi kesalahan pada server.';
    const errors = {
      form: isDeliveryFailure ? error.message : 'Coba lagi beberapa saat lagi.',
    };

    if (!isDeliveryFailure) {
      console.error('Kesalahan tak terduga pada endpoint kontak:', error);
    }

    recordContactAttempt({
      id: requestId,
      createdAt: new Date().toISOString(),
      status: 'failed',
      stage,
      message,
      errors,
      providerId: '',
    });

    const status = stage === 'configuration' ? 503 : stage === 'provider' ? 502 : INTERNAL_ERROR_STATUS;
    return withRequestId(errorResponse(message, errors, status), requestId);
  }
};

export const GET: APIRoute = async () => {
  return errorResponse('Method tidak diizinkan.', { method: 'Gunakan POST.' }, METHOD_NOT_ALLOWED_STATUS);
};
