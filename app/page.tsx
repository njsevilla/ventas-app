// app/page.tsx
'use client';

import React, { useState } from 'react';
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
import { login, verificar2FA } from '@/lib/api/auth';
import { ApiError } from '@/lib/api/client';

export default function LoginPage() {
  const router = useRouter();
  const [sessionStep, setSessionStep] = useState<'credentials' | 'mfa'>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [desafioToken, setDesafioToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await login(email.trim(), password);

      if (result.tipo === '2fa') {
        setDesafioToken(result.desafio.desafioToken);
        setSessionStep('mfa');
        setMfaCode('');
        return;
      }

      // Usar navegación dura para asegurar que el navegador envíe las cookies al middleware
      window.location.href = '/home';
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desafioToken) {
      setError('Sesión 2FA expirada. Vuelve a iniciar sesión.');
      setSessionStep('credentials');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await verificar2FA(desafioToken, mfaCode);
      setDesafioToken(null);

      // Usar navegación dura
      window.location.href = '/home';
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Código de verificación inválido');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToCredentials = () => {
    setDesafioToken(null);
    setMfaCode('');
    setError(null);
    setSessionStep('credentials');
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-gray-900">
      {/* Notificación Toast para mostrar errores */}
      {error && (
        <Toast
          variant="error"
          message={error}
          position="top-right"
          onClose={() => setError(null)}
        />
      )}

      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold">Ventas App</CardTitle>
          <CardDescription>
            {sessionStep === 'credentials'
              ? 'Ingresa tus credenciales para acceder'
              : 'Verificación de dos pasos (2FA)'}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {sessionStep === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit} className="space-y-4">
              <Input
                id="email"
                type="email"
                label="Usuario / Correo"
                required
                autoComplete="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Input
                id="password"
                type="password"
                label="Contraseña"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                isLoading={isLoading}
              >
                Iniciar sesión
              </Button>
            </form>
          )}

          {sessionStep === 'mfa' && (
            <form onSubmit={handleMfaSubmit} className="space-y-4">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4 text-center dark:border-emerald-900/50 dark:bg-emerald-950/20">
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  Abre tu aplicación <strong>Google Authenticator</strong> e introduce el código de
                  seguridad.
                </p>
              </div>

              <Input
                id="mfaCode"
                type="text"
                inputMode="numeric"
                label="Código de Verificación"
                required
                maxLength={6}
                autoComplete="one-time-code"
                placeholder="000000"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                className="text-center text-lg font-bold tracking-widest"
              />

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleBackToCredentials}
                  disabled={isLoading}
                  className="w-1/3"
                >
                  Atrás
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isLoading || mfaCode.length < 6}
                  isLoading={isLoading}
                  className="w-2/3"
                >
                  {isLoading ? 'Comprobando...' : 'Verificar e ingresar'}
                </Button>
              </div>
            </form>
          )}
        </CardContent>

        <CardFooter className="justify-center text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Ventas-App. Protegido de extremo a extremo.
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}