import type { APIRoute } from 'astro';
import { errorResponse, successResponse } from '../../lib/apiResponse';
import {
  ContactValidationError,
  EmailDeliveryError,
  parseContactPayload,
  sendContactEmail,
} from '../../lib/contactEmail';

export const prerender = false;

const METHOD_NOT_ALLOWED_STATUS = 405;
const INTERNAL_ERROR_STATUS = 500;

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
  let payload: unknown;

  try {
    payload = await readRequestPayload(request);
  } catch (error: unknown) {
    if (error instanceof SyntaxError) {
      return errorResponse('Format data tidak valid.', { form: 'Body request harus JSON yang valid.' }, 400);
    }
    console.error('Gagal membaca payload kontak:', error);
    return errorResponse('Permintaan tidak bisa diproses.', { form: 'Data form tidak terbaca.' }, 400);
  }

  const contactPayload = parseContactPayload(payload);

  try {
    await sendContactEmail(contactPayload);
    return successResponse('Pesan berhasil dikirim.', { delivered: true }, 200);
  } catch (error: unknown) {
    if (error instanceof ContactValidationError) {
      return errorResponse('Data form belum valid.', error.errors, 400);
    }
    if (error instanceof EmailDeliveryError) {
      return errorResponse(error.message, { form: error.message }, 502);
    }
    console.error('Kesalahan tak terduga pada endpoint kontak:', error);
    return errorResponse('Terjadi kesalahan pada server.', { form: 'Coba lagi beberapa saat lagi.' }, INTERNAL_ERROR_STATUS);
  }
};

export const GET: APIRoute = async () => {
  return errorResponse('Method tidak diizinkan.', { method: 'Gunakan POST.' }, METHOD_NOT_ALLOWED_STATUS);
};
