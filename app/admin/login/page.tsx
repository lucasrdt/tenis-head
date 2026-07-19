import { LoginForm } from "./login-form";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <p className="text-lg font-black tracking-tight text-white">
            TÊNIS<span className="text-orange-500">HEAD</span>
          </p>
          <p className="mt-1 text-sm text-neutral-400">Painel administrativo</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
