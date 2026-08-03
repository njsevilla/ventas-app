// app/(ventas-app)/layout.tsx
'use client';

import React from 'react';
import { MainLayout, AppProvider } from 'componente-sevilla-ui';
import { CustomSidebar } from '@/app/components/layout/custom-sidebar';
import { CustomNavbar } from '@/app/components/layout/custom-navbar';

export default function SistemaLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <MainLayout sidebar={<CustomSidebar />} navbar={<CustomNavbar />}>
        {children}
      </MainLayout>
    </AppProvider>
  );
}
