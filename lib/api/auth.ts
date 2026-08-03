import { apiRequest } from '@/lib/api/client';
import type { Activar2FAResponse, Desafio2FA, LoginResult } from '@/types/api';

export async function login(correo: string, contrasena: string): Promise<LoginResult> {
  const response = await apiRequest<{ expiraEn: number; emitidoEn: number } | Desafio2FA>(
    '/api/v1/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ correo, contrasena }),
    },
  );

  if (response.code === '2FA_REQUIRED' && response.data?.requiere2FA) {
    return {
      tipo: '2fa',
      desafio: {
        requiere2FA: true,
        desafioToken: response.data.desafioToken,
      },
    };
  }

  return { tipo: 'acceso' }; // ya no hay token que devolver, quedó en la cookie
}

export async function verificar2FA(desafioToken: string, codigo: string): Promise<void> {
  await apiRequest('/api/v1/auth/2fa/verificar', {
    method: 'POST',
    body: JSON.stringify({ desafioToken, codigo }),
  });
  // igual, la cookie ya quedó puesta por el backend
}
export async function activar2FA(): Promise<Activar2FAResponse> {
 return await apiRequest('/api/v1/auth/2fa/activar', {
    method: 'POST',
  });
  // igual, la cookie ya quedó puesta por el backend
}

