// components/config/sidebar.config.tsx
import React from 'react';
import { Icon } from 'componente-sevilla-ui';

export interface SidebarItemConfig {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  children?: SidebarItemConfig[];
}

export const sidebarMenuConfig: SidebarItemConfig[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    href: '/home',
    icon: <Icon name="home" size={18} />,
  },
  {
    id: 'configuracion',
    label: 'Configuracion',
    href: '/configuracion', // ajusta a la ruta real cuando la crees
    icon: <Icon name="construction" size={18} />,
    children: [
      {
        id: 'configuracion',
        label: 'Activar 2FA',
        href: '/configuracion/activar-2fa', // ajusta a la ruta real cuando la crees
        icon: <Icon name="construction" size={18} />,
      },
    ],
  },
];
