"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  LogOut,
  Package,
  Image as ImageIcon,
  ClipboardList,
  Wallet,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { logoutAction } from "./actions";

const NAV_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/produtos", label: "Produtos", icon: Package },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/pedidos", label: "Pedidos", icon: ClipboardList },
  { href: "/admin/financeiro", label: "Financeiro", icon: Wallet },
];

function SidebarNav({ email, onNavigate }: { email: string; onNavigate?: () => void }) {
  return (
    <>
      <p className="px-2 text-lg font-black tracking-tight">
        TÊNIS<span className="text-orange-500">HEAD</span>
      </p>
      <p className="px-2 pb-6 text-xs text-neutral-500">Painel administrativo</p>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon className="size-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 pt-4">
        <p className="truncate px-2 pb-2 text-xs text-neutral-500">{email}</p>
        <form action={logoutAction}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-2 text-neutral-300 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" />
            Sair
          </Button>
        </form>
      </div>
    </>
  );
}

export function AdminSidebar({ email }: { email: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <aside className="hidden w-60 shrink-0 flex-col border-r border-white/10 p-4 lg:flex">
        <SidebarNav email={email} />
      </aside>

      <div className="flex items-center justify-between border-b border-white/10 p-4 lg:hidden">
        <p className="text-lg font-black tracking-tight">
          TÊNIS<span className="text-orange-500">HEAD</span>
        </p>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10 hover:text-white"
                aria-label="Abrir menu"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-0 bg-black p-4 text-white">
            <SheetHeader className="p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
            </SheetHeader>
            <SidebarNav email={email} onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
