'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  FileText,
  Network,
  DatabaseZap,
  LineChart,
  ShieldCheck,
  ShieldAlert,
  Linkedin,
} from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

function WhatsappIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      <path d="M14.05 2.95a10 10 0 0 1 7 7M14.05 6.95a6 6 0 0 1 4 4"></path>
    </svg>
  );
}


export function MainSidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const menuItems = [
    {
      href: '/',
      label: t('dashboard'),
      icon: LayoutGrid,
    },
    {
      href: '/itdrp-review',
      label: t('itdrpReview'),
      icon: FileText,
    },
    {
      href: '/architecture-diagram',
      label: t('architectureDiagram'),
      icon: Network,
    },
    {
      href: '/secure-backup',
      label: t('secureBackup'),
      icon: DatabaseZap,
    },
    {
      href: '/tco-analysis',
      label: t('tcoAnalysis'),
      icon: LineChart,
    },
    {
      href: '/vulnerability-analysis',
      label: t('vulnerabilityAnalysis'),
      icon: ShieldAlert,
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-semibold">{t('resilienceAi')}</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{
                  children: item.label,
                  className: 'bg-primary text-primary-foreground',
                }}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 text-center text-xs text-sidebar-foreground/50">
        <div className="group-data-[state=collapsed]:hidden space-y-2">
           <div className="flex items-center justify-center gap-4">
            <a href="https://www.linkedin.com/in/suhib-asrawi-0a6136264/" target="_blank" rel="noopener noreferrer" className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="https://wa.me/962787523192" target="_blank" rel="noopener noreferrer" className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
              <WhatsappIcon className="h-4 w-4" />
            </a>
          </div>
          <p>&copy; 2024 Suhib Asrawi</p>
          <p>suhib.asrawi@gmail.com</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
