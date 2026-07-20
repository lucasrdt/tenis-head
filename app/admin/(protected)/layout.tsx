import { redirect } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  LogOut,
  Package,
  Image as ImageIcon,
  ClipboardList,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { logoutAction } from "./actions";

const NAV_LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/produtos", label: "Produtos", icon: Package },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/pedidos", label: "Pedidos", icon: ClipboardList },
  { href: "/admin/financeiro", label: "Financeiro", icon: Wallet },
];

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      <aside className="flex w-60 shrink-0 flex-col border-r border-white/10 p-4">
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
                className="flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon className="size-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 pt-4">
          <p className="truncate px-2 pb-2 text-xs text-neutral-500">{session.user.email}</p>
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
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
