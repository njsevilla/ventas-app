'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Button,
  Toast,
} from 'componente-sevilla-ui';
import { ApiError, clientFetch } from '@/lib/api/client';

export default function Gestion2FAPage() {
  const router = useRouter();

  // Estados generales del flujo
  const [is2FAActive, setIs2FAActive] = useState<boolean | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [toastInfo, setToastInfo] = useState<{ message: string; variant: 'success' | 'error' } | null>(null);

  // Estados para el flujo de ACTIVACIÓN
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [secretKey, setSecretKey] = useState<string | null>(null);
  const [confirmCode, setConfirmCode] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[] | null>(null);

  // Estados para el flujo de DESACTIVACIÓN
  const [disablePassword, setDisablePassword] = useState('');
  const [disableCode, setDisableCode] = useState('');

  // 1. Cargar el estado inicial del usuario o generar el QR si está inactivo
  const init2FA = async () => {
    setIsInitializing(true);
    try {
      // POST a activar
      const response = await clientFetch<{ qrCode: string; codigoManual: string; mensaje: string }>(
        '/api/v1/auth/2fa/activar',
        { method: 'POST' }
      );

      setQrCodeUrl(response.data.qrCode);
      setSecretKey(response.data.codigoManual);
      setIs2FAActive(false);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // HTTP 409 CONFLICT indica que 2FA ya está activo en el usuario
        setIs2FAActive(true);
      } else {
        setToastInfo({
          message: err instanceof ApiError ? err.message : 'Error al conectar con el servidor 2FA',
          variant: 'error',
        });
      }
    } finally {
      setIsInitializing(false);
    }
  };

  useEffect(() => {
    init2FA();
  }, []);

  // 2. Confirmar Activación
  const handleConfirmActivation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmCode.length < 6) return;

    setIsLoading(true);
    try {
      const response = await clientFetch<{ totpActivo: boolean; codigosRespaldo: string[] }>(
        '/api/v1/auth/2fa/confirmar',
        {
          method: 'POST',
          body: JSON.stringify({ codigo: confirmCode }),
        }
      );

      setBackupCodes(response.data.codigosRespaldo);
      setIs2FAActive(true);
      setToastInfo({
        message: '¡2FA activado con éxito! Guarda tus códigos de respaldo.',
        variant: 'success',
      });
    } catch (err) {
      setToastInfo({
        message: err instanceof ApiError ? err.message : 'Código de verificación inválido',
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Desactivar 2FA
  const handleDisable2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!disablePassword || disableCode.length < 6) return;

    setIsLoading(true);
    try {
      await clientFetch<{ totpActivo: boolean }>('/api/v1/auth/2fa/desactivar', {
        method: 'POST',
        body: JSON.stringify({
          contrasena: disablePassword,
          codigo: disableCode,
        }),
      });

      setToastInfo({
        message: '2FA ha sido desactivado correctamente',
        variant: 'success',
      });

      // Limpiar estados y reiniciar flujo hacia la vista de activación
      setDisablePassword('');
      setDisableCode('');
      setBackupCodes(null);
      await init2FA();
    } catch (err) {
      setToastInfo({
        message: err instanceof ApiError ? err.message : 'No se pudo desactivar el 2FA',
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopySecret = () => {
    if (secretKey) {
      navigator.clipboard.writeText(secretKey);
      setToastInfo({ message: 'Clave copiada al portapapeles', variant: 'success' });
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      {toastInfo && (
        <Toast
          variant={toastInfo.variant}
          message={toastInfo.message}
          position="top-right"
          onClose={() => setToastInfo(null)}
        />
      )}

      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            Autenticación de Dos Factores (2FA)
          </CardTitle>
          <CardDescription>
            {is2FAActive
              ? 'Gestiona o desactiva la seguridad adicional de tu cuenta.'
              : 'Escanea el QR y confirma el código para activar 2FA.'}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {isInitializing ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-3">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Verificando estado de seguridad...
              </p>
            </div>
          ) : is2FAActive ? (
            /* ================= VISTA: 2FA ACTIVADO (DESACTIVACIÓN) ================= */
            <div className="space-y-6">
              {/* Mostrar Códigos de Respaldo tras activar recién */}
              {backupCodes && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-3 dark:border-amber-900/50 dark:bg-amber-950/20">
                  <p className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                    Códigos de Respaldo (Guárdalos bien)
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-400">
                    Si pierdes acceso a tu aplicación de autenticación, podrás usar estos códigos para ingresar:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {backupCodes.map((code, index) => (
                      <code
                        key={index}
                        className="rounded bg-white/80 p-1.5 text-center text-xs font-mono font-bold text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                      >
                        {code}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              {/* Formulario de Desactivación */}
              <form onSubmit={handleDisable2FA} className="space-y-4">
                <div className="rounded-xl border border-red-100 bg-red-50/50 p-4 text-xs text-red-700 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-300">
                  <strong>Estado: Activo.</strong> Para desactivar el 2FA, ingresa tu contraseña actual y el código TOTP generado por tu app.
                </div>

                <Input
                  id="disablePassword"
                  type="password"
                  label="Contraseña Actual"
                  required
                  placeholder="••••••••"
                  value={disablePassword}
                  onChange={(e) => setDisablePassword(e.target.value)}
                />

                <Input
                  id="disableCode"
                  type="text"
                  inputMode="numeric"
                  label="Código 2FA"
                  required
                  maxLength={6}
                  placeholder="000000"
                  value={disableCode}
                  onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, ''))}
                  className="text-center text-lg font-bold tracking-widest"
                />

                <Button
                  type="submit"
                  variant="danger"
                  className="w-full"
                  disabled={isLoading || !disablePassword || disableCode.length < 6}
                  isLoading={isLoading}
                >
                  {isLoading ? 'Desactivando...' : 'Desactivar 2FA'}
                </Button>
              </form>
            </div>
          ) : (
            /* ================= VISTA: 2FA INACTIVO (ACTIVACIÓN) ================= */
            <div className="space-y-6">
              {/* Paso 1: Escanear QR / Copiar Clave */}
              <div className="space-y-3 rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-gray-700/50 dark:bg-gray-800/50">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Paso 1: Escanea el código QR
                </p>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  {qrCodeUrl && (
                    <div className="rounded-lg bg-white p-2 shadow-sm dark:bg-white">
                      <img src={qrCodeUrl} alt="QR 2FA" className="h-36 w-36" />
                    </div>
                  )}

                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Abre Google Authenticator o tu app preferida y escanea la imagen. O usa el código manual:
                    </p>
                    {secretKey && (
                      <div className="flex items-center gap-2">
                        <code className="flex-1 rounded bg-gray-200/60 px-2 py-1 text-center text-xs font-mono font-bold text-gray-800 dark:bg-gray-900 dark:text-gray-200 break-all">
                          {secretKey}
                        </code>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleCopySecret}
                          className="px-2.5 py-1 text-xs"
                        >
                          Copiar
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Paso 2: Confirmación con el código */}
              <form onSubmit={handleConfirmActivation} className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Paso 2: Confirma con un código
                  </p>
                  <Input
                    id="confirmCode"
                    type="text"
                    inputMode="numeric"
                    label="Código de 6 dígitos"
                    required
                    maxLength={6}
                    autoComplete="one-time-code"
                    placeholder="000000"
                    value={confirmCode}
                    onChange={(e) => setConfirmCode(e.target.value.replace(/\D/g, ''))}
                    className="text-center text-lg font-bold tracking-widest"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={isLoading}
                    className="w-1/3"
                  >
                    Atrás
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isLoading || confirmCode.length < 6}
                    isLoading={isLoading}
                    className="w-2/3"
                  >
                    {isLoading ? 'Confirmando...' : 'Confirmar y Activar'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </CardContent>

        <CardFooter className="justify-center border-t border-gray-100 pt-4 dark:border-gray-700">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Ventas-App. Seguridad avanzada.
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}