import type { ApiResponse } from '@/types/api';

function resolveApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ?? 'http://localhost:3000';
}

export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const base = resolveApiBase();
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}`;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  let response: Response;
  try {
    response = await fetch(url, { ...options, headers, credentials: 'include' }); // ← agregado
  } catch {
    throw new ApiError(
      'No se pudo conectar con el servidor. Verifica que backed-sale esté corriendo.',
      'NETWORK_ERROR',
      0,
    );
  }

  let body: ApiResponse<T>;
  try {
    body = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError('Respuesta inválida del servidor', 'PARSE_ERROR', response.status);
  }

  if (!response.ok || body.error) {
    throw new ApiError(
      body.message ?? 'Error en la solicitud',
      body.code ?? 'UNKNOWN',
      response.status,
    );
  }

  return body;
}
