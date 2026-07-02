import React from 'react';
import { MaintenanceView } from '@/app/components/ui/maintenance-view'; 

export default function Home() {
  return (
    <main>
      <MaintenanceView moduleName="Panel Veterinario" progress={45} />
    </main>
  );
}