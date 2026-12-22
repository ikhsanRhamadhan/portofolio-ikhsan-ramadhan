import type { APIRoute } from 'astro';
import { errorResponse, successResponse } from '../../../lib/apiResponse';
import { findContactAttempt } from '../../../lib/contactStatusStore';

export const prerender = false;

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const NOT_FOUND_STATUS = 404;
const METHOD_NOT_ALLOWED_STATUS = 405;

export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get('id');

  if (id === null || id.trim().length === 0) {
    return errorResponse('Parameter id wajib diisi.', { id: 'Contoh: /api/contact/status?id=<requestId>' }, 400);
  }

  const normalizedId = id.trim();
  if (!UUID_PATTERN.test(normalizedId)) {
    return errorResponse('Format id tidak valid.', { id: 'Gunakan requestId UUID dari respons POST /api/contact.' }, 400);
  }

  const attempt = findContactAttempt(normalizedId);
  if (attempt === undefined) {
    return errorResponse('Status tidak ditemukan atau sudah kedaluwarsa.', {
      id: 'Periksa kembali requestId, atau kirim ulang pesan.',
    }, NOT_FOUND_STATUS);
  }

  return successResponse('Status pengiriman ditemukan.', attempt, 200);
};

export const POST: APIRoute = async () => {
  return errorResponse('Method tidak diizinkan.', { method: 'Gunakan GET.' }, METHOD_NOT_ALLOWED_STATUS);
};
