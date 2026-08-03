import React from 'react';
// Importamos tu componente Icon desde tu librería
import { Icon } from 'componente-sevilla-ui';

interface ErrorPageProps {
  code?: string | number;
  title?: string;
  message?: string;
  onRetry?: () => void;
  resetPath?: string;
}

export const ErrorPage = ({
  code = '404',
  title = 'Algo salió mal en la clínica',
  message = 'No pudimos encontrar la información de la mascota o el módulo que buscas. Por favor, intenta recargar o volver al panel principal.',
  onRetry,
  resetPath = '/',
}: ErrorPageProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md text-center">
        {/* Icono con sombra pesada usando tu sistema */}
        <div className="relative mb-8 inline-block">
          <div className="absolute inset-0 rounded-3xl bg-red-200 opacity-50 blur-2xl"></div>
          <div className="relative rounded-[2rem] border-2 border-slate-900 bg-white p-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            {/* Usamos tu componente Icon con el nombre del mapa */}
            <Icon name="alert" size={64} className="text-red-500" />
          </div>
          <span className="absolute -top-4 -right-4 rounded-full bg-slate-900 px-4 py-1 text-sm font-black text-white">
            {code}
          </span>
        </div>

        {/* Textos */}
        <h1 className="mb-4 text-3xl font-black tracking-tighter text-slate-900 uppercase">
          {title}
        </h1>
        <p className="mb-10 leading-relaxed font-medium text-slate-500">{message}</p>

        {/* Botones de Acción */}
        <div className="flex flex-col gap-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-sm font-black text-white uppercase transition-all hover:translate-y-[-2px] hover:shadow-[0px_10px_20px_rgba(0,0,0,0.2)]"
            >
              <Icon name="refresh" size={18} />
              Reintentar Operación
            </button>
          )}

          <div className="flex gap-3">
            <a
              href={resetPath}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-white py-4 text-xs font-black text-slate-900 uppercase transition-colors hover:bg-slate-50"
            >
              <Icon name="home" size={16} />
              Dashboard
            </a>
            <button
              onClick={() => window.history.back()}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white py-4 text-xs font-bold text-slate-500 uppercase transition-all hover:border-slate-900 hover:text-slate-900"
            >
              <Icon name="arrowLeft" size={16} />
              Regresar
            </button>
          </div>
        </div>

        {/* Footer decorativo con tu marca profesional */}
        <p className="mt-12 text-[10px] font-black tracking-[0.2em] text-slate-300 uppercase">
          Sevilla-UI Medical Systems
        </p>
      </div>
    </div>
  );
};
