"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="size-8 sm:size-9 rounded-full border border-transparent opacity-0 shrink-0" aria-hidden="true" />
    );
  }

  const isDark = resolvedTheme === "dark" || theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      title={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
      aria-label={isDark ? "Mudar para modo claro" : "Mudar para modo escuro"}
      className="relative size-8 sm:size-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
    >
      <div className="relative size-4 flex items-center justify-center">
        <Sun className={`size-4 transition-all duration-300 absolute inset-0 ${isDark ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100 text-amber-500"}`} />
        <Moon className={`size-4 transition-all duration-300 absolute inset-0 ${isDark ? "scale-100 rotate-0 opacity-100 text-cyan-400" : "scale-0 -rotate-90 opacity-0"}`} />
      </div>
    </button>
  );
}
