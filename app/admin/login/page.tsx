import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-[#040404] px-4 py-12 overflow-hidden transition-colors duration-300 select-none">
      
      {/* Floating Theme Toggle (Top Right) */}
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle />
      </div>

      {/* Ambient Radial Neon Background Glow (Dark Mode only) */}
      <div className="absolute size-[550px] rounded-full blur-[180px] opacity-20 bg-[radial-gradient(circle,#d2ff00_0%,transparent_70%)] pointer-events-none hidden dark:block" />
      
      {/* Background Tread Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Main Glassmorphism Login Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950/80 p-8 sm:p-10 shadow-xl dark:shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl z-10 space-y-8 transition-colors duration-300">
        
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-[#d2ff00]/10 border border-zinc-300 dark:border-[#d2ff00]/30 shadow-sm dark:shadow-[0_0_25px_rgba(210,255,0,0.25)]">
            <ShieldCheck className="size-7 text-zinc-900 dark:text-[#d2ff00]" />
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5 text-xl font-black tracking-tight">
              <span className="text-zinc-900 dark:text-white">TÊNIS</span>
              <span className="text-emerald-600 dark:text-[#d2ff00]">HEAD</span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-1">
              Painel de Administração
            </p>
          </div>
        </div>

        {/* Form Body */}
        <LoginForm />

        {/* Footer Back Link */}
        <div className="pt-2 border-t border-zinc-200 dark:border-white/10 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="size-3.5" /> Voltar para a Loja
          </Link>
        </div>
      </div>
    </div>
  );
}
