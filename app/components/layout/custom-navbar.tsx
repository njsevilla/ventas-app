// components/layout/custom-navbar.tsx
import React from 'react';
import { Navbar, NavLeft, NavRight, NavSearch, RoundButton, Icon } from 'componente-sevilla-ui';

interface CustomNavbarProps {
  onLogout?: () => void;
}

export function CustomNavbar({ onLogout }: CustomNavbarProps) {
  return (
    <Navbar position="fixed">
      <NavLeft>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase">
            Internal / System Overview
          </span>
        </div>
      </NavLeft>

      <NavSearch placeholder="Buscar registros..." />

      <NavRight>
        <RoundButton icon={<Icon name="ActivityIcon" />} badge={2} />
        <div className="mx-2 h-8 w-[1px] bg-slate-200/60" />
        <div className="flex items-center gap-3 pl-2">
          <button
            type="button"
            onClick={onLogout}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            Cerrar sesión
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
            AS
          </div>
        </div>
      </NavRight>
    </Navbar>
  );
}
