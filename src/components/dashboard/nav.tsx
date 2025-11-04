"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { 
  Home, 
  Package, 
  Sparkles, 
  LibraryBig, 
  ShoppingBag, 
  Wallet, 
  TrendingUp, 
  BarChart3, 
  Settings 
} from "lucide-react";
import { Logo } from "@/components/shared/logo";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/produk", label: "Produk Saya", icon: Package },
  { href: "/dashboard/ai-tools", label: "AI Tools", icon: Sparkles },
  { href: "/dashboard/konten-digital", label: "Konten Digital", icon: LibraryBig },
  { href: "/dashboard/pesanan", label: "Pesanan", icon: ShoppingBag },
  { href: "/dashboard/keuangan", label: "Keuangan", icon: Wallet },
  { href: "/dashboard/investasi", label: "Investasi", icon: TrendingUp },
  { href: "/dashboard/statistik", label: "Statistik", icon: BarChart3 },
];

const bottomLinks = [
    { href: "/dashboard/pengaturan", label: "Pengaturan", icon: Settings },
]

export function DashboardNav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/dashboard' && pathname !== '/dashboard') return false;
    return pathname.startsWith(path);
  };

  return (
    <>
      <div className="flex items-center justify-center p-4 border-b">
         <Logo />
      </div>
      <SidebarMenu className="p-2 flex-grow">
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <SidebarMenuButton
              asChild
              isActive={isActive(link.href)}
              tooltip={{ children: link.label }}
            >
              <Link href={link.href}>
                <link.icon />
                <span>{link.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <div className="mt-auto">
        <SidebarMenu className="p-2">
            {bottomLinks.map((link) => (
            <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                asChild
                isActive={isActive(link.href)}
                tooltip={{ children: link.label }}
                >
                <Link href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            ))}
        </SidebarMenu>
      </div>
    </>
  );
}
