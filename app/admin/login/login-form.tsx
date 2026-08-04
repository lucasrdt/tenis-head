"use client";

import { useActionState, useState } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAction } from "./actions";

export function LoginForm() {
  const [error, formAction, isPending] = useActionState(loginAction, undefined);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5">
      {/* Email Field */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
          E-mail de Acesso
        </Label>
        <div className="relative flex items-center">
          <Mail className="absolute left-3.5 size-4 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="username"
            placeholder="admin@tenishead.com"
            className="pl-10 h-12 rounded-xl bg-zinc-50 dark:bg-white/[0.04] border-zinc-300 dark:border-white/15 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus-visible:ring-zinc-900 dark:focus-visible:ring-[#d2ff00] focus-visible:border-zinc-900 dark:focus-visible:border-[#d2ff00] transition-all text-sm font-medium"
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-xs font-black uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
            Senha
          </Label>
        </div>
        <div className="relative flex items-center">
          <Lock className="absolute left-3.5 size-4 text-zinc-400 dark:text-zinc-500 pointer-events-none" />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="••••••••"
            className="pl-10 pr-10 h-12 rounded-xl bg-zinc-50 dark:bg-white/[0.04] border-zinc-300 dark:border-white/15 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus-visible:ring-zinc-900 dark:focus-visible:ring-[#d2ff00] focus-visible:border-zinc-900 dark:focus-visible:border-[#d2ff00] transition-all text-sm font-medium"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
            title={showPassword ? "Ocultar senha" : "Exibir senha"}
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      {/* Error Feedback */}
      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-2 animate-shake">
          <span>⚠️ {error}</span>
        </div>
      )}

      {/* CTA Button */}
      <Button
        type="submit"
        disabled={isPending}
        className="w-full h-12 rounded-xl font-black uppercase tracking-wider text-xs transition-all cursor-pointer bg-zinc-900 text-white hover:bg-black shadow-lg dark:bg-[#d2ff00] dark:text-black dark:hover:bg-[#bce600] dark:shadow-[0_0_20px_rgba(210,255,0,0.3)] active:scale-[0.98] flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Entrando no Painel...
          </>
        ) : (
          <>
            <LogIn className="size-4" /> Acessar Painel Admin
          </>
        )}
      </Button>
    </form>
  );
}
