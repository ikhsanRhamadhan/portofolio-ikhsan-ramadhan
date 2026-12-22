type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
};

type ApiFailure = {
  success: false;
  message: string;
  errors: Record<string, string>;
};

const JSON_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
};

export function successResponse<T>(message: string, data: T, status: number = 200): Response {
  const body: ApiSuccess<T> = { success: true, message, data };
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

export function errorResponse(
  message: string,
  errors: Record<string, string>,
  status: number = 400,
): Response {
  const body: ApiFailure = { success: false, message, errors };
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}
