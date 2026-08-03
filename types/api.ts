export interface ApiResponse<T> {
  code: string;
  message: string;
  data?: T | null;
  error?: boolean;
}

export interface TokenAcceso {
  token: string;
  expiraEn: number;
  emitidoEn: number;
}

export interface Desafio2FA {
  requiere2FA: boolean;
  desafioToken: string;
}

export type LoginResult =
  { tipo: 'acceso'; token: TokenAcceso } | { tipo: '2fa'; desafio: Desafio2FA };

  // 1. Estructura del objeto dentro de "data"
export interface Activar2FAData {
  qrCode: string;
  codigoManual: string;
  mensaje: string;
}

// 2. Tipo de la respuesta completa usando la genérica ApiResponse<T>
export type Activar2FAResponse = ApiResponse<Activar2FAData>;