import type { TokenAcceso } from '@/types/api';

const TOKEN_KEY = 'ventas_app_token';

/*export function guardarSesion(token: TokenAcceso): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, JSON.stringify(token));
}*/

export function obtenerSesion(): TokenAcceso | null {
  if (typeof window === 'undefined') return null;

  const raw = localStorage.getItem(TOKEN_KEY);
  if (!raw) return null;

  try {
    const token = JSON.parse(raw) as TokenAcceso;
    const expiraMs = token.emitidoEn + token.expiraEn * 1000;
    if (Date.now() >= expiraMs) {
      cerrarSesion();
      return null;
    }
    return token;
  } catch {
    cerrarSesion();
    return null;
  }
}

export function cerrarSesion(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

export function obtenerTokenAcceso(): string | null {
  return obtenerSesion()?.token ?? null;
}
