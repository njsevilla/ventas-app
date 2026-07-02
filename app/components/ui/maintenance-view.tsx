import React from 'react';
import Link from 'next/link';
// Importamos tu componente Icon y los tipos si son necesarios
import { Icon } from 'componente-sevilla-ui';

interface MaintenanceViewProps {
  moduleName?: string;
  progress?: number;
}

export const MaintenanceView = ({ moduleName = 'Módulo', progress = 75 }: MaintenanceViewProps) => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-slate-900 bg-white p-8 shadow-[12px_12px_0px_0px_rgba(15,23,42,1)] md:p-12">
          {/* 1. Icono de fondo usando tu componente */}
          <Icon
            name="paw"
            size={128}
            className="absolute -top-6 -right-6 rotate-12 text-slate-100"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-6 animate-bounce rounded-2xl border-2 border-slate-900 bg-yellow-400 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              {/* 2. Icono central de construcción */}
              <Icon name="construction" size={40} className="text-slate-900" />
            </div>

            <h1 className="mb-4 text-4xl font-black tracking-tighter text-slate-900 uppercase md:text-5xl">
              {moduleName} <span className="text-blue-600">en Obra</span>
            </h1>

            <p className="mb-8 max-w-md text-lg font-bold text-slate-500">
              Estamos ajustando los últimos detalles de esta sección para la veterinaria.
            </p>

            <div className="relative mb-10 h-8 w-full overflow-hidden rounded-full border-2 border-slate-900 bg-slate-100">
              <div
                className="flex h-full items-center justify-center border-r-2 border-slate-900 bg-yellow-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              >
                <span className="text-[10px] font-black tracking-widest text-slate-900 uppercase">
                  {progress}% COMPLETADO
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="flex items-center gap-2 rounded-2xl bg-slate-900 px-8 py-4 text-sm font-black text-white uppercase transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_rgba(59,130,246,1)]"
            >
              {/* 3. Icono de flecha para el botón */}
              <Icon name="back" size="sm" />
              Volver al Panel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
