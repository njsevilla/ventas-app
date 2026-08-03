'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar, SidebarContent, SidebarItem, SidebarFooter } from 'componente-sevilla-ui';
import { sidebarMenuConfig } from './config/sidebar.config';

// 1. Tipo para la configuración del ítem
interface MenuItem {
  id: string;
  label: string;
  icon?: any;
  href?: string;
  children?: MenuItem[];
}

// 2. Componente recursivo
function RecursiveSidebarItem({ item }: { item: MenuItem }) {
  const hasChildren = Boolean(item.children && item.children.length > 0);

  return (
    <SidebarItem
      id={item.id}
      label={item.label}
      icon={item.icon}
      href={item.href}
    >
      {/* Se llama a sí mismo para renderizar todos los niveles de profundidad */}
      {hasChildren &&
        item.children!.map((childItem) => (
          <RecursiveSidebarItem key={childItem.id} item={childItem} />
        ))}
    </SidebarItem>
  );
}

// 3. Componente principal
export function CustomSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar brandName="FACTURADOR UI" activePath={pathname}>
      <SidebarContent>
        {sidebarMenuConfig.map((item) => (
          <RecursiveSidebarItem key={item.id} item={item} />
        ))}
      </SidebarContent>
      <SidebarFooter>{/* info del usuario, versión, etc. */}</SidebarFooter>
    </Sidebar>
  );
}